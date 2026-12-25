"use strict";

const mapSpots = [[15,41],[43,24],[69,43],[60,76],[27,78]];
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
function selectedMapSubject() {return byId(db.mapSubject) || subjects[0];}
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
  return i<s.lessons.length ? s.lessons[i].title : i===s.lessons.length ? "Peti latihan" : "Trofi subtes";
}
function mapRoute(s,i) {
  if(i<s.lessons.length)return "baca/"+s.id+"/"+i;
  if(i===s.lessons.length)return "mulai/"+s.id;
  const result=db.history.find(r=>r.mode===s.id);
  return result?"hasil/"+result.id:"progres";
}
function mapTapLabel(s,i) {return i<s.lessons.length ? (mapCompleted(s,i)?"Baca ulang":"Buka pelajaran") : i===s.lessons.length?"Buka latihan":"Lihat hasil";}
function mapNode(s,i) {
  const done=mapCompleted(s,i),open=mapUnlocked(s,i),pos=mapSpots[i];
  const status=done?"done":open?"current":"locked";
  const label=mapStepTitle(s,i)+(done?", selesai":open?", tersedia":", terkunci");
  return '<button type="button" class="map-node is-'+status+'" data-map-step="'+i+'" style="--x:'+pos[0]+'%;--y:'+pos[1]+'%" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+(i<s.lessons.length?i+1:mapGlyph(i===s.lessons.length?"chest":"trophy"))+'<span class="map-node-status">'+(done?icon("check"):open?mapGlyph("play"):mapGlyph("lock"))+'</span></button>';
}
function mapPage() {
  const s=selectedMapSubject(), index=subjects.indexOf(s);
  const steps=s.lessons.length+2;
  let next=Array.from({length:steps},(_,i)=>i).find(i=>!mapCompleted(s,i)&&mapUnlocked(s,i));
  if(next===undefined)next=steps-1;
  const totalLessons=subjects.reduce((n,row)=>n+countDone(row),0);
  const trophies=subjects.filter(row=>mapCompleted(row,row.lessons.length+1)).length;
  const level=next<s.lessons.length?"Pelajaran "+(next+1)+" dari "+s.lessons.length:next===s.lessons.length?"Latihan subtes":"Subtes selesai";
  const groups=["TPS","Literasi"];
  const options=groups.map(g=>'<optgroup label="'+(g==="TPS"?"Tes Potensi Skolastik":"Tes Literasi")+'">'+subjects.filter(row=>row.group===g).map(row=>'<option value="'+row.id+'" '+(row===s?"selected":"")+'>'+esc(row.name)+'</option>').join("")+'</optgroup>').join("");
  return '<section class="learning-map" aria-label="Peta belajar UTBK">'+
    '<div class="map-toolbar"><div class="map-group" role="group" aria-label="Kelompok subtes">'+groups.map(g=>'<button type="button" data-map-group="'+g+'" aria-pressed="'+(s.group===g)+'">'+mapGlyph(g==="TPS"?"compass":"scroll")+' '+g+'</button>').join("")+'</div>'+
    '<div class="map-picker"><select aria-label="Pilih salah satu dari tujuh subtes" data-map-select>'+options+'</select>'+icon("chevron")+'</div>'+
    '<a class="map-totals" href="#progres" aria-label="'+totalLessons+' pelajaran selesai dan '+trophies+' trofi subtes. Buka statistik."><span title="Pelajaran selesai">'+mapGlyph("scroll")+'<b>'+totalLessons+'</b></span><span title="Trofi subtes">'+mapGlyph("trophy")+'<b>'+trophies+'</b></span></a></div>'+
    '<div class="map-tabs" aria-label="Pilihan belajar"><span aria-current="page">'+mapGlyph("map")+' Peta belajar</span><a href="#materi">'+icon("book")+' Daftar materi</a><a href="#mulai/'+s.id+'">'+icon("quiz")+' Latihan subtes</a></div>'+
    '<article class="map-panel"><header class="map-heading"><button type="button" class="map-switch" data-map-subject="'+(index-1)+'" aria-label="Subtes sebelumnya" '+(index===0?"disabled":"")+'>'+icon("back")+'</button>'+
    '<div><p>'+s.group+' <span>·</span> SUBTES '+(index+1)+' DARI '+subjects.length+'</p><h1>'+esc(s.name)+'</h1></div>'+
    '<button type="button" class="map-switch" data-map-subject="'+(index+1)+'" aria-label="Subtes berikutnya" '+(index===subjects.length-1?"disabled":"")+'>'+icon("chevron")+'</button></header>'+
    '<div class="map-scene"><div class="map-generated" aria-hidden="true"></div>'+
    '<svg class="map-trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="M150 410 Q290 319 430 240 Q573 210 690 430 Q803 615 600 760 Q450 839 270 780"/></svg>'+
    '<button type="button" class="map-guide" data-map-help aria-label="Buka bantuan Bibi"><img src="./bibi.webp" alt="" width="120" height="120"></button>'+
    Array.from({length:steps},(_,i)=>mapNode(s,i)).join("")+'<div class="map-notice" id="map-notice" role="status" hidden></div></div>'+
    '<div class="map-tools"><button type="button" data-map-help aria-expanded="false" aria-controls="map-coach">'+icon("chat")+' Tanya Bibi</button><a href="#mulai/'+s.id+'">'+mapGlyph("chest")+' Tantangan subtes</a></div>'+
    '<section class="map-coach" id="map-coach" hidden><h2>Bibi bantu belajar</h2><p>'+esc(mapHints[s.id])+'</p>'+
    '<details><summary>Lihat contoh materi</summary><p>'+esc(s.lessons[Math.min(next,s.lessons.length-1)].example)+'</p></details></section>'+
    '<div class="map-lesson"><div><p>'+level+'</p><h2>'+esc(mapStepTitle(s,next))+'</h2><span>'+icon("book")+' '+countDone(s)+'/'+s.lessons.length+' materi selesai</span></div><a class="map-cta" href="#'+mapRoute(s,next)+'">'+mapGlyph("play")+' '+mapTapLabel(s,next)+'</a></div></article></section>';
}
function switchMapSubject(s,focusSelector) {
  if(!s)return;
  db.mapSubject=s.id;save();render();
  if(focusSelector)document.querySelector(focusSelector)?.focus({preventScroll:true});
}
function mapClick(event) {
  const button=event.target.closest(".learning-map button");
  if(!button||button.disabled)return false;
  const s=selectedMapSubject();
  if(button.hasAttribute("data-map-subject")){
    const offset=Number(button.dataset.mapSubject)-subjects.indexOf(s);
    const dest=subjects[Number(button.dataset.mapSubject)];
    switchMapSubject(dest,offset>0?".map-switch:last-child:not(:disabled)":".map-switch:first-child:not(:disabled)");return true;
  }
  if(button.hasAttribute("data-map-group")){
    const group=button.dataset.mapGroup;
    if(s.group!==group)switchMapSubject(subjects.find(row=>row.group===group),'[data-map-group="'+group+'"]');
    return true;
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
    const need=i<s.lessons.length?"Selesaikan pelajaran sebelumnya untuk membuka "+s.lessons[i].title+".":i===s.lessons.length?"Selesaikan ketiga pelajaran untuk membuka peti latihan.":"Selesaikan seluruh pelajaran dan latihan subtes untuk meraih trofi.";
    notice.textContent=need;
    notice.hidden=false;
    return true;
  }
  return false;
}
window.mapClick=mapClick;
document.addEventListener("click",mapClick);
document.addEventListener("change",event=>{
  if(event.target.matches("[data-map-select]"))switchMapSubject(byId(event.target.value),"[data-map-select]");
});
