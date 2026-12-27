"use strict";

// Untuk video split, gambar dan narasi berada di -narasi.mp4; musik/efek ada di -efek.m4a.
const studyVideos = [
  {file:"35-pasangan-kata", subject:"ppu", time:"0:47", title:"Kompas dan Arah, Jam dan Apa?",
   text:"Cari hubungan antara dua kata, lalu pakai hubungan yang sama untuk memilih pasangan berikutnya."},
  {file:"36-permintaan-tersirat", subject:"ppu", time:"0:44", title:"Saat Teman Bilang, “Aku Belum Kebagian”",
   text:"Baca situasinya untuk mengetahui bantuan apa yang diharapkan pembicara."},
  {file:"37-tingkat-kepastian", subject:"ppu", time:"0:49", title:"“Mungkin” dan “Pasti”, Apa Bedanya?",
   text:"Pilih kesimpulan yang tingkat kepastiannya sama dengan kalimat penulis."},
  {file:"38-awalan-ter", subject:"ppu", time:"0:44", title:"Apa Bedanya “Tertukar” dan “Tertinggi”?",
   text:"Lihat kata dasar dan isi kalimat untuk memahami arti awalan ter-."},
  {file:"39-kata-umum-khusus", subject:"ppu", time:"0:47", title:"Mana yang Lebih Umum, Kendaraan atau Bus?",
   text:"Kenali kata yang menyebut kelompok dan kata yang menyebut salah satu jenisnya."},
  {file:"40-tanda-baca-petikan", subject:"pbm", time:"0:46", title:"Koma di Mana Saat Menulis Ucapan Orang?",
   text:"Bedakan tanda baca di akhir ucapan biasa dan di akhir pertanyaan saat penuturnya disebut sesudah kutipan."},
  {file:"41-kata-penghubung", subject:"pbm", time:"0:46", title:"Pakai “Karena” atau “Meskipun”?",
   text:"Pilih kata penghubung dengan melihat hubungan antara dua kejadian."},
  {file:"42-urutan-petunjuk", subject:"pbm", time:"0:47", title:"Tiga Petunjuk Acak, Mana yang Duluan?",
   text:"Susun langkah dengan mencari apa yang harus tersedia sebelum langkah berikutnya."},
  {file:"43-bentuk-sejajar", subject:"pbm", time:"0:48", title:"Tiga Tugas, Kenapa Kalimatnya Terasa Janggal?",
   text:"Tulis daftar kegiatan dengan bentuk kata yang sejajar agar tugas setiap orang jelas."},
  {file:"44-letak-kata-hanya", subject:"pbm", time:"0:51", title:"Coba Geser Kata “Hanya”. Apa yang Berubah?",
   text:"Letakkan kata hanya di dekat bagian yang ingin kamu batasi."},
  {file:"45-median-waktu-antre", subject:"pk", time:"0:50", title:"Median: Waktu Tunggu Mana yang Ada di Tengah?",
   text:"Urutkan waktu tunggu lima pembeli, lalu cari median saat ada dua angka di tengah."},
  {file:"46-anggota-dua-klub", subject:"pk", time:"0:49", title:"Berapa Siswa yang Ikut Dua Klub?",
   text:"Hitung siswa yang namanya muncul di daftar klub musik dan di daftar klub film."},
  {file:"47-batas-jumlah-cetak", subject:"pk", time:"0:46", title:"Dengan Uang Saku Ini, Bisa Cetak Berapa?",
   text:"Ubah batas uang menjadi batas jumlah lembar, lalu cek apakah satu lembar lagi masih terjangkau."},
  {file:"48-geser-titik-denah", subject:"pk", time:"0:53", title:"Geser Titik di Denah Kotak",
   text:"Ikuti perubahan posisi saat sebuah titik bergerak ke kiri, ke kanan, ke atas, atau ke bawah."},
  {file:"49-skala-jalan-taman", subject:"pm", time:"0:48", title:"Jalan di Peta Panjangnya Cuma 6 cm",
   text:"Ubah panjang garis pada peta menjadi jarak jalan yang sebenarnya, lalu coba arah sebaliknya."},
  {file:"50-kotak-ubin-utuh", subject:"pm", time:"0:49", title:"Berapa Dus Ubin yang Harus Dibeli?",
   text:"Bandingkan jumlah ubin yang dibutuhkan dengan isi setiap dus, lalu hitung sisanya."},
  {file:"51-durasi-bus-tengah-malam", subject:"pm", time:"0:48", title:"Berapa Lama Bus Berjalan Lewat Tengah Malam?",
   text:"Bagi waktu perjalanan menjadi dua bagian saat tanggal berganti di tengah jalan."},
  {file:"52-dugaan-di-balik-rencana", subject:"pu", time:"0:50", title:"Apa yang Dianggap Benar oleh Rani?",
   text:"Temukan asumsi dalam rencana sederhana dengan menanyakan apa yang masih perlu dicek."},
  {file:"53-satu-contoh-penyangkal", subject:"pu", time:"0:50", title:"Cukup Satu Contoh untuk Menguji Kata “Semua”",
   text:"Uji pernyataan tentang semua bilangan dengan mencari satu contoh yang memenuhi syarat tetapi menggagalkan kesimpulannya."},
  {file:"54-bandingkan-peluang-lolos", subject:"pu", time:"0:51", title:"Kelas Mana yang Lebih Sering Lolos?",
   text:"Bandingkan hasil dua kelompok lewat bagian yang lolos dari seluruh peserta masing-masing."},
  {file:"55-kecuali-hari-apa", subject:"lbi", time:"0:39", title:"Kata “except” mengubah aturan",
   text:"Baca pengumuman toko dan jadwal bus untuk menemukan pengecualiannya."},
  {file:"56-seberapa-yakin-penulis", subject:"lbi", time:"0:39", title:"Seberapa yakin penulisnya?",
   text:"Bedakan dugaan dan kepastian lewat kata may, might, dan sure."},
  {file:"57-pilih-bukti-dari-bacaan", subject:"lbi", time:"0:44", title:"Kalimat mana yang jadi bukti?",
   text:"Temukan kalimat bahasa Inggris yang langsung menjawab pertanyaan tentang kebiasaan seseorang."},
  {file:"58-temukan-pemilik-their", subject:"lbi", time:"0:46", title:"Siapa yang dimaksud dengan “their”?",
   text:"Ikuti petunjuk dalam dua kalimat untuk mencari pemilik benda."},
  {file:"59-meskipun-hujan", subject:"lbi", time:"0:40", title:"“Although” dan dua hal yang berbeda",
   text:"Pahami apa yang benar-benar terjadi meskipun ada hambatan."},
  {file:"60-urutan-before-after", subject:"lbi", time:"0:43", title:"Mana yang lebih dulu terjadi?",
   text:"Susun dua kegiatan dalam bacaan bahasa Inggris lewat kata before dan after."},
  {file:"61-siapa-yang-disurvei", subject:"lip", time:"0:47", title:"Siapa yang sebenarnya ikut survei?",
   text:"Tentukan pendapat siapa yang bisa kita ketahui dari hasil survei kecil."},
  {file:"62-berapa-dari-berapa", subject:"lip", time:"0:46", title:"Mana yang lebih sering tepat waktu?",
   text:"Bandingkan pengembalian buku dengan melihat jumlah yang tepat waktu dan jumlah seluruh buku."},
  {file:"63-yang-dihitung-berubah", subject:"lip", time:"0:45", title:"Angkanya naik. Apa yang dihitung?",
   text:"Periksa arti angka sebelum membandingkan dua laporan."},
  {file:"64-catatan-atau-dugaan", subject:"lip", time:"0:45", title:"Mana yang terlihat, mana yang diduga?",
   text:"Pisahkan apa yang benar-benar tercatat dari penjelasan yang masih perlu diperiksa."},
  {split:true, file:"1-detektif-kartu-biru", subject:"pu", time:"1:25", title:"Detektif Bibi: Siapa Finalis Sebenarnya?",
   text:"Semua finalis punya kartu biru, tapi apakah yang punya kartu biru pasti finalis? Pelajari logika “jika A, maka B” lewat kasus Detektif Bibi."},
  {split:true, file:"2-si-harga-diskon", subject:"pk", time:"1:32", title:"Si Harga: Naik 20%, Diskon 20%, Kok Beda?",
   text:"Harga naik 20% lalu didiskon 20% tidak kembali ke harga awal. Lihat alasannya, lalu cari harga awal dengan mesin pengali."},
  {split:true, file:"3-misteri-jungkat-jungkit", subject:"pm", time:"1:23", title:"Misteri Jungkat-Jungkit: Rata-Rata Gabungan",
   text:"Cari jumlah siswa dari rata-rata gabungan dengan membayangkan jungkat-jungkit, lalu cek lagi dengan cara biasa."},
  {split:true, file:"4-kereta-kata-di", subject:"pbm", time:"1:21", title:"Kereta Kata: “di” Disambung atau Dipisah?",
   text:"Dua tes gampang supaya kamu tidak ketukar lagi antara “di” yang disambung dan yang dipisah."},
  {split:true, file:"5-teratai-ajaib", subject:"pk", time:"1:11", title:"Teratai Ajaib: Kapan Kolamnya Setengah Penuh?",
   text:"Kenalan dengan barisan geometri lewat kolam teratai yang tumbuh dua kali lipat tiap hari. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"6-bianglala-angka-terakhir", subject:"pk", time:"1:02", title:"Angka Terakhir 7 Pangkat 2.027? Naik Bianglala Aja!",
   text:"Cari angka satuan bilangan berpangkat besar dengan pola yang berputar tiap empat. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"7-selisih-kuadrat-5-detik", subject:"pk", time:"1:04", title:"2.027² − 2.026² dalam 5 Detik!",
   text:"Lihat kenapa a² − b² = (a + b)(a − b) lewat potongan kertas, lalu pakai untuk hitung cepat. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"8-dua-dadu", subject:"pk", time:"0:53", title:"Dua Dadu: Jumlah Berapa yang Paling Sering Muncul?",
   text:"Belajar peluang dengan membuka semua 36 kemungkinan dua dadu. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"9-semut-dan-kotak", subject:"pk", time:"1:05", title:"Semut Cari Jalan Pintas di Kotak",
   text:"Buka kotaknya jadi datar, tarik garis lurus, lalu pakai Pythagoras. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"10-pabrik-fungsi", subject:"pk", time:"1:05", title:"Pabrik Fungsi: f bundaran g, Mana yang Duluan?",
   text:"Fungsi komposisi jadi gampang kalau dibayangkan sebagai mesin pabrik. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"11-satu-pizza-atau-dua", subject:"pm", time:"0:59", title:"1 Pizza Besar atau 2 Pizza Kecil?",
   text:"Kenapa luas tidak bertambah seperti diameter, dan kenapa itu sering jadi jebakan soal. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"12-ojek-hijau-kuning", subject:"pm", time:"1:05", title:"Ojek Hijau atau Kuning, Mana Lebih Hemat?",
   text:"Ubah soal cerita tarif jadi model matematika dan grafik, lalu cari titik ketemunya. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"13-jebakan-rata-rata-kecepatan", subject:"pm", time:"1:02", title:"60 dan 40, Rata-Ratanya Bukan 50!",
   text:"Bongkar jebakan kecepatan rata-rata dengan total jarak dan total waktu. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"14-dua-keran", subject:"pm", time:"1:09", title:"Dua Keran Dibuka Bareng, Penuhnya Berapa Jam?",
   text:"Cara gampang menjawab soal kerja bersama: hitung hasil per jam. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"15-jabat-tangan", subject:"pm", time:"0:51", title:"10 Orang Bersalaman, Ada Berapa Jabat Tangan?",
   text:"Kombinasi lewat cerita pesta, plus soal jumlah pertandingan futsal. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"16-tukang-bangunan", subject:"pm", time:"1:06", title:"6 Tukang 10 Hari, Kalau 4 Tukang?",
   text:"Perbandingan berbalik nilai, lengkap dengan jebakan kata tambah. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"17-detektif-tanaman", subject:"lip", time:"1:05", title:"Kenapa Tanaman Ini Kerdil? Variabel Bebas vs Terikat",
   text:"Selidiki dua pot tanaman kayak ilmuwan dan kenali jenis variabel percobaan. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"18-gelembung-oksigen", subject:"lip", time:"1:03", title:"Gelembung Oksigen: Cara Baca Grafik Sains",
   text:"Baca grafik fotosintesis dan temukan faktor pembatasnya. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"19-misteri-es-krim", subject:"lip", time:"1:00", title:"Es Krim Bikin Kulit Terbakar? Korelasi vs Sebab-Akibat",
   text:"Bedakan korelasi dan sebab-akibat dengan mencari faktor ketiga. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"20-es-mencair", subject:"lip", time:"0:48", title:"Es Mencair, Gelasnya Tumpah Nggak?",
   text:"Es mengapung vs es di daratan: mana yang menaikkan permukaan laut? Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"21-langit-biru", subject:"lip", time:"1:04", title:"Cahaya Matahari Putih, Kok Langitnya Biru?",
   text:"Ikuti rantai sebab-akibat hamburan cahaya, dari langit siang sampai sore. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"22-tangga-ph", subject:"lip", time:"1:00", title:"pH Turun 1 = 10 Kali Lebih Asam!",
   text:"Pahami skala pH lewat tangga ajaib, lalu hitung dampak hujan asam. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"23-kekebalan-kelompok", subject:"lip", time:"0:56", title:"Berapa Orang yang Harus Kebal?",
   text:"Hitung kekebalan kelompok dengan model sederhana yang gampang dibayangkan. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"24-iklan-vs-penelitian", subject:"lip", time:"1:08", title:"Iklan vs Penelitian: Percaya yang Mana?",
   text:"Bandingkan dua sumber dan nilai mana bukti yang lebih kuat. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"25-kucing-suka-ikan", subject:"pu", time:"0:57", title:"Semua + Sebagian = ? Logika Kucing dan Ikan",
   text:"Tarik simpulan dari kata semua dan sebagian pakai lingkaran. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"26-katak-pola-bilangan", subject:"pu", time:"0:54", title:"2, 6, 12, 20, 30, ... Lanjutannya?",
   text:"Ikut lompatan katak untuk menemukan pola bilangan. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"27-juara-lomba-lari", subject:"pu", time:"0:51", title:"Papan Skor Rusak! Siapa Juara Satunya?",
   text:"Pecahkan soal urutan langkah demi langkah dari petunjuk yang paling pasti. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"28-timbangan-buah", subject:"pu", time:"0:50", title:"1 Melon = Berapa Jeruk? Teka-Teki Timbangan",
   text:"Penalaran kuantitatif lewat timbangan buah. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"29-memetik-apa", subject:"ppu", time:"0:56", title:"Memetik Bunga, Gitar, Pelajaran: Kok Beda Arti?",
   text:"Tebak arti kata dari konteks kalimatnya. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"30-benang-kata-rujukan", subject:"ppu", time:"0:53", title:"Tempat Tersebut Itu Apa? Trik Kata Rujukan",
   text:"Tarik benang kata rujukan sampai ketemu yang ditunjuk. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"31-balon-keberatan-kata", subject:"pbm", time:"0:47", title:"Balon Keberatan Kata: Trik Kalimat Efektif",
   text:"Buang kata yang dobel supaya kalimatnya ringan dan jelas. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"32-penyusup-paragraf", subject:"pbm", time:"0:46", title:"Ada Penyusup di Paragraf Ini!",
   text:"Cari kalimat sumbang dan pahami paragraf yang padu. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"33-payung-main-idea", subject:"lbi", time:"0:49", title:"Cari Main Idea Pakai Payung",
   text:"Baca teks bahasa Inggris pendek dan pilih main idea yang memayungi semua kalimat. Ada satu soal latihan yang dibahas bareng Bibi."},
  {split:true, file:"34-kata-asing-santai", subject:"lbi", time:"0:50", title:"“Bear” Bukan Beruang? Tebak Arti dari Konteks",
   text:"Tebak arti kata bahasa Inggris dari petunjuk di sekitarnya. Ada satu soal latihan yang dibahas bareng Bibi."}
];
// Naikkan versi ini saat isi berkas video diganti dengan nama yang sama. Tanpa itu,
// browser bisa memutar narasi baru bersama musik lama yang masih tersimpan.
const videoVersion = "?v=suara4";
const videoSpeeds = [0.75,1,1.25,1.5];
const videoIcons = {
  play:'<path d="M7 4.6v14.8a1 1 0 0 0 1.5.9l12-7.4a1 1 0 0 0 0-1.8l-12-7.4A1 1 0 0 0 7 4.6Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8.5 5v14M15.5 5v14" stroke-width="3.4"/>',
  sound:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6m2.7-8.8a8.2 8.2 0 0 1 0 11.6"/>',
  muted:'<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zm12 .3 4.5 4.5m0-4.5L16 14.3"/>',
  tune:'<path d="M4 7h9m5 0h2M4 17h2m5 0h9"/><circle cx="15.5" cy="7" r="2.4"/><circle cx="8.5" cy="17" r="2.4"/>',
  full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'
};
let videoAudio;
const mediaGains = new WeakMap();
const effectsTracks = new WeakMap();
let currentVideo;

