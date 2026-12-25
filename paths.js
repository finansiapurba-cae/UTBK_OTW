window.UTBK_PATHS = {
  "pu": [
    {
      "title": "Aturan dan urutan",
      "lessons": [
        {
          "title": "Syarat perlu dan syarat cukup",
          "body": "Pada aturan «jika A, maka B», terjadinya A menjamin B. Untuk mengecek simpulan, bayangkan apakah B mungkin terjadi melalui jalan lain.",
          "example": "Panitia mengatakan setiap finalis menerima surel. Rani menerima surel. Ia bisa saja penerima undangan penonton. Sebaliknya, jika Deni tidak menerima surel, Deni pasti bukan finalis menurut aturan itu."
        },
        {
          "title": "Merangkai urutan kegiatan",
          "body": "Letakkan kegiatan yang memiliki waktu tetap terlebih dahulu. Masukkan aturan «tepat sesudah» sebagai satu pasangan, lalu pertimbangkan semua posisi yang tersisa.",
          "example": "Empat sesi P, Q, R, S berlangsung bergantian. Q tepat sesudah P dan R tampil terakhir. Pasangan PQ dapat mengisi urutan 1–2 atau 2–3, sehingga S dapat tampil pertama atau ketiga."
        },
        {
          "title": "Menguji kemungkinan",
          "body": "Satu susunan yang mematuhi semua aturan cukup untuk menunjukkan sesuatu mungkin terjadi. Untuk menyatakan sesuatu pasti, singkirkan semua susunan yang melanggarnya.",
          "example": "A, B, C duduk satu baris. A harus di kiri B. Urutan ACB sah, jadi C mungkin di tengah. Urutan CAB juga sah, sehingga C tidak harus di tengah."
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
      "title": "Menimbang bukti dan argumen",
      "lessons": [
        {
          "title": "Mencari penjelasan tandingan",
          "body": "Ketika dua peristiwa muncul bersamaan, periksa apakah faktor lain berubah pada waktu yang sama. Faktor itu dapat menjelaskan sebagian atau seluruh perubahan yang tampak.",
          "example": "Kunjungan taman naik setelah jalur sepeda dibuka, tepat ketika libur sekolah mulai. Bandingkan perubahan dengan taman serupa yang juga memasuki liburan tetapi belum membuka jalur sepeda."
        },
        {
          "title": "Memeriksa penyebut dan sampel",
          "body": "Sebelum menyimpulkan satu kelompok lebih berhasil, cek siapa yang masuk ke hitungan dan berapa banyak orang yang berpeluang menghasilkan keberhasilan itu.",
          "example": "Kursus A meluluskan 36 dari 40 peserta dan B meluluskan 45 dari 60. B memiliki lebih banyak lulusan, sedangkan proporsi kelulusan A lebih tinggi, yakni 90% dibanding 75%."
        },
        {
          "title": "Menemukan asumsi penghubung",
          "body": "Tandai dulu bukti dan simpulan. Bayangkan kondisi ketika buktinya tetap benar tetapi simpulannya gagal. Kondisi itu menunjukkan asumsi apa yang dibutuhkan.",
          "example": "«Seluruh tamu sudah memiliki kursi karena ada 80 kursi untuk 75 tamu.» Argumen ini mengandaikan setidaknya 75 kursi dapat dipakai. Jika sepuluh kursi rusak, jumlah fisik 80 tidak cukup."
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
          "title": "Membentuk rumus barisan",
          "body": "Jika setiap kenaikan nomor langkah memberi tambahan tetap d, nilai pada langkah n adalah nilai langkah pertama ditambah (n − 1) kali d.",
          "example": "Baris pertama berisi 8 kursi, lalu tiap baris berikutnya bertambah 3 kursi. Baris keenam memuat 8 + 5 × 3 = 23 kursi. Ada lima penambahan dari baris pertama ke baris keenam."
        },
        {
          "title": "Membaca fungsi linear",
          "body": "Pada fungsi f(x) = ax + b, koefisien a menyatakan perubahan keluaran per satu kenaikan masukan. Tentukan a dari dua pasangan nilai, lalu gunakan satu pasangan untuk mencari b.",
          "example": "Jika f(2) = 11 dan f(5) = 23, masukan naik 3 dan keluaran naik 12. Jadi a = 4. Dari 11 = 4 × 2 + b diperoleh b = 3."
        },
        {
          "title": "Mengurutkan dua operasi",
          "body": "Pada komposisi g(f(x)), kerjakan f terlebih dahulu. Untuk menemukan nilai awal dari hasil akhir, balikkan operasi dalam urutan terbalik.",
          "example": "Mesin pertama mengalikan masukan dengan 3 dan mesin kedua menambah 4. Jika hasil akhir 25, nilai sebelum penambahan adalah 21 dan nilai awal 21 ÷ 3 = 7."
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
      "title": "Pencacahan dengan syarat",
      "lessons": [
        {
          "title": "Membedakan urutan dan pilihan",
          "body": "Jika tiap posisi memegang peran berbeda, hitung kemungkinan untuk setiap posisi. Jika hanya himpunan anggota yang penting, hilangkan hitungan ganda akibat menukar posisi.",
          "example": "Dari empat orang, ketua dan wakil dipilih dalam 4 × 3 = 12 cara. Untuk memilih dua anggota dengan tugas sama, setiap pasangan terhitung dua kali dalam hitungan tadi. Ada 12 ÷ 2 = 6 pasangan."
        },
        {
          "title": "Membagi persoalan menjadi kasus",
          "body": "Gunakan kasus yang tidak saling tumpang tindih. Hitung setiap kasus sesuai pembatasnya, lalu tambahkan hasilnya. Cek bahwa semua kemungkinan sudah masuk.",
          "example": "Dari 3 peserta seni dan 2 sains, dipilih pasangan dengan sedikitnya satu peserta seni. Dua peserta seni memberi 3 pasangan. Satu seni dan satu sains memberi 3 × 2 = 6. Total 9 pasangan."
        },
        {
          "title": "Menghitung lewat komplemen",
          "body": "Syarat «setidaknya satu» sering lebih mudah dihitung dari semua cara dikurangi cara yang sama sekali tidak memenuhi syarat. Gunakan satu jenis hitungan secara konsisten.",
          "example": "Dari 5 buku berbeda, termasuk 2 buku cerita, pilih 2 untuk dipajang tanpa memperhatikan urutan. Ada 10 pasangan seluruhnya dan 3 pasangan tanpa buku cerita. Ada 7 pasangan dengan setidaknya satu cerita."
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
      "title": "Membaca tren dari data",
      "lessons": [
        {
          "title": "Membedakan persen dan poin persentase",
          "body": "Perubahan dari satu persentase ke persentase lain dapat dinyatakan sebagai selisih dua angka atau perubahan relatif terhadap angka awal. Periksa besaran yang diminta.",
          "example": "Kehadiran naik dari 60% ke 75%. Kenaikannya 15 poin persentase. Jika dibandingkan dengan tingkat awal, kenaikan relatifnya 15 ÷ 60 × 100% = 25%."
        },
        {
          "title": "Membandingkan dengan penyebut yang adil",
          "body": "Bila ukuran kelompok berbeda, pilih ukuran per orang, per hari, atau per satuan lain yang sesuai pertanyaan. Hitung ukuran itu pada setiap kelompok sebelum menarik simpulan.",
          "example": "Loket A melayani 96 orang selama 4 jam, loket B 115 orang selama 5 jam. A melayani 24 orang per jam dan B 23. Total B lebih besar, tetapi laju layanan rata-rata A lebih tinggi."
        },
        {
          "title": "Memisahkan tambahan dan jumlah terkumpul",
          "body": "Catatan kumulatif mencakup semua kejadian sejak awal. Selisih dua catatan kumulatif memberi jumlah kejadian selama selang di antaranya. Pertimbangkan panjang selang untuk menghitung laju.",
          "example": "Donasi terkumpul 36 paket pada akhir Selasa dan 63 paket pada akhir Kamis. Selama Rabu dan Kamis bertambah 27 paket. Rata-rata pada dua hari itu sebesar 13,5 paket per hari."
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
      "title": "Keputusan dengan beberapa batas",
      "lessons": [
        {
          "title": "Membaca kendala sumber daya",
          "body": "Nyatakan pilihan sebagai variabel, lalu tulis satu batas untuk tiap sumber daya. Periksa setiap rencana pada semua batas, termasuk syarat bilangan bulat.",
          "example": "Paket A memakai 2 lembar karton dan 1 pita. Paket B memakai 1 karton dan 2 pita. Dari 8 karton dan 7 pita, rencana 3 A dan 2 B tepat memakai 8 karton serta 7 pita. Rencana 4 A dan 1 B melewati batas karton."
        },
        {
          "title": "Mencari hasil terbaik yang mungkin",
          "body": "Setelah membentuk model, batasi jumlah pilihan yang perlu diuji. Untuk tiap kemungkinan jumlah satu jenis, cari jumlah terbesar jenis lain yang masih diizinkan. Bandingkan nilai tujuan.",
          "example": "Tersedia 10 satuan ruang. Kotak A berukuran 3 dan bernilai 5 poin, kotak B berukuran 4 dan bernilai 7 poin. Jika B berjumlah 0, 1, atau 2, skor terbaik masing-masing 15, 17, dan 14. Pilihan terbaik ialah 2 A dan 1 B."
        },
        {
          "title": "Memeriksa pembulatan dan sisa",
          "body": "Untuk benda yang tidak dapat dipecah, pembulatan bergantung pada tujuan. Kapasitas minimum dibulatkan ke atas, sedangkan jumlah maksimum yang muat dibulatkan ke bawah. Uji kembali hasil pada semua syarat.",
          "example": "Dari 46 liter minuman, botol utuh berisi 3 liter dapat diisi penuh sebanyak 15 buah, dengan sisa 1 liter. Untuk menampung seluruh minuman, diperlukan 16 botol, satu di antaranya tidak penuh."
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
      "title": "Jaringan makna kata",
      "lessons": [
        {
          "title": "Kata umum dan kata khusus",
          "body": "Uji hubungan antara dua istilah dengan pola “setiap X termasuk Y”. Jika kalimat itu berlaku, Y mencakup X. Dua istilah yang berada pada tingkat sama dapat sama-sama menjadi anggota kelompok Y.",
          "example": "Setiap biola termasuk alat musik. Akan tetapi, menyebut bahwa seseorang membawa alat musik belum cukup untuk menyimpulkan bahwa ia membawa biola."
        },
        {
          "title": "Makna yang dibawa imbuhan",
          "body": "Temukan kata dasar, lalu periksa peran bentuk turunannya dalam kalimat. Sebuah bentuk dapat menunjukkan pelaku, alat, proses, atau hasil. Makna akhirnya mengikuti konteks.",
          "example": "Dalam “penyaring air itu dipasang di ujung pipa”, penyaring adalah alat. Dalam “penyaring naskah mewawancarai penulis”, penyaring merujuk pada orang."
        },
        {
          "title": "Pasangan kata yang tepat",
          "body": "Sejumlah kata biasa berpasangan dalam konteks tertentu. Perhatikan kegiatan yang sedang terjadi, lalu pilih kata yang mempertahankan makna teknis pasangan itu.",
          "example": "“Menempuh jarak lima kilometer” menjelaskan panjang perjalanan. Untuk lamanya perjalanan, gunakan “memerlukan waktu satu jam”."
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
      "title": "Maksud di balik ujaran",
      "lessons": [
        {
          "title": "Membedakan isi dan maksud",
          "body": "Pisahkan informasi yang diucapkan dari tindakan yang secara wajar diminta pembicara. Perhatikan situasi, lawan bicara, dan pilihan kata.",
          "example": "Ketika petugas berkata kepada antrean yang menutup pintu, “Jalur keluar masih dipakai,” ia sekaligus meminta orang memberi jalan."
        },
        {
          "title": "Menimbang kekuatan pernyataan",
          "body": "Kata seperti mungkin, cenderung, selalu, dan pasti mengatur seberapa kuat penulis menyatakan sesuatu. Pertahankan kekuatan itu ketika membuat parafrasa.",
          "example": "“Sebagian warga mungkin beralih ke bus” masih membuka kemungkinan bahwa warga tetap memakai kendaraan lama. Kata “pasti” menghapus kehati-hatian itu."
        },
        {
          "title": "Menafsirkan perbandingan",
          "body": "Cari ciri yang benar-benar dipindahkan dari pembanding ke hal yang dibahas. Ciri lain pada pembanding belum tentu berlaku.",
          "example": "Jika editor menyebut judul sebagai “pintu masuk bacaan”, kesamaannya ialah fungsi memperkenalkan isi. Judul tentu tidak memiliki engsel atau ukuran pintu."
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
      "title": "Menyunting agar makna tepat",
      "lessons": [
        {
          "title": "Memperjelas pelaku",
          "body": "Dua pelaku dalam satu kalimat dapat membuat kata ia atau -nya merujuk ke orang yang berbeda. Ulangi nama atau jabatan bila pembaca memerlukan kepastian.",
          "example": "Kalimat “Rina mengabari Mira setelah ia tiba” belum menunjukkan siapa yang tiba. Jika Mira yang tiba, tulis “Setelah Mira tiba, Rina mengabarinya.”"
        },
        {
          "title": "Menempatkan kata pembatas",
          "body": "Letak hanya, hampir, dan juga dapat mengubah bagian yang dibatasi. Tempatkan kata itu dekat unsur yang memang ingin dikhususkan.",
          "example": "“Hanya Raka meminjam tiga buku” membatasi peminjamnya. “Raka hanya meminjam tiga buku” dapat membatasi kegiatan atau jumlahnya, bergantung pada konteks."
        },
        {
          "title": "Menggabungkan dua informasi",
          "body": "Sebelum menggabungkan kalimat, tentukan hubungan yang harus bertahan, misalnya syarat, tujuan, atau urutan waktu. Baca kembali hasilnya sambil memeriksa siapa yang melakukan tiap tindakan.",
          "example": "“Petugas menutup pintu. Tujuannya agar suara latihan tidak mengganggu kelas.” Kedua kalimat dapat menjadi “Petugas menutup pintu agar suara latihan tidak mengganggu kelas.”"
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
      "title": "Merangkai argumen tertulis",
      "lessons": [
        {
          "title": "Memilih bukti untuk tesis",
          "body": "Tentukan usul atau klaim yang dibela penulis. Pilih rincian yang benar-benar mendukungnya, lalu jelaskan kaitannya dengan klaim.",
          "example": "Jika tesisnya bahwa jam kunjungan Sabtu perlu diperpanjang, jumlah pengunjung yang terpaksa pulang saat penutupan lebih relevan daripada warna kursi ruang tunggu."
        },
        {
          "title": "Menanggapi keberatan",
          "body": "Sebutkan keberatan secara akurat, lalu tanggapi alasan utamanya dengan solusi atau bukti. Serangan pribadi tidak menjawab masalah yang diajukan.",
          "example": "Jika keberatannya biaya cetak, penulis dapat mengusulkan percobaan buletin digital beserta perkiraan biaya. Menyebut pengkritik kurang kreatif mengabaikan persoalan biaya."
        },
        {
          "title": "Menutup paragraf secara proporsional",
          "body": "Simpulan mengikuti kekuatan dan batas bukti yang telah disampaikan. Pilih penutup yang mengikat kembali temuan pada tesis tanpa memasukkan hasil baru.",
          "example": "Percobaan di satu lorong menunjukkan perbaikan alur antrean. Penutup yang proporsional mengusulkan uji lanjut di lorong lain sebelum penerapan luas."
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
      "title": "Membedah rancangan percobaan",
      "lessons": [
        {
          "title": "Menentukan pembanding",
          "body": "Cari faktor yang sengaja diubah dan hasil yang hendak diukur. Dua kelompok lebih mudah dibandingkan jika kondisi penting lainnya dibuat sama.",
          "example": "Untuk menilai pengaruh bahan pembungkus pada pencairan es, gunakan massa es, suhu awal, tempat, dan lama pengamatan yang sama. Bedakan hanya bahan pembungkusnya."
        },
        {
          "title": "Mengikuti mekanisme",
          "body": "Tuliskan urutan proses yang diusulkan penulis. Untuk menguji mekanisme itu, pilih pengukuran yang menyentuh salah satu langkah perantara.",
          "example": "Jika atap berwarna terang diduga mengurangi panas dengan memantulkan lebih banyak cahaya, perbandingan cahaya pantul membantu menguji langkah perantara tersebut."
        },
        {
          "title": "Membaca hasil tak terduga",
          "body": "Satu hasil yang berbeda dapat muncul dari variasi kondisi, pengukuran, atau mekanisme yang belum dipahami. Periksa catatan dan lakukan pengulangan sebelum menghapus data.",
          "example": "Tiga pengukuran menunjukkan 18, 19, dan 29 menit. Periksa pencatatan waktu dan kondisi percobaan ketiga. Menyingkirkan 29 semata-mata karena nilainya besar dapat menyembunyikan temuan penting."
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
      "title": "Menguji cerita di balik angka",
      "lessons": [
        {
          "title": "Mencari kelompok yang terlewat",
          "body": "Tanyakan siapa yang dapat masuk ke data dan siapa yang sulit terwakili. Cara mengumpulkan informasi menentukan kelompok mana yang boleh dijelaskan oleh hasilnya.",
          "example": "Survei kepuasan yang hanya dibagikan saat pertunjukan malam menjangkau penonton malam. Pengunjung siang dan orang yang mengurungkan niat datang dapat memiliki pengalaman lain."
        },
        {
          "title": "Membedakan jumlah dan tingkat",
          "body": "Cari bilangan pembanding ketika ukuran kelompok atau banyaknya kesempatan berbeda. Hitung jumlah kejadian per satuan yang sesuai dengan pertanyaan.",
          "example": "Dua halte mengalami 12 dan 9 keluhan dari 600 dan 300 penumpang. Halte pertama mencatat 2 keluhan per 100 penumpang, sedangkan halte kedua mencatat 3."
        },
        {
          "title": "Memeriksa perubahan pencatatan",
          "body": "Kenaikan angka dapat mencerminkan perubahan kejadian, perubahan definisi, atau cara data dihimpun. Periksa apakah aturan pencatatan tetap sama sepanjang waktu.",
          "example": "Saat museum mulai menghitung anak di bawah lima tahun dalam total pengunjung, kenaikan angka tahunan ikut dipengaruhi oleh aturan baru. Bandingkan ulang tahun sebelumnya dengan definisi yang sama jika datanya tersedia."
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
      "title": "Following rules and exceptions",
      "lessons": [
        {
          "title": "Mengenali syarat dan kewajiban",
          "body": "Bedakan must, may, dan only if. Must menyatakan kewajiban, may memberi izin, dan only if menetapkan syarat yang harus terpenuhi. Cari pelaku dan kegiatan yang dikenai aturan.",
          "example": "“Visitors may borrow a tablet only if they leave an ID.” Menitipkan kartu identitas adalah syarat untuk meminjam. Pengunjung yang membawa kartu tetap bebas memilih apakah akan meminjam."
        },
        {
          "title": "Membatasi pengecualian",
          "body": "Perhatikan tepatnya bagian aturan yang diubah oleh except, unless, atau however. Persyaratan lain tetap berlaku jika teks tidak mengubahnya.",
          "example": "“All groups must register and pay, except that school groups pay no fee.” Kelompok sekolah bebas biaya dan tetap perlu mendaftar."
        },
        {
          "title": "Menelusuri urutan tindakan",
          "body": "Tandai titik awal batas waktu serta kejadian yang harus berlangsung sebelum tindakan berikutnya. Bedakan tanggal mengajukan, menerima, dan mengonfirmasi.",
          "example": "“Confirm within two days of receiving the offer” memulai hitungan dua hari ketika tawaran diterima. Tanggal mengisi formulir awal tidak memulai hitungan itu."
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
      "title": "Weighing competing viewpoints",
      "lessons": [
        {
          "title": "Menemukan batas persetujuan",
          "body": "Dua penulis dapat menyetujui tujuan yang sama sambil mengusulkan cara berbeda. Tulis ulang satu pernyataan dari tiap penulis, lalu cari bagian yang didukung keduanya.",
          "example": "“Build more crossings near schools” dan “Move the bus stop to a safer crossing” sama-sama membahas keselamatan. Keduanya belum tentu sepakat tentang penambahan penyeberangan."
        },
        {
          "title": "Memisahkan keberatan dan sanggahan",
          "body": "Cari pihak yang sebenarnya memegang suatu pandangan. Kata critics, supporters, although, dan yet sering menandai perpindahan dari keberatan orang lain ke jawaban penulis.",
          "example": "“Critics call the plan costly, yet shared equipment could reduce expenses.” Frasa costly mewakili kritik. Gagasan tentang peralatan bersama menjadi tanggapan terhadap biaya."
        },
        {
          "title": "Memilih bukti yang membedakan penjelasan",
          "body": "Dua hipotesis bisa sama-sama cocok dengan satu kejadian. Bukti yang paling berguna memberi hasil berbeda menurut kedua hipotesis dan mempertahankan faktor lain serupa.",
          "example": "Jika kunjungan naik sesudah jam buka dan promosi sama-sama berubah, bandingkan tempat dengan promosi yang sama tetapi perubahan jam berbeda untuk menilai peran jam buka."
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
