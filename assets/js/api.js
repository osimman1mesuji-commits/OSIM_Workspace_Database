(function () {
  const localUrl = () => (localStorage.getItem('osim_api_url') || window.OSIM_CONFIG.API_URL || '').trim();

  // Cache hanya berada di memori tab browser. Token dan data organisasi tidak ditulis ke localStorage.
  const CACHE_TTL = Object.freeze({ page: 60 * 1000, relation: 5 * 60 * 1000, config: 10 * 60 * 1000 });
  const cache = new Map();
  const pending = new Map();
  const requestVersions = new Map();
  let generation = 0;
  let activeToken = '';

  function setCacheScope(token) {
    const next = String(token || '');
    if (next !== activeToken) {
      cache.clear();
      activeToken = next;
    }
  }
  function clearCache() { generation++; cache.clear(); pending.clear(); requestVersions.clear(); }
  function clone(value) {
    if (value === undefined) return value;
    return JSON.parse(JSON.stringify(value));
  }
  function stableKey(value) {
    if (Array.isArray(value)) return `[${value.map(stableKey).join(',')}]`;
    if (value && typeof value === 'object') {
      return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${stableKey(value[key])}`).join(',')}}`;
    }
    return JSON.stringify(value);
  }
  function notifyCacheUpdated(metadata) {
    if (!metadata || typeof window.dispatchEvent !== 'function' || typeof CustomEvent === 'undefined') return;
    window.dispatchEvent(new CustomEvent('osim:cache-updated', { detail: metadata }));
  }
  async function fetchAndStore(key, ttl, fetcher, metadata, notify) {
    const startedGeneration = generation;
    const version = (requestVersions.get(key) || 0) + 1;
    requestVersions.set(key, version);
    const value = await fetcher();
    if (startedGeneration === generation && requestVersions.get(key) === version) {
      cache.set(key, { value: clone(value), expiresAt: Date.now() + Math.max(0, Number(ttl) || 0) });
      if (notify) notifyCacheUpdated(metadata);
    }
    return value;
  }
  async function cached(key, ttl, fetcher, forceRefresh = false, noCache = false, metadata = null) {
    const existing = cache.get(key);
    if (!forceRefresh && !noCache && existing && existing.expiresAt > Date.now()) return clone(existing.value);
    if (noCache) return fetcher();

    // Saat cache kedaluwarsa, tampilkan salinan terakhir lebih dulu sambil memperbarui di belakang layar.
    if (existing && !forceRefresh) {
      if (!pending.has(key)) {
        const task = fetchAndStore(key, ttl, fetcher, metadata, true);
        pending.set(key, task);
        task.finally(() => { if (pending.get(key) === task) pending.delete(key); }).catch(() => {});
      }
      return clone(existing.value);
    }

    if (!forceRefresh && pending.has(key)) {
      await pending.get(key);
      const refreshed = cache.get(key);
      if (refreshed) return clone(refreshed.value);
    }

    const task = fetchAndStore(key, ttl, fetcher, metadata, false);
    pending.set(key, task);
    try { return clone(await task); }
    finally { if (pending.get(key) === task) pending.delete(key); }
  }

  async function request(action, payload = {}) {
    const url = localUrl();
    if (!url) throw new Error('URL API belum diatur. Masukkan URL Web App Apps Script pada halaman koneksi.');
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        // String body intentionally uses a simple request and avoids custom headers/preflight.
        body: JSON.stringify({ action, ...payload })
      });
    } catch (err) {
      throw new Error('Tidak dapat menghubungi API. Periksa URL deployment, akses Web App, dan koneksi internet.');
    }
    const raw = await response.text();
    let result;
    try { result = JSON.parse(raw); }
    catch (_) { throw new Error('Respons API bukan JSON. Pastikan URL yang dipakai adalah URL /exec Web App.'); }
    if (!response.ok || !result.ok) throw new Error(result.error || `API gagal (${response.status}).`);
    return result.data;
  }
  async function health() {
    const url = localUrl();
    if (!url) throw new Error('URL API belum diatur.');
    const res = await fetch(url + (url.includes('?') ? '&' : '?') + 'action=health');
    const json = await res.json();
    if (!json.ok) throw new Error('API belum merespons dengan benar.');
    return json;
  }
  function list(token, entity, options = {}) {
    setCacheScope(token);
    const { cacheTtlMs, forceRefresh, noCache, ...requestOptions } = options || {};
    const ttl = cacheTtlMs === undefined ? CACHE_TTL.page : cacheTtlMs;
    const key = `list:${entity}:${stableKey(requestOptions)}`;
    return cached(key, ttl, () => request('list', { token, entity, ...requestOptions }), forceRefresh, noCache, { type: 'list', entity });
  }
  function summary(token, options = {}) {
    setCacheScope(token);
    const { forceRefresh, noCache } = options || {};
    return cached('summary', CACHE_TTL.page, () => request('summary', { token }), forceRefresh, noCache, { type: 'summary' });
  }
  function mutate(action, payload) {
    return request(action, payload).then(result => {
      clearCache();
      return result;
    });
  }

  window.OSIM_API = {
    CACHE_TTL,
    get url() { return localUrl(); },
    setUrl(value) { localStorage.setItem('osim_api_url', String(value || '').trim()); clearCache(); },
    clearCache,
    request,
    health,
    setupStatus: () => request('setupStatus'),
    login: (username, password) => { clearCache(); return request('login', { username, password }); },
    bootstrap: (bootstrap_key, password) => { clearCache(); return request('bootstrap', { bootstrap_key, password }); },
    me: token => request('me', { token }),
    logout: async token => { try { return await request('logout', { token }); } finally { clearCache(); activeToken = ''; } },
    list,
    save: (token, entity, data) => mutate('save', { token, entity, data }),
    saveManyProker: (token, records) => mutate('saveManyProker', { token, records }),
    archive: (token, entity, id) => mutate('archive', { token, entity, id }),
    summary,
    createAccount: (token, data) => mutate('createAccount', { token, ...data }),
    setUserPassword: (token, user_id, password) => mutate('setUserPassword', { token, user_id, password }),
    permissionSave: (token, data) => mutate('permissionSave', { token, ...data }),
    settingsSave: (token, key, value, description = '') => mutate('settingsSave', { token, key, value, description }),
    changePassword: (token, old_password, new_password) => mutate('changePassword', { token, old_password, new_password }),
    backup: token => request('backup', { token }),
    uploadFile: (token, file) => new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('File tidak dapat dibaca.'));
      reader.onload = async () => {
        try {
          const base64 = String(reader.result).split(',')[1] || '';
          resolve(await request('uploadFile', { token, file_name: file.name, mime_type: file.type || 'application/octet-stream', base64 }));
        } catch (e) { reject(e); }
      };
      reader.readAsDataURL(file);
    }),
    downloadFile: (token, file_id) => request('downloadFile', { token, file_id })
  };
})();
