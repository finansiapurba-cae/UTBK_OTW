# Bank soal

Satu berkas JSON untuk setiap subtes. Nama berkas mengikuti id subtes di `app.js`: `lbi` adalah Literasi Bahasa Inggris, dan `indo` adalah Literasi Bahasa Indonesia, subtes yang tidak lagi diujikan mulai UTBK 2027.

Nilai `kind` menentukan asal soal:

- `past`: soal SBMPTN 2013 sampai 2017, ditulis ulang secara ringkas dengan tautan ke naskahnya. Solusinya bukan kunci resmi. Jangan menaruh pindaian naskah di repositori ini, karena naskah melarang penggandaan tanpa izin Kementerian.
- `baru`: soal latihan sains yang ditulis Claude (AI) untuk UTBK OTW (2026). Bukan soal ujian asli, dan data percobaannya dibuat untuk latihan. Soal jenis ini tidak punya `url`.
- `buku`: soal pilihan dari e-Book Paten Drilling Soal SNBT 2026, ditulis ulang dengan nomor dan halaman aslinya. Hak cipta buku milik penulis dan penerbitnya, jadi jangan menaruh PDF, halaman, atau bacaan aslinya di repositori ini. Solusinya disusun Claude (AI). Kolom `note` menjelaskan kunci atau pilihan yang berbeda dari buku.
- `pisa`: soal sains PISA rilisan OECD (2006), ditulis ulang dalam bahasa Indonesia. Hak cipta naskah aslinya milik OECD.
- `curated` dan `drill`: dari [Ruang Belajar UTBK](https://github.com/wwerrss/ruang-belajar-utbk) (Ruang Belajar Contributors, 2026), berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.id). Soal dipilih dan formatnya diubah. Bagian ini tetap memakai lisensi yang sama.

Isi soal memuat HTML dan MathML yang langsung ditampilkan di halaman. Hanya masukkan data yang sudah diperiksa.
