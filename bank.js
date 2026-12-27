"use strict";

const BANK_PAGE = 20;
const bankKinds = {
  baru:["Latihan baru","Soal latihan yang ditulis Claude (AI) untuk UTBK OTW. Bukan soal ujian asli."],
  past:["Soal ujian asli","Dari naskah SBMPTN 2013 sampai 2017, ujian pendahulu UTBK. Ditulis ulang secara ringkas."],
  buku:["Soal dari buku","Dipilih dari e-Book Paten Drilling Soal SNBT 2026 dan ditulis ulang. Solusinya disusun untuk UTBK OTW. Bukan soal ujian asli."],
  pisa:["Soal PISA","Soal literasi sains rilisan OECD untuk siswa 15 tahun. Bukan soal UTBK."],
  curated:["Latihan orisinal","Soal latihan buatan komunitas Ruang Belajar UTBK. Bukan soal UTBK."],
  drill:["Drill hitungan","Soal berpola dengan angka yang berganti. Bukan soal UTBK."]
};
// Jumlah soal per berkas di folder bank, supaya daftar subtes tidak perlu memuat semuanya.
const bankSizes = {pu:341,ppu:62,pbm:89,pk:403,lip:107,lbi:100,pm:334,indo:39};
const bankTotal = Object.values(bankSizes).reduce((a,b)=>a+b,0);
const bankCache = {};
let bank = {subject:"",kind:"",year:"",find:"",rows:[],shown:0};
let bankTimer;

function bankName(id) {return id==="indo" ? "Literasi Bahasa Indonesia" : byId(id).name;}
function bankLabel(id) {return id==="indo" ? "Bacaan" : byId(id).label;}
function bankPromo() {
  return '<section class="mixed bank-promo"><div><p class="kicker">'+bankTotal.toLocaleString("id-ID")+' soal dengan solusi</p><h2>Bank soal</h2><p>Soal SBMPTN, buku, PISA, dan latihan, lengkap dengan tahun dan rujukannya.</p></div>'+btn("Buka bank soal","bank/pu",true,"stack")+'</section>';
}
const supplementSizes = {pu:15, ppu:4, pbm:13, pk:40, lbi:9, pm:8};
const supplementTotal = Object.values(supplementSizes).reduce((sum, count) => sum + count, 0);

function supplementPromo() {
  return '<section class="mixed supplement-promo"><div><p class="kicker">Materi suplemen</p><h2>Drilling Soal SNBT 2026</h2><p>'+supplementTotal+' soal pilihan dari buku, lengkap dengan pembahasan dan rujukan halaman.</p></div>'+
    btn("Pilih subtes","suplemen",false,"book")+'</section>';
}

function supplementPage() {
  const subjects = Object.entries(supplementSizes).map(([id, count]) =>
    '<a href="#bank/'+id+'/buku"><b>'+esc(bankName(id))+'</b><small>'+count+' soal</small></a>'
  ).join("");
  return '<div class="page bank">'+back("Semua latihan","latihan")+'<p class="kicker">Materi suplemen</p>'+
    '<h1 class="page-title">Drilling Soal SNBT 2026</h1>'+
    '<p class="subtext">Pilih subtes untuk mulai mengerjakan soal. Setelah menjawab, buka pembahasannya atau cocokkan dengan halaman buku yang tercantum.</p>'+
    '<nav class="bank-tabs supplement-subjects" aria-label="Pilih subtes dari buku">'+subjects+'</nav></div>';
}

