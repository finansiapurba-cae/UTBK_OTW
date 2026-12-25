window.UTBK_CONTENT = [
  {
    "id": "pu",
    "description": "Cari pola, baca aturan, lalu tentukan apa yang bisa kamu simpulkan.",
    "lessons": [
      {
        "title": "Mencari pola dari beberapa contoh",
        "body": "Lihat apa yang terjadi beberapa kali. Dari situ, kamu bisa membuat dugaan. Cara berpikir ini disebut penalaran induktif.",
        "example": "Tiga kali kamu ke kantin saat istirahat pertama, antreannya selalu panjang. Kamu boleh menduga kantin sering ramai pada jam itu. Untuk tahu apakah antreannya panjang setiap hari, kamu perlu melihat hari-hari lain juga."
      },
      {
        "title": "Memakai aturan untuk mencari jawaban",
        "body": "Mulai dari aturan yang sudah jelas. Cek apakah orang atau benda dalam soal memenuhi aturan itu. Dari situ kamu tahu apa yang pasti benar. Cara ini disebut penalaran deduktif.",
        "example": "Semua finalis mendapat kartu biru. Dina masuk final, jadi Dina pasti mendapat kartu biru. Raka juga punya kartu biru. Apakah Raka pasti finalis? Belum tentu. Bisa saja panitia juga mendapat kartu biru."
      },
      {
        "title": "Melihat hubungan antarangka",
        "body": "Cari apa yang tetap dalam soal. Kalau sebuah mesin bekerja sama cepat dari awal sampai akhir, cari dulu berapa banyak yang selesai dalam satu menit.",
        "example": "Mesin mencetak 24 lembar dalam 3 menit. Dalam 1 menit, hasilnya 24 ÷ 3 = 8 lembar. Untuk mencetak 80 lembar, mesin perlu 80 ÷ 8 = 10 menit."
      }
    ],
    "questions": [
      {
        "passage": "Selama empat Sabtu, pustakawan menghitung pengunjung pada jam yang sama. Setiap kali ada sesi mendongeng, jumlah pengunjung lebih tinggi daripada pada Sabtu tanpa sesi tersebut.",
        "prompt": "Simpulan mana yang paling kuat didukung pengamatan ini?",
        "options": [
          "Semua pengunjung datang khusus untuk sesi mendongeng.",
          "Menambah sesi pada hari apa pun pasti menaikkan jumlah pengunjung.",
          "Pada Sabtu yang diamati, sesi mendongeng berkaitan dengan jumlah pengunjung yang lebih tinggi.",
          "Jumlah pengunjung pada hari kerja selalu lebih rendah daripada pada Sabtu."
        ],
        "answer": 2,
        "explanation": "Pengamatan hanya mencakup empat Sabtu pada jam tertentu. Polanya mendukung adanya hubungan dalam pengamatan tersebut. Alasan kedatangan dan kondisi pada hari lain belum diketahui."
      },
      {
        "passage": "Setiap paket yang lolos pemeriksaan diberi segel. Semua paket bersegel masuk ke rak A. Paket K tidak masuk ke rak A.",
        "prompt": "Apa yang pasti benar tentang paket K?",
        "options": [
          "Paket K lolos pemeriksaan tetapi belum dikirim.",
          "Paket K tidak lolos pemeriksaan.",
          "Paket K bersegel dan berada di rak B.",
          "Paket K belum pernah diperiksa."
        ],
        "answer": 1,
        "explanation": "Jika K lolos pemeriksaan, K pasti bersegel dan masuk ke rak A. Karena K tidak masuk ke rak A, K tidak lolos. K mungkin sudah diperiksa dan gagal, sehingga kita tidak bisa memastikan bahwa K belum pernah diperiksa."
      },
      {
        "passage": "Panitia mencampur konsentrat dan air dengan rasio volume 2 banding 5. Sebanyak 14 liter campuran sudah dibuat. Panitia menambahkan 3 liter konsentrat.",
        "prompt": "Berapa liter air yang perlu ditambahkan agar rasio awal tetap sama?",
        "options": [
          "3 liter",
          "5 liter",
          "6 liter",
          "7,5 liter"
        ],
        "answer": 3,
        "explanation": "Tambahan konsentrat dan air harus mengikuti rasio yang sama. Setiap 2 liter konsentrat membutuhkan 5 liter air, jadi untuk 3 liter konsentrat perlu 3 × 5 ÷ 2 = 7,5 liter air."
      },
      {
        "passage": "Setelah perpustakaan memperpanjang jam buka malam, peminjaman buku mingguan naik. Pengelola menduga tambahan waktu malam mendorong kenaikan itu.",
        "prompt": "Informasi tambahan mana yang paling memperkuat dugaan pengelola?",
        "options": [
          "Catatan menunjukkan peminjaman pada jam lama stabil dan hampir seluruh kenaikan terjadi pada jam tambahan.",
          "Warna kartu anggota berubah pada bulan yang sama.",
          "Sebagian petugas lebih menyukai sif pagi.",
          "Beberapa buku yang dipinjam diterbitkan lebih dari lima tahun lalu."
        ],
        "answer": 0,
        "explanation": "Jika peminjaman pada jam lama stabil dan hampir semua tambahan transaksi berlangsung pada jam baru, catatan transaksi menghubungkan kenaikan dengan perpanjangan layanan."
      },
      {
        "passage": "Pada jadwal awal, 6 relawan selesai mengemas 180 buku dalam 2 jam. Semua relawan bekerja dengan laju tetap yang sama dan dapat bekerja bersamaan.",
        "prompt": "Berapa relawan yang diperlukan untuk mengemas 270 buku dalam 3 jam?",
        "options": [
          "4 relawan",
          "6 relawan",
          "8 relawan",
          "9 relawan"
        ],
        "answer": 1,
        "explanation": "Satu relawan mengemas 180 ÷ (6 × 2) = 15 buku per jam. Dalam 3 jam, satu relawan mengemas 45 buku. Untuk 270 buku diperlukan 270 ÷ 45 = 6 relawan."
      }
    ]
  },
  {
    "id": "ppu",
    "description": "Cari arti kata dan pahami apa yang ingin disampaikan penulis.",
    "lessons": [
      {
        "title": "Apa arti kata ini di kalimatnya?",
        "body": "Kata yang sama bisa punya beberapa arti. Baca kalimat di sekitarnya, lalu coba ganti kata itu dengan salah satu arti. Apakah kalimatnya masih masuk akal?",
        "example": "“Mobil perpustakaan itu menjangkau tiga desa. Setiap minggu, warga di sana bisa meminjam buku.” Kalimat kedua memberi petunjuk. Di sini, “menjangkau” berarti datang dan melayani warga di tiga desa itu."
      },
      {
        "title": "Apa inti paragrafnya?",
        "body": "Bayangkan kamu harus menceritakan isi paragraf kepada teman dalam satu kalimat. Pilih kalimat yang mencakup semua contoh penting. Itulah gagasan utama.",
        "example": "Di museum, pengunjung tunanetra bisa meraba peta, mendengar petunjuk suara, dan membaca label Braille. Apa kesamaan ketiganya? Semuanya membantu pengunjung tunanetra mengenali isi museum. Itulah inti paragraf."
      },
      {
        "title": "Kata “ini” menunjuk ke apa?",
        "body": "Kalau kamu membaca kata “ini” atau “tersebut”, lihat kalimat sebelumnya. Coba sebutkan langsung benda atau tindakan yang dimaksud. Bacalah lagi untuk mengecek artinya.",
        "example": "“Sekolah memindahkan latihan ke pagi hari. Langkah ini membuat sore siswa lebih senggang.” Langkah apa? Memindahkan latihan ke pagi hari. Kalimat kedua menjelaskan hasil dari langkah itu."
      }
    ],
    "questions": [
      {
        "passage": "Daftar narasumber awal terlalu panjang untuk satu sesi. Tim kemudian menyaring usulan berdasarkan kesesuaian pengalaman tiap calon dengan tema diskusi.",
        "prompt": "Apa makna kata “menyaring” dalam teks?",
        "options": [
          "Mendaftarkan semua calon",
          "Mengundang calon secara bergantian",
          "Menyembunyikan identitas calon",
          "Menyeleksi calon menurut kriteria"
        ],
        "answer": 3,
        "explanation": "Daftar awal terlalu panjang dan pengalaman calon diperiksa berdasarkan tema. Kedua petunjuk itu menunjukkan proses seleksi."
      },
      {
        "passage": "Di bengkel sepeda sekolah, siswa berlatih mengukur tekanan ban dengan alat ukur. Mereka juga mencatat jenis kerusakan dan memperkirakan biaya penggantian suku cadang. Catatan itu dipakai untuk berdiskusi tentang keputusan perbaikan.",
        "prompt": "Gagasan utama paragraf tersebut adalah …",
        "options": [
          "Harga suku cadang menentukan jadwal bengkel.",
          "Kegiatan bengkel sepeda melatih siswa menggunakan pengukuran dan catatan untuk mengambil keputusan.",
          "Tekanan ban harus diperiksa setiap hari.",
          "Semua kerusakan sepeda dapat diperbaiki oleh siswa."
        ],
        "answer": 1,
        "explanation": "Jawaban ini mencakup pengukuran, pencatatan, dan penggunaan hasilnya. Pilihan lain hanya menyentuh satu rincian atau menambahkan klaim di luar teks."
      },
      {
        "passage": "Pengurus menetapkan pengembalian alat pada hari Jumat agar teknisi bisa memeriksa kondisinya sebelum akhir pekan. Ketentuan tersebut mulai berlaku pekan depan.",
        "prompt": "Frasa “ketentuan tersebut” merujuk pada …",
        "options": [
          "jadwal pengembalian alat pada hari Jumat",
          "kondisi semua alat sebelum dipinjam",
          "lama waktu teknisi bekerja",
          "hari pertama pekan depan"
        ],
        "answer": 0,
        "explanation": "Hal yang ditetapkan pengurus adalah jadwal pengembalian. Pemeriksaan oleh teknisi menjelaskan alasan penetapan jadwal itu."
      },
      {
        "passage": "(1) Sampai bulan lalu, pendaftar harus datang ke loket untuk memilih jadwal kelas. (2) Kini, pendaftar dapat memilih jadwal secara daring dari rumah.",
        "prompt": "Apa hubungan kalimat (2) dengan kalimat (1)?",
        "options": [
          "Menjelaskan penyebab prosedur lama",
          "Memberi contoh orang yang memilih loket",
          "Menunjukkan perubahan prosedur dari waktu ke waktu",
          "Merinci kendala memilih kelas daring"
        ],
        "answer": 2,
        "explanation": "Penanda waktu “sampai bulan lalu” dan “kini” membandingkan prosedur lama dengan prosedur yang berlaku sekarang."
      },
      {
        "passage": "Pada pekan pertama, siswa bebas memilih buku apa pun. Pada pekan kedua, guru membatasi pilihan pada cerita pendek agar seluruh kelas punya cukup waktu untuk berdiskusi.",
        "prompt": "Dalam konteks kalimat kedua, kata yang paling dekat maknanya dengan “membatasi” adalah …",
        "options": [
          "mempercepat",
          "mempersempit",
          "merahasiakan",
          "memperbanyak"
        ],
        "answer": 1,
        "explanation": "Pilihan awal mencakup semua buku, kemudian hanya mencakup cerita pendek. Guru mempersempit cakupan pilihan buku."
      }
    ]
  },
  {
    "id": "pbm",
    "description": "Latihan memperbaiki kalimat dan menyusun paragraf supaya enak dibaca.",
    "lessons": [
      {
        "title": "Membuat kalimat jelas dan ringkas",
        "body": "Tanyakan dua hal: siapa yang melakukan sesuatu, dan apa yang ia lakukan? Buang kata yang mengulang arti. Kalau ada beberapa tindakan dalam satu daftar, tulis dengan bentuk yang sama.",
        "example": "“Para siswa-siswa bertugas mencatat, pemeriksaan, dan melaporkan hasil.” Cukup pakai “para siswa”. Lalu rapikan tiga tugasnya: “Para siswa bertugas mencatat data, memeriksa data, dan melaporkan hasil.”"
      },
      {
        "title": "Kapan “di” dipisah? Kapan pakai koma?",
        "body": "Kalau “di” menunjukkan tempat, beri spasi, seperti “di kelas”. Kalau “di-” melekat pada tindakan, gabungkan, seperti “dibaca”. Pakai koma setelah bagian pembuka seperti “setelah bel berbunyi”.",
        "example": "“Setelah dicuci, gelas disimpan di lemari.” “Dicuci” dan “disimpan” menyebut tindakan pada gelas. “Di lemari” menjawab pertanyaan “di mana?”. Koma menutup bagian “setelah dicuci”."
      },
      {
        "title": "Mengurutkan kalimat dalam paragraf",
        "body": "Kenalkan dulu benda atau kejadian yang dibahas. Sesudah itu, barulah gunakan kata seperti “itu” atau “tersebut”. Jika urutan waktunya penting, tunjukkan dengan kata seperti “lalu”.",
        "example": "“Perpustakaan mendapat kiriman buku. Salah satu buku itu adalah atlas. Atlas tersebut lalu diletakkan di rak peta.” Kita tahu atlas mana yang dimaksud karena buku itu sudah dikenalkan di kalimat sebelumnya."
      }
    ],
    "questions": [
      {
        "passage": "Dalam laporan tertulis terdapat kalimat “Para peserta-peserta mengumpulkan lembar jawaban sebelum pulang.”",
        "prompt": "Perbaikan mana yang menghilangkan penanda jamak ganda dan mempertahankan makna?",
        "options": [
          "Seorang peserta mengumpulkan lembar jawaban sebelum pulang.",
          "Para peserta mengumpulkan lembar jawaban sebelum pulang.",
          "Para peserta pulang sebelum mengumpulkan lembar jawaban.",
          "Lembar jawaban dikumpulkan kepada para peserta sebelum pulang."
        ],
        "answer": 1,
        "explanation": "Kata para sudah menandai kelompok yang jamak. Menghapus pengulangan pada peserta-peserta mempertahankan pelaku, tindakan, dan urutan waktu."
      },
      {
        "passage": "",
        "prompt": "Kalimat mana yang menuliskan awalan di- dan kata depan di dengan tepat?",
        "options": [
          "Poster di cetak di kantor lalu ditempel di kelas.",
          "Poster dicetak dikantor lalu ditempel di kelas.",
          "Poster dicetak di kantor lalu di tempel dikelas.",
          "Poster dicetak di kantor lalu ditempel di kelas."
        ],
        "answer": 3,
        "explanation": "Dicetak dan ditempel adalah kata kerja pasif sehingga awalan di- melekat. Kantor dan kelas menunjukkan tempat sehingga kata depan di ditulis terpisah."
      },
      {
        "passage": "(1) Hasil pengukuran itu kemudian dibandingkan dengan data bulan lalu. (2) Petugas terlebih dahulu mengukur tinggi air di tiga titik sungai. (3) Perbandingan tersebut menunjukkan kenaikan terbesar di titik paling hilir.",
        "prompt": "Urutan mana yang membentuk paragraf padu?",
        "options": [
          "(1), (3), (2)",
          "(3), (2), (1)",
          "(2), (1), (3)",
          "(2), (3), (1)"
        ],
        "answer": 2,
        "explanation": "Kalimat (2) memperkenalkan pengukuran. Hasilnya dirujuk oleh kalimat (1). Sesudah proses membandingkan diperkenalkan, kalimat (3) dapat menyatakan temuannya."
      },
      {
        "passage": "Tim dokumentasi bertugas memotret acara, menyunting gambar, dan ___ hasilnya ke arsip sekolah.",
        "prompt": "Kata mana yang melengkapi kalimat dengan bentuk yang sejajar?",
        "options": [
          "mengunggah",
          "unggahan",
          "pengunggahan",
          "diunggah"
        ],
        "answer": 0,
        "explanation": "Memotret dan menyunting adalah verba aktif yang menyatakan tugas tim. Verba aktif mengunggah melanjutkan pola tersebut dan cocok dengan objek hasilnya."
      },
      {
        "passage": "",
        "prompt": "Kalimat mana yang menggunakan tanda koma dengan tepat?",
        "options": [
          "Karena, jalur timur ditutup bus melewati pasar.",
          "Karena jalur timur, ditutup bus melewati pasar.",
          "Karena jalur timur ditutup bus, melewati pasar.",
          "Karena jalur timur ditutup, bus melewati pasar."
        ],
        "answer": 3,
        "explanation": "Anak kalimat “Karena jalur timur ditutup” berada di awal. Koma memisahkannya dari induk kalimat “bus melewati pasar”."
      }
    ]
  },
  {
    "id": "pk",
    "description": "Latihan memakai angka, membaca data, dan menghitung ukuran.",
    "lessons": [
      {
        "title": "Mencari angka yang belum diketahui",
        "body": "Pakai huruf seperti x untuk angka yang ingin kamu cari. Misalnya, x adalah harga awal sebuah barang. Kalau diskonnya 20%, kamu membayar 80% dari harga awal. Jadi, harga setelah diskon sama dengan 0,8 × x.",
        "example": "Kamu membayar Rp64.000 setelah mendapat diskon 20%. Berarti 0,8 × x = 64.000. Bagi kedua sisi dengan 0,8. Harga awalnya Rp80.000. Coba hitung lagi. 20% dari Rp80.000 adalah Rp16.000, dan Rp80.000 − Rp16.000 = Rp64.000."
      },
      {
        "title": "Keliling dan luas",
        "body": "Bayangkan kamu memasang pita di tepi foto. Panjang pita yang kamu perlukan adalah keliling foto. Kalau kamu menutup permukaan foto dengan kertas, yang perlu kamu cari adalah luasnya.",
        "example": "Foto berukuran 3 cm × 5 cm. Kelilingnya 3 + 5 + 3 + 5 = 16 cm. Luasnya 3 × 5 = 15 cm². Kalau panjang dan lebarnya masing-masing menjadi dua kali lipat, luasnya menjadi 6 × 10 = 60 cm². Foto baru empat kali lebih luas."
      },
      {
        "title": "Menghitung rata-rata dan peluang",
        "body": "Untuk mencari rata-rata, jumlahkan semua nilai lalu bagi dengan banyaknya nilai. Peluang menunjukkan seberapa besar kemungkinan sesuatu terjadi. Saat mengambil benda secara acak, hitung berapa benda yang kamu inginkan dari semua benda yang bisa terambil.",
        "example": "Rata-rata dari 4, 6, dan 8 adalah (4 + 6 + 8) ÷ 3 = 6.\n\nDi kantong ada 3 kelereng putih dan 2 hitam. Kamu ingin mengambil dua kelereng putih. Peluang putih pada pengambilan pertama adalah 3/5. Kalau yang pertama putih dan kamu simpan, tinggal 2 putih dari 4 kelereng. Peluang keduanya putih adalah 3/5 × 2/4 = 3/10."
      }
    ],
    "questions": [
      {
        "passage": "Setelah naik 25%, harga sebuah barang menjadi Rp150.000.",
        "prompt": "Berapa harga barang sebelum kenaikan?",
        "options": [
          "Rp112.500",
          "Rp125.000",
          "Rp120.000",
          "Rp135.000"
        ],
        "answer": 2,
        "explanation": "Harga akhir adalah 125% dari harga awal. Harga awal = 150.000 ÷ 1,25 = Rp120.000. Cek dengan menambahkan 25% × 120.000 = Rp30.000."
      },
      {
        "passage": "Dua buku tulis dan satu pena berharga Rp19.000. Satu buku tulis dan dua pena berharga Rp17.000. Setiap buku tulis memiliki harga yang sama, begitu juga setiap pena.",
        "prompt": "Berapa harga satu buku tulis dan satu pena?",
        "options": [
          "Rp12.000",
          "Rp11.000",
          "Rp13.000",
          "Rp18.000"
        ],
        "answer": 0,
        "explanation": "Jumlahkan kedua transaksi. Tiga buku tulis dan tiga pena berharga Rp36.000. Membagi tiga memberi harga satu buku tulis dan satu pena, yaitu Rp12.000."
      },
      {
        "passage": "Keliling sebuah persegi panjang adalah 34 cm. Panjangnya 3 cm lebih besar daripada lebarnya.",
        "prompt": "Berapa luas persegi panjang tersebut?",
        "options": [
          "51 cm²",
          "60 cm²",
          "68 cm²",
          "70 cm²"
        ],
        "answer": 3,
        "explanation": "Jumlah panjang dan lebar adalah 34 ÷ 2 = 17 cm. Jika lebar x, maka x + (x + 3) = 17 sehingga x = 7. Panjangnya 10 cm dan luasnya 10 × 7 = 70 cm²."
      },
      {
        "passage": "Rata-rata nilai enam peserta adalah 72. Setelah nilai seorang peserta tambahan dimasukkan, rata-rata tujuh peserta menjadi 74.",
        "prompt": "Berapa nilai peserta tambahan itu?",
        "options": [
          "76",
          "80",
          "86",
          "88"
        ],
        "answer": 2,
        "explanation": "Total nilai awal 6 × 72 = 432. Total nilai baru 7 × 74 = 518. Selisih 518 − 432 = 86 adalah nilai peserta tambahan."
      },
      {
        "passage": "Kotak berisi empat kartu merah dan dua kartu biru. Dua kartu diambil secara acak, satu per satu, tanpa pengembalian.",
        "prompt": "Berapa peluang kedua kartu yang terambil berwarna biru?",
        "options": [
          "1/9",
          "1/15",
          "1/6",
          "1/3"
        ],
        "answer": 1,
        "explanation": "Peluang kartu pertama biru adalah 2/6. Setelah satu kartu biru diambil, tersisa satu kartu biru dari lima kartu. Kalikan 2/6 × 1/5 = 1/15."
      }
    ]
  },
  {
    "id": "lip",
    "description": "Baca teks tentang sains, masyarakat, atau budaya. Cari bukti yang mendukung penjelasan penulis.",
    "lessons": [
      {
        "title": "Apa buktinya?",
        "body": "Cari kalimat yang ingin dibuktikan penulis. Kalimat itu disebut klaim. Lalu cari angka atau kejadian yang dipakai sebagai bukti. Tanyakan siapa saja yang ikut diamati.",
        "example": "Di kelas Rani, 18 dari 25 siswa memilih belajar pagi. Jadi, kebanyakan siswa di kelas Rani lebih suka belajar pagi. Bagaimana dengan kelas lain? Kita perlu menanyakan pilihan mereka juga."
      },
      {
        "title": "Angka ini dihitung dari berapa orang?",
        "body": "Sebelum membandingkan angka, cek apa yang dihitung, kapan, dan dari berapa orang. Untuk mencari persentase, bagi jumlah orang yang kamu maksud dengan jumlah seluruh orang dalam kelompok itu, lalu kalikan 100%.",
        "example": "Senin, 12 dari 60 pengunjung membawa botol minum sendiri. Itu 20%. Selasa, 15 dari 100 pengunjung membawanya. Itu 15%. Pada Selasa ada lebih banyak orang yang membawa botol, tetapi persentasenya lebih kecil karena pengunjungnya juga lebih banyak."
      },
      {
        "title": "Apa yang bisa kita pelajari dari dua sumber?",
        "body": "Baca sumber pertama dan catat apa yang bisa kamu ketahui darinya. Lakukan hal yang sama pada sumber kedua. Lalu cek apakah keduanya membahas orang, tempat, dan waktu yang sama.",
        "example": "Di denah pasar, lorongnya terlihat lebar. Menurut pedagang, setiap pagi ada peti sayur di lorong itu. Denah memberi tahu lebar lorong. Cerita pedagang membantu kita memahami mengapa pembeli tetap sulit lewat pada pagi hari."
      }
    ],
    "questions": [
      {
        "passage": "Selama lima siang cerah, siswa mengukur suhu permukaan dua halaman sekolah pada waktu yang sama. Halaman A beraspal dan terpapar matahari. Halaman B berpaving dan dinaungi pohon. Suhu rata-rata A adalah 43°C dan B adalah 34°C.",
        "prompt": "Simpulan manakah yang paling kuat didukung pengamatan itu?",
        "options": [
          "Naungan pohon menurunkan suhu persis 9°C pada semua jenis halaman.",
          "Aspal menjadi satu-satunya penyebab perbedaan suhu.",
          "Dalam kondisi pengamatan, permukaan halaman B rata-rata lebih sejuk daripada A.",
          "Selisih suhu udara kedua halaman mencapai rata-rata 9°C."
        ],
        "answer": 2,
        "explanation": "Siswa mengukur suhu permukaan. Bahan permukaan dan kondisi naungan berbeda sekaligus, sehingga data mendukung perbandingan kedua halaman selama pengukuran. Pengaruh setiap faktor perlu diuji tersendiri."
      },
      {
        "passage": "Museum desa memiliki dua catatan tentang sebuah jembatan bambu. Buku kas tahun 1932 mencatat pembayaran untuk mengganti lantai jembatan. Dalam wawancara tahun 1970, seorang warga mengingat pernah menyeberanginya saat kecil, sekitar tahun 1928.",
        "prompt": "Untuk memperkirakan kapan jembatan pertama kali dibangun, bagaimana kedua sumber sebaiknya digunakan?",
        "options": [
          "Gunakan buku kas untuk memastikan jembatan sudah ada pada 1932 dan cari bukti lain yang dapat menguatkan ingatan tentang 1928.",
          "Gunakan 1932 sebagai tahun pembangunan karena tercantum dalam dokumen tertulis.",
          "Tetapkan 1928 sebagai tahun pembangunan karena itu tahun paling awal yang disebut.",
          "Ambil tahun tengah antara kedua angka sebagai tahun pembangunan."
        ],
        "answer": 0,
        "explanation": "Penggantian lantai menunjukkan jembatan sudah berdiri pada 1932. Ingatan warga memberi petunjuk bahwa jembatan mungkin sudah ada sebelumnya. Kedua sumber belum menyebut peristiwa pembangunannya."
      },
      {
        "passage": "Kelurahan memasang rak buku di dua halte. Selama pekan pertama, halte Utara mencatat 24 peminjam dari 80 pengguna. Halte Selatan mencatat 32 peminjam dari 160 pengguna. Pengelola ingin mengetahui di halte mana proporsi pengguna yang meminjam lebih tinggi.",
        "prompt": "Pernyataan manakah yang menjawab pertanyaan pengelola?",
        "options": [
          "Selatan lebih tinggi karena jumlah peminjamnya delapan orang lebih banyak.",
          "Proporsinya sama karena kedua halte memiliki rak buku.",
          "Selatan lebih tinggi karena jumlah penggunanya dua kali lipat.",
          "Utara lebih tinggi karena 30% penggunanya meminjam, sedangkan di Selatan 20%."
        ],
        "answer": 3,
        "explanation": "Gunakan seluruh pengguna setiap halte sebagai penyebut. Di Utara, 24 ÷ 80 = 30%. Di Selatan, 32 ÷ 160 = 20%."
      },
      {
        "passage": "Sebuah pameran kain menampilkan dua jenis keterangan. Label pertama menjelaskan arti motif menurut penenun. Label kedua menampilkan catatan dagang tentang tujuan pengiriman kain. Kurator berpendapat bahwa kain yang sama dapat bercerita tentang nilai setempat sekaligus hubungan antardaerah.",
        "prompt": "Pasangan bukti mana yang paling sesuai untuk menguatkan pendapat kurator?",
        "options": [
          "Dua catatan pengiriman kain yang memuat berat dan harga.",
          "Penjelasan penenun tentang motif panen dan catatan pengiriman kain bermotif itu ke pulau lain.",
          "Dua foto motif panen yang sama dari sudut berbeda.",
          "Daftar jumlah pengunjung pameran dan harga tiket."
        ],
        "answer": 1,
        "explanation": "Penjelasan penenun mendukung pembacaan nilai setempat. Catatan pengiriman kain yang sama mendukung adanya hubungan antardaerah."
      },
      {
        "passage": "Tim sekolah menimbang sisa makan siang selama dua pekan. Pada pekan pertama, rata-rata sisa makanan 11 kg per hari. Pada pekan kedua, tim memasang poster ajakan mengambil makanan secukupnya dan rata-rata sisa turun menjadi 8 kg. Pada pekan kedua pula, sebagian siswa mengikuti kegiatan di luar sekolah.",
        "prompt": "Data tambahan apa yang paling langsung membantu memeriksa penjelasan bahwa penurunan terjadi karena lebih sedikit siswa yang makan?",
        "options": [
          "Harga tinta untuk mencetak poster.",
          "Jumlah warna yang digunakan pada poster.",
          "Jumlah porsi yang disajikan setiap hari pada kedua pekan.",
          "Jumlah tempat sampah yang ada di ruang guru."
        ],
        "answer": 2,
        "explanation": "Jumlah porsi memungkinkan tim membandingkan sisa makanan per porsi. Jika sisa per porsi tetap, turunnya berat total dapat dijelaskan oleh berkurangnya porsi yang disajikan."
      }
    ]
  },
  {
    "id": "lbi",
    "description": "Baca teks bahasa Inggris pendek. Temukan pesan utamanya dan kata-kata yang memberi petunjuk.",
    "lessons": [
      {
        "title": "Apa inti bacaan dan tujuan penulis?",
        "body": "Main idea berarti gagasan utama. Purpose berarti tujuan penulis. Coba ceritakan isi bacaan dalam satu kalimat, lalu tanyakan apa yang ingin ditunjukkan penulis.",
        "example": "“The library added a quiet hour. The same number of people came, but they stayed longer.” Jumlah pengunjung tetap sama, tetapi mereka tinggal lebih lama. Penulis ingin menunjukkan perubahan setelah perpustakaan menyediakan jam tenang."
      },
      {
        "title": "Menyimpulkan dari petunjuk dalam teks",
        "body": "Inference berarti kesimpulan yang bisa kamu tarik dari petunjuk bacaan. Cari dulu kata yang mendukung jawabanmu. Perhatikan juga some (sebagian) dan may (mungkin) supaya kesimpulanmu tidak terlalu luas.",
        "example": "“Maya filled her notebook yesterday. Today she brought a spare one.” Kemarin buku catatan Maya penuh. Hari ini ia membawa buku cadangan. Kita bisa menduga Maya ingin punya cukup tempat untuk mencatat. Kita belum tahu berapa lama acaranya."
      },
      {
        "title": "Menebak arti kata dari kalimat sekitar",
        "body": "Cari petunjuk sebelum dan sesudah kata yang sulit. Kata but (tetapi) sering menunjukkan perbedaan. For example (misalnya) biasanya diikuti contoh yang membantu menjelaskan arti.",
        "example": "“The trail was once obscure, but now every hiker knows about it.” Sekarang setiap pendaki tahu jalur itu. Karena ada kata but, keadaan dulu berbeda. Jadi, obscure di sini berarti “kurang dikenal”."
      }
    ],
    "questions": [
      {
        "passage": "When the town introduced a mobile library, its busiest stop was a small square beside the bus station. The librarian first assumed that commuters loved the selection. Yet when the bus timetable changed, visits fell, although the books stayed the same. Moving the van to meet the new bus times brought readers back.",
        "prompt": "Which statement best captures the main idea?",
        "options": [
          "Readers stopped visiting because the library changed its collection.",
          "At this stop, the fit between bus and library schedules mattered to attendance.",
          "Commuters preferred the mobile library to every other way of getting books.",
          "The librarian persuaded the town to restore its old bus timetable."
        ],
        "answer": 1,
        "explanation": "Koleksi buku tetap sama. Jumlah pengunjung turun setelah jadwal bus berubah dan pulih ketika waktu layanan perpustakaan disesuaikan. Urutan ini menjadikan kesesuaian jadwal sebagai gagasan utama."
      },
      {
        "passage": "The first sign read, 'Return tools promptly.' Few borrowers knew what promptly meant in practice. The workshop replaced it with, 'Bring tools back by noon the next day.' The new wording narrowed the room for interpretation.",
        "prompt": "What does “narrowed the room for interpretation” mean here?",
        "options": [
          "It made the return counter physically smaller.",
          "It reduced the number of people allowed to borrow tools.",
          "It encouraged borrowers to choose any convenient return time.",
          "It made the expected return time more precise."
        ],
        "answer": 3,
        "explanation": "Tanda kedua memberi tenggat yang spesifik, yaitu pukul dua belas keesokan harinya. Frasa tersebut menggambarkan berkurangnya kemungkinan tafsir tentang kapan alat harus dikembalikan."
      },
      {
        "passage": "At a school exhibition, visitors could scan a code to hear an artist describe her painting. Of the visitors who scanned it, most listened to the whole recording. The organisers took this as proof that most exhibition visitors wanted audio guides. They had recorded no information about visitors who walked past the code.",
        "prompt": "Which assumption is central to the organisers’ conclusion?",
        "options": [
          "Visitors who scanned the code had preferences representative of visitors as a whole.",
          "The artist used the same colours in all her paintings.",
          "Every visitor listened to the recording more than once.",
          "The exhibition sold more tickets after the code was introduced."
        ],
        "answer": 0,
        "explanation": "Panitia menarik kesimpulan tentang semua pengunjung dari kelompok yang memilih memindai kode. Kesimpulan itu bergantung pada anggapan bahwa minat kelompok tersebut mewakili seluruh pengunjung."
      },
      {
        "passage": "Text A: A theatre manager notes that online reservations helped the team predict how many seats to prepare. Text B: A neighbourhood organiser reports that some residents missed performances because they could only reserve seats online and had limited internet access.",
        "prompt": "How do the two texts relate to each other?",
        "options": [
          "Text B verifies the manager's estimate of how many seats were needed.",
          "Both texts argue that online reservations should be the only option.",
          "Text B adds an access concern to the planning benefit described in Text A.",
          "Text A explains why residents in Text B had limited internet access."
        ],
        "answer": 2,
        "explanation": "Teks A membahas kemudahan perencanaan bagi pengelola. Teks B menambahkan sudut pandang warga yang kesulitan mengakses sistem. Kedua temuan bisa terjadi bersamaan."
      },
      {
        "passage": "A student team recorded the sound of a market at dawn, noon, and dusk. They had planned to label the loudest clip 'the busiest moment'. Before doing so, they heard a delivery truck idling beside the microphone in the dawn clip. They decided to count people in photographs taken at the same times.",
        "prompt": "Why did the team turn to the photographs?",
        "options": [
          "To learn where the delivery truck would go next.",
          "To check crowd size with evidence less affected by the truck's noise.",
          "To replace the microphone with a louder device.",
          "To establish that the market was always empty at dawn."
        ],
        "answer": 1,
        "explanation": "Suara mesin truk dapat membuat rekaman terdengar ramai meski jumlah orang sedikit. Foto pada waktu yang sama memberi cara lain untuk memeriksa jumlah orang."
      }
    ]
  },
  {
    "id": "pm",
    "description": "Pakai hitungan untuk menjawab pertanyaan sehari-hari, seperti berapa kotak ubin yang harus dibeli.",
    "lessons": [
      {
        "title": "Menghitung biaya tetap dan biaya per jam",
        "body": "Pisahkan biaya yang kamu bayar satu kali dari biaya yang bertambah tiap jam. Kalau anggaranmu terbatas, kurangi dulu anggaran dengan biaya tetap. Sisanya bisa dipakai untuk membayar waktu sewa.",
        "example": "Sewa sepeda punya biaya awal Rp8.000 ditambah Rp3.000 per jam. Kamu membawa Rp20.000. Setelah membayar biaya awal, tersisa Rp20.000 − Rp8.000 = Rp12.000. Uang itu cukup untuk Rp12.000 ÷ Rp3.000 = 4 jam. Sewa 5 jam akan menghabiskan Rp23.000."
      },
      {
        "title": "Mengubah ukuran denah ke ukuran asli",
        "body": "Skala 1 : 200 berarti 1 cm pada denah mewakili 200 cm atau 2 m di tempat sebenarnya. Ubah panjang dan lebar ke ukuran asli dulu. Setelah itu, kalikan keduanya untuk mencari luas.",
        "example": "Pada denah 1 : 200, lantai kelas berukuran 3 cm × 4 cm. Ukuran aslinya 6 m × 8 m, jadi luasnya 48 m². Satu kotak ubin cukup untuk 5 m². Sembilan kotak hanya menutup 45 m². Untuk menutup seluruh lantai, kamu perlu 10 kotak."
      },
      {
        "title": "Menggabungkan rata-rata dan menghitung peluang",
        "body": "Kalau ingin mencari rata-rata dua kelompok, hitung dulu total tiap kelompok. Gabungkan totalnya dan bagi dengan jumlah semua orang. Kalau soal meminta peluang memilih dua orang, hitung lagi siapa yang masih bisa terpilih setelah orang pertama dipilih.",
        "example": "Dalam lomba lari, 8 peserta berlari rata-rata 5 km dan 2 peserta lain rata-rata 10 km. Jarak mereka jika dijumlahkan adalah (8 × 5) + (2 × 10) = 60 km. Rata-rata untuk 10 peserta adalah 60 ÷ 10 = 6 km.\n\nDua peserta dipilih acak untuk diwawancarai. Peluang keduanya berasal dari kelompok yang berisi 2 orang tadi adalah 2/10 × 1/9 = 1/45. Setelah orang pertama terpilih, hanya 1 orang dari kelompok itu yang tersisa."
      }
    ],
    "questions": [
      {
        "passage": "Sebuah percetakan menawarkan paket A dengan biaya tetap Rp45.000 dan Rp800 per lembar. Paket B mengenakan biaya tetap Rp15.000 dan Rp1.300 per lembar. Semua lembar dicetak dengan spesifikasi yang sama.",
        "prompt": "Berapa jumlah lembar paling sedikit agar biaya paket A lebih rendah daripada paket B?",
        "options": [
          "59 lembar",
          "60 lembar",
          "61 lembar",
          "75 lembar"
        ],
        "answer": 2,
        "explanation": "Untuk x lembar, 45.000 + 800x < 15.000 + 1.300x memberi 30.000 < 500x atau x > 60. Pada 60 lembar biaya kedua paket sama. Bilangan bulat berikutnya adalah 61."
      },
      {
        "passage": "Bak penampung berisi 180 liter air dan berkapasitas 420 liter. Pompa memasukkan 18 liter per menit, sementara keran mengalirkan keluar 6 liter per menit. Setelah keduanya bekerja selama 10 menit, keran ditutup. Pompa tetap bekerja dengan laju yang sama.",
        "prompt": "Berapa lama lagi sejak keran ditutup sampai bak penuh?",
        "options": [
          "6 menit 40 detik",
          "10 menit",
          "13 menit 20 detik",
          "16 menit 40 detik"
        ],
        "answer": 0,
        "explanation": "Selama 10 menit pertama, volume bertambah (18 − 6) × 10 = 120 liter sehingga isinya 300 liter. Sisa 120 liter diisi dengan laju 18 liter per menit. Waktunya 120 ÷ 18 = 6⅔ menit, yaitu 6 menit 40 detik."
      },
      {
        "passage": "Pada denah berskala 1 : 250, sebuah taman berbentuk persegi panjang berukuran 4 cm × 6 cm. Sebanyak 20% dari luas sebenarnya akan digunakan untuk jalan setapak. Satu kantong bibit rumput cukup untuk menutup 8 m².",
        "prompt": "Berapa kantong bibit paling sedikit yang diperlukan untuk menutupi seluruh area selain jalan setapak?",
        "options": [
          "12 kantong",
          "19 kantong",
          "24 kantong",
          "15 kantong"
        ],
        "answer": 3,
        "explanation": "Ukuran sebenarnya adalah 10 m × 15 m, sehingga luasnya 150 m². Area rumput mencakup 80% × 150 = 120 m². Kebutuhan bibit adalah 120 ÷ 8 = 15 kantong."
      },
      {
        "passage": "Pada hari pertama, 12 peserta lokakarya rata-rata menyelesaikan 8 tugas per orang. Pada hari kedua, 18 peserta lain rata-rata menyelesaikan 11 tugas per orang. Penyelenggara ingin melaporkan rata-rata jumlah tugas untuk seluruh peserta.",
        "prompt": "Berapakah rata-rata yang tepat?",
        "options": [
          "9,5 tugas per orang",
          "9,8 tugas per orang",
          "10 tugas per orang",
          "10,4 tugas per orang"
        ],
        "answer": 1,
        "explanation": "Total tugas adalah 12 × 8 + 18 × 11 = 294. Jumlah peserta 30, sehingga rata-ratanya 294 ÷ 30 = 9,8 tugas per orang. Kelompok kedua memiliki bobot lebih besar karena pesertanya lebih banyak."
      },
      {
        "passage": "Untuk satu sesi presentasi, panitia mengundi dua nama berurutan dari satu kotak berisi nama tujuh peserta. Empat peserta berasal dari tim desain dan tiga peserta berasal dari tim riset. Setiap peserta hanya bergabung dalam satu tim. Setiap nama memiliki peluang sama untuk terambil. Nama pertama yang terambil diletakkan di luar kotak.",
        "prompt": "Berapa peluang kedua nama yang terambil berasal dari tim yang berbeda?",
        "options": [
          "2/7",
          "3/7",
          "4/7",
          "6/7"
        ],
        "answer": 2,
        "explanation": "Ada dua urutan yang memenuhi syarat. Peluang desain lalu riset adalah (4/7) × (3/6) = 2/7. Peluang riset lalu desain juga (3/7) × (4/6) = 2/7. Jumlahnya 4/7."
      }
    ]
  }
];
