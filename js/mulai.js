/* ArenaPJOK – awal jalan aplikasi dan PWA */
(async function(){
const LP=window.LP;LP.terapkanAtur();
try{await LP.muatData()}catch(e){console.error(e);document.getElementById('app').innerHTML='<div class="kosong-besar"><h2>Data gagal dimuat</h2><p>Pastikan seluruh isi folder sudah diekstrak, lalu muat ulang halaman ini.</p><button class="tbl utama" onclick="location.reload()">Muat ulang</button></div>';return}
LP.kerangka();LP.rute();addEventListener('hashchange',LP.rute);
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)){e.preventDefault();LP.$('.kepala').classList.add('mencari');LP.$('#q').focus()}});
let pp=null;LP.tombolPasang=()=>LP.$$('[data-pasang]').forEach(b=>{b.hidden=!pp;b.onclick=async()=>{pp?.prompt();const r=await pp?.userChoice;pp=null;LP.tombolPasang();if(r?.outcome==='accepted')LP.toast('Aplikasi dipasang')}});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();pp=e;LP.tombolPasang()});
/* pembaruan: 'otomatis' memasang lalu memberi tahu; 'manual' menunggu tombol ditekan */
const pita=(teks,tombol)=>{LP.$('.pita-baru')?.remove();const e=LP.dom(`<div class="pita-baru" role="status"><span>${LP.esc(teks)}</span><div class="baris-tbl"></div></div>`),w=LP.$('.baris-tbl',e);
 for(const[l,f,k]of[...tombol,['Nanti',()=>e.remove(),'']]){const b=LP.dom(`<button class="tbl kecil ${k||''}">${LP.esc(l)}</button>`);b.onclick=f;w.append(b)}document.body.append(e)};
const cadangkan=async()=>{LP.unduh(JSON.stringify(await LP.buatCadangan()),`ArenaPJOK_cadangan_${new Date().toLocaleDateString('sv-SE')}.json`,'application/json')};
if('serviceWorker'in navigator&&location.protocol.startsWith('http')&&!window.LP_SATU){try{
 const sw=navigator.serviceWorker;let punya=!!sw.controller,diminta=false;
 const r=await sw.register('sw.js');
 const pakai=()=>{diminta=true;r.waiting?.postMessage('perbarui')};
 const tunggu=()=>{if(!r.waiting||!sw.controller)return;if(LP.S.pembaruan==='manual')pita('Versi baru ArenaPJOK tersedia.',[['Perbarui sekarang',pakai,'utama'],['Unduh cadangan dulu',cadangkan]]);else r.waiting.postMessage('perbarui')};
 sw.addEventListener('controllerchange',()=>{if(!punya){punya=true;return}if(diminta)location.reload();else pita('Versi baru sudah terpasang.',[['Muat ulang',()=>location.reload(),'utama']])});
 r.addEventListener('updatefound',()=>{const w=r.installing;w?.addEventListener('statechange',()=>{if(w.state==='installed')tunggu();else if(w.state==='activated'&&!punya)LP.toast('Aplikasi siap dipakai tanpa internet')})});
 tunggu();
 LP.periksaPembaruan=async()=>{if(!navigator.onLine)return LP.toast('Sambungkan internet untuk memeriksa pembaruan','salah');try{await r.update()}catch{return LP.toast('Pembaruan tidak dapat diperiksa','salah')}
  if(r.waiting){diminta=LP.S.pembaruan!=='manual';tunggu()}else if(!r.installing)LP.toast('Aplikasi sudah versi terbaru ('+LP.VERSI+')')};
 sw.addEventListener('message',e=>{if(e.data==='suara-siap')LP.toast('Suara penjelasan siap dipakai tanpa internet')})}catch(e){console.warn(e)}}
addEventListener('offline',()=>LP.toast('Anda sedang offline. Aplikasi tetap dapat dipakai.'));
document.documentElement.classList.add('siap');
})();
