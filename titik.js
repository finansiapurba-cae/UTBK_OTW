"use strict";

// Langkah di peta belajar: materi, video, set soal, kartu, tantangan waktu, kuis, dan trofi.
// Urutannya ada di rute.js. Berkas ini menampilkan video dan set soal, serta menghitung progres jalur.
const SPRINT_SECONDS = 60;
const stopTypes = {
  materi:{label:"Materi", icon:"book", tap:"Buka materi", again:"Baca ulang"},
  video:{label:"Video", icon:"play", tap:"Tonton video", again:"Tonton lagi"},
  soal:{label:"Latihan soal", icon:"write", tap:"Kerjakan soal", again:"Lihat hasil"},
  kilat:{label:"Tantangan waktu", icon:"clock", tap:"Mulai tantangan", again:"Lihat hasil"},
  kartu:{label:"Kartu soal", icon:"stack", tap:"Buka kartu", again:"Lihat hasil"},
  kuis:{label:"Kuis jalur", icon:"quiz", tap:"Buka kuis", again:"Lihat hasil"},
  trofi:{label:"Trofi", icon:"cap", tap:"Lihat hasil", again:"Lihat hasil"}
};
const stopCache = new Map();
let stopTimer;

function stopsFor(p) {
  if (!stopCache.has(p.id)) {
    const list = window.UTBK_ROUTES[p.id].map(item => {
      if (typeof item !== "string") return item;
      const [type,value] = item.split(":");
      if (type === "materi") return {key:item, type, lesson:Number(value), title:p.lessons[value].title};
      if (type === "video") return {key:item, type, video:value, title:studyVideos.find(v => v.file===value).title};
      return {key:"kuis", type:"kuis", title:"Kuis " + p.pathTitle};
    });
    stopCache.set(p.id, [...list, {key:"trofi", type:"trofi", title:"Trofi jalur"}]);
  }
  return stopCache.get(p.id);
}
function stopId(p,stop) {return p.id + "/" + stop.key;}
function stopDone(p,stop) {
  if (stop.type === "materi") return Boolean(db.done[idFor(p,stop.lesson)]);
  if (stop.type === "kuis") return db.history.some(r => r.mode === p.id);
  if (stop.type === "trofi") return Boolean(db.trophies?.[p.id]) || stopsFor(p).every(s => s===stop || stopDone(p,s));
  return Boolean(db.stops?.[stopId(p,stop)]);
}
function pathDone(p) {return stopDone(p, stopsFor(p).at(-1));}
// Trofi tidak dihitung sebagai langkah, karena didapat setelah langkah lain selesai.
function countStops(p) {return stopsFor(p).length - 1;}
function countStopsDone(p) {return stopsFor(p).filter(s => s.type!=="trofi" && stopDone(p,s)).length;}
function stopRoute(p,stop) {
  if (stop.type === "materi") return "baca/" + p.id + "/" + stop.lesson;
  if (stop.type === "kuis" || stop.type === "trofi") {
    const result = db.history.find(r => r.mode === p.id);
    return result ? "hasil/" + result.id : stop.type==="kuis" ? "mulai/" + p.id : "progres";
  }
  return "titik/" + p.id + "/" + stop.key;
}
function afterStop(p,key) {
  const list = stopsFor(p);
  return list[list.findIndex(s => s.key===key) + 1];
}
// Setelah satu langkah, buka langkah berikutnya. Trofi dilihat di peta.
function routeAfter(p,key) {
  const next = afterStop(p,key);
  return next.type === "trofi" ? pathMapLink(p) : stopRoute(p,next);
}
function stopMeta(p,stop) {
  if (stop.type === "video") return studyVideos.find(v => v.file===stop.video).time;
  if (stop.type === "kuis") return p.questions.length + " soal";
  if (stop.ids) return stop.ids.length + (stop.type==="kartu" ? " kartu" : " soal");
  return "";
}
function stopList(p) {
  return '<ol class="stop-list">' + stopsFor(p).filter(s => s.type!=="trofi").map(stop => {
    const type = stopTypes[stop.type], done = stopDone(p,stop), result = db.stops?.[stopId(p,stop)], meta = stopMeta(p,stop);
    return '<li><a class="lesson-link stop-' + stop.type + '" href="#' + stopRoute(p,stop) + '"><span class="num">' + icon(done?"check":type.icon) + '</span><span class="stop-copy"><small>' + type.label + (meta?" · "+meta:"") + '</small><strong' + (p.baseId==="lbi"&&stop.ids?' lang="en"':'') + '>' + esc(stop.title) + '</strong></span><span class="trail">' + (done?'<small>' + (result?.total ? result.score + "/" + result.total + " benar" : "Selesai") + '</small>':'') + icon("chevron") + '</span></a></li>';
  }).join("") + '</ol>';
}
function extraPractice() {
  const cards = [
    ["mulai/campuran","play","Latihan campuran","Satu soal acak dari setiap subtes."],
    ["bank/pu","stack","Bank soal",bankTotal.toLocaleString("id-ID") + " soal dengan solusi dan rujukan."],
    ["suplemen","book","Latihan TPS Eduka System",supplementTotal + " soal adaptasi dari buku."]
  ];
  return '<section class="extra-practice"><h2 class="section-heading">Mau soal lebih banyak?</h2><div class="extra-grid">' + cards.map(([link,symbol,title,text]) =>
    '<a href="#' + link + '">' + icon(symbol) + '<span><b>' + title + '</b><small>' + text + '</small></span></a>').join("") + '</div></section>';
}

