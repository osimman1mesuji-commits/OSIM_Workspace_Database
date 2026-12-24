# Laporan pemeriksaan paket Ruang OSIM

## Pemeriksaan yang berhasil

- Sintaks seluruh file JavaScript frontend lolos `node --check`.
- Sintaks Google Apps Script lolos pemeriksaan sintaks JavaScript.
- Paket workbook XLSX dapat dibaca sebagai arsip Office Open XML.
- Uji backend dengan lingkungan Google Apps Script tiruan berhasil:
  - 29 tab database dibuat.
  - 8 role sistem awal dibuat.
  - 184 aturan izin awal dibuat.
  - Bootstrap Super Admin dengan username `admin_OSIM_irfan(^_^)` berhasil.
  - Periode, sekbid, pengurus, dan program kerja dapat ditambahkan.
  - Data pengurus dapat dibaca kembali.
  - Arsip program kerja mengeluarkan data dari daftar aktif.
  - Akun role Sekretaris dapat dibuat dan berhasil login.

## Belum diuji pada akun/deployment sebenarnya

- Deployment Google Apps Script pada akun Google OSIM.
- Komunikasi browser GitHub Pages ke URL Web App `/exec`, termasuk kebijakan CORS/redirect yang dapat berbeda menurut konfigurasi akun.
- Upload dan download file nyata pada Google Drive OSIM.
- Uji visual interaktif lintas browser dan perangkat setelah deployment.

## Uji otomatis Pengurus

Jalankan `node --test tests/*.test.cjs` untuk menguji foto biasa dan GIF, pembuatan thumbnail yang gagal, foto lama tanpa thumbnail, izin unduh Members, migrasi header non-destruktif, pilihan filter jabatan yang dinormalisasi, urutan jabatan/Sekbid, serta fallback Deskripsi.

## Batasan rilis awal

- Login awal memakai username/password. Tautan dengan `?username=...` mengisi username saja; password tetap wajib. Login QR berpasangan belum diaktifkan.
- Hak akses awal berlaku per modul, belum membatasi data berdasarkan baris/sekbid secara otomatis.
- Ukuran upload awal dibatasi 4 MB per file.
- Menu dan susunan navigasi inti diedit pada konfigurasi frontend; penambahan/penataan kolom isi tabel dapat dilakukan melalui Field Manager.

Lakukan uji koneksi, login, hak akses, backup, dan pengelolaan file dengan data uji sebelum memasukkan data organisasi yang sebenarnya.
