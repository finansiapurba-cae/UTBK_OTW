/* UTBK OTW · ruang belajar mandiri */
(() => {
"use strict";

  const L = globalThis.PU_CONTENT, B = globalThis.PU_BANK;
  const byLesson = new Map(L.map(l => [l.id,l]));
  const byQ = new Map(B.map(q => [q.id,q]));
  const levels = ["", "Dasar", "Terapan", "Tantangan"];
  const difficulties = ["","Mudah","Sedang","Sulit"];
  const types = {mc:"Pilihan ganda", multi:"Pilihan ganda kompleks", tf:"Benar atau salah", short:"Isian singkat"};
  const modes = {diagnostic:"Tes awal", mini:"Tryout mini", pack:"Simulasi Penalaran Umum", check:"Cek paham", adaptive:"Latihan adaptif", review:"Ulangi Buku Salah"};
  const official = [["Penalaran Umum",30],["Pengetahuan dan Pemahaman Umum",20],["Pemahaman Bacaan dan Menulis",20],["Pengetahuan Kuantitatif",20],["Literasi Ilmu Pengetahuan",30],["Literasi Bahasa Inggris",20],["Penalaran Matematika",20]];
  const E = v=>String(v ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const main=document.getElementById("utama"), status=document.getElementById("status");
  let hintId="", hintCount=0, section=1, packageNo=1, lastScreen="";
  const lessonLink=(id,t)=>`<a href="#materi/${E(id)}">${E(t||byLesson.get(id)?.title||"Baca materi")}</a>`;
  const title=(label,headline,sub="")=>`<div class="section-head"><div><p class="kicker">${E(label)}</p><h1>${E(headline)}</h1>${sub?`<p class="subtitle">${E(sub)}</p>`:""}</div></div>`;
  const link=(path,label,secondary=false)=>`<a class="button${secondary?" secondary":""}" href="#${path}">${E(label)}</a>`;
  const start=(kind,label,id="")=>`<button class="button" data-start="${kind}" data-lesson="${E(id)}">${E(label)}</button>`;
  const resume=()=>PU.active()?`<aside class="notice"><strong>${modes[PU.active().kind]} sedang berlangsung.</strong> ${link("sesi","Lanjutkan sesi",true)}</aside>`:"";
  const refs=()=>`<a href="https://files.snpmb.id/web2027/Informasi%20SNPMB%202027.pdf#page=23" target="_blank" rel="noopener noreferrer">Panduan resmi SNPMB 2027, halaman 23 ↗</a>`;
  const names=()=>["Induktif","Deduktif","Kuantitatif"];
  function home(){
    const state=PU.state(), hasTest=state.history.some(r=>r.kind==="diagnostic");
    return `${resume()}<section class="hero"><div class="hero-copy"><p class="kicker">Tes Potensi Skolastik · UTBK 2027</p><h1>Penalaran Umum</h1><p class="subtitle">Temukan pola, uji simpulan, dan baca angka bersama Bibi. Mulai dari tes awal untuk menyusun rencana belajarmu.</p><div class="actions">${link(hasTest?"rencana":"tes",hasTest?"Lihat rencana hari ini":"Mulai tes awal · 20 menit")}${link("peta","Jelajahi materi",true)}</div></div><img class="mascot" src="../bibi.webp" width="220" height="220" alt="Bibi, lebah pendamping belajar"></section>
    <div class="grid" aria-label="Ringkasan belajarmu"><article class="card"><p class="meta">Peta belajar</p><h2>${state.completed.length} dari 15</h2><p>materi selesai</p><progress class="meter" max="15" value="${state.completed.length}" aria-label="Materi selesai"></progress></article><article class="card"><p class="meta">Buku Salah</p><h2>${PU.due().length} soal</h2><p>jatuh tempo untuk diulang</p><a href="#buku">Buka Buku Salah →</a></article><article class="card"><p class="meta">Simulasi subtes</p><h2>10 paket</h2><p>30 soal per paket</p><a href="#paket">Pilih paket →</a></article></div>
    <div class="section-head"><div><p class="kicker">Peta belajar</p><h2>Tiga jalur Penalaran Umum</h2></div></div><div class="grid">${levels.slice(1).map((x,i)=>`<a class="card path-link" href="#peta/${i+1}"><span class="num">0${i+1}</span><h3>${x}</h3><p>${["Membaca bukti dan mengenali hubungan.","Memakai aturan untuk memecahkan masalah.","Menimbang beberapa batasan sekaligus."][i]}</p><strong>5 materi →</strong></a>`).join("")}</div>`;
  }
  function map(id){
    if([1,2,3].includes(Number(id)))section=Number(id);
    const list=L.filter(l=>l.level===section), done=new Set(PU.state().completed);
    return `${title("Penalaran Umum","Peta belajar","Pilih satu jalur. Setiap materi selesai setelah kamu menjawab minimal dua dari tiga soal cek paham dengan benar.")}<nav class="actions" aria-label="Jalur materi">${levels.slice(1).map((x,i)=>`<a class="button${i+1===section?"":" secondary"}" ${i+1===section?'aria-current="page"':""} href="#peta/${i+1}">${x}</a>`).join("")}</nav><div class="section-head"><h2>Jalur ${levels[section]}</h2><span class="meta">${list.filter(l=>done.has(l.id)).length} dari ${list.length} selesai</span></div><div class="stack">${list.map((l,i)=>`<a class="card path-link" href="#materi/${l.id}"><span class="tag">Penalaran ${E(l.domain)}</span><h3>${i+1}. ${E(l.title)}</h3><p>${E(l.concept[0])}</p><strong>${done.has(l.id)?"✓ Baca kembali":"Buka materi →"}</strong></a>`).join("")}</div>`;
  }
  function lesson(l){
    if(!l)return map();
    return `<a class="crumb" href="#peta/${l.level}">← Jalur ${levels[l.level]}</a>${title("Penalaran Umum · "+l.domain,l.title)}<article class="stack"><section class="panel"><h2>Inti konsep</h2>${l.concept.map(p=>`<p>${E(p)}</p>`).join("")}<figure><figcaption><b>Alur berpikir</b></figcaption><ol class="flow">${l.diagram.map(s=>`<li>${E(s)}</li>`).join("")}</ol></figure></section>
    ${l.examples.map((ex,i)=>`<section class="panel"><p class="kicker">Contoh ${i+1}</p><h2>Kerjakan langkah demi langkah</h2><p>${E(ex.prompt)}</p><ol>${ex.steps.map(s=>`<li>${E(s)}</li>`).join("")}</ol></section>`).join("")}
    <div class="split"><aside class="card"><h3>Kenali jebakannya</h3><p>${E(l.trap)}</p></aside><aside class="card"><h3>Hemat waktu</h3><p>${E(l.tip)}</p></aside></div><section class="panel"><h2>Cek paham</h2><p>Kerjakan tiga soal dengan situasi baru. Dua jawaban benar menandai materi ini selesai.</p>${start("check","Mulai cek paham",l.id)}</section></article>`;
  }
  function practice(){
    return `${title("Penalaran Umum","Latihan","Pilih cara berlatih sesuai waktu dan kebutuhanmu.")}${resume()}<div class="grid">${[
      ["Latihan adaptif","Delapan soal. Soal berikutnya menyesuaikan tingkat kesulitan setelah kamu menjawab.",start("adaptive","Mulai latihan adaptif")],
      ["Tryout mini","Dua belas soal dari tiga kelompok penalaran, dengan waktu latihan 20 menit.",start("mini","Mulai tryout mini")],
      ["Simulasi subtes","Sepuluh paket. Setiap paket memuat 10 soal induktif, 10 deduktif, dan 10 kuantitatif.",link("paket","Lihat 10 paket")],
      ["Buku Salah","Ulangi soal pada hari ke-1, ke-3, dan ke-7 setelah kesalahan.",link("buku","Buka Buku Salah")],
      ["Tes awal","Lima belas soal untuk memetakan kemampuan dan menentukan prioritas belajar.",link("tes","Buka tes awal")]
    ].map(([h,p,b])=>`<section class="card"><h2>${h}</h2><p>${p}</p>${b}</section>`).join("")}</div>`;
  }
  function diagnostic(){
    return `${title("Penalaran Umum","Tes awal 20 menit","Kerjakan 15 soal yang mencakup penalaran induktif, deduktif, dan kuantitatif.")}${resume()}<div class="panel"><h2>Sebelum mulai</h2><p>Gunakan jawaban pertamamu. Pembahasan terbuka setelah sesi berakhir. Saat waktu habis, jawaban yang sudah dikirim akan dinilai dan soal kosong tercatat di hasil.</p><p>Tes ini memetakan satu subtes. Hasilnya akan membantu memilih materi pertama dan menyusun rencana belajar harian.</p>${start("diagnostic","Mulai · 20 menit")}</div>`;
  }
  function packs(){
    const state=PU.state();
    return `${title("Penalaran Umum","Simulasi subtes","Setiap paket berisi 30 soal. Pembahasan dapat dibuka bersama hasil di akhir sesi.")}${resume()}<div class="notice">Waktu resmi per subtes <strong>belum diumumkan</strong>. Kamu bisa mengerjakan tanpa batas waktu atau menetapkan timer latihan sendiri. ${refs()}</div><form class="panel stack" id="pack-form"><label for="pack-choice">Pilih paket</label><select id="pack-choice" name="pack">${Array.from({length:10},(_,i)=>`<option value="${i+1}" ${i+1===packageNo?"selected":""}>Paket ${String(i+1).padStart(2,"0")}${state.history.some(r=>r.kind==="pack"&&r.pack===i+1)?" · pernah dikerjakan":""}</option>`).join("")}</select><label for="custom-minutes">Timer latihan pribadi (menit, opsional)</label><input id="custom-minutes" name="minutes" type="number" min="1" max="1440" step="1" placeholder="Kosongkan untuk tanpa batas waktu"><div class="actions"><button class="button" type="submit">Mulai paket 30 soal</button></div></form>`;
  }
  function officialPage(){
    return `${title("SNPMB 2027","Komponen UTBK","Panduan memuat tujuh subtes dengan total 160 soal dan durasi ujian 195 menit.")}<div class="panel"><table><caption>Rincian pada halaman 23</caption><thead><tr><th scope="col">Subtes</th><th scope="col">Soal</th><th scope="col">Waktu resmi</th></tr></thead><tbody>${official.map(([n,c])=>`<tr><th scope="row">${n}</th><td>${c}</td><td>belum diumumkan</td></tr>`).join("")}</tbody></table><p>Penalaran Umum terdiri dari 10 soal Penalaran Induktif, 10 Penalaran Deduktif, dan 10 Penalaran Kuantitatif. Halaman ini memberi rincian komponen, tanpa menetapkan urutan pengerjaan antarsubtes.</p>${refs()}</div><p>Sepuluh paket pada tahap ini mencakup Penalaran Umum saja. Simulasi tujuh subtes menunggu pengembangan tahap berikutnya dan rincian waktu resmi.</p>`;
  }

  function responseText(q,value){
    if(value==null)return "Kosong";
    if(q.type==="mc")return "ABCDE"[value]+" · "+q.options[value];
    if(q.type==="multi")return value.map(i=>"ABCDE"[i]+" · "+q.options[i]).join(" / ");
    if(q.type==="tf")return value.map((v,i)=>(i+1)+". "+(v?"Benar":"Salah")).join(" · ");
    return Array.isArray(value)?value.join(" atau "):String(value);
  }
  function explanation(q){
    return `<div class="stack"><p><strong>Jawaban benar</strong><br>${E(responseText(q,q.answer))}</p>${q.type==="short"?q.reasons.map(reason=>`<p>${E(reason)}</p>`).join(""):`<ol>${q.reasons.map((why,i)=>`<li><strong>${q.type==="tf"?i+1:"ABCDE"[i]}. ${E(q.options[i])}</strong><br>${E(why)}</li>`).join("")}</ol>`}<p>Pelajari kembali ${lessonLink(q.lesson)}.</p></div>`;
  }
  function pickInputs(q,v,locked){
    const d=locked?"disabled":"";
    if(q.type==="short")return `<label for="short-answer">Jawaban singkat</label><input id="short-answer" name="short" type="text" maxlength="120" autocomplete="off" value="${E(v ?? "")}" ${d} required>`;
    if(q.type==="tf")return q.options.map((p,i)=>`<fieldset class="options"><legend>${i+1}. ${E(p)}</legend>${[true,false].map(b=>`<label><input type="radio" name="tf-${i}" value="${b}" ${v?.[i]===b?"checked":""} ${d} required> ${b?"Benar":"Salah"}</label>`).join("")}</fieldset>`).join("");
    return `<fieldset class="options"><legend>${q.type==="mc"?"Pilih satu jawaban":"Pilih semua jawaban yang tepat"}</legend>${q.options.map((p,i)=>`<label><input name="option" value="${i}" type="${q.type==="multi"?"checkbox":"radio"}" ${(q.type==="mc"?v===i:Array.isArray(v)&&v.includes(i))?"checked":""} ${d} ${q.type==="mc"?"required":""}><span><b>${"ABCDE"[i]}.</b> ${E(p)}</span></label>`).join("")}</fieldset>`;
  }
  function readValue(form,q){
    const data=new FormData(form);
    if(q.type==="mc")return data.has("option")?Number(data.get("option")):null;
    if(q.type==="multi")return data.getAll("option").map(Number);
    if(q.type==="tf")return q.options.map((_,i)=>data.has("tf-"+i)?data.get("tf-"+i)==="true":null);
    return String(data.get("short")||"").trim();
  }
  function validValue(q,v){
    if(q.type==="short")return Boolean(v);
    if(q.type==="multi")return v.length>0;
    if(q.type==="tf")return v.every(b=>typeof b==="boolean");
    return v!==null;
  }
  const fmtClock=ms=>{const sec=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(sec/60)}:${String(sec%60).padStart(2,"0")}`;};
  function questionScreen(){
    const a=PU.active(), q=PU.current();
    if(!a||!q)return PU.last()?result(PU.last()):practice();
    const i=a.index, paper=a.kind==="pack", locked=!paper&&a.answers[i]!=null;
    const learn=["adaptive","review","check"].includes(a.kind), val=a.answers[i];
    const saved=a.drafts?.[i], draft=saved&&typeof saved==="object"&&!Array.isArray(saved)?saved.value:saved;
    if(hintId!==q.id){hintId=q.id;hintCount=Number(saved?.hints)||1;}
    const hint=learn&&locked&&!PU.grade(q,val),count=a.kind==="adaptive"?8:a.ids.length;
    return `<div class="section-head"><p class="kicker">Penalaran Umum · ${modes[a.kind]}${a.pack?" "+a.pack:""}</p>${a.deadline?`<span class="timer" aria-label="Sisa waktu" id="clock">${fmtClock(a.deadline-Date.now())}</span>`:""}</div><h1>Soal ${i+1} dari ${count}</h1><progress class="meter" max="${count}" value="${i}" aria-label="Soal dikirim sebelum soal ini"></progress>
    <article class="panel stack"><div class="row"><span class="tag">${types[q.type]}</span><span class="meta">Penalaran ${E(byLesson.get(q.lesson).domain)} · ${E(byLesson.get(q.lesson).title)} · ${difficulties[q.difficulty]} · Buatan baru</span></div><div class="passage">${E(q.passage).replace(/\n/g,"<br>")}</div><form id="answer-form" class="stack"><h2>${E(q.prompt)}</h2>${pickInputs(q,locked?val:(draft??val),locked)}${locked?"":`<div class="actions"><button class="button" type="submit">${paper?(i+1<count?"Simpan dan lanjut":"Simpan jawaban"):learn?"Periksa jawaban":"Kirim jawaban"}</button></div>`}</form>
    ${locked?`<section class="notice" aria-label="Tanggapan">${hint?`<strong>Bibi · Coba telusuri lagi</strong><p>${E(q.hints[0])}</p>${hintCount>=2?`<p>${E(q.hints[1])}</p>`:`<button class="button secondary" data-action="hint">Petunjuk kedua</button>`}${hintCount>=2?`<details><summary>Lihat pembahasan setelah mencoba</summary>${explanation(q)}</details>`:""}`:learn?`<strong>Benar!</strong><details><summary>Periksa alasanmu</summary>${explanation(q)}</details>`:`<strong>Jawaban tersimpan.</strong> Pembahasan tersedia di akhir sesi.`}</section><button class="button" data-action="next">${i+1>=count?"Lihat hasil":"Soal berikutnya →"}</button>`:""}</article>
    ${paper?`<section class="panel stack"><h2>Navigasi paket</h2><p>${a.answers.filter(x=>x!=null).length} dari ${count} jawaban tersimpan. Kamu bisa memeriksa atau mengubah jawaban hingga paket diakhiri. Pindah nomor akan menyimpan jawaban lengkap di layar.</p><form id="jump-form" class="actions"><label for="q-number">Buka nomor</label><select name="q" id="q-number">${a.ids.map((_,j)=>`<option value="${j}" ${j===i?"selected":""}>${j+1} · ${a.answers[j]!=null?"terisi":"kosong"}</option>`).join("")}</select><button class="button secondary" type="submit">Ke nomor</button></form><div><button class="button" data-action="finish">Akhiri paket dan lihat hasil</button></div></section>`:""}
    <details class="panel"><summary>Keluar dari soal</summary><p>Kamu bisa melanjutkan sesi dari beranda. Timer latihan tetap berjalan.</p><div class="actions">${link("beranda","Ke beranda",true)}<button class="button secondary" data-action="finish">Akhiri dan nilai sekarang</button></div></details>`;
  }
  function result(r){
    if(!r)return title("Penalaran Umum","Belum ada hasil","Kerjakan tes awal atau latihan untuk melihat hasil.");
    const rows=r.ids.map((id,i)=>({q:byQ.get(id),value:r.answers[i],seconds:r.seconds[i]||0,mark:r.marks?.[i]??(r.answers[i]==null?null:PU.grade(byQ.get(id),r.answers[i]))})).filter(x=>x.q);
    const grouped=new Map();
    for(const row of rows){const entry=grouped.get(row.q.lesson)||[0,0];entry[0]+=Number(row.mark===true);entry[1]++;grouped.set(row.q.lesson,entry);}
    const weak=Array.from(grouped).filter(([,v])=>v[0]<v[1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]);
    return `${title("Hasil · Penalaran Umum",modes[r.kind]+(r.pack?" "+r.pack:""))}<section class="hero"><div class="hero-copy"><p class="kicker">Jawaban benar</p><h2>${r.correct} dari ${r.total}</h2><p>${Math.round(100*r.correct/Math.max(1,r.total))}% pada sesi ini · ${r.total-rows.filter(x=>x.value!=null).length} soal kosong. Skor latihan dihitung dari jumlah benar.</p>${r.kind==="check"?`<p><strong>${r.correct>=2&&r.marks.every(x=>x!==null)?"Materi selesai.":"Coba kembali setelah membaca materi."}</strong> ${lessonLink(r.lesson)}</p>`:""}<div class="actions">${link("rencana","Lihat rencana belajar")}${link("buku","Buka Buku Salah",true)}</div></div></section>
    <div class="grid">${names().map(n=>{const a=rows.filter(x=>byLesson.get(x.q.lesson).domain===n);return `<section class="card"><p class="kicker">Penalaran ${n}</p><h2>${a.length?`${a.filter(x=>x.mark===true).length} / ${a.length}`:"Belum diukur"}</h2><p>jawaban benar</p></section>`;}).join("")}</div><section class="panel"><h2>Topik yang perlu diulang</h2>${weak.length?`<ul>${weak.map(([id,[c,t]])=>`<li>${lessonLink(id)} · ${c}/${t} benar</li>`).join("")}</ul>`:`<p>Semua soal yang sempat ditampilkan sudah dijawab benar.</p>`}</section>
    <section class="stack"><h2>Pembahasan per soal</h2>${rows.map(({q,value,seconds,mark},i)=>`<details class="panel"><summary>Soal ${i+1} · ${mark===null?"Kosong":mark?"Benar":"Salah"} · ${seconds} detik</summary><p class="meta">Penalaran Umum · ${E(byLesson.get(q.lesson).title)} · ${difficulties[q.difficulty]} · Buatan baru</p><p>${E(q.passage).replace(/\n/g,"<br>")}</p><h3>${E(q.prompt)}</h3><p>Jawabanmu<br><strong>${E(responseText(q,value))}</strong></p>${explanation(q)}</details>`).join("")}</section>`;
  }

  function showMessage(message){
    status.textContent=message;
    let box=document.getElementById("page-message");
    if(!box){box=document.createElement("div");box.className="notice";box.id="page-message";main.prepend(box);}
    box.textContent=message;
    box.scrollIntoView({block:"nearest"});
  }
  function route(){
    const [page="",id=""] = location.hash.slice(1).split("/");
    return [page||"beranda",id];
  }
  function go(path){
    if(location.hash==="#"+path)render(true);
    else location.hash=path;
  }
  function render(focus=false){
    let [page,id]=route();
    const state=PU.state();
    let body;
    const statsHistory=()=>`<section class="panel"><h2>Riwayat sesi</h2>${state.history.length?`<ol reversed>${state.history.slice(-30).map((r,i)=>`<li><a href="#hasil/${state.history.length-Math.min(30,state.history.length)+i}">${modes[r.kind]}${r.pack?" "+r.pack:""} · ${r.correct}/${r.total} · ${E(new Date(r.at).toLocaleString("id-ID"))}</a></li>`).reverse().join("")}</ol>`:`<p>Hasil sesi pertama akan muncul di sini.</p>`}</section>`;
    switch(page){
      case "utama":case "beranda":body=home();break;
      case "peta":body=map(id);break;
      case "materi":body=lesson(byLesson.get(id));break;
      case "latihan":body=practice();break;
      case "paket":body=packs();break;
      case "tes":body=diagnostic();break;
      case "rencana":body=PUInsights.plan(state,L,B);break;
      case "statistik":body=PUInsights.stats(state,L,B)+statsHistory();break;
      case "buku":body=PUInsights.book(state,L,B);break;
      case "cadangan":body=title("Penalaran Umum","Jadwal dan cadangan","Progres tersimpan di browser yang kamu gunakan. Simpan salinan untuk melanjutkan belajar di perangkat lain.")+PUInsights.settings(state);break;
      case "acuan":body=officialPage();break;
      case "sesi":body=questionScreen();break;
      case "hasil":body=result(id!==""&&/^\d+$/.test(id)?state.history[Number(id)]:PU.last());break;
      default:body=home();page="beranda";
    }
    const recovery=PU.unreadableBackup()!=null?'<div class="notice">Catatan lama belum dapat dibaca. <button class="button secondary" data-action="original">Unduh salinan data lama</button></div>':"";
    main.innerHTML=recovery+(!PU.storageAvailable()?'<p class="notice">Browser belum dapat menyimpan progres. Ekspor cadangan sebelum menutup halaman.</p>':"")+body;
    const navPage=({materi:"peta",tes:"latihan",paket:"latihan",buku:"latihan",sesi:"latihan",hasil:"statistik",utama:"beranda"})[page]||page;
    for(const a of document.querySelectorAll(".bar a")){
      if(a.hash==="#"+navPage)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
    }
    document.title=(main.querySelector("h1")?.textContent||"Penalaran Umum")+" · UTBK OTW";
    if(focus){main.focus({preventScroll:true});window.scrollTo(0,0);}
    lastScreen=page;
  }
  function begin(kind,args={}){
    if(PU.active()){
      go("sesi");status.textContent="Kamu kembali ke sesi yang sedang berjalan.";return;
    }
    PU.start(kind,args);hintId="";go("sesi");
  }
  function handleClick(event){
    const btn=event.target.closest("button[data-start],button[data-action]");
    if(!btn)return;
    try{
      if(btn.dataset.start){begin(btn.dataset.start,{lesson:btn.dataset.lesson});return;}
      switch(btn.dataset.action){
        case "hint":{
          const a=PU.active();if(!a){go("hasil");return;}
          hintCount=2;PU.saveDraft({value:a.answers[a.index],hints:2});render();
          main.querySelector("details summary")?.focus();break;
        }
        case "next":{
          hintId="";const a=PU.next();if(a)render(true);else go("hasil");break;
        }
        case "finish":{
          if(!confirm("Akhiri sesi sekarang? Soal yang belum dikirim akan tercatat kosong."))return;
          if(PU.active()?.kind==="pack")savePaperAnswer();
          PU.finish();go("hasil");break;
        }
        case "original": case "export":{
          const original=btn.dataset.action==="original";
          const blob=new Blob([original?PU.unreadableBackup():PU.exportData()],{type:"application/json"});
          const url=URL.createObjectURL(blob),a=document.createElement("a");
          a.href=url;a.download=original?"UTBK-OTW-data-lama.txt":"UTBK-OTW-Penalaran-Umum.json";document.body.append(a);a.click();a.remove();
          setTimeout(()=>URL.revokeObjectURL(url),1500);showMessage("Berkas cadangan siap diunduh.");break;
        }
      }
    }catch(e){showMessage(e.message);}
  }
  function savePaperAnswer(){
    const q=PU.current(), form=document.getElementById("answer-form");
    if(q&&form){const value=readValue(form,q);if(validValue(q,value))PU.submit(value);}
  }
  function onSubmit(event){
    const form=event.target;
    if(!["answer-form","pack-form","prefs","jump-form"].includes(form.id))return;
    event.preventDefault();
    try{
      const expired=PU.tick();
      if(expired && form.id==="answer-form"){go("hasil");return;}
      if(form.id==="jump-form"){
        if(!PU.active()){go("hasil");return;}
        savePaperAnswer();PU.jump(Number(new FormData(form).get("q")));render(true);return;
      }
      if(form.id==="answer-form"){
        const q=PU.current();if(!q){go("hasil");return;}
        const v=readValue(form,q);
        if(!validValue(q,v)){showMessage(q.type==="multi"?"Pilih setidaknya satu jawaban.":"Lengkapi jawaban terlebih dahulu.");return;}
        const a=PU.active();PU.submit(v);
        if(a.kind==="pack"){
          if(a.index+1<a.ids.length){PU.jump(a.index+1);render(true);}else{render();showMessage("Jawaban tersimpan. Periksa nomor yang kosong, lalu akhiri paket saat siap.");}
          return;
        }
        hintId=q.id;hintCount=1;render();
        const nextButton=main.querySelector('[data-action="hint"],[data-action="next"]');
        nextButton?.focus();
      }else if(form.id==="pack-form"){
        const d=new FormData(form);packageNo=Number(d.get("pack"));begin("pack",{pack:packageNo,minutes:d.get("minutes")?Number(d.get("minutes")):null});
      }else{
        const d=new FormData(form);PU.profile({date:String(d.get("exam")||""),minutes:Number(d.get("minutes"))});render();showMessage("Jadwal tersimpan. Rencana harian sudah diperbarui.");
      }
    }catch(e){showMessage(e.message);}
  }
  async function onChange(event){
    if(event.target.id!=="import-file")return;
    const input=event.target,file=input.files[0];if(!file)return;
    try{
      if(file.size>30000000)throw Error("Berkas terlalu besar untuk cadangan Penalaran Umum.");
      if(PU.unreadableBackup()!=null||PU.state().history.length||PU.active()||PU.state().completed.length||PU.state().profile.date){
        if(!confirm("Ganti progres Penalaran Umum pada perangkat ini dengan isi cadangan?"))return;
      }
      PU.importData(await file.text());hintId="";render();showMessage("Cadangan berhasil dipulihkan. Progres dan jadwal sudah tersedia.");
    }catch(e){showMessage(e.message);}finally{input.value="";}
  }
  main.addEventListener("click",handleClick);
  main.addEventListener("submit",onSubmit);
  main.addEventListener("change",onChange);
  main.addEventListener("input",e=>{
    if(e.target.closest("form")?.id!=="answer-form")return;
    const q=PU.current();if(q)try{PU.saveDraft(readValue(e.target.form,q));}catch{}
  });
  document.querySelector(".skip").addEventListener("click",event=>{event.preventDefault();main.focus();});
  window.addEventListener("hashchange",()=>render(true));
  window.addEventListener("storage",e=>{if(e.key==="utbk-otw.penalaran-umum.v1")render();});
  setInterval(()=>{
    const expired=PU.tick();
    if(expired){
      if(lastScreen==="sesi"){go("hasil");status.textContent="Waktu habis. Hasil sesi sudah tersimpan.";}
      else {render();showMessage("Waktu sesi habis. Buka Statistik untuk meninjau hasil.");}
      return;
    }
    const clock=document.getElementById("clock");
    if(clock){const a=PU.active();if(a?.deadline)clock.textContent=fmtClock(a.deadline-Date.now());else if(!a&&lastScreen==="sesi")go("hasil");}
  },1000);
  render();

})();
