/* ArenaPJOK – penjelasan suara berbahasa Indonesia.
   Urutan: rekaman bawaan aplikasi (data/suara) -> suara Indonesia pada perangkat. Suara bahasa lain tidak pernah dipakai. */
(function(){
const LP=window.LP;
const SAT=['nol','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
const bil=n=>n<12?SAT[n]:n<20?SAT[n-10]+' belas':n<100?SAT[n/10|0]+' puluh'+(n%10?' '+SAT[n%10]:''):n<200?'seratus'+(n%100?' '+bil(n%100):''):n<1000?SAT[n/100|0]+' ratus'+(n%100?' '+bil(n%100):''):n<2000?'seribu'+(n%1000?' '+bil(n%1000):''):n<1e6?bil(n/1000|0)+' ribu'+(n%1000?' '+bil(n%1000):''):String(n).split('').map(d=>SAT[+d]).join(' ');
const LAFAL={'lay-up':'lei ap','jump shot':'jam syot','point guard':'poin gard','shooting guard':'syuting gard','power forward':'pawer forwed','home run':'hom ran',home:'hom',inning:'ining',baseline:'beislain',smash:'smes',net:'net','home plate':'hom pleit','strike zone':'straik zon',base:'beis',strike:'straik',softball:'sofbol',baseball:'beisbol',kickboxing:'kikboksing',jab:'jeb',center:'senter',pitcher:'picer',catcher:'kecer',goalkeeper:'golkiper','drop shot':'drop syot',forehand:'forhen',backhand:'bekhen',spike:'spaik',block:'blok',finish:'finis',FIFA:'Fifa',FIBA:'Fiba',FIVB:'ef i ve be',FIDE:'Fide',PERCASI:'Percasi',PJOK:'pe je o ka',SMP:'es em pe',GOR:'gor',VAR:'ve a er',Hajime:'Hajime','f7':'ef tujuh',e4:'e empat',e5:'e lima',c4:'se empat',c6:'se enam',h5:'ha lima',f6:'ef enam'};
const SATUAN={mm:'milimeter',cm:'sentimeter',m:'meter',km:'kilometer',kg:'kilogram',g:'gram','m²':'meter persegi',lux:'luks'};
/* ubah angka, satuan, dan lambang menjadi kata agar dibaca wajar */
LP.ucap=s=>{let t=String(s).replace(/\u00a0/g,' ');for(const k in LAFAL)t=t.replace(new RegExp('(^|[^\\p{L}\\d])'+k+'(?![\\p{L}\\d])','giu'),(m,a)=>a+LAFAL[k]);
 t=t.replace(/(\d)\s?(m²|mm|cm|km|kg|lux|m|g)(?![\p{L}\d²])/gu,(m,d,u)=>d+' '+SATUAN[u]).replace(/\s*×\s*/g,' kali ').replace(/(\d|meter|gram|persen|derajat)\s?[–-]\s?(?=\d)/g,'$1 sampai ').replace(/%/g,' persen').replace(/°/g,' derajat').replace(/[“”"()„]/g,', ').replace(/[–—;:]/g,', ').replace(/\//g,' atau ').replace(/&/g,' dan ');
 t=t.replace(/\d{1,3}(?:\.\d{3})+(?!\d)|\d+/g,(m)=>m.replace(/\./g,'')+(''));t=t.replace(/(\d+),(\d+)/g,(m,a,b)=>bil(+a)+' koma '+(b.length<=2&&b[0]!=='0'?bil(+b):b.split('').map(d=>SAT[+d]).join(' '))).replace(/\d+/g,m=>bil(+m));
 return t.replace(/\s+,/g,',').replace(/(,\s*)+/g,', ').replace(/,\s*([.!?])/g,'$1').replace(/\s+/g,' ').replace(/^[,\s]+/,'').trim()};
const sandi=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
/* satuan selalu memakai bentuk otomatis agar cocok dengan rekaman */
const baku=s=>{const b=LP.S.bahasa;LP.S.bahasa='id';try{return String(s??'').replace(/\{(\d+(?:\.\d+)?)\}/g,(_,n)=>LP.jarak(+n,'auto'))}finally{LP.S.bahasa=b}};
const kalimat=s=>baku(s).replace(/\s+/g,' ').trim().replace(/([.!?])\s+(?=[\p{Lu}\d“"])/gu,'$1\u0001').split('\u0001').filter(x=>/[\p{L}\d]/u.test(x));
LP.naskah={bagian:b=>`${b.nama}. Ukuran: ${b.ukuran}. Fungsi: ${b.fungsi}. ${b.jelas} ${b.contoh}`.replace(/\.\./g,'.'),materi:s=>`${s.nama}. ${s.materi.pengertian} Tujuannya: ${s.materi.tujuan} ${s.materi.aturan.join(' ')}`,langkah:l=>l.t};
LP.semuaNaskah=()=>LP.olahraga.map(s=>{const m=new Map();for(const t of[...s.bagian.map(LP.naskah.bagian),LP.naskah.materi(s),...s.demo.langkah.map(LP.naskah.langkah)])for(const k of kalimat(t))m.set(sandi(k),[k,LP.ucap(k)]);return[s.id,[...m]]});
/* ---------- rekaman ---------- */
const paket={},url={};window.LP_SUARA=window.LP_SUARA||{};
const muat=async id=>{if(paket[id])return paket[id];if(!LP.bawaanId?.has(id))return null;try{const el=document.getElementById('sr-'+id);if(el&&!window.LP_SUARA[id]){const q=document.createElement('script');q.textContent=el.textContent;document.head.append(q);el.remove()}if(!window.LP_SUARA[id])await LP.muatSkrip(`data/suara/${id}.js`);const[d,b]=window.LP_SUARA[id],s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);window.LP_SUARA[id][1]='';return paket[id]={d,u}}catch(e){return null}};
let aud,giliran=0,aktif=false;const bisa=()=>{aud=aud||new Audio();return !!aud.canPlayType('audio/mpeg')};
/* sebagian peramban (iPhone, iPad, PID tertentu) hanya mengizinkan suara setelah layar disentuh: buka izinnya pada sentuhan pertama */
const SENYAP='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQIAAACAgA==';
/* pada layar sentuh izin baru diberikan saat jari diangkat, jadi dipasang pada pointerup, touchend, dan click; dilepas hanya bila berhasil */
const PEMICU=['pointerup','touchend','click','keydown'];
let ctx=null,izin=false;
const siapkanCtx=()=>{const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=ctx||new C();if(ctx.state==='suspended')ctx.resume()?.catch(()=>{});return ctx};
const lepas=()=>{izin=true;PEMICU.forEach(e=>removeEventListener(e,izinkan,true))};
const izinkan=()=>{try{siapkanCtx()}catch(e){}if(izin||!bisa()||aktif)return;aud.src=SENYAP;aud.play()?.then(lepas,()=>{})};
PEMICU.forEach(e=>addEventListener(e,izinkan,true));
/* jalur cadangan bila pemutar biasa ditolak: Web Audio */
const putarCadangan=async(buf,g)=>{const c=siapkanCtx();if(!c)return false;if(c.state!=='running')await Promise.race([c.resume().catch(()=>{}),new Promise(r=>setTimeout(r,400))]);if(c.state!=='running'||g!==giliran)return false;
 const d=await new Promise((ok,no)=>{const p=c.decodeAudioData(buf.slice().buffer,ok,no);p?.catch(()=>{})}).catch(()=>null);if(!d||g!==giliran)return false;
 return new Promise(ok=>{const n=c.createBufferSource(),v=c.createGain();v.gain.value=Math.max(.05,LP.S.volume);n.buffer=d;n.playbackRate.value=+LP.S.lajuSuara||1;n.connect(v);v.connect(c.destination);n.onended=()=>ok(true);aud._henti=()=>{try{n.stop()}catch(e){}ok(true)};n.start()})};
let suaraPrg=null;const suaraID=async()=>{if(!('speechSynthesis'in window))return null;let v=speechSynthesis.getVoices();if(!v.length)v=await new Promise(r=>{const f=()=>r(speechSynthesis.getVoices());speechSynthesis.addEventListener?.('voiceschanged',f,{once:true});setTimeout(f,900)});const L=q=>q.lang.replace('_','-').toLowerCase();const a=v.filter(q=>/^(id|in)(-|$)/.test(L(q))||/indonesia/i.test(q.name));return suaraPrg=a.find(q=>/natural|neural|online|google|gadis|ardi|damayanti/i.test(q.name))||a[0]||null};
if('speechSynthesis'in window)speechSynthesis.getVoices();
LP.suaraPerangkat=suaraID;
const putar=(buf,g)=>new Promise(ok=>{const u=URL.createObjectURL(new Blob([buf],{type:'audio/mpeg'}));const ujung=()=>{setTimeout(()=>URL.revokeObjectURL(u),4e3);aud.onended=aud.onerror=aud.onpause=null;ok(true)};aud.src=u;aud.volume=Math.max(.05,LP.S.volume);aud.playbackRate=LP.S.lajuSuara||1;aud.onended=ujung;aud.onerror=()=>{if(g===giliran)LP.suaraGalat='putar';setTimeout(()=>URL.revokeObjectURL(u),4e3);ok(false)};aud.play().catch(e=>{if(g===giliran){LP.suaraGalat=e&&e.name==='NotAllowedError'?'diblokir':'putar'}ok(false)});aud._henti=()=>{ujung()}});
const bacaPrg=(t,v)=>new Promise(ok=>{const u=new SpeechSynthesisUtterance(LP.ucap(t));u.lang='id-ID';u.voice=v;u.rate=.95*(LP.S.lajuSuara||1);u.volume=Math.max(.05,LP.S.volume);u.onend=u.onerror=()=>ok();speechSynthesis.speak(u);aud&&(aud._henti=ok)});
LP.bicara=()=>aktif;
LP.diam=()=>{giliran++;aktif=false;if(aud){aud.pause();aud._henti?.()}if('speechSynthesis'in window)speechSynthesis.cancel();tanda()};
const tanda=()=>document.documentElement.classList.toggle('berbicara',aktif);
/* s: teks; id: cabang asal rekaman; o.sambung: jangan berhenti bila sedang berbicara */
const SEBAB={format:'Peramban ini tidak dapat memutar berkas MP3.',berkas:'Berkas rekaman tidak terbaca. Ekstrak seluruh isi ZIP lebih dulu, atau sambungkan internet lalu coba lagi.',diblokir:'Peramban memblokir suara otomatis. Sentuh tombol suara sekali lagi, atau izinkan suara untuk situs ini.',putar:'Rekaman gagal diputar di perangkat ini.',teks:'Teks ini diubah sendiri sehingga tidak punya rekaman, dan perangkat tidak memiliki suara Indonesia.'};
/* kegagalan suara cukup ditandai kecil di pojok, satu kali, tanpa menutupi tampilan */
let sudahTanda=false;const tanpaSuara=()=>{if(sudahTanda)return;sudahTanda=true;const e=LP.dom('<a class="tanpa-suara" href="#/pengaturan">Tanpa suara · cek di Pengaturan</a>');document.body.append(e);setTimeout(()=>e.remove(),4000)};
LP.baca=async(s,id,o={})=>{if(aktif&&!o.ganti){LP.diam();return false}LP.diam();const g=++giliran;aktif=true;tanda();LP.suaraGalat='';let berhasil=false;const K=kalimat(s),pakai=LP.S.sumberSuara!=='perangkat'&&id,pk=pakai&&bisa()?await muat(id):null;let v;if(g!==giliran)return false;
 if(pakai&&!pk&&LP.bawaanId?.has(id))LP.suaraGalat=bisa()?'berkas':'format';
 for(const k of K){const q=pk?.d[sandi(k)];let ok=false;if(q){const b=pk.u.subarray(q[0],q[0]+q[1]);ok=await putar(b,g);if(!ok&&g===giliran){ok=await putarCadangan(b,g);if(ok)LP.suaraGalat=''}}if(g!==giliran)return berhasil;if(!ok){if(v===undefined)v=await suaraID();if(g!==giliran)return berhasil;if(v){await bacaPrg(k,v);ok=true}else{LP.suaraGalat=LP.suaraGalat||'teks';tanpaSuara()}}berhasil=berhasil||ok;if(g!==giliran)return berhasil}aktif=false;tanda();return berhasil};
/* dipakai tombol Tes suara: mengembalikan penjelasan hasil dalam kalimat biasa */
LP.contohSuara=async()=>{const s=LP.cari('bola-voli')||LP.olahraga[0],pk=await muat(s.id),q=pk?.d[sandi(kalimat(LP.naskah.bagian(s.bagian[0]))[1])]||Object.values(pk?.d||{})[0];return q?URL.createObjectURL(new Blob([pk.u.subarray(q[0],q[0]+q[1])],{type:'audio/mpeg'})):null};
LP.tesSuara=async()=>{LP.diam();const s=LP.cari('bola-voli')||LP.olahraga[0];const janji=LP.baca(s.bagian[0].nama+'.',s.id);const hasil=await janji;if(!hasil)return{baik:false,pesan:SEBAB[LP.suaraGalat]||'Suara tidak keluar.'};return LP.suaraGalat?{baik:true,pesan:'Rekaman aplikasi gagal ('+SEBAB[LP.suaraGalat]+') sehingga dipakai suara Indonesia dari perangkat.'}:{baik:true,pesan:'Rekaman berhasil diputar. Bila tidak terdengar, naikkan volume perangkat dan volume di bawah ini.'}};
})();
