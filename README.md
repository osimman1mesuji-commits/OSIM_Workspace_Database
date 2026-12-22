# OSIM Workspace

**Sistem manajemen internal OSIM** dengan skema Hybrid:

- **Frontend:** GitHub Pages (HTML, CSS, JavaScript)
- **Backend:** Google Apps Script Web App (`doGet` / `doPost`)
- **Database:** Google Sheets
- **Penyimpanan berkas:** Google Drive privat

Palet visual menggunakan hijau-biru lembut, panel terang, garis tipis, animasi ringan, dan layout responsif.

## Prinsip data

Paket ini bukan kumpulan data contoh. Seluruh modul dan kolom inti sudah disiapkan, tetapi **tidak ada data pengurus, sekbid, program kerja, agenda, tugas, transaksi, surat, atau akun contoh**. Setelah dipasang, Super Admin memasukkan data organisasi yang sebenarnya.

Akun Super Admin pertama dibuat saat bootstrap dengan username tetap:

`admin_OSIM_irfan(^_^)`

Password tidak disertakan dan tidak ditanam di source code. Pemilik sistem membuatnya sendiri saat setup. Akun berikutnya hanya dapat dibuat dari menu **Manajemen Akun** oleh Super Admin.

## Isi paket

- `index.html` — halaman aplikasi.
- `assets/css/` — token warna dan seluruh gaya antarmuka.
- `assets/js/` — konfigurasi, API client, autentikasi, komponen, definisi modul, dan router aplikasi.
- `pages/README.md` — peta halaman dan lokasi pengeditan tiap modul (aplikasi memakai pola SPA).
- `assets/README.md` — panduan penggantian logo, warna, gambar, ikon, dan gaya.
- `assets/images/brand/` — favicon dan aset identitas awal.
- `apps-script/Code.gs` — backend Google Apps Script.
- `apps-script/appsscript.json` — manifest Apps Script.
- `database/OSIM_Workspace_Database_Template.xlsx` — template database kosong dengan seluruh tab dan header.
- `docs/` — panduan pemasangan, keamanan, struktur data, dan migrasi.

## Modul yang tersedia

Dashboard, Pengurus, Sekbid, Riwayat Jabatan, Periode Kepengurusan, Program Kerja, Kalender, Tugas, Rapat, Presensi, Pengumuman, Surat, Keuangan, Kategori Keuangan, Inventaris, Peminjaman Inventaris, Riwayat Mutasi, Dokumen, Laporan, Manajemen Akun, dan Pengaturan.

Fitur umum modul data: tambah, lihat, edit, pencarian, paginasi, ekspor CSV, dan arsip. Jumlah baris tidak ditetapkan oleh kode aplikasi. Kapasitas akhirnya mengikuti batas dan kuota Google Sheets / Apps Script.

## Mulai pemasangan

Ikuti `docs/INSTALL.md` secara berurutan. Jangan mulai dengan memasukkan data asli sebelum uji konektivitas, login, dan hak akses selesai.

## Catatan rilis awal

1. URL API masih kosong. Atur melalui halaman koneksi atau isi `API_URL` di `assets/js/config.js` setelah Apps Script di-deploy.
2. Aplikasi memakai POST JSON sebagai body tanpa custom header untuk menghindari preflight yang tidak perlu. Uji koneksi dari domain GitHub Pages setelah deployment.
3. Fitur login awal adalah username/password. Login QR berpasangan belum diaktifkan di paket awal; mekanisme QR harus memakai challenge satu kali yang kedaluwarsa dan persetujuan dari sesi yang sudah login, bukan menyimpan password ke QR.
4. Upload file maksimal 4 MB per file pada API awal. Dokumen disimpan privat di Drive; jangan mengubah file organisasi menjadi “Anyone with the link” untuk memudahkan akses.
5. Template spreadsheet dapat dibuka di Google Sheets. Alternatifnya, buat spreadsheet kosong, pasang Apps Script terikat, lalu jalankan `setupDatabase()` untuk membangun tab otomatis.

## Lisensi / penggunaan

Paket ini disediakan untuk dikembangkan dan digunakan oleh organisasi OSIM. Sesuaikan identitas sekolah, logo, kebijakan akses, dan prosedur persetujuan sebelum digunakan untuk data resmi.
