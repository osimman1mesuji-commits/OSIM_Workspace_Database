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

## Pembaruan foto Pengurus

Perubahan source code saja tidak mengubah Apps Script yang sedang aktif. Setelah memperbarui `apps-script/Code.gs`:

1. Buka Apps Script yang terikat ke spreadsheet organisasi, salin versi `Code.gs` terbaru, lalu simpan.
2. Jalankan `migrateMemberPhotoThumbnails()` dari editor Apps Script dan setujui izin Drive/Sheets bila diminta. Fungsi ini hanya menambahkan header `photo_thumbnail_file_id` di ujung tab `Members` jika belum ada serta memastikan folder thumbnail; fungsi ini tidak mengisi ulang data atau permission.
3. Migrasi tidak menulis ulang kolom, nilai, maupun ID `photo_file_id` yang sudah ada. Folder `Thumbnails` dibuat di dalam `OSIM Workspace Files`; foto asli tidak dipindahkan.
4. Deploy versi baru sebagai Web App (atau pilih **Deploy → Manage deployments → Edit → New version**) dengan identitas dan akses yang sama seperti deployment saat ini.
5. Uji satu foto biasa dan satu GIF dengan akun yang boleh mengelola Pengurus. Pastikan kartu memakai thumbnail, Detail menampilkan foto asli, dan GIF tetap bergerak.
6. Uji unduh foto sebagai akun dengan izin melihat Members dan sebagai akun tanpa izin; yang kedua harus ditolak backend.

Foto lama tanpa thumbnail tetap memakai `photo_file_id` secara lazy di daftar. Thumbnail baru dibuat di browser sebagai JPEG terkompresi, sedangkan file asli—termasuk GIF—disimpan tanpa perubahan. Jika pembuatan atau penyimpanan thumbnail gagal, upload ditolak dan UI menampilkan pesan; tidak ada perubahan otomatis pada data anggota lama.
