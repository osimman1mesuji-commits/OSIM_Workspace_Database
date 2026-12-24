# Panduan pemasangan Ruang OSIM

Panduan ini memindahkan proyek dari lingkungan pembangunan ke akun Google dan GitHub milik organisasi OSIM.

## A. Siapkan database Google Sheets

**Pilihan 1 — gunakan template**

1. Unggah `database/OSIM_Workspace_Database_Template.xlsx` ke Google Drive akun organisasi.
2. Buka file menggunakan Google Sheets dan pilih simpan/konversi sebagai Google Spreadsheet.
3. Pastikan tab-tab seperti `Users`, `Roles`, `Permissions`, `Members`, `Sekbid`, `Proker`, dan tab lainnya tetap ada.
4. Jangan bagikan spreadsheet kepada publik.

**Pilihan 2 — buat tab otomatis**

1. Buat Google Spreadsheet baru dengan nama `OSIM_DATABASE`.
2. Buka **Extensions → Apps Script**.
3. Lanjutkan ke bagian B; fungsi `setupDatabase()` akan membuat tab dan header.

Jika memakai pilihan 1, `setupDatabase()` akan memeriksa tab yang sudah ada dan menambahkan tab yang belum ada.

## B. Pasang Google Apps Script

1. Pada Apps Script yang terikat ke spreadsheet, buka file `Code.gs`.
2. Ganti isi file dengan kode dari `apps-script/Code.gs`.
3. Buka **Project Settings** bila perlu, aktifkan tampilan `appsscript.json`, lalu samakan manifest dengan `apps-script/appsscript.json`.
4. Pilih zona waktu `Asia/Jakarta` pada Project Settings.
5. Simpan proyek.
6. Pilih fungsi `setupDatabase` lalu klik **Run**.
7. Setujui izin Google Sheets, Google Drive, dan layanan yang diminta.
8. Setelah selesai, jalankan `generateBootstrapKey`.
9. Buka **Execution log** dan salin nilai `KUNCI BOOTSTRAP`. Kunci hanya berlaku 30 menit dan hanya dapat digunakan sekali.

Jangan menaruh bootstrap key di GitHub, spreadsheet publik, atau grup chat.

Untuk database yang sudah berisi data, saat memperbarui backend jangan jalankan setup ulang untuk migrasi foto. Jalankan `migrateMemberPhotoThumbnails()` satu kali; fungsi itu hanya menambahkan kolom thumbnail yang belum ada dan memastikan folder `Thumbnails`, tanpa menulis ulang data pengurus atau izin.

## C. Deploy backend API

1. Klik **Deploy → New deployment**.
2. Pilih tipe **Web app**.
3. **Execute as:** Me (akun pemilik/organisasi).
4. **Who has access:** Anyone, bila kebijakan akun Google sekolah mengizinkan.
5. Klik Deploy dan selesaikan otorisasi.
6. Salin URL Web App yang berakhiran `/exec`.

Backend berjalan atas identitas pemilik. Karena itu, kontrol login dan permission dalam `Code.gs` wajib dipertahankan. Jangan membuka akses spreadsheet ke publik.

## D. Hubungkan frontend

1. Buka `assets/js/config.js`.
2. Isi `API_URL` dengan URL Web App `/exec`, tanpa spasi.
3. Simpan perubahan.
4. Unggah seluruh isi folder `OSIM-Workspace` ke repository GitHub milik organisasi.
5. Aktifkan **Settings → Pages → Deploy from a branch**, pilih branch dan folder root.
6. Buka URL GitHub Pages.
7. Halaman koneksi akan menguji API. Jika API belum terhubung, cek URL, status deployment, izin akses Web App, dan Execution log Apps Script.

URL API bukan rahasia. Password, bootstrap key, token, dan password database tidak boleh dimasukkan ke `config.js`.

## E. Buat akun Super Admin pertama

1. Setelah API dan database terhubung, website mendeteksi bahwa belum ada Super Admin.
2. Isi username yang sudah ditetapkan: `admin_OSIM_irfan(^_^)`.
3. Tempel bootstrap key dari Execution log.
4. Buat password pribadi minimal 12 karakter.
5. Simpan password di pengelola password yang aman.
6. Setelah berhasil, kunci bootstrap akan dihapus dari Script Properties dan halaman bootstrap tidak akan muncul lagi.

Jika kunci kedaluwarsa sebelum dipakai, jalankan `generateBootstrapKey()` lagi dari editor Apps Script. Fungsi ini akan menolak membuat kunci bila Super Admin awal sudah ada.

## F. Buat akun kedua dan akun pengurus

1. Login menggunakan akun Super Admin.
2. Buka **Manajemen Akun → Buat akun**.
3. Pilih nama tampilan, username, role sistem, dan hubungkan ke data pengurus jika sudah dibuat.
4. Berikan password awal minimal 12 karakter kepada pemilik akun melalui jalur pribadi.
5. Pengguna diwajibkan mengganti password pada login pertamanya.

Untuk akun Sekretaris, pilih role sistem `Sekretaris`. Akun Super Admin tetap terpisah dan tetap memiliki nama login khusus.

## G. Urutan pengisian data organisasi

1. Buat periode kepengurusan.
2. Buat daftar sekbid.
3. Masukkan data pengurus.
4. Hubungkan anggota dengan sekbid dan periode.
5. Buat akun untuk pengurus yang membutuhkan akses.
6. Masukkan program kerja dan kegiatan.
7. Isi kalender, tugas, rapat, dan presensi.
8. Lengkapi surat, dokumen, keuangan, inventaris, dan laporan.
9. Sesuaikan permission dengan struktur organisasi.

## H. Pemeriksaan setelah pemasangan

- Login Super Admin berhasil.
- Akun non-Super Admin tidak dapat membuka Manajemen Akun.
- Pengguna tanpa izin tidak dapat menambah atau mengedit data melalui API.
- Spreadsheet tetap privat.
- Dokumen Drive tetap privat.
- Tes tambah/edit/arsip pada satu data uji yang memang dibuat oleh admin, lalu hapus data uji dengan mekanisme arsip.
- Tes buka website di laptop dan ponsel.
- Buat backup awal sebelum mengisi data resmi.

## Catatan komunikasi browser ke Apps Script

Browser harus dapat membaca respons API dari GitHub Pages. Paket ini mengirim POST dengan body string JSON dan tanpa custom header agar request tidak menambah preflight. Setelah deploy, uji tombol **Uji koneksi** dari domain Pages. Jika browser menolak respons karena kebijakan CORS/redirect pada deployment akun tertentu, jangan memakai `mode: no-cors` karena responsnya tidak dapat dibaca. Gunakan proxy API terkontrol (misalnya Cloudflare Worker) sebagai lapisan tambahan, atau sesuaikan deployment; jangan mengakali dengan membuka database.
