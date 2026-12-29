/* ArenaPJOK – infografis cabang: latar 3D hasil render, ukuran dan keterangan digambar sebagai SVG */
(()=>{const LP=window.LP,{esc}=LP;
const KUNING='#ffc928',BIRU='#0b1d45',GARIS='#35518f';
LP.punyaPoster=id=>!!window.LP_POSTER?.[id]||!!LP.dasar?.olahraga.some(x=>x.id===id);
const T=(x,y,isi,u=20,o={})=>`<text x="${x}" y="${y}" font-size="${u}" fill="${o.w||'#fff'}" text-anchor="${o.a||'start'}" class="${o.f||'m8'}"${o.garis?` stroke="${o.garis}" stroke-width="${o.sw||5}" paint-order="stroke"`:''}${o.lebar?` textLength="${o.lebar}" lengthAdjust="spacingAndGlyphs"`:''}>${esc(isi)}</text>`;
const lebarTeks=(s,u)=>s.length*u*.6;
const pil=(x,y,isi,u=23)=>{const w=lebarTeks(isi,u)+34;return`<g><rect x="${x-w/2}" y="${y-u*.95}" width="${w}" height="${u*1.9}" rx="${u*.7}" fill="${KUNING}" stroke="#fff" stroke-width="2"/>${T(x,y+u*.36,isi,u,{a:'middle',w:'#111',f:'m8'})}</g>`};
const panah=(a,b,w=KUNING,tebal=5,putus='')=>{const d=Math.atan2(b[1]-a[1],b[0]-a[0]),k=(p,s)=>`<path d="M${p[0]} ${p[1]}L${p[0]+s*Math.cos(d-.45)*18} ${p[1]+s*Math.sin(d-.45)*18}L${p[0]+s*Math.cos(d+.45)*18} ${p[1]+s*Math.sin(d+.45)*18}Z" fill="${w}"/>`;return`<g><path d="M${a[0]+Math.cos(d)*12} ${a[1]+Math.sin(d)*12}L${b[0]-Math.cos(d)*12} ${b[1]-Math.sin(d)*12}" stroke="${w}" stroke-width="${tebal}" stroke-dasharray="${putus}" fill="none"/>${k(a,1)}${k(b,-1)}</g>`};
const panel=(x,y,w,h,judul,sub)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${BIRU}" fill-opacity=".95" stroke="#fff" stroke-opacity=".75" stroke-width="2"/><path d="M${x+12} ${y}H${x+w-44}L${x+w-70} ${y+(sub?58:40)}H${x+12}Z" fill="${KUNING}"/>${T(x+26,y+28,judul,22,{w:BIRU,f:'k8'})}${sub?T(x+26,y+50,sub,17,{w:BIRU,f:'k6'}):''}`;
const u=(s,nama)=>{const r=s.ukuran.find(x=>x[0]===nama);return r?LP.nilai(r):'–'};

const susun=(s)=>{const P=LP_POSTER[s.id],t=P.titik,F=LP_POSTER.font,im=P.img;
 const css=`@font-face{font-family:pK;font-weight:800;src:url(${F.k8})}@font-face{font-family:pK6;src:url(${F.k6})}@font-face{font-family:pM7;src:url(${F.m7})}@font-face{font-family:pM8;src:url(${F.m8})}.k8{font-family:pK,sans-serif;font-weight:800;font-style:italic}.k6{font-family:pK6,sans-serif}.m7{font-family:pM7,sans-serif}.m8{font-family:pM8,sans-serif}`;
 const tengah=(a,b,f=.5)=>[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];
 let g=`<image href="${im.latar}" x="0" y="0" width="1672" height="941"/>`;
 /* panah ukuran */
 const pj=tengah(...t.panjang,.17);
 g+=panah(...t.panjang)+panah(...t.lebar)+panah(...t.netPanjang)+panah(...t.netTinggi);
 g+=pil(pj[0]+10,pj[1],'Panjang: '+u(s,'Panjang lapangan'))+pil(700,t.lebar[0][1],'Lebar: '+u(s,'Lebar lapangan'))+pil(700,t.netPanjang[0][1]-2,'Panjang net: '+u(s,'Panjang net'),21);
 const [bw,at]=t.netTinggi;
 g+=`<path d="M340 270L${at[0]} ${(at[1]+bw[1])/2}" stroke="${KUNING}" stroke-width="3" fill="none"/><rect x="196" y="186" width="196" height="88" rx="14" fill="${KUNING}" stroke="#fff" stroke-width="2"/>${T(294,212,'Tinggi net',21,{a:'middle',w:'#111'})}${T(294,238,'Putra: '+u(s,'Tinggi net putra'),20,{a:'middle',w:'#111',f:'m7'})}${T(294,262,'Putri: '+u(s,'Tinggi net putri'),20,{a:'middle',w:'#111',f:'m7'})}`;
 for(const k of ['bebasKiri','bebasKanan']){const[a,b]=t[k],x=(a[0]+b[0])/2;g+=panah(a,b,'#fff',4,'12 8')+T(x,a[1]-36,'Area bebas',22,{a:'middle',f:'k8',garis:BIRU})+T(x,a[1]-13,'min. '+u(s,'Area bebas minimal'),19,{a:'middle',garis:BIRU})}
 const[sa,sb]=t.serang;g+=panah(sa,sb,'#fff',3)+T(sa[0]-22,(sa[1]+sb[1])/2+6,u(s,'Jarak garis serang'),19,{a:'end',garis:BIRU});
 /* judul */
 g+=`<path d="M8 10H548L508 132H8Z" fill="${BIRU}" fill-opacity=".92"/><image href="${im.bola}" x="10" y="8" width="170" height="136" style="clip-path:circle(44%)"/>${T(182,62,'LAPANGAN',48,{f:'k8',garis:BIRU})}${T(182,116,s.nama.toUpperCase(),58,{f:'k8',w:KUNING,garis:BIRU,lebar:322})}<path d="M70 140H482L464 178H52Z" fill="#fff"/>${T(268,167,'DI DALAM GEDUNG (INDOOR)',22,{a:'middle',w:BIRU,f:'k8'})}`;
 /* ukuran */
 g+=panel(1290,10,372,340,'UKURAN LAPANGAN',s.nama+' · standar FIVB');
 [['Panjang lapangan','Panjang lapangan'],['Lebar lapangan','Lebar lapangan'],['Luas area bermain','Luas lapangan'],['Area bebas','Area bebas minimal','min. '],['Tinggi net putra','Tinggi net putra'],['Tinggi net putri','Tinggi net putri'],['Panjang net','Panjang net'],['Lebar net','Lebar net'],['Garis serang','Jarak garis serang','',' dari tengah']].forEach(([l,k,a='',b=''],i)=>{const y=96+i*29;g+=T(1310,y,l,17,{f:'m7'})+T(1482,y,':',17)+T(1498,y,a+u(s,k)+b,b?15:17)+(i<8?`<path d="M1306 ${y+9}H1646" stroke="${GARIS}"/>`:'')});
 /* keterangan garis (denah tampak atas, berskala: 18 m = 300) */
 g+=panel(1290,362,372,292,'KETERANGAN GARIS');
 const X=v=>1326+(v+9)*300/18,y0=448,h=150;
 g+=`<rect x="${X(-9)}" y="${y0}" width="300" height="${h}" fill="#e8812f" stroke="#fff" stroke-width="3"/>`;
 for(const v of[-3,0,3])g+=`<path d="M${X(v)} ${y0}V${y0+h}" stroke="#fff" stroke-width="${v?3:5}"/>`;
 g+=panah([X(-3),y0-13],[X(0),y0-13],'#fff',2)+panah([X(0),y0-13],[X(3),y0-13],'#fff',2)+T(X(-1.5),y0-21,u(s,'Jarak garis serang'),15,{a:'middle'})+T(X(1.5),y0-21,u(s,'Jarak garis serang'),15,{a:'middle'});
 [[-9,'Garis','belakang'],[-3,'Garis','serang'],[0,'Garis','tengah'],[3,'Garis','serang'],[9,'Garis','belakang']].forEach(([v,a,b])=>{g+=`<circle cx="${X(v)}" cy="${y0+h}" r="6" fill="${KUNING}"/>`+T(X(v),y0+h+22,a,13,{a:'middle',f:'m7'})+T(X(v),y0+h+38,b,13,{a:'middle',f:'m7'})});
 /* sarana */
 g+=panel(10,686,1288,246,'SARANA dan PRASARANA');
 [['bola','Bola voli','keliling 65–67 cm','bola-voli'],['net','Net dan tiang','lebar net '+u(s,'Lebar net'),'net'],['kursi','Kursi wasit','wasit pertama'],['skor','Papan skor','manual / digital'],['antena','Antena net','panjang '+u(s,'Panjang antena'),'antena'],['garis','Garis lapangan','lebar '+u(s,'Lebar garis')],['pelindung','Pelindung tiang','bantalan busa'],['bangku','Bangku cadangan','pemain dan ofisial']].forEach(([k,n,ket],i)=>{const x=24+i*158.6;g+=`<rect x="${x}" y="738" width="150" height="182" rx="12" fill="#13295c" stroke="${GARIS}" stroke-width="2"/><image href="${im[k]}" x="${x+5}" y="744" width="140" height="112"/>${T(x+75,880,n,15,{a:'middle'})}${T(x+75,902,'('+ket+')',13,{a:'middle',f:'m7',w:'#c4d2f5'})}`});
 g+=panel(1306,666,356,266,'PRASARANA GEDUNG');
 ['Lantai datar, kuat, tidak licin','Penerangan merata, min. 300 lux','Sirkulasi udara yang baik','Area penonton','Ruang ganti dan toilet','Tempat penyimpanan alat'].forEach((x,i)=>{const y=732+i*35;g+=`<circle cx="1332" cy="${y-6}" r="11" fill="#22a55a"/><path d="M1326 ${y-6}l5 5 8-10" stroke="#fff" stroke-width="3" fill="none"/>`+T(1352,y,x,17,{f:'m7'})});
 /* titik bagian yang bisa diketuk */
 s.bagian.forEach((b,i)=>{const p=t[b.id];if(p)g+=`<g class="pt" data-b="${i}" tabindex="0" role="button" aria-label="${esc(b.nama)}"><title>${esc(b.nama)}</title><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent"/><circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#c81e3a" stroke="#fff" stroke-width="3"/>${T(p[0],p[1]+6,String(i+1),16,{a:'middle'})}</g>`});
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" role="img" aria-label="Infografis lapangan ${esc(s.nama)}"><style>${css}</style>${g}</svg>`};

/* ---------- infografis umum: dipakai semua cabang selain yang punya tata letak khusus ---------- */
const potong=(x,n)=>{x=String(x);return x.length>n?x.slice(0,n-1).trimEnd()+'…':x};
const pas=(x,lebar,u,min=11)=>Math.max(min,Math.min(u,lebar/(Math.max(1,x.length)*.6)));
const bungkus=(x,n,maks=2)=>{const k=String(x).split(' '),b=[''];for(const w of k){const i=b.length-1;if((b[i]+' '+w).trim().length<=n||!b[i])b[i]=(b[i]+' '+w).trim();else b.push(w)}
 if(b.length>maks){b.length=maks;b[maks-1]=potong(b[maks-1]+' …',n)}return b.map(x=>potong(x,n))};
const KATA={kolam:'KOLAM',dojo:'ARENA',gelanggang:'GELANGGANG'};
const kataJudul=s=>/^(Kolam|Lintasan|Lapangan|Gelanggang|Arena|Papan)\b/i.test(s.nama)?'INFOGRAFIS':['catur','ludo'].includes(s.id)?'PAPAN':s.venue==='kolam'?'KOLAM':s.kat==='atletik'||s.kat==='beladiri'?'ARENA':'LAPANGAN';
const TEMPAT={gor:'Gedung Olahraga',gelanggang:'Gelanggang Bela Diri',dojo:'Ruang Latihan',kolam:'Kolam Renang',halaman:'Halaman Sekolah',stadion:'Stadion',atletik:'Arena Atletik',berlian:'Lapangan Terbuka',luar:'Lapangan Terbuka'};

const susunUmum=(s)=>{const P=LP_POSTER[s.id],F=LP_POSTER.font;
 const css=`@font-face{font-family:pK;font-weight:800;src:url(${F.k8})}@font-face{font-family:pK6;src:url(${F.k6})}@font-face{font-family:pM7;src:url(${F.m7})}@font-face{font-family:pM8;src:url(${F.m8})}.k8{font-family:pK,sans-serif}.k6{font-family:pK6,sans-serif}.m7{font-family:pM7,sans-serif}.m8{font-family:pM8,sans-serif}`;
 let g=`<image href="${P.latar}" x="0" y="0" width="1672" height="941"/>`;
 /* panah ukuran, label tidak saling menimpa dan tidak menutupi titik bagian */
 const ada=[...Object.values(P.titik).map(p=>[p[0]-24,p[1]-24,48,48]),[0,0,566,140],[1284,0,388,662],[0,678,1672,263]];
 const tabrak=r=>ada.some(q=>r[0]<q[0]+q[2]&&q[0]<r[0]+r[2]&&r[1]<q[1]+q[3]&&q[1]<r[1]+r[3]);
 let garis='',label='';
 P.dim.forEach(([a,b],i)=>{const d=s.geo.dim[i];if(!d)return;const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L>26)garis+=panah(a,b,KUNING,4);else garis+=`<circle cx="${(a[0]+b[0])/2}" cy="${(a[1]+b[1])/2}" r="5" fill="${KUNING}"/>`;
  const nm=d.n.replace(/\s*\(.*?\)/g,''),isi=nm.includes(LP.jarak(d.v))?nm:potong(nm,24)+': '+LP.jarak(d.v),fs=20,w=lebarTeks(isi,fs)+28,h=fs*1.8;
  let tempat;
  cari:for(const r of[...(L>w+50?[0]:[]),44,82,122,166,215,270])for(const f of[.5,.3,.7,.14,.86]){const mx=a[0]+(b[0]-a[0])*f,my=a[1]+(b[1]-a[1])*f;
   for(const[dx,dy]of r?[[0,-1],[0,1],[1,0],[-1,0],[.8,-.8],[-.8,-.8],[.8,.8],[-.8,.8]]:[[0,0]]){const x=Math.max(w/2+8,Math.min(1280-w/2,mx+dx*(r+(dx?w/2.6:0)))),y=Math.max(150,Math.min(664,my+dy*r));
    if(!tabrak([x-w/2,y-h/2,w,h])){tempat=[x,y,mx,my];break cari}}}
  if(!tempat)return;const[x,y,mx,my]=tempat;ada.push([x-w/2-3,y-h/2-3,w+6,h+6]);
  if(Math.hypot(x-mx,y-my)>30)label+=`<path d="M${mx} ${my}L${x} ${y}" stroke="${KUNING}" stroke-width="2.5" fill="none"/>`;
  label+=pil(x,y,isi,fs)});
 g+=garis+label;
 /* judul */
 const nama=s.nama.toUpperCase(),kata=kataJudul(s);
 g+=`<path d="M8 10H566L526 136H8Z" fill="${BIRU}" fill-opacity=".93"/><circle cx="76" cy="73" r="52" fill="${KUNING}" stroke="#fff" stroke-width="3"/>`+LP.ikon(s.ikon).replace('<svg ','<svg x="42" y="39" width="68" height="68" style="color:'+BIRU+'" ')
  +T(142,58,kata,34,{f:'k8',w:KUNING})+T(142,100,nama,pas(nama,370,46,20),{f:'k8'})+T(142,124,(TEMPAT[s.venue]||LP.kat(s.kat).nama)+' · '+LP.kat(s.kat).nama,15,{f:'m7',w:'#c9d8ff'});
 /* ukuran */
 const uk=s.ukuran.slice(0,9),th=Math.min(34,244/Math.max(1,uk.length-1));
 const org=/^tidak/i.test(s.std?.intl?.org||'Tidak')?'acuan umum':s.std.intl.org,sub=s.nama+' · '+org;
 g+=panel(1290,10,372,340,'UKURAN',potong(sub.length>34?org:sub,32));
 let y=90;uk.forEach((r,i)=>{const nm=potong(r[0].replace(/\s*\((diagram|contoh)\)/g,''),27),nl=potong(LP.nilai(r),34),panjang=nm.length+nl.length>36;
  if(panjang){g+=T(1308,y-7,nm,13,{f:'m7',w:'#c9d8ff'})+T(1644,y+9,nl,pas(nl,330,14,10),{a:'end',f:'m8',w:KUNING})}
  else g+=T(1308,y+3,nm,pas(nm,210,15),{f:'m7'})+T(1644,y+3,nl,15,{a:'end',w:KUNING});
  if(i<uk.length-1)g+=`<path d="M1304 ${y+th/2}H1648" stroke="${GARIS}"/>`;y+=th});
 /* denah tampak atas */
 g+=panel(1290,362,372,292,'DENAH TAMPAK ATAS');
 g+=LP.svg2d(s).replace(/^<svg([^>]*)>/,(m,a)=>'<svg x="1304" y="428" width="344" height="212" preserveAspectRatio="xMidYMid meet" '+a.replace(/\s(x|y|width|height|preserveAspectRatio)="[^"]*"/g,'')+'>');
 /* sarana */
 g+=panel(10,686,1288,246,'SARANA');
 const al=s.sarana.map(([id,sp])=>{const a=LP.alatInfo(id);return a&&[id,a.nama,sp||a.spek||'']}).filter(Boolean).slice(0,8),lw=1268/Math.max(al.length,6);
 al.forEach(([id,nm,sp],i)=>{const x=20+i*lw,cx=x+lw/2;g+=`<rect x="${x+4}" y="738" width="${lw-8}" height="184" rx="12" fill="#fff" fill-opacity=".08"/><rect x="${cx-55}" y="746" width="110" height="88" rx="10" fill="#fff"/><image href="${LP.gambarSarana(id)}" x="${cx-52}" y="748" width="104" height="84"/>`;
  bungkus(nm,Math.floor(lw/9.4)).forEach((b,j)=>g+=T(cx,854+j*17,b,14,{a:'middle',f:'m8',w:KUNING}));
  bungkus(LP.teks(sp),Math.floor(lw/6.6),2).forEach((b,j)=>g+=T(cx,894+j*15,b,11.5,{a:'middle',f:'m7'}))});
 /* prasarana */
 g+=panel(1306,666,356,266,'PRASARANA');
 const pr=s.prasarana.map(id=>LP.alatInfo(id)?.nama||id).slice(0,7),ph=Math.min(38,208/Math.max(1,pr.length));
 pr.forEach((x,i)=>{const y=736+i*ph;g+=`<circle cx="1330" cy="${y-5}" r="9" fill="${KUNING}"/><path d="M1325 ${y-5}l4 4 7-8" stroke="${BIRU}" stroke-width="2.6" fill="none"/>`+T(1346,y,potong(x,36),pas(x,296,15,12),{f:'m7'})});
 /* titik bagian yang bisa diketuk */
 s.bagian.forEach((b,i)=>{const p=P.titik[b.id];if(p)g+=`<g class="pt" data-b="${i}" tabindex="0" role="button" aria-label="${esc(b.nama)}"><title>${esc(b.nama)}</title><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent"/><circle cx="${p[0]}" cy="${p[1]}" r="16" fill="${BIRU}" stroke="#fff" stroke-width="3"/>${T(p[0],p[1]+6,i+1,17,{a:'middle'})}</g>`});
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1672 941" role="img" aria-label="Infografis ${esc(s.nama)}"><style>${css}</style>${g}</svg>`};
LP.svgPoster=s=>s.id==='bola-voli'?susun(s):susunUmum(s);

const muat=async id=>{if(window.LP_POSTER?.[id])return;const t=document.getElementById('pr-'+id);
 if(t){const e=document.createElement('script');e.textContent=t.textContent;document.head.append(e);e.remove()}else await LP.muatSkrip('data/poster/'+id+'.js')};
/* untuk diunduh sebagai PNG, semua gambar harus tertanam */
const tanam=async svg=>{for(const u of new Set([...svg.matchAll(/<image href="(assets\/[^"]+)"/g)].map(m=>m[1]))){let d='';
 try{const b=await(await fetch(u)).blob();d=await new Promise(ok=>{const r=new FileReader;r.onload=()=>ok(r.result);r.readAsDataURL(b)})}catch{}svg=svg.split(`href="${u}"`).join(`href="${d}"`)}return svg};

const buka=(s,i,induk)=>{const b=s.bagian[i];LP.diam();$$tutup(induk);
 const d=LP.dom(`<div class="po-info" role="dialog" aria-label="${esc(b.nama)}"><header><div><small>Bagian ${i+1}/${s.bagian.length}</small><h3>${esc(b.nama)}</h3></div><button class="tb kecil" data-x aria-label="Tutup">${LP.ikon('silang')}</button></header><dl><dt>Ukuran</dt><dd class="uk">${esc(LP.teks(b.ukuran))}</dd><dt>Fungsi</dt><dd>${esc(LP.teks(b.fungsi))}</dd><dt>Penjelasan</dt><dd>${esc(LP.teks(b.jelas))}</dd><dt>Contoh</dt><dd>${esc(LP.teks(b.contoh))}</dd></dl><footer><button class="tbl" data-p="-1" aria-label="Bagian sebelumnya">${LP.ikon('mundur')}</button><button class="tbl" data-baca>${LP.ikon('suara')} Bacakan</button><button class="tbl" data-p="1" aria-label="Bagian berikutnya">${LP.ikon('maju')}</button></footer></div>`);
 induk.append(d);const baca=()=>LP.baca(LP.naskah.bagian(b),s.id);
 d.querySelector('[data-x]').onclick=()=>{LP.diam();d.remove()};d.querySelector('[data-baca]').onclick=baca;
 d.querySelectorAll('[data-p]').forEach(e=>e.onclick=()=>buka(s,(i+ +e.dataset.p+s.bagian.length)%s.bagian.length,induk));
 if(LP.S.suara)baca()};
const $$tutup=el=>el.querySelectorAll('.po-info').forEach(x=>x.remove());

LP.tampilPoster=async(w,s)=>{w.innerHTML='<p class="po-tunggu">Menyiapkan infografis…</p>';
 try{await muat(s.id)}catch(e){console.warn(e)}
 if(!w.isConnected)return;if(!window.LP_POSTER?.[s.id]){w.innerHTML='<p class="po-tunggu">Infografis belum dapat dimuat. Coba sambungkan internet sekali, atau buka tab Lihat 3D.</p>';return}
 w.innerHTML=`<div class="po-w"><div class="po-gulir">${LP.svgPoster(s)}</div></div><div class="baris-tbl po-tbl"><button class="tbl utama" data-penuh>${LP.ikon('layar')} Layar penuh</button><button class="tbl" data-besar aria-pressed="false">${LP.ikon('cari')} Perbesar</button><button class="tbl" data-png>${LP.ikon('unduh')} Unduh gambar</button></div><p class="redup">Ketuk nomor merah untuk penjelasan bersuara. Gambar latar dibuat dari model 3D, bukan foto.</p>`;
 const k=w.querySelector('.po-w'),q=x=>w.querySelector(x);
 w.querySelectorAll('.pt').forEach(e=>{const f=()=>buka(s,+e.dataset.b,k);e.onclick=f;e.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();f()}}});
 q('[data-penuh]').onclick=()=>{if(k.classList.contains('penuh'))return;const r=k.requestFullscreen||k.webkitRequestFullscreen;const x=LP.dom(`<button class="tb po-keluar" aria-label="Keluar layar penuh">${LP.ikon('silang')}</button>`);k.append(x);k.classList.add('penuh');
  const tutup=()=>{k.classList.remove('penuh');x.remove();document.removeEventListener('fullscreenchange',ganti);if(document.fullscreenElement)document.exitFullscreen()},ganti=()=>{if(!document.fullscreenElement)tutup()};
  x.onclick=tutup;if(r)Promise.resolve(r.call(k)).then(()=>document.addEventListener('fullscreenchange',ganti)).catch(()=>{})};
 q('[data-besar]').onclick=e=>{const on=k.classList.toggle('besar');e.currentTarget.setAttribute('aria-pressed',on)};
 q('[data-png]').onclick=async()=>{const x=(await tanam(LP.svgPoster(s))).replace('<svg ','<svg width="1672" height="941" ').replace(/<g class="pt"[\s\S]*?<\/g>/g,''),img=new Image;
  img.onload=()=>setTimeout(()=>{const c=document.createElement('canvas');c.width=2508;c.height=1412;c.getContext('2d').drawImage(img,0,0,2508,1412);c.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`infografis-${s.id}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)},'image/png')},300);
  img.onerror=()=>LP.toast?.('Gambar tidak dapat dibuat di peramban ini');img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(x)};
};
})();