function bankPage(id, source) {
  const tabs=Object.keys(bankSizes).map(s=>'<a href="#bank/'+s+'"'+(s===id?' aria-current="page"':'')+'><b>'+esc(bankLabel(s))+'</b> <small>'+esc(bankName(s))+' · '+bankSizes[s]+' soal</small></a>').join("");
  const fromBook = source === "buku" && Object.hasOwn(supplementSizes, id);
  return '<div class="page bank">'+(fromBook ? back("Kembali ke suplemen","suplemen") : back("Semua latihan","latihan"))+'<h1 class="page-title">Bank soal</h1><p class="subtext">Kerjakan soalnya, pilih jawabanmu, lalu buka solusinya. Setiap soal punya judul, tahun, dan rujukan.</p>'+
    '<nav class="bank-tabs" aria-label="Subtes bank soal">'+tabs+'</nav>'+
    '<h2 class="section-heading">'+esc(bankLabel(id)+" · "+bankName(id))+'</h2>'+(id==="indo"?'<p class="subtext">Mulai UTBK 2027, subtes ini diganti Literasi Ilmu Pengetahuan. Soalnya tetap berguna untuk melatih pemahaman bacaan.</p>':'')+
    '<div class="bank-tools"><div class="bank-kinds" id="bank-kinds" role="group" aria-label="Jenis soal"></div><label class="search">'+icon("search")+'<input type="search" id="bank-find" aria-label="Cari soal" placeholder="Cari topik atau kata…"></label><select id="bank-year" aria-label="Tahun soal"></select></div>'+
    '<p class="subtext" id="bank-count" role="status">Memuat soal…</p><div id="bank-list"></div><button type="button" class="btn bank-more" data-bank-more hidden>Tampilkan lebih banyak</button>'+
    '<details class="bank-about"><summary>Sumber dan izin pakai</summary><ul>'+
    '<li><b>Soal ujian asli</b> ditulis ulang dari pindaian naskah SBMPTN. Untuk soal bacaan, buka naskahnya agar teks lengkapnya terbaca. Naskah melarang penggandaan dan penjualan tanpa izin Kementerian, jadi jangan mengunggah ulang pindaiannya.</li>'+
    '<li>Kunci resmi SBMPTN tidak ditemukan. Solusinya memakai penalaran sendiri, dan sebagian soal 2014 dan 2016 juga dibandingkan dengan kunci tidak resmi.</li>'+
    '<li><b>Soal dari buku</b> dipilih dari e-Book Paten Drilling Soal SNBT 2026. Hak ciptanya milik penulis dan penerbit buku. Soal dan bacaannya ditulis ulang, dan solusinya disusun Claude (AI). Jika kunci buku keliru, perbedaannya dijelaskan di bawah solusi.</li>'+
    '<li><b>Latihan orisinal</b> dan <b>drill hitungan</b> berasal dari <a href="https://github.com/wwerrss/ruang-belajar-utbk" target="_blank" rel="noopener noreferrer">Ruang Belajar UTBK</a> (2026), berlisensi <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>. Soal dipilih dan tampilannya disesuaikan. Jika kamu memakainya, cantumkan sumber dan gunakan lisensi yang sama.</li>'+
    '<li><b>Latihan baru</b> ditulis Claude (AI) untuk UTBK OTW pada 2026. Data percobaan dalam bacaannya dibuat untuk latihan.</li>'+
    '<li><b>Soal PISA</b> ditulis ulang dalam bahasa Indonesia dari soal rilisan OECD 2006. Hak cipta naskah aslinya milik OECD.</li></ul></details></div>';
}
function bankPlain(html) {return html.replace(/<[^>]+>/g," ").replace(/&\w+;/g," ");}
async function openBank(id, source) {
  const kind = source === "buku" && Object.hasOwn(supplementSizes, id) ? "buku" : "";
  bank={subject:id,kind,year:"",find:"",rows:[],shown:0};
  try {
    if(!bankCache[id]) {
      const response=await fetch("./bank/"+id+".json?v=drilling2026");
      if(!response.ok)throw new Error(response.status);
      const rows=await response.json();
      rows.forEach(x=>{x.words=bankPlain([x.title,x.topic,x.stim||"",x.q,x.concept||""].join(" ")).toLocaleLowerCase("id");});
      bankCache[id]=rows;
    }
  } catch {
    if(bank.subject===id&&route()[0]==="bank")document.getElementById("bank-count").textContent="Soal gagal dimuat. Periksa koneksimu, lalu muat ulang halaman ini.";
    return;
  }
  // Pengguna bisa saja sudah pindah halaman selagi soal dimuat.
  if(bank.subject!==id||route()[0]!=="bank")return;
  const years=[...new Set(bankCache[id].map(x=>x.year))].sort((a,b)=>b-a);
  document.getElementById("bank-year").innerHTML='<option value="">Semua tahun</option>'+years.map(y=>'<option>'+y+'</option>').join("");
  drawBank();
}
function bankMatches(x,kind) {
  return (!kind||x.kind===kind)&&(!bank.year||String(x.year)===bank.year)&&bank.find.split(/\s+/).every(w=>x.words.includes(w));
}
function drawBank() {
  const rows=bankCache[bank.subject];
  if(!rows)return;
  bank.rows=rows.filter(x=>bankMatches(x,bank.kind));bank.shown=0;
  const kinds=Object.keys(bankKinds).filter(k=>rows.some(x=>x.kind===k));
  document.getElementById("bank-kinds").innerHTML=(kinds.length>1?["",...kinds]:kinds).map(k=>'<button type="button" class="filter" data-bank-kind="'+k+'" aria-pressed="'+(k===bank.kind||kinds.length===1)+'">'+(k?bankKinds[k][0]:"Semua")+' <small>'+rows.filter(x=>bankMatches(x,k)).length+'</small></button>').join("");
  const kind=bank.kind||(kinds.length===1?kinds[0]:"");
  document.getElementById("bank-count").textContent=bank.rows.length?bank.rows.length+" soal. "+(kind?bankKinds[kind][1]:""):"Tidak ada soal yang cocok. Coba kata, jenis, atau tahun lain.";
  document.getElementById("bank-list").innerHTML="";
  moreBank();
}
function moreBank() {
  const start=bank.shown;
  document.getElementById("bank-list").insertAdjacentHTML("beforeend",bank.rows.slice(start,start+BANK_PAGE).map(bankCard).join(""));
  bank.shown=start+BANK_PAGE;
  document.querySelector("[data-bank-more]").hidden=bank.shown>=bank.rows.length;
}
function bankCard(x) {
  const options=x.opts?.length?'<div class="options">'+x.opts.map(([k,text])=>'<button type="button" class="option" data-bank-pick="'+k+'" aria-pressed="false"><span class="letter">'+k+'</span><span>'+text+'</span></button>').join("")+'</div>':'';
  const statements=x.st?.length?'<ol class="bank-statements">'+x.st.map(s=>'<li>'+s[1]+'</li>').join("")+'</ol>':'';
  return '<article class="sheet bank-card" data-bank-id="'+x.id+'"'+(bank.subject==="lbi"&&["curated","buku"].includes(x.kind)?' lang="en"':'')+'><div class="bank-label" lang="id"><span class="chip bank-'+x.kind+'">'+bankKinds[x.kind][0]+'</span><span>'+x.year+' · '+x.topic+'</span></div><h3 lang="id" tabindex="-1">'+x.title+'</h3>'+(x.stim?'<div class="passage">'+x.stim+'</div>':'')+'<p class="bank-reference" lang="id"><b>Rujukan:</b> '+x.ref+'</p><div class="bank-question">'+x.q+'</div>'+statements+options+
    '<div class="actions" lang="id"><button type="button" class="btn primary" data-bank-solve aria-expanded="false">Lihat solusi</button>'+(x.url?'<a class="btn" href="'+x.url+'" target="_blank" rel="noopener noreferrer">'+icon("external")+(x.kind==="past"?"Buka naskah":"Buka sumber")+'</a>':'')+'</div><div class="bank-solution" hidden></div></article>';
}
function bankAnswer(x) {
  if(x.ans)return x.ans;
  if(x.type==="complex_table")return x.st.map(([id],i)=>(i+1)+". "+x.key[id]).join("; ");
  const keys=[].concat(x.key);
  return x.opts.length?keys.map(k=>k+". "+x.opts.find(o=>o[0]===k)[1]).join("; "):keys[0];
}
function bankSolution(x,picked) {
  const wrong=Object.entries(x.fb||{}).filter(([k])=>![].concat(x.key).includes(k));
  const correct=picked.length&&picked.slice().sort().join()===[].concat(x.key).sort().join();
  return (picked.length?'<p lang="id"><strong>'+(correct?"Jawabanmu benar.":"Jawabanmu belum tepat.")+'</strong></p>':'')+
    '<p class="bank-key"><span lang="id">Jawaban:</span> '+bankAnswer(x)+'</p>'+(x.concept?'<p><b lang="id">Konsep:</b> '+x.concept+'</p>':'')+
    (x.steps.length>1?'<ol>'+x.steps.map(s=>'<li>'+s+'</li>').join("")+'</ol>':'<p>'+(x.steps[0]||"")+'</p>')+
    (wrong.length?'<p lang="id"><b>Mengapa pilihan lain salah</b></p><ul>'+wrong.map(([k,text])=>'<li>'+k+': '+text+'</li>').join("")+'</ul>':'')+
    (x.note?'<p class="bank-note" lang="id"><b>Catatan:</b> '+x.note+'</p>':'');
}
function updateBankCard(card,x) {
  const open=!card.querySelector(".bank-solution").hidden;
  const picked=[...card.querySelectorAll('[data-bank-pick][aria-pressed="true"]')].map(b=>b.dataset.bankPick);
  card.querySelectorAll("[data-bank-pick]").forEach(b=>{
    const right=[].concat(x.key).includes(b.dataset.bankPick);
    b.classList.toggle("correct",open&&right);
    b.classList.toggle("wrong",open&&!right&&picked.includes(b.dataset.bankPick));
  });
  if(open)card.querySelector(".bank-solution").innerHTML=bankSolution(x,picked);
}
document.addEventListener("click",event=>{
  const b=event.target.closest(".bank button");
  if(!b)return;
  if(b.hasAttribute("data-bank-kind")) {
    bank.kind=b.dataset.bankKind;drawBank();
    document.querySelector('[data-bank-kind="'+bank.kind+'"]')?.focus({preventScroll:true});
    return;
  }
  if(b.hasAttribute("data-bank-more")) {
    const first=bank.shown;moreBank();
    document.querySelectorAll(".bank-card h3")[first]?.focus({preventScroll:true});
    return;
  }
  const card=b.closest(".bank-card");
  if(!card)return;
  const x=bankCache[bank.subject].find(row=>row.id===card.dataset.bankId);
  if(b.hasAttribute("data-bank-pick")) {
    const on=b.getAttribute("aria-pressed")==="true";
    if(x.type!=="multi_select")card.querySelectorAll("[data-bank-pick]").forEach(o=>o.setAttribute("aria-pressed","false"));
    b.setAttribute("aria-pressed",String(!on));
  }
  if(b.hasAttribute("data-bank-solve")) {
    const panel=card.querySelector(".bank-solution");
    panel.hidden=!panel.hidden;
    b.textContent=panel.hidden?"Lihat solusi":"Tutup solusi";
    b.setAttribute("aria-expanded",String(!panel.hidden));
  }
  updateBankCard(card,x);
});
document.addEventListener("input",event=>{
  if(event.target.id!=="bank-find")return;
  clearTimeout(bankTimer);
  bankTimer=setTimeout(()=>{
    if(!event.target.isConnected)return;
    bank.find=event.target.value.trim().toLocaleLowerCase("id");drawBank();
  },200);
});
document.addEventListener("change",event=>{
  if(event.target.id==="bank-year"){bank.year=event.target.value;drawBank();}
});