function videoIcon(name) {return '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+videoIcons[name]+'</svg>';}
function videoTime(seconds) {
  const total=Math.floor(seconds||0);
  return Math.floor(total/60)+":"+String(total%60).padStart(2,"0");
}
function videoSound() {return {voice:1,effects:1,speed:1,muted:false,...db.videoSound};}
function videoSlider(key,label) {
  return '<label class="player-level"><span>'+label+'</span><input type="range" min="0" max="100" step="5" data-video-level="'+key+'" aria-label="'+label+'"><output></output></label>';
}
function videoCard(v,i,actions) {
  const s=byId(v.subject);
  return '<article class="video-card" data-video-subject="'+s.id+'"><div class="player" data-video="'+i+'">'+
    '<div class="player-stage"><button type="button" class="player-start" data-video-start aria-label="Putar video: '+esc(v.title)+'"><img src="./videos/'+v.file+'.jpg'+videoVersion+'" alt="" width="960" height="540" loading="lazy"><span>'+videoIcon("play")+'</span></button></div>'+
    '<div class="player-bar" hidden><button type="button" data-video-toggle aria-label="Jeda">'+videoIcon("pause")+'</button><input type="range" class="player-seek" min="0" max="1000" value="0" data-video-seek aria-label="Posisi video"><span class="player-time">0:00</span>'+
    '<button type="button" data-video-mute aria-label="Matikan suara">'+videoIcon("sound")+'</button><button type="button" data-video-full aria-label="Layar penuh">'+videoIcon("full")+'</button></div>'+
    '<button type="button" class="player-tune" data-video-tune aria-expanded="false">'+videoIcon("tune")+'Atur suara</button>'+
    '<div class="player-panel" hidden>'+videoSlider("voice",v.split?"Suara penjelasan":"Volume")+(v.split?videoSlider("effects","Musik dan efek suara"):"")+
    '<div class="player-speed" role="group" aria-label="Kecepatan"><span>Kecepatan</span>'+videoSpeeds.map(n=>'<button type="button" data-video-speed="'+n+'">'+String(n).replace(".",",")+'×</button>').join("")+'</div></div></div>'+
    '<div class="video-copy"><p class="kicker">'+esc(s.label+" · "+s.name)+' · '+v.time+'</p><h2>'+esc(v.title)+'</h2><p>'+esc(v.text)+'</p><div class="actions">'+(actions||btn("Peta "+s.label,"beranda/"+s.id,false,"book")+btn("Bank soal","bank/"+s.id,false,"stack"))+'</div></div></article>';
}
function videoPage() {
  const groups=subjects.filter(s=>studyVideos.some(v=>v.subject===s.id));
  return '<div class="page video-page"><h1 class="page-title">Video belajar</h1><p class="subtext">Belajar bareng Bibi lewat contoh singkat. Saat soal muncul, coba jawab dulu sebelum melihat pembahasannya.</p>'+
    '<div class="bank-kinds video-filter" role="group" aria-label="Mata pelajaran">'+[{id:"",label:"Semua"},...groups].map(s=>'<button type="button" class="filter" data-video-filter="'+s.id+'" aria-pressed="'+!s.id+'">'+esc(s.label)+' <small>'+studyVideos.filter(v=>!s.id||v.subject===s.id).length+'</small></button>').join("")+'</div>'+
    '<div class="video-grid">'+studyVideos.map((v,i)=>videoCard(v,i)).join("")+'</div></div>';
}

// Native mute remains authoritative even on devices that ignore media.volume.
function connectLevel(media) {
  if (mediaGains.has(media)) return;
  let source;
  let gain = null;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (Context) {
      videoAudio ||= new Context();
      const level = videoAudio.createGain();
      level.connect(videoAudio.destination);
      source = videoAudio.createMediaElementSource(media);
      source.connect(level);
      gain = level;
    }
  } catch {
    // A browser may expose Web Audio but reject routing this media element.
    if (source) source.connect(videoAudio.destination);
  }
  mediaGains.set(media, gain);
}
function setLevel(media, value, muted) {
  media.muted = muted || value === 0;
  const gain = mediaGains.get(media);
  if (gain) gain.gain.value = value;
  else media.volume = value;
}
function wakeVideoAudio() {
  if (videoAudio && videoAudio.state !== "running") videoAudio.resume().catch(() => {});
}
function stopEffects(track) {
  track.audio.muted = true;
  if (!track.audio.paused) track.audio.pause();
}
function syncEffects(video, gesture = false) {
  const track = effectsTracks.get(video);
  if (!track) return;
  const audio = track.audio, sound = videoSound();
  if (sound.muted || sound.effects === 0 || video.paused || video.ended ||
      video.seeking || !video.isConnected || (!track.running && !gesture)) {
    stopEffects(track);
    return;
  }

  if (!audio.hasAttribute("src")) {
    audio.src = track.url;
    connectLevel(audio);
  }
  if (gesture) {
    track.blocked = false;
    wakeVideoAudio();
  }
  audio.playbackRate = audio.defaultPlaybackRate = video.playbackRate;
  if (audio.readyState >= 1 && !audio.seeking && Math.abs(audio.currentTime - video.currentTime) > 0.12) {
    audio.currentTime = video.currentTime;
  }
  // Unlock both elements from the original tap, keeping the sidecar quiet until the picture plays.
  setLevel(audio, sound.effects, !track.running || audio.seeking);
  if (audio.paused && !track.blocked && !audio.ended) {
    audio.play().catch(error => {
      if (error.name !== "AbortError") track.blocked = true;
    });
  }
}
function addEffectsTrack(video, url) {
  const audio = document.createElement("audio");
  audio.preload = "none";
  audio.hidden = true;
  audio.muted = true;
  video.after(audio);
  const track = {audio, url, running:false, blocked:false};
  effectsTracks.set(video, track);
  const follow = () => syncEffects(video);
  video.addEventListener("playing", () => {track.running = true; follow();});
  for (const name of ["waiting", "seeking", "pause", "ended", "emptied"]) {
    video.addEventListener(name, () => {track.running = false; stopEffects(track);});
  }
  video.addEventListener("seeked", () => {
    track.running = !video.paused && !video.ended && video.readyState >= 3;
    follow();
  });
  for (const name of ["timeupdate", "ratechange"]) video.addEventListener(name, follow);
  for (const name of ["loadedmetadata", "seeked", "playing"]) audio.addEventListener(name, follow);
}
function applyVideoSound(gesture = false) {
  const sound=videoSound();
  document.querySelectorAll(".player").forEach(player=>{
    const video=player.querySelector("video");
    if(video) {
      setLevel(video,sound.voice,sound.muted);
      video.playbackRate=video.defaultPlaybackRate=sound.speed;
      syncEffects(video,gesture && video === currentVideo && !video.paused);
    }
    player.querySelectorAll("[data-video-level]").forEach(input=>{
      const percent=Math.round(sound[input.dataset.videoLevel]*100);
      input.value=percent;input.style.setProperty("--fill",percent+"%");
      input.nextElementSibling.textContent=percent+"%";
    });
    player.querySelectorAll("[data-video-speed]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.videoSpeed)===sound.speed)));
    const mute=player.querySelector("[data-video-mute]");
    mute.innerHTML=videoIcon(sound.muted?"muted":"sound");
    mute.setAttribute("aria-label",sound.muted?"Nyalakan suara":"Matikan suara");
  });
}
function setVideoSound(change) {db.videoSound={...videoSound(),...change};save();applyVideoSound(true);}
function playVideo(video) {
  // Harus dipanggil langsung dari ketukan, supaya browser mengizinkan suara.
  if (currentVideo !== video) stopCurrentVideo();
  currentVideo = video;
  wakeVideoAudio();
  video.play().catch(error=>{
    // Dijeda sebelum sempat mulai bukan kegagalan.
    if(error.name==="AbortError"||!video.isConnected)return;
    const player=video.closest(".player");
    if(!player.querySelector(".player-error"))player.querySelector(".player-stage").insertAdjacentHTML("beforeend",'<p class="player-error" role="alert">Video gagal diputar. Periksa koneksimu, lalu tekan putar lagi.</p>');
  });
  syncEffects(video,true);
}
function stopCurrentVideo() {
  if (!currentVideo) return;
  currentVideo.pause();
  const track = effectsTracks.get(currentVideo);
  if (track) stopEffects(track);
  currentVideo = null;
}
window.addEventListener("hashchange",stopCurrentVideo);
window.addEventListener("pagehide",stopCurrentVideo);
function startVideo(player) {
  const v=studyVideos[Number(player.dataset.video)], video=document.createElement("video");
  video.playsInline=true;video.preload="auto";
  video.poster="./videos/"+v.file+".jpg"+videoVersion;
  video.src="./videos/"+v.file+(v.split?"-narasi":"")+".mp4"+videoVersion;
  video.setAttribute("aria-label",v.title);
  player.querySelector(".player-start").replaceWith(video);
  player.querySelector(".player-bar").hidden=false;
  const toggle=player.querySelector("[data-video-toggle]"), seek=player.querySelector("[data-video-seek]"), time=player.querySelector(".player-time");
  const state=()=>{toggle.innerHTML=videoIcon(video.paused?"play":"pause");toggle.setAttribute("aria-label",video.paused?"Putar":"Jeda");};
  const progress=()=>{
    const part=video.duration?video.currentTime/video.duration:0;
    seek.value=Math.round(part*1000);seek.style.setProperty("--fill",part*100+"%");
    seek.setAttribute("aria-valuetext",videoTime(video.currentTime)+" dari "+videoTime(video.duration));
    time.textContent=videoTime(video.currentTime)+" / "+videoTime(video.duration);
  };
  for(const name of ["play","pause","ended"])video.addEventListener(name,state);
  for(const name of ["timeupdate","loadedmetadata","seeked"])video.addEventListener(name,progress);
  video.addEventListener("playing",()=>player.querySelector(".player-error")?.remove());
  video.addEventListener("click",()=>video.paused?playVideo(video):video.pause());
  connectLevel(video);
  if (v.split) addEffectsTrack(video,"./videos/"+v.file+"-efek.m4a"+videoVersion);
  applyVideoSound();playVideo(video);toggle.focus({preventScroll:true});
}
function toggleFullscreen(player) {
  const video=player.querySelector("video");
  if(document.fullscreenElement)document.exitFullscreen();
  else if(player.requestFullscreen)player.requestFullscreen().catch(()=>{});
  else if(video.webkitEnterFullscreen)video.webkitEnterFullscreen();
}
document.addEventListener("click",event=>{
  const b=event.target.closest(".video-page button");
  if(!b)return;
  if(b.hasAttribute("data-video-filter")) {
    const subject=b.dataset.videoFilter;
    document.querySelectorAll("[data-video-filter]").forEach(f=>f.setAttribute("aria-pressed",String(f===b)));
    document.querySelectorAll(".video-card").forEach(card=>{
      card.hidden=Boolean(subject)&&card.dataset.videoSubject!==subject;
      if(card.hidden)card.querySelector("video")?.pause();
    });
    return;
  }
  const player=b.closest(".player");
  if(!player)return;
  const video=player.querySelector("video");
  if(b.hasAttribute("data-video-start"))startVideo(player);
  else if(b.hasAttribute("data-video-toggle"))video.paused?playVideo(video):video.pause();
  else if(b.hasAttribute("data-video-mute"))setVideoSound({muted:!videoSound().muted});
  else if(b.hasAttribute("data-video-full"))toggleFullscreen(player);
  else if(b.hasAttribute("data-video-speed"))setVideoSound({speed:Number(b.dataset.videoSpeed)});
  else if(b.hasAttribute("data-video-tune")) {
    const panel=player.querySelector(".player-panel");
    panel.hidden=!panel.hidden;b.setAttribute("aria-expanded",String(!panel.hidden));
    applyVideoSound();
  }
});
document.addEventListener("input",event=>{
  const input=event.target;
  if(input.matches("[data-video-seek]")) {
    const video=input.closest(".player").querySelector("video");
    if(video.duration)video.currentTime=input.value/1000*video.duration;
  }
  // Menggeser volume juga menyalakan lagi suara yang dimatikan.
  if(input.matches("[data-video-level]"))setVideoSound({[input.dataset.videoLevel]:input.value/100,muted:false});
});
