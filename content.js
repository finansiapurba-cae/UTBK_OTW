window.UTBK_CONTENT = [
  {
    "id": "pu",
    "description": "Tarik simpulan dari pola, aturan logika, dan hubungan antarbilangan.",
    "lessons": [
      {
        "title": "Penalaran induktif",
        "body": "Mulailah dari beberapa pengamatan. Cari pola yang muncul berulang, lalu pilih simpulan yang kekuatannya sesuai dengan bukti. Hasil pengamatan pada satu kelompok masih perlu diuji pada kelompok lain.",
        "example": "Di tiga kelas yang diamati, lebih banyak siswa hadir saat latihan diadakan sore hari. Temuan ini mendukung uji coba jadwal sore di kelas lain. Untuk menyimpulkan bahwa jadwal sore meningkatkan kehadiran, kita masih perlu memeriksa faktor lain."
      },
      {
        "title": "Penalaran deduktif",
        "body": "Tentukan syarat dan akibat dalam sebuah aturan. Jika syarat terpenuhi, akibatnya mengikuti. Jika akibatnya tidak terjadi, syaratnya juga tidak terpenuhi. Adanya akibat saja belum cukup untuk memastikan penyebabnya.",
        "example": "Semua anggota tim final mendapat kartu biru. Karena Dina anggota tim final, ia pasti mendapat kartu biru. Jika Raka mendapat kartu biru, kita masih perlu tahu apakah kartu itu juga dibagikan kepada kelompok lain."
      },
      {
        "title": "Penalaran kuantitatif",
        "body": "Terjemahkan informasi menjadi hubungan bilangan. Perhatikan apa yang tetap, misalnya tarif per unit atau rasio campuran. Untuk sebuah pola, periksa aturan pada setiap pasangan angka yang tersedia.",
        "example": "Satu mesin mencetak 24 lembar dalam 3 menit dengan kecepatan tetap. Lajunya 24 ÷ 3 = 8 lembar per menit. Untuk 80 lembar, mesin memerlukan 80 ÷ 8 = 10 menit."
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
    "description": "Pahami makna kata, gagasan utama, dan hubungan antarkalimat dalam teks.",
    "lessons": [
      {
        "title": "Arti kata dalam konteks",
        "body": "Baca kalimat sebelum dan sesudah kata yang ditanyakan. Cari petunjuk berupa contoh, perbandingan, atau akibat. Uji pilihan jawaban dengan menggantikan kata tersebut di dalam kalimat.",
        "example": "Dalam kalimat “Perpustakaan menjangkau pembaca baru melalui mobil keliling”, kata menjangkau berarti berhasil melayani pembaca yang sebelumnya sulit mengakses perpustakaan."
      },
      {
        "title": "Gagasan utama dan rincian",
        "body": "Cari hal yang dibahas dan apa yang dikatakan penulis tentang hal itu. Gagasan utama harus mencakup rincian penting di sepanjang paragraf. Pilihan yang hanya membahas satu contoh biasanya terlalu sempit.",
        "example": "Paragraf menjelaskan peta timbul, petunjuk suara, dan label Braille di museum. Ketiganya mendukung satu gagasan utama, yaitu museum menyediakan beberapa cara bagi pengunjung tunanetra untuk mengenali koleksi."
      },
      {
        "title": "Hubungan gagasan dan kata rujukan",
        "body": "Perhatikan hubungan di antara dua kalimat, misalnya sebab dan akibat, masalah dan solusi, atau pernyataan dan contoh. Untuk menemukan rujukan kata seperti ini atau tersebut, periksa gagasan sebelumnya dan uji apakah maknanya cocok.",
        "example": "“Sekolah memindahkan jam latihan ke pagi hari. Langkah ini mengurangi benturan dengan kegiatan sore.” Frasa langkah ini merujuk pada keputusan memindahkan jam latihan."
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
    "description": "Latih penyuntingan kalimat, ejaan, dan susunan paragraf agar tulisan mudah dipahami.",
    "lessons": [
      {
        "title": "Kalimat efektif",
        "body": "Temukan siapa atau apa yang dibicarakan dan tindakan atau keadaannya. Hilangkan pengulangan yang tidak menambah makna. Jika sebuah kalimat memuat daftar tindakan, gunakan bentuk kata yang sejajar.",
        "example": "“Tim bertugas mencatat, pemeriksaan, dan melaporkan hasil” menjadi “Tim bertugas mencatat data, memeriksa temuan, dan melaporkan hasil.” Ketiga tindakan kini memakai bentuk verba yang sejajar."
      },
      {
        "title": "Ejaan dan tanda baca",
        "body": "Bedakan kata depan di yang menunjukkan tempat dan awalan di- pada kata kerja pasif. Tulis kata depan terpisah dari nama tempat. Untuk kalimat majemuk bertingkat, pakai koma jika anak kalimat mendahului induk kalimat.",
        "example": "“Setelah diperiksa, berkas disimpan di lemari.” Diperiksa dan disimpan merupakan kata kerja pasif, sedangkan di lemari menunjukkan tempat penyimpanan."
      },
      {
        "title": "Kepaduan paragraf",
        "body": "Mulailah dari gagasan yang dapat berdiri sendiri. Letakkan rincian dan rujukan setelah objeknya diperkenalkan. Saat memilih penghubung, tentukan dulu apakah hubungan kedua bagian berupa sebab, pertentangan, atau urutan waktu.",
        "example": "“Ruang baca mendapat kiriman buku. Sebagian buku itu berupa atlas. Atlas tersebut kemudian ditempatkan di rak referensi.” Urutan ini membuat rujukan buku itu dan atlas tersebut mudah ditelusuri."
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
    "description": "Gunakan konsep bilangan, aljabar, geometri, serta data untuk menyelesaikan masalah.",
    "lessons": [
      {
        "title": "Bilangan dan aljabar",
        "body": "Ubah besaran yang belum diketahui menjadi variabel. Tuliskan persamaan yang sesuai, lalu lakukan operasi yang sama pada kedua ruas. Pada soal persen, pastikan bilangan yang dipakai sebagai dasar perhitungan.",
        "example": "Harga setelah potongan 20% adalah Rp64.000. Jika harga awal h, maka 0,8h = 64.000. Jadi h = Rp80.000. Potongannya dihitung dari harga awal."
      },
      {
        "title": "Geometri dan ukuran",
        "body": "Gambarkan bentuk dan tuliskan ukuran yang diketahui. Keliling mengukur panjang batas, sedangkan luas mengukur daerah di dalamnya. Jika semua panjang sebuah bangun dikalikan k, luasnya menjadi k² kali luas semula.",
        "example": "Persegi panjang berukuran 3 cm × 5 cm memiliki luas 15 cm². Jika kedua sisinya menjadi dua kali semula, luas baru 6 × 10 = 60 cm², yaitu empat kali luas awal."
      },
      {
        "title": "Data dan peluang",
        "body": "Rata-rata adalah jumlah seluruh nilai dibagi banyaknya data. Untuk peluang dengan hasil yang sama mungkin, bandingkan jumlah hasil yang memenuhi syarat dengan jumlah seluruh hasil. Pada pengambilan tanpa pengembalian, perbarui jumlah objek untuk langkah berikutnya.",
        "example": "Sebuah kantong berisi tiga kelereng putih dan dua hitam. Peluang mengambil dua kelereng putih berturut-turut tanpa pengembalian adalah 3/5 × 2/4 = 3/10."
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
    "description": "Baca teks sains, sosial, dan humaniora untuk menilai gagasan, data, dan bukti.",
    "lessons": [
      {
        "title": "Menemukan klaim dan bukti",
        "body": "Cari pernyataan yang ingin dibuktikan penulis. Lalu tanyakan apa yang benar-benar diamati, siapa yang diamati, dan selama berapa lama. Batas pengamatan membantu menentukan seberapa luas simpulan boleh berlaku.",
        "example": "Dalam survei kelas, 18 dari 25 siswa memilih belajar pagi. Data ini mendukung klaim tentang pilihan siswa di kelas tersebut. Untuk menyimpulkan pilihan seluruh sekolah, dibutuhkan sampel dari kelas lain."
      },
      {
        "title": "Membaca data dalam konteks",
        "body": "Periksa satuan, waktu pengukuran, dan penyebut sebelum membandingkan dua angka. Jumlah kejadian bisa naik ketika ukuran kelompok bertambah, meskipun proporsinya turun.",
        "example": "Pada hari Senin, 12 dari 60 pengunjung membawa tumbler (20%). Pada hari Selasa, 15 dari 100 pengunjung membawanya (15%). Jumlah pembawa tumbler naik tiga orang, sementara proporsinya turun lima poin persentase."
      },
      {
        "title": "Membandingkan dua sumber",
        "body": "Tulis satu kalimat yang merangkum temuan tiap sumber. Periksa apakah keduanya membahas kelompok, tempat, dan pertanyaan yang sama. Temuan yang berbeda dapat saling melengkapi ketika sumbernya mengukur hal berbeda.",
        "example": "Denah pasar menunjukkan lebar lorong. Wawancara pedagang menjelaskan kapan lorong itu dipakai untuk bongkar muat. Kedua sumber bersama-sama membantu menjelaskan mengapa lorong lebar terasa sempit pada pagi hari."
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
    "description": "Temukan gagasan utama, makna tersirat, dan hubungan argumen dalam teks bahasa Inggris.",
    "lessons": [
      {
        "title": "Main idea and purpose",
        "body": "Setelah membaca, rangkum apa yang dibahas dan apa yang ingin ditunjukkan penulis. Uji rangkumanmu pada kalimat pembuka dan penutup. Contoh di tengah teks biasanya membantu menjelaskan gagasan utama.",
        "example": "“The library added a quiet hour. Attendance stayed steady, but visitors stayed longer.” Gagasan utamanya ialah perubahan lama kunjungan setelah jam tenang diterapkan. Jumlah kunjungan hanya menjadi pembanding."
      },
      {
        "title": "Inference and evidence",
        "body": "Inferensi adalah kesimpulan yang bisa ditarik dari petunjuk di dalam teks. Garisbawahi petunjuknya, lalu periksa apakah pilihan jawaban menambah detail yang belum diberikan. Perhatikan kata pembatas seperti some, may, dan during.",
        "example": "“Maya packed a second notebook after filling the first one at yesterday’s workshop.” Kita dapat menduga Maya memperkirakan akan membuat banyak catatan. Belum ada petunjuk bahwa workshop berikutnya pasti lebih panjang."
      },
      {
        "title": "Meaning in context",
        "body": "Gunakan hubungan antarfrasa untuk menafsirkan kata. Kata seperti yet menandai perbedaan, while dapat membandingkan dua keadaan, dan for instance mengantar contoh. Masukkan arti pilihanmu kembali ke kalimat untuk mengujinya.",
        "example": "“The path was once obscure, but now every map marks it.” Frasa setelah but menunjukkan bahwa obscure di sini berarti kurang dikenal. Maknanya berkaitan dengan pengetahuan orang tentang jalur itu."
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
    "description": "Gunakan model matematika untuk mengambil keputusan dari situasi sehari-hari.",
    "lessons": [
      {
        "title": "Memodelkan biaya dan perubahan",
        "body": "Tentukan besaran yang tetap dan besaran yang berubah setiap satu unit. Tulis model dengan satuan yang konsisten. Gunakan persamaan saat dua nilai harus sama dan pertidaksamaan saat ada batas biaya, waktu, atau kapasitas.",
        "example": "Sewa sepeda Rp8.000 ditambah Rp3.000 per jam penuh. Dengan anggaran Rp20.000, modelnya 8.000 + 3.000j ≤ 20.000. Jadi, sepeda dapat disewa paling lama empat jam penuh."
      },
      {
        "title": "Skala, luas, dan satuan",
        "body": "Pada denah berskala 1 : n, kalikan panjang di denah dengan n untuk memperoleh panjang sebenarnya dalam satuan yang sama. Untuk menghitung luas, ubah kedua ukuran panjang terlebih dahulu. Saat membeli bahan per kemasan, bulatkan jumlah kemasan ke atas.",
        "example": "Pada denah 1 : 200, ruang berukuran 3 cm × 4 cm memiliki panjang 6 m dan lebar 8 m. Luas sebenarnya 48 m². Jika satu kotak ubin menutup 5 m², diperlukan sedikitnya 10 kotak."
      },
      {
        "title": "Rata-rata gabungan dan peluang",
        "body": "Untuk menggabungkan dua rata-rata, kalikan setiap rata-rata dengan banyak anggota kelompoknya. Jumlahkan hasilnya lalu bagi dengan jumlah seluruh anggota. Pada peluang pengambilan tanpa pengembalian, perbarui banyak benda yang tersisa setelah setiap pengambilan.",
        "example": "Delapan peserta rata-rata menempuh 5 km dan dua peserta rata-rata 10 km. Totalnya 8 × 5 + 2 × 10 = 60 km, sehingga rata-rata sepuluh peserta adalah 6 km."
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
