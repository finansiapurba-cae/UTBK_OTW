"use strict";

const TRYOUT_DURATION = 10 * 60 * 1000;
let tryoutTimer;
let tryoutConfirm = false;

function tryoutTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
}

function tryoutCount(items) {
  return items.filter(item => Number.isInteger(item.choice)).length;
}

function tryoutCorrect(items) {
  return items.filter(item => byId(item.id).questions[item.i].answer === item.choice).length;
}

function tryoutFinish(expired) {
  const active = db.tryout;
  if (!active) return;
  const result = {
    id: active.id,
    ended: Math.min(Date.now(), active.until),
    start: active.start,
    expired,
    items: active.items
  };
  db.tryoutHistory = [result, ...(db.tryoutHistory || []).filter(r => r.id !== result.id)];
  for (const item of result.items) {
    if (Number.isInteger(item.choice)) db.answered[item.id + ":" + item.i] = true;
  }
  db.tryout = null;
  tryoutConfirm = false;
  clearInterval(tryoutTimer);
  save();
  return result;
}

function tryoutButton(text, action, primary = false) {
  return '<button type="button" class="btn' + (primary ? ' primary' : '') +
    '" data-tryout="' + action + '">' + esc(text) + '</button>';
}

function tryoutTick() {
  if (!db.tryout || route()[0] !== "tryout" || route()[1] !== "acak") {
    clearInterval(tryoutTimer);
    return;
  }
  const seconds = (db.tryout.until - Date.now()) / 1000;
  if (seconds <= 0) {
    const result = tryoutFinish(true);
    nav("tryout/hasil/" + result.id);
    return;
  }
  const clock = document.querySelector("[data-tryout-clock]");
  if (clock) clock.textContent = tryoutTime(seconds);
}

function tryoutReview(result) {
  const correct = tryoutCorrect(result.items);
  const blank = result.items.length - tryoutCount(result.items);
  const rows = result.items.map((item, i) => {
    const subject = byId(item.id);
    const q = subject.questions[item.i];
    const lang = subject.baseId === "lbi" ? ' lang="en"' : '';
    const state = item.choice === null ? "Kosong" : item.choice === q.answer ? "Benar" : "Belum tepat";
    return '<details><summary>' + (i + 1) + '. ' + esc(subject.name) + ' · ' + state + '</summary>' +
      (q.passage ? '<div class="passage"' + lang + '>' + esc(q.passage) + '</div>' : '') +
      '<p><strong' + lang + '>' + esc(q.prompt) + '</strong></p>' +
      '<p>Jawabanmu: ' + (item.choice === null ? 'Kosong' : '<span' + lang + '>' + esc(q.options[item.choice]) + '</span>') +
      '</p><p>Jawaban benar: <span' + lang + '>' + esc(q.options[q.answer]) + '</span></p><p>' + esc(q.explanation) + '</p></details>';
  });
  return '<div class="page-narrow">' + back("Semua tryout", "tryout/acak") +
    '<section class="sheet"><p class="kicker">' + (result.expired ? "Waktu habis" : "Sesi selesai") +
    '</p><h1 class="page-title">Hasil tryout acak</h1><div class="score">' + correct + ' / ' + result.items.length +
    '</div><p class="subtext">jawaban benar · ' + (result.items.length - correct - blank) + ' salah · ' + blank +
    ' kosong</p><p class="subtext">Waktu pengerjaan ' + tryoutTime((result.ended - result.start) / 1000) +
    '</p><div class="actions">' + btn("Kembali ke tryout acak", "tryout/acak", true) +
    '</div></section><section class="section-space review"><h2 class="section-heading">Pembahasan</h2>' + rows.join("") + '</section></div>';
}

function tryoutIntro() {
  const history = (db.tryoutHistory || []).map(r =>
    '<a class="history-entry" href="#tryout/hasil/' + r.id + '"><span><strong>Tryout acak</strong><small>' +
    new Date(r.start).toLocaleString("id-ID", {day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}) +
    '</small></span><span class="meta">' + tryoutCorrect(r.items) + ' / ' + r.items.length + ' benar ' + icon("chevron") + '</span></a>'
  ).join("");
  return '<div class="page-narrow">' + back("Semua paket", "tryout") + '<section class="sheet"><p class="kicker">7 subtes · 10 menit</p>' +
    '<h1 class="page-title">Tryout acak</h1><p class="reader">Kerjakan satu soal dari setiap subtes. Kamu bisa melewati soal dan mengubah jawaban hingga waktu habis. Pembahasan terbuka setelah sesi selesai.</p>' +
    '<div class="actions">' + tryoutButton("Mulai tryout acak","start",true) + '</div></section>' +
    (history ? '<section class="section-space"><h2 class="section-heading">Riwayat tryout</h2><div class="history">' + history + '</div></section>' : '') + '</div>';
}

