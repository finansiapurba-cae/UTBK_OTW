/* Mesin belajar Penalaran Umum. Seluruh data siswa disimpan pada perangkatnya. */
(() => {
  "use strict";
  const questions = new Map(globalThis.PU_BANK.map(q => [q.id, q]));
  const lessons = new Map(globalThis.PU_CONTENT.map(l => [l.id, l]));
  const bank = [...questions.values()].filter(q => q.role === "bank");
  const storageKey = "utbk-otw.penalaran-umum.v1";
  const modes = ["diagnostic", "mini", "pack", "adaptive", "check", "review"];
  const domains = ["Induktif", "Deduktif", "Kuantitatif"];
  let memory;
  let storageOK = true;
  let unreadable = null;
  const fresh = () => ({version:1, profile:{date:"",minutes:30}, completed:[], history:[], mistakes:{}, active:null});
  const duplicate = value => value == null ? value : JSON.parse(JSON.stringify(value));
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const object = x => x !== null && typeof x === "object" && !Array.isArray(x);
  const integer = (n,min,max) => Number.isSafeInteger(n) && n>=min && n<=max;
  const ms = x => integer(x,0,8640000000000000);
  const today = (t=Date.now()) => {
    const d = new Date(t);
    return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  };
  function shift(day, amount) {
    const [y,m,d] = day.split("-").map(Number);
    return today(new Date(y,m-1,d+amount,12).getTime());
  }
  function validDay(d) {
    return typeof d==="string" && /^\d{4}-\d{2}-\d{2}$/.test(d) && d.slice(0,4)>="1900" && shift(d,0)===d;
  }
  function read() {
    if(memory) return memory;
    let raw;
    try {raw=localStorage.getItem(storageKey);} catch {storageOK=false;}
    if(raw) {
      try { memory=validate(JSON.parse(raw)); return memory; } catch {storageOK=false;unreadable=raw;}
    }
    return (memory=fresh());
  }
  function save() {
    if(unreadable!==null) {storageOK=false;return;}
    try {localStorage.setItem(storageKey,JSON.stringify(memory)); storageOK=true;}
    catch {storageOK=false;}
  }
  if(typeof addEventListener==="function") addEventListener("storage", event=>{
    if(event.key!==storageKey) return;
    try { memory=event.newValue?validate(JSON.parse(event.newValue)):fresh();unreadable=null;storageOK=true; }
    catch { unreadable=event.newValue;storageOK=false; }
  });
  function requireValue(condition,message) {
    if(!condition) throw new Error(message || "Cadangan mengandung data yang tidak valid.");
  }
  function normalized(value) {
    return String(value).normalize("NFKC").trim().toLowerCase().replace(/\u2212/g,"-").replace(/\s+/g," ").replace(/(\d),(\d)/g,"$1.$2");
  }
  function validAnswer(q,v) {
    if(v===null) return true;
    if(q.type==="mc") return integer(v,0,q.options.length-1);
    if(q.type==="tf") return Array.isArray(v) && v.length===q.options.length && v.every(x=>typeof x==="boolean");
    if(q.type==="multi") return Array.isArray(v) && v.length>0 && v.length<=q.options.length && new Set(v).size===v.length && v.every(x=>integer(x,0,q.options.length-1));
    return typeof v==="string" && v.trim().length>0 && v.length<=256;
  }
  function grade(q,v) {
    if(v===null || v===undefined || !q || !validAnswer(q,v)) return false;
    if(q.type==="mc") return q.answer===v;
    if(q.type==="tf") return q.answer.every((expected,i)=>expected===v[i]);
    if(q.type==="multi") return v.length===q.answer.length && q.answer.every(x=>v.includes(x));
    const keys=Array.isArray(q.answer)?q.answer:[q.answer];
    return keys.some(key=>normalized(key)===normalized(v));
  }
  const lengthFor = {diagnostic:15,mini:12,pack:30,adaptive:8,check:3};
  function validDraft(v, nested=false) {
    if(v===null || typeof v==="boolean" || typeof v==="string" && v.length<=256 || Number.isSafeInteger(v))return true;
    if(Array.isArray(v))return v.length<=32 && v.every(x=>x===null || typeof x==="boolean" || Number.isSafeInteger(x) || typeof x==="string" && x.length<=256);
    return !nested && object(v) && Object.keys(v).every(k=>["value","hints"].includes(k)) && (!own(v,"value")||validDraft(v.value,true)) && (!own(v,"hints")||integer(v.hints,0,2));
  }
  function saveDraft(v) {
    tick();const r=read().active;
    requireValue(r && validDraft(v),"Draf jawaban tidak valid.");
    r.drafts[r.index]=duplicate(v);save();
  }
  function validRound(r,active) {
    requireValue(object(r) && modes.includes(r.kind) && Array.isArray(r.ids) && Array.isArray(r.answers) && Array.isArray(r.seconds));
    const count=r.ids.length;
    requireValue(count>=1 && count<=questions.size && new Set(r.ids).size===count && r.ids.every(id=>questions.has(id)));
    const expected=lengthFor[r.kind];
    if(r.kind==="adaptive") requireValue(count<=expected);
    else if(expected) requireValue(count===expected);
    requireValue(r.seconds.length===count && r.answers.length===count);
    requireValue(r.seconds.every(n=>integer(n,0,86400*3660)) && r.answers.every((v,i)=>validAnswer(questions.get(r.ids[i]),v)));
    if(r.kind==="check") requireValue(lessons.has(r.lesson)&&r.ids.every(id=>questions.get(id).role==="check" && questions.get(id).lesson===r.lesson));
    if(r.kind==="pack") requireValue(integer(r.pack,1,10)&&r.ids.every(id=>questions.get(id).pack===r.pack));
    if(r.kind==="adaptive") requireValue(integer(r.level,1,3));
    if(active) {
      if(r.drafts===undefined)r.drafts=r.ids.map(()=>null);
      requireValue(Array.isArray(r.drafts)&&r.drafts.length===count&&r.drafts.every(v=>validDraft(v)));
      requireValue(integer(r.index,0,count-1) && ms(r.started) && ms(r.opened) && r.opened>=r.started && (r.deadline===null || ms(r.deadline)&&r.deadline>=r.started));
      if(r.kind==="pack") {
        if(r.trackMs===undefined)r.trackMs=r.seconds.map(x=>x*1000);
        requireValue(Array.isArray(r.trackMs)&&r.trackMs.length===count&&r.trackMs.every((n,i)=>integer(n,0,86400000*3660)&&Math.floor(n/1000)===r.seconds[i]));
      } else requireValue(r.ids.every((_,i)=>i<=r.index || r.answers[i]===null));
      if(r.kind==="mini"||r.kind==="diagnostic") requireValue(r.deadline===r.started+1200000);
    } else {
      requireValue(ms(r.at) && r.total===(r.kind==="adaptive"?8:count));
      requireValue(Array.isArray(r.marks)&&r.marks.length===count && r.marks.every((v,i)=>v===(r.answers[i]===null?null:grade(questions.get(r.ids[i]),r.answers[i]))));
      requireValue(r.correct===r.marks.filter(v=>v===true).length);
    }
    return r;
  }
  function validate(s) {
    requireValue(object(s)&&s.version===1,"Versi cadangan tidak didukung.");
    requireValue(object(s.profile)&&(s.profile.date===""||validDay(s.profile.date))&&integer(s.profile.minutes,1,1440));
    requireValue(Array.isArray(s.completed)&&new Set(s.completed).size===s.completed.length&&s.completed.every(id=>lessons.has(id)));
    requireValue(Array.isArray(s.history)&&s.history.length<=100000&&object(s.mistakes));
    const passed=new Set();
    s.history.forEach(r=>{
      validRound(r,false);
      if(r.kind==="check" && r.marks.every(mark=>mark!==null) && r.correct>=2)passed.add(r.lesson);
    });
    requireValue(s.completed.every(id=>passed.has(id)),"Status tuntas tidak cocok dengan riwayat cek paham.");
    for(const [id,m] of Object.entries(s.mistakes)) requireValue(questions.has(id)&&object(m)&&validDay(m.due)&&validDay(m.last)&&integer(m.step,0,2)&&integer(m.wrong,1,Number.MAX_SAFE_INTEGER));
    requireValue(s.active===null||object(s.active));
    if(s.active) validRound(s.active,true);
    return {version:1,profile:{date:s.profile.date,minutes:s.profile.minutes},completed:[...s.completed],history:s.history,mistakes:s.mistakes,active:s.active};
  }
  function shuffle(list) {
    const out=[...list];
    for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
    return out;
  }
  const domainOf=q=>lessons.get(q.lesson).domain;
  function grouped(list) {
    return domains.flatMap(domain=>list.filter(q=>domainOf(q)===domain));
  }
  function recentRank() {
    const rank=new Map();
    read().history.forEach(r=>r.ids.forEach((id,i)=>{if(r.answers[i]!==null) rank.set(id,(rank.get(id)||0)+1);}));
    return rank;
  }
  function preferFresh(list,rank) {
    return shuffle(list).sort((a,b)=>(rank.get(a.id)||0)-(rank.get(b.id)||0));
  }
  const blank=()=>({total:0,correct:0,seconds:0});
  function weekStart(at) {
    const d=new Date(at);
    return shift(today(at),-((d.getDay()+6)%7));
  }
  function stats() {
    tick();const s=read(), result={...blank(),topics:{},domains:{},weeks:[],weakest:null};
    [...lessons.values()].forEach(l=>{result.topics[l.id]=blank();result.domains[l.domain] ||= blank();});
    const monday=weekStart(Date.now());
    for(let i=5;i>=0;i--) result.weeks.push({start:shift(monday,-7*i),...blank()});
    function record(round,date){
      const week=result.weeks.find(w=>w.start===weekStart(date));
      round.ids.forEach((id,i)=>{
        if(round.answers[i]===null) return;
        const q=questions.get(id), right=grade(q,round.answers[i]);
        [result,result.topics[q.lesson],result.domains[domainOf(q)],week].filter(Boolean).forEach(row=>{
          row.total++;row.correct+=Number(right);row.seconds+=round.seconds[i];
        });
      });
    }
    s.history.forEach(r=>record(r,r.at));
    if(s.active && s.active.kind!=="pack") record(s.active,s.active.started);
    const seen=Object.entries(result.topics).filter(([,v])=>v.total>0);
    seen.sort((a,b)=>(a[1].correct/a[1].total)-(b[1].correct/b[1].total)||a[1].total-b[1].total);
    result.weakest=seen[0]?.[0]||null;
    return result;
  }
  function adaptive(level,used) {
    const rank=recentRank(), weak=stats().weakest;
    const available=preferFresh(bank.filter(q=>!used.includes(q.id)),rank);
    available.sort((a,b)=>Math.abs(a.difficulty-level)-Math.abs(b.difficulty-level)||(rank.get(a.id)||0)-(rank.get(b.id)||0)||Number(b.lesson===weak)-Number(a.lesson===weak));
    return available[0];
  }
  function due() {
    return Object.entries(read().mistakes).filter(([,m])=>m.due<=today()).sort((a,b)=>a[1].due.localeCompare(b[1].due)).map(([id])=>id);
  }
  function pick(kind,arg) {
    const rank=recentRank();
    if(kind==="check") return [...questions.values()].filter(q=>q.role==="check"&&q.lesson===arg.lesson);
    if(kind==="pack") return grouped(bank.filter(q=>q.pack===arg.pack));
    if(kind==="review") return due().map(id=>questions.get(id));
    if(kind==="adaptive") return [adaptive(2,[])].filter(Boolean);
    if(kind==="diagnostic") return grouped([...lessons.keys()].map(id=>preferFresh(bank.filter(q=>q.lesson===id),rank)[0]).filter(Boolean));
    return domains.flatMap(d=>preferFresh(bank.filter(q=>domainOf(q)===d),rank).slice(0,4));
  }
  function start(kind,arg={}) {
    tick();
    const s=read();
    requireValue(!s.active,"Selesaikan sesi yang sedang berlangsung terlebih dahulu.");
    requireValue(modes.includes(kind),"Jenis sesi tidak dikenal.");
    if(kind==="pack")requireValue(integer(arg.pack,1,10),"Pilih paket 1 sampai 10.");
    if(kind==="check")requireValue(lessons.has(arg.lesson),"Materi tidak ditemukan.");
    const candidates=pick(kind,arg);
    requireValue(candidates.length>0,"Belum ada soal yang jatuh tempo.");
    const expected=lengthFor[kind];
    if(expected && kind!=="adaptive") requireValue(candidates.length===expected,"Jumlah soal sesi belum lengkap.");
    let minutes=null;
    if(kind==="diagnostic"||kind==="mini")minutes=20;
    if(kind==="pack" && arg.minutes!=null && arg.minutes!==0){requireValue(integer(arg.minutes,1,1440),"Durasi latihan harus 1–1440 menit.");minutes=arg.minutes;}
    const now=Date.now();
    s.active={kind,ids:candidates.map(q=>q.id),answers:candidates.map(()=>null),seconds:candidates.map(()=>0),drafts:candidates.map(()=>null),started:now,opened:now,deadline:minutes===null?null:now+minutes*60000,index:0,lesson:kind==="check"?arg.lesson:null,pack:kind==="pack"?arg.pack:null,level:2};
    if(kind==="pack")s.active.trackMs=candidates.map(()=>0);
    save(); return duplicate(s.active);
  }
  function accountTime(r,time) {
    if(r.kind==="pack") {
      const end=Math.max(r.opened,time);
      r.trackMs[r.index]+=end-r.opened;
      r.seconds[r.index]=Math.floor(r.trackMs[r.index]/1000);
      r.opened=end;
    } else if(r.answers[r.index]===null) {
      r.seconds[r.index]=Math.max(0,Math.floor((Math.max(r.opened,time)-r.opened)/1000));
    }
  }
  function updateReview(s,id,right,isReview,at) {
    const record=s.mistakes[id], day=today(at);
    if(!right) {
      s.mistakes[id]={step:0,due:shift(day,1),last:day,wrong:(record?.wrong||0)+1};
    } else if(isReview && record && record.due<=day) {
      if(record.step===2)delete s.mistakes[id];
      else { const interval=record.step===0?2:4; record.step++;record.due=shift(day,interval);record.last=day; }
    }
  }
  function submit(value) {
    tick();
    const s=read(), r=s.active;
    requireValue(r,"Sesi sudah selesai.");
    const q=questions.get(r.ids[r.index]);
    requireValue(r.kind==="pack" || r.answers[r.index]===null,"Jawaban untuk soal ini sudah tersimpan.");
    requireValue(value!==null && validAnswer(q,value),"Lengkapi jawaban terlebih dahulu.");
    const now=Date.now();accountTime(r,now);
    r.answers[r.index]=duplicate(value);
    if(r.kind==="pack") {save();return {saved:true};}
    const ok=grade(q,value);
    updateReview(s,q.id,ok,r.kind==="review",now);
    save();
    return {ok,answer:duplicate(q.answer),reasons:[...q.reasons]};
  }
  function close(at) {
    const s=read(),r=s.active;
    if(!r)return null;
    accountTime(r,at);
    const marks=r.ids.map((id,i)=>r.answers[i]===null?null:grade(questions.get(id),r.answers[i]));
    if(r.kind==="pack")r.ids.forEach((id,i)=>{if(marks[i]===false)updateReview(s,id,false,false,at);});
    const result={kind:r.kind,ids:r.ids,answers:r.answers,seconds:r.seconds,marks,correct:marks.filter(Boolean).length,total:r.kind==="adaptive"?8:r.ids.length,at,started:r.started,lesson:r.lesson,pack:r.pack,level:r.level};
    if(r.kind==="check" && marks.every(m=>m!==null) && result.correct>=2 && !s.completed.includes(r.lesson))s.completed.push(r.lesson);
    s.history.push(result);s.active=null;save();
    return duplicate(result);
  }
  function tick() {
    const r=read().active;
    if(r?.deadline && Date.now()>=r.deadline) return close(r.deadline);
    return null;
  }
  function jump(index) {
    if(tick())return null;
    const r=read().active;
    requireValue(r && r.kind==="pack" && integer(index,0,r.ids.length-1),"Navigasi ini tersedia di dalam paket Penalaran Umum yang aktif.");
    accountTime(r,Date.now());
    r.index=index;save();return duplicate(r);
  }
  function next() {
    if(tick())return null;
    const r=read().active;
    if(!r)return null;
    if(r.kind!=="pack")requireValue(r.answers[r.index]!==null,"Simpan jawaban terlebih dahulu.");
    if(r.kind==="adaptive" && r.ids.length<8 && r.index===r.ids.length-1) {
      const last=questions.get(r.ids[r.index]);
      r.level=Math.max(1,Math.min(3,last.difficulty+(grade(last,r.answers[r.index])?1:-1)));
      const another=adaptive(r.level,r.ids);
      requireValue(another,"Soal adaptif lain belum tersedia.");
      r.ids.push(another.id);r.answers.push(null);r.seconds.push(0);r.drafts.push(null);
    }
    if(r.index+1>=r.ids.length) {close(Date.now());return null;}
    if(r.kind==="pack")return jump(r.index+1);
    r.index++;r.opened=Date.now();save();return duplicate(r);
  }
  function finish(){return tick()||close(Date.now());}
  function active(){tick();return duplicate(read().active);}
  function current(){tick();const r=read().active;return r ? questions.get(r.ids[r.index]) : null;}
  function last(){tick();const h=read().history;return h.length?duplicate(h[h.length-1]):null;}
  function profile(fields){
    const s=read(), p={...s.profile,...fields};
    requireValue((p.date===""||validDay(p.date)) && integer(p.minutes,1,1440),"Periksa tanggal ujian dan menit belajar.");
    s.profile={date:p.date,minutes:p.minutes};save();return duplicate(s.profile);
  }
  function exportData(){tick();return JSON.stringify({app:"UTBK OTW · Penalaran Umum",data:read()},null,2);}
  function importData(raw){
    requireValue(typeof raw==="string" && raw.length<=30000000,"Ukuran cadangan tidak dapat dibaca.");
    let parsed;
    try{parsed=JSON.parse(raw);}catch{throw new Error("Berkas bukan JSON yang valid.");}
    requireValue(parsed?.app==="UTBK OTW · Penalaran Umum","Cadangan ini bukan cadangan Penalaran Umum.");
    const checked=validate(parsed.data);
    memory=checked;unreadable=null;save();tick();
    return duplicate(read());
  }
  globalThis.PU={start,active,current,submit,saveDraft,jump,next,finish,last,tick,due,grade,stats,profile,exportData,importData,state(){tick();return duplicate(read());},storageAvailable(){read();return storageOK;},unreadableBackup(){read();return unreadable;}};
})();