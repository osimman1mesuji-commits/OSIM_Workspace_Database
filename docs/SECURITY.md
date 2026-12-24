# Catatan keamanan

## Hal yang sudah diterapkan

- Tidak ada pendaftaran publik.
- Akun Super Admin awal menggunakan bootstrap key sekali pakai yang kedaluwarsa.
- Username Super Admin awal ditetapkan di backend.
- Password tidak disimpan sebagai teks biasa; backend menyimpan hash berbasis HMAC-SHA-256 dengan salt dan pepper Script Properties.
- Token sesi dibuat acak, kedaluwarsa setelah 8 jam, dan disimpan di `sessionStorage` pada browser.
- API memverifikasi sesi dan izin pada setiap permintaan data.
- Pengguna non-Super Admin tidak dapat membuat akun atau mengubah konfigurasi global.
- Penghapusan normal dilakukan sebagai arsip; bukan menghapus permanen.
- Input teks diawali karakter formula (`=`, `+`, `@`) diamankan sebelum ditulis ke Sheets.
- Berkas disimpan privat di Google Drive dan tidak otomatis dibagikan dengan tautan publik.
- Foto asli dan thumbnail memakai marker internal `member_photo`; endpoint unduh tetap mewajibkan izin `Members.can_view`.

## Tanggung jawab pemilik sistem

- Batasi editor repository GitHub dan Apps Script hanya kepada orang tepercaya.
- Jangan membagikan spreadsheet database kepada publik.
- Jangan menaruh password, bootstrap key, token, atau data rahasia di source code.
- Gunakan password unik dan kuat.
- Buat backup sebelum perubahan besar dan secara berkala.
- Segera nonaktifkan akun yang tidak lagi digunakan.
- Audit ulang hak akses pada pergantian periode kepengurusan.

## Batasan rilis awal yang perlu diketahui

- Token disimpan pada `sessionStorage`; perlindungannya bergantung pada keamanan frontend dan pencegahan XSS. Jangan menambahkan HTML mentah yang berasal dari pengguna.
- Belum ada pembatasan data tingkat baris untuk ketua sekbid. Hak akses awal adalah per modul. Sebelum digunakan untuk informasi yang sangat sensitif, tambahkan pemeriksaan kepemilikan/sekbid di backend.
- Pengiriman file dibatasi 4 MB per file pada endpoint awal.
- Tautan QR boleh mengisi username melalui parameter URL `?username=...`, tetapi bukan autentikasi dan tetap memerlukan password. Login QR belum aktif; QR login nantinya harus menggunakan challenge satu kali dengan masa berlaku pendek serta persetujuan dari perangkat yang sudah memiliki sesi sah. Jangan pernah menaruh password atau token sesi jangka panjang di QR.
- Pengaturan “role” dan permission perlu ditinjau pembina/Super Admin sebelum sistem digunakan untuk data resmi.
- Apps Script dan Sheets memiliki kuota serta batas kapasitas layanan Google. Jika data dan jumlah pemakai membesar, evaluasi migrasi database ke layanan yang lebih sesuai.

## Jika akun Super Admin kehilangan akses

Jangan menghapus baris akun secara manual. Gunakan prosedur pemulihan administratif yang disetujui pemilik spreadsheet, verifikasi identitas pemilik, lalu lakukan perubahan password melalui fungsi backend yang diaudit. Jangan menambahkan endpoint reset password publik.
