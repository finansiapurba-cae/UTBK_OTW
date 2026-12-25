window.UTBK_PATHS = {
  "pu": [
    {
      "title": "Aturan dan urutan",
      "lessons": [
        {
          "title": "Kapan kita bisa bilang “pasti”?",
          "body": "Perhatikan arah aturannya. Kalau A terjadi, B pasti terjadi. Kalau kamu hanya tahu B terjadi, cek dulu apakah ada cara lain B bisa terjadi.",
          "example": "Semua finalis mendapat email. Tahu Rani finalis? Berarti Rani pasti mendapat email. Tapi kalau kamu hanya tahu Rani mendapat email, kamu belum bisa bilang dia finalis. Penonton juga bisa mendapat undangan lewat email."
        },
        {
          "title": "Menyusun kegiatan sesuai urutan",
          "body": "Isi dulu jadwal yang waktunya sudah pasti. Kalau dua kegiatan harus berurutan tanpa jeda, anggap keduanya satu pasangan.",
          "example": "Ada empat acara. Pengumuman harus terakhir. Sambutan harus langsung disusul doa. Jika sambutan di urutan pertama, doa di urutan kedua. Jika sambutan di urutan kedua, doa di urutan ketiga. Kedua jadwal itu boleh."
        },
        {
          "title": "Membedakan “mungkin” dan “pasti”",
          "body": "Untuk bilang “mungkin”, kamu cukup menemukan satu contoh yang mengikuti aturan. Untuk bilang “pasti”, jawabannya harus benar di semua contoh yang mengikuti aturan.",
          "example": "Ani harus duduk di sebelah kiri Budi. Coba baca posisi ini dari kiri ke kanan: Ani, Cici, Budi. Cici bisa duduk di tengah. Coba lagi: Cici, Ani, Budi. Aturannya tetap terpenuhi. Jadi Cici mungkin di tengah, tapi tidak harus."
        }
      ],
      "questions": [
        {
          "passage": "Setiap peserta yang lolos wawancara mendapat kartu hijau. Kartu hijau juga diberikan kepada panitia. Salma tidak mendapat kartu hijau.",
          "prompt": "Simpulan apa yang pasti benar?",
          "options": [
            "Salma ikut wawancara dan gagal.",
            "Salma tidak lolos wawancara.",
            "Salma hanya bertugas sebagai panitia.",
            "Salma tidak mendaftar seleksi."
          ],
          "answer": 1,
          "explanation": "Jika Salma lolos, aturan mewajibkan ia mendapat kartu hijau. Ketiadaan kartu meniadakan kemungkinan lolos. Teks tidak memastikan apakah ia pernah ikut wawancara."
        },
        {
          "passage": "Lima acara K, L, M, N, O memakai satu panggung, masing-masing satu slot. K tampil sebelum L. M tepat sesudah L. N tampil pada slot kedua dan O terakhir.",
          "prompt": "Acara apa yang menempati slot ketiga?",
          "options": [
            "K",
            "M",
            "O",
            "L"
          ],
          "answer": 3,
          "explanation": "Slot kosong ialah 1, 3, dan 4. Pasangan LM hanya dapat mengisi 3–4. K berada di slot 1, jadi L berada di slot 3."
        },
        {
          "passage": "Sebuah tim memilih tepat dua dari R, S, T, U. Jika R dipilih maka S juga dipilih. T dan U tidak boleh dipilih bersama.",
          "prompt": "Pasangan mana yang diperbolehkan?",
          "options": [
            "R dan T",
            "T dan U",
            "S dan U",
            "R dan U"
          ],
          "answer": 2,
          "explanation": "Pasangan S dan U tidak memuat R dan tidak menyatukan T dengan U. Dua pasangan yang memuat R tanpa S melanggar aturan pertama."
        },
        {
          "passage": "Arum harus tampil sebelum Bayu dan Citra. Damar harus tampil sesudah Bayu. Keempatnya tampil satu per satu.",
          "prompt": "Pernyataan mana yang mungkin terjadi?",
          "options": [
            "Damar tampil sebelum Citra.",
            "Bayu tampil sebelum Arum.",
            "Damar tampil pertama.",
            "Arum tampil ketiga."
          ],
          "answer": 0,
          "explanation": "Urutan Arum, Bayu, Damar, Citra memenuhi semua syarat. Arum harus sebelum Bayu, Citra, dan melalui Bayu juga sebelum Damar, sehingga Arum tampil pertama."
        },
        {
          "passage": "Di studio, ketika lampu rekam menyala maka pintu terkunci. Ketika pintu terkunci, tamu menunggu di lobi. Seorang tamu yang datang pada pukul 09.00 langsung masuk dan tidak menunggu di lobi. Aturan berlaku saat itu.",
          "prompt": "Apa yang dapat dipastikan saat tamu masuk?",
          "options": [
            "Semua sesi rekaman sudah usai.",
            "Studio sedang kosong.",
            "Pintu terkunci meskipun lampu mati.",
            "Lampu rekam tidak menyala."
          ],
          "answer": 3,
          "explanation": "Tamu tidak menunggu, sehingga pintu tidak mungkin terkunci. Lampu menyala akan mengakibatkan pintu terkunci, jadi lampu rekam saat itu tidak menyala."
        }
      ]
    },
    {
      "title": "Memeriksa alasan di balik kesimpulan",
      "lessons": [
        {
          "title": "Mungkinkah ada penyebab lain?",
          "body": "Kalau satu kejadian terjadi setelah kejadian lain, cari tahu apa lagi yang berubah pada waktu itu. Mungkin ada lebih dari satu penyebab.",
          "example": "Taman jadi lebih ramai setelah jalur sepeda dibuka. Ternyata, minggu itu juga awal libur sekolah. Apakah orang datang untuk bersepeda atau karena sedang libur? Coba bandingkan dengan taman serupa yang juga memasuki liburan, tetapi jalur sepedanya belum dibuka."
        },
        {
          "title": "Berapa orang dari berapa orang?",
          "body": "Kalau ingin tahu kelompok mana yang lebih sering berhasil, tanyakan dua hal. Berapa orang yang berhasil? Dari berapa orang yang ikut?",
          "example": "Di kelas A, 36 dari 40 siswa lulus. Di kelas B, 45 dari 60 siswa lulus. Kelas B punya lebih banyak lulusan. Tapi kalau dihitung per 100 siswa, kelas A lebih tinggi: 36 ÷ 40 = 90%, sedangkan 45 ÷ 60 = 75%."
        },
        {
          "title": "Apa yang kita anggap benar?",
          "body": "Saat membaca kesimpulan, coba tanya, “Apa yang harus benar supaya kesimpulan ini masuk akal?” Kadang jawabannya tidak tertulis. Hal yang kita anggap benar itu disebut asumsi.",
          "example": "Ada 80 kursi untuk 75 tamu. Dita bilang, “Semua tamu bisa duduk.” Dita menganggap setidaknya 75 kursi bisa dipakai.\n\nBagaimana kalau 10 kursi rusak? Kursi yang bisa dipakai tinggal 70. Jadi, ada 5 tamu yang tidak kebagian kursi."
        }
      ],
      "questions": [
        {
          "passage": "Dua minggu setelah jam buka perpustakaan diperpanjang, jumlah kunjungan naik. Kepala perpustakaan menyimpulkan bahwa penambahan jam buka menyebabkan seluruh kenaikan itu.",
          "prompt": "Temuan mana yang paling melemahkan simpulan tersebut?",
          "options": [
            "Jam tutup baru tercetak pada pintu.",
            "Perpustakaan mencatat kunjungan setiap hari.",
            "Selama dua minggu itu, sekolah juga mewajibkan tiap kelas berkunjung.",
            "Ada pengunjung yang datang lebih dari sekali."
          ],
          "answer": 2,
          "explanation": "Kunjungan wajib merupakan faktor lain yang terjadi pada periode kenaikan. Kenaikan total belum dapat dikaitkan seluruhnya dengan perubahan jam buka."
        },
        {
          "passage": "Panitia menemukan 80% dari 100 pengisi survei mendukung lomba malam. Survei hanya dibagikan pada peserta kegiatan klub malam hari. Panitia ingin menyimpulkan bahwa 80% seluruh siswa mendukungnya.",
          "prompt": "Data tambahan mana yang paling tepat untuk menguji simpulan itu?",
          "options": [
            "Pendapat sampel acak dari seluruh siswa, termasuk yang tidak ikut klub malam.",
            "Jumlah unggahan promosi lomba malam.",
            "Survei ulang pada 100 responden yang sama.",
            "Jumlah guru yang mendampingi klub."
          ],
          "answer": 0,
          "explanation": "Cakupan awal mungkin lebih banyak memuat siswa yang nyaman berkegiatan malam. Sampel acak dari seluruh siswa memberi kesempatan kepada kelompok lain untuk terwakili."
        },
        {
          "passage": "Pada bulan Mei, 60 bus rute A dan 48 bus rute B tercatat datang tepat waktu. Dari angka itu, seorang petugas mengatakan peluang bus A datang tepat waktu lebih tinggi daripada bus B.",
          "prompt": "Informasi mana yang diperlukan untuk membandingkan proporsinya?",
          "options": [
            "Panjang masing-masing rute",
            "Kapasitas duduk tiap bus",
            "Nama operator setiap rute",
            "Jumlah seluruh kedatangan yang tercatat pada setiap rute selama Mei"
          ],
          "answer": 3,
          "explanation": "Proporsi tepat waktu membagi banyaknya kedatangan tepat waktu dengan seluruh kedatangan pada rute yang sama. Angka 60 dan 48 baru merupakan pembilang."
        },
        {
          "passage": "Sebuah aula akan mencukupi untuk rapat karena kapasitasnya 120 orang dan ada 110 pendaftar. Tidak ada tamu tambahan. Semua pendaftar akan hadir.",
          "prompt": "Asumsi mana yang masih dibutuhkan?",
          "options": [
            "Setiap peserta membawa alat tulis.",
            "Setidaknya 110 tempat di aula dapat digunakan pada waktu rapat.",
            "Semua peserta datang bersamaan.",
            "Aula pernah digunakan sebelumnya."
          ],
          "answer": 1,
          "explanation": "Kapasitas tercantum mendukung simpulan hanya jika cukup banyak tempat benar-benar tersedia saat rapat. Tempat yang ditutup untuk perbaikan dapat mengurangi kapasitas pakai."
        },
        {
          "passage": "Pada satu kelas, skor siswa meningkat setelah belajar dengan kartu ringkas. Peneliti ingin membedakan pengaruh kartu dari pengaruh mengerjakan tes dua kali.",
          "prompt": "Rancangan mana yang paling membantu?",
          "options": [
            "Meminta siswa memilih sendiri apakah mereka menyukai kartu.",
            "Hanya menguji siswa yang nilainya meningkat.",
            "Membagi siswa secara acak menjadi dua kelompok yang mengikuti dua tes setara dengan jeda dan waktu belajar sama, hanya satu memakai kartu.",
            "Menghapus seluruh hasil tes pertama dan menilai tes kedua saja."
          ],
          "answer": 2,
          "explanation": "Kedua kelompok mengalami pengulangan tes yang sama. Penugasan acak dan waktu belajar setara membantu mengisolasi perbedaan yang terkait dengan pemakaian kartu."
        }
      ]
    }
  ],
  "pk": [
    {
      "title": "Pola dan fungsi",
      "lessons": [
        {
          "title": "Mencari angka berikutnya dalam pola",
          "body": "Lihat berapa banyak yang bertambah dari satu langkah ke langkah berikutnya. Kalau tambahannya selalu sama, mulai dari angka pertama lalu tambahkan sebanyak langkah yang kamu lewati.",
          "example": "Baris pertama punya 8 kursi. Tiap baris berikutnya punya 3 kursi lebih banyak. Dari baris pertama ke baris keenam ada 5 kali penambahan. Jadi, baris keenam punya 8 + (5 × 3) = 23 kursi."
        },
        {
          "title": "Membaca aturan fungsi linear",
          "body": "Fungsi adalah aturan yang mengubah angka awal menjadi angka hasil. Tulisan f(2) = 11 berarti angka 2 menghasilkan 11. Dalam fungsi linear, setiap kali angka awal naik 1, angka hasil berubah dengan jumlah yang tetap.",
          "example": "Misalnya f(2) = 11 dan f(5) = 23. Angka awal naik 3, sementara hasilnya naik 12. Jadi, tiap naik 1, hasilnya naik 12 ÷ 3 = 4. Untuk mencari aturan lengkapnya, coba 4 × 2 = 8. Agar menjadi 11, perlu tambah 3. Aturannya f(x) = 4 × x + 3."
        },
        {
          "title": "Mengikuti dua langkah hitung",
          "body": "Kerjakan langkah sesuai urutan. Tulisan g(f(x)) berarti kerjakan f dulu, lalu pakai hasilnya untuk g. Kalau yang diketahui justru hasil akhirnya, mulai dari langkah terakhir dan balik cara hitungnya.",
          "example": "Sebuah angka dikali 3, lalu ditambah 4. Hasilnya 25. Angka awalnya berapa? Balik langkah terakhir dulu. 25 − 4 = 21. Lalu balik langkah sebelumnya. 21 ÷ 3 = 7. Cek dari awal. 7 × 3 + 4 = 25."
        }
      ],
      "questions": [
        {
          "passage": "Pada pola ubin, tahap pertama membutuhkan 7 ubin. Setiap kali beralih ke tahap berikutnya, ditambahkan tepat 4 ubin.",
          "prompt": "Berapa ubin pada tahap kesembilan?",
          "options": [
            "36",
            "39",
            "43",
            "63"
          ],
          "answer": 1,
          "explanation": "Dari tahap 1 ke tahap 9 ada delapan penambahan. Jumlah ubin adalah 7 + 8 × 4 = 39."
        },
        {
          "passage": "Fungsi linear f memenuhi f(3) = 14 dan f(7) = 30.",
          "prompt": "Berapa nilai f(10)?",
          "options": [
            "36",
            "38",
            "40",
            "42"
          ],
          "answer": 3,
          "explanation": "Kemiringannya (30 − 14) ÷ (7 − 3) = 4. Dari masukan 7 ke 10 ada tiga langkah, jadi f(10) = 30 + 3 × 4 = 42."
        },
        {
          "passage": "Mesin A mengubah x menjadi 2x + 5. Mesin B mengubah y menjadi y − 3. Suatu bilangan dimasukkan ke B, lalu hasilnya dimasukkan ke A.",
          "prompt": "Jika keluaran akhir 23, berapa bilangan awalnya?",
          "options": [
            "12",
            "10",
            "9",
            "15"
          ],
          "answer": 0,
          "explanation": "Urutan B lalu A memberi 2(x − 3) + 5 = 23. Maka x − 3 = 9 dan x = 12. Pemeriksaannya ialah 12 → 9 → 23."
        },
        {
          "passage": "Tahap pertama suatu susunan berisi 5 titik, tahap kedua 10, dan tahap ketiga 20. Aturannya ialah setiap tahap memiliki dua kali jumlah titik tahap sebelumnya.",
          "prompt": "Pada tahap berapa jumlah titik pertama kali melebihi 100?",
          "options": [
            "4",
            "5",
            "6",
            "7"
          ],
          "answer": 2,
          "explanation": "Jumlah titik berturut-turut ialah 5, 10, 20, 40, 80, dan 160. Tahap kelima masih di bawah 100, sedangkan tahap keenam sudah melampauinya."
        },
        {
          "passage": "Didefinisikan f(x) = 3x − 4 dan g(x) = x + 2.",
          "prompt": "Berapakah f(g(5)) − g(f(5))?",
          "options": [
            "0",
            "4",
            "6",
            "10"
          ],
          "answer": 1,
          "explanation": "g(5) = 7 sehingga f(g(5)) = 17. Di sisi lain f(5) = 11 sehingga g(f(5)) = 13. Selisihnya 17 − 13 = 4."
        }
      ]
    },
    {
      "title": "Menghitung banyak cara",
      "lessons": [
        {
          "title": "Kapan urutan perlu dihitung?",
          "body": "Bayangkan dua orang yang terpilih bertukar tempat. Kalau tugas mereka ikut berubah, hitung keduanya sebagai dua pilihan. Kalau keduanya tetap menjadi anggota tim yang sama, hitung pasangan itu sekali saja.",
          "example": "Dari 4 siswa, ada 4 pilihan ketua dan 3 pilihan wakil. Totalnya 4 × 3 = 12 cara. Kalau kamu hanya memilih 2 anggota tim, Ani dan Bima membentuk tim yang sama dengan Bima dan Ani. Jadi, hanya ada 12 ÷ 2 = 6 tim."
        },
        {
          "title": "Menghitung pilihan per kelompok",
          "body": "Kalau soal memberi syarat, bagi pilihan menjadi beberapa kelompok. Pastikan setiap pilihan masuk tepat satu kelompok. Hitung isi tiap kelompok, lalu jumlahkan.",
          "example": "Ada 3 anak klub seni dan 2 anak klub sains. Tiap anak hanya ikut satu klub. Kamu ingin memilih 2 anak, dan sedikitnya 1 harus dari klub seni. Dua anak seni bisa dipilih dalam 3 × 2 ÷ 2 = 3 cara. Satu anak seni dan satu anak sains bisa dipilih dalam 3 × 2 = 6 cara. Totalnya 3 + 6 = 9 pasangan."
        },
        {
          "title": "Mengurangi pilihan yang tidak cocok",
          "body": "“Setidaknya satu” berarti satu atau lebih. Coba hitung semua pilihan dulu, lalu kurangi pilihan yang sama sekali tidak memenuhi syarat. Cara ini disebut menghitung lewat komplemen.",
          "example": "Ada 5 buku berbeda. Dua buku cerita dan tiga buku pelajaran. Kamu ingin memilih 2 buku dengan setidaknya 1 buku cerita. Semua pasangan ada 5 × 4 ÷ 2 = 10. Pasangan yang keduanya buku pelajaran ada 3 × 2 ÷ 2 = 3. Jadi, ada 10 − 3 = 7 pasangan yang bisa dipilih."
        }
      ],
      "questions": [
        {
          "passage": "Dari 6 relawan berbeda, panitia memilih satu koordinator dan satu pencatat. Setiap orang boleh memegang paling banyak satu jabatan.",
          "prompt": "Berapa banyak susunan pengurus yang mungkin?",
          "options": [
            "12",
            "15",
            "36",
            "30"
          ],
          "answer": 3,
          "explanation": "Ada 6 pilihan koordinator. Untuk tiap koordinator ada 5 orang tersisa bagi posisi pencatat. Karena jabatan berbeda, jumlahnya 6 × 5 = 30."
        },
        {
          "passage": "Terdapat empat kartu merah dan tiga kartu biru. Ketujuh kartu memiliki gambar berbeda. Tiga kartu dipilih sebagai satu set tanpa urutan.",
          "prompt": "Berapa banyak set yang berisi tepat dua kartu merah?",
          "options": [
            "12",
            "18",
            "24",
            "36"
          ],
          "answer": 1,
          "explanation": "Dua kartu merah dapat dipilih dalam 4 × 3 ÷ 2 = 6 cara. Untuk setiap pasangan ada 3 pilihan kartu biru. Hasilnya 6 × 3 = 18."
        },
        {
          "passage": "Lima foto berbeda dipasang berjajar di lima tempat. Dua foto tertentu, P dan Q, harus berdampingan.",
          "prompt": "Berapa banyak urutan yang memenuhi syarat?",
          "options": [
            "48",
            "24",
            "60",
            "96"
          ],
          "answer": 0,
          "explanation": "Gabungkan P dan Q menjadi satu blok. Blok bersama tiga foto lain menjadi empat objek yang dapat disusun dalam 24 cara. Urutan di dalam blok bisa PQ atau QP, sehingga ada 48 urutan."
        },
        {
          "passage": "Ada tiga kamus berbeda dan empat novel berbeda. Perpustakaan memilih dua buku sekaligus tanpa memerhatikan urutan.",
          "prompt": "Berapa banyak pilihan yang memuat sedikitnya satu kamus?",
          "options": [
            "12",
            "9",
            "15",
            "18"
          ],
          "answer": 2,
          "explanation": "Dari 7 buku ada 7 × 6 ÷ 2 = 21 pasangan. Ada 4 × 3 ÷ 2 = 6 pasangan yang semuanya novel. Maka 21 − 6 = 15 pasangan memiliki sedikitnya satu kamus."
        },
        {
          "passage": "Nomor antrean berbentuk bilangan tiga angka yang dibentuk dari 0, 1, 2, dan 3, tanpa pengulangan. Nomor harus genap.",
          "prompt": "Berapa banyak nomor yang memenuhi aturan?",
          "options": [
            "8",
            "12",
            "6",
            "10"
          ],
          "answer": 3,
          "explanation": "Jika satuan 0, ada 3 pilihan ratusan dan 2 pilihan puluhan sehingga terdapat 6 nomor. Jika satuan 2, ratusan hanya boleh 1 atau 3 dan puluhan memiliki 2 pilihan, memberi 4 nomor. Total 10."
        }
      ]
    }
  ],
  "pm": [
    {
      "title": "Membaca perubahan dari data",
      "lessons": [
        {
          "title": "Naik berapa persen?",
          "body": "Kalau kamu mengurangi dua angka persen, sebut selisihnya dalam poin persentase. Kalau ditanya berapa persen kenaikannya dibandingkan dengan awal, bagi selisih itu dengan angka awal, lalu kalikan 100%.",
          "example": "Kehadiran siswa naik dari 60% ke 75%. Selisihnya 75 − 60 = 15 poin persentase. Dibandingkan dengan tingkat kehadiran awal, kenaikannya 15 ÷ 60 × 100% = 25%."
        },
        {
          "title": "Membandingkan jumlah per jam",
          "body": "Dua loket bisa punya jumlah pelanggan yang berbeda karena lama bukanya berbeda. Untuk tahu mana yang melayani lebih banyak orang per jam, bagi jumlah pelanggan tiap loket dengan lama loket itu buka.",
          "example": "Loket A melayani 96 orang dalam 4 jam. Rata-ratanya 96 ÷ 4 = 24 orang per jam. Loket B melayani 115 orang dalam 5 jam, yaitu 115 ÷ 5 = 23 orang per jam. Loket A melayani 1 orang lebih banyak per jam, meskipun jumlah pelanggan B lebih besar."
        },
        {
          "title": "Mencari berapa yang bertambah",
          "body": "Jumlah kumulatif berarti jumlah yang sudah terkumpul sejak awal. Untuk mencari tambahan selama beberapa hari, kurangi jumlah terakhir dengan jumlah sebelum hari-hari itu.",
          "example": "Pada Selasa malam sudah terkumpul 36 paket donasi. Pada Kamis malam jumlahnya 63 paket. Jadi, selama Rabu dan Kamis ada tambahan 63 − 36 = 27 paket. Rata-ratanya 27 ÷ 2 = 13,5 paket per hari."
        }
      ],
      "questions": [
        {
          "passage": "Proporsi warga yang memilah sampah di satu RT naik dari 40% menjadi 52%.",
          "prompt": "Berapa kenaikan relatif terhadap proporsi awal?",
          "options": [
            "12%",
            "23%",
            "30%",
            "52%"
          ],
          "answer": 2,
          "explanation": "Kenaikan proporsi adalah 12 poin persentase. Relatif terhadap 40%, kenaikannya 12 ÷ 40 × 100% = 30%."
        },
        {
          "passage": "Perpustakaan A mencatat 840 kunjungan selama 14 hari buka. Perpustakaan B menerima 1.020 kunjungan selama 17 hari buka.",
          "prompt": "Bagaimana perbandingan rata-rata kunjungan per hari buka?",
          "options": [
            "Keduanya sama, yaitu 60 kunjungan per hari.",
            "A lebih tinggi 10 kunjungan per hari.",
            "B lebih tinggi 12 kunjungan per hari.",
            "B lebih tinggi 180 kunjungan per hari."
          ],
          "answer": 0,
          "explanation": "Rata-rata A adalah 840 ÷ 14 = 60. Rata-rata B adalah 1.020 ÷ 17 = 60. Selisih total terjadi karena jumlah hari buka berbeda."
        },
        {
          "passage": "Jumlah kumulatif bibit yang dibagikan pada akhir pekan ke-1, ke-2, ke-3, dan ke-4 berturut-turut 28, 66, 91, dan 130. Pada awal pekan pertama belum ada bibit yang dibagikan.",
          "prompt": "Pada pekan mana jumlah distribusi mingguan paling besar?",
          "options": [
            "Pekan ke-1",
            "Pekan ke-2",
            "Pekan ke-3",
            "Pekan ke-4"
          ],
          "answer": 3,
          "explanation": "Distribusi tiap pekan berturut-turut 28, 66 − 28 = 38, 91 − 66 = 25, dan 130 − 91 = 39. Nilai terbesar ialah 39 pada pekan keempat."
        },
        {
          "passage": "Di sekolah A, 90 dari 120 siswa menyelesaikan survei. Di sekolah B, 80 dari 100 siswa menyelesaikannya.",
          "prompt": "Berapa selisih tingkat penyelesaian kedua sekolah dalam poin persentase?",
          "options": [
            "4 poin",
            "5 poin",
            "10 poin",
            "15 poin"
          ],
          "answer": 1,
          "explanation": "Tingkat penyelesaian A adalah 75%, sedangkan B 80%. Selisihnya 80 − 75 = 5 poin persentase."
        },
        {
          "passage": "Sebuah toko menjual 200 buku pada April. Pada Mei penjualan naik 25% dari April. Pada Juni penjualan turun 20% dari Mei.",
          "prompt": "Berapa buku terjual pada Juni?",
          "options": [
            "190",
            "210",
            "200",
            "205"
          ],
          "answer": 2,
          "explanation": "Penjualan Mei = 200 × 1,25 = 250. Penjualan Juni = 250 × 0,8 = 200. Penurunan 20% menggunakan jumlah Mei sebagai dasar."
        }
      ]
    },
    {
      "title": "Memilih rencana yang bisa dijalankan",
      "lessons": [
        {
          "title": "Memeriksa apakah bahan cukup",
          "body": "Mulai dari jumlah barang yang ingin dibuat. Hitung berapa banyak tiap bahan yang akan dipakai, lalu cocokkan satu per satu dengan persediaan. Kalau satu bahan saja kurang, rencananya perlu diubah.",
          "example": "Kamu punya 8 lembar karton dan 7 pita. Paket A perlu 2 karton dan 1 pita. Paket B perlu 1 karton dan 2 pita. Kalau membuat 3 A dan 2 B, kamu memakai (3 × 2) + 2 = 8 karton dan 3 + (2 × 2) = 7 pita. Bahannya pas. Kalau membuat 4 A dan 1 B, kamu perlu 9 karton. Kurang 1 lembar."
        },
        {
          "title": "Mencari pilihan dengan poin terbanyak",
          "body": "Coba jumlah yang mungkin untuk satu jenis barang. Untuk setiap pilihan, cek berapa barang lain yang masih muat. Hitung poinnya, lalu pilih jumlah poin terbesar.",
          "example": "Rak punya 10 tempat. Kotak A memakai 3 tempat dan memberi 5 poin. Kotak B memakai 4 tempat dan memberi 7 poin. Paling banyak 2 kotak B bisa masuk. Coba ketiga pilihan ini.\n• Tanpa B, muat 3 A. Poinnya 3 × 5 = 15.\n• Dengan 1 B, muat 2 A. Poinnya 7 + (2 × 5) = 17.\n• Dengan 2 B, tidak ada A yang muat. Poinnya 2 × 7 = 14.\nPilihan terbaik adalah 1 B dan 2 A, dengan 17 poin."
        },
        {
          "title": "Kapan perlu membulatkan ke atas?",
          "body": "Perhatikan apa yang ditanyakan. Kalau kamu hanya menghitung wadah yang penuh, hitung yang benar-benar terisi penuh. Kalau semua isi harus tertampung, siapkan satu wadah lagi untuk sisanya.",
          "example": "Ada 46 liter minuman dan setiap botol muat 3 liter. Kamu bisa mengisi penuh 15 botol karena 15 × 3 = 45 liter. Masih ada 1 liter. Jadi, 15 botol bisa diisi penuh, tetapi untuk membawa semua minuman kamu perlu 16 botol."
        }
      ],
      "questions": [
        {
          "passage": "Sebuah kelas membuat paket A dan B. Setiap A membutuhkan 3 stiker dan 1 amplop, setiap B membutuhkan 1 stiker dan 2 amplop. Persediaan terdiri atas 14 stiker dan 10 amplop.",
          "prompt": "Rencana mana yang dapat dijalankan?",
          "options": [
            "4 A dan 3 B",
            "2 A dan 5 B",
            "3 A dan 4 B",
            "3 A dan 3 B"
          ],
          "answer": 3,
          "explanation": "Tiga A dan tiga B memakai 12 stiker serta 9 amplop. Pilihan lain masing-masing membutuhkan 15 stiker, 12 amplop, atau 11 amplop, sehingga melampaui setidaknya satu batas."
        },
        {
          "passage": "Sebuah rak memuat 17 satuan panjang. Kotak P memakai 4 satuan dan menghasilkan 6 poin pajangan. Kotak Q memakai 5 satuan dan menghasilkan 8 poin. Banyak kotak tiap jenis tidak dibatasi dan harus bilangan bulat.",
          "prompt": "Berapa poin terbanyak yang dapat dipajang?",
          "options": [
            "24",
            "26",
            "28",
            "30"
          ],
          "answer": 1,
          "explanation": "Q paling banyak 3 buah. Untuk Q sebanyak 0, 1, 2, dan 3, jumlah P maksimum berturut-turut 4, 3, 1, dan 0. Skornya 24, 26, 22, dan 24. Skor terbaik adalah 26."
        },
        {
          "passage": "Panitia harus mengangkut 74 peserta. Satu minibus memuat maksimal 18 peserta dengan biaya Rp400.000. Satu van memuat maksimal 10 peserta dengan biaya Rp260.000. Tersedia paling banyak tiga minibus dan cukup banyak van.",
          "prompt": "Berapa biaya sewa minimum?",
          "options": [
            "Rp1.720.000",
            "Rp1.780.000",
            "Rp1.840.000",
            "Rp2.080.000"
          ],
          "answer": 0,
          "explanation": "Dengan 0, 1, 2, atau 3 minibus, jumlah van minimum ialah 8, 6, 4, atau 2. Total biayanya Rp2.080.000, Rp1.960.000, Rp1.840.000, dan Rp1.720.000. Tiga minibus dan dua van memuat tepat 74 peserta."
        },
        {
          "passage": "Seorang siswa memiliki 110 menit belajar. Satu set bacaan memerlukan 25 menit dan menghasilkan 8 poin latihan. Satu set hitungan perlu 15 menit dan menghasilkan 4 poin. Ia harus menyelesaikan sedikitnya dua set hitungan. Semua set harus dikerjakan utuh.",
          "prompt": "Berapa poin maksimum?",
          "options": [
            "28",
            "36",
            "32",
            "40"
          ],
          "answer": 2,
          "explanation": "Set bacaan paling banyak 3 setelah menyisihkan 30 menit untuk hitungan. Untuk 0, 1, 2, atau 3 set bacaan, jumlah set hitungan maksimum ialah 7, 5, 4, atau 2. Total poinnya 28, 28, 32, dan 32."
        },
        {
          "passage": "Toko menjual beras hanya dalam kemasan 4 kg seharga Rp52.000 dan 7 kg seharga Rp84.000. Dapur sekolah membutuhkan sedikitnya 18 kg dan boleh menyimpan sisanya.",
          "prompt": "Kombinasi dengan biaya paling rendah adalah …",
          "options": [
            "Lima kemasan 4 kg",
            "Dua kemasan 7 kg dan satu kemasan 4 kg",
            "Tiga kemasan 7 kg",
            "Satu kemasan 7 kg dan tiga kemasan 4 kg"
          ],
          "answer": 1,
          "explanation": "Dengan 0, 1, 2, atau 3 kemasan 7 kg, biaya minimum yang memenuhi kebutuhan ialah Rp260.000, Rp240.000, Rp220.000, atau Rp252.000. Empat atau lebih kemasan 7 kg sudah lebih mahal. Dua kemasan 7 kg dan satu 4 kg memberi tepat 18 kg."
        }
      ]
    }
  ],
  "ppu": [
    {
      "title": "Hubungan dan arti kata",
      "lessons": [
        {
          "title": "Mana nama kelompok, mana nama jenis?",
          "body": "Coba katakan, “Semua ... termasuk ...”. Taruh nama jenis di bagian pertama dan nama kelompok di bagian kedua. Cek apakah kalimatnya benar.",
          "example": "Semua biola termasuk alat musik. Jadi, “biola” adalah nama jenis dan “alat musik” adalah nama kelompok. Kalau temanmu bilang ia membawa alat musik, ia bisa saja membawa gitar."
        },
        {
          "title": "Apa yang berubah saat kata diberi imbuhan?",
          "body": "Mulai dari kata dasarnya. Lalu baca kata lengkapnya dalam kalimat. Apakah kata itu menyebut orang, alat, atau kegiatan?",
          "example": "Kata dasarnya “saring”. Dalam “Ibu mencuci penyaring teh”, yang dicuci adalah alat. Dalam “Penyaringan air memakan waktu satu jam”, yang memakan waktu adalah kegiatan menyaring air."
        },
        {
          "title": "Memilih kata yang cocok dipasangkan",
          "body": "Lihat apa yang ingin kamu ceritakan. Kata yang cocok untuk menyebut jarak bisa berbeda dari kata yang cocok untuk menyebut waktu.",
          "example": "“Bus menempuh jarak 30 kilometer” menjawab seberapa jauh bus berjalan. “Perjalanan memerlukan waktu satu jam” menjawab berapa lama. Kata “menempuh” cocok dengan “jarak”, sedangkan “memerlukan” cocok dengan “waktu”."
        }
      ],
      "questions": [
        {
          "passage": "Petugas pendataan membagi alat angkut menjadi kendaraan bermotor dan kendaraan tanpa motor. Sepeda serta becak kayuh masuk kelompok kedua.",
          "prompt": "Manakah hubungan yang sesuai dengan pengelompokan itu?",
          "options": [
            "Semua alat angkut merupakan sepeda.",
            "Becak kayuh termasuk kendaraan bermotor.",
            "Sepeda dan becak kayuh adalah dua anggota kelompok kendaraan tanpa motor.",
            "Kendaraan tanpa motor adalah salah satu jenis sepeda."
          ],
          "answer": 2,
          "explanation": "Sepeda dan becak kayuh sama-sama menjadi anggota kelompok yang lebih umum, yaitu kendaraan tanpa motor."
        },
        {
          "passage": "Dua penyunting memeriksa naskah. Penyuntingan dimulai pada Senin, sedangkan suntingan akhir diserahkan pada Jumat.",
          "prompt": "Kata manakah yang dalam teks merujuk pada proses?",
          "options": [
            "Penyuntingan",
            "Penyunting",
            "Suntingan akhir",
            "Naskah"
          ],
          "answer": 0,
          "explanation": "Penyuntingan adalah kegiatan yang dimulai pada Senin. Penyunting menyebut pelaku dan suntingan akhir menyebut hasil."
        },
        {
          "passage": "Saat lomba lari, Rani memperbaiki catatan pribadinya dari 15 menit menjadi 14 menit untuk jarak yang sama.",
          "prompt": "Ungkapan “memperbaiki catatan pribadi” paling tepat berarti …",
          "options": [
            "membetulkan kesalahan ejaan pada formulir",
            "memperpanjang jarak lomba",
            "mengubah hasil pengukuran panitia",
            "mencapai waktu yang lebih baik daripada pencapaian sebelumnya"
          ],
          "answer": 3,
          "explanation": "Dalam konteks lomba lari, catatan pribadi adalah capaian peserta itu sendiri. Waktu yang lebih singkat pada jarak yang sama menjadi perbaikan."
        },
        {
          "passage": "Untuk pameran, panitia membutuhkan alat tiup. Seorang anggota menawarkan seruling bambu.",
          "prompt": "Pola hubungan “seruling bambu–alat tiup” paling mirip dengan …",
          "options": [
            "pianis–piano",
            "novel sejarah–karya sastra",
            "buku–rak",
            "wayang–pementasan"
          ],
          "answer": 1,
          "explanation": "Seruling bambu adalah salah satu jenis alat tiup. Demikian juga, novel sejarah merupakan salah satu jenis karya sastra."
        },
        {
          "passage": "Sebelum menentukan trase, tim akan … survei lapangan untuk mengukur lebar jalan dan mencatat hambatan.",
          "prompt": "Kata yang paling sesuai untuk melengkapi kalimat laporan itu adalah …",
          "options": [
            "mendiami",
            "mengandung",
            "melaksanakan",
            "membelokkan"
          ],
          "answer": 2,
          "explanation": "Survei adalah kegiatan yang dapat dilaksanakan. Kegiatan mengukur dan mencatat memperjelas penggunaan kata tersebut."
        }
      ]
    },
    {
      "title": "Apa maksud pembicara?",
      "lessons": [
        {
          "title": "Apa yang diharapkan pembicara?",
          "body": "Orang kadang menyampaikan permintaan tanpa mengatakan “tolong”. Lihat situasinya. Setelah mendengar kalimat itu, apa yang diharapkan dari pendengarnya?",
          "example": "Beberapa siswa mengobrol tepat di depan pintu. Petugas berkata, “Sebentar lagi orang-orang akan keluar lewat sini.” Ia memberi tahu apa yang akan terjadi sekaligus meminta siswa bergeser."
        },
        {
          "title": "Seberapa yakin penulisnya?",
          "body": "Saat menulis ulang kalimat, pertahankan siapa yang dibahas dan seberapa yakin penulisnya. Perhatikan kata “sebagian”, “mungkin”, “semua”, dan “pasti”.",
          "example": "“Sebagian siswa mungkin naik bus.” Kamu bisa menulis, “Ada siswa yang bisa jadi akan naik bus.” Kalau kamu menulis “Semua siswa pasti naik bus”, jumlah siswa dan tingkat kepastiannya sama-sama berubah."
        },
        {
          "title": "Apa maksud perbandingan ini?",
          "body": "Kadang penulis menjelaskan sesuatu dengan membandingkannya dengan benda yang kita kenal. Cari persamaan yang cocok dengan isi kalimat.",
          "example": "“Judul adalah pintu masuk sebuah cerita.” Apa yang kita temui lebih dulu saat masuk rumah? Pintu. Begitu juga saat mulai membaca cerita, judul memberi kita gambaran awal tentang isinya."
        }
      ],
      "questions": [
        {
          "passage": "Ketika anggota panitia hendak menempel poster di kaca, pengelola menunjuk papan kosong dan berkata, “Papan itu baru saja kami siapkan untuk pengumuman.”",
          "prompt": "Maksud paling wajar dari ujaran pengelola adalah …",
          "options": [
            "meminta panitia menggunakan papan untuk posternya",
            "menanyakan siapa pembuat papan",
            "menolak semua bentuk pengumuman",
            "menyatakan bahwa kaca baru dibersihkan"
          ],
          "answer": 0,
          "explanation": "Pengelola menunjuk tempat yang memang disiapkan untuk pengumuman tepat ketika poster hendak dipasang di tempat lain."
        },
        {
          "passage": "“Uji awal ini menjanjikan, meskipun pengamatan lebih lama masih diperlukan,” tulis pengulas.",
          "prompt": "Sikap pengulas terhadap hasil uji adalah …",
          "options": [
            "menolak karena pengamatan singkat",
            "yakin hasil berlaku pada setiap keadaan",
            "tidak memperhatikan hasil",
            "optimistis dengan kehati-hatian"
          ],
          "answer": 3,
          "explanation": "Kata “menjanjikan” menyatakan harapan positif. Keterangan tentang pengamatan lebih lama membatasi keyakinannya."
        },
        {
          "passage": "Penulis menyebut terminal sebagai “simpul” perjalanan kota karena penumpang dari berbagai jalur berpindah kendaraan di sana.",
          "prompt": "Bagian makna “simpul” yang dipakai penulis adalah …",
          "options": [
            "ikatan yang sulit dilepas",
            "titik pertemuan beberapa jalur",
            "penghalang di tengah perjalanan",
            "ujung tali yang dipotong"
          ],
          "answer": 1,
          "explanation": "Penjelasan tentang perpindahan antarrute menonjolkan fungsi sebagai titik temu."
        },
        {
          "passage": "“Layanan malam dapat membantu sebagian pekerja yang pulang setelah pukul sembilan.”",
          "prompt": "Manakah parafrasa yang mempertahankan cakupan dan tingkat kepastian kalimat?",
          "options": [
            "Semua pekerja malam pasti memakai layanan tersebut.",
            "Layanan malam hanya boleh digunakan pekerja.",
            "Sebagian pekerja yang pulang lewat pukul sembilan berpeluang terbantu oleh layanan malam.",
            "Pekerja yang pulang lebih awal juga pasti terbantu."
          ],
          "answer": 2,
          "explanation": "Kata “berpeluang” menjaga makna kemungkinan dari “dapat”. Kelompoknya tetap sebagian pekerja dengan jam pulang tertentu."
        },
        {
          "passage": "Saat seorang siswa mengusulkan menebang satu-satunya pohon rindang untuk memperluas tempat parkir, ketua kelas berkata, “Lalu, saat istirahat kita berteduh di bawah apa?”",
          "prompt": "Fungsi pertanyaan ketua kelas adalah …",
          "options": [
            "meminta daftar jenis pohon yang tumbuh di sana",
            "menentukan jam istirahat baru",
            "menyetujui usulan tanpa syarat",
            "mengajak siswa memikirkan dampak hilangnya tempat teduh"
          ],
          "answer": 3,
          "explanation": "Pertanyaan disampaikan sebagai tanggapan atas usul penebangan dan menyoroti manfaat pohon yang akan hilang."
        }
      ]
    }
  ],
  "pbm": [
    {
      "title": "Memperbaiki kalimat tanpa mengubah arti",
      "lessons": [
        {
          "title": "Siapa yang dimaksud dengan “ia”?",
          "body": "Kalau ada dua orang dalam satu kalimat, kata “ia” atau “-nya” bisa membingungkan. Sebutkan lagi nama orangnya di bagian yang bisa salah dibaca.",
          "example": "“Rina menelepon Mira setelah ia tiba di sekolah.” Siapa yang tiba? Kalau yang tiba Mira, tulis “Setelah Mira tiba di sekolah, Rina meneleponnya.”"
        },
        {
          "title": "Di mana kata “hanya” diletakkan?",
          "body": "Letakkan “hanya” dekat dengan bagian yang ingin kamu batasi. Pindahkan letaknya, lalu cek apakah artinya ikut berubah.",
          "example": "“Hanya Raka yang datang hari Senin” berarti Raka datang sendirian pada hari itu. “Raka datang hanya pada hari Senin” menjelaskan hari kedatangan Raka. Orangnya sama, tetapi informasi yang dibatasi berbeda."
        },
        {
          "title": "Menggabungkan dua kalimat",
          "body": "Sebelum menggabungkan dua kalimat, cari hubungannya. Apakah kalimat kedua menjelaskan tujuan, syarat, atau urutan waktu? Pilih kata penghubung yang sesuai.",
          "example": "“Petugas menutup pintu. Tujuannya supaya suara latihan tidak mengganggu kelas.” Karena kalimat kedua menyebut tujuan, kita bisa menulis, “Petugas menutup pintu agar suara latihan tidak mengganggu kelas.”"
        }
      ],
      "questions": [
        {
          "passage": "Nita meminta Dewi memeriksa tabelnya. Tabel itu milik Nita, sedangkan pemeriksanya harus Dewi.",
          "prompt": "Kalimat manakah yang paling jelas mempertahankan kedua fakta tersebut?",
          "options": [
            "Dewi meminta Nita memeriksa tabel Dewi.",
            "Nita meminta Dewi memeriksa tabel milik Nita.",
            "Tabel Dewi diperiksa oleh Nita.",
            "Nita dan Dewi masing-masing memeriksa tabel sendiri."
          ],
          "answer": 1,
          "explanation": "Frasa “milik Nita” menetapkan pemilik tabel. Kata “meminta Dewi memeriksa” mempertahankan Dewi sebagai pemeriksa."
        },
        {
          "passage": "Tujuan pengumuman adalah menyatakan bahwa ruang baca hanya dipakai untuk diskusi pada hari Jumat. Pada hari lain, ruang itu tetap dapat dipakai untuk membaca.",
          "prompt": "Redaksi mana yang tepat?",
          "options": [
            "Ruang baca hanya dapat digunakan pada hari Jumat.",
            "Hanya ruang baca yang dipakai pada hari Jumat.",
            "Pada hari Jumat, hanya diskusi yang boleh berlangsung di seluruh gedung.",
            "Penggunaan ruang baca untuk diskusi terbatas pada hari Jumat."
          ],
          "answer": 3,
          "explanation": "Batas hari melekat pada penggunaan untuk diskusi di ruang baca. Kegunaan ruang pada hari lain tetap terbuka."
        },
        {
          "passage": "Perahu baru boleh berangkat setelah petugas memeriksa seluruh pelampung.",
          "prompt": "Gabungan kalimat yang mempertahankan syarat keberangkatan adalah …",
          "options": [
            "Setelah petugas memeriksa seluruh pelampung, perahu boleh berangkat.",
            "Karena perahu berangkat, petugas baru memeriksa pelampung.",
            "Perahu berangkat sambil menunggu pemeriksaan seluruh pelampung.",
            "Petugas memeriksa pelampung meskipun perahu sudah berangkat."
          ],
          "answer": 0,
          "explanation": "Pemeriksaan seluruh pelampung harus tuntas lebih dahulu. Pilihan lain menggeser waktunya sesudah atau bersamaan dengan keberangkatan."
        },
        {
          "passage": "Berdasarkan catatan, peserta berjumlah tepat 48 orang. Penulis menulis “Jumlah peserta sekitar kurang lebih 48 orang.”",
          "prompt": "Suntingan yang paling sesuai dengan tingkat ketelitian catatan adalah …",
          "options": [
            "Jumlah peserta paling sedikit 48 orang.",
            "Jumlah peserta mendekati 48 orang.",
            "Peserta berjumlah 48 orang.",
            "Peserta hampir mencapai 48 orang."
          ],
          "answer": 2,
          "explanation": "Catatan memberi jumlah pasti. Ungkapan perkiraan tidak diperlukan, dan “paling sedikit” membuka kemungkinan jumlah yang lebih besar."
        },
        {
          "passage": "Tim membaca berkas permohonan. Tim lalu menghubungi pemohon untuk melengkapi alamat. Berkas itulah yang belum memuat alamat lengkap.",
          "prompt": "Kalimat manakah yang memperjelas objek yang belum lengkap?",
          "options": [
            "Setelah membaca berkas, alamat lengkap menghubungi pemohon.",
            "Tim menghubungi pemohon karena berkas permohonannya belum mencantumkan alamat lengkap.",
            "Tim menghubungi alamat setelah pemohon melengkapi berkas.",
            "Pemohon membaca alamat tim yang belum lengkap."
          ],
          "answer": 1,
          "explanation": "Klausa sebab menyebutkan secara jelas lokasi kekurangannya, yaitu alamat di dalam berkas permohonan."
        }
      ]
    },
    {
      "title": "Menulis pendapat dan alasannya",
      "lessons": [
        {
          "title": "Bukti mana yang mendukung pendapat?",
          "body": "Tulis dulu apa yang ingin diyakinkan penulis kepada pembaca. Itulah pendapat utamanya, kadang disebut tesis. Lalu cari fakta yang menjelaskan mengapa pendapat itu layak diterima.",
          "example": "Rani ingin perpustakaan buka lebih lama pada Sabtu. Saat perpustakaan tutup pukul dua, ia mencatat 12 siswa masih mengantre untuk meminjam buku. Antrean itu menjadi alasan untuk mencoba jam buka yang lebih panjang."
        },
        {
          "title": "Menjawab keberatan orang lain",
          "body": "Dengarkan dulu masalah yang disebut orang itu. Jawab masalahnya dengan alasan, bukti, atau usul yang bisa dicoba.",
          "example": "Temanmu berkata, “Kalau buletin dicetak untuk semua siswa, biayanya terlalu besar.” Kamu bisa menjawab, “Bagaimana kalau kita kirim versi digital dan cetak beberapa lembar untuk papan pengumuman?” Usulmu langsung menjawab masalah biaya."
        },
        {
          "title": "Menulis kesimpulan yang sesuai bukti",
          "body": "Sebelum menutup paragraf, periksa siapa atau tempat mana yang sudah diamati. Batasi kesimpulanmu pada hasil yang benar-benar kamu punya.",
          "example": "Sekolah mencoba tanda panah di satu lorong. Selama percobaan, antrean di lorong itu jadi lebih teratur. Penutup yang sesuai: “Tanda panah ini layak dicoba di lorong lain.” Kita masih perlu melihat hasilnya di sana."
        }
      ],
      "questions": [
        {
          "passage": "Penulis mengusulkan penambahan tempat pengembalian buku di dekat gerbang sekolah karena siswa sering kesulitan mengembalikan buku saat perpustakaan tutup.",
          "prompt": "Kalimat pendukung mana yang paling langsung menguatkan alasan itu?",
          "options": [
            "Cat gerbang sekolah diperbarui setiap dua tahun.",
            "Beberapa buku memiliki sampul keras.",
            "Ruang perpustakaan baru dibersihkan.",
            "Dari 40 siswa yang terlambat mengembalikan buku, 27 sudah mencoba datang setelah jam layanan."
          ],
          "answer": 3,
          "explanation": "Rincian tentang waktu kedatangan berkaitan langsung dengan kesulitan mengembalikan buku di luar jam layanan."
        },
        {
          "passage": "Sebagian warga keberatan terhadap rencana kebun baca karena menyiram tanaman membutuhkan air. Pengurus ingin menanggapi keberatan itu.",
          "prompt": "Kalimat lanjutan paling tepat adalah …",
          "options": [
            "Warga sebaiknya menyukai semua jenis kegiatan membaca.",
            "Untuk mengurangi penggunaan air bersih, pengurus mengusulkan penampungan air hujan dan tanaman yang jarang perlu disiram.",
            "Buku tentang kebun umumnya memiliki foto berwarna.",
            "Usul itu pasti disetujui semua orang."
          ],
          "answer": 1,
          "explanation": "Penampungan air hujan dan pilihan tanaman langsung menjawab kebutuhan air yang dipersoalkan warga."
        },
        {
          "passage": "Selama dua minggu, penggunaan penunjuk arah baru di satu gedung menurunkan jumlah pengunjung yang bertanya lokasi loket. Gedung lain memiliki tata ruang berbeda.",
          "prompt": "Penutup yang paling sesuai dengan batas temuan adalah …",
          "options": [
            "Hasil awal mendukung uji penunjuk serupa di gedung lain dengan mempertimbangkan tata ruangnya.",
            "Semua gedung harus mengganti seluruh penunjuk sekarang.",
            "Pengunjung di seluruh kota tidak lagi membutuhkan petugas.",
            "Pertanyaan tentang loket akan selalu hilang setelah dua minggu."
          ],
          "answer": 0,
          "explanation": "Uji baru berlangsung di satu gedung. Penutup yang mengusulkan pengujian lebih lanjut menjaga batas tempat dan waktu penelitian."
        },
        {
          "passage": "Paragraf membahas alasan menambah rak sepeda. (1) Sebagian sepeda kini diparkir di depan pintu kelas. (2) Posisi itu mempersempit jalur keluar. (3) Sepeda balap pertama milik kepala sekolah berwarna biru. (4) Rak tambahan dapat memindahkan sepeda dari jalur tersebut.",
          "prompt": "Kalimat mana yang sebaiknya dihapus agar alasan tetap terfokus?",
          "options": [
            "Kalimat (1)",
            "Kalimat (2)",
            "Kalimat (3)",
            "Kalimat (4)"
          ],
          "answer": 2,
          "explanation": "Warna sepeda milik kepala sekolah tidak membantu menjelaskan dampak parkir atau manfaat rak tambahan."
        },
        {
          "passage": "“Kelas sore mendekatkan layanan belajar kepada warga yang bekerja pagi. _____, peserta yang pulang lewat pukul tujuh masih sulit hadir. Karena itu, satu sesi akhir pekan layak dicoba.”",
          "prompt": "Penghubung apa yang paling tepat untuk mengantar keterbatasan kelas sore?",
          "options": [
            "Selain itu",
            "Namun",
            "Oleh sebab itu",
            "Dengan demikian"
          ],
          "answer": 1,
          "explanation": "Kalimat kedua membatasi keunggulan kelas sore pada kalimat pertama. “Namun” menandai pertentangan tersebut."
        }
      ]
    }
  ],
  "lip": [
    {
      "title": "Cara memeriksa percobaan",
      "lessons": [
        {
          "title": "Apa yang harus dibuat sama?",
          "body": "Tentukan satu hal yang ingin kamu uji. Ubah hal itu saja. Usahakan hal lain yang bisa memengaruhi hasil tetap sama.",
          "example": "Kamu ingin tahu mana yang membuat es lebih lambat mencair, kain atau kertas. Ambil dua es batu yang sama besar dari cetakan yang sama. Bungkus satu dengan kain dan satu dengan kertas. Taruh berdampingan, lalu ukur berapa lama masing-masing es mencair."
        },
        {
          "title": "Bagaimana kita mengecek sebuah dugaan?",
          "body": "Saat membaca penjelasan, cari langkah yang menghubungkan penyebab dengan hasilnya. Pikirkan apa yang bisa kamu ukur untuk mengecek langkah itu.",
          "example": "Rani menduga atap putih lebih sejuk karena lebih banyak memantulkan cahaya. Bagaimana mengecek bagian tentang pantulan? Sinari dua potong bahan atap yang sama, satu putih dan satu hitam. Dengan alat ukur pada posisi yang sama, bandingkan banyaknya cahaya yang dipantulkan."
        },
        {
          "title": "Bagaimana kalau satu hasil jauh berbeda?",
          "body": "Simpan dulu semua hasilnya. Periksa cara pengukuran dan catatan percobaan. Kalau ada yang berbeda, cari tahu apa yang terjadi, lalu ulangi percobaan.",
          "example": "Dalam tiga percobaan, es mencair dalam 18, 19, dan 29 menit. Mengapa yang terakhir lebih lama? Cek apakah esnya lebih besar atau waktunya salah dicatat. Catat juga hasil 29 menit itu saat kamu mencoba lagi dengan es yang sama besar."
        }
      ],
      "questions": [
        {
          "passage": "Satu kelas menguji apakah lapisan kain memperlambat pencairan es. Es yang dibungkus kain diletakkan di dalam kelas, sedangkan es tanpa kain diletakkan di bawah matahari. Setelah 15 menit, es tanpa kain menyisakan massa lebih sedikit.",
          "prompt": "Perubahan rancangan apa yang paling membantu memisahkan pengaruh kain?",
          "options": [
            "Mengubah warna kain sekaligus memperbesar ukuran es",
            "Menempatkan kedua es bermassa dan bersuhu awal sama di lokasi yang sama",
            "Menimbang hanya es yang masih terbungkus kain",
            "Memindahkan kedua es ke lokasi berbeda setiap lima menit tanpa mencatat waktunya"
          ],
          "answer": 1,
          "explanation": "Lokasi semula berubah bersamaan dengan penggunaan kain. Menyamakan lokasi dan keadaan awal membuat perbedaan kondisi utama terletak pada kain."
        },
        {
          "passage": "Tim menduga permukaan kasar mengurangi jarak luncur balok karena memperbesar gaya gesek. Balok dan kecepatan awal telah disamakan.",
          "prompt": "Pengukuran tambahan mana yang paling langsung menguji mekanisme yang diajukan?",
          "options": [
            "Panjang meja tertulis pada katalog",
            "Warna cat dinding ruangan",
            "Jumlah siswa yang melihat balok",
            "Gaya tarik untuk menggerakkan balok dengan kecepatan tetap pada masing-masing permukaan"
          ],
          "answer": 3,
          "explanation": "Pada gerak datar berkecepatan tetap dengan tarikan mendatar, besar gaya tarik menyeimbangkan gaya gesek. Perbandingannya memberi bukti tentang mekanisme tersebut."
        },
        {
          "passage": "Untuk membandingkan dua pelapis pipa, tim mengukur suhu air keluar. Pada hari kedua alat ukur baru menunjukkan angka 2 °C lebih tinggi daripada alat lama ketika keduanya mengukur air yang sama. Pelapis A selalu diuji dengan alat lama dan B dengan alat baru.",
          "prompt": "Mengapa selisih hasil A dan B sulit ditafsirkan?",
          "options": [
            "Perubahan pelapis dan perbedaan bacaan alat terjadi bersamaan.",
            "Satuan derajat Celsius tidak dapat dipakai pada air.",
            "Dua alat pasti menghasilkan angka yang acak.",
            "Semua perbedaan suhu pasti disebabkan pelapis."
          ],
          "answer": 0,
          "explanation": "Setiap pelapis melekat pada alat yang berbeda. Tanpa koreksi atau pengukuran ulang dengan alat sebanding, kontribusi pelapis belum terpisah dari selisih alat."
        },
        {
          "passage": "Empat percobaan peredam bunyi menghasilkan penurunan 6, 7, 6, dan 1 desibel. Pada percobaan keempat tercatat pintu ruang ukur tidak tertutup rapat.",
          "prompt": "Tindakan yang paling informatif sebelum menyimpulkan kinerja peredam adalah …",
          "options": [
            "mengganti angka 1 dengan rata-rata tiga angka lain",
            "menyatakan peredam hanya gagal pada hari keempat",
            "mengulang pengukuran dalam kondisi pintu terkontrol dan tetap melaporkan catatan percobaan keempat",
            "memilih hanya hasil yang memenuhi harapan awal"
          ],
          "answer": 2,
          "explanation": "Pengulangan membantu memeriksa pengaruh kondisi pintu. Catatan awal tetap diperlukan agar pembaca mengetahui mengapa hasil berbeda."
        },
        {
          "passage": "Siswa menguji tiga ketebalan papan dengan lima pengulangan pada setiap ketebalan. Semua papan berasal dari jenis kayu yang sama. Peneliti ingin mengetahui apakah pola serupa juga berlaku untuk jenis kayu lain.",
          "prompt": "Langkah lanjutan yang tepat adalah …",
          "options": [
            "menambah pengulangan hanya pada satu ketebalan kayu awal",
            "mengulang rangkaian ketebalan pada beberapa jenis kayu dengan prosedur sebanding",
            "mengganti kayu, alat ukur, dan bentuk papan sekaligus tanpa kontrol",
            "menyimpulkan semua kayu setara karena pengulangan sudah lima kali"
          ],
          "answer": 1,
          "explanation": "Pertanyaan baru menyangkut jenis kayu. Rangkaian ketebalan perlu dibandingkan pada tiap jenis dengan prosedur yang tetap sebanding."
        }
      ]
    },
    {
      "title": "Apa arti angka dalam laporan?",
      "lessons": [
        {
          "title": "Siapa yang belum ditanya?",
          "body": "Lihat di mana dan kapan pertanyaan dibagikan. Siapa yang punya kesempatan menjawab? Siapa yang bisa terlewat?",
          "example": "Museum ingin tahu jam buka yang disukai pengunjung. Petugas hanya bertanya kepada orang yang datang malam hari. Untuk mengetahui pilihan pengunjung siang, petugas perlu datang juga pada siang hari."
        },
        {
          "title": "Berapa keluhan untuk setiap 100 penumpang?",
          "body": "Tempat yang lebih ramai bisa mendapat lebih banyak keluhan. Agar mudah dibandingkan, hitung berapa keluhan untuk jumlah penumpang yang sama, misalnya setiap 100 orang.",
          "example": "Halte A menerima 12 keluhan dari 600 penumpang. Bagi 12 dengan 6, hasilnya 2 keluhan per 100 penumpang. Halte B menerima 9 keluhan dari 300 penumpang. Bagi 9 dengan 3, hasilnya 3 per 100. Halte B menerima lebih banyak keluhan untuk setiap 100 penumpang."
        },
        {
          "title": "Apakah cara menghitungnya berubah?",
          "body": "Kalau angka di laporan naik, periksa dulu siapa atau apa saja yang dihitung pada tiap tahun. Gunakan aturan yang sama supaya angkanya bisa dibandingkan.",
          "example": "Tahun lalu museum mencatat 100 pengunjung usia lima tahun ke atas. Tahun ini tercatat 120 orang, termasuk 20 anak di bawah lima tahun. Untuk memakai aturan tahun lalu, hitung 120 − 20 = 100. Jumlah pengunjung usia lima tahun ke atas ternyata tetap 100."
        }
      ],
      "questions": [
        {
          "passage": "Museum mengunggah survei di akun media sosialnya. Dari 800 responden, 76% memilih memperpanjang jam buka malam. Tim ingin menyimpulkan preferensi seluruh warga kota.",
          "prompt": "Kelompok yang paling jelas berisiko kurang terwakili adalah …",
          "options": [
            "pengguna yang menjawab melalui telepon genggam",
            "responden yang memilih jam malam",
            "warga yang jarang mengakses akun media sosial museum",
            "pengikut yang mengisi survei pada siang hari"
          ],
          "answer": 2,
          "explanation": "Survei hanya tersedia melalui akun museum. Warga yang tidak mengakses saluran itu memiliki kesempatan lebih kecil untuk merespons."
        },
        {
          "passage": "Cabang Timur mencatat 24 keterlambatan dari 1.200 pengiriman. Cabang Barat mencatat 18 keterlambatan dari 600 pengiriman pada bulan yang sama.",
          "prompt": "Pernyataan mana yang tepat?",
          "options": [
            "Jumlah keterlambatan lebih tinggi di Timur, tetapi proporsinya lebih tinggi di Barat.",
            "Proporsi keterlambatan sama karena kedua cabang berada di kota yang sama.",
            "Proporsi keterlambatan Timur adalah 24%.",
            "Keterlambatan lebih sering per pengiriman di Timur karena 24 lebih besar dari 18."
          ],
          "answer": 0,
          "explanation": "Timur mencatat 24/1.200 = 2% dan Barat 18/600 = 3%. Jumlah kejadian dan proporsi memberi urutan berbeda."
        },
        {
          "passage": "Arsip festival dahulu menghitung hanya tiket berbayar. Sejak 2024, tiket gratis undangan juga masuk angka kehadiran. Total yang dicatat naik dari 4.000 menjadi 4.500.",
          "prompt": "Informasi mana yang paling langsung membantu membandingkan jumlah tiket berbayar antartahun?",
          "options": [
            "Warna tiket pada 2024",
            "Nama pengisi acara penutup",
            "Lama acara pada tahun pertama",
            "Jumlah tiket undangan dalam total 4.500"
          ],
          "answer": 3,
          "explanation": "Jumlah tiket berbayar pada tahun kedua dapat diperoleh dengan mengurangkan tiket undangan dari total, karena kedua kategori itu membentuk angka baru."
        },
        {
          "passage": "Laporan sebuah aplikasi menyatakan persentase pengguna aktif yang berjalan kaki meningkat. Pada periode yang sama, banyak pengguna yang jarang berjalan berhenti menggunakan aplikasi. Tidak tersedia data penduduk lain.",
          "prompt": "Penjelasan alternatif mana yang paling sesuai dengan informasi itu?",
          "options": [
            "Semua penduduk pasti berjalan lebih jauh.",
            "Perubahan komposisi pengguna aktif dapat menaikkan persentase tanpa perubahan kebiasaan tiap orang.",
            "Pengguna yang berhenti pasti mengganti jenis sepatu.",
            "Data tersebut membuktikan aplikasi menyebabkan perubahan kebiasaan seluruh kota."
          ],
          "answer": 1,
          "explanation": "Keluarnya pengguna yang jarang berjalan mengubah kelompok pembanding. Persentase kelompok aktif dapat berubah meskipun kebiasaan anggota yang bertahan tetap."
        },
        {
          "passage": "Tim arsip menelaah perubahan bentuk rumah panggung selama 60 tahun. Foto lama yang tersimpan terutama menampilkan rumah tokoh desa, sedangkan foto terbaru diambil secara acak dari seluruh rumah.",
          "prompt": "Cara mana yang paling memperkuat perbandingan bentuk rumah antarmasa?",
          "options": [
            "Membandingkan semua foto seolah peluang pemilihannya sama",
            "Memotong latar belakang pada foto terbaru",
            "Mencari dokumentasi lama rumah warga biasa dan membandingkan kelompok rumah yang sepadan pada kedua masa",
            "Menganggap rumah tokoh desa selalu mencerminkan seluruh rumah"
          ],
          "answer": 2,
          "explanation": "Kumpulan lama dan baru berbeda dalam cara memilih rumah. Menambah kelompok yang kurang terwakili dan mencocokkan jenis rumah mengurangi bias perbandingan."
        }
      ]
    }
  ],
  "lbi": [
    {
      "title": "Membaca aturan dan pengecualian",
      "lessons": [
        {
          "title": "Mana yang wajib dan mana yang boleh?",
          "body": "Dalam aturan, must berarti “harus”, may berarti “boleh”, dan only if berarti “hanya jika”. Periksa siapa yang harus memenuhi syarat dan apa yang boleh ia lakukan setelahnya.",
          "example": "“Students may use the lab only if a teacher is present.” Untuk memakai lab, siswa perlu menunggu sampai ada guru. Tanpa guru, lab belum boleh dipakai. Kata may juga berarti siswa bebas memilih untuk memakai lab."
        },
        {
          "title": "Aturan mana yang punya pengecualian?",
          "body": "Perhatikan except (kecuali) atau unless (kecuali jika). Cari tahu siapa yang mendapat pengecualian dan bagian aturan mana yang berubah.",
          "example": "“All groups must register. All groups pay a fee except school groups.” Semua kelompok harus mendaftar. Kelompok sekolah bebas biaya, tetapi mereka tetap harus mendaftar."
        },
        {
          "title": "Kapan waktu mulai dihitung?",
          "body": "Cari tindakan yang diminta dan kejadian yang memulai hitungan waktu. Receiving berarti “menerima”, sedangkan sending berarti “mengirim”. Kedua kejadian itu bisa terjadi pada waktu yang berbeda.",
          "example": "“Reply within 48 hours of receiving the offer.” Artinya, balas paling lambat 48 jam setelah kamu menerima tawaran. Jika tawaran tiba Senin pukul 10 pagi, batas balasnya Rabu pukul 10 pagi."
        }
      ],
      "questions": [
        {
          "passage": "All visitors must reserve a seat before entering the reading room. Members may reserve up to a week ahead; non-members may reserve only on the day of their visit.",
          "prompt": "Which visitor follows the policy?",
          "options": [
            "A member enters without reserving because a seat is empty.",
            "A non-member reserves on Monday for a Friday visit.",
            "A non-member reserves on Friday morning and visits on Friday afternoon.",
            "A member reserves a month ahead."
          ],
          "answer": 2,
          "explanation": "Semua pengunjung perlu memesan. Nonanggota boleh memesan pada hari kunjungan, sehingga pemesanan Jumat pagi untuk Jumat sore sesuai."
        },
        {
          "passage": "Teams must submit a plan and a budget. Returning teams may reuse last year's plan if their activities are unchanged. Every team must submit a new budget.",
          "prompt": "What must an eligible returning team do even if it reuses its plan?",
          "options": [
            "Submit a new budget",
            "Change its activities",
            "Write two plans",
            "Skip the budget review"
          ],
          "answer": 0,
          "explanation": "Pengecualian hanya menyangkut penggunaan ulang rencana. Anggaran baru wajib untuk semua tim."
        },
        {
          "passage": "A booking request does not guarantee a place. Once the centre sends an offer, applicants have 48 hours to confirm it. Unconfirmed places then go to the waiting list.",
          "prompt": "What starts the 48-hour period?",
          "options": [
            "The centre opens the waiting list.",
            "An applicant first visits the centre.",
            "An applicant writes a booking request.",
            "The centre sends an offer."
          ],
          "answer": 3,
          "explanation": "Klausa “Once the centre sends an offer” menetapkan awal periode 48 jam. Permintaan pemesanan belum menjadi tawaran tempat."
        },
        {
          "passage": "Equipment may be collected before noon only by staff. After noon, students may collect equipment if a teacher has approved the request. The desk closes at five.",
          "prompt": "At 2 p.m., who clearly meets the stated collection rule for students?",
          "options": [
            "A student who plans to ask for approval tomorrow",
            "A student whose request a teacher approved that morning",
            "A student who arrived before noon but has no approval",
            "A student who has a friend's permission only"
          ],
          "answer": 1,
          "explanation": "Pukul dua masuk periode setelah tengah hari dan sebelum penutupan. Persetujuan guru telah diperoleh pada pagi hari."
        },
        {
          "passage": "Each workshop admits twelve people. Anyone on the waiting list must wait for a confirmation email before attending, even when a friend says a seat has become free.",
          "prompt": "What should a person on the waiting list do after hearing that a friend has cancelled?",
          "options": [
            "Attend immediately using the friend's name.",
            "Assume that the waiting list has ended.",
            "Wait for a confirmation email before attending.",
            "Send a message to any other participant instead."
          ],
          "answer": 2,
          "explanation": "Keterangan “even when” secara eksplisit menjelaskan bahwa kabar tentang kursi kosong tidak menggantikan email konfirmasi."
        }
      ]
    },
    {
      "title": "Membandingkan dua pendapat",
      "lessons": [
        {
          "title": "Bagian mana yang disetujui keduanya?",
          "body": "Baca satu pendapat dulu, lalu pendapat yang lain. Cari satu hal yang benar-benar didukung kedua penulis. Mereka bisa setuju soal tujuan meskipun usulnya berbeda.",
          "example": "A: “Add a crossing so students can cross safely.” B: “Move the bus stop so students can cross safely.” Keduanya ingin siswa bisa menyeberang dengan aman. A mengusulkan tempat penyeberangan baru. B mengusulkan memindahkan halte."
        },
        {
          "title": "Membedakan kritik dan jawaban penulis",
          "body": "Cari siapa yang bicara pada tiap bagian kalimat. Critics berarti “orang yang mengkritik”. Setelah kata yet (tetapi), penulis sering memberi jawaban atas kritik itu.",
          "example": "“Critics say the plan costs too much, yet schools could share the equipment.” Yang mengkritik menganggap rencananya terlalu mahal. Penulis menjawab bahwa beberapa sekolah bisa memakai alat bersama untuk menghemat biaya."
        },
        {
          "title": "Menguji dua kemungkinan penyebab",
          "body": "Kalau dua hal berubah bersamaan, keduanya mungkin menjelaskan hasil yang sama. Untuk melihat pengaruh salah satunya, cari perbandingan yang membuat hal lain tetap sama.",
          "example": "“The museum stayed open later and ran more ads. Visits rose.” Museum buka lebih lama dan memasang lebih banyak iklan. Mana yang menarik pengunjung? Coba bandingkan dua museum serupa yang iklannya sama banyak. Jika hanya satu yang menambah jam buka, kita bisa menilai pengaruh jam buka dengan lebih jelas."
        }
      ],
      "questions": [
        {
          "passage": "Leah: The new footbridge should have a roof so walkers stay dry. Omar: A roof is worthwhile, but drainage at both entrances must be fixed first or walkers will still step into puddles.",
          "prompt": "Which point do both writers accept?",
          "options": [
            "A roof alone will solve the puddle problem.",
            "A roof has value for bridge users.",
            "Drainage repairs are unnecessary.",
            "The bridge should be closed during rain."
          ],
          "answer": 1,
          "explanation": "Leah mengusulkan atap, dan Omar menyebutnya “worthwhile”. Prioritas perbaikan drainase muncul pada tanggapan Omar."
        },
        {
          "passage": "Critics say that a neighbourhood tool library would be too expensive to maintain. The organisers reply that two local workshops have agreed to repair ordinary wear at no charge for the first year.",
          "prompt": "Which part of the criticism does the reply most directly address?",
          "options": [
            "The walking distance to the library",
            "The price of buying every tool",
            "People's interest in borrowing tools",
            "The cost of routine repairs during the first year"
          ],
          "answer": 3,
          "explanation": "Tawaran kedua bengkel menyasar perbaikan akibat pemakaian biasa selama tahun pertama. Pembelian alat dan biaya setelah tahun pertama belum dibahas."
        },
        {
          "passage": "After a gallery offered free entry and extended its hours on the same date, visits rose. One manager credits the price change; another credits the extra hours.",
          "prompt": "Which comparison would best help separate the two explanations?",
          "options": [
            "Compare similar galleries where one changed only its price and another changed only its hours.",
            "Count the chairs in the gallery after both changes.",
            "Ask only visitors who came before either change.",
            "Compare the total after both changes with the same total again."
          ],
          "answer": 0,
          "explanation": "Kondisi yang mengubah hanya satu faktor pada masing-masing galeri membantu membedakan peran harga dan jam buka, terutama jika galeri lainnya sebanding."
        },
        {
          "passage": "A columnist writes, 'I welcome the trial of quieter deliveries. Still, a single complaint-free week cannot show that the arrangement will work throughout the winter.'",
          "prompt": "Which description best fits the columnist's position?",
          "options": [
            "Certain that the trial has already failed",
            "Uninterested in delivery noise",
            "Supportive of the trial but cautious about long-term success",
            "Convinced that winter weather never affects deliveries"
          ],
          "answer": 2,
          "explanation": "“I welcome the trial” mendukung uji coba. Bagian kedua membatasi kesimpulan tentang keberhasilan selama musim dingin."
        },
        {
          "passage": "Text A: Replacing paper notices with an app would allow last-minute updates. Text B: An app can deliver updates quickly, but some families share a single phone that is unavailable during school hours.",
          "prompt": "Which proposal addresses both texts?",
          "options": [
            "Stop issuing updates during the school day.",
            "Use the app for rapid updates and offer a second channel families can access without the app.",
            "Require each family to buy another phone before receiving notices.",
            "Assume every family will see an app notice immediately."
          ],
          "answer": 1,
          "explanation": "Aplikasi mempertahankan kecepatan yang dihargai teks A. Saluran tambahan merespons kendala akses telepon pada teks B."
        }
      ]
    }
  ]
};
