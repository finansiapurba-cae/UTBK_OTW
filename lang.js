"use strict";

// Pilihan bahasa. Semua berkas lain tetap menulis teks dalam bahasa Indonesia.
// Saat pengguna memilih English, berkas ini mengganti teks yang sudah tampil memakai kamus lang/en.json.
// Teks yang belum ada di kamus tetap tampil dalam bahasa Indonesia. Untuk melihat daftarnya, pilih English,
// buka halamannya, lalu jalankan utbkLang.missing() di konsol browser.
window.utbkLang = (() => {
  const VERSION = "2";
  const KEY = "utbk-otw-bahasa";
  const root = document.documentElement;
  const ATTRS = ["aria-label", "title", "placeholder"];
  // Bagian soal di bank dan peta hanya diterjemahkan jika seluruh isinya ada di kamus, supaya bahasanya tidak campur.
  const PARTS = ".passage,.bank-question,.options,.bank-statements";
  // Nama pengguna dan soal paket tryout tidak diterjemahkan.
  const KEEP = "script,style,#profile-initial,.letter,.paket .passage,.paket .question,.paket .options,.paket-options";
  const MONTHS = {Jan:"Jan", Feb:"Feb", Mar:"Mar", Apr:"Apr", Mei:"May", Jun:"Jun", Jul:"Jul", Agu:"Aug", Agt:"Aug", Sep:"Sep", Okt:"Oct", Nov:"Nov", Des:"Dec"};
  const seen = new WeakMap();
  const cache = new Map();
  const missing = new Set();
  const marks = new Map();
  const whole = new WeakMap();
  let current = "id";
  let words = null;
  let templates = [];
  let loading;

  function saved() {
    try {return localStorage.getItem(KEY) === "en" ? "en" : "id";} catch {return "id";}
  }
  const number = value => value.replace(/[.,]/g, c => c === "." ? "," : ".");
  const numbers = value => value.replace(/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+,\d+/g, number);
  const wordy = value => /\p{L}{2}/u.test(value);

  // {n1} hanya cocok dengan angka. {t1} cocok dengan teks apa pun, yang lalu ikut diterjemahkan.
  function template(source, target) {
    const names = [];
    const pattern = source.split(/(\{[nt]\d\})/).map(part => {
      if (!/^\{[nt]\d\}$/.test(part)) return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      names.push(part);
      return part[1] === "n" ? "(\\d[\\d.,]*)" : "(.+?)";
    }).join("");
    return {names, target, test:new RegExp("^" + pattern + "$", "s"), size:source.replace(/\{[nt]\d\}/g, "").length};
  }
  function load() {
    loading ||= fetch("./lang/en.json?v=" + VERSION).then(response => {
      if (!response.ok) throw new Error(response.status);
      return response.json();
    }).then(data => {
      words = new Map(Object.entries(data.exact));
      templates = Object.entries(data.templates).map(([a, b]) => template(a, b)).sort((a, b) => b.size - a.size);
    }).catch(error => {loading = null; throw error;});
    return loading;
  }
  function lookup(text) {
    if (words.has(text)) return words.get(text);
    const date = text.match(/^(\d{1,2}) ([A-Z][a-z]{2})[a-z]* (\d{4})(?:(?:,| pukul) (\d{2})[.:](\d{2}))?$/);
    if (date && MONTHS[date[2]]) return date[1] + " " + MONTHS[date[2]] + " " + date[3] + (date[4] ? ", " + date[4] + ":" + date[5] : "");
    // Label gabungan seperti "Peta · Bilangan" diterjemahkan per bagian.
    const parts = text.includes(" · ") && text.split(" · "), pieces = parts && parts.map(translate);
    if (parts && pieces.every(piece => piece !== null)) return pieces.join(" · ");
    for (const {names, target, test} of templates) {
      const found = text.match(test);
      if (!found) continue;
      const values = {};
      names.forEach((name, i) => {values[name] = name[1] === "n" ? number(found[i + 1]) : translate(found[i + 1]) ?? found[i + 1];});
      const count = names.find(name => name[1] === "n");
      return target.replace(/\{[nt]\d\}/g, name => values[name]).replaceAll("(s)", count && values[count] === "1" ? "" : "s");
    }
    // Huruf pilihan di depan jawaban, misalnya "B. Kopi" atau "C: Bukan urutan".
    const option = text.match(/^([A-E][.:] )(.+)$/s), rest = option && translate(option[2]);
    if (rest) return option[1] + rest;
    if (parts && pieces.some(piece => piece !== null)) return pieces.map((piece, i) => piece ?? parts[i]).join(" · ");
    return null;
  }
  function translate(text) {
    if (!cache.has(text)) cache.set(text, lookup(text));
    return cache.get(text);
  }
  // Soal dianggap siap jika semua teksnya ada di kamus. Bacaan dan pilihan ikut pertanyaannya.
  function ready(part) {
    if (!whole.has(part)) {
      const texts = document.createTreeWalker(part, NodeFilter.SHOW_TEXT), question = part.closest(".bank-card").querySelector(".bank-question");
      let found = part === question || Boolean(question) && ready(question);
      while (found && texts.nextNode()) {
        const text = texts.currentNode.nodeValue.trim();
        if (wordy(text) && !texts.currentNode.parentElement.closest(".letter")) found = translate(text) !== null;
      }
      whole.set(part, found);
    }
    return whole.get(part);
  }
  // Rumus memecah angka desimal menjadi tiga bagian: 3 , 25. Koordinat seperti (3,6) tidak diubah.
  function decimalMark(node) {
    const mark = node.parentElement, [before, after] = [mark.previousElementSibling, mark.nextElementSibling];
    return mark.localName === "mo" && before?.localName === "mn" && after?.localName === "mn" &&
      !(before.previousElementSibling?.textContent === "(" && after.nextElementSibling?.textContent === ")");
  }
  function english(value, node) {
    const text = value.trim();
    if (!text) return value;
    const out = translate(text);
    if (out !== null) return value.replace(text, () => out);
    if (wordy(text)) {missing.add(text); return value;}
    const question = node.nodeType === Node.TEXT_NODE && node.parentElement.closest(".bank-card")?.querySelector(".bank-question");
    if (!question || !ready(question)) return value;
    return text === "," && decimalMark(node) ? value.replace(",", ".") : numbers(value);
  }
  // Menandai bagian yang tetap berbahasa Indonesia, supaya pembaca layar melafalkannya dengan benar.
  function mark(element, code) {
    const holder = element.closest("[lang]");
    if (!holder || holder.lang === code || (code === "id" && holder !== root && !marks.has(holder))) return;
    if (!marks.has(element)) marks.set(element, element.getAttribute("lang"));
    element.lang = code;
  }
  function unmark() {
    for (const [element, code] of marks) code === null ? element.removeAttribute("lang") : element.setAttribute("lang", code);
    marks.clear();
  }

  // Teks asli disimpan supaya halaman bisa kembali ke bahasa Indonesia tanpa dimuat ulang.
  function swap(node, name, now) {
    let record = seen.get(node);
    if (!record) seen.set(node, record = {});
    const last = record[name];
    const source = last && last.shown === now ? last.source : now;
    const shown = current === "en" ? english(source, node) : source;
    record[name] = {source, shown};
    return shown;
  }
  function doText(node) {
    if (current === "id" && !seen.has(node)) return;
    const parent = node.parentElement;
    if (!parent) return;
    // "Pelajar" adalah nama bawaan. Nama yang diisi pengguna dibiarkan.
    if (parent.id === "profile-label" && node.nodeValue !== "Pelajar" && !seen.has(node)) return;
    const kept = parent.closest(KEEP);
    if (kept) {
      if (current === "en" && kept.closest(".paket")) mark(kept, "id");
      return;
    }
    const card = parent.closest(".bank-card"), part = card && parent.closest(PARTS);
    // Kata yang sedang dibahas ditulis miring, misalnya "kata <i>dan</i>", jadi tidak diterjemahkan.
    if (card && parent.localName === "i" && !/\s/.test(node.nodeValue.trim())) return;
    if (current === "en" && part && !ready(part)) {mark(part, "id"); return;}
    const shown = swap(node, "text", node.nodeValue);
    if (current === "en" && wordy(shown)) mark(parent, translate(seen.get(node).text.source.trim()) === null ? "id" : "en");
    if (shown !== node.nodeValue) node.nodeValue = shown;
  }
  function doAttrs(element) {
    if (current === "id" && !seen.has(element)) return;
    for (const name of ATTRS) {
      const now = element.getAttribute(name);
      if (now === null || element.closest(KEEP)) continue;
      const shown = swap(element, name, now);
      if (shown !== now) element.setAttribute(name, shown);
    }
  }
  function walk(node) {
    if (node.nodeType === Node.TEXT_NODE) {doText(node); return;}
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    doAttrs(node);
    node.querySelectorAll("[" + ATTRS.join("],[") + "]").forEach(doAttrs);
    const texts = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) doText(texts.currentNode);
  }
  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === "childList") change.addedNodes.forEach(walk);
      else if (change.type === "characterData") doText(change.target);
      else doAttrs(change.target);
    }
  });

  function show(next) {
    current = next;
    unmark();
    root.lang = next;
    walk(root);
    observer.disconnect();
    if (next === "en") observer.observe(root, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS});
    root.classList.remove("lang-wait");
    document.querySelectorAll("[data-lang]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.lang === next)));
  }
  async function choose(next) {
    try {localStorage.setItem(KEY, next);} catch {}
    try {
      if (next === "en") await load();
      if (next === "en" || current === "en") show(next);
    } catch {
      show("id");
      document.querySelector(".lang-switch")?.setAttribute("title", "English gagal dimuat. Periksa koneksimu, lalu coba lagi.");
    }
  }

  if (saved() === "en") {
    // Tahan tampilan sebentar supaya teks Indonesia tidak berkedip sebelum kamus siap.
    root.classList.add("lang-wait");
    setTimeout(() => root.classList.remove("lang-wait"), 2500);
    load().catch(() => {});
  }
  document.addEventListener("DOMContentLoaded", () => {
    document.addEventListener("click", event => {
      const button = event.target.closest("[data-lang]");
      if (button) choose(button.dataset.lang);
    });
    if (saved() === "en") choose("en");
  });
  return {
    get now() {return current;},
    // Dipakai pencarian, supaya kata Inggris juga ditemukan.
    text: value => current === "en" ? translate(value) ?? value : value,
    missing: () => [...missing]
  };
})();
