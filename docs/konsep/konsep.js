
// konsep.js — Konsep Produk RuangPENS

const KONSEP = {
  nama: 'RuangPENS',
  tagline: 'Temukan ruangan kampus PENS berdasarkan kode gedung, lantai, dan nomor ruangan.',

  persona: {
    nama: 'Alea, Mahasiswa Baru PENS',
    siapa: 'Mahasiswa semester awal D3 yang belum terbiasa dengan kode gedung dan penomoran ruangan di lingkungan kampus PENS.',
    keseharian: 'Mengikuti jadwal kuliah dan praktikum di gedung yang berbeda-beda. Alea sering harus berpindah gedung dalam waktu singkat sehingga perlu mengetahui lokasi ruang kelas sebelum berangkat.',
    masalah: 'Alea belum hafal kode gedung, lantai, dan nomor ruangan. Ketika jadwal kuliah mencantumkan kode seperti PS 1.01, ia perlu mencari tahu gedung dan letak ruangannya terlebih dahulu.'
  },

  masalah: 'Mahasiswa baru PENS dapat kesulitan menemukan ruang kuliah karena belum memahami kode gedung, lantai, dan nomor ruangan. Akibatnya, mereka perlu bertanya kepada orang lain atau mencari lokasi secara manual, terutama ketika harus berpindah gedung dalam waktu singkat.',

  solusi: 'RuangPENS menyediakan pencarian ruangan berdasarkan kode gedung, lantai, dan nomor ruang. Aplikasi menampilkan informasi lokasi serta petunjuk arah agar mahasiswa dapat mengetahui tujuan ruangannya dengan lebih praktis.',

  fitur: [
    {
      nama: 'Pencarian ruangan berdasarkan kode gedung, lantai, dan nomor ruang',
      prioritas: 'wajib',
      alasan: 'Menjadi fungsi utama untuk membantu mahasiswa menemukan ruang kuliah. Fitur dasar sudah tersedia pada aplikasi awal (commit da0037d).'
    },
    {
      nama: 'Validasi input dan pesan hasil pencarian',
      prioritas: 'wajib',
      alasan: 'Mencegah pengguna salah memahami hasil pencarian ketika memasukkan kode atau nomor ruang yang tidak sesuai. Pengembangan validasi data riwayat juga diperbaiki pada commit 3dc15ee.'
    },
    {
      nama: 'Informasi lokasi ruangan dan petunjuk arah',
      prioritas: 'wajib',
      alasan: 'Pengguna tidak cukup hanya mengetahui kode ruang, tetapi juga membutuhkan informasi lokasi untuk menuju ruangan tersebut. Fitur dasar termasuk dalam aplikasi awal (commit da0037d).'
    },
    {
      nama: 'Riwayat pencarian ruangan',
      prioritas: 'sebaiknya',
      alasan: 'Memudahkan pengguna membuka kembali pencarian sebelumnya tanpa memasukkan kode ruangan dari awal. Penanganan data riwayat diperbaiki pada commit 3dc15ee.'
    },
    {
      nama: 'Menyalin petunjuk arah',
      prioritas: 'sebaiknya',
      alasan: 'Membantu pengguna menyimpan atau membagikan petunjuk dengan lebih praktis. Penanganan kegagalan fitur salin diperbaiki pada commit 0052e0b.'
    },
    {
      nama: 'Peta interaktif kampus secara real-time',
      prioritas: 'belum',
      alasan: 'Belum menjadi kebutuhan utama untuk menyelesaikan masalah pencarian kode ruangan. Implementasinya juga membutuhkan data lokasi kampus yang lebih lengkap dan terintegrasi.'
    }
  ],

  pembanding: [
    {
      nama: 'Google Maps',
      kelebihan: 'Menyediakan pencarian lokasi, petunjuk perjalanan, dan informasi peta dalam ruangan pada lokasi tertentu.',
      kekurangan: 'Informasi ruangan dan peta dalam gedung bergantung pada ketersediaan data lokasi yang disediakan untuk tempat tersebut.'
    },
    {
      nama: 'MazeMap',
      kelebihan: 'Berfokus pada navigasi dalam dan luar gedung, termasuk pencarian ruangan serta denah lingkungan kampus.',
      kekurangan: 'Penggunaannya bergantung pada pemetaan dan integrasi data gedung dari institusi yang menggunakan layanan tersebut.'
    }
  ],

  pembeda: 'RuangPENS berfokus pada kebutuhan pencarian ruangan di lingkungan PENS dengan alur yang sederhana dan menggunakan kode gedung, lantai, serta nomor ruangan yang dikenal mahasiswa. Dengan demikian, pengguna tidak perlu memulai pencarian dari peta umum atau menelusuri gedung secara manual.'
};
