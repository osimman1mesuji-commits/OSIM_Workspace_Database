# Checklist migrasi ke akun OSIM

## Sebelum dipindahkan

- [ ] Pastikan source code final tersimpan di folder ini.
- [ ] Database template kosong tersedia.
- [ ] Tidak ada password asli atau bootstrap key di repository.
- [ ] Catat URL repository dan URL GitHub Pages setelah dibuat.
- [ ] Siapkan akun Google organisasi yang menjadi pemilik Spreadsheet, Apps Script, dan Drive.

## Saat migrasi

- [ ] Unggah `OSIM_Workspace_Database_Template.xlsx` ke Google Drive organisasi dan konversi ke Google Sheets.
- [ ] Pasang `apps-script/Code.gs` pada Apps Script yang terikat ke spreadsheet.
- [ ] Jalankan `setupDatabase()` dan otorisasi.
- [ ] Jalankan `generateBootstrapKey()` dan simpan kunci sementara secara pribadi.
- [ ] Deploy Web App, salin URL `/exec`.
- [ ] Isi `API_URL` pada `assets/js/config.js` di repository organisasi.
- [ ] Publish GitHub Pages.
- [ ] Uji konektivitas dan buat akun `admin_OSIM_irfan(^_^)` dengan password yang dibuat langsung oleh pemilik.
- [ ] Buat akun Sekretaris kedua dari Manajemen Akun.
- [ ] Buat backup database awal.

## Setelah migrasi

- [ ] Periksa bahwa tidak ada data contoh.
- [ ] Masukkan periode, sekbid, pengurus, lalu akun pengurus.
- [ ] Tinjau hak akses bersama pembina.
- [ ] Uji operasi tambah/edit/arsip.
- [ ] Uji tampilan desktop dan mobile.
- [ ] Simpan salinan source, spreadsheet, dan dokumentasi di akun organisasi.
