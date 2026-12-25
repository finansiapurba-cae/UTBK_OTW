# Paket mini tryout

Seratus berkas, satu untuk setiap paket. Setiap berkas berisi 9 soal dengan urutan subtes `pu, pu, ppu, pbm, pk, lip, lip, lbi, pm`. Perbandingannya mengikuti UTBK 2027 (160 soal dalam 195 menit), dan waktunya 11 menit. Tidak ada soal yang muncul di dua paket.

| Kunci | Isi |
| --- | --- |
| `s`, `t` | Id subtes di `app.js` dan topik |
| `p`, `q` | Teks bacaan (jika ada) dan pertanyaan |
| `o`, `a` | Lima pilihan dan letak jawaban benar, dihitung dari 0 |
| `e` | Pembahasan |
| `src` | Judul dan tautan sumber, hanya untuk soal yang bukan tulisan sendiri |

- 628 soal ditulis oleh Claude (AI). Belum ada guru yang memeriksanya.
- 272 soal ber-`src` disesuaikan dari [Ruang Belajar UTBK](https://github.com/wwerrss/ruang-belajar-utbk) (Ruang Belajar Contributors, 2026) dan tetap berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.id).
- Isinya HTML yang langsung ditampilkan, jadi hanya masukkan data yang sudah diperiksa.
- Riwayat pelajar menyimpan letak jawabannya. Memperbaiki kata aman, tetapi jangan mengubah urutan soal atau pilihan.
