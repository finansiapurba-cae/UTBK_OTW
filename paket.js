"use strict";

const PAKET_COUNT = 100;
const paketFormat = {
  version: "70-v1",
  minutes: 85,
  parts: {pu:10, ppu:10, pbm:10, pk:10, lip:10, lbi:10, pm:10}
};
const {minutes: PAKET_MINUTES, parts: paketParts} = paketFormat;
const PAKET_SIZE = Object.values(paketParts).reduce((a,b)=>a+b,0);
const paketCache = {};
let paketError = 0;
let paketTimer;
let paketConfirm = false;

function paketLoad(n) {
  if (paketCache[n]) return;
  const wanted = location.hash;
  fetch("./paket/" + n + ".json?v=" + encodeURIComponent(paketFormat.version)).then(async response => {
    if (!response.ok) throw new Error(response.status);
    const items = await response.json();
    if (!Array.isArray(items) || items.length !== PAKET_SIZE) throw new Error("Isi paket belum lengkap");
    return items;
  }).then(items => {paketCache[n] = items; paketError = 0;}, () => {paketError = n;}).then(() => {
    if (location.hash === wanted) render();
  });
}
function paketCorrect(items, choices) {return items.filter((q,i) => q.a === choices[i]).length;}
// Saved attempts have one choice slot per question, even for unanswered questions.
function paketAttemptSize(r) {return r.choices?.length || r.size || 9;}
function paketAttemptItems(r) {return paketCache[r.n].slice(0,paketAttemptSize(r));}
function paketBest(n) {
  return (db.paketHistory || []).filter(r => r.n === n).reduce((best,r) =>
    !best || r.correct * paketAttemptSize(best) > best.correct * paketAttemptSize(r) ? r : best, null);
}
function paketFinish(expired) {
  const {n,start,until,choices} = db.paket;
  const items = paketAttemptItems(db.paket);
  const result = {id:start, n, start, ended:Math.min(Date.now(),until), expired, choices, size:items.length, correct:paketCorrect(items,choices)};
  db.paketHistory = [result, ...(db.paketHistory || [])];
  db.paket = null;
  paketConfirm = false;
  clearInterval(paketTimer);
  save();
  return result;
}
function paketButton(text, action, primary=false, extra="") {
  return '<button type="button" class="btn' + (primary?' primary':'') + '" data-paket="' + action + '"' + extra + '>' + esc(text) + '</button>';
}
function paketRunning() {
  return '<div class="example paket-running"><strong>Paket ' + db.paket.n + ' sedang berjalan</strong>Waktunya tetap berjalan meskipun kamu membuka halaman lain.<div class="actions">' +
    btn("Lanjutkan paket " + db.paket.n, "tryout/paket/" + db.paket.n, true, "play") + '</div></div>';
}
function paketSubjects() {
  return '<ul class="paket-subjects">' + subjects.map(s => '<li>' + subjectIcon(s) + '<span><b>' + esc(s.label) + '</b><small>' + esc(s.name) + '</small></span><em>' + paketParts[s.id] + ' soal</em></li>').join("") + '</ul>';
}
function paketHistoryRows(limit) {
  return (db.paketHistory || []).slice(0,limit).map(r => '<a class="history-entry" href="#tryout/paket/hasil/' + r.id + '"><span><strong>Tryout paket ' + r.n + '</strong><small>' +
    new Date(r.start).toLocaleString("id-ID",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) + '</small></span><span class="meta">' + r.correct + ' / ' + paketAttemptSize(r) + ' benar ' + icon("chevron") + '</span></a>').join("");
}
function paketList() {
  const best = Array.from({length:PAKET_COUNT},(_,i) => paketBest(i+1));
  const done = best.filter(b => b !== null).length;
  const next = best.indexOf(null) + 1 || 1;
  const tiles = best.map((b,i) => '<a href="#tryout/paket/' + (i+1) + '"' + (b===null?'':' class="done"') + ' aria-label="Paket ' + (i+1) + ', ' + (b===null?'belum dikerjakan':'nilai terbaik ' + b.correct + ' dari ' + paketAttemptSize(b)) + '"><b>' + (i+1) + '</b><small>' + (b===null?'Belum':b.correct + '/' + paketAttemptSize(b)) + '</small></a>').join("");
  const history = paketHistoryRows(5);
  return '<div class="page"><h1 class="page-title">Paket tryout UTBK</h1><p class="subtext">' + PAKET_COUNT + ' paket latihan. Setiap paket berisi ' + PAKET_SIZE + ' soal dari 7 subtes. Waktu pengerjaannya ' + PAKET_MINUTES + ' menit.</p>' +
    '<section class="sheet paket-intro"><div class="line-head"><h2 class="section-heading">Isi setiap paket</h2><span class="meta">' + done + ' dari ' + PAKET_COUNT + ' paket selesai</span></div>' + bar(done,PAKET_COUNT) + paketSubjects() +
    (db.paket ? paketRunning() : '<div class="actions">' + btn((done?"Lanjut ke paket ":"Mulai dari paket ") + next, "tryout/paket/" + next, true, "play") + '</div>') + '</section>' +
    '<h2 class="section-heading section-space">Pilih paket</h2><div class="paket-grid">' + tiles + '</div>' +
    '<section class="mixed"><div><p class="kicker">7 soal · 10 menit</p><h2>Tryout acak</h2><p>Satu soal acak dari jalur belajar setiap subtes.</p></div>' + (db.tryout ? btn("Lanjutkan tryout acak","tryout/acak",true,"play") : btn("Buka tryout acak","tryout/acak",false,"play")) + '</section>' +
    (history ? '<section class="section-space"><h2 class="section-heading">Paket terakhir</h2><div class="history">' + history + '</div></section>' : '') +
    '<p class="paket-source">Soal paket adalah soal latihan, bukan soal UTBK asli. Sebagian besar ditulis oleh AI dan belum diperiksa guru, jadi soal atau kuncinya mungkin masih ada yang keliru. Sebagian lain disesuaikan dari <a href="https://github.com/wwerrss/ruang-belajar-utbk" target="_blank" rel="noopener noreferrer">Ruang Belajar UTBK</a>, berlisensi <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.id" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>, dan ditandai di pembahasannya.</p></div>';
}
function paketWaiting(n) {
  const failed = paketError === n;
  if (!failed) paketLoad(n);
  return '<div class="page-narrow">' + back("Semua paket","tryout") + '<section class="sheet"><h1 class="page-title">Paket ' + n + '</h1><p class="reader" role="status">' +
    (failed ? 'Soal gagal dimuat. Periksa koneksimu, lalu coba lagi.' : 'Memuat soal…') + '</p>' + (failed ? '<div class="actions">' + paketButton("Coba lagi","retry",true) + '</div>' : '') + '</section></div>';
}
function paketStart(n) {
  const best = paketBest(n);
  return '<div class="page-narrow">' + back("Semua paket","tryout") + '<section class="sheet"><p class="kicker">' + PAKET_SIZE + ' soal · ' + PAKET_MINUTES + ' menit</p><h1 class="page-title">Tryout paket ' + n + '</h1>' +
    '<p class="reader">Kamu bisa melewati soal dan mengubah jawaban hingga waktu habis. Pembahasan terbuka setelah selesai.' + (best===null?'':' Nilai terbaikmu ' + best.correct + ' dari ' + paketAttemptSize(best) + '.') + '</p>' + paketSubjects() +
    (db.paket ? paketRunning() : '<div class="actions">' + paketButton("Mulai paket " + n,"start",true,' data-n="' + n + '"') + '</div>') + '</section></div>';
}
function paketLang(q) {return q.s==="lbi" ? ' lang="en"' : '';}
function paketPassage(q) {return q.p ? '<div class="passage"' + paketLang(q) + '>' + q.p + '</div>' : '';}
function paketTick() {
  if (!db.paket || route()[0]!=="tryout" || Number(route()[2])!==db.paket.n) {clearInterval(paketTimer);return;}
  const seconds = (db.paket.until - Date.now()) / 1000;
  if (seconds <= 0) {nav("tryout/paket/hasil/" + paketFinish(true).id);return;}
  const clock = document.querySelector("[data-paket-clock]");
  if (clock) clock.textContent = tryoutTime(seconds);
}
function paketSession() {
  const {n,pos,choices,until} = db.paket, items = paketAttemptItems(db.paket), q = items[pos], subject = byId(q.s);
  const count = choices.filter(c => c !== null).length, last = pos === items.length-1;
  paketTimer = setInterval(paketTick,350);
  const numbers = items.map((_,i) => '<button type="button" class="btn tryout-number' + (i===pos?' primary':'') + '" data-paket="go" data-i="' + i + '" aria-label="Soal ' + (i+1) + ', ' + (choices[i]===null?'belum dijawab':'sudah dijawab') + '"' + (i===pos?' aria-current="step"':'') + '>' + (i+1) + (choices[i]===null?'':' ✓') + '</button>').join("");
  const options = q.o.map((o,i) => '<button type="button" class="option" data-paket="pick" data-i="' + i + '" aria-pressed="' + (choices[pos]===i) + '"><span class="letter">' + "ABCDE"[i] + '</span><span>' + o + '</span></button>').join("");
  const confirmPanel = paketConfirm ? '<div class="example" role="group" aria-label="Konfirmasi selesai"><strong>Kumpulkan jawaban sekarang?</strong>' + count + ' dari ' + items.length + ' soal terjawab. Setelah dikumpulkan, pembahasan akan terbuka.<div class="actions">' + paketButton("Kumpulkan jawaban","submit",true) + paketButton("Kembali mengerjakan","cancel") + '</div></div>' : '';
  return '<div class="page-narrow paket"><section class="sheet"><div class="quiz-head"><p class="kicker">Paket ' + n + ' · ' + esc(subject.label) + '<small>' + esc(subject.name) + '</small></p><strong class="tryout-clock">Sisa waktu <span data-paket-clock role="timer">' + tryoutTime((until-Date.now())/1000) + '</span></strong></div>' +
    '<details class="paket-jump"><summary>Soal ' + (pos+1) + ' dari ' + items.length + ' · Pilih nomor</summary><div class="actions tryout-nav" role="group" aria-label="Navigasi soal">' + numbers + '</div></details><p class="subtext">' + count + ' / ' + items.length + ' dijawab</p>' + paketPassage(q) + '<h1 class="question"' + paketLang(q) + '>' + q.q + '</h1><div class="options"' + paketLang(q) + '>' + options + '</div><div class="actions">' +
    (last?'':paketButton("Berikutnya","next",true)) + (pos?paketButton("Sebelumnya","prev"):'') + paketButton("Selesaikan paket","finish",last) + '</div>' + confirmPanel + '</section></div>';
}
function paketReview(r) {
  const items = paketAttemptItems(r), blank = r.choices.filter(c => c===null).length;
  const rows = items.map((q,i) => {
    const c = r.choices[i], lang = paketLang(q), state = c===null?"Kosong":c===q.a?"Benar":"Belum tepat";
    const answer = k => '<span' + lang + '>' + "ABCDE"[k] + '. ' + q.o[k] + '</span>';
    return '<details><summary>' + (i+1) + '. ' + esc(byId(q.s).label) + ' · ' + state + '</summary>' + paketPassage(q) + '<p><strong' + lang + '>' + q.q + '</strong></p><ol class="paket-options" type="A"' + lang + '>' + q.o.map(o => '<li>' + o + '</li>').join("") + '</ol><p>Jawabanmu: ' + (c===null?'Kosong':answer(c)) + '</p><p>Jawaban benar: ' + answer(q.a) + '</p><p>' + q.e + '</p>' +
      (q.src ? '<p class="paket-source">Disesuaikan dari <a href="' + esc(q.src.u) + '" target="_blank" rel="noopener noreferrer">' + esc(q.src.t) + '</a>, CC BY-SA 4.0.</p>' : '<p class="paket-source">Soal dan pembahasan ditulis oleh AI dan belum diperiksa guru.</p>') + '</details>';
  }).join("");
  const parts = subjects.map(s => {
    const own = items.flatMap((q,i) => q.s===s.id ? [r.choices[i]===q.a] : []);
    return '<li>' + subjectIcon(s) + '<span><b>' + esc(s.label) + '</b><small>' + esc(s.name) + '</small></span><em>' + own.filter(Boolean).length + ' / ' + own.length + '</em></li>';
  }).join("");
  return '<div class="page-narrow paket">' + back("Semua paket","tryout") + '<section class="sheet"><p class="kicker">' + (r.expired?"Waktu habis":"Paket selesai") + '</p><h1 class="page-title">Hasil paket ' + r.n + '</h1><div class="score">' + r.correct + ' / ' + items.length + '</div><p class="subtext">jawaban benar · ' + (items.length-r.correct-blank) + ' salah · ' + blank + ' kosong · ' + tryoutTime((r.ended-r.start)/1000) + '</p><ul class="paket-subjects">' + parts + '</ul><div class="actions">' +
    (r.n<PAKET_COUNT?btn("Paket " + (r.n+1),"tryout/paket/" + (r.n+1),true,"play"):'') + btn("Ulangi paket " + r.n,"tryout/paket/" + r.n) + '</div></section><section class="section-space review"><h2 class="section-heading">Pembahasan</h2>' + rows + '</section></div>';
}
function paketPage() {
  clearInterval(paketTimer);
  const [,,arg,id] = route();
  if (arg==="hasil") {
    const result = (db.paketHistory || []).find(r => String(r.id)===id);
    if (!result) return paketList();
    return paketCache[result.n] ? paketReview(result) : paketWaiting(result.n);
  }
  const n = Number(arg);
  if (!Number.isInteger(n) || n<1 || n>PAKET_COUNT) return paketList();
  if (!paketCache[n]) return paketWaiting(n);
  if (db.paket?.n !== n) return paketStart(n);
  if (Date.now() < db.paket.until) return paketSession();
  const result = paketFinish(true);
  history.replaceState(null,"","#tryout/paket/hasil/" + result.id);
  return paketReview(result);
}
document.addEventListener("click",event => {
  const button = event.target.closest("button[data-paket]");
  if (!button) return;
  const action = button.dataset.paket, i = Number(button.dataset.i), n = Number(button.dataset.n);
  if (action==="retry") paketError = 0;
  else if (action==="start") {
    if (db.paket || !paketCache[n]) return;
    const start = Date.now();
    db.paket = {n,start,until:start+PAKET_MINUTES*60*1000,pos:0,choices:paketCache[n].map(() => null)};
    paketConfirm = false;
  } else {
    if (!db.paket) return;
    if (action==="submit" || Date.now()>=db.paket.until) {nav("tryout/paket/hasil/" + paketFinish(Date.now()>=db.paket.until).id);return;}
    if (action==="pick") db.paket.choices[db.paket.pos] = i;
    if (action==="go" && Number.isInteger(i) && i>=0 && i<paketAttemptSize(db.paket)) db.paket.pos = i;
    if (action==="prev" && db.paket.pos>0) db.paket.pos--;
    if (action==="next" && db.paket.pos+1<paketAttemptSize(db.paket)) db.paket.pos++;
    paketConfirm = action==="finish";
  }
  save();
  const stay = ["pick","finish","cancel"].includes(action);
  render(!stay);
  if (action==="pick") document.querySelector('[data-paket="pick"][aria-pressed="true"]')?.focus({preventScroll:true});
  if (action==="finish") document.querySelector('[data-paket="submit"]')?.focus();
  if (action==="cancel") document.querySelector('[data-paket="finish"]')?.focus({preventScroll:true});
});
