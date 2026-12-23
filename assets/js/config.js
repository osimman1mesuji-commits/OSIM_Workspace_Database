/* Konfigurasi publik website. Tempel URL Web App Apps Script setelah deploy. */
window.OSIM_CONFIG = {
  APP_NAME: 'Ruang OSIM',
  // GitHub Pages project site. Kosongkan ('') bila kelak memakai domain/root Pages.
  BASE_PATH: window.location.hostname.endsWith('.github.io') ? '/OSIM_Workspace_Database' : '',
  API_URL: 'https://script.google.com/macros/s/AKfycbwmxoA12TqIIB80Z3ddbM9w8tZbhOiaZquJ0Vr4BiiGgyc_BNT3JjtBnJpMwyBQ0M6pVg/exec',
  SUPER_ADMIN_USERNAME: 'admin_OSIM_irfan(^_^)',
  TIMEZONE: 'Asia/Jakarta',
  CURRENCY: 'IDR',
  DEFAULT_THEME: 'system'
};
