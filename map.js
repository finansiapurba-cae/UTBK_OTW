"use strict";

const mapScenes = [
  {level:"Dasar", spots:[[15,41],[43,24],[69,43],[60,76],[27,78]],
   trail:"M150 410 Q290 319 430 240 Q573 210 690 430 Q803 615 600 760 Q450 839 270 780"},
  {level:"Terapan", spots:[[14,71],[33,33],[57,51],[72,75],[41,80]],
   trail:"M140 710 C150 530 220 300 330 330 S484 548 570 510 S805 549 720 750 Q610 904 410 800"},
  {level:"Tantangan", spots:[[16,32],[28,70],[49,44],[67,70],[78,42]],
   trail:"M160 320 C42 518 170 760 280 700 S407 392 490 440 S576 754 670 700 Q785 626 780 420"}
];
const mapEnvironments = {
  robot: "Dunia Robot",
  bakau: "Hutan Bakau",
  observatorium: "Observatorium Bintang",
  pelabuhan: "Pelabuhan Rempah",
  danau: "Danau Kaldera",
  karst: "Lembah Karst",
  teh: "Kebun Teh",
  mercusuar: "Pantai Mercusuar",
  bambu: "Rumpun Bambu",
  kawah: "Dataran Kawah"
};
function validMapEnvironment(value) {
  return typeof value === "string" && Object.hasOwn(mapEnvironments, value) ? value : "";
}
function mapEnvironmentImage(slug) {
  return "url(./environments/" + slug + ".webp)";
}
function mapEnvironmentPicker(selected) {
  const options = Object.entries(mapEnvironments).map(([slug, label]) =>
    '<option value="' + slug + '"' + (selected === slug ? " selected" : "") + '>' + label + '</option>'
  ).join("");
  return '<div class="map-environment-picker"><label for="map-environment">Lingkungan peta</label>' +
    '<select id="map-environment"><option value="">Otomatis sesuai jalur</option>' + options + '</select></div>';
}
const mapHints = {
  pu: "Cari dulu apakah soal meminta pola, simpulan yang pasti, atau hubungan antarbilangan. Jenis bukti yang kamu butuhkan berbeda untuk masing-masing pertanyaan.",
  ppu: "Uji jawaban dengan memasukkannya kembali ke kalimat asal. Cocokkan makna kata dan hubungan antarkalimat dengan isi paragraf.",
  pbm: "Baca kalimat tanpa keterangannya. Jika subjek dan predikat sudah jelas, periksa kembali ejaan, kesejajaran, dan hubungan dengan kalimat berikutnya.",
  pk: "Catat apa yang diketahui beserta satuannya. Setelah menghitung, masukkan jawaban kembali ke hubungan awal untuk memeriksanya.",
  lip: "Garisbawahi klaim utama, lalu cari data yang langsung mendukungnya. Perhatikan siapa yang diamati dan kapan pengamatan dilakukan.",
  lbi: "Look for the claim, then find the sentence that supports it. Saat memilih jawaban, periksa apakah maknanya melampaui isi teks.",
  pm: "Tuliskan besaran dan satuan dari cerita. Ubah hubungan antarkeduanya menjadi model, lalu cek apakah hasilnya masuk akal dalam situasi awal."
};
const mapGlyphs = {
  map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2z" fill="#82b5db"/><path d="M8 3v15l8 3V6z" fill="#cce7e0"/><path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15" stroke="#355d84" stroke-width="1.4" fill="none"/>',
  compass:'<circle cx="12" cy="12" r="9" fill="#fff" stroke="#5d7599" stroke-width="2"/><path d="m16.8 6.4-3.3 7.3-6.3 3.4 3.4-7.2z" fill="#b53e62"/><path d="m10.6 9.9 2.9 3.8-6.3 3.4z" fill="#76a6cb"/>',
  scroll:'<path d="M5 2h13v17H7c-3.4 0-4.6-1.7-4.6-4V6C2.4 3.8 3.2 2 5 2Z" fill="#82c9aa"/><path d="M6 4h12v14H8a3 3 0 0 0-3 3V6a2 2 0 0 1 1-2Z" fill="#e3f6e8"/><path d="M5 21a3 3 0 0 1 3-3h11v3H5Z" fill="#5b9c82"/><path d="M9 8h6m-6 3h5" fill="none" stroke="#629d83" stroke-width="1.6" stroke-linecap="round"/>',
  honey:'<path d="m12 1 9 5.2v11.6L12 23l-9-5.2V6.2z" fill="#f9bf37"/><path d="m12 5 5.6 3.3v7.4L12 19l-5.6-3.3V8.3z" fill="#ffdc66"/><path d="m12 2 .1 3.2L6 8.8l-2.7-2z" fill="#ffe797"/>',
  trophy:'<path d="M6 3h12v6c0 4.3-2.8 7-6 7S6 13.3 6 9z" fill="#ffcf4b" stroke="#d18b14" stroke-width="1.4"/><path d="M6 5H2v3c0 3.3 2.8 5.3 6 5.4M18 5h4v3c0 3.3-2.8 5.3-6 5.4" fill="none" stroke="#d18b14" stroke-width="2"/><path d="M10.6 16h2.8v3.5l4 1.4v1H6.6v-1l4-1.4z" fill="#d68b15"/><path d="m12 5.4 1.1 2.2 2.5.4-1.8 1.7.4 2.4L12 11l-2.2 1.1.4-2.4-1.8-1.7 2.5-.4z" fill="#fff4bf"/>',
  chest:'<rect x="2" y="6" width="20" height="15" rx="3" fill="#e8a838" stroke="#ac6026" stroke-width="1.7"/><path d="M3 13h18M7 7v12m10-12v12" stroke="#fff099" stroke-width="2"/><rect x="9" y="11.5" width="6" height="5" rx="1.2" fill="#ffe27c" stroke="#a26825" stroke-width="1.2"/><path d="M12 13v1.6" stroke="#865123" stroke-width="1.5"/>',
  lock:'<path d="M7.7 10V7.5a4.3 4.3 0 0 1 8.6 0V10" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="5" y="10" width="14" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 14v2.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>',
  play:'<path d="M7 4.5a1.4 1.4 0 0 1 2.1-1.2l12 7.5a1.4 1.4 0 0 1 0 2.4l-12 7.5A1.4 1.4 0 0 1 7 19.5z" fill="currentColor"/>'
};
function mapGlyph(name) {
  return '<svg class="map-glyph" aria-hidden="true" viewBox="0 0 24 24">'+mapGlyphs[name]+'</svg>';
}
function selectedMapPath() {
  const [,requestedSubject,requestedNumber]=route();
  const subject=subjects.find(s=>s.id===requestedSubject) || subjects.find(s=>s.id===db.mapSubject) || subjects[0];
  const paths=pathsFor(subject);
  const selected=paths.find(p=>p.pathNumber===Number(requestedNumber)) ||
    paths.find(p=>p.pathNumber===db.mapPaths?.[subject.id]) || paths[0];
  if(db.mapSubject!==subject.id || db.mapPaths?.[subject.id]!==selected.pathNumber){
    db.mapSubject=subject.id;
    db.mapPaths={...db.mapPaths,[subject.id]:selected.pathNumber};
    save();
  }
  return selected;
}
function subjectPicker(current) {
  return '<nav class="subject-picker" aria-label="Pilih subtes">'+subjects.map(s=>{
    const path=pathsFor(s).find(p=>p.pathNumber===db.mapPaths?.[s.id]) || pathsFor(s)[0];
    return '<a class="subject-choice" href="#'+pathMapLink(path)+'" data-map-choice="'+s.id+'"'+(s.id===current.baseId?' aria-current="true"':'')+'>'+subjectIcon(s)+'<span><strong>'+esc(s.label)+'</strong><small>'+esc(s.name)+'</small></span></a>';
  }).join("")+'</nav>';
}
function pathPicker(s) {
  const paths=pathsFor(s);
  return '<section class="journey-picker" aria-labelledby="journey-heading"><div class="journey-heading"><h2 id="journey-heading">Pilih jalur belajar</h2><span>'+paths.length+' jalur · '+esc(s.name)+'</span></div><div class="journey-options">'+paths.map(p=>{
    const complete=mapCompleted(p,p.lessons.length+1);
    const done=countDone(p);
    const label=complete?"Trofi diraih":done+"/"+p.lessons.length+" materi";
    return '<a class="journey-choice journey-'+p.pathNumber+'" href="#'+pathMapLink(p)+'"'+(s.id===p.id?' aria-current="page"':'')+'><span class="journey-badge" aria-hidden="true">'+p.pathNumber+'</span><span class="journey-copy"><small>Jalur '+p.pathNumber+' · '+mapScenes[p.pathNumber-1].level+'</small><strong>'+esc(p.pathTitle)+'</strong><span class="journey-count">'+(complete?mapGlyph("trophy"):icon("book"))+label+'</span></span></a>';
  }).join("")+'</div></section>';
}
function mapCompleted(s,index) {
  if(index<s.lessons.length) return Boolean(db.done[idFor(s,index)]);
  if(index===s.lessons.length) return db.history.some(r=>r.mode===s.id);
  return countDone(s)===s.lessons.length && mapCompleted(s,s.lessons.length);
}
function mapUnlocked(s,index) {
  if(mapCompleted(s,index)) return true;
  if(index<s.lessons.length) return s.lessons.slice(0,index).every((_,i)=>mapCompleted(s,i));
  if(index===s.lessons.length) return countDone(s)===s.lessons.length;
  return mapCompleted(s,index);
}
function mapStepTitle(s,i) {
  return i<s.lessons.length ? s.lessons[i].title : i===s.lessons.length ? "Peti latihan" : "Trofi jalur";
}
function mapRoute(s,i) {
  if(i<s.lessons.length)return "baca/"+s.id+"/"+i;
  if(i===s.lessons.length)return "mulai/"+s.id;
  const result=db.history.find(r=>r.mode===s.id);
  return result?"hasil/"+result.id:"progres";
}
function mapTapLabel(s,i) {return i<s.lessons.length ? (mapCompleted(s,i)?"Baca ulang":"Buka pelajaran") : i===s.lessons.length?"Buka latihan":"Lihat hasil";}
function mapNode(s,i) {
  const done=mapCompleted(s,i),open=mapUnlocked(s,i),pos=mapScenes[s.pathNumber-1].spots[i];
  const status=done?"done":open?"current":"locked";
  const label=mapStepTitle(s,i)+(done?", selesai":open?", tersedia":", terkunci");
  return '<button type="button" class="map-node is-'+status+'" data-map-step="'+i+'" style="--x:'+pos[0]+'%;--y:'+pos[1]+'%" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+(i<s.lessons.length?i+1:mapGlyph(i===s.lessons.length?"chest":"trophy"))+'<span class="map-node-status">'+(done?icon("check"):open?mapGlyph("play"):mapGlyph("lock"))+'</span></button>';
}
function mapPage() {
  const s=selectedMapPath(), index=subjects.findIndex(row=>row.id===s.baseId);
  const scene=mapScenes[s.pathNumber-1];
  if (db.mapEnvironment === "sawah") {
    db.mapEnvironment = "robot";
    save();
  }
  const environment = validMapEnvironment(db.mapEnvironment);
  const background = environment ? ' data-environment="' + environment + '" style="background-image:' + mapEnvironmentImage(environment) + '"' : '';
  const steps=s.lessons.length+2;
  let next=Array.from({length:steps},(_,i)=>i).find(i=>!mapCompleted(s,i)&&mapUnlocked(s,i));
  if(next===undefined)next=steps-1;
  const totalLessons=aggregate(allPaths,countDone);
  const trophies=allPaths.filter(row=>mapCompleted(row,row.lessons.length+1)).length;
  const level=next<s.lessons.length?"Pelajaran "+(next+1)+" dari "+s.lessons.length:next===s.lessons.length?"Latihan jalur":"Jalur selesai";
  return '<section class="learning-map" aria-label="Peta belajar UTBK">'+
    '<div class="map-toolbar"><h2 class="map-toolbar-title">Pilih pelajaran</h2>'+
    '<a class="map-totals" href="#progres" aria-label="'+totalLessons+' pelajaran selesai dan '+trophies+' trofi jalur. Buka statistik."><span title="Pelajaran selesai">'+mapGlyph("scroll")+'<b>'+totalLessons+'</b></span><span title="Trofi jalur">'+mapGlyph("trophy")+'<b>'+trophies+'</b></span></a></div>'+
    subjectPicker(s)+
    '<div class="map-tabs" aria-label="Pilihan belajar"><span aria-current="page">'+mapGlyph("map")+' Peta belajar</span><a href="#materi">'+icon("book")+' Daftar materi</a><a href="#mulai/'+s.id+'">'+icon("quiz")+' Latihan jalur</a></div>'+
    pathPicker(s)+'<article class="map-panel map-world-'+s.pathNumber+'"><header class="map-heading"><button type="button" class="map-switch" data-map-subject="'+(index-1)+'" aria-label="Subtes sebelumnya" '+(index===0?"disabled":"")+'>'+icon("back")+'</button>'+
    '<div><p>'+esc(s.label)+' <span>·</span> JALUR '+s.pathNumber+' DARI '+pathsFor(s).length+'</p><h1>'+esc(s.pathTitle)+'</h1></div>'+
    '<button type="button" class="map-switch" data-map-subject="'+(index+1)+'" aria-label="Subtes berikutnya" '+(index===subjects.length-1?"disabled":"")+'>'+icon("chevron")+'</button></header>'+
    mapEnvironmentPicker(environment)+
    '<div class="map-scene"><div class="map-generated" aria-hidden="true"'+background+'></div>'+
    '<svg class="map-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="'+scene.trail+'"/></svg>'+
    '<button type="button" class="map-guide" data-map-help aria-label="Buka bantuan Bibi"><img src="./bibi.webp" alt="" width="120" height="120"></button>'+
    Array.from({length:steps},(_,i)=>mapNode(s,i)).join("")+'<div class="map-notice" id="map-notice" role="status" hidden></div></div>'+
    '<div class="map-tools"><button type="button" data-map-help aria-expanded="false" aria-controls="map-coach">'+icon("chat")+' Tanya Bibi</button><a href="#mulai/'+s.id+'">'+mapGlyph("chest")+' Tantangan jalur</a></div>'+
    '<section class="map-coach" id="map-coach" hidden><h2>Bibi bantu belajar</h2><p>'+esc(s.pathNumber===1?mapHints[s.baseId]:s.lessons[Math.min(next,s.lessons.length-1)].body)+'</p>'+
    '<details><summary>Lihat contoh materi</summary><p>'+esc(s.lessons[Math.min(next,s.lessons.length-1)].example)+'</p></details></section>'+
    '<div class="map-lesson"><div><p>'+level+'</p><h2>'+esc(mapStepTitle(s,next))+'</h2><span>'+icon("book")+' '+countDone(s)+'/'+s.lessons.length+' materi selesai</span></div><a class="map-cta" href="#'+mapRoute(s,next)+'">'+mapGlyph("play")+' '+mapTapLabel(s,next)+'</a></div>'+((next===steps-1 && s.pathNumber<pathsFor(s).length)?'<div class="journey-next"><a class="btn primary" href="#'+pathMapLink(pathsFor(s)[s.pathNumber])+'">Buka jalur berikutnya</a></div>':'')+'</article></section>';
}
function switchMapSubject(s,focusSelector) {
  if(!s)return;
  const dest=pathsFor(s).find(p=>p.pathNumber===db.mapPaths?.[s.baseId]) || pathsFor(s)[0];
  nav(pathMapLink(dest));
  if(focusSelector)document.querySelector(focusSelector)?.focus({preventScroll:true});
}
function mapClick(event) {
  const button=event.target.closest(".learning-map button");
  if(!button||button.disabled)return false;
  const s=selectedMapPath();
  if(button.hasAttribute("data-map-subject")){
    const offset=Number(button.dataset.mapSubject)-subjects.findIndex(row=>row.id===s.baseId);
    const dest=subjects[Number(button.dataset.mapSubject)];
    switchMapSubject(dest,offset>0?".map-switch:last-child:not(:disabled)":".map-switch:first-child:not(:disabled)");return true;
  }
  if(button.hasAttribute("data-map-help")){
    const panel=document.getElementById("map-coach");
    panel.hidden=!panel.hidden;
    document.querySelectorAll("[data-map-help]").forEach(b=>b.setAttribute("aria-expanded",String(!panel.hidden)));
    if(!panel.hidden)panel.scrollIntoView({block:"nearest",behavior:"auto"});
    return true;
  }
  if(button.hasAttribute("data-map-step")){
    const i=Number(button.dataset.mapStep);
    if(mapUnlocked(s,i)){nav(mapRoute(s,i));return true;}
    const notice=document.getElementById("map-notice");
    const need=i<s.lessons.length?"Selesaikan pelajaran sebelumnya untuk membuka "+s.lessons[i].title+".":i===s.lessons.length?"Selesaikan ketiga pelajaran untuk membuka peti latihan.":"Selesaikan ketiga materi dan peti latihan pada jalur ini untuk meraih trofi.";
    notice.textContent=need;
    notice.hidden=false;
    return true;
  }
  return false;
}
window.mapClick=mapClick;
document.addEventListener("click",mapClick);
document.addEventListener("change", event => {
  const select = event.target;
  if (select.id !== "map-environment") return;
  const environment = validMapEnvironment(select.value);
  const backdrop = select.closest(".map-panel").querySelector(".map-generated");
  backdrop.dataset.environment = environment;
  backdrop.style.backgroundImage = environment ? mapEnvironmentImage(environment) : "";
  if (environment) db.mapEnvironment = environment;
  else delete db.mapEnvironment;
  save();
});
