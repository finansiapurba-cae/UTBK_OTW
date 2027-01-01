"use strict";

const subjectInfo = {
  pu: ["Penalaran Umum", "brain", "#eee7fc", "#7450b3", "#dcd0f1"],
  ppu: ["Pengetahuan dan Pemahaman Umum", "books", "#e1f2e7", "#397452", "#c5e3cf"],
  pbm: ["Pemahaman Bacaan dan Menulis", "write", "#ffecd9", "#a56531", "#f4d5b6"],
  pk: ["Pengetahuan Kuantitatif", "calc", "#e2edfc", "#496ca4", "#cbdcf4"],
  lip: ["Literasi Ilmu Pengetahuan", "scope", "#f9e6ec", "#a05173", "#eed0dc"],
  lbi: ["Literasi Bahasa Inggris", "chat", "#dbf0ef", "#397a7a", "#c3e2e0"],
  pm: ["Penalaran Matematika", "geometry", "#fff2cc", "#8c6e20", "#ebdeae"]
};
// Nama sehari-hari yang tampil bersama nama resmi subtes.
const subjectLabels = {
  pu:"Logika", ppu:"Pengetahuan umum", pbm:"Bahasa Indonesia", pk:"Matematika dasar",
  lip:"Sains", lbi:"Bahasa Inggris", pm:"Matematika"
};
const icons = {
  book:'<path d="M3 5.2c3.2-.4 6 .3 9 2.1 3-1.8 5.8-2.5 9-2.1v13c-3.2-.4-6.2.4-9 2-2.8-1.6-5.8-2.4-9-2z"/><path d="M12 7.3v12.8"/>',
  stack:'<path d="m3 8 9-5 9 5-9 5zM3.5 12l8.5 4.9 8.5-4.9M3.5 16l8.5 4.9 8.5-4.9"/>',
  chart:'<path d="M4 19.5h16M6.5 15.5v-3M11.5 15.5V8M16.5 15.5V4"/>',
  cap:'<path d="m2 9 10-5 10 5-10 5zM6 11v5c4 3.5 8 3.5 12 0v-5m3-1v6"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5z"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',back:'<path d="m14.5 5-7 7 7 7"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5.5 5.5"/>',
  check:'<path d="m4 12 5 5L20 6"/>', external:'<path d="M14 4h6v6m0-6-9 9M9 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-4"/>',
  quiz:'<rect x="4" y="4.5" width="16" height="15.5" rx="2"/><path d="m7.5 11 2.5 2.5 5-5"/>',
  brain:'<path d="M12 5.6a3 3 0 0 0-5.8-1A3.6 3.6 0 0 0 3.8 10a4.1 4.1 0 0 0 .8 6.8A3.8 3.8 0 0 0 12 18V5.6Zm0 0a3 3 0 0 1 5.8-1 3.6 3.6 0 0 1 2.4 5.4 4.1 4.1 0 0 1-.8 6.8A3.8 3.8 0 0 1 12 18"/><path d="M7 7a3 3 0 0 0 2.5 2.7m-4 3.2c1.8-.2 3.4 1 3.7 3m7.8-9A3 3 0 0 1 14.5 10m4 3c-1.8-.2-3.4 1-3.7 3"/>',
  books:'<path d="m3 8 10.8-4.4L21 7l-11 4.6L3 8Zm0 0v3.5l7 3.7L21 10.5V7M3.2 13.2l6.8 3.5 10.7-4.4M3.2 16.7l6.8 3.5 10.7-4.4"/>',
  write:'<path d="M12.8 4.2H5.5a1.7 1.7 0 0 0-1.7 1.7v13.3a1.7 1.7 0 0 0 1.7 1.7h12.1a1.7 1.7 0 0 0 1.7-1.7v-6.6M8 16.7h3.5"/><path d="m11.2 13 .7-3.6 6.8-6.9 2.8 2.8-6.8 6.9zM17.2 4l2.8 2.8"/>',
  clock:'<circle cx="12" cy="13" r="8"/><path d="M12 8.5V13l3 2M9.5 2.5h5"/>',
  calc:'<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8.5 6h7v3h-7zM8.5 13h1.1m4.8 0h1.1m-7 4h1.1m4.8 0h1.1"/>',
  scope:'<path d="m9 3 3-1 4 8-3.1 1.5zM11 10l-1.3.7m4.7 1.4a4.5 4.5 0 0 1-4.3 5.6H6.5M5 15.5l4 1M4 21h16M14 17c2.5 0 4 1.5 4 4"/>',
  chat:'<path d="M3 5.8A2 2 0 0 1 5 4h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-1-1.8z"/><path d="M20 8a2 2 0 0 1 1 1.8v8c0 1-.7 1.7-1.4 1.9v2l-4-2.7H11M7 8.5h7M7 11.5h4"/>',
  geometry:'<path d="m3 19 9-16 9 16z M8 19l4-7 4 7M11 7h2"/>'
};
const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const icon = name => '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">'+(icons[name] || "")+'</svg>';
const firstPathTitles = {
  pu:"Pola dan simpulan", ppu:"Makna dan gagasan", pbm:"Kalimat dan paragraf",
  pk:"Bilangan, ukuran, dan data", lip:"Klaim dan bukti", lbi:"Understanding a passage", pm:"Matematika sehari-hari"
};
const subjects = window.UTBK_CONTENT.map(s => {
  const [name,symbol,tile,tone,edge] = subjectInfo[s.id];
  return {...s,baseId:s.id,pathNumber:1,pathTitle:firstPathTitles[s.id],name,label:subjectLabels[s.id],symbol,tile,tone,edge,group:["pu","ppu","pbm","pk"].includes(s.id) ? "TPS" : "Literasi"};
});
const pathGroups = new Map(subjects.map(subject => {
  const more = (window.UTBK_PATHS?.[subject.id] || []).map((path, i) => ({
    ...subject, id:subject.id+"-"+(i+2), pathNumber:i+2, pathTitle:path.title,
    lessons:path.lessons, questions:path.questions
  }));
  return [subject.id, [subject, ...more]];
}));
function pathsFor(subject) {return pathGroups.get(subject.baseId);}
const allPaths = subjects.flatMap(pathsFor);
const lookup = new Map(allPaths.map(p => [p.id,p]));
const byId = id => lookup.get(id);
function pathMapLink(path) {return "beranda/"+path.baseId+"/"+path.pathNumber;}
function aggregate(paths, amount) {return paths.reduce((sum,p)=>sum+amount(p),0);}
function sampleSubjectQuestion(subject) {
  const paths=pathsFor(subject);
  const path=paths[Math.floor(Math.random()*paths.length)];
  return {id:path.id,i:Math.floor(Math.random()*path.questions.length)};
}
const theme = s => '--tile:'+s.tile+';--tone:'+s.tone+';--edge:'+s.edge;
const subjectIcon = s => '<span class="subject-icon" style="'+theme(s)+'">'+icon(s.symbol)+'</span>';
const letters = "ABCD";
const key = "utbk-otw-study-2027-v1";
const main = document.querySelector("main");
const fresh = () => ({done:{}, answered:{}, history:[], session:null});
let db = fresh();
try {Object.assign(db,JSON.parse(localStorage.getItem(key) || "{}"));} catch {}
// Jalur 1 sampai 3 dulu hanya berisi materi dan kuis. Trofi yang sudah diraih tetap berlaku.
if (!db.trophies) {
  db.trophies = Object.fromEntries(allPaths.filter(p => p.pathNumber<4 && p.lessons.every((_,i) => db.done[p.id+":"+i]) && db.history.some(r => r.mode===p.id)).map(p => [p.id,true]));
}
let storageAvailable = true;
function save() {
  try {localStorage.setItem(key,JSON.stringify(db));}
  catch {storageAvailable = false;}
}
let filter = "Semua";
let term = "";
let lastRoute = "";
function route() {return (location.hash.slice(1) || "beranda").split("/");}
function href(path) {return "#"+path;}
function nav(path) {
  if (location.hash === href(path)) render();
  else location.hash = path;
}
function btn(label,path,primary=false,symbol="") {
  return '<a class="btn'+(primary?' primary':'')+'" href="'+href(path)+'">'+(symbol?icon(symbol):'')+esc(label)+'</a>';
}
function back(label,path) {
  return '<a class="back" href="'+href(path)+'">'+icon('back')+esc(label)+'</a>';
}
function idFor(s,i) {return s.id+':'+i;}
function countDone(s) {return s.lessons.filter((_,i)=>db.done[idFor(s,i)]).length;}
function countAnswered(s) {return s.questions.filter((_,i)=>db.answered[idFor(s,i)]).length;}
function activeNav(page) {
  document.querySelectorAll('[data-nav]').forEach(a=>{
    if(a.dataset.nav===page) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
}
function bar(part,total) {
  return '<div class="bar" aria-hidden="true"><span style="width:'+Math.round(part*100/total)+'%"></span></div>';
}
function card(s) {
  const dest = "subtes/"+s.id;
  const paths = pathsFor(s);
  return '<a class="card" style="'+theme(s)+'" href="'+href(dest)+'"><div class="card-top">'+subjectIcon(s)+'<span class="chip">'+s.group+'</span></div><h3>'+esc(s.label)+'</h3><span class="card-official">'+esc(s.name)+'</span><p>'+esc(s.description)+'</p><div class="card-meta">'+'<span class="meta">'+icon("stack")+' '+paths.length+' jalur</span><span class="meta">'+icon("quiz")+' '+aggregate(paths,countStops)+' langkah</span><span class="card-open">'+icon("chevron")+'</span></div></a>';
}
function filters() {
  return '<div class="filters" role="group" aria-label="Filter kelompok subtes">'+["Semua","TPS","Literasi"].map(g=>'<button type="button" class="filter" aria-pressed="'+(g===filter)+'" data-filter="'+g+'">'+g+' <small>'+subjects.filter(s=>g==="Semua"||g===s.group).length+'</small></button>').join("")+'</div>';
}
function updateGrid() {
  const grid = document.querySelector("#subjects");
  if(!grid)return;
  const result = subjects.filter(s=>(filter==="Semua"||filter===s.group)&&[s.label,s.name,s.group,s.id,...pathsFor(s).flatMap(p=>[p.pathTitle,...stopsFor(p).map(stop=>stop.title)])].flatMap(text=>[text,utbkLang.text(text)]).join(" ").toLocaleLowerCase("id").includes(term.trim().toLocaleLowerCase("id")));
  grid.innerHTML = result.map(s=>card(s)).join("");
  const message=document.querySelector("#no-results");
  message.hidden = result.length!==0;
  document.querySelectorAll("[data-filter]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===filter)));
}
function catalog(home) {
  return '<section class="catalog"><div class="catalog-head"><div>'+(home?'<h2 class="section-heading">Jelajahi subtes</h2>':'<h1 class="page-title">Semua jalur</h1>')+'<p>Setiap jalur menggabungkan materi, video, dan latihan soal.</p></div>'+filters()+'</div>'+(home?'':'<label class="search">'+icon('search')+'<input type="search" id="search" aria-label="Cari subtes atau materi" placeholder="Cari subtes atau materi…" value="'+esc(term)+'"></label>')+'<div class="card-grid" id="subjects"></div><p class="empty" id="no-results" hidden>Tidak ada subtes yang cocok. Coba kata lain atau pilih kelompok Semua.</p></section>';
}
function pathMenu(s) {
  return '<div class="path-menu">'+pathsFor(s).map(p=>
    '<a href="#subtes/'+p.id+'"'+(s.id===p.id?' aria-current="page"':'')+'><small>Jalur '+p.pathNumber+'</small><b>'+esc(p.pathTitle)+'</b><span>'+countStopsDone(p)+"/"+countStops(p)+' langkah selesai</span></a>'
  ).join("")+'</div>';
}
function subjectPage(s) {
  const next=stopsFor(s).find(stop=>!stopDone(s,stop)&&stop.type!=="trofi")||stopsFor(s)[0];
  return '<div class="page">'+back("Semua jalur","materi")+'<section class="subject-banner" style="'+theme(s)+'"><div class="card-top">'+subjectIcon(s)+'<span class="chip">'+(s.group==="TPS"?"Tes Potensi Skolastik":"Tes Literasi")+'</span></div><p class="kicker">'+esc(s.label)+'</p><h1 class="page-title">'+esc(s.name)+'</h1><p class="subtext">'+esc(s.description)+'</p><div class="actions">'+btn(countStopsDone(s)?"Lanjutkan jalur":"Mulai jalur",stopRoute(s,next),true,"play")+btn("Lihat di peta",pathMapLink(s),false,"book")+btn("Bank soal","bank/"+s.baseId,false,"stack")+'</div></section>'+pathMenu(s)+'<section class="section-space"><div class="line-head"><h2 class="section-heading">'+esc(s.pathTitle)+'</h2><span class="meta">'+countStopsDone(s)+' dari '+countStops(s)+' langkah selesai</span></div>'+stopList(s)+'</section></div>';
}
function readPage(s,i) {
  const l=s.lessons[i], complete=!!db.done[idFor(s,i)];
  return '<div class="page-narrow">'+back("Peta · "+s.pathTitle,pathMapLink(s))+'<article class="sheet"><p class="kicker">Materi '+(i+1)+' dari '+s.lessons.length+'</p><h1 class="page-title">'+esc(l.title)+'</h1><p class="reader">'+esc(l.body)+'</p><div class="example"><strong>Contoh</strong>'+esc(l.example)+'</div><div class="actions reader-actions"><button class="btn primary" data-complete="'+s.id+'/'+i+'">'+icon('check')+(complete?"Lanjut: ":"Tandai selesai & lanjut: ")+stopTypes[afterStop(s,"materi:"+i).type].label.toLowerCase()+'</button>'+btn("Isi jalur","subtes/"+s.id)+'</div></article></div>';
}
const modeTitle = mode => {const p=byId(mode);return p ? p.name+" · "+p.pathTitle : "Latihan campuran";};
function startPage(mode) {
  const s=byId(mode), existing=db.session, continuing=existing?.mode===mode;
  return '<div class="page-narrow">'+(s?back("Peta · "+s.pathTitle,pathMapLink(s)):back("Peta belajar","beranda"))+'<section class="sheet"><p class="kicker">'+(s?"Kuis jalur":"Latihan campuran")+' · '+(s?s.questions.length:subjects.length)+' soal</p><h1 class="page-title">'+esc(modeTitle(mode))+'</h1><p class="reader">'+(s?esc(s.description):"Coba satu soal acak dari masing-masing subtes UTBK-SNBT.")+' Pilih satu jawaban, lalu periksa pembahasannya sebelum lanjut.</p>'+(existing?'<div class="example"><strong>Latihan yang sedang berjalan</strong>'+esc(modeTitle(existing.mode))+' · soal '+(existing.pos+1)+' dari '+existing.items.length+'.'+(!continuing?' Memulai latihan ini akan mengganti sesi tersebut.':'')+'</div>':'')+'<div class="actions">'+(existing?btn("Lanjutkan sesi","sesi",true,"play"):'')+(!continuing?'<button class="btn '+(existing?'':'primary')+'" data-start="'+mode+'">'+icon("play")+'Mulai latihan</button>':'')+'</div></section></div>';
}
function newSession(mode) {
  const items = mode==="campuran" ? subjects.map(sampleSubjectQuestion) : byId(mode).questions.map((_,i)=>({id:mode,i}));
  db.session = {mode,items,pos:0,choices:[],checked:[]}; save();nav("sesi");
}
function sessionPage() {
  const ss=db.session;
  const item=ss.items[ss.pos], s=byId(item.id), q=s.questions[item.i], picked=ss.choices[ss.pos], checked=ss.checked[ss.pos], good=picked===q.answer;
  const opts=q.options.map((o,i)=>{
    const kind=checked?(i===q.answer?" correct":i===picked?" wrong":""):"";
    return '<button class="option'+kind+'" '+(checked?'disabled ':'')+'data-pick="'+i+'" aria-pressed="'+(picked===i)+'"><span class="letter">'+letters[i]+'</span><span>'+esc(o)+'</span></button>';
  }).join("");
  return '<div class="page-narrow">'+(byId(ss.mode)?back("Peta · "+byId(ss.mode).pathTitle,pathMapLink(byId(ss.mode))):back("Peta belajar","beranda"))+'<section class="sheet"><div class="quiz-head"><p class="kicker" style="margin:0">'+esc(s.name)+'</p><span class="meta">Soal '+(ss.pos+1)+' dari '+ss.items.length+'</span></div><div class="quiz-progress">'+bar(ss.pos+(checked?1:0),ss.items.length)+'</div>'+(q.passage?'<div class="passage"'+(s.baseId==="lbi"?' lang="en"':'')+'>'+esc(q.passage)+'</div>':'')+'<h1 class="question"'+(s.baseId==="lbi"?' lang="en"':'')+'>'+esc(q.prompt)+'</h1><div class="options"'+(s.baseId==="lbi"?' lang="en"':'')+'>'+opts+'</div>'+(checked?'<div class="feedback '+(good?'good':'bad')+'" role="status"><strong>'+(good?"Jawabanmu benar.":"Jawaban yang tepat adalah "+letters[q.answer]+".")+'</strong><p>'+esc(q.explanation)+'</p></div>':'')+'<div class="actions">'+(checked?'<button class="btn primary" data-next>'+(ss.pos+1===ss.items.length?"Lihat hasil":"Soal berikutnya")+'</button>':'<button class="btn primary" data-check '+(Number.isInteger(picked)?'':'disabled')+'>Periksa jawaban</button>')+'</div></section></div>';
}
function finishSession() {
  const ss=db.session;
  const result={id:Date.now(),mode:ss.mode,items:ss.items.map((item,j)=>({...item,choice:ss.choices[j]}))};
  db.history.unshift(result);db.session=null;save();nav("hasil/"+result.id);
}
function score(r) {return r.items.filter(i=>byId(i.id).questions[i.i].answer===i.choice).length;}
function resultsPage(r) {
  return '<div class="page-narrow">'+(byId(r.mode)?back("Peta · "+byId(r.mode).pathTitle,pathMapLink(byId(r.mode))):back("Peta belajar","beranda"))+'<section class="sheet"><p class="kicker">'+(byId(r.mode)?"Kuis selesai":"Latihan selesai")+'</p><h1 class="page-title">'+esc(modeTitle(r.mode))+'</h1><div class="score">'+score(r)+' / '+r.items.length+'</div><p class="subtext">jawaban benar</p><div class="actions">'+(byId(r.mode)?btn("Kembali ke peta",pathMapLink(byId(r.mode)),true,"book"):"")+btn("Ulangi","mulai/"+r.mode,!byId(r.mode),"play")+btn("Lihat progres","progres",false,"chart")+'</div></section><section class="review section-space"><h2 class="section-heading">Pembahasan soal</h2>'+r.items.map((item,j)=>{
    const q=byId(item.id).questions[item.i], lang=byId(item.id).baseId==='lbi'?' lang="en"':'';
    return '<details><summary>Soal '+(j+1)+' · '+(q.answer===item.choice?'Benar':'Belum tepat')+'</summary>'+(q.passage?'<div class="passage"'+lang+'>'+esc(q.passage)+'</div>':'')+'<p><strong'+lang+'>'+esc(q.prompt)+'</strong></p><p>Jawabanmu: <span'+lang+'>'+esc(q.options[item.choice])+'</span></p><p>Jawaban benar: <span'+lang+'>'+esc(q.options[q.answer])+'</span></p><p>'+esc(q.explanation)+'</p></details>';
  }).join("")+'</section></div>';
}
function ongoingPractice(practice) {
  const rows = [];
  if (db.session) {
    const {mode,pos,items} = db.session;
    rows.push({title:modeTitle(mode), detail:"Soal " + (pos+1) + " dari " + items.length, route:"sesi"});
  }
  for (const {p,stop,run} of practice) {
    if (!run) continue;
    const expired = run.until && Date.now() >= run.until;
    const position = (stop.type==="kartu" ? "Kartu " : "Soal ") + (run.pos+1) + " dari " + stop.ids.length;
    const detail = [p.label, "Jalur " + p.pathNumber];
    if (stop.type==="kilat") detail.push(expired ? "Waktu habis" : stopTypes.kilat.label);
    detail.push(position);
    rows.push({title:stop.title, detail:detail.join(" · "), route:stopRoute(p,stop), expired});
  }
  if (!rows.length) return "";
  return '<section><h2 class="section-heading section-space">Latihan yang sedang berjalan</h2><div class="history">' + rows.map(row =>
    '<a class="history-entry" href="#' + esc(row.route) + '"><div><strong>' + esc(row.title) + '</strong><small>' + esc(row.detail) + '</small></div><span class="meta">' + (row.expired ? 'Lihat hasil' : 'Buka sesi') + ' ' + icon("chevron") + '</span></a>'
  ).join("") + '</div></section>';
}
function practiceResultRow({p,stop,run,result}) {
  const title = esc(p.label + " · " + stop.title);
  const date = new Date(result.at).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"});
  const body = '<div><strong>' + title + '</strong><small>' + date + '</small></div><span class="meta">' + result.score + ' / ' + result.total + ' benar';
  // Selama ulangan, tautan langkah membuka sesi aktif. Skor sebelumnya tetap tampil di riwayat.
  if (run) return '<div class="history-entry">' + body + '</span></div>';
  return '<a class="history-entry" href="#' + stopRoute(p,stop) + '">' + body + ' ' + icon("chevron") + '</span></a>';
}
function progressPage() {
  const exams=db.tryoutHistory||[];
  const lessons = aggregate(allPaths,countDone), answered=aggregate(allPaths,countAnswered);
  const practice = allPaths.flatMap(p => stopsFor(p).filter(stop => stop.ids).map(stop => {
    const id = stopId(p,stop), saved = db.runs?.[id];
    const run = Number.isInteger(saved?.pos) && saved.pos >= 0 && saved.pos < stop.ids.length && Array.isArray(saved.choices) ? saved : null;
    return {p, stop, run, result:db.stops?.[id]};
  }));
  const sets = practice.filter(entry => entry.result).sort((a,b) => b.result.at - a.result.at);
  const setAnswers=sets.reduce((sum,x)=>sum+x.result.choices.filter(c=>c!==null).length,0);
  const setTotal=practice.reduce((sum,{stop}) => sum + stop.ids.length,0);
  const history = db.history.map(r=>'<a class="history-entry" href="#hasil/'+r.id+'"><div><strong>'+esc(modeTitle(r.mode))+'</strong><small>'+new Date(r.id).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'})+'</small></div><span class="meta">'+score(r)+' / '+r.items.length+' benar '+icon('chevron')+'</span></a>').join("") + exams.map(r=>'<a class="history-entry" href="#tryout/hasil/'+r.id+'"><div><strong>Tryout acak</strong><small>'+new Date(r.id).toLocaleDateString("id-ID")+'</small></div><span class="meta">'+tryoutCorrect(r.items)+' / '+r.items.length+' benar '+icon("chevron")+'</span></a>').join("") + paketHistoryRows() + sets.map(practiceResultRow).join("");
  return '<div class="page"><h1 class="page-title">Progres saya</h1><p class="subtext">'+(storageAvailable?"Progres belajarmu tersimpan di browser pada perangkat ini.":"Penyimpanan browser tidak tersedia. Progres hanya tersimpan selama halaman ini terbuka.")+'</p><div class="stats stats-4">'+[[aggregate(allPaths,countStopsDone)+"/"+aggregate(allPaths,countStops),"Langkah selesai"],[lessons+"/"+aggregate(allPaths,p=>p.lessons.length),"Materi selesai"],[(answered+setAnswers)+"/"+(aggregate(allPaths,p=>p.questions.length)+setTotal),"Soal di peta dijawab"],[db.history.length+exams.length+(db.paketHistory||[]).length+sets.length,"Sesi selesai"]].map(([v,l])=>'<div class="stat"><strong>'+v+'</strong><span>'+l+'</span></div>').join("")+'</div>'+ongoingPractice(practice)+'<h2 class="section-heading section-space">Progres per subtes</h2><div class="progress-list">'+subjects.map(s=>{
    const paths=pathsFor(s), done=aggregate(paths,countStopsDone), total=aggregate(paths,countStops);
    return '<a class="progress-item" href="#subtes/'+s.id+'">'+subjectIcon(s)+'<span><strong>'+esc(s.name)+'</strong><small>'+done+'/'+total+' langkah · '+paths.filter(pathDone).length+'/'+paths.length+' trofi</small></span>'+bar(done,total)+icon('chevron')+'</a>';
  }).join("")+'</div><h2 class="section-heading section-space">Riwayat latihan</h2>'+(history?'<div class="history">'+history+'</div>':'<div class="empty">Hasil dan pembahasan akan muncul setelah kamu menyelesaikan latihan pertama. <a class="text-link" href="#beranda">Buka peta belajar</a></div>')+'</div>';
}
function render(focusMain=false) {
  const [page,arg,idx] = route(), s=byId(arg), bankId=arg||"pu";
  if(page==="bank" && idx==="buku" && !Object.hasOwn(supplementSizes,bankId)){
    location.replace("#suplemen");
    return;
  }
  let html, current, title;
  // Menu Latihan sudah menyatu dengan peta belajar. Tautan lamanya tetap berfungsi.
  if(page==="latihan"||(page==="pilih-latihan"&&s)||(page==="sesi"&&!db.session)){
    history.replaceState(null,"",page==="pilih-latihan"?"#subtes/"+arg:"#beranda");render(focusMain);return;
  }
  if(lastRoute!==page){term="";filter="Semua";}lastRoute=page;
  if(page==="beranda"){html=mapPage();current="beranda";title="Peta belajar";}
  else if(page==="materi"){html=catalog(false);current="materi";title="Semua jalur";}
  else if(page==="titik"&&currentStop()){const {p,stop}=currentStop();html=stopPage(p,stop);current="beranda";title=stop.title;}
  else if(page==="subtes"&&s){html=subjectPage(s);current="materi";title=s.name;}
  else if(page==="baca"&&s&&/^\d+$/.test(idx)&&s.lessons[Number(idx)]){html=readPage(s,Number(idx));current="materi";title=s.lessons[Number(idx)].title;}
  else if(page==="tryout"){html=tryoutPage();current="tryout";title="Tryout";}
  else if(page==="video"){html=videoPage();current="video";title="Video belajar";}
  else if(page==="suplemen"){html=supplementPage();current="beranda";title="Latihan TPS Eduka System";}
  else if(page==="bank"&&Object.hasOwn(bankSizes,bankId)){html=bankPage(bankId,idx);current="beranda";title="Bank soal "+bankName(bankId);}
  else if(page==="mulai"&&(s||arg==="campuran")){html=startPage(arg);current="beranda";title=modeTitle(arg);}
  else if(page==="sesi"){html=sessionPage();current="beranda";title="Latihan soal";}
  else if(page==="progres"){html=progressPage();current="progres";title="Progres saya";}
  else if(page==="hasil"&&db.history.some(r=>String(r.id)===arg)){html=resultsPage(db.history.find(r=>String(r.id)===arg));current="beranda";title="Hasil latihan";}
  else {html='<section class="page"><h1 class="page-title">Halaman tidak ditemukan</h1><div class="actions">'+btn("Kembali ke beranda","beranda",true)+'</div></section>';current="";title="Halaman tidak ditemukan";}
  main.innerHTML=html;updateGrid();if(page==="bank"&&Object.hasOwn(bankSizes,bankId))openBank(bankId,idx);activeNav(current==="materi"?"beranda":current);document.title=title+" · UTBK OTW";
  if(focusMain){main.focus({preventScroll:true});window.scrollTo(0,0);}
}
document.querySelectorAll("[data-icon]").forEach(el=>el.innerHTML=icon(el.dataset.icon));
document.querySelector(".skip").addEventListener("click",e=>{e.preventDefault();main.focus();});
main.addEventListener("input",e=>{if(e.target.id==="search"){term=e.target.value;updateGrid();}});
main.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b||b.disabled)return;
  if(b.hasAttribute("data-filter")){filter=b.dataset.filter;updateGrid();return;}
  if(b.hasAttribute("data-complete")){
    const [id,raw]=b.dataset.complete.split("/"),i=Number(raw),s=byId(id);
    db.done[idFor(s,i)]=true;save();nav(routeAfter(s,"materi:"+i));return;
  }
  if(b.hasAttribute("data-start")){newSession(b.dataset.start);return;}
  const ss=db.session;if(!ss)return;
  if(b.hasAttribute("data-pick")&&!ss.checked[ss.pos]){
    ss.choices[ss.pos]=Number(b.dataset.pick);save();
    main.querySelectorAll("[data-pick]").forEach(o=>o.setAttribute("aria-pressed",String(o===b)));main.querySelector("[data-check]").disabled=false;return;
  }
  if(b.hasAttribute("data-check")&&!ss.checked[ss.pos]&&Number.isInteger(ss.choices[ss.pos])){
    ss.checked[ss.pos]=true;const item=ss.items[ss.pos];db.answered[item.id+":"+item.i]=true;save();render();main.querySelector("[data-next]").focus({preventScroll:true});return;
  }
  if(b.hasAttribute("data-next")&&ss.checked[ss.pos]){
    if(ss.pos+1===ss.items.length){finishSession();return;}
    ss.pos++;save();render(true);
  }
});
window.addEventListener("hashchange",event=>{
  const previous = new URL(event.oldURL).hash.slice(1).split("/")[0] || "beranda";
  const onMap = previous==="beranda" && route()[0]==="beranda" && route().length>1;
  if(!onMap){render(true);return;}
  const chooser=main.querySelector(".map-chooser");
  const arrow=document.activeElement?.closest(".map-switch");
  const keepChoosing=chooser?.open && !arrow && (chooser.dataset.subject!==route()[1] || document.activeElement?.matches(".subject-choice"));
  const direction=arrow?.matches(":first-child") ? ":first-child" : ":last-child";
  render();
  if(keepChoosing){
    const nextChooser=main.querySelector(".map-chooser");
    nextChooser.open=true;
    nextChooser.querySelector('.subject-choice[aria-current="true"]').focus();
    return;
  }
  const target=arrow && main.querySelector(".map-switch"+direction+":not(:disabled)");
  (target || main.querySelector(".map-heading h1")).focus();
});
render();