function stopButton(text,action,primary=false,extra="") {
  return '<button type="button" class="btn' + (primary?' primary':'') + '" data-stop="' + action + '"' + extra + '>' + text + '</button>';
}
function stopNext(p,stop,primary=true) {
  const next = afterStop(p,stop.key);
  return btn(next.type==="trofi" ? "Kembali ke peta" : "Lanjut: " + stopTypes[next.type].label.toLowerCase(), routeAfter(p,stop.key), primary);
}
function currentStop() {
  const [page,id,key] = route(), p = page==="titik" ? byId(id) : null;
  const stop = p && stopsFor(p).find(s => s.key===key && (s.ids || s.type==="video"));
  return stop ? {p,stop} : null;
}
function stopRows(p,stop) {
  const rows = bankCache[p.baseId];
  return rows && stop.ids.map(id => rows.find(x => x.id===id)).filter(Boolean);
}
function stopHead(p,stop,position="") {
  return '<div class="quiz-head"><p class="kicker">' + stopTypes[stop.type].label + ' · ' + esc(p.pathTitle) + '</p>' + position + '</div>';
}
function stopLang(p,x) {return p.baseId==="lbi" && ["curated","buku"].includes(x.kind) ? ' lang="en"' : '';}
function stopQuestion(p,x) {
  const lang = stopLang(p,x);
  return '<div class="bank-label"><span class="chip bank-' + x.kind + '">' + bankKinds[x.kind][0] + '</span><span>' + (x.year ? x.year + ' · ' : '') + x.topic + '</span></div>' +
    (x.stim?'<div class="passage"' + lang + '>' + x.stim + '</div>':'') + '<p class="bank-reference"><b>Rujukan:</b> ' + x.ref + '</p><div class="bank-question"' + lang + '>' + x.q + '</div>';
}
function stopExamPaperLink(x) {
  if (x.kind !== "past" || !x.url) return "";
  return '<p class="bank-reference"><a class="text-link" href="' + x.url + '" target="_blank" rel="noopener noreferrer">Buka naskah</a></p>';
}
function stopCorrect(stop,x,choice) {return stop.type==="kartu" ? choice===true : choice===x.key;}
// Naskah menulis huruf pilihan, padahal kartu tidak menampilkan pilihannya.
function cardAnswer(x) {return x.ans.replace(/^[A-E]\. /,"");}

