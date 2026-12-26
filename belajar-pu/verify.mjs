// Run from any directory with Node: node belajar-pu/verify.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const saved = new Map();
const context = vm.createContext({
  PU_CONTENT: [], PU_BANK: [],
  localStorage: {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value)
  }
});
for (const name of ["induktif", "deduktif", "kuantitatif", "engine"]) {
  const source = fs.readFileSync(new URL(name + ".js", import.meta.url), "utf8");
  vm.runInContext(source, context, {filename:name + ".js"});
}
const {PU, PU_CONTENT:lessons, PU_BANK:bank} = context;
const expected = new Map(lessons.map(l => [l.id, l]));
assert.equal(lessons.length, 15);
assert.equal(bank.length, 345);
assert.equal(new Set(bank.map(q => q.id)).size, bank.length);
assert.equal(new Set(bank.map(q => q.passage.trim() + "\n" + q.prompt.trim())).size, bank.length);
for (const level of [1, 2, 3]) {
  assert.equal(lessons.filter(l => l.level === level).length, 5);
}
for (const l of lessons) {
  assert.equal(l.examples.length, 2);
  assert.ok(l.examples.every(ex => ex.steps.length >= 2));
  assert.equal(bank.filter(q => q.role === "check" && q.lesson === l.id).length, 3);
}
for (const q of bank) {
  assert.ok(expected.has(q.lesson) && q.hints.length >= 2);
  if (q.type === "mc" || q.type === "multi") {
    assert.equal(q.options.length, 5);
    assert.equal(new Set(q.options).size, 5);
  }
  if (q.type !== "short") assert.equal(q.reasons.length, q.options.length);
  const answer = q.type === "short" && Array.isArray(q.answer) ? q.answer[0] : q.answer;
  assert.equal(PU.grade(q, answer), true, q.id);
}
for (let pack = 1; pack <= 10; pack++) {
  const a = PU.start("pack", {pack});
  assert.equal(a.deadline, null);
  assert.equal(a.ids.length, 30);
  for (const domain of ["Induktif", "Deduktif", "Kuantitatif"]) {
    assert.equal(bank.filter(q => q.pack === pack && expected.get(q.lesson).domain === domain).length, 10);
  }
  PU.finish();
}
const checks = PU.start("check", {lesson:lessons[0].id});
for (let i = 0; i < checks.ids.length; i++) {
  const q = PU.current();
  PU.submit(q.type === "short" && Array.isArray(q.answer) ? q.answer[0] : q.answer);
  PU.next();
}
assert.ok(PU.state().completed.includes(lessons[0].id));
const diagnostic = PU.start("diagnostic");
assert.equal(new Set(diagnostic.ids.map(id => bank.find(q => q.id === id).lesson)).size, 15);
assert.equal(diagnostic.deadline - diagnostic.started, 20 * 60 * 1000);
const backup = PU.exportData();
assert.throws(() => PU.importData("invalid"));
assert.equal(PU.exportData(), backup);
PU.importData(backup);
assert.equal(PU.active().started, diagnostic.started);
console.log("OK · 15 materi, 345 soal, 10 paket, tes awal, progres, dan cadangan.");
