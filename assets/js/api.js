(function () {
  const localUrl = () => (localStorage.getItem('osim_api_url') || window.OSIM_CONFIG.API_URL || '').trim();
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
  window.OSIM_API = {
    get url() { return localUrl(); },
    setUrl(value) { localStorage.setItem('osim_api_url', String(value || '').trim()); },
    request,
    health,
    setupStatus: () => request('setupStatus'),
    login: (username, password) => request('login', { username, password }),
    bootstrap: (bootstrap_key, password) => request('bootstrap', { bootstrap_key, password }),
    me: token => request('me', { token }),
    logout: token => request('logout', { token }),
    list: (token, entity, options = {}) => request('list', { token, entity, ...options }),
    save: (token, entity, data) => request('save', { token, entity, data }),
    archive: (token, entity, id) => request('archive', { token, entity, id }),
    summary: token => request('summary', { token }),
    createAccount: (token, data) => request('createAccount', { token, ...data }),
    setUserPassword: (token, user_id, password) => request('setUserPassword', { token, user_id, password }),
    permissionSave: (token, data) => request('permissionSave', { token, ...data }),
    settingsSave: (token, key, value, description = '') => request('settingsSave', { token, key, value, description }),
    changePassword: (token, old_password, new_password) => request('changePassword', { token, old_password, new_password }),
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
