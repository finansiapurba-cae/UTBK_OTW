# Bank soal

Satu berkas JSON untuk setiap subtes. Nama berkas mengikuti id subtes di `app.js`: `lbi` adalah Literasi Bahasa Inggris, dan `indo` adalah Literasi Bahasa Indonesia, subtes yang tidak lagi diujikan mulai UTBK 2027.

Nilai `kind` menentukan asal soal:

- `past`: soal SBMPTN 2013 sampai 2017, ditulis ulang secara ringkas dengan tautan ke naskahnya. Solusinya bukan kunci resmi. Jangan menaruh pindaian naskah di repositori ini, karena naskah melarang penggandaan tanpa izin Kementerian.
- `baru`: soal latihan yang ditulis Claude (AI) untuk UTBK OTW (2026). Bukan soal ujian asli, dan data percobaannya dibuat untuk latihan. Soal jenis ini tidak punya `url`. Soal dengan id `baru-simak-...` mengikuti topik buku *Primagama Smart Solution SIMAK UI* (Grasindo, 2017), tetapi tidak mengutipnya, karena halaman hak cipta buku itu melarang pengutipan tanpa izin tertulis penerbit. Jangan menyalin soal dari buku itu.
- `refBelow: true` menampilkan rujukan tepat di bawah pertanyaan, sesuai permintaan pemilik. Tanpa nilai ini, rujukan tampil di atas pertanyaan.
- __buku__: latihan yang diadaptasi dari Eduka System, *Libas! 1000 Soal Lolos PTN Impian*. Rujukan memakai label paket dan nomor soal pada sumber, halaman cetak, serta halaman PDF yang dihitung dari sampul. Pembahasan disusun untuk versi latihan UTBK OTW.
- `pisa`: soal sains PISA rilisan OECD (2006), ditulis ulang dalam bahasa Indonesia. Hak cipta naskah aslinya milik OECD.
- `curated` dan `drill`: dari [Ruang Belajar UTBK](https://github.com/wwerrss/ruang-belajar-utbk) (Ruang Belajar Contributors, 2026), berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.id). Soal dipilih dan formatnya diubah. Bagian ini tetap memakai lisensi yang sama.

Isi soal memuat HTML dan MathML yang langsung ditampilkan di halaman. Hanya masukkan data yang sudah diperiksa.
