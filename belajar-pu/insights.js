(function insights(){
 'use strict';
 const dayMs=86400000;
 const escape=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const fmt=(date,options)=>date.toLocaleDateString('id-ID',options||{day:'numeric',month:'long',year:'numeric'});
 const stamp=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const asDate=s=>/^\d{4}-\d{2}-\d{2}$/.test(s||'')?new Date(s+'T12:00:00'):null;
 const offset=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n,12);
 const serial=d=>Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/dayMs;
 const empty=()=>({total:0,correct:0,seconds:0});
 const percent=v=>v.total?Math.round(100*v.correct/v.total)+'%':'—';
 const mean=v=>v.total?Math.round(v.seconds/v.total)+' dtk':'—';
 const button=(kind,label)=>'<button type="button" data-start="'+kind+'">'+label+'</button>';
 const link=(id,label)=>'<a class="path-link" href="#materi/'+encodeURIComponent(String(id))+'">'+escape(label)+'</a>';
 const title=(h,p)=>'<header class="section-head"><h1>'+h+'</h1><p class="subtitle">'+p+'</p></header>';
 const card=(h,inner)=>'<section class="card"><h2>'+h+'</h2>'+inner+'</section>';
 function snapshot(state,lessons,bank){
   const now=new Date(), today=stamp(now),exam=asDate(state.profile?.date);
   const days=exam&&Number.isFinite(exam.getTime())?serial(exam)-serial(now):null;
   const minutes=Math.max(1,Math.min(1440,Math.floor(Number(state.profile?.minutes)||30)));
   const available=new Set(lessons.map(l=>l.id));
   const qs=new Map(bank.map(q=>[q.id,q]));
   const missed=Object.entries(state.mistakes||{}).map(([id,m])=>({...m,id,q:qs.get(id)}))
     .filter(x=>x.q&&available.has(x.q.lesson)).sort((a,b)=>String(a.due).localeCompare(String(b.due))||a.id.localeCompare(b.id));
   const due=missed.filter(x=>x.due<=today);
   const perf= typeof globalThis.PU?.stats==='function'?globalThis.PU.stats():{...empty(),topics:{},domains:{},weeks:[]};
   const history=state.history||[];
   const diagnostic=history.slice().reverse().find(r=>r.kind==='diagnostic');
   const diagnostics={};
   if(diagnostic) (diagnostic.ids||[]).forEach((id,i)=>{
     const lesson=qs.get(id)?.lesson;
     if(!lesson||!Array.isArray(diagnostic.marks))return;
     const v=diagnostics[lesson]||(diagnostics[lesson]={total:0,correct:0});
     v.total++; if(diagnostic.marks[i]===true)v.correct++;
   });
   const done=new Set(state.completed||[]),weight=l=>{
     const t=perf.topics?.[l.id],d=diagnostics[l.id];
     if(!t?.total&&!d?.total)return 0.5;
     return ((t?.correct||0)+(d?.correct||0)+1)/((t?.total||0)+(d?.total||0)+2);
   };
   const ranked=lessons.slice().sort((a,b)=>Number(done.has(a.id))-Number(done.has(b.id))||weight(a)-weight(b)||a.level-b.level||a.title.localeCompare(b.title,'id'));
   return {now,today,days,minutes,exam,missed,due,perf,diagnostic,ranked,done};
 }
 function settings(state){
   const date=escape(state.profile?.date||''),minutes=Number(state.profile?.minutes)||30;
   return '<section class="panel"><h2>Jadwal pribadi</h2><form id="prefs" class="stack"><label>Tanggal ujian pada kartu peserta <input name="exam" type="date" value="'+date+'"></label><label>Menit belajar per hari <input name="minutes" type="number" min="1" max="1440" step="1" required value="'+escape(minutes)+'"></label><button type="submit">Simpan jadwal</button></form></section>'+
    '<section class="panel"><h2>Cadangan progres</h2><p>Ekspor progres sebelum berganti HP atau menghapus data browser. Mengimpor cadangan akan mengganti progres belajar Penalaran Umum di browser ini.</p><div class="actions"><button type="button" data-action="export">Ekspor cadangan</button><label>Impor cadangan JSON <input id="import-file" type="file" accept="application/json,.json"></label></div></section>';
 }
 function plan(state,lessons,bank){
   const s=snapshot(state,lessons,bank),n=s.ranked.length;
   const dayText=s.days==null?'Isi tanggal ujianmu untuk melihat hitung mundur.':s.days<0?'Tanggal ujian yang tersimpan telah lewat.':s.days===0?'Hari ini jadwal ujianmu.':'Tersisa '+s.days+' hari menuju ujianmu.';
   let html=title('Rencana belajar','Penalaran Umum')+'<section class="panel"><p class="kicker">'+escape(fmt(s.now,{weekday:'long',day:'numeric',month:'long'}))+'</p><h2>'+dayText+'</h2><p>'+s.minutes+' menit per hari'+(s.exam?' · Jadwal ujian '+escape(fmt(s.exam)):'')+'</p></section>';
   if(!s.diagnostic)html+=card('Mulai dengan tes awal','<p>Kerjakan tes awal 20 menit untuk memetakan kemampuan induktif, deduktif, dan kuantitatif. Rencana ini akan mengutamakan topik yang masih perlu dilatih.</p>'+button('diagnostic','Mulai tes awal'));
   if(!n)return html+settings(state);
   const first=s.ranked[0];
   const unmastered=s.ranked.filter(l=>!s.done.has(l.id)).length;
   const horizon=s.days==null?7:Math.max(1,Math.min(7,s.days));
   const usableDays=s.days!=null&&s.days>0?s.days:7;
   const dailyTarget=Math.max(1,Math.ceil(unmastered/usableDays));
   const capacity=Math.max(1,Math.floor(s.minutes/15));
   const perDay=Math.min(dailyTarget,capacity,n);
   html+=card('Pelajari ini berikutnya','<p>'+link(first.id,first.title)+'</p><p>'+(!s.diagnostic?'Materi awal ini bisa kamu coba sambil menunggu hasil tes awal.':s.done.has(first.id)?'Seluruh materi telah lulus cek paham. Ulangi topik dengan hasil terendah.':'Urutan ini mengutamakan materi yang belum tuntas dan akurasi yang masih rendah.')+'</p>');
   let body='';
   const scheduled=new Set();
   for(let i=0;i<horizon;i++){
     const date=offset(s.now,i),key=stamp(date);
     const count=s.missed.filter(m=>i===0?m.due<=key:m.due===key).length;
     const review=count?Math.min(Math.max(1,Math.round(s.minutes*.25)),count*3,s.minutes):0;
     const available=s.minutes-review;
     const candidates=s.ranked.filter(l=>!scheduled.has(l.id)&&!s.done.has(l.id)).slice(0,perDay);
     const assigned=available?candidates:[];
     assigned.forEach(l=>scheduled.add(l.id));
     const practice=available>=8&&assigned.length?Math.max(2,Math.round(available*.3)):assigned.length?0:available;
     const read=available-practice;
     const activities=[];
     if(review)activities.push('<li>'+review+' menit · Ulangi '+count+' soal di <a href="#buku">Buku Salah</a>.</li>');
     if(read)activities.push('<li>'+read+' menit · '+assigned.map(l=>link(l.id,l.title)).join(' dan ')+' ('+ (s.minutes<15?'lanjutkan materi sesuai waktu':'konsep dan cek paham')+').</li>');
     if(practice)activities.push('<li>'+practice+' menit · '+(i===0?button('adaptive','Latihan adaptif'):'Latihan adaptif')+'.</li>');
     body+='<article class="card"><h3>'+escape(i===0?'Hari ini':fmt(date,{weekday:'long'}))+' · '+escape(fmt(date,{day:'numeric',month:'short'}))+'</h3><ul>'+activities.join('')+'</ul></article>';
   }
   html+='<section><h2>Jadwal '+horizon+' hari</h2><p>'+(s.days!=null&&s.days>0?unmastered+' materi belum tuntas untuk '+s.days+' hari tersisa. ':'')+'Waktu di bawah mengikuti target '+s.minutes+' menit per hari.</p><div class="grid">'+body+'</div></section>';
   return html+settings(state);
 }
 function stats(state,lessons,bank){
   const s=snapshot(state,lessons,bank),p=s.perf;
   const summary=v=>'<td>'+v.correct+' / '+v.total+'</td><td>'+percent(v)+'</td><td>'+mean(v)+'</td>';
   const table=(caption,label,rows)=>'<div class="panel" style="overflow-x:auto"><table><caption><strong>'+caption+'</strong></caption><thead><tr><th scope="col">'+label+'</th><th scope="col">Benar / soal</th><th scope="col">Akurasi</th><th scope="col">Rerata waktu</th></tr></thead><tbody>'+rows+'</tbody></table></div>';
   const row=(name,v)=>'<tr><th scope="row">'+name+'</th>'+summary(v||empty())+'</tr>';
   let html=title('Statistik belajar','Akurasi dan rerata waktu dihitung dari soal yang sudah kamu jawab. Soal kosong tetap terlihat pada hasil sesi.');
   html+=table('Menurut subtes','Subtes',row('Penalaran Umum',p));
   html+=table('Bagian Penalaran Umum','Bagian',['Induktif','Deduktif','Kuantitatif'].map(d=>row(escape(d),p.domains?.[d])).join(''));
   html+=table('Menurut topik','Topik',lessons.map(l=>row(link(l.id,l.title),p.topics?.[l.id])).join(''));
   const weeks=p.weeks||[];
   if(weeks.length){
     const bars=weeks.map(w=>{
       const value=w.total?Math.round(100*w.correct/w.total):0;
       const date=asDate(w.start),label=date?fmt(date,{day:'numeric',month:'short'}):w.start;
       return '<div class="week-col"><div class="bar-track" aria-hidden="true" style="--pct:'+value+'%"><i style="--pct:'+value+'%"></i></div><strong>'+percent(w)+'</strong><span>'+escape(label)+'</span><span class="meta">'+w.correct+'/'+w.total+'</span></div>';
     }).join('');
     html+=card('Perkembangan mingguan','<p>Akurasi per minggu sejak hari Senin. Angka di bawah setiap batang menunjukkan jumlah benar dan jumlah soal.</p><div class="week-chart">'+bars+'</div>');
   }
   const l=s.ranked[0];
   if(l)html+=card('Pelajari ini berikutnya',p.total?'<p>'+link(l.id,l.title)+'</p>':'<p>Mulai tes awal agar rekomendasi menggunakan hasil belajarmu.</p>'+button('diagnostic','Mulai tes awal'));
   return html;
 }
 function book(state,lessons,bank){
   const s=snapshot(state,lessons,bank),titles=new Map(lessons.map(l=>[l.id,l.title]));
   const rows=items=>'<ul class="stack">'+items.map(m=>{
     const due=asDate(m.due);
     return '<li><strong>'+escape(titles.get(m.q.lesson))+'</strong><p>'+escape(m.q.prompt)+'</p><span class="meta">Jadwal '+escape(due?fmt(due):m.due)+' · Salah '+Math.max(1,Number(m.wrong)||1)+' kali</span> '+link(m.q.lesson,'Buka materi')+'</li>';
   }).join('')+'</ul>';
   const future=s.missed.filter(m=>m.due>s.today);
   return title('Buku Salah','Soal yang belum dikuasai dijadwalkan untuk diulang pada hari ke-1, ke-3, dan ke-7.')+
     card('Perlu diulang hari ini · '+s.due.length,s.due.length?button('review','Mulai ulang soal')+rows(s.due):'<p>Belum ada soal yang jatuh tempo hari ini.</p>')+
     card('Jadwal berikutnya · '+future.length,future.length?rows(future):'<p>Belum ada pengulangan yang terjadwal.</p>');
 }
 globalThis.PUInsights={plan,stats,book,settings};
})();
