# Paket tryout UTBK

Tersedia 100 paket. Setiap paket memuat 70 soal, dengan 10 soal untuk masing-masing dari tujuh subtes. Waktu latihan adalah 85 menit. Waktu dan pembagian ini dipilih untuk latihan di UTBK OTW.

## Isi berkas

| Kunci | Isi |
| --- | --- |
| `s`, `t` | ID subtes di `app.js` dan topik |
| `p`, `q` | Bacaan atau data jika diperlukan, lalu pertanyaan |
| `o`, `a` | Lima pilihan dan indeks jawaban benar, dimulai dari 0 |
| `e` | Pembahasan |
| `src` | Judul dan tautan sumber untuk soal adaptasi |

## Asal dan pemeriksaan

- Sebanyak 6.100 soal tambahan dibuat sebagai variasi latihan. Soal dalam satu keluarga dapat melatih cara berpikir yang sama dengan bacaan atau angka berbeda. Untuk soal berbasis data, gunakan angka yang diberikan dalam bacaan.
- Pada 900 soal sebelumnya, 628 ditulis oleh Claude dan 272 disesuaikan dari [Ruang Belajar UTBK](https://github.com/wwerrss/ruang-belajar-utbk) (Ruang Belajar Contributors, 2026). Soal adaptasi tetap berlisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.id) dan mencantumkan sumber di pembahasan.
- Soal latihan ini dibuat untuk UTBK OTW. Pemeriksaan otomatis mencakup jumlah per subtes, lima pilihan berbeda, indeks kunci, keberadaan pembahasan, dan pengulangan soal lengkap. Jalankan `python paket/verify.py` dari akar repositori. Validasi struktur saja tidak dapat membuktikan bahwa isi setiap soal tepat. Paket belum ditelaah satu per satu oleh guru.
- Sembilan soal awal di setiap berkas dipertahankan pada posisi semula. Riwayat dan sesi lama memakai panjang daftar jawaban yang tersimpan. Perbaiki salah ketik di tempat dan pertahankan urutan pilihan agar riwayat siswa tetap sesuai.
