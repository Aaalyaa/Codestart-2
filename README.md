# CodeStart

CodeStart adalah prototipe front-end platform belajar coding untuk pemula. Halaman menggunakan HTML, CSS, Bootstrap 5, dan JavaScript tanpa server, autentikasi, atau database.

## Menjalankan

Buka `index.html` di browser. Navigasi halaman menggunakan tautan relatif sehingga halaman dapat dijelajahi sebagai berkas lokal. Bootstrap, ikon, dan font diambil dari CDN; koneksi internet diperlukan untuk memuat aset tersebut.

## Fitur demo

- Homepage publik, jalur belajar, tutorial, proyek praktik, forum, sertifikat, dan profil pengguna.
- Dashboard admin, manajemen tutorial/proyek, laporan progres, dan manajemen pengguna.
- Progres, profil, topik forum, dan data admin demo disimpan di `localStorage` browser.
- Interaksi tambah/edit/hapus data, pencarian, filter, ekspor laporan CSV, dan cetak sertifikat.

## Struktur

```text
index.html
pages/
  user/       # dashboard, tutorial, jalur belajar, proyek, forum, sertifikat, profil
  admin/      # dashboard, tutorial, proyek, laporan progres, pengguna
css/          # style.css, user.css, admin.css
js/           # main.js, user.js, admin.js
```

Seluruh data yang ditampilkan adalah data simulasi dan hanya tersimpan di browser yang digunakan.
