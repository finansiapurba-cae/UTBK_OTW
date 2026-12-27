"use strict";

// Urutan perhentian setiap jalur di peta belajar. Trofi selalu ditambahkan di akhir.
// materi:n dan kuis memakai isi content.js, paths.js, dan paths2.js. video memakai nama berkas di video.js.
// soal, kilat, dan kartu memakai id soal dari folder bank. Jangan mengubah key yang sudah dipakai, karena progres mengacu padanya.
window.UTBK_ROUTES = {
  "pu": [
    "materi:0",
    "video:1-detektif-kartu-biru",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Logika campuran","ids":["q-pu-0001","q-pu-0011","q-pu-0021","q-pu-0029","q-pu-0032"]},
    "materi:2",
    "kuis"
  ],
  "pu-2": [
    "materi:0",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Syarat dan akibat","ids":["q-pu-0015","q-pu-0016","q-pu-0018","q-pu-0028","q-pu-d0002"]},
    "video:53-satu-contoh-penyangkal",
    "materi:2",
    "kuis"
  ],
  "pu-3": [
    "materi:0",
    "video:52-dugaan-di-balik-rencana",
    "materi:1",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Menguatkan atau melemahkan","ids":["q-pu-0003","q-pu-0025","q-pu-0027","eduka-p030-q1","eduka-p320-q1"]},
    "kuis"
  ],
  "pu-4": [
    "video:25-kucing-suka-ikan",
    "materi:0",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Simpulan dan ingkaran","ids":["q-pu-0012","q-pu-0013","q-pu-0014","q-pu-0020"]},
    "materi:2",
    {"key":"kartu-1","type":"kartu","title":"Silogisme ujian asli","ids":["sbmptn-2017-241-04","sbmptn-2017-241-05","sbmptn-2016-319-05","sbmptn-2015-610-04","sbmptn-2013-118-16"]},
    "kuis"
  ],
  "pu-5": [
    "materi:0",
    "video:26-katak-pola-bilangan",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Pola dan persen","ids":["q-pu-0002","q-pu-0022","q-pu-0023","q-pu-0033","q-pu-0034"]},
    "materi:2",
    "video:28-timbangan-buah",
    {"key":"kilat-1","type":"kilat","title":"Sprint angka","ids":["q-pu-d0992","q-pu-d0009","q-pu-d0014","q-pu-d0013","q-pu-d0395"]},
    "kuis"
  ],
  "pu-6": [
    "video:27-juara-lomba-lari",
    "materi:0",
    {"key":"kartu-1","type":"kartu","title":"Urutan dari ujian asli","ids":["sbmptn-2016-319-11","sbmptn-2014-652-86","sbmptn-2015-610-12","sbmptn-2016-319-13"]},
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Urutan dan jadwal","ids":["q-pu-0005","q-pu-0006","eduka-p231-q4"]},
    "materi:2",
    "kuis"
  ],
  "ppu": [
    "materi:0",
    "video:30-benang-kata-rujukan",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Makna dan rujukan","ids":["q-ppu-0001","q-ppu-0005","q-ppu-0010","q-ppu-0013","q-ppu-0020"]},
    "materi:2",
    "kuis"
  ],
  "ppu-2": [
    "materi:0",
    "video:39-kata-umum-khusus",
    "materi:1",
    "video:38-awalan-ter",
    {"key":"soal-1","type":"soal","title":"Imbuhan dan frasa","ids":["q-ppu-0003","q-ppu-0004","q-ppu-0007","q-ppu-0021","eduka-p248-q9"]},
    "materi:2",
    "kuis"
  ],
  "ppu-3": [
    "materi:0",
    "video:36-permintaan-tersirat",
    "materi:1",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Sikap dan hubungan gagasan","ids":["q-ppu-0002","q-ppu-0022","q-ppu-0023","q-ppu-0029","q-ppu-0030"]},
    "kuis"
  ],
  "ppu-4": [
    "video:29-memetik-apa",
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Kata dan ungkapan","ids":["q-ppu-0012","q-ppu-0017","eduka-p016-q2","eduka-p064-q2","eduka-p093-q4"]},
    "materi:1",
    {"key":"kartu-1","type":"kartu","title":"Analogi ujian asli","ids":["sbmptn-2015-610-06","sbmptn-2015-610-07","sbmptn-2015-610-08","sbmptn-2015-610-09","sbmptn-2015-610-10"]},
    "materi:2",
    "kuis"
  ],
  "ppu-5": [
    "materi:0",
    {"key":"kartu-1","type":"kartu","title":"Sinonim dan antonim ujian asli","ids":["sbmptn-2014-613-47","sbmptn-2014-613-48","sbmptn-2014-613-50","sbmptn-2014-613-52","sbmptn-2014-613-54"]},
    "materi:1",
    "video:35-pasangan-kata",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Padanan dan lawan kata","ids":["q-ppu-0011","q-ppu-0016","q-ppu-0024","q-ppu-0026"]},
    "kuis"
  ],
  "ppu-6": [
    "materi:0",
    "video:37-tingkat-kepastian",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Gagasan dan simpulan","ids":["eduka-p068-q11","eduka-p124-q10","eduka-p154-q8","eduka-p244-q1","eduka-p329-q2"]},
    "materi:2",
    {"key":"kartu-1","type":"kartu","title":"Makna kata ujian asli","ids":["sbmptn-2014-652-21","sbmptn-2014-652-27","sbmptn-2014-613-23","sbmptn-2014-613-28","sbmptn-2016-319-71"]},
    "kuis"
  ],
  "pbm": [
    "materi:0",
    "video:31-balon-keberatan-kata",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Kalimat efektif","ids":["q-pbm-0001","q-pbm-0003","q-pbm-0011","q-pbm-0014","eduka-p177-q14"]},
    "materi:2",
    "kuis"
  ],
  "pbm-2": [
    "materi:0",
    "materi:1",
    "video:44-letak-kata-hanya",
    {"key":"soal-1","type":"soal","title":"Menyunting kalimat","ids":["q-pbm-0013","q-pbm-0025","q-pbm-0028","eduka-p349-q14"]},
    "materi:2",
    "kuis"
  ],
  "pbm-3": [
    "materi:0",
    "video:43-bentuk-sejajar",
    "materi:1",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Struktur dan penghubung","ids":["q-pbm-0018","q-pbm-0026","q-pbm-0029","q-pbm-0030","eduka-p115-q6"]},
    "kuis"
  ],
  "pbm-4": [
    "video:4-kereta-kata-di",
    "materi:0",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Klinik ejaan","ids":["q-pbm-0016","q-pbm-0017","q-pbm-0019","eduka-p271-q7","eduka-p347-q7"]},
    "video:40-tanda-baca-petikan",
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Sprint ejaan","ids":["q-pbm-0002","q-pbm-0021","q-pbm-0022","eduka-p010-q2","eduka-p147-q4"]},
    "kuis"
  ],
  "pbm-5": [
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Baku atau tidak?","ids":["q-pbm-0012","q-pbm-0023","eduka-p177-q13","eduka-p238-q4","eduka-p147-q6"]},
    "materi:1",
    "video:41-kata-penghubung",
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Sprint bentuk kata","ids":["eduka-p271-q5","eduka-p208-q5","eduka-p090-q13"]},
    "kuis"
  ],
  "pbm-6": [
    "materi:0",
    "video:32-penyusup-paragraf",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Judul dan kepaduan","ids":["q-pbm-0005","q-pbm-0006","q-pbm-0010"]},
    "video:42-urutan-petunjuk",
    "materi:2",
    "kuis"
  ],
  "pk": [
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Bilangan dan peluang","ids":["q-pk-0002","q-pk-0005","eduka-p022-q1","eduka-p082-q6","eduka-p287-q5"]},
    "materi:1",
    "video:45-median-waktu-antre",
    "materi:2",
    "kuis"
  ],
  "pk-2": [
    "materi:0",
    "video:5-teratai-ajaib",
    "materi:1",
    "video:10-pabrik-fungsi",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Barisan dan fungsi","ids":["q-pk-0014","q-pk-0020","q-pk-d0004","q-pk-d0017","eduka-p047-q3"]},
    "kuis"
  ],
  "pk-3": [
    "materi:0",
    "video:8-dua-dadu",
    "materi:1",
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Sprint pencacahan","ids":["q-pk-0027","q-pk-d0011","q-pk-d0014","eduka-p131-q12","eduka-p293-q18"]},
    "kuis"
  ],
  "pk-4": [
    "video:7-selisih-kuadrat-5-detik",
    "materi:0",
    "video:6-bianglala-angka-terakhir",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Hitung tanpa kalkulator","ids":["q-pk-0003","q-pk-0004","q-pk-0021","q-pk-d0003","eduka-p159-q1"]},
    "materi:2",
    {"key":"kartu-1","type":"kartu","title":"Hitungan ujian asli","ids":["sbmptn-2013-118-41","sbmptn-2013-118-43","sbmptn-2013-118-45","sbmptn-2013-118-46","sbmptn-2017-241-21"]},
    "kuis"
  ],
  "pk-5": [
    "materi:0",
    "video:9-semut-dan-kotak",
    "materi:1",
    "video:48-geser-titik-denah",
    {"key":"soal-1","type":"soal","title":"Segitiga, sudut, dan jarak","ids":["q-pk-0016","q-pk-0018","q-pk-d0008","q-pk-d0015","q-pk-d0144"]},
    "materi:2",
    {"key":"kartu-1","type":"kartu","title":"Geometri ujian asli","ids":["sbmptn-2016-319-48","sbmptn-2017-241-57","sbmptn-2013-118-52"]},
    "kuis"
  ],
  "pk-6": [
    "materi:0",
    {"key":"kilat-1","type":"kilat","title":"Sprint aljabar","ids":["q-pk-0001","q-pk-0012","q-pk-d0001","q-pk-d0132","q-pk-d0257"]},
    "materi:1",
    "video:47-batas-jumlah-cetak",
    "materi:2",
    "video:46-anggota-dua-klub",
    {"key":"soal-1","type":"soal","title":"Dua kelompok","ids":["q-pk-0019","q-pk-d0005","q-pk-d0177","q-pk-d0302"]},
    "kuis"
  ],
  "lip": [
    "materi:0",
    "video:24-iklan-vs-penelitian",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Air dan mikroplastik","ids":["otw-lip-055","otw-lip-056","otw-lip-057","otw-lip-058","otw-lip-059"]},
    "materi:2",
    "kuis"
  ],
  "lip-2": [
    "materi:0",
    "video:17-detektif-tanaman",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Enzim dan fotosintesis","ids":["otw-lip-031","otw-lip-032","otw-lip-037","otw-lip-038","otw-lip-039"]},
    "video:18-gelembung-oksigen",
    "materi:2",
    "kuis"
  ],
  "lip-3": [
    "materi:0",
    "video:61-siapa-yang-disurvei",
    "materi:1",
    "video:19-misteri-es-krim",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Data iklim","ids":["otw-lip-052","otw-lip-053","otw-lip-054","otw-lip-060"]},
    "kuis"
  ],
  "lip-4": [
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Kalor dan apung","ids":["otw-lip-001","otw-lip-002","otw-lip-013","otw-lip-014","otw-lip-015"]},
    "materi:1",
    "video:20-es-mencair",
    {"key":"kartu-1","type":"kartu","title":"Kartu sains PISA","ids":["pisa-s420-q3","pisa-s127-q1","pisa-s129-q1","pisa-s441-q1","pisa-s505-q4"]},
    "materi:2",
    "video:21-langit-biru",
    {"key":"kilat-1","type":"kilat","title":"Sprint fisika","ids":["otw-lip-004","otw-lip-005","otw-lip-007","otw-lip-008","otw-lip-010"]},
    "kuis"
  ],
  "lip-5": [
    "video:22-tangga-ph",
    "materi:0",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Reaksi dan larutan","ids":["otw-lip-016","otw-lip-017","otw-lip-019","otw-lip-020","otw-lip-022"]},
    {"key":"kartu-1","type":"kartu","title":"Kartu kimia PISA","ids":["pisa-s470-q2","pisa-s470-q3","pisa-s505-q1","pisa-s409-q2"]},
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Sprint kimia","ids":["otw-lip-021","otw-lip-023","otw-lip-025","otw-lip-026","otw-lip-028"]},
    "kuis"
  ],
  "lip-6": [
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Ekosistem dan gen","ids":["otw-lip-034","otw-lip-035","otw-lip-040","otw-lip-041","otw-lip-043"]},
    "video:23-kekebalan-kelompok",
    "materi:1",
    {"key":"kartu-1","type":"kartu","title":"Kartu biologi PISA","ids":["pisa-s128-q1","pisa-s195-q6","pisa-s439-q1","pisa-s423-q1","pisa-s472-q3"]},
    "materi:2",
    "kuis"
  ],
  "lbi": [
    "materi:0",
    "video:33-payung-main-idea",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Main ideas","ids":["q-lbe-0001","q-lbe-0004","q-lbe-0005","q-lbe-0011","eduka-p069-q13"]},
    "materi:2",
    "kuis"
  ],
  "lbi-2": [
    "materi:0",
    "video:55-kecuali-hari-apa",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Finding details","ids":["q-lbe-0013","q-lbe-0026","q-lbe-0027","eduka-p042-q7","eduka-p127-q19"]},
    "video:60-urutan-before-after",
    "materi:2",
    "kuis"
  ],
  "lbi-3": [
    "materi:0",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Two texts, two views","ids":["q-lbe-0006","q-lbe-0010","q-lbe-0016","q-lbe-0021","q-lbe-0022"]},
    "video:57-pilih-bukti-dari-bacaan",
    "materi:2",
    "kuis"
  ],
  "lbi-4": [
    "materi:0",
    "video:34-kata-asing-santai",
    "materi:1",
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Vocabulary sprint","ids":["q-lbe-0003","q-lbe-0012","q-lbe-0019","q-lbe-0023","eduka-p020-q14"]},
    "kuis"
  ],
  "lbi-5": [
    "video:59-meskipun-hujan",
    "materi:0",
    "materi:1",
    "video:58-temukan-pemilik-their",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Follow the reference","ids":["q-lbe-0008","q-lbe-0017","q-lbe-0025","q-lbe-0030","eduka-p126-q15"]},
    "kuis"
  ],
  "lbi-6": [
    "materi:0",
    "video:56-seberapa-yakin-penulis",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Reading the tone","ids":["q-lbe-0002","q-lbe-0014","q-lbe-0020","eduka-p158-q18","eduka-p187-q18"]},
    "materi:2",
    {"key":"kilat-1","type":"kilat","title":"Inference sprint","ids":["eduka-p337-q17","eduka-p187-q17"]},
    "kuis"
  ],
  "pm": [
    "materi:0",
    "video:12-ojek-hijau-kuning",
    "materi:1",
    {"key":"soal-1","type":"soal","title":"Tarif dan biaya","ids":["q-pm-0001","q-pm-0002","q-pm-0005","q-pm-0011","q-pm-d0001"]},
    "video:3-misteri-jungkat-jungkit",
    "materi:2",
    "kuis"
  ],
  "pm-2": [
    "materi:0",
    "video:54-bandingkan-peluang-lolos",
    "materi:1",
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Membaca pertumbuhan dan survei","ids":["q-pm-0004","q-pm-0007","q-pm-0027","q-pm-0028"]},
    "kuis"
  ],
  "pm-3": [
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Rencana dengan batas","ids":["q-pm-0015","q-pm-0017","q-pm-0018","q-pm-0020","q-pm-0021"]},
    "materi:1",
    "video:50-kotak-ubin-utuh",
    "materi:2",
    "kuis"
  ],
  "pm-4": [
    "video:13-jebakan-rata-rata-kecepatan",
    "materi:0",
    {"key":"soal-1","type":"soal","title":"Bus yang berpapasan","ids":["q-pm-0024","q-pm-0025","q-pm-0026","q-pm-d0003","q-pm-d0004"]},
    "video:14-dua-keran",
    "materi:1",
    "video:16-tukang-bangunan",
    "materi:2",
    "video:51-durasi-bus-tengah-malam",
    "kuis"
  ],
  "pm-5": [
    "video:2-si-harga-diskon",
    "materi:0",
    {"key":"kilat-1","type":"kilat","title":"Sprint diskon dan pajak","ids":["q-pm-d0008","q-pm-d0250","q-pm-d0368","q-pm-d1062"]},
    "materi:1",
    {"key":"kartu-1","type":"kartu","title":"Harga di ujian asli","ids":["sbmptn-2013-118-50","sbmptn-2014-613-68","sbmptn-2014-652-69","sbmptn-2013-118-53"]},
    "materi:2",
    {"key":"soal-1","type":"soal","title":"Bunga majemuk dan bobot nilai","ids":["q-pm-0003","q-pm-d0015","q-pm-d0192"]},
    "kuis"
  ],
  "pm-6": [
    "materi:0",
    "video:49-skala-jalan-taman",
    "materi:1",
    "video:11-satu-pizza-atau-dua",
    {"key":"soal-1","type":"soal","title":"Ukuran dan peluang","ids":["q-pm-d0005","q-pm-d0007","q-pm-d0010","q-pm-d0077"]},
    "video:15-jabat-tangan",
    "materi:2",
    "kuis"
  ]
};
