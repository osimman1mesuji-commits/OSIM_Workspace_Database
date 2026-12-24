# Ruang OSIM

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

1. URL API dibaca dari `API_URL` di `assets/js/config.js` dan dapat diganti melalui halaman koneksi di browser. Jika memakai deployment Apps Script lain, pastikan URL `/exec` yang dipakai sesuai.
2. Aplikasi memakai POST JSON sebagai body tanpa custom header untuk menghindari preflight yang tidak perlu. Uji koneksi dari domain GitHub Pages setelah deployment.
3. Fitur login awal adalah username/password. Tautan `?username=...` hanya mengisi kolom username dan tetap meminta password; login QR berpasangan belum diaktifkan. Mekanisme login QR harus memakai challenge satu kali yang kedaluwarsa dan persetujuan dari sesi yang sudah login, bukan menyimpan password ke QR.
4. Upload file maksimal 4 MB per file pada API awal. Dokumen disimpan privat di Drive; jangan mengubah file organisasi menjadi “Anyone with the link” untuk memudahkan akses.
5. Template spreadsheet dapat dibuka di Google Sheets. Alternatifnya, buat spreadsheet kosong, pasang Apps Script terikat, lalu jalankan `setupDatabase()` untuk membangun tab otomatis.

## Pembaruan navigasi URL dan Smart Cache

Paket ini menambahkan navigasi berbasis URL tanpa mengubah pola Single Page Application (SPA). Perpindahan modul memakai JavaScript History API, sehingga browser tidak memuat ulang seluruh dokumen ketika pengguna berpindah menu.

### URL halaman

| Halaman | Path |
|---|---|
| Dashboard | `/dasbor` |
| Pengurus | `/pengurus` |
| Sekbid | `/sekbid` |
| Riwayat Jabatan | `/riwayat-jabatan` |
| Periode Kepengurusan | `/periode` |
| Program Kerja | `/program-kerja` |
| Kalender | `/kalender` |
| Tugas | `/tugas` |
| Rapat | `/rapat` |
| Presensi | `/presensi` |
| Pengumuman | `/pengumuman` |
| Surat | `/surat` |
| Keuangan | `/keuangan` |
| Kategori Keuangan | `/kategori-keuangan` |
| Inventaris | `/inventaris` |
| Peminjaman Inventaris | `/peminjaman-inventaris` |
| Riwayat Mutasi | `/riwayat-mutasi` |
| Dokumen | `/dokumen` |
| Laporan | `/laporan` |
| Manajemen Akun | `/akun` |
| Pengaturan | `/pengaturan` |

Path di atas adalah path relatif aplikasi. Selama repository masih memakai GitHub Pages tipe *project site*, alamat publik menyertakan nama repository, misalnya `https://USERNAME.github.io/OSIM_Workspace_Database/pengurus`. Jika repository dipindah menjadi user-site atau memakai domain khusus pada root, path publik menjadi `/pengurus`.

### Cara kerja router

- `assets/js/app.js` memetakan kunci modul internal ke slug URL.
- `history.pushState()` dipakai saat pengguna memilih menu; `popstate` menangani tombol Back dan Forward.
- URL yang dibuka setelah login dibaca saat aplikasi diinisialisasi. Hak akses tetap diperiksa di aplikasi dan tetap wajib diverifikasi backend.
- `404.html` menangani direct-link dan refresh di GitHub Pages: path halaman dikirim sementara ke halaman utama melalui parameter `__route`, kemudian dipulihkan menjadi URL halaman tanpa memuat ulang SPA.
- `assets/js/config.js` memiliki `BASE_PATH`. Nilai paket ini adalah `/OSIM_Workspace_Database`. Jika deployment menggunakan root domain/user-site, ubah menjadi string kosong (`''`). Samakan nilai nama repository di `404.html` jika nama repository diganti.

### Kebijakan Smart Cache

Cache disimpan **di memori tab browser**, bukan di Google Sheets, Apps Script, `localStorage`, atau `sessionStorage`. Dengan demikian cache mengurangi permintaan berulang selama pengguna berpindah modul, tetapi tidak membuat salinan permanen data organisasi di browser.

| Jenis data | Masa berlaku |
|---|---:|
| Daftar data halaman dan ringkasan Dashboard | 60 detik |
| Data relasi (misalnya pengurus, sekbid, periode, dan role untuk pilihan/formulir) | 5 menit |
| Konfigurasi field dinamis | 10 menit |

Perilaku cache:

- Permintaan dengan parameter yang sama menggunakan hasil cache selama masih berlaku.
- Setelah TTL habis, hasil terakhir tetap ditampilkan terlebih dahulu sambil permintaan pembaruan berjalan di belakang layar (*stale-while-revalidate*). Jika berhasil, halaman modul atau Dashboard yang sedang menampilkan data terkait diperbarui otomatis. Panel Pengaturan tidak di-render ulang otomatis agar isian yang sedang diedit tidak terhapus; hasil segarnya dipakai pada pembacaan berikutnya.
- Pencarian, paginasi, dan filter menjadi kunci cache yang berbeda.
- Tombol **Perbarui** pada tabel dan Dashboard melewati cache untuk mengambil data baru secara langsung.
- Operasi simpan, arsip, perubahan pengaturan, perubahan hak akses, pembuatan akun, dan perubahan password membersihkan cache aktif agar pembacaan berikutnya mengambil data baru.
- Pergantian token sesi membersihkan cache. Logout juga membersihkan cache.
- Data yang diubah oleh admin lain akan terlihat setelah masa berlaku cache terkait habis atau setelah pengguna menekan **Perbarui**. Cache relasi dan konfigurasi memiliki masa berlaku lebih lama daripada daftar halaman.

### File yang berubah pada paket pembaruan

- `assets/js/app.js` — router URL, navigasi Back/Forward, pembacaan path saat awal aplikasi, dan pemaksaan refresh.
- `assets/js/api.js` — cache daftar data dan ringkasan, TTL, pemisahan sesi, serta invalidasi sesudah mutasi.
- `assets/js/config.js` — pengaturan base path GitHub Pages.
- `404.html` — fallback GitHub Pages untuk direct-link dan refresh.
- `README.md` — petunjuk URL, cache, dan pemasangan.

`index.html`, `apps-script/Code.gs`, struktur Google Sheets, dan template database tidak perlu diubah untuk fitur frontend ini. API Apps Script yang ada tetap digunakan dengan aksi dan format payload yang sama.

### Checklist sesudah memasang pembaruan

1. Salin file dari ZIP ke lokasi yang sama di repository dan izinkan penggantian file.
2. Pastikan `BASE_PATH` pada `assets/js/config.js` sesuai dengan tipe deployment GitHub Pages.
3. Pastikan `404.html` berada di root repository, sejajar dengan `index.html`.
4. Setelah GitHub Pages selesai menerbitkan commit, uji login, buka beberapa modul, tombol Back/Forward, tombol Perbarui, serta buka langsung dan refresh salah satu URL modul.
5. Uji tambah/edit/arsip lalu buka lagi modul terkait untuk memastikan data terbaru terlihat.

Pembaruan ini mengoptimalkan permintaan berulang di browser. Ini bukan sinkronisasi real-time: perubahan admin lain mengikuti TTL cache atau refresh manual. Hak akses dan validasi data tetap menjadi tanggung jawab backend.

## Lisensi / penggunaan

Paket ini disediakan untuk dikembangkan dan digunakan oleh organisasi OSIM. Sesuaikan identitas sekolah, logo, kebijakan akses, dan prosedur persetujuan sebelum digunakan untuk data resmi.