function videoStop(p,stop) {
  const i = studyVideos.findIndex(v => v.file===stop.video), next = afterStop(p,stop.key);
  return '<div class="page-narrow video-page">' + back("Peta · "+p.pathTitle,pathMapLink(p)) +
    videoCard(studyVideos[i],i,'<button type="button" class="btn primary" data-stop="watched">' + icon("check") + (stopDone(p,stop)?"Lanjut":"Tandai selesai &amp; lanjut") + (next.type==="trofi"?"":": " + stopTypes[next.type].label.toLowerCase()) + '</button>') + '</div>';
}
function stopIntro(p,stop) {
  const n = stop.ids.length;
  return '<div class="page-narrow">' + back("Peta · "+p.pathTitle,pathMapLink(p)) + '<section class="sheet">' + stopHead(p,stop) + '<h1 class="page-title">' + esc(stop.title) + '</h1><p class="reader">Jawab ' + n + ' soal dalam ' + n*SPRINT_SECONDS/60 + ' menit. Pembahasannya terbuka setelah selesai atau saat waktunya habis.</p><div class="actions">' + stopButton(icon("clock")+"Mulai sekarang","start",true) + '</div></section></div>';
}
function stopWaiting(p,stop,failed) {
  return '<div class="page-narrow">' + back("Peta · "+p.pathTitle,pathMapLink(p)) + '<section class="sheet"><h1 class="page-title">' + esc(stop.title) + '</h1><p class="reader" role="status">' + (failed?"Soal gagal dimuat. Periksa koneksimu, lalu coba lagi.":"Memuat soal…") + '</p>' + (failed?'<div class="actions">' + stopButton("Coba lagi","reload",true) + '</div>':'') + '</section></div>';
}
function stopRun(p,stop) {
  return db.runs?.[stopId(p,stop)] || {pos:0, choices:[], checked:false};
}
function stopSession(p,stop,rows) {
  const run = stopRun(p,stop), x = rows[run.pos], choice = run.choices[run.pos], last = run.pos===rows.length-1;
  let body, actions;
  if (stop.type === "kartu") {
    body = run.checked ? '<div class="bank-solution" role="status"><p class="bank-key">Jawaban: ' + cardAnswer(x) + '</p>' + x.steps.map(s => '<p>' + s + '</p>').join("") + (x.note?'<p class="bank-note"><b>Catatan:</b> ' + x.note + '</p>':'') + stopExamPaperLink(x) + '</div><p class="card-check">Jawabanmu tadi bagaimana?</p>' : '<p class="subtext">Pikirkan jawabannya dulu, lalu balik kartunya.</p>';
    actions = run.checked ? stopButton(icon("check")+"Aku benar","right",true) + stopButton("Belum tepat","wrong") : stopButton("Balik kartu","flip",true);
  } else {
    const show = run.checked;
    body = '<div class="options"' + stopLang(p,x) + '>' + x.opts.map(([k,text]) => '<button type="button" class="option' + (show?(k===x.key?" correct":k===choice?" wrong":""):"") + '" data-stop="pick" data-key="' + k + '" aria-pressed="' + (choice===k) + '"' + (show?" disabled":"") + '><span class="letter">' + k + '</span><span>' + text + '</span></button>').join("") + '</div>' +
      (show?'<div class="bank-solution" role="status"' + stopLang(p,x) + '>' + bankSolution(x,[choice]) + stopExamPaperLink(x) + '</div>':'');
    const next = stopButton(last?"Lihat hasil":"Soal berikutnya","next",true, choice?"":" disabled");
    actions = stop.type==="kilat" ? next + stopButton("Lewati","skip") : show ? next : stopButton("Periksa jawaban","check",true,choice?"":" disabled");
  }
  const clock = stop.type==="kilat" ? '<strong class="tryout-clock">Sisa waktu <span data-stop-clock role="timer">' + tryoutTime((run.until-Date.now())/1000) + '</span></strong>' : '';
  return '<div class="page-narrow">' + back("Peta · "+p.pathTitle,pathMapLink(p)) + '<section class="sheet bank-card">' + stopHead(p,stop,clock) + '<h1 class="stop-title">' + esc(stop.title) + ' <small>' + (run.pos+1) + ' dari ' + rows.length + '</small></h1><div class="quiz-progress">' + bar(run.pos+(run.checked?1:0),rows.length) + '</div>' + stopQuestion(p,x) + body + '<div class="actions">' + actions + '</div></section></div>';
}
function stopResult(p,stop,rows) {
  const result = db.stops[stopId(p,stop)];
  const review = rows.map((x,i) => {
    const choice = result.choices[i], good = stopCorrect(stop,x,choice), state = choice==null?"Kosong":good?"Benar":"Belum tepat";
    const picked = stop.type!=="kartu" && choice ? '<p>Jawabanmu: ' + choice + '. ' + x.opts.find(o => o[0]===choice)?.[1] + '</p>' : '';
    const solution = stop.type==="kartu" ? '<p class="bank-key">Jawaban: ' + cardAnswer(x) + '</p>' + x.steps.map(s => '<p>' + s + '</p>').join("") : bankSolution(x,[]);
    return '<details class="bank-card"><summary>Soal ' + (i+1) + ' · ' + state + '</summary>' + stopQuestion(p,x) + '<div' + stopLang(p,x) + '>' + picked + '<div class="bank-solution">' + solution + '</div></div></details>';
  }).join("");
  return '<div class="page-narrow">' + back("Peta · "+p.pathTitle,pathMapLink(p)) + '<section class="sheet">' + stopHead(p,stop) + '<h1 class="page-title">' + esc(stop.title) + '</h1><div class="score">' + result.score + ' / ' + result.total + '</div><p class="subtext">jawaban benar' + (result.expired?" · waktu habis":"") + (result.best>result.score?" · nilai terbaik " + result.best:"") + '</p><div class="actions">' + stopNext(p,stop) + stopButton("Ulangi","again") + (afterStop(p,stop.key).type==="trofi"?"":btn("Kembali ke peta",pathMapLink(p))) + '</div></section><section class="review section-space"><h2 class="section-heading">Pembahasan soal</h2>' + review + '</section></div>';
}
function finishStop(p,stop,rows,expired=false) {
  const id = stopId(p,stop), choices = rows.map((_,i) => db.runs[id].choices[i] ?? null), old = db.stops?.[id];
  const score = rows.filter((x,i) => stopCorrect(stop,x,choices[i])).length;
  db.stops = {...db.stops, [id]:{score, total:rows.length, best:Math.max(score,old?.best||0), choices, expired, at:Date.now()}};
  delete db.runs[id];
  clearInterval(stopTimer);
  save();
}
function stopTick() {
  const now = currentStop(), run = now && db.runs?.[stopId(now.p,now.stop)];
  if (!run?.until) {clearInterval(stopTimer);return;}
  if (Date.now() >= run.until) {render(true);return;}
  const clock = document.querySelector("[data-stop-clock]");
  if (clock) clock.textContent = tryoutTime((run.until-Date.now())/1000);
}
function stopPage(p,stop) {
  clearInterval(stopTimer);
  if (stop.type === "video") return videoStop(p,stop);
  const rows = stopRows(p,stop), id = stopId(p,stop);
  if (!rows) {
    const wanted = location.hash;
    loadBank(p.baseId).then(() => {if (location.hash===wanted) render();}, () => {
      if (location.hash===wanted) main.innerHTML = stopWaiting(p,stop,true);
    });
    return stopWaiting(p,stop,false);
  }
  const run = db.runs?.[id];
  if (run?.until && Date.now() >= run.until) finishStop(p,stop,rows,true);
  else if (run) {
    if (run.until) stopTimer = setInterval(stopTick,350);
    return stopSession(p,stop,rows);
  }
  if (db.stops?.[id]) return stopResult(p,stop,rows);
  return stop.type==="kilat" ? stopIntro(p,stop) : stopSession(p,stop,rows);
}
document.addEventListener("click",event => {
  const button = event.target.closest("button[data-stop]"), now = button && currentStop();
  if (!now || button.disabled) return;
  const {p,stop} = now, id = stopId(p,stop), action = button.dataset.stop;
  if (action === "reload") {render();return;}
  if (action === "watched") {
    db.stops = {...db.stops, [id]:{at:Date.now()}};
    save();nav(routeAfter(p,stop.key));return;
  }
  const rows = stopRows(p,stop);
  if (!rows) return;
  if (action === "start" || action === "again") {
    db.runs = {...db.runs, [id]:{pos:0, choices:[], checked:false, ...(stop.type==="kilat"?{until:Date.now()+rows.length*SPRINT_SECONDS*1000}:{})}};
    save();render(true);return;
  }
  const run = stopRun(p,stop);
  if (run.until && Date.now() >= run.until) {render(true);return;}
  db.runs = {...db.runs, [id]:run};
  if (action === "pick") {
    run.choices[run.pos] = button.dataset.key;
    save();
    document.querySelectorAll('[data-stop="pick"]').forEach(b => b.setAttribute("aria-pressed",String(b===button)));
    document.querySelector('[data-stop="check"],[data-stop="next"]').disabled = false;
    return;
  }
  if (action === "check" || action === "flip") {
    run.checked = true;
    save();render();
    document.querySelector('[data-stop="next"],[data-stop="right"]')?.focus({preventScroll:true});
    return;
  }
  if (action === "right" || action === "wrong") run.choices[run.pos] = action==="right";
  if (action === "skip") run.choices[run.pos] = null;
  if (run.pos+1 === rows.length) finishStop(p,stop,rows);
  else {run.pos++;run.checked = false;save();}
  render(true);
});
