/* Materi dan latihan orisinal UTBK OTW. */
(() => {
function curriculum(){
 const data=[
 ['d1',1,'Membaca arah syarat',['Kalimat “jika P, maka Q” menjamin Q saat P terjadi. Jika P absen, kalimat itu belum memberi kabar tentang Q. Satu hasil dapat dicapai melalui beberapa jalan.','Jika Q ternyata tidak terjadi, P juga mustahil terjadi. Andaikan P tetap terjadi. Aturan akan mewajibkan Q, bertentangan dengan pengamatan. Kata “hanya jika” menunjukkan syarat wajib. “P hanya jika Q” tetap berarti P memerlukan Q.'],['Periksa pemicu P','Jika P terjadi, tandai Q','Jika Q absen, coret P'],[
 ['Setiap penonton dengan tiket balkon memperoleh gelang ungu. Fira tidak memperoleh gelang ungu. Mungkinkah tiketnya tiket balkon?',['Andaikan Fira memegang tiket balkon.','Aturannya akan memberi Fira gelang ungu, padahal ia tidak memperolehnya.','Pengandaian itu gugur. Tiket Fira pasti bukan tiket balkon.']],
 ['Semua kios yang lolos inspeksi menerima stiker biru. Kios Melur menerima stiker biru. Apakah ia pasti lolos?',['Lolos cukup untuk memperoleh stiker.','Pengelola mungkin juga memberi stiker kepada kios peserta pelatihan. Ini masih cocok dengan aturan.','Menemukan stiker belum menentukan apakah Kios Melur lolos.']]],'Waspadai simpulan tentang pemicu yang hanya didasarkan pada akibat. Cari cara lain memperoleh akibat yang sama.','Coret keadaan yang mempunyai pemicu tetapi kehilangan akibat wajibnya.'],
 ['d2',2,'Simpulan dari anggota kelompok',['“Semua A adalah B” menempatkan seluruh anggota A di dalam B. Lingkaran B boleh lebih luas. “Tidak ada A yang C” menutup irisan A dengan C. “Sebagian” berarti setidaknya satu, dan tetap benar jika kebetulan seluruh anggota memenuhi syarat.','Dua informasi tentang “sebagian” dapat membicarakan anggota berbeda. Jika bacaan membatasi audit pada beberapa nama, gunakan satu baris per nama. Pindahkan fakta antarbaris hanya bila kuota memaksa.'],['Tandai anggota yang ada','Ikuti aturan untuk anggota itu','Periksa kuota dan irisan'],[
 ['Semua naskah terjemahan disimpan di rak timur. Sebagian naskah hibah diterjemahkan. Apakah rak timur memuat naskah hibah?',['Ambil satu naskah hibah yang pasti diterjemahkan.','Aturan pertama menaruh naskah itu di rak timur.','Setidaknya satu naskah hibah ada di rak timur. Jumlah yang lain belum diketahui.']],
 ['Ada relawan yang mahir mendaki. Ada relawan yang bisa menyelam. Haruskah satu orang menguasai keduanya?',['Coba beri dua nama. Ira mendaki dan Yudi menyelam.','Kedua informasi awal terpenuhi walaupun Ira dan Yudi berbeda.','Menguasai keduanya mungkin, tetapi belum dapat dipastikan.']]],'Dua kata “ada” bisa menunjuk orang berbeda. Kesamaan kelompok belum membuat keduanya menunjuk satu anggota.','Beri nama sementara pada setiap contoh yang dijamin ada. Gabungkan nama bila petunjuk memaksa.'],
 ['d3',2,'Menggabungkan syarat dan alternatif',['Pada “jika A dan B, maka C”, kedua pemicu harus hadir bersama. Pada “jika A atau B, maka C”, satu pemicu cukup. Kata “atau” mengizinkan keduanya, kecuali tertulis “tepat satu” atau “tidak keduanya”.','Saat pilihan bercabang, pisahkan kasusnya dan catat akibatnya. Simpulan wajib benar jika setiap cabang yang masih cocok dengan aturan menghasilkan simpulan itu.'],['Tandai fakta awal','Pisahkan alternatif','Cari hasil yang sama di semua cabang'],[
 ['Bioskop membuka loket tambahan jika antrean panjang dan dua kasir hadir. Antrean panjang, jumlah kasir belum diketahui. Apakah loket tambahan pasti dibuka?',['Pemicu terdiri atas dua bagian. Panjang antrean sudah diketahui.','Satu kasir saja masih cocok dengan data. Dalam kasus ini pemicu lengkap belum terjadi.','Aturan belum mewajibkan loket dibuka.']],
 ['Pameran memakai tenda atau aula, boleh keduanya. Penggunaan tenda mewajibkan lampu cadangan. Aula juga mewajibkannya. Apa yang dapat dipesan sebelum tempat ditentukan?',['Ada tiga cabang, yaitu tenda saja, aula saja, atau keduanya.','Semua cabang yang memakai tenda perlu lampu. Cabang yang hanya memakai aula juga perlu lampu.','Lampu cadangan wajib dipesan pada semua pilihan.']]],'Cari penanda “tepat satu” sebelum mencoret kemungkinan keduanya.','Catat hasil tiap cabang. Bila semua mencapai akibat yang sama, hentikan percabangan.'],
 ['d4',3,'Menguji urutan dan jarak posisi',['“Lebih awal” menentukan arah. “Tepat sesudah” juga menentukan jarak satu petak. Jika ada satu kegiatan di antara X dan Y, posisi keduanya berselisih dua. Bila arah belum disebut, keduanya dapat saling bertukar tempat.','Taruh batas paling ketat terlebih dahulu. Gabungkan pasangan berdampingan menjadi blok. Satu urutan sah membuktikan “mungkin”. Untuk membuktikan “pasti”, semua urutan yang melanggar simpulan harus gugur.'],['Gambar petak posisi','Letakkan blok atau jarak tetap','Uji semua batas yang tersisa'],[
 ['Empat lagu K, L, M, N dibawakan satu kali. L tepat sesudah K. M terakhir. N mendahului K. Tentukan urutannya.',['M mengisi petak 4. Blok K–L berada di 1–2 atau 2–3.','Blok di 1–2 membuat N mustahil mendahului K.','Blok di 2–3 dan N di petak 1. Urutannya N, K, L, M.']],
 ['Empat bus P, Q, R, S masuk garasi. Ada satu bus di antara P dan Q. R mendahului P. Apakah Q pasti lebih awal daripada P?',['Pisahkan dua kemungkinan arah jarak.','R, P, S, Q sah dan P lebih awal. Q, R, P, S juga sah dan Q lebih awal.','Kedua arah mungkin. Urutan P dan Q belum pasti.']]],'“Sebelum” masih mengizinkan kegiatan lain di antaranya. Hanya jadikan blok jika tertulis “tepat” atau “langsung”.','Untuk membantah kata “selalu”, cari satu urutan lengkap yang mematuhi aturan tetapi melanggar simpulan.'],
 ['d5',3,'Memilih anggota dengan kuota',['Kuota mengatur jumlah anggota. Syarat pasangan mengatur siapa yang dapat hadir bersama. “Tepat satu dari A dan B” sekaligus melarang keduanya hadir dan melarang keduanya absen.','Jika satu pilihan memaksa anggota tambahan melebihi kuota, cabangnya gugur. Jika terlalu banyak calon sudah gugur, periksa apakah sisanya cukup untuk memenuhi kuota.'],['Catat kuota dan pasangan','Uji pilihan dan ikuti akibatnya','Periksa tempat kosong yang tersisa'],[
 ['Dari alat S, T, U, V, W, regu membawa tepat tiga. S dan T harus bersama atau sama-sama ditinggal. U tidak boleh bersama S. Jika U dibawa, apa pilihannya?',['U membuat S harus ditinggal. T ikut ditinggal karena berpasangan dengan S.','Ada dua tempat kosong dan hanya V serta W tersisa.','Pilihan satu-satunya U, V, W.']],
 ['Tiga dari lima stan A, B, C, D, E mendapat listrik. Tepat satu dari A dan B terpilih. Jika D dipilih, C juga wajib dipilih. Bisakah A dan D dipilih bersama?',['Andaikan A dan D dipilih. A membuat B ditinggal.','D mewajibkan C, sehingga tiga tempat diisi A, C, D.','Periksa semua aturan. Tepat satu dari A dan B dipilih dan D ditemani C. Pilihan ini mungkin.']]],'“Jika A ikut, B ikut” masih mengizinkan B ikut sendirian. Periksa arah implikasi sebelum menjadikannya pasangan tetap.','Hitung kembali setiap kelompok akhir. Periksa juga aturan yang melarang dua anggota sama-sama absen.']
 ];
 return data.map(([id,level,title,concept,diagram,examples,trap,tip])=>({id,level,title,domain:'Deduktif',concept,diagram,examples:examples.map(([prompt,steps])=>({prompt,steps})),trap,tip}));
}

function contexts(){
const make=s=>s.trim().split('\n').map(line=>line.split('|'));
return {
facts:make(`
Pengamat angkutan pelajar memeriksa catatan layanan pada jam pulang sekolah. Keputusan diumumkan untuk tiap trayek secara terpisah.|trayek|menambah armada|membuka halte sementara|memperpanjang jam layanan|menugaskan pengawas
Koordinator pekan kebudayaan mengevaluasi usulan komunitas sebelum membagi ruang dan jadwal. Tanda pada lembar kurasi menunjukkan keputusan yang berlaku.|usulan|mendapat ruang utama|mendapat juru bahasa|menerima bantuan promosi|memperoleh jadwal siang
Tim restorasi memeriksa perlakuan dokumen yang tiba di pusat arsip. Dokumen dapat menerima beberapa perlakuan sekaligus.|dokumen|menjalani pengeringan|masuk ruang steril|dipindai ulang|mendapat sampul pelindung
Panel dana warga menilai proyek sebelum mengumumkan hasil. Sekretaris diminta membaca ulang dukungan yang diterima tiap proyek.|proyek|mendapat pendamping|memperoleh ruang kerja|menerima surat dukungan|masuk daftar publikasi
Petugas pasar memeriksa fasilitas pedagang selama renovasi. Dukungan yang tercantum dalam lembar layanan benar-benar diberikan.|pedagang|memakai meja lipat|memperoleh tenda|menerima papan nama|memakai gudang bersama
Redaksi buletin menyusun anggaran dengan melihat proses penyiapan tiap artikel. Sebuah artikel dapat tercatat dalam beberapa keputusan.|artikel|masuk halaman depan|memuat infografik|mendapat ulasan pakar|memiliki versi audio
Museum mengatur kunjungan rombongan sekolah. Panitia perlu menyimpulkan kebutuhan tiap rombongan berdasarkan fasilitas hari kunjungan.|rombongan|memasuki galeri timur|mendapat pemandu|memakai ruang diskusi|meminjam perangkat audio
Koperasi menghitung kebutuhan pendampingan kelompok tani. Setiap jenis dukungan direkap bagi tiap kelompok pada musim yang sama.|kelompok|mendapat bibit|memakai traktor bersama|mengikuti pelatihan|menerima kunjungan penyuluh
Laboratorium pendidikan mencatat proses pemeriksaan sampel. Seluruh aturan yang diberikan berlaku untuk satu angkatan.|sampel|melalui penyaringan|masuk ruang dingin|menjalani uji warna|mendapat label kuning
Forum film mencatat fasilitas untuk karya yang masuk. Tim teknis menafsirkan lembar kurasi sebelum menyiapkan perangkat pada hari tayang.|karya|mendapat sesi diskusi|memakai layar besar|menyertakan takarir|diputar siang hari
Petugas perpustakaan menilai tindakan yang berlaku untuk tiap pengajuan. Ia memeriksa agar keputusan sesuai dengan ketentuan layanan.|pengajuan|mendapat perpanjangan|memerlukan formulir|masuk daftar tunggu|memperoleh nomor antrean
Sekolah mengevaluasi fasilitas tiap kelas selama pekan praktik. Untuk menata jadwal ruang, petugas memperhatikan status yang tercatat.|kelas|memakai ruang komputer|menerima perangkat pinjaman|mendapat asisten|memakai proyektor
Pengurus pertandingan menyimpan data fasilitas tiap regu selama penyisihan. Petunjuk berlaku untuk satu putaran yang sama.|regu|mendapat loker|menggunakan lapangan dalam|menerima jadwal pagi|mendapat petugas pendamping
Panitia karya ilmiah memeriksa antrean penilaian laporan. Tindakan yang sudah disetujui tercantum pada formulirnya.|laporan|mendapat catatan penilai|menjalani presentasi|masuk arsip contoh|mendapat nomor revisi
Pusat pelatihan menyusun rekap fasilitas tiap lokakarya. Petugas memakainya untuk menentukan dukungan yang perlu disiapkan.|lokakarya|menerima kit praktik|memakai meja bundar|memiliki sesi malam|memperoleh fasilitator
Dalam uji layanan pesan antar, petugas mencatat perlakuan tiap kiriman. Rekap berlaku untuk satu perjalanan dari pengambilan hingga tujuan.|kiriman|memakai wadah kaku|mendapat pelindung|menjalani penimbangan ulang|memakai segel tambahan
Pengurus kampung memeriksa pekerjaan pemeliharaan tiap taman bermain. Lembar bulan ini hanya menandai pekerjaan yang dilaksanakan.|taman|mendapat lampu baru|menjalani pengecatan|memperoleh papan informasi|mendapat bangku
Koordinator seni menelaah kebutuhan teknis tiap penampilan. Sebelum membagi giliran kru, ia memeriksa fasilitas yang digunakan.|penampilan|memakai mikrofon nirkabel|membutuhkan layar|memakai panggung luar|mendapat pencahayaan khusus
Penyelenggara bazar membaca berkas fasilitas tiap gerai. Petugas menggunakan keputusan akhir sebab pengajuan awal belum tentu disetujui.|gerai|memperoleh sambungan listrik|memakai etalase|menerima alat kebersihan|memakai meja tambahan
Pengelola penerbitan kampus menelaah produksi tiap modul ajar. Keputusan teknis diperlukan untuk memeriksa biaya.|modul|terbit dalam cetakan|mendapat ilustrasi|memiliki latihan digital|menjalani penyuntingan tambahan
Pengelola jalur wisata meninjau layanan setiap rute. Ia memakai lembar operasional untuk periode kunjungan yang sama.|rute|melewati menara pandang|menyediakan pemandu|memakai jalur pendek|menyediakan tempat berteduh
Tim festival buku mencatat kebutuhan tiap sesi. Petugas menyiapkan perlengkapan berdasarkan catatan yang sudah disahkan.|sesi|memakai panggung kecil|disiarkan langsung|memiliki penerjemah|menyediakan bahan bacaan
Bengkel sepeda memeriksa tindakan untuk tiap unit pinjaman sekolah. Formulir membedakan pemeliharaan dan pemeriksaan yang dilakukan.|unit|mendapat rem baru|menjalani uji jalan|memperoleh lampu|menjalani penggantian rantai
Pengelola observatorium mencatat perlengkapan dan akses tiap pengunjung terdaftar. Petugas berpedoman pada rekap jadwal malam itu.|pengunjung|memakai teropong utama|meminjam senter merah|masuk kubah timur|mendapat peta langit`),
queues:make(`
Lima tim menyiarkan laporan lapangan secara bergiliran. Semua laporan masuk dalam satu siaran dan mendapat satu giliran.|laporan|cuaca,pasar,jalan,kebun,sungai
Perpustakaan menjadwalkan lima pelatihan pada lima pagi berturut-turut. Ruangan yang sama dipakai oleh semua pelatihan.|pelatihan|katalog,resensi,arsip,cerita,ilustrasi
Kurator menata lima benda pada rak panjang. Pengunjung mengikuti urutannya dari kiri ke kanan.|benda|kendi,kapak,arca,manik,relief
Operator memasukkan lima adegan ke dalam satu pemutaran. Setiap adegan mendapat satu nomor pada daftar putar.|adegan|hujan,kemarau,panen,pasar,perayaan
Manajer kantin mencoba lima menu pada lima hari layanan berturutan. Setiap menu mendapat satu hari.|menu|soto,pecel,gado-gado,rawon,ketoprak
Lima peserta mempresentasikan poster dalam satu ruang. Satu peserta mendapat satu giliran.|poster|angin,surya,ombak,biogas,panas bumi
Teknisi memeriksa lima wahana sebelum rekreasi dibuka. Rute kerjanya mematuhi batas penjadwalan yang disepakati.|wahana|komidi putar,perahu,ayunan,kereta,kincir
Pemandu menyusun urutan persinggahan satu rombongan. Setiap lokasi dikunjungi tepat satu kali.|lokasi|embung,mercusuar,menara,kebun,dermaga
Lima bagian majalah menempati lima halaman berurutan. Setiap bagian memakai satu halaman.|bagian|profil,opini,cerpen,sains,ulasan
Pelatih membagi sesi menjadi lima aktivitas berurutan. Tiap aktivitas dijalankan satu kali.|aktivitas|lari,lompat,lempar,renang,dayung
Lima pesanan diselesaikan secara bergantian oleh satu perajin. Tiap pesanan mendapat satu giliran pengerjaan.|pesanan|tenun,rajut,batik,anyam,sulam
Lima tanaman diperlihatkan bergantian dalam pameran daring. Urutan layar menentukan tanaman yang dilihat lebih awal.|tanaman|anggrek,melati,kenanga,mawar,teratai
Lima ruas jalan diperiksa bergiliran pada satu malam. Setiap ruas mendapat satu giliran dalam jadwal.|ruas|Cendana,Pinus,Palem,Bambu,Jati
Bengkel membagi lima pekerjaan ke dalam lima slot. Papan dibaca dari slot paling awal sampai paling akhir.|pekerjaan|finishing,ukiran,perakitan,pelapisan,pemeriksaan
Majelis mendengar lima perwakilan pada lima giliran. Tidak ada perwakilan yang mendapat giliran kedua.|perwakilan|pesisir,dataran,lereng,hulu,hilir`),
choices:make(`
Perpustakaan keliling memilih kegiatan pada satu kunjungan. Seluruh kegiatan terpilih masuk jadwal yang sama.|kegiatan|mendongeng,melukis,origami,berpuisi,bermain peran
Tim ekspedisi membawa perlengkapan pada kendaraan inspeksi. Barang yang dimuat ikut selama perjalanan.|benda|tripod,radio,senter,kompas,tenda
Komite taman menetapkan fasilitas yang dikerjakan tahun ini. Hanya usulan terpilih akan masuk anggaran.|fasilitas|kanopi,jalur batu,bangku,lampu,air mancur
Redaksi menyusun edisi khusus. Rubrik yang dipilih dimuat bersama pada edisi yang sama.|rubrik|arsitektur,kuliner,lingkungan,pendidikan,budaya
Pusat pelatihan membuka kelas akhir pekan. Pendaftaran dibuka hanya untuk cabang yang terpilih.|cabang|fotografi,kriya,teater,tari,musik
Laboratorium sekolah memilih alat untuk kunjungan belajar. Kapasitas wadah membatasi perlengkapan yang bisa diangkut.|alat|neraca,prisma,pipet,lup,magnet
Pengelola kebun memilih komoditas untuk satu petak demonstrasi. Pilihan berlaku bagi seluruh masa tanam.|komoditas|sorgum,kedelai,wijen,kacang hijau,jagung
Tim produksi memilih lokasi pengambilan gambar. Pengaturan kru membuat pilihannya saling berkaitan.|lokasi|alun-alun,stasiun,pantai,bukit,danau
Pengelola pusat warga menyeleksi kelas periode pertama. Lima usulan bersaing untuk jadwal yang tersedia.|kelas|memasak,menjahit,berkebun,mendesain,merakit
Tim pameran menentukan bahan untuk meja demonstrasi. Pilihan harus mematuhi aturan ruang pamer.|bahan|kertas,kaca,kayu,logam,kain
Panitia olahraga membuka nomor lomba pada hari penutupan. Semua batas perlengkapan perlu dipatuhi.|nomor|sprint,estafet,tolak peluru,loncat jauh,jalan cepat
Forum pemuda mengundang kelompok sebagai wakil kecamatan. Susunan disepakati sebelum undangan dikirim.|kelompok|Merapi,Lawu,Semeru,Sumbing,Slamet
Dapur demonstrasi membeli buah untuk sesi mencicipi. Pemilihan dibatasi perjanjian dengan pemasok.|buah|mangga,nanas,melon,jambu,pepaya
Studio memilih purwarupa untuk ditampilkan kepada pengunjung. Kehadiran teknisi menentukan pilihan yang bisa dipajang bersama.|purwarupa|kapsul,roda,lengan,rel,sayap
Komisi sejarah memilih tema untuk brosur lapangan. Seluruh tema terpilih dicetak dalam satu edisi.|tema|pelayaran,perdagangan,irigasi,tenun,aksara`)};
}

function factsWorld(t,j,ctx){
 const N=n=>Array.from({length:n},(_,i)=>i),R=(text,test)=>({text,test}),bit=(n,k)=>!!(n&(1<<k));
 const shift=(a,k)=>a.slice(k%a.length).concat(a.slice(0,k%a.length));
 const [intro,noun,...verbs]=ctx.facts[(5*j+[0,0,16,8][t])%24];
 const s=shift(verbs,Math.floor(j/(t===2?4:3))).slice(0,t===2?3:4),st=(k,v)=>(v?'':'tidak ')+s[k];
 let rules,claims,universe,describe,unit,hints,base=intro,legend='';
 if(t===2){
  const ids=['I','II','III'],[p,q,r]=shift(N(3),Math.floor(j/2));
  const every=(a,b)=>R('Setiap '+noun+' yang '+s[a]+' juga '+s[b],m=>m.every(x=>!bit(x,a)||bit(x,b)));
  const apart=(a,b)=>R('Tidak ada '+noun+' yang sekaligus '+s[a]+' dan '+s[b],m=>m.every(x=>!(bit(x,a)&&bit(x,b))));
  const count=(a,n)=>R('Tepat '+n+' dari tiga '+noun+' '+s[a],m=>m.filter(x=>bit(x,a)).length===n);
  const fact=(k,a,v)=>R(noun+' '+ids[k]+' '+st(a,v),m=>bit(m[k],a)===v);
  rules=[
  [every(0,1),apart(1,2),count(0,1),fact(p,0,true),fact(q,2,true)],
  [every(1,0),count(0,2),count(1,2),fact(p,1,true),apart(1,2)],
  [every(0,2),count(0,2),count(2,2),fact(r,2,false),fact(q,1,false)],
  [apart(0,1),every(1,2),count(1,1),count(0,2),fact(q,0,false)],
  [every(0,1),apart(0,2),count(1,2),count(0,2),fact(p,2,true)],
  [every(2,1),count(1,1),count(2,1),fact(q,1,false),fact(r,0,true)]][j%6];
  claims=N(3).flatMap(k=>N(3).flatMap(i=>[true,false].map(v=>fact(k,i,v)))).concat(N(3).flatMap(a=>N(4).map(n=>count(a,n))));
  for(const a of N(3))for(const b of N(3))if(a!==b)for(const v of [true,false])claims.push(R('Ada setidaknya satu '+noun+' yang '+s[a]+' dan '+st(b,v),m=>m.some(x=>bit(x,a)&&bit(x,b)===v)));
  universe=N(8).flatMap(a=>N(8).flatMap(b=>N(8).map(c=>[a,b,c])));
  describe=m=>m.map((v,i)=>ids[i]+' ['+N(3).map(k=>bit(v,k)?'ya':'tidak').join('/')+']').join(', ');
  legend='Kode pada contoh dibaca menurut urutan status '+s.join(', ')+'.';
  base+=' Audit dibatasi pada tiga '+noun+' berkode I, II, dan III. Tiga status yang diperiksa ialah '+s.join(', ')+'.';
  unit='pola pembagian tiga status pada ketiga kode';hints=['Buat tiga baris untuk tiga kode yang diaudit.','Isi jumlah yang pasti. Periksa apakah anggota tersisa masih dapat memenuhi semua aturan.'];
 }else{
  const ab=(a,b)=>R('Setiap '+noun+' yang '+s[a]+' juga '+s[b],m=>!bit(m,a)||bit(m,b));
  const apart=(a,b)=>R('Tidak ada '+noun+' yang sekaligus '+s[a]+' dan '+s[b],m=>!(bit(m,a)&&bit(m,b)));
  const fact=(i,v)=>R('Pada catatan yang diteliti, '+noun+' tersebut '+st(i,v),m=>bit(m,i)===v);
  const either=(a,b,x=false)=>R('Setiap '+noun+' harus '+s[a]+' atau '+s[b]+(x?', tepat satu di antaranya':', boleh keduanya'),m=>x?bit(m,a)!==bit(m,b):bit(m,a)||bit(m,b));
  const both=(a,b,c)=>R('Jika '+noun+' sekaligus '+s[a]+' dan '+s[b]+', maka '+noun+' itu '+s[c],m=>!bit(m,a)||!bit(m,b)||bit(m,c));
  const alt=(a,b,c)=>R('Jika '+noun+' '+s[a]+' atau '+s[b]+' (termasuk keduanya), maka '+noun+' itu '+s[c],m=>!(bit(m,a)||bit(m,b))||bit(m,c));
  rules=t===1?[
  [ab(0,1),ab(1,2),apart(2,3),fact(0,true)],[ab(0,1),ab(1,2),ab(3,1),fact(2,false)],[ab(0,1),apart(1,2),ab(3,2),fact(3,true)],
  [ab(0,2),ab(1,2),apart(2,3),fact(3,false)],[ab(0,1),ab(2,3),apart(1,3),fact(2,true)],[ab(1,3),ab(0,1),apart(2,3),fact(0,false)]][j%6]:
  [[either(0,1),ab(0,2),ab(1,2),apart(2,3)],[both(0,1,2),either(1,3,true),fact(0,true),fact(2,false)],[alt(0,3,2),either(0,1,true),apart(1,2),fact(3,true)],
  [either(1,2,true),both(0,1,3),both(0,2,3),fact(0,true)],[both(0,1,3),either(1,2,true),ab(2,0),fact(3,false)],[either(0,2,true),alt(0,1,3),ab(2,1),fact(1,true)]][j%6];
  claims=N(4).flatMap(i=>[true,false].map(v=>R('Pada catatan itu, '+noun+' tersebut '+st(i,v),m=>bit(m,i)===v)));
  for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(const va of [true,false])for(const vb of [true,false])claims.push(
    R('Dua keterangan ini sama-sama benar untuk '+noun+' tersebut, yaitu '+st(a,va)+' dan '+st(b,vb),m=>bit(m,a)===va&&bit(m,b)===vb),
    R('Setidaknya satu keterangan ini benar untuk '+noun+' tersebut, yaitu '+st(a,va)+' atau '+st(b,vb),m=>bit(m,a)===va||bit(m,b)===vb));
  universe=N(16);describe=m=>N(4).map(i=>st(i,bit(m,i))).join(', ');base+=' Empat status yang dinilai adalah '+s.join(', ')+'.';unit='kombinasi empat status';
  hints=t===1?['Tentukan arah setiap syarat sebelum memakai pengamatan terakhir.','Coret baris yang memiliki pemicu tetapi kehilangan akibat wajibnya.']:['Pisahkan arti “atau” dan “tepat satu”.','Buat cabang untuk alternatif, lalu ikuti akibat yang wajib terjadi pada setiap cabang.'];
 }
 return {rules,universe,claims,describe,unit,hints,legend,base};
}

function placeWorld(t,j,ctx){
 const N=n=>Array.from({length:n},(_,i)=>i),idx=N(5),R=(text,test)=>({text,test});
 const [intro,noun,csv]=(t===4?ctx.queues:ctx.choices)[j%15],s=csv.split(',');
 const off=Math.floor(j/3)%5,[a,b,c,d,e]=idx.slice(off).concat(idx.slice(0,off));
 let rules,claims,universe,unit,hints,base=intro;
 if(t===4){
  const pos=(m,i)=>m.indexOf(i);
  const before=(i,k)=>R(s[i]+' muncul lebih awal daripada '+s[k],m=>pos(m,i)<pos(m,k));
  const just=(i,k)=>R(s[k]+' muncul tepat sesudah '+s[i],m=>pos(m,k)-pos(m,i)===1);
  const gap=(i,k,n)=>R('Ada tepat '+n+' '+noun+' di antara '+s[i]+' dan '+s[k],m=>Math.abs(pos(m,i)-pos(m,k))===n+1);
  const inside=i=>R(s[i]+' tidak berada pada posisi pertama maupun terakhir',m=>[1,2,3].includes(pos(m,i)));
  const at=(i,k)=>R(s[i]+' berada pada posisi ke-'+(k+1),m=>pos(m,i)===k);
  const away=(i,k)=>R(s[i]+' dan '+s[k]+' tidak bersebelahan',m=>Math.abs(pos(m,i)-pos(m,k))>1);
  rules=[[just(a,b),before(d,a),gap(c,e,1),inside(d)],[gap(a,b,2),before(c,b),inside(e),before(e,d)],[just(c,e),gap(a,d,1),before(a,b),away(d,c)],
  [at(c,2),before(a,b),away(a,c),before(d,e)],[gap(e,a,1),just(a,c),inside(e),before(b,d)],[gap(b,e,2),before(e,a),away(c,b),inside(d)]][j%6];
  const perms=xs=>xs.length?xs.flatMap(i=>perms(xs.filter(k=>k!==i)).map(rest=>[i,...rest])):[[]];universe=perms(idx);
  claims=idx.flatMap(i=>idx.map(k=>at(i,k)));
  for(const i of idx)for(const k of idx)if(i!==k){claims.push(before(i,k),just(i,k));if(i<k)claims.push(gap(i,k,1),away(i,k));}
  base+=' Lima '+noun+' tersebut ialah '+s.join(', ')+'. Semua posisi terisi. Lebih awal berarti nomor posisinya lebih kecil.';
  unit='urutan lengkap';hints=['Gambar lima petak dan dahulukan syarat yang menetapkan posisi atau jarak.','Untuk setiap letak blok yang masih mungkin, isi petak kosong lalu periksa kembali semua syarat.'];
 }else{
  const h=(m,i)=>m.includes(i);
  const xor=(i,k)=>R('Tepat satu dari '+s[i]+' dan '+s[k]+' dipilih',m=>h(m,i)!==h(m,k));
  const both=(i,k)=>R(s[i]+' dan '+s[k]+' harus sama-sama dipilih atau sama-sama ditinggal',m=>h(m,i)===h(m,k));
  const needs=(i,k)=>R('Jika '+s[i]+' dipilih, '+s[k]+' wajib dipilih',m=>!h(m,i)||h(m,k));
  const apart=(i,k)=>R(s[i]+' dan '+s[k]+' dilarang dipilih bersama',m=>!(h(m,i)&&h(m,k)));
  const some=(i,k)=>R('Setidaknya satu dari '+s[i]+' dan '+s[k]+' dipilih',m=>h(m,i)||h(m,k));
  rules=[[xor(a,b),needs(c,d),apart(d,e)],[both(a,c),some(b,d),needs(e,b)],[needs(a,e),apart(e,d),xor(c,b)],[apart(a,d),needs(c,d),some(e,b)],[both(a,b),apart(b,c),some(d,e)],[xor(a,c),xor(d,e),needs(b,c)]][j%6];
  universe=N(32).map(n=>idx.filter(i=>n&(1<<i))).filter(m=>m.length===3);
  claims=idx.flatMap(i=>[true,false].map(v=>R(s[i]+(v?' dipilih':' ditinggal'),m=>h(m,i)===v)));
  for(const i of idx)for(const k of idx.filter(k=>i<k))claims.push(R(s[i]+' dan '+s[k]+' sama-sama dipilih',m=>h(m,i)&&h(m,k)),R(s[i]+' dan '+s[k]+' sama-sama ditinggal',m=>!h(m,i)&&!h(m,k)),xor(i,k),some(i,k));
  base+=' Kandidatnya ialah '+s.join(', ')+'. Tepat tiga '+noun+' dipilih.';unit='kelompok beranggota tiga';
  hints=['Pisahkan dua kemungkinan untuk pasangan yang paling ketat.','Lengkapi tiap kelompok hingga tepat tiga anggota, lalu periksa kembali seluruh syarat.'];
 }
 return {rules,universe,claims,describe:m=>m.map(k=>s[k]).join(', '),unit,hints,legend:'',base};
}

function question(w,t,j){
 const upper=s=>s.charAt(0).toLocaleUpperCase('id')+s.slice(1),models=w.universe.filter(m=>w.rules.every(r=>r.test(m)));
 if(!models.length)throw Error('Aturan bertentangan.');
 const mix=(xs,n)=>{
  n+=179;const result=xs.slice();
  for(let i=result.length-1;i>0;i--){n=(Math.imul(n,1664525)+1013904223)>>>0;const k=Math.floor(n/4294967296*(i+1));[result[i],result[k]]=[result[k],result[i]];}
  return result;
 };
 const seed=(j+1)*401+t*71;
 const claims=mix(w.claims.filter(c=>!w.rules.some(r=>r.text.toLowerCase()===c.text.toLowerCase())),seed).map(c=>{
  const yes=models.filter(c.test),no=models.filter(m=>!c.test(m));
  return {...c,yes,no,kind:!no.length?'pasti':!yes.length?'mustahil':'terbuka'};
 });
 const explain=c=>{
  const sample=m=>w.describe(m)+'.';
  if(c.kind==='terbuka')return 'Bisa terjadi. Satu contoh yang memenuhi pernyataan ini ialah '+sample(c.yes[0])+' Pernyataan itu dapat pula gagal, misalnya pada '+sample(c.no[0]);
  let support=w.rules.map((_,i)=>i);
  const contrary=w.universe.filter(m=>c.kind==='pasti'?!c.test(m):c.test(m));
  for(const i of support.slice()){
   const rest=support.filter(k=>k!==i);
   if(!contrary.some(m=>rest.every(k=>w.rules[k].test(m))))support=rest;
  }
  const why=support.length?'petunjuk '+support.map(i=>'('+(i+1)+')').join(' dan '):'batas jumlah dan definisi pada bacaan';
  return c.kind==='pasti'?'Wajib benar. Andaikan pernyataannya salah. Tidak ada susunan seperti itu yang masih memenuhi '+why+'. Contoh susunan yang lolos ialah '+sample(c.yes[0]):
  'Mustahil. Setiap susunan yang mencoba memenuhi pernyataan ini melanggar '+(support.length>1?'sedikitnya satu dari ':'')+why+'. Contoh yang mematuhi semua catatan ialah '+sample(c.no[0]);
 };
 const check=j<3,pack=Math.floor((j-3)/2)+1;
 const type=check?['mc','multi','tf','short'][(t+j-1)%4]:['mc','multi','tf','short','mc','tf','multi','mc'][(j-3+3*t)%8];
 const q={id:check?'d'+t+'-cek-'+(j+1):'d'+t+'-p'+pack+'-'+((j-3)%2+1),lesson:'d'+t,role:check?'check':'bank',type,difficulty:[0,1,2,2,3,3][t],passage:w.base+' '+w.rules.map((r,i)=>'('+(i+1)+') '+upper(r.text)+'.').join(' '),options:[],hints:w.hints};
 if(!check)q.pack=pack;
 if(type==='short'){
  const c=claims.find(c=>c.kind==='terbuka'&&c.yes.length<=8),valid=c?c.yes:models;
  q.prompt=(c?'Tambahkan satu keterangan yang sudah dipastikan. '+upper(c.text)+'. ':'')+'Ada berapa '+w.unit+' yang masih mungkin? Tulis bilangan bulat.';
  q.answer=String(valid.length);q.reasons=['Periksa setiap '+w.unit+' terhadap seluruh petunjuk'+(c?' dan keterangan tambahan':'')+'. '+(w.legend?w.legend+' ':'')+'Daftar yang lolos ialah '+valid.map((m,k)=>'('+(k+1)+') '+w.describe(m)).join(' • ')+'. Jumlahnya '+valid.length+'.'];return q;
 }
 const modes=[['pasti','harus benar pada setiap kemungkinan yang memenuhi catatan'],['mustahil','mustahil terjadi jika seluruh catatan berlaku'],['terbuka','mungkin terjadi, tetapi juga mungkin tidak terjadi']];
 const mode=[modes[(j+t)%3],...modes].find(([k])=>{const n=claims.filter(c=>c.kind===k).length;return n>=(type==='mc'?1:2)&&claims.length-n>=(type==='mc'?4:2);});
 const ok=claims.filter(c=>c.kind===mode[0]),wrong=claims.filter(c=>c.kind!==mode[0]);
 const p=type==='mc'?1:type==='tf'?2:Math.min(2+(j%2),ok.length),n=(type==='tf'?4:5)-p;
 const picks=mix(ok.slice(0,p).concat(wrong.slice(0,n)),seed*37),correct=picks.map(c=>c.kind===mode[0]);
 q.prompt=type==='tf'?'Tandai Benar jika pernyataan berikut '+mode[1]+'. Tandai Salah untuk yang lain.':(type==='mc'?'Pernyataan manakah yang ':'Pilih semua pernyataan yang ')+mode[1]+'?';
 q.options=picks.map(c=>upper(c.text)+'.');q.answer=type==='mc'?correct.indexOf(true):type==='tf'?correct:correct.flatMap((v,i)=>v?[i]:[]);
 q.reasons=picks.map(c=>(w.legend?w.legend+' ':'')+explain(c));return q;
}
const ctx=contexts();
globalThis.PU_CONTENT.push(...curriculum());
for(let t=1;t<=5;t++){
 for(let j=0;j<23;j++)globalThis.PU_BANK.push(question(t<4?factsWorld(t,j,ctx):placeWorld(t,j,ctx),t,j));
}
})();