function tryoutPage() {
  clearInterval(tryoutTimer);
  if (route()[1] === "paket") return paketPage();
  if (!route()[1]) return paketList();
  const expired = db.tryout && Date.now() >= db.tryout.until ? tryoutFinish(true) : null;
  if (route()[1] === "hasil") {
    const result = (db.tryoutHistory || []).find(r => String(r.id) === route()[2]);
    return result ? tryoutReview(result) : tryoutIntro();
  }
  if (expired) {
    history.replaceState(null, "", "#tryout/hasil/" + expired.id);
    return tryoutReview(expired);
  }
  const active = db.tryout;
  if (!active) return tryoutIntro();
  tryoutTimer = setInterval(tryoutTick, 350);
  const item = active.items[active.pos];
  const subject = byId(item.id);
  const q = subject.questions[item.i];
  const lang = subject.baseId === "lbi" ? ' lang="en"' : '';
  const count = tryoutCount(active.items);
  const numbers = active.items.map((v, i) =>
    '<button type="button" class="btn tryout-number' + (i === active.pos ? ' primary' : '') +
    '" data-tryout="go" data-i="' + i + '" aria-label="Soal ' + (i + 1) + ', ' + (v.choice === null ? 'belum dijawab' : 'sudah dijawab') +
    '"' + (i === active.pos ? ' aria-current="step"' : '') + '>' + (i + 1) + (v.choice !== null ? ' ✓' : '') + '</button>'
  ).join("");
  const options = q.options.map((o, i) =>
    '<button type="button" class="option" data-tryout="pick" data-i="' + i + '" aria-pressed="' + (item.choice === i) +
    '"><span class="letter">' + letters[i] + '</span><span>' + esc(o) + '</span></button>'
  ).join("");
  const next = active.pos < active.items.length - 1 ? tryoutButton("Berikutnya", "next", true) : '';
  const prev = active.pos > 0 ? tryoutButton("Sebelumnya", "prev") : '';
  const finishPanel = tryoutConfirm ?
    '<div class="example" role="group" aria-label="Konfirmasi selesai"><strong>Kumpulkan jawaban sekarang?</strong>' +
      count + ' dari ' + active.items.length + ' soal terjawab. Setelah dikumpulkan, pembahasan akan terbuka.<div class="actions">' +
      tryoutButton("Kumpulkan jawaban", "submit", true) + tryoutButton("Kembali mengerjakan", "cancel") + '</div></div>' : '';
  return '<div class="page-narrow"><section class="sheet"><div class="quiz-head"><p class="kicker">Tryout acak · ' + esc(subject.name) +
    '</p><strong class="tryout-clock">Sisa waktu <span data-tryout-clock role="timer">' + tryoutTime((active.until - Date.now()) / 1000) +
    '</span></strong></div><div class="actions tryout-nav" role="group" aria-label="Navigasi soal">' + numbers + '</div><p class="subtext">' +
    count + ' / ' + active.items.length + ' dijawab</p>' + (q.passage ? '<div class="passage"' + lang + '>' + esc(q.passage) + '</div>' : '') +
    '<h1 class="question"' + lang + '>' + esc(q.prompt) + '</h1><div class="options"' + lang + '>' + options + '</div><div class="actions">' +
    prev + next + tryoutButton("Selesaikan tryout", "finish", !next) + '</div>' + finishPanel + '</section></div>';
}

document.addEventListener("click", event => {
  const button = event.target.closest("button[data-tryout]");
  if (!button || route()[0] !== "tryout") return;
  const action = button.dataset.tryout;
  if (action === "start" && !db.tryout) {
    const start = Date.now();
    db.tryout = {id: start, start, until: start + TRYOUT_DURATION, pos: 0, items: subjects.map(s => ({...sampleSubjectQuestion(s), choice:null}))};
    tryoutConfirm = false;
  } else if (db.tryout) {
    const active = db.tryout;
    if (Date.now() >= active.until || action === "submit") {
      const result = tryoutFinish(Date.now() >= active.until);
      nav("tryout/hasil/" + result.id);
      return;
    }
    const i = Number(button.dataset.i);
    if (action === "pick") active.items[active.pos].choice = i;
    if (action === "go") active.pos = i;
    if (action === "prev") active.pos = Math.max(0, active.pos - 1);
    if (action === "next") active.pos = Math.min(active.items.length - 1, active.pos + 1);
    tryoutConfirm = action === "finish";
  }
  save();
  render(action !== "pick" && action !== "finish" && action !== "cancel");
  if (action === "pick") document.querySelector('[data-tryout="pick"][aria-pressed="true"]')?.focus({preventScroll:true});
  if (action === "finish") document.querySelector('[data-tryout="submit"]')?.focus();
  if (action === "cancel") document.querySelector('[data-tryout="finish"]')?.focus({preventScroll:true});
});
