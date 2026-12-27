"use strict";

// Jalur 4 sampai 6 setiap subtes. Progres mengacu pada posisi, jadi tambahkan materi dan soal baru di akhir.
for (const [id, paths] of Object.entries({
  "pu": [
    {
      "title": "Semua, sebagian, dan tidak ada",
      "lessons": [
        {
          "title": "Menggambar kelompok",
          "body": "Bayangkan setiap kelompok sebagai lingkaran. «Semua A adalah B» berarti lingkaran A berada di dalam lingkaran B. «Tidak ada A yang B» berarti kedua lingkaran terpisah. «Sebagian A adalah B» berarti kedua lingkaran bertemu, setidaknya pada satu anggota.",
          "example": "Semua penari berlatih sore. Artinya lingkaran penari ada di dalam lingkaran orang yang berlatih sore. Di luar lingkaran penari masih mungkin ada pemusik yang juga berlatih sore, jadi orang yang berlatih sore belum tentu penari."
        },
        {
          "title": "Menggabungkan dua premis",
          "body": "Cari kelompok yang muncul di kedua premis, karena kelompok itu menjadi jembatan. Setelah kedua premis digambar, simpulan yang pasti hanyalah yang tetap benar di semua gambar yang mungkin.",
          "example": "Semua kue di etalase dibuat pagi ini. Sebagian kue di etalase berisi cokelat. Jembatannya «kue di etalase». Pasti ada kue berisi cokelat yang dibuat pagi ini. Kita tidak tahu apakah semua kue cokelat dibuat pagi ini."
        },
        {
          "title": "Menyangkal kata semua",
          "body": "Untuk menyangkal «semua A adalah B», cukup ada satu A yang bukan B. Untuk menyangkal «ada A yang B», kamu harus menunjukkan tidak satu pun A yang B. Jadi lawan «semua» adalah «ada yang tidak», bukan «tidak ada».",
          "example": "Kalimat «Semua lampu menyala» menjadi salah begitu satu lampu mati. Ingkarannya «Ada lampu yang tidak menyala». Kalimat «Semua lampu mati» terlalu jauh, sebab lampu lain mungkin tetap menyala."
        }
      ],
      "questions": [
        {
          "passage": "Semua anggota paduan suara hadir pada hari Jumat. Sebagian anggota paduan suara adalah siswa kelas X.",
          "prompt": "Simpulan mana yang pasti benar?",
          "options": [
            "Semua yang hadir pada hari Jumat adalah anggota paduan suara.",
            "Tidak ada siswa kelas XI yang hadir pada hari Jumat.",
            "Sebagian siswa kelas X hadir pada hari Jumat.",
            "Semua siswa kelas X hadir pada hari Jumat."
          ],
          "answer": 2,
          "explanation": "Ada anggota paduan suara yang duduk di kelas X. Karena semua anggota hadir, siswa itu juga hadir. Siswa kelas X lain dan pengunjung lain tidak dibahas."
        },
        {
          "passage": "Tidak ada novel di rak merah. Semua buku karya Laras adalah novel.",
          "prompt": "Apa yang dapat dipastikan?",
          "options": [
            "Semua novel ditulis oleh Laras.",
            "Tidak ada buku karya Laras di rak merah.",
            "Sebagian buku Laras ada di rak merah.",
            "Rak merah hanya berisi kamus."
          ],
          "answer": 1,
          "explanation": "Buku karya Laras seluruhnya berada di dalam kelompok novel, sedangkan kelompok novel terpisah dari isi rak merah. Jadi buku Laras juga tidak ada di sana."
        },
        {
          "passage": "Panitia berkata, “Semua peserta sudah mengisi formulir.”",
          "prompt": "Kalimat mana yang merupakan ingkaran tepat dari ucapan panitia?",
          "options": [
            "Ada peserta yang belum mengisi formulir.",
            "Semua peserta belum mengisi formulir.",
            "Ada peserta yang sudah mengisi formulir.",
            "Tidak ada peserta yang mengisi formulir."
          ],
          "answer": 0,
          "explanation": "Satu peserta yang belum mengisi sudah cukup membuat ucapan itu salah. Tidak perlu semua peserta belum mengisi."
        },
        {
          "passage": "Sebagian pemain futsal juga ikut klub renang. Semua anggota klub renang memiliki kartu kolam.",
          "prompt": "Simpulan mana yang pasti benar?",
          "options": [
            "Semua pemilik kartu kolam bermain futsal.",
            "Semua pemain futsal memiliki kartu kolam.",
            "Ada pemain futsal yang tidak memiliki kartu kolam.",
            "Ada pemain futsal yang memiliki kartu kolam."
          ],
          "answer": 3,
          "explanation": "Pemain futsal yang ikut klub renang pasti memiliki kartu kolam. Pemain futsal lainnya bisa punya atau tidak, sehingga pernyataan bahwa ada yang tidak memilikinya pun belum pasti."
        },
        {
          "passage": "Semua kopi di kedai itu berasal dari Gayo. Minuman pesanan Dito bukan berasal dari Gayo dan dibeli di kedai yang sama.",
          "prompt": "Apa simpulannya?",
          "options": [
            "Dito tidak memesan kopi.",
            "Dito tidak menyukai kopi Gayo.",
            "Kedai itu hanya menjual kopi.",
            "Dito memesan teh."
          ],
          "answer": 0,
          "explanation": "Jika pesanan Dito kopi, asalnya pasti Gayo. Karena bukan dari Gayo, pesanannya bukan kopi. Jenis minumannya dan alasannya tidak diketahui."
        }
      ]
    },
    {
      "title": "Detektif angka dan pola",
      "lessons": [
        {
          "title": "Melihat selisih bertingkat",
          "body": "Hitung selisih antarsuku. Jika selisihnya belum tetap, hitung lagi selisih dari selisih itu. Pola yang tampak acak sering menjadi rapi di tingkat kedua.",
          "example": "Barisan 3, 5, 9, 15, 23 memiliki selisih 2, 4, 6, 8. Selisih berikutnya 10, sehingga suku berikutnya 23 + 10 = 33."
        },
        {
          "title": "Memisahkan dua pola",
          "body": "Kalau angkanya naik turun, coba baca suku ganjil dan suku genap secara terpisah. Dua barisan sederhana sering dijalin menjadi satu.",
          "example": "Pada 5, 20, 8, 17, 11, 14, suku ganjilnya 5, 8, 11 dan suku genapnya 20, 17, 14. Suku ketujuh melanjutkan pola ganjil, yaitu 14."
        },
        {
          "title": "Mengganti nilai yang setara",
          "body": "Pada soal timbangan, ubah semua benda menjadi satu benda acuan. Pilih benda yang muncul di paling banyak hubungan supaya langkahnya pendek.",
          "example": "Satu buku sama berat dengan dua pensil. Satu tas sama berat dengan tiga buku. Ganti setiap buku dengan dua pensil, jadi satu tas sama berat dengan enam pensil."
        }
      ],
      "questions": [
        {
          "passage": "Perhatikan barisan 4, 7, 13, 22, 34, ….",
          "prompt": "Berapa suku berikutnya?",
          "options": [
            "46",
            "52",
            "49",
            "48"
          ],
          "answer": 2,
          "explanation": "Selisihnya 3, 6, 9, 12, jadi selisih berikutnya 15. Suku berikutnya 34 + 15 = 49."
        },
        {
          "passage": "Perhatikan barisan 2, 50, 4, 45, 8, 40, ….",
          "prompt": "Berapa suku ketujuh?",
          "options": [
            "12",
            "35",
            "10",
            "16"
          ],
          "answer": 3,
          "explanation": "Suku ganjil 2, 4, 8 selalu dikali 2. Suku ketujuh termasuk suku ganjil, sehingga nilainya 16. Angka 35 adalah suku kedelapan."
        },
        {
          "passage": "Satu semangka sama berat dengan empat apel. Dua apel sama berat dengan enam stroberi.",
          "prompt": "Satu semangka sama berat dengan berapa stroberi?",
          "options": [
            "24",
            "12",
            "10",
            "8"
          ],
          "answer": 1,
          "explanation": "Dua apel setara enam stroberi, jadi satu apel setara tiga stroberi. Empat apel setara 4 × 3 = 12 stroberi."
        },
        {
          "passage": "Aturan mesin: bilangan genap dibagi 2, bilangan ganjil ditambah 5. Mesin menerima 12 dan hasilnya dimasukkan lagi berulang-ulang.",
          "prompt": "Berapa hasil setelah tiga kali proses?",
          "options": [
            "6",
            "8",
            "3",
            "4"
          ],
          "answer": 1,
          "explanation": "12 genap menjadi 6. Lalu 6 genap menjadi 3. Terakhir 3 ganjil menjadi 3 + 5 = 8."
        },
        {
          "passage": "Barisan 1, 2, 3, 5, 8, 13, … dibentuk dengan menjumlahkan dua suku sebelumnya.",
          "prompt": "Berapa jumlah dua suku berikutnya?",
          "options": [
            "42",
            "34",
            "55",
            "47"
          ],
          "answer": 2,
          "explanation": "Suku berikutnya 8 + 13 = 21, lalu 13 + 21 = 34. Jumlahnya 21 + 34 = 55."
        }
      ]
    },
    {
      "title": "Teka-teki posisi dan jadwal",
      "lessons": [
        {
          "title": "Mulai dari petunjuk paling ketat",
          "body": "Dahulukan petunjuk yang langsung menetapkan tempat, seperti «paling kiri» atau «hari Rabu». Sesudah itu pakai petunjuk berpasangan, lalu petunjuk longgar seperti «sebelum» dan «bukan».",
          "example": "Empat orang duduk berjajar. Sinta paling kanan. Rudi tepat di kiri Sinta. Dua petunjuk itu mengunci kursi 3 dan 4, sehingga dua orang lain tinggal menempati kursi 1 dan 2."
        },
        {
          "title": "Membuat tabel silang",
          "body": "Untuk soal «siapa memilih apa», buat tabel dengan orang di baris dan pilihan di kolom. Beri tanda silang pada yang mustahil. Baris atau kolom yang tinggal satu kotak kosong pasti terisi di sana.",
          "example": "Ani, Beni, dan Cici memilih teh, kopi, atau susu, semuanya berbeda. Ani tidak minum kopi dan susu, jadi Ani teh. Beni tidak minum kopi, jadi Beni susu. Kopi pasti milik Cici."
        },
        {
          "title": "Membedakan harus dan boleh",
          "body": "Pertanyaan «mungkin» cukup dijawab dengan satu susunan yang sah. Pertanyaan «pasti» menuntut hal itu benar di semua susunan yang sah. Tulis semua susunan jika jumlahnya sedikit.",
          "example": "Budi tampil sebelum Dewi, dan ada tiga penampil. Susunannya BDX, BXD, atau XBD. Budi mungkin tampil kedua, tetapi ia pasti tidak tampil terakhir."
        }
      ],
      "questions": [
        {
          "passage": "Lima motor P, Q, R, S, T parkir berjajar. R di tengah. P tepat di kiri R. T paling kanan. Q lebih kiri daripada S.",
          "prompt": "Motor mana yang paling kiri?",
          "options": [
            "P",
            "T",
            "S",
            "Q"
          ],
          "answer": 3,
          "explanation": "R di posisi 3, P di posisi 2, dan T di posisi 5. Posisi 1 dan 4 tersisa untuk Q dan S. Karena Q lebih kiri, Q di posisi 1."
        },
        {
          "passage": "Ari, Bela, dan Candra masing-masing menyukai satu olahraga berbeda: basket, voli, atau tenis. Ari tidak menyukai basket. Bela menyukai voli.",
          "prompt": "Olahraga apa yang disukai Candra?",
          "options": [
            "Basket",
            "Tenis",
            "Belum dapat ditentukan",
            "Voli"
          ],
          "answer": 0,
          "explanation": "Bela mengambil voli. Ari tidak menyukai basket, jadi Ari tenis. Olahraga yang tersisa untuk Candra adalah basket."
        },
        {
          "passage": "Piket Senin sampai Kamis diisi Hana, Iwan, Joko, dan Kiki, satu orang per hari. Hana piket sehari setelah Iwan. Joko piket hari Kamis.",
          "prompt": "Pernyataan mana yang pasti benar?",
          "options": [
            "Kiki piket hari Senin.",
            "Iwan piket hari Selasa.",
            "Hana tidak piket hari Senin.",
            "Hana piket hari Rabu."
          ],
          "answer": 2,
          "explanation": "Pasangan Iwan–Hana bisa mengisi Senin–Selasa atau Selasa–Rabu. Pada kedua susunan, Hana tidak pernah pada hari Senin karena harus didahului Iwan."
        },
        {
          "passage": "Enam orang duduk mengelilingi meja bundar dengan jarak sama. Eka duduk berhadapan dengan Fajar. Gita duduk di antara Eka dan Hadi, dan tepat di sebelah keduanya.",
          "prompt": "Siapa yang duduk tepat di sebelah Hadi selain Gita?",
          "options": [
            "Belum dapat ditentukan",
            "Fajar",
            "Orang yang berhadapan dengan Gita",
            "Eka"
          ],
          "answer": 1,
          "explanation": "Beri nomor kursi 1 sampai 6. Eka di 1 dan Fajar di 4. Gita di 2 dan Hadi di 3 (atau kebalikannya di 6 dan 5). Kursi di sebelah Hadi selain kursi Gita selalu kursi Fajar."
        },
        {
          "passage": "Empat tim K, L, M, N bertanding dan tidak ada nilai sama. K mengalahkan L dalam peringkat. M di bawah L. N bukan yang terbaik.",
          "prompt": "Tim mana yang pasti menempati peringkat pertama?",
          "options": [
            "K",
            "N",
            "L",
            "Belum dapat ditentukan"
          ],
          "answer": 0,
          "explanation": "Urutannya K di atas L di atas M. Peringkat pertama hanya bisa K atau N, sedangkan N bukan yang terbaik. Jadi K yang pertama."
        }
      ]
    }
  ],
  "ppu": [
    {
      "title": "Ungkapan dan peribahasa",
      "lessons": [
        {
          "title": "Makna yang tidak harfiah",
          "body": "Ungkapan memakai gabungan kata dengan arti baru. Artinya tidak dapat dijumlahkan dari kata penyusunnya. Uji dengan bertanya, apakah kejadian harfiahnya masuk akal dalam kalimat itu?",
          "example": "«Setelah gagal dua kali, ia tetap keras kepala mencoba cara yang sama.» Kepalanya tidak benar-benar keras. Ungkapan itu berarti sulit menerima saran orang lain."
        },
        {
          "title": "Peribahasa dan situasinya",
          "body": "Peribahasa cocok dengan situasi jika hubungannya sama, bukan karena bendanya sama. Tentukan dulu inti situasinya, misalnya usaha kecil yang rutin atau nasihat yang terlambat.",
          "example": "Seorang siswa menabung seribu setiap hari sampai mampu membeli kamus. Intinya hasil besar dari usaha kecil yang rutin, jadi cocok dengan «sedikit demi sedikit, lama-lama menjadi bukit»."
        },
        {
          "title": "Satu kata, banyak arti",
          "body": "Banyak kata memiliki arti dasar dan arti turunan yang masih berkaitan. Lihat kata di sekitarnya untuk memilih arti yang dipakai. Kamus memberi daftar arti, sedangkan kalimat menentukan pilihannya.",
          "example": "Kata «mengangkat» dalam «mengangkat kardus» berarti menaikkan benda. Dalam «mengangkat ketua baru» artinya menetapkan. Dalam «mengangkat isu sampah» artinya membahas secara terbuka."
        }
      ],
      "questions": [
        {
          "passage": "Sejak proyek itu dipuji banyak orang, Rendi menjadi besar kepala dan menolak masukan timnya.",
          "prompt": "Makna ungkapan “besar kepala” dalam kalimat itu adalah ….",
          "options": [
            "banyak pikiran",
            "cerdas",
            "keras bekerja",
            "sombong"
          ],
          "answer": 3,
          "explanation": "Rendi menolak masukan setelah dipuji. Perilaku itu menunjukkan kesombongan."
        },
        {
          "passage": "Tim relawan baru menyusun rencana darurat setelah banjir merendam gudang bantuan.",
          "prompt": "Peribahasa mana yang paling sesuai dengan situasi itu?",
          "options": [
            "Nasi sudah menjadi bubur",
            "Tong kosong nyaring bunyinya",
            "Besar pasak daripada tiang",
            "Air beriak tanda tak dalam"
          ],
          "answer": 0,
          "explanation": "Intinya tindakan datang ketika kerugian sudah terjadi dan tidak bisa dikembalikan. Peribahasa lain membahas orang yang banyak bicara atau pengeluaran yang melebihi pendapatan."
        },
        {
          "passage": "Kalimat acuan: “Kabar itu menarik minat para investor.”",
          "prompt": "Kata “menarik” dengan makna yang sama terdapat pada kalimat ….",
          "options": [
            "Nenek menarik uang di bank.",
            "Bibi menarik tali jemuran sampai kencang.",
            "Kuda itu menarik gerobak ke pasar.",
            "Diskon besar menarik perhatian pembeli."
          ],
          "answer": 3,
          "explanation": "Pada kalimat acuan, menarik berarti membangkitkan ketertarikan. Pilihan lain bermakna menghela benda atau mengambil simpanan."
        },
        {
          "passage": "Setelah berbulan-bulan berselisih, kedua desa akhirnya duduk satu meja membahas pembagian air.",
          "prompt": "Makna “duduk satu meja” adalah ….",
          "options": [
            "tinggal berdekatan",
            "berunding bersama",
            "bekerja di kantor yang sama",
            "makan bersama"
          ],
          "answer": 1,
          "explanation": "Kalimatnya membahas perselisihan yang dibicarakan bersama, sehingga ungkapan itu berarti berunding."
        },
        {
          "passage": "Usaha katering itu memiliki pendapatan lima juta rupiah sebulan, tetapi pengeluarannya mencapai tujuh juta.",
          "prompt": "Peribahasa yang menggambarkan keadaan itu adalah ….",
          "options": [
            "Berakit-rakit ke hulu, berenang-renang ke tepian",
            "Ada udang di balik batu",
            "Besar pasak daripada tiang",
            "Sekali merengkuh dayung, dua tiga pulau terlampaui"
          ],
          "answer": 2,
          "explanation": "Besar pasak daripada tiang berarti pengeluaran lebih besar daripada pendapatan."
        }
      ]
    },
    {
      "title": "Sinonim, antonim, dan nuansa",
      "lessons": [
        {
          "title": "Sinonim belum tentu bisa bertukar",
          "body": "Dua kata bersinonim jika artinya dekat, tetapi pemakaiannya bisa berbeda. Masukkan kata pengganti ke kalimat asal. Jika maksud atau kewajarannya berubah, kata itu bukan pengganti yang tepat.",
          "example": "Kata «mati» dan «padam» sama-sama dapat dipakai untuk lampu. Untuk tanaman, hanya «mati» yang wajar. Kita tidak berkata «tanaman itu padam»."
        },
        {
          "title": "Antonim dan ukurannya",
          "body": "Ada pasangan yang saling meniadakan, seperti hidup dan mati. Ada juga yang berupa ujung skala, seperti panas dan dingin, dengan keadaan di tengahnya. Pada pasangan skala, «tidak panas» belum tentu «dingin».",
          "example": "Air hangat tidak panas dan tidak dingin. Jadi panas–dingin adalah pasangan skala. Sebaliknya, saklar hanya hidup atau mati."
        },
        {
          "title": "Nilai rasa kata",
          "body": "Kata yang artinya dekat bisa terasa memuji, netral, atau merendahkan. Penulis memilihnya untuk menunjukkan sikap. Perhatikan nilai rasa itu saat soal menanyakan sikap penulis.",
          "example": "«Hemat», «irit», dan «pelit» sama-sama tentang sedikit mengeluarkan uang. «Hemat» terasa memuji, sedangkan «pelit» terasa mencela."
        }
      ],
      "questions": [
        {
          "passage": "Pemerintah kota merevitalisasi pasar lama dengan memperbaiki atap, saluran air, dan pencahayaannya.",
          "prompt": "Makna kata “merevitalisasi” yang paling dekat adalah ….",
          "options": [
            "menjual sebagian",
            "menghidupkan kembali",
            "memindahkan",
            "membangun dari nol"
          ],
          "answer": 1,
          "explanation": "Pasar lama diperbaiki agar berfungsi baik lagi. Itulah makna menghidupkan kembali."
        },
        {
          "passage": "Penjelasan narasumber itu lugas sehingga peserta langsung mengerti.",
          "prompt": "Lawan kata “lugas” dalam kalimat itu adalah ….",
          "options": [
            "bersemangat",
            "singkat",
            "berbelit-belit",
            "tegas"
          ],
          "answer": 2,
          "explanation": "Lugas berarti langsung pada pokoknya. Lawannya adalah penjelasan yang berbelit-belit."
        },
        {
          "passage": "Pasangan kata berikut adalah lawan kata: (1) lulus–gagal, (2) tinggi–rendah, (3) hadir–absen, (4) menang–kalah.",
          "prompt": "Pasangan mana yang memiliki keadaan di tengahnya karena berupa skala?",
          "options": [
            "(2)",
            "(3)",
            "(1)",
            "(4)"
          ],
          "answer": 0,
          "explanation": "Sesuatu bisa sedang, yaitu tidak tinggi dan tidak rendah. Pasangan itu menunjukkan ukuran bertingkat."
        },
        {
          "passage": "Penulis ingin memuji cara seorang siswa memeriksa setiap angka dalam laporannya.",
          "prompt": "Kata mana yang paling tepat dipakai?",
          "options": [
            "lamban",
            "ragu-ragu",
            "cerewet",
            "teliti"
          ],
          "answer": 3,
          "explanation": "Teliti bernilai rasa positif dan sesuai dengan kegiatan memeriksa. Kata lain bernada mencela."
        },
        {
          "passage": "Cuaca yang fluktuatif membuat petani sulit menentukan waktu tanam.",
          "prompt": "Kata “fluktuatif” dapat diganti dengan ….",
          "options": [
            "tetap",
            "makin dingin",
            "sangat panas",
            "berubah-ubah"
          ],
          "answer": 3,
          "explanation": "Petani kesulitan karena keadaan cuaca naik turun, bukan karena panas atau dingin saja."
        }
      ]
    },
    {
      "title": "Membaca wacana umum",
      "lessons": [
        {
          "title": "Memilah fakta dan pendapat",
          "body": "Fakta dapat diperiksa benar atau salahnya melalui data atau pengamatan. Pendapat berisi penilaian, seperti «indah», «sebaiknya», atau «terlalu». Satu kalimat dapat memuat keduanya, jadi periksa bagiannya.",
          "example": "«Jembatan sepanjang 90 meter itu terlalu sempit untuk festival.» Panjang 90 meter bisa diukur. Kata «terlalu sempit» merupakan penilaian."
        },
        {
          "title": "Menyimpulkan tanpa melebihi teks",
          "body": "Simpulan yang aman merangkum isi teks dengan cakupan yang sama. Waspadai pilihan yang memperluas tempat, waktu, atau jumlah orang.",
          "example": "Teks menyebut lalu lintas di satu jalan berkurang selama uji coba dua minggu. Simpulan «kemacetan kota sudah teratasi» terlalu luas. «Lalu lintas di jalan itu berkurang selama uji coba» sesuai isi teks."
        },
        {
          "title": "Membuat peta paragraf",
          "body": "Tulis satu frasa untuk tugas setiap paragraf, misalnya masalah, penyebab, contoh, atau usulan. Peta ini membantumu tahu ke mana harus kembali saat mencari rincian.",
          "example": "Paragraf pertama menjelaskan sampah pasar, paragraf kedua penyebabnya, dan paragraf ketiga usulan pengomposan. Pertanyaan tentang solusi membawamu ke paragraf ketiga."
        }
      ],
      "questions": [
        {
          "passage": "(1) Taman Kota dibuka kembali pada bulan Maret. (2) Luas taman itu dua hektare. (3) Taman itu tempat terbaik untuk berjalan sore. (4) Pengelola menanam 40 pohon baru.",
          "prompt": "Kalimat yang memuat pendapat adalah ….",
          "options": [
            "(3)",
            "(4)",
            "(2)",
            "(1)"
          ],
          "answer": 0,
          "explanation": "Kata terbaik merupakan penilaian yang bisa berbeda pada setiap orang. Tanggal, luas, dan jumlah pohon dapat diperiksa."
        },
        {
          "passage": "Selama satu bulan, perpustakaan membuka layanan sampai pukul 21.00. Jumlah kunjungan setelah pukul 18.00 mencapai seperempat dari seluruh kunjungan bulan itu.",
          "prompt": "Simpulan mana yang sesuai dengan teks?",
          "options": [
            "Jumlah pengunjung meningkat karena layanan malam.",
            "Kebanyakan pengunjung datang pada malam hari.",
            "Sebagian pengunjung memanfaatkan jam layanan malam.",
            "Semua perpustakaan perlu buka sampai malam."
          ],
          "answer": 2,
          "explanation": "Seperempat kunjungan terjadi pada malam hari, jadi memang ada yang memanfaatkannya. Seperempat bukan sebagian besar, dan teks tidak membandingkan dengan bulan lain."
        },
        {
          "passage": "Paragraf 1: harga cabai melonjak setiap musim hujan. Paragraf 2: ladang tergenang dan jalan distribusi terputus. Paragraf 3: petani mencoba menanam di rumah plastik.",
          "prompt": "Apa tugas paragraf 2 dalam bacaan itu?",
          "options": [
            "Memperkenalkan tokoh utama",
            "Menjelaskan penyebab masalah",
            "Mengusulkan jalan keluar",
            "Merangkum seluruh isi bacaan"
          ],
          "answer": 1,
          "explanation": "Paragraf 1 mengemukakan masalah. Genangan dan jalan terputus menjelaskan mengapa harga naik, sedangkan usulan muncul di paragraf 3."
        },
        {
          "passage": "Beberapa sekolah mengganti buku cetak dengan tablet. Tas siswa menjadi lebih ringan. Namun, sekolah harus menyediakan listrik dan perawatan perangkat.",
          "prompt": "Sikap penulis terhadap penggantian itu paling tepat digambarkan sebagai ….",
          "options": [
            "tidak peduli",
            "menolak keras",
            "mendukung penuh",
            "berimbang"
          ],
          "answer": 3,
          "explanation": "Penulis menyebut manfaat dan beban tanpa memihak salah satunya."
        },
        {
          "passage": "Warga RW 05 memilah sampah sejak Januari. Sampah yang dibuang ke tempat penampungan turun dari 900 kg menjadi 600 kg per minggu.",
          "prompt": "Pernyataan mana yang merupakan fakta menurut teks?",
          "options": [
            "Sampah mingguan turun 300 kg.",
            "Hasil pemilahan itu sangat mengagumkan.",
            "RW lain sebaiknya mengikuti cara ini.",
            "Warga RW 05 paling peduli lingkungan."
          ],
          "answer": 0,
          "explanation": "Selisih 900 dan 600 adalah 300 dan dapat dihitung. Pilihan lain berisi penilaian atau saran."
        }
      ]
    }
  ],
  "pbm": [
    {
      "title": "Bengkel ejaan",
      "lessons": [
        {
          "title": "Menulis di dan ke",
          "body": "Tulis «di» dan «ke» terpisah jika menunjukkan tempat atau arah. Tulis serangkai jika «di-» membentuk kata kerja pasif. Ujilah dengan mengganti «di» menjadi «me-». Jika hasilnya masuk akal, tulis serangkai.",
          "example": "«Buku itu disimpan di lemari.» Bentuk «menyimpan» masuk akal, jadi «disimpan» serangkai. «Melemari» tidak masuk akal, jadi «di lemari» terpisah."
        },
        {
          "title": "Memakai huruf kapital",
          "body": "Nama diri, nama tempat, nama hari, dan awal kalimat memakai huruf kapital. Kata umum seperti «sungai» atau «kota» ikut kapital hanya jika menjadi bagian dari nama. Kata tugas seperti «di» dan «dan» dalam judul tetap kecil, kecuali di awal.",
          "example": "«Mereka berenang di sungai.» memakai huruf kecil karena sungainya tidak bernama. «Mereka menyeberangi Sungai Musi.» memakai kapital karena Sungai Musi adalah nama."
        },
        {
          "title": "Menempatkan koma",
          "body": "Pakai koma setelah anak kalimat yang mendahului induk kalimat, setelah kata penghubung antarkalimat seperti «oleh karena itu», dan di antara unsur perincian. Jangan menaruh koma di antara subjek dan predikat.",
          "example": "«Karena hujan, latihan ditunda.» memakai koma. «Latihan ditunda karena hujan.» tidak memerlukan koma sebab induk kalimatnya lebih dahulu."
        }
      ],
      "questions": [
        {
          "prompt": "Penulisan “di” yang tepat terdapat pada kalimat ….",
          "options": [
            "Surat itu ditulis diruang tamu.",
            "Surat itu di tulis di ruang tamu.",
            "Surat itu ditulis di ruang tamu.",
            "Surat itu di tulis diruang tamu."
          ],
          "answer": 2,
          "explanation": "Ditulis adalah kata kerja pasif, jadi serangkai. Di ruang tamu menunjukkan tempat, jadi terpisah."
        },
        {
          "passage": "Rombongan melintasi (1) selat sunda pada (2) hari Sabtu, lalu berhenti di sebuah (3) kota kecil.",
          "prompt": "Bagian mana yang harus diperbaiki huruf kapitalnya?",
          "options": [
            "(3)",
            "(1)",
            "(1) dan (3)",
            "(2)"
          ],
          "answer": 1,
          "explanation": "Selat Sunda adalah nama tempat, jadi kedua katanya memakai huruf kapital. Hari Sabtu sudah benar, dan kota kecil bukan nama."
        },
        {
          "prompt": "Pemakaian koma yang tepat terdapat pada kalimat ….",
          "options": [
            "Setelah bel berbunyi, siswa masuk ke kelas.",
            "Setelah bel, berbunyi siswa masuk ke kelas.",
            "Siswa masuk ke kelas, setelah bel berbunyi.",
            "Siswa kelas sepuluh, masuk ke kelas."
          ],
          "answer": 0,
          "explanation": "Koma dipakai karena anak kalimat setelah bel berbunyi mendahului induk kalimat. Koma juga tidak boleh memisahkan subjek dari predikat."
        },
        {
          "passage": "Penulis menyiapkan artikel berjudul “cara merawat tanaman di musim kemarau”.",
          "prompt": "Penulisan judul yang tepat adalah ….",
          "options": [
            "Cara merawat tanaman di musim kemarau",
            "Cara merawat Tanaman di musim Kemarau",
            "Cara Merawat Tanaman di Musim Kemarau",
            "Cara Merawat Tanaman Di Musim Kemarau"
          ],
          "answer": 2,
          "explanation": "Setiap kata dalam judul diawali huruf kapital, kecuali kata tugas seperti di yang tidak terletak di awal."
        },
        {
          "passage": "Jalan utama ditutup sementara. … kendaraan dialihkan ke jalur timur.",
          "prompt": "Penulisan yang tepat untuk mengisi bagian rumpang adalah ….",
          "options": [
            "Oleh, karena itu",
            "Oleh karena itu,",
            "oleh karena itu,",
            "Oleh karena itu"
          ],
          "answer": 1,
          "explanation": "Bagian itu membuka kalimat, jadi diawali huruf kapital. Penghubung antarkalimat diikuti koma."
        }
      ]
    },
    {
      "title": "Kata baku dan imbuhan",
      "lessons": [
        {
          "title": "Mengenali kata baku",
          "body": "Kata baku mengikuti kamus, bukan kebiasaan pengucapan. Bentuk yang sering keliru antara lain «apotek» (bukan «apotik»), «risiko» (bukan «resiko»), dan «izin» (bukan «ijin»).",
          "example": "Kalimat «Ia minta ijin membeli obat di apotik» memuat dua kata tidak baku. Bentuk bakunya «izin» dan «apotek»."
        },
        {
          "title": "Huruf yang luluh",
          "body": "Huruf awal k, p, s, dan t umumnya luluh jika kata dasarnya mendapat awalan me-. Karena itu, «sapu» menjadi «menyapu» dan «pakai» menjadi «memakai». Gugus konsonan seperti pr dan kr tidak luluh.",
          "example": "«Tulis» menjadi «menulis» karena t luluh. «Produksi» menjadi «memproduksi» karena diawali gugus pr. «Kritik» menjadi «mengkritik»."
        },
        {
          "title": "Penghubung yang berpasangan",
          "body": "Beberapa kata penghubung sudah memiliki pasangan tetap: «tidak … tetapi», «bukan … melainkan», «baik … maupun», «tidak hanya … tetapi juga». Jangan menukar pasangannya.",
          "example": "«Ia bukan pelatih, melainkan wasit.» Pasangan «bukan» adalah «melainkan». Untuk kata kerja atau sifat, kita memakai «tidak malas, tetapi lelah»."
        }
      ],
      "questions": [
        {
          "passage": "Panitia mengantisipasi resiko hujan dengan menyediakan tenda. Jadwal kegiatan sudah ditempel di papan pengumuman.",
          "prompt": "Kata tidak baku dalam teks itu adalah ….",
          "options": [
            "antisipasi",
            "jadwal",
            "tenda",
            "resiko"
          ],
          "answer": 3,
          "explanation": "Bentuk bakunya risiko. Kata jadwal, antisipasi, dan tenda sudah baku."
        },
        {
          "prompt": "Pembentukan kata berimbuhan yang tepat terdapat pada kalimat ….",
          "options": [
            "Ia mentaati aturan sekolah.",
            "Ia menyukseskan acara itu.",
            "Ia mempesona penonton.",
            "Ia mensukseskan acara itu."
          ],
          "answer": 1,
          "explanation": "Kata dasar sukses, pesona, dan taat diawali s, p, dan t yang luluh. Bentuk yang tepat menyukseskan, memesona, dan menaati."
        },
        {
          "passage": "Penelitian itu … mengukur suhu, … mencatat kelembapan udara.",
          "prompt": "Pasangan kata yang tepat untuk melengkapi kalimat itu adalah ….",
          "options": [
            "tidak hanya – tetapi juga",
            "bukan hanya – dan juga",
            "tidak hanya – melainkan",
            "baik – tetapi juga"
          ],
          "answer": 0,
          "explanation": "Tidak hanya berpasangan dengan tetapi juga untuk menambahkan informasi."
        },
        {
          "passage": "Bentuk dasar: “kritik”. Pelanggan … layanan yang lambat melalui surel.",
          "prompt": "Kata yang tepat untuk mengisi bagian rumpang adalah ….",
          "options": [
            "memkritik",
            "mengritik",
            "mengkritik",
            "menkritik"
          ],
          "answer": 2,
          "explanation": "Kritik diawali gugus konsonan kr. Huruf k pada gugus itu tidak luluh, sehingga menjadi mengkritik."
        },
        {
          "passage": "Obat itu tersedia … di toko … di apotek.",
          "prompt": "Pasangan kata penghubung yang tepat untuk menyatakan bahwa obat tersedia di kedua tempat adalah ….",
          "options": [
            "bukan – melainkan",
            "entah – tetapi",
            "tidak – tetapi",
            "baik – maupun"
          ],
          "answer": 3,
          "explanation": "Baik … maupun menyatakan bahwa dua hal sama-sama berlaku. Pasangan lain mempertentangkan."
        }
      ]
    },
    {
      "title": "Menata paragraf",
      "lessons": [
        {
          "title": "Kalimat utama dan penjelas",
          "body": "Kalimat utama memuat gagasan paling umum yang dijelaskan kalimat lain. Kalimat penjelas berisi alasan, contoh, atau angka. Tanyakan, kalimat mana yang tetap jelas walaupun berdiri sendiri?",
          "example": "«Pasar pagi itu kini lebih teratur. Pedagang sayur berkumpul di sisi timur. Kendaraan parkir di lapangan.» Kalimat pertama merangkum dua contoh sesudahnya."
        },
        {
          "title": "Menemukan kalimat sumbang",
          "body": "Kalimat sumbang membahas topik yang mirip, tetapi tidak menjelaskan gagasan utama paragraf. Coba hapus kalimat itu. Jika paragraf menjadi lebih runtut, kemungkinan itulah kalimat sumbangnya.",
          "example": "Paragraf membahas cara menyimpan beras. Kalimat «Beras juga dapat diolah menjadi tepung» masih tentang beras, tetapi tidak menjelaskan cara menyimpannya."
        },
        {
          "title": "Mengurutkan kalimat acak",
          "body": "Kalimat pembuka biasanya memperkenalkan pelaku atau hal dengan lengkap. Kalimat dengan «itu», «tersebut», atau «mereka» memerlukan kalimat yang menyebut acuannya lebih dahulu.",
          "example": "(1) Alat itu mengukur hujan. (2) Siswa membuat alat dari botol bekas. Kalimat (2) lebih dahulu karena «alat itu» merujuk pada alat dari botol bekas."
        }
      ],
      "questions": [
        {
          "passage": "(1) Bersepeda ke sekolah membawa banyak manfaat. (2) Tubuh menjadi lebih bugar. (3) Biaya transportasi berkurang. (4) Halaman sekolah pun lebih bebas asap.",
          "prompt": "Kalimat utama paragraf itu adalah ….",
          "options": [
            "(2)",
            "(1)",
            "(3)",
            "(4)"
          ],
          "answer": 1,
          "explanation": "Kalimat (1) menyebut banyak manfaat secara umum. Tiga kalimat lain merinci manfaatnya."
        },
        {
          "passage": "(1) Warga membuat sumur resapan di setiap gang. (2) Sumur itu menampung air hujan agar meresap ke tanah. (3) Harga pompa air berbeda-beda di setiap toko. (4) Sejak itu, genangan lebih cepat surut.",
          "prompt": "Kalimat yang tidak padu adalah ….",
          "options": [
            "(1)",
            "(2)",
            "(4)",
            "(3)"
          ],
          "answer": 3,
          "explanation": "Paragraf membahas sumur resapan dan hasilnya. Harga pompa air tidak menjelaskan gagasan itu."
        },
        {
          "passage": "(1) Cairan itu lalu disaring dengan kain bersih. (2) Rebus daun pandan dalam dua gelas air. (3) Terakhir, tuang hasil saringan ke dalam gelas. (4) Tunggu sampai airnya berwarna hijau.",
          "prompt": "Urutan yang padu adalah ….",
          "options": [
            "(2), (4), (1), (3)",
            "(1), (2), (4), (3)",
            "(4), (2), (1), (3)",
            "(2), (1), (4), (3)"
          ],
          "answer": 0,
          "explanation": "Merebus dilakukan pertama, lalu menunggu airnya hijau. Cairan itu kemudian disaring dan dituang."
        },
        {
          "passage": "Banyak warga beralih ke lampu hemat energi. … tagihan listrik mereka berkurang. Lampu itu juga lebih jarang diganti.",
          "prompt": "Kalimat rumpang paling tepat diawali dengan ….",
          "options": [
            "Sebelumnya,",
            "Sebaliknya,",
            "Akibatnya,",
            "Meskipun demikian,"
          ],
          "answer": 2,
          "explanation": "Tagihan yang berkurang merupakan akibat dari beralihnya warga ke lampu hemat energi."
        },
        {
          "passage": "Sekolah membuka kebun sayur di lahan kosong. Setiap kelas merawat satu petak secara bergiliran. Hasil panennya diolah di kantin.",
          "prompt": "Judul yang paling sesuai dengan paragraf itu adalah ….",
          "options": [
            "Kebun Sayur Sekolah dari Petak ke Kantin",
            "Jenis Sayur di Indonesia",
            "Cara Memasak Sayur yang Sehat",
            "Pentingnya Membayar Uang Kantin"
          ],
          "answer": 0,
          "explanation": "Judul itu mencakup kebun, perawatan petak, dan pemakaian hasilnya. Pilihan lain membahas hal yang tidak dijelaskan."
        }
      ]
    }
  ],
  "pk": [
    {
      "title": "Trik hitung cepat",
      "lessons": [
        {
          "title": "Selisih dua kuadrat",
          "body": "Bentuk a² − b² selalu sama dengan (a − b)(a + b). Trik ini membuat hitungan besar menjadi perkalian kecil, terutama jika a dan b berdekatan.",
          "example": "51² − 49² = (51 − 49)(51 + 49) = 2 × 100 = 200. Kamu tidak perlu menghitung 51² atau 49²."
        },
        {
          "title": "Pola angka terakhir",
          "body": "Angka satuan dari bilangan berpangkat berulang dalam putaran pendek. Tulis beberapa pangkat pertama, temukan panjang putarannya, lalu bagi pangkat yang ditanya dengan panjang putaran itu dan lihat sisanya.",
          "example": "Angka satuan pangkat 2 berulang: 2, 4, 8, 6. Untuk 2¹⁰, sisa 10 dibagi 4 adalah 2. Angka satuannya sama dengan 2², yaitu 4."
        },
        {
          "title": "Sifat pangkat",
          "body": "Pada basis yang sama, perkalian menjumlahkan pangkat dan pembagian mengurangkannya. Pangkat dari pangkat dikalikan. Samakan basisnya dulu sebelum memakai sifat ini.",
          "example": "8² × 2³ dapat ditulis (2³)² × 2³ = 2⁶ × 2³ = 2⁹ = 512."
        }
      ],
      "questions": [
        {
          "prompt": "Hasil dari 105² − 95² adalah ….",
          "options": [
            "1.000",
            "2.000",
            "200",
            "2.100"
          ],
          "answer": 1,
          "explanation": "(105 − 95)(105 + 95) = 10 × 200 = 2.000."
        },
        {
          "prompt": "Angka satuan dari 3²⁵ adalah ….",
          "options": [
            "1",
            "7",
            "9",
            "3"
          ],
          "answer": 3,
          "explanation": "Angka satuan pangkat 3 berulang 3, 9, 7, 1. Sisa 25 dibagi 4 adalah 1, sehingga angka satuannya 3."
        },
        {
          "prompt": "Nilai dari 4⁵ ÷ 2⁷ adalah ….",
          "options": [
            "2",
            "16",
            "8",
            "4"
          ],
          "answer": 2,
          "explanation": "4⁵ = 2¹⁰. Jadi 2¹⁰ ÷ 2⁷ = 2³ = 8."
        },
        {
          "passage": "Diketahui a − b = 4 dan a² − b² = 72.",
          "prompt": "Nilai a + b adalah ….",
          "options": [
            "76",
            "68",
            "18",
            "288"
          ],
          "answer": 2,
          "explanation": "a² − b² = (a − b)(a + b), jadi 72 = 4(a + b) dan a + b = 18."
        },
        {
          "prompt": "Jika 2ˣ = 32 dan 3ʸ = 81, nilai x + y adalah ….",
          "options": [
            "9",
            "8",
            "7",
            "20"
          ],
          "answer": 0,
          "explanation": "32 = 2⁵ dan 81 = 3⁴, jadi x + y = 5 + 4 = 9."
        }
      ]
    },
    {
      "title": "Bangun dan bidang koordinat",
      "lessons": [
        {
          "title": "Mencari sisi miring",
          "body": "Pada segitiga siku-siku, kuadrat sisi miring sama dengan jumlah kuadrat dua sisi lainnya. Hafalkan beberapa tripel seperti 3-4-5, 5-12-13, dan 8-15-17, termasuk kelipatannya.",
          "example": "Tangga bersandar pada tembok. Kakinya 3 m dari tembok dan ujungnya 4 m dari tanah. Panjang tangga √(9 + 16) = 5 m."
        },
        {
          "title": "Titik dan jarak di koordinat",
          "body": "Jarak dua titik dihitung dari selisih mendatar dan selisih tegaknya, lalu memakai rumus Pythagoras. Untuk titik tengah, ambil rata-rata kedua koordinat x dan kedua koordinat y.",
          "example": "Titik (1, 2) dan (7, 10) berselisih 6 ke kanan dan 8 ke atas. Jaraknya √(36 + 64) = 10. Titik tengahnya (4, 6)."
        },
        {
          "title": "Membagi bangun gabungan",
          "body": "Potong bangun menjadi persegi panjang, segitiga, atau lingkaran yang mudah dihitung. Bisa juga menghitung bangun besar lalu mengurangi bagian yang kosong.",
          "example": "Lantai 6 m × 5 m memiliki lubang tangga 2 m × 1 m. Luas yang dipasangi ubin 30 − 2 = 28 m²."
        }
      ],
      "questions": [
        {
          "passage": "Seorang anak berjalan 9 m ke timur, lalu 12 m ke utara.",
          "prompt": "Berapa jarak lurus anak itu dari titik awal?",
          "options": [
            "3 m",
            "21 m",
            "18 m",
            "15 m"
          ],
          "answer": 3,
          "explanation": "√(81 + 144) = √225 = 15. Ini tripel 3-4-5 yang dikalikan 3."
        },
        {
          "passage": "Titik A(−1, 3) dan B(4, 15).",
          "prompt": "Jarak A ke B adalah … satuan.",
          "options": [
            "5",
            "13",
            "12",
            "17"
          ],
          "answer": 1,
          "explanation": "Selisih mendatar 5 dan selisih tegak 12, sehingga jaraknya √(25 + 144) = 13."
        },
        {
          "passage": "Titik P(3, −2) digeser 5 satuan ke kiri dan 4 satuan ke atas.",
          "prompt": "Koordinat barunya adalah ….",
          "options": [
            "(−2, 2)",
            "(−2, −6)",
            "(7, −7)",
            "(8, 2)"
          ],
          "answer": 0,
          "explanation": "Ke kiri mengurangi x: 3 − 5 = −2. Ke atas menambah y: −2 + 4 = 2."
        },
        {
          "passage": "Sebuah persegi bersisi 14 cm memuat lingkaran yang menyinggung keempat sisinya. Gunakan π = 22/7.",
          "prompt": "Luas daerah persegi di luar lingkaran adalah … cm².",
          "options": [
            "50",
            "196",
            "154",
            "42"
          ],
          "answer": 3,
          "explanation": "Luas persegi 196. Jari-jari lingkaran 7, luasnya 22/7 × 49 = 154. Selisihnya 42."
        },
        {
          "passage": "Titik tengah ruas garis AB adalah (5, 4). Titik A berada di (2, 1).",
          "prompt": "Koordinat B adalah ….",
          "options": [
            "(8, 5)",
            "(7, 5)",
            "(8, 7)",
            "(3, 3)"
          ],
          "answer": 2,
          "explanation": "Dari A ke titik tengah bergerak 3 ke kanan dan 3 ke atas. Ulangi gerakan itu dari (5, 4) sehingga sampai di (8, 7)."
        }
      ]
    },
    {
      "title": "Persamaan, batas, dan himpunan",
      "lessons": [
        {
          "title": "Memfaktorkan persamaan kuadrat",
          "body": "Untuk x² + bx + c = 0, cari dua bilangan yang jumlahnya b dan hasil kalinya c. Jumlah akar-akarnya −b dan hasil kali akar-akarnya c, sehingga beberapa soal selesai tanpa mencari akarnya.",
          "example": "x² − 7x + 12 = 0 menjadi (x − 3)(x − 4) = 0, jadi x = 3 atau x = 4. Jumlahnya 7 dan hasil kalinya 12."
        },
        {
          "title": "Menyelesaikan pertidaksamaan",
          "body": "Kerjakan seperti persamaan, dengan satu aturan tambahan: tanda berbalik saat kedua ruas dikali atau dibagi bilangan negatif. Uji satu angka untuk memastikan arahnya.",
          "example": "−2x < 6 menjadi x > −3. Uji x = 0: −2(0) = 0, dan 0 < 6 benar."
        },
        {
          "title": "Menghitung dua himpunan",
          "body": "Banyak anggota gabungan sama dengan jumlah kedua kelompok dikurangi anggota yang tercatat dua kali. Tambahkan yang tidak ikut keduanya jika soal menyebut seluruh siswa.",
          "example": "18 siswa ikut musik, 15 ikut film, dan 6 ikut keduanya. Yang ikut paling sedikit satu klub 18 + 15 − 6 = 27 siswa."
        }
      ],
      "questions": [
        {
          "passage": "Akar-akar x² − 9x + 20 = 0 adalah p dan q dengan p > q.",
          "prompt": "Nilai p − q adalah ….",
          "options": [
            "4",
            "1",
            "20",
            "9"
          ],
          "answer": 1,
          "explanation": "Persamaannya menjadi (x − 5)(x − 4) = 0. Jadi p = 5, q = 4, dan selisihnya 1."
        },
        {
          "prompt": "Penyelesaian dari 5 − 3x > 11 adalah ….",
          "options": [
            "x < 2",
            "x > −2",
            "x > 2",
            "x < −2"
          ],
          "answer": 3,
          "explanation": "−3x > 6. Saat dibagi −3 tandanya berbalik, sehingga x < −2."
        },
        {
          "passage": "Dari 40 siswa, 25 menyukai teh, 20 menyukai kopi, dan 5 tidak menyukai keduanya.",
          "prompt": "Berapa siswa yang menyukai keduanya?",
          "options": [
            "5",
            "15",
            "10",
            "45"
          ],
          "answer": 2,
          "explanation": "Yang menyukai paling sedikit satu ada 40 − 5 = 35. Jadi yang menyukai keduanya 25 + 20 − 35 = 10."
        },
        {
          "passage": "Ongkos cetak Rp600 per lembar ditambah biaya jilid Rp5.000. Uang yang tersedia Rp20.000.",
          "prompt": "Paling banyak berapa lembar yang dapat dicetak dan dijilid?",
          "options": [
            "25",
            "33",
            "24",
            "26"
          ],
          "answer": 0,
          "explanation": "600n + 5.000 ≤ 20.000, jadi n ≤ 25. Tepat 25 lembar menghabiskan Rp20.000."
        },
        {
          "passage": "Salah satu akar x² − 8x + k = 0 adalah 3.",
          "prompt": "Nilai k adalah ….",
          "options": [
            "24",
            "15",
            "11",
            "5"
          ],
          "answer": 1,
          "explanation": "Jumlah akarnya 8, jadi akar lainnya 5. Hasil kali akar-akarnya k = 3 × 5 = 15."
        }
      ]
    }
  ],
  "lip": [
    {
      "title": "Fisika di sekitar kita",
      "lessons": [
        {
          "title": "Panas berpindah",
          "body": "Panas mengalir dari benda bersuhu tinggi ke benda bersuhu rendah sampai suhunya sama. Konduksi terjadi lewat sentuhan, konveksi lewat aliran cairan atau gas, dan radiasi tanpa memerlukan zat perantara.",
          "example": "Sendok logam di dalam sup panas ikut panas karena konduksi. Tanganmu terasa hangat di dekat api unggun terutama karena radiasi."
        },
        {
          "title": "Mengapa benda mengapung",
          "body": "Benda mengapung jika massa jenisnya lebih kecil daripada massa jenis cairannya. Benda terapung memindahkan cairan yang beratnya sama dengan berat benda itu.",
          "example": "Es mengapung karena massa jenisnya lebih kecil daripada air. Saat es yang mengapung di air tawar mencair, airnya mengisi ruang yang tadi dipindahkan es, sehingga permukaan air tetap."
        },
        {
          "title": "Bunyi dan cahaya",
          "body": "Bunyi memerlukan zat perantara, sedangkan cahaya dapat merambat di ruang hampa. Cahaya jauh lebih cepat. Karena itu, kilat terlihat lebih dahulu daripada guntur terdengar.",
          "example": "Di udara, bunyi merambat sekitar 340 m/s. Jika guntur terdengar 3 detik setelah kilat, jarak sambarannya kira-kira 340 × 3 = 1.020 m."
        }
      ],
      "questions": [
        {
          "passage": "Gagang panci dilapisi kayu, sedangkan badannya terbuat dari logam.",
          "prompt": "Alasan utama gagang memakai kayu adalah kayu ….",
          "options": [
            "memantulkan semua cahaya",
            "lebih berat daripada logam",
            "menghantarkan panas dengan buruk",
            "menghasilkan panas sendiri"
          ],
          "answer": 2,
          "explanation": "Kayu termasuk penghantar panas yang buruk, sehingga panas dari badan panci lambat sampai ke tangan."
        },
        {
          "passage": "Benda P bermassa jenis 0,8 g/cm³ dan benda Q bermassa jenis 1,3 g/cm³. Keduanya dimasukkan ke air tawar bermassa jenis 1,0 g/cm³.",
          "prompt": "Apa yang terjadi?",
          "options": [
            "P mengapung dan Q tenggelam.",
            "Keduanya mengapung.",
            "P tenggelam dan Q mengapung.",
            "Keduanya tenggelam."
          ],
          "answer": 0,
          "explanation": "P lebih kecil massa jenisnya daripada air, jadi mengapung. Q lebih besar, jadi tenggelam."
        },
        {
          "passage": "Bel listrik diletakkan di dalam tabung kaca. Udara di dalamnya dipompa keluar sampai hampir habis. Bel tetap terlihat bergetar, tetapi bunyinya hampir tidak terdengar.",
          "prompt": "Simpulan yang didukung percobaan itu adalah ….",
          "options": [
            "Bel berhenti bergetar tanpa udara.",
            "Bunyi memerlukan zat perantara.",
            "Kaca menyerap seluruh cahaya.",
            "Cahaya memerlukan udara."
          ],
          "answer": 1,
          "explanation": "Bel masih bergetar, tetapi bunyinya melemah saat udara dikurangi. Bel tetap terlihat, jadi cahaya tidak memerlukan udara."
        },
        {
          "passage": "Seorang pengamat mendengar guntur 5 detik setelah melihat kilat. Cepat rambat bunyi di udara 340 m/s.",
          "prompt": "Jarak sambaran petir kira-kira ….",
          "options": [
            "17 km",
            "68 m",
            "3,4 km",
            "1,7 km"
          ],
          "answer": 3,
          "explanation": "340 × 5 = 1.700 m = 1,7 km. Waktu tempuh cahaya dapat diabaikan."
        },
        {
          "passage": "Segelas teh 80 °C diletakkan di ruangan bersuhu 25 °C selama beberapa jam.",
          "prompt": "Suhu akhir teh paling mungkin mendekati ….",
          "options": [
            "0 °C",
            "80 °C",
            "25 °C",
            "52,5 °C"
          ],
          "answer": 2,
          "explanation": "Panas berpindah dari teh ke ruangan sampai suhunya sama. Ruangan sangat besar, sehingga suhunya hampir tidak berubah."
        }
      ]
    },
    {
      "title": "Kimia sehari-hari",
      "lessons": [
        {
          "title": "Membaca skala pH",
          "body": "pH di bawah 7 bersifat asam, 7 netral, dan di atas 7 basa pada suhu 25 °C. Setiap turun satu angka, kadar ion hidrogennya menjadi 10 kali lebih besar.",
          "example": "Larutan ber-pH 3 memiliki kadar ion hidrogen 100 kali larutan ber-pH 5, karena selisihnya dua angka dan 10 × 10 = 100."
        },
        {
          "title": "Mempercepat reaksi",
          "body": "Reaksi lebih cepat jika partikel lebih sering bertumbukan dengan energi yang cukup. Suhu lebih tinggi, permukaan lebih luas, larutan lebih pekat, dan katalis dapat mempercepatnya.",
          "example": "Gula halus larut lebih cepat daripada gula batu karena permukaannya lebih luas. Prinsip luas permukaan yang sama membuat serbuk kapur bereaksi lebih cepat daripada bongkahannya."
        },
        {
          "title": "Kadar larutan",
          "body": "Kadar massa adalah massa zat terlarut dibagi massa seluruh larutan. Ingat bahwa massa larutan sudah termasuk zat terlarutnya.",
          "example": "20 g garam dilarutkan dalam 180 g air. Massa larutannya 200 g, jadi kadarnya 20 ÷ 200 = 10%."
        }
      ],
      "questions": [
        {
          "passage": "Cairan X memiliki pH 4 dan cairan Y memiliki pH 6.",
          "prompt": "Kadar ion hidrogen cairan X adalah … kali cairan Y.",
          "options": [
            "20",
            "100",
            "1.000",
            "2"
          ],
          "answer": 1,
          "explanation": "Selisihnya dua angka pH, jadi 10 × 10 = 100 kali."
        },
        {
          "passage": "Siswa memasukkan tablet kalsium karbonat utuh ke gelas A dan serbuk dari tablet yang sama ke gelas B. Volume, kepekatan, dan suhu asam di kedua gelas sama.",
          "prompt": "Hasil yang paling mungkin adalah ….",
          "options": [
            "Kedua gelas tidak bergelembung.",
            "Gas total di B dua kali gas di A.",
            "Gelembung di A terbentuk lebih cepat.",
            "Gelembung di B terbentuk lebih cepat."
          ],
          "answer": 3,
          "explanation": "Serbuk memiliki permukaan lebih luas. Massa bahannya sama, sehingga jumlah gas akhirnya kira-kira sama, tetapi terbentuknya lebih cepat."
        },
        {
          "passage": "Sebanyak 25 g gula dilarutkan dalam 100 g air.",
          "prompt": "Kadar gula dalam larutan itu adalah ….",
          "options": [
            "20%",
            "75%",
            "4%",
            "25%"
          ],
          "answer": 0,
          "explanation": "Massa larutan 125 g. 25 ÷ 125 = 20%. Jawaban 25% lupa memasukkan massa gula ke dalam massa larutan."
        },
        {
          "passage": "Paku dimasukkan ke tiga tabung tertutup: (1) air dan udara, (2) udara kering, (3) air yang sudah dididihkan dan dilapisi minyak. Setelah seminggu, hanya paku pada tabung (1) yang jelas berkarat.",
          "prompt": "Percobaan itu menunjukkan bahwa perkaratan besi memerlukan ….",
          "options": [
            "oksigen saja",
            "air dan oksigen",
            "minyak dan air",
            "air saja"
          ],
          "answer": 1,
          "explanation": "Tabung (2) memiliki oksigen tanpa air. Tabung (3) memiliki air dengan sangat sedikit oksigen. Karat baru jelas saat keduanya ada."
        },
        {
          "passage": "Makanan disimpan di lemari es agar lebih lambat rusak.",
          "prompt": "Penjelasan yang paling tepat adalah suhu rendah ….",
          "options": [
            "memperlambat reaksi dan pertumbuhan mikroba",
            "membunuh semua mikroba",
            "menghilangkan air dari makanan",
            "mengubah makanan menjadi basa"
          ],
          "answer": 0,
          "explanation": "Pada suhu rendah, reaksi kimia dan pertumbuhan mikroba melambat. Banyak mikroba masih hidup dan tumbuh lagi saat makanan menghangat."
        }
      ]
    },
    {
      "title": "Makhluk hidup dan lingkungannya",
      "lessons": [
        {
          "title": "Membaca rantai makanan",
          "body": "Tanda panah menunjukkan arah perpindahan energi, dari yang dimakan ke yang memakan. Untuk memperkirakan akibat perubahan, ikuti panahnya satu langkah demi satu langkah.",
          "example": "Rumput → belalang → katak. Jika katak berkurang, belalang cenderung bertambah. Setelah itu rumput cenderung berkurang karena lebih banyak dimakan."
        },
        {
          "title": "Kekebalan kelompok",
          "body": "Penyakit menular sulit menyebar jika cukup banyak orang kebal. Jika satu penderita menulari rata-rata R orang, perkiraan sederhana bagian yang harus kebal adalah 1 − 1/R.",
          "example": "Jika R = 4, bagian yang harus kebal kira-kira 1 − 1/4 = 75%. Penyakit yang lebih mudah menular memerlukan bagian yang lebih besar."
        },
        {
          "title": "Pewarisan satu sifat",
          "body": "Anak menerima satu alel dari setiap orang tua. Alel dominan menutupi alel resesif. Buat tabel persilangan untuk menghitung peluang setiap kombinasi.",
          "example": "Bb × Bb menghasilkan BB, Bb, Bb, bb. Peluang sifat resesif muncul 1/4. Itu peluang untuk setiap anak, bukan jaminan satu dari empat anak."
        }
      ],
      "questions": [
        {
          "passage": "Di sawah berlaku rantai makanan padi → tikus → ular → elang.",
          "prompt": "Jika ular banyak ditangkap, akibat awal yang paling mungkin adalah ….",
          "options": [
            "Jumlah elang bertambah.",
            "Hasil padi bertambah.",
            "Jumlah tikus bertambah.",
            "Jumlah tikus berkurang."
          ],
          "answer": 2,
          "explanation": "Pemangsa tikus berkurang, sehingga tikus cenderung bertambah. Padi yang dimakan tikus justru bisa makin banyak."
        },
        {
          "passage": "Sebuah penyakit menular dari satu penderita ke rata-rata 5 orang dalam populasi yang belum kebal.",
          "prompt": "Dengan rumus 1 − 1/R, bagian populasi yang harus kebal kira-kira ….",
          "options": [
            "50%",
            "20%",
            "95%",
            "80%"
          ],
          "answer": 3,
          "explanation": "1 − 1/5 = 4/5 = 80%."
        },
        {
          "passage": "Pada kacang ercis, batang tinggi (T) dominan terhadap batang pendek (t). Tanaman Tt disilangkan dengan tt.",
          "prompt": "Peluang keturunannya berbatang pendek adalah ….",
          "options": [
            "0",
            "1/2",
            "3/4",
            "1/4"
          ],
          "answer": 1,
          "explanation": "Hasil persilangannya Tt dan tt dengan peluang sama. Batang pendek muncul pada tt, yaitu 1/2."
        },
        {
          "passage": "Antibiotik diberikan kepada koloni bakteri. Sebagian besar mati, tetapi beberapa yang tahan terus berkembang biak. Pada pemakaian berikutnya, antibiotik itu kurang ampuh.",
          "prompt": "Penjelasan yang paling tepat adalah ….",
          "options": [
            "Semua bakteri belajar menghindari antibiotik.",
            "Tubuh pasien menjadi kebal terhadap antibiotik.",
            "Bakteri tahan bertahan dan mewariskan sifatnya.",
            "Antibiotik berubah menjadi makanan bakteri."
          ],
          "answer": 2,
          "explanation": "Antibiotik menyingkirkan bakteri yang rentan. Yang tersisa adalah bakteri tahan, dan sifat itu diwariskan kepada keturunannya."
        },
        {
          "passage": "Tanaman air dalam tabung menghasilkan 12 gelembung per menit saat lampu berjarak 20 cm dan 5 gelembung per menit saat lampu berjarak 40 cm. Suhu air dan jenis tanamannya sama.",
          "prompt": "Simpulan yang sesuai dengan data adalah ….",
          "options": [
            "Cahaya lebih dekat disertai gelembung lebih banyak.",
            "Jumlah gelembung selalu dua kali lipat.",
            "Tanaman tidak memerlukan cahaya.",
            "Suhu air menentukan jumlah gelembung."
          ],
          "answer": 0,
          "explanation": "Hanya jarak lampu yang diubah. Pada jarak lebih dekat, tanaman menerima cahaya lebih kuat dan gelembungnya lebih banyak."
        }
      ]
    }
  ],
  "lbi": [
    {
      "title": "Vocabulary detective",
      "lessons": [
        {
          "title": "Guessing from context",
          "body": "Saat bertemu kata asing, cari petunjuk di sekitarnya: definisi, contoh, atau lawan kata. Tebak artinya dalam bahasa Indonesia, lalu masukkan kembali ke kalimat.",
          "example": "“Unlike his talkative brother, Bayu is reticent.” Kata unlike menandai perbedaan. Kakaknya banyak bicara, jadi reticent berarti pendiam."
        },
        {
          "title": "Reading word parts",
          "body": "Awalan dan akhiran memberi petunjuk. Un-, in-, dan dis- sering membalik arti. Akhiran -less berarti tanpa, sedangkan -able berarti dapat di-. Tetap cek dengan kalimatnya.",
          "example": "“The stain was removable.” Remove berarti menghilangkan dan -able berarti dapat, jadi nodanya dapat dihilangkan."
        },
        {
          "title": "One word, different meanings",
          "body": "Kata yang kamu kenal bisa punya arti lain di bacaan. Tentukan jenis katanya dulu. Kata yang sama dapat menjadi benda di satu kalimat dan kerja di kalimat lain.",
          "example": "“The committee will address the problem.” Setelah will harus ada kata kerja. Address di sini berarti menangani, bukan alamat."
        }
      ],
      "questions": [
        {
          "passage": "The old bridge was so fragile that only one person could cross it at a time.",
          "prompt": "The word “fragile” is closest in meaning to ….",
          "options": [
            "expensive",
            "famous",
            "narrow",
            "weak"
          ],
          "answer": 3,
          "explanation": "Hanya satu orang yang boleh lewat karena jembatannya mudah rusak. Lebar jembatan tidak disebut sebagai alasannya."
        },
        {
          "passage": "Rina’s instructions were ambiguous. Half of the group met at the north gate, while the others waited at the south gate.",
          "prompt": "What does “ambiguous” mean in this context?",
          "options": [
            "too long to remember",
            "sent too late to be useful",
            "having more than one possible meaning",
            "written in a very polite way"
          ],
          "answer": 2,
          "explanation": "Anggota kelompok menafsirkan petunjuk secara berbeda, sehingga petunjuknya bermakna ganda."
        },
        {
          "passage": "The company plans to launch its first electric van next spring.",
          "prompt": "Which sentence uses “launch” with the same meaning?",
          "options": [
            "They watched the rocket launch from the beach.",
            "The museum will launch a new audio guide in June.",
            "He tried to launch himself over the fence.",
            "The launch carried six tourists across the bay."
          ],
          "answer": 1,
          "explanation": "Pada kalimat acuan, launch berarti memperkenalkan produk baru. Panduan audio museum juga diperkenalkan sebagai layanan baru."
        },
        {
          "passage": "After the repair, the once noisy fan became almost noiseless.",
          "prompt": "The suffix “-less” in “noiseless” shows that the fan is now ….",
          "options": [
            "without noise",
            "noisy again",
            "able to make noise",
            "full of noise"
          ],
          "answer": 0,
          "explanation": "Akhiran -less berarti tanpa. Kalimatnya juga membandingkan dengan keadaan berisik sebelumnya."
        },
        {
          "passage": "Farmers welcomed the abundant rain. Rivers were full again, and every field had enough water.",
          "prompt": "The opposite of “abundant” is ….",
          "options": [
            "cold",
            "frequent",
            "heavy",
            "scarce"
          ],
          "answer": 3,
          "explanation": "Abundant berarti melimpah, terlihat dari sungai yang penuh. Lawannya scarce, yaitu langka atau sangat sedikit."
        }
      ]
    },
    {
      "title": "Connectors and sentence logic",
      "lessons": [
        {
          "title": "Contrast words",
          "body": "However, although, despite, dan yet menandai dua hal yang berlawanan dengan harapan. Although diikuti kalimat lengkap, sedangkan despite diikuti kata benda atau bentuk -ing.",
          "example": "“Although it rained, the match continued.” dan “Despite the rain, the match continued.” Keduanya berarti pertandingan berlanjut walaupun hujan."
        },
        {
          "title": "Cause and result",
          "body": "Because dan since memperkenalkan sebab. Therefore, so, dan as a result memperkenalkan akibat. Tentukan arah hubungannya sebelum memilih kata.",
          "example": "“The road was flooded. As a result, the bus was late.” Banjir adalah sebab dan bus terlambat adalah akibatnya."
        },
        {
          "title": "Tracking pronouns",
          "body": "Kata seperti it, they, this, dan which mengacu pada sesuatu yang sudah disebut. Cocokkan jumlahnya, lalu ganti kata itu dengan acuannya untuk menguji maknanya.",
          "example": "“The students planted trees because they provide shade.” Yang memberi teduh adalah trees, jadi they merujuk pada trees, bukan students."
        }
      ],
      "questions": [
        {
          "passage": "The café raised its prices. …, the number of customers did not fall.",
          "prompt": "Which connector best completes the text?",
          "options": [
            "For example",
            "However",
            "Because",
            "Therefore"
          ],
          "answer": 1,
          "explanation": "Harga naik biasanya mengurangi pelanggan. Kenyataannya tidak, jadi diperlukan penanda pertentangan."
        },
        {
          "passage": "… the heavy traffic, Dimas arrived ten minutes early.",
          "prompt": "Which word best completes the sentence?",
          "options": [
            "Despite",
            "Since",
            "Although",
            "Because"
          ],
          "answer": 0,
          "explanation": "The heavy traffic adalah frasa benda, jadi dipakai despite. Although, because, dan since memerlukan kalimat lengkap."
        },
        {
          "passage": "The library bought new chairs because the old ones were damaged. They now fill the reading room.",
          "prompt": "The word “They” refers to ….",
          "options": [
            "the library",
            "the old chairs",
            "the new chairs",
            "the readers"
          ],
          "answer": 2,
          "explanation": "Kursi yang kini mengisi ruang baca adalah kursi baru yang dibeli, sebab kursi lamanya rusak."
        },
        {
          "passage": "Sea turtles often mistake plastic bags for jellyfish. As a result, many of them swallow plastic.",
          "prompt": "What causes the turtles to swallow plastic?",
          "options": [
            "They want to clean the sea.",
            "They swim too close to boats.",
            "They cannot find any jellyfish.",
            "They think it is food."
          ],
          "answer": 3,
          "explanation": "Frasa as a result menghubungkan akibat dengan kalimat sebelumnya. Penyu mengira plastik itu ubur-ubur, yaitu makanannya."
        },
        {
          "passage": "Sari will join the trip unless she has an exam on that day.",
          "prompt": "What does the sentence mean?",
          "options": [
            "If Sari has no exam that day, she will join.",
            "Sari will join after finishing the exam.",
            "If Sari has an exam that day, she will join.",
            "Sari has decided to skip the exam."
          ],
          "answer": 0,
          "explanation": "Unless berarti kecuali jika. Sari ikut, kecuali jika ada ujian pada hari itu."
        }
      ]
    },
    {
      "title": "Tone, opinion, and certainty",
      "lessons": [
        {
          "title": "How sure is the writer?",
          "body": "Must dan will menunjukkan keyakinan tinggi. May, might, dan could menunjukkan kemungkinan. Jangan memilih jawaban yang lebih yakin daripada teksnya.",
          "example": "“The new route may reduce delays.” Penulis hanya melihat kemungkinan. Pilihan “The new route will end all delays” terlalu yakin."
        },
        {
          "title": "Finding the author’s attitude",
          "body": "Sikap penulis terlihat dari kata bernilai seperti impressive, unfortunately, atau merely. Tandai kata itu, lalu tentukan apakah nadanya mendukung, mengkritik, atau netral.",
          "example": "“The app is colourful, but it merely repeats what the textbook says.” Kata merely menunjukkan penulis kurang terkesan."
        },
        {
          "title": "Fact or opinion?",
          "body": "Fakta dapat diperiksa lewat data. Opini memuat penilaian seperti best, should, atau boring. Angka di dalam kalimat belum tentu membuat seluruh kalimat menjadi fakta.",
          "example": "“The film lasts 90 minutes and is too long for children.” Durasi 90 menit adalah fakta. Too long for children adalah opini."
        }
      ],
      "questions": [
        {
          "passage": "Scientists say the plant might help reduce fever, but more tests are needed.",
          "prompt": "Which statement matches the text?",
          "options": [
            "The tests have been completed.",
            "The plant possibly reduces fever.",
            "The plant certainly cures fever.",
            "The plant has no effect on fever."
          ],
          "answer": 1,
          "explanation": "Might menunjukkan kemungkinan, dan ujinya masih diperlukan. Jadi belum ada kepastian."
        },
        {
          "passage": "The city’s new buses are cleaner and quieter. Finally, commuters have a service they can be proud of.",
          "prompt": "The author’s attitude toward the new buses is ….",
          "options": [
            "doubtful",
            "worried",
            "neutral",
            "approving"
          ],
          "answer": 3,
          "explanation": "Kata cleaner, quieter, finally, dan proud menunjukkan dukungan terhadap bus baru."
        },
        {
          "passage": "(1) The museum opened in 1987. (2) It holds 2,300 paintings. (3) Every student should visit it once. (4) Tickets cost 20,000 rupiah.",
          "prompt": "Which sentence expresses an opinion?",
          "options": [
            "Sentence 1",
            "Sentence 2",
            "Sentence 3",
            "Sentence 4"
          ],
          "answer": 2,
          "explanation": "Should menyatakan saran atau penilaian. Tahun, jumlah lukisan, dan harga tiket dapat diperiksa."
        },
        {
          "passage": "The lights are off and the gate is locked. The office must be closed.",
          "prompt": "How certain is the speaker that the office is closed?",
          "options": [
            "Slightly doubtful",
            "The speaker gives no clue",
            "Not certain at all",
            "Almost completely certain"
          ],
          "answer": 3,
          "explanation": "Must di sini menyatakan kesimpulan yang kuat berdasarkan bukti lampu mati dan gerbang terkunci."
        },
        {
          "passage": "The report claims that the program was a success. Unfortunately, it only counts people who finished the course and ignores those who left.",
          "prompt": "What is the author’s main criticism of the report?",
          "options": [
            "It describes the course as difficult.",
            "It was published too late.",
            "It leaves out some participants.",
            "It includes too many numbers."
          ],
          "answer": 2,
          "explanation": "Kata unfortunately memperkenalkan kritik, yaitu peserta yang keluar tidak dihitung."
        }
      ]
    }
  ],
  "pm": [
    {
      "title": "Gerak, kerja, dan waktu",
      "lessons": [
        {
          "title": "Kecepatan rata-rata",
          "body": "Kecepatan rata-rata adalah total jarak dibagi total waktu. Merata-ratakan dua kecepatan hanya benar jika lama perjalanannya sama.",
          "example": "Pergi 60 km dengan 30 km/jam memerlukan 2 jam. Pulang 60 km dengan 60 km/jam memerlukan 1 jam. Rata-ratanya 120 ÷ 3 = 40 km/jam, bukan 45."
        },
        {
          "title": "Bekerja bersama",
          "body": "Ubah lama kerja menjadi bagian pekerjaan per satuan waktu. Jumlahkan bagian itu, lalu balik lagi untuk memperoleh waktunya.",
          "example": "Keran A mengisi bak dalam 3 jam dan keran B dalam 6 jam. Per jam terisi 1/3 + 1/6 = 1/2 bak, jadi bak penuh dalam 2 jam."
        },
        {
          "title": "Makin banyak, makin cepat",
          "body": "Jika pekerjanya bertambah dan waktunya berkurang, hasil kali keduanya tetap. Hitung total «orang-hari» dulu, lalu bagi dengan jumlah orang yang baru.",
          "example": "Pekerjaan 6 orang selama 10 hari setara 60 orang-hari. Dengan 5 orang, waktunya 60 ÷ 5 = 12 hari."
        }
      ],
      "questions": [
        {
          "passage": "Sebuah mobil menempuh 120 km dengan 40 km/jam, lalu kembali lewat jalan yang sama dengan 60 km/jam.",
          "prompt": "Kecepatan rata-rata seluruh perjalanan adalah … km/jam.",
          "options": [
            "48",
            "50",
            "52",
            "45"
          ],
          "answer": 0,
          "explanation": "Waktu pergi 3 jam dan pulang 2 jam. Total 240 km dalam 5 jam, yaitu 48 km/jam."
        },
        {
          "passage": "Pak Ali mengecat pagar dalam 4 jam. Pak Budi mengecat pagar yang sama dalam 12 jam.",
          "prompt": "Jika bekerja bersama, pagar selesai dalam ….",
          "options": [
            "2 jam",
            "3 jam",
            "16 jam",
            "8 jam"
          ],
          "answer": 1,
          "explanation": "Per jam selesai 1/4 + 1/12 = 4/12 = 1/3 pagar. Jadi waktunya 3 jam."
        },
        {
          "passage": "Delapan relawan mengemas bantuan dalam 9 hari dengan kecepatan yang sama.",
          "prompt": "Jika ada 12 relawan, waktu yang diperlukan adalah ….",
          "options": [
            "13,5 hari",
            "6 hari",
            "7 hari",
            "5 hari"
          ],
          "answer": 1,
          "explanation": "Pekerjaan itu 8 × 9 = 72 orang-hari. 72 ÷ 12 = 6 hari."
        },
        {
          "passage": "Bus berangkat pukul 22.45 dan tiba pukul 05.20 keesokan harinya.",
          "prompt": "Lama perjalanannya adalah ….",
          "options": [
            "6 jam 35 menit",
            "6 jam 25 menit",
            "17 jam 25 menit",
            "7 jam 35 menit"
          ],
          "answer": 0,
          "explanation": "Sampai tengah malam 1 jam 15 menit. Dari tengah malam sampai 05.20 ada 5 jam 20 menit. Jumlahnya 6 jam 35 menit."
        },
        {
          "passage": "Tangki kosong berkapasitas 600 liter diisi 50 liter per menit. Pada saat yang sama, tangki itu bocor 10 liter per menit.",
          "prompt": "Tangki itu penuh dalam ….",
          "options": [
            "10 menit",
            "60 menit",
            "15 menit",
            "12 menit"
          ],
          "answer": 2,
          "explanation": "Isi bersih bertambah 50 − 10 = 40 liter per menit. 600 ÷ 40 = 15 menit."
        }
      ]
    },
    {
      "title": "Untung, diskon, dan bunga",
      "lessons": [
        {
          "title": "Diskon bertingkat",
          "body": "Diskon kedua dihitung dari harga yang sudah dipotong. Kalikan sisa persennya, jangan menjumlahkan diskonnya.",
          "example": "Diskon 20% lalu 10% menyisakan 0,8 × 0,9 = 0,72 dari harga awal. Jadi total potongannya 28%, bukan 30%."
        },
        {
          "title": "Untung dari modal",
          "body": "Persentase untung biasanya dihitung terhadap modal. Harga jual sama dengan modal dikali (1 + persen untung). Hitung seluruh modal lebih dulu jika ada ongkos tambahan.",
          "example": "Modal Rp40.000 dan untung yang diinginkan 25%. Harga jualnya 40.000 × 1,25 = Rp50.000."
        },
        {
          "title": "Bunga tunggal dan majemuk",
          "body": "Bunga tunggal selalu dihitung dari tabungan awal, sehingga tambahannya tetap. Bunga majemuk dihitung dari saldo terakhir, sehingga tambahannya makin besar.",
          "example": "Rp1.000.000 dengan bunga 10% per tahun selama 2 tahun menjadi Rp1.200.000 jika tunggal. Jika majemuk menjadi 1.000.000 × 1,1 × 1,1 = Rp1.210.000."
        }
      ],
      "questions": [
        {
          "passage": "Sepatu Rp400.000 mendapat diskon 25%, lalu diskon tambahan 10% dari harga setelah diskon pertama.",
          "prompt": "Harga akhirnya adalah ….",
          "options": [
            "Rp260.000",
            "Rp280.000",
            "Rp300.000",
            "Rp270.000"
          ],
          "answer": 3,
          "explanation": "400.000 × 0,75 = 300.000. Lalu 300.000 × 0,9 = Rp270.000."
        },
        {
          "passage": "Pedagang membeli 20 kg jeruk seharga Rp240.000 dan membayar ongkos Rp60.000. Ia ingin untung 20% dari seluruh modal.",
          "prompt": "Harga jual per kilogram adalah ….",
          "options": [
            "Rp18.000",
            "Rp15.000",
            "Rp14.400",
            "Rp21.000"
          ],
          "answer": 0,
          "explanation": "Modalnya Rp300.000. Penjualan yang diinginkan 300.000 × 1,2 = Rp360.000. Dibagi 20 kg menjadi Rp18.000."
        },
        {
          "passage": "Tabungan Rp2.000.000 mendapat bunga majemuk 5% per tahun.",
          "prompt": "Besar tabungan setelah 2 tahun adalah ….",
          "options": [
            "Rp2.200.000",
            "Rp2.205.000",
            "Rp2.100.000",
            "Rp2.210.000"
          ],
          "answer": 1,
          "explanation": "2.000.000 × 1,05 = 2.100.000. Lalu 2.100.000 × 1,05 = Rp2.205.000."
        },
        {
          "passage": "Sebuah tas dijual Rp180.000 dan pedagang rugi 10% dari modal.",
          "prompt": "Berapa modalnya?",
          "options": [
            "Rp198.000",
            "Rp190.000",
            "Rp162.000",
            "Rp200.000"
          ],
          "answer": 3,
          "explanation": "Harga jual adalah 90% dari modal. Modalnya 180.000 ÷ 0,9 = Rp200.000."
        },
        {
          "passage": "Harga tiket naik 20%, lalu bulan berikutnya turun 20%.",
          "prompt": "Dibandingkan dengan harga awal, harga tiket sekarang ….",
          "options": [
            "tetap sama",
            "turun 2%",
            "turun 4%",
            "naik 4%"
          ],
          "answer": 2,
          "explanation": "1,2 × 0,8 = 0,96. Harganya tinggal 96% dari harga awal, jadi turun 4%."
        }
      ]
    },
    {
      "title": "Peta, luas, dan peluang",
      "lessons": [
        {
          "title": "Membaca skala peta",
          "body": "Skala 1 : 50.000 berarti 1 cm di peta mewakili 50.000 cm di lapangan. Kalikan dulu, lalu ubah satuannya: 100.000 cm sama dengan 1 km.",
          "example": "Jalan sepanjang 6 cm pada peta berskala 1 : 50.000 panjangnya 300.000 cm, yaitu 3 km."
        },
        {
          "title": "Skala untuk luas",
          "body": "Jika semua panjang menjadi k kali, luas menjadi k² kali. Karena itu, benda bundar yang diameternya dua kali memiliki luas empat kali.",
          "example": "Pizza berdiameter 30 cm dibandingkan dengan yang 15 cm. Diameternya dua kali, jadi luasnya empat kali. Dua pizza kecil masih kalah luas."
        },
        {
          "title": "Menghitung pasangan dan peluang",
          "body": "Banyak pasangan dari n orang adalah n(n − 1) ÷ 2, karena setiap pasangan terhitung dua kali. Peluang adalah banyak hasil yang diinginkan dibagi banyak semua hasil yang setara.",
          "example": "Lima orang saling bersalaman satu kali. Banyak salaman 5 × 4 ÷ 2 = 10."
        }
      ],
      "questions": [
        {
          "passage": "Jarak dua sekolah pada peta berskala 1 : 25.000 adalah 8 cm.",
          "prompt": "Jarak sebenarnya adalah ….",
          "options": [
            "2 km",
            "200 m",
            "20 km",
            "3,2 km"
          ],
          "answer": 0,
          "explanation": "8 × 25.000 = 200.000 cm = 2 km."
        },
        {
          "passage": "Sebuah taman persegi diperbesar sehingga panjang sisinya menjadi 3 kali semula.",
          "prompt": "Luas taman itu menjadi … kali semula.",
          "options": [
            "6",
            "12",
            "9",
            "3"
          ],
          "answer": 2,
          "explanation": "Panjang menjadi 3 kali, sehingga luas menjadi 3² = 9 kali."
        },
        {
          "passage": "Delapan tim bertanding dan setiap dua tim bertemu tepat satu kali.",
          "prompt": "Banyak pertandingan seluruhnya adalah ….",
          "options": [
            "56",
            "28",
            "64",
            "16"
          ],
          "answer": 1,
          "explanation": "8 × 7 ÷ 2 = 28. Hasil 56 menghitung setiap pertandingan dua kali."
        },
        {
          "passage": "Sebuah kotak berisi 3 bola merah dan 5 bola putih. Dua bola diambil sekaligus.",
          "prompt": "Peluang keduanya berwarna merah adalah ….",
          "options": [
            "1/4",
            "9/64",
            "3/8",
            "3/28"
          ],
          "answer": 3,
          "explanation": "Pasangan merah ada 3 × 2 ÷ 2 = 3. Semua pasangan ada 8 × 7 ÷ 2 = 28."
        },
        {
          "passage": "Lantai 5 m × 4 m akan ditutup ubin 50 cm × 50 cm. Satu dus berisi 12 ubin.",
          "prompt": "Berapa dus yang harus dibeli?",
          "options": [
            "8",
            "80",
            "7",
            "6"
          ],
          "answer": 2,
          "explanation": "Satu ubin luasnya 0,25 m², jadi diperlukan 20 ÷ 0,25 = 80 ubin. 80 ÷ 12 lebih dari 6, sehingga dibeli 7 dus."
        }
      ]
    }
  ]
})) window.UTBK_PATHS[id].push(...paths);
