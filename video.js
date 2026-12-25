"use strict";

const studyVideos = [
  {file:"1-logika-jika-maka", subject:"pu", time:"1.15", title:"Jangan kebalik! Trik “jika A, maka B”",
   text:"Semua finalis dapat kartu biru. Raka punya kartu biru. Berarti Raka finalis? Lihat alasannya lewat gambar lingkaran, lalu coba satu soal di akhir video."},
  {file:"2-persen-bertingkat", subject:"pk", time:"1.14", title:"Naik 20% lalu diskon 20%, kok tidak balik ke harga awal?",
   text:"Pahami persen bertingkat lewat gambar, lalu cari harga awal dengan cara cepat memakai pengali."},
  {file:"3-rata-rata-gabungan", subject:"pm", time:"1.05", title:"Rata-rata gabungan pakai jungkat-jungkit",
   text:"Ada berapa siswa putra kalau rata-rata gabungannya 74? Jawab dengan jungkat-jungkit, lalu cek dengan cara biasa."},
  {file:"4-di-disambung-atau-dipisah", subject:"pbm", time:"0.56", title:"“di” disambung atau dipisah?",
   text:"Disimpan atau di simpan? Pakai dua tes gampang supaya kamu tidak ketukar lagi."}
];
function videoPage() {
  return '<div class="page"><h1 class="page-title">Video belajar</h1><p class="subtext">Satu trik dalam satu menit bersama Bibi, lengkap dengan soal dan pembahasannya.</p><div class="video-grid">'+studyVideos.map(v=>{
    const s=byId(v.subject);
    return '<article class="video-card"><video controls playsinline preload="none" width="1280" height="720" poster="./videos/'+v.file+'.jpg" src="./videos/'+v.file+'.mp4" aria-label="'+esc(v.title)+'"></video><div class="video-copy"><p class="kicker">'+esc(s.name)+' · '+v.time+'</p><h2>'+esc(v.title)+'</h2><p>'+esc(v.text)+'</p><div class="actions">'+btn("Latihan","pilih-latihan/"+s.id,false,"quiz")+btn("Bank soal","bank/"+s.id,false,"stack")+'</div></div></article>';
  }).join("")+'</div></div>';
}
// Hanya satu video yang diputar pada satu waktu.
document.addEventListener("play",event=>{
  document.querySelectorAll("video").forEach(v=>{if(v!==event.target)v.pause();});
},true);
