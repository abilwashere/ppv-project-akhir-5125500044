# Roadmap Project Akhir — RuangPENS

Roadmap ini menjelaskan rencana pengembangan RuangPENS dari Sprint P10 hingga P14.

## P10 — Debugging dan Git
**Status: Selesai**

- Memeriksa kembali bug dan memperbaiki kesalahan pada aplikasi.
- Memperbaiki validasi data Riwayat pencarian dari localStorage.
- Memperbaiki status tombol Salin Petunjuk agar sesuai dengan hasil penyalinan.
- Merapikan riwayat perubahan menggunakan Git melalui branch, commit, dan merge.
- Memastikan fungsi utama aplikasi berjalan kembali setelah perbaikan.
- Membuat dokumentasi debugging pada `DEBUG_LOG.md`.
- Membuat daftar aset aplikasi pada `assets/manifest.json`.

## P11 — JavaScript ES Modules
**Status: Selesai**

- Memisahkan kode JavaScript aplikasi menjadi beberapa modul berdasarkan tanggung jawab.
- Membuat modul `data.js` untuk pengelolaan data gedung dan informasi ruangan.
- Membuat modul `storage.js` untuk pengelolaan localStorage.
- Membuat modul `pustaka-ui.js` untuk fungsi antarmuka.
- Menggunakan `export` dan `import` untuk menghubungkan antarmodul.
- Mengubah entry point aplikasi menjadi `src/main.js` dengan ES Modules.
- Menguji kembali fitur pencarian, navigasi, riwayat, dan pengaturan suara.
- Membuat dokumentasi pemetaan modul pada `MODULE_MAP.md`.
- Melakukan commit, push, dan merge hasil refactor ke branch `master`.

## P12 — Komponen, Penyimpanan Aman, dan Maintenance
**Status: Direncanakan**

- Mengembangkan komponen antarmuka agar kode lebih terstruktur dan dapat digunakan kembali.
- Menerapkan penyimpanan data di browser sesuai kebutuhan aplikasi.
- Memastikan data yang disimpan ditangani dengan aman.
- Melakukan pemeliharaan dan pengujian ulang aplikasi.

## P13 — Konsep Produk
**Status: Direncanakan**

- Menyusun konsep produk berdasarkan kebutuhan pengguna.
- Menentukan target pengguna, permasalahan, dan fitur utama.
- Mengevaluasi kesesuaian fitur RuangPENS dengan kebutuhan pengguna.

## P14 — Demo Project Akhir
**Status: Direncanakan**

- Melakukan pengujian akhir pada fitur utama.
- Menyiapkan skenario demonstrasi aplikasi.
- Mendokumentasikan hasil pengembangan dan menampilkan demo RuangPENS.