const $=s=>document.querySelector(s),S={imgs:[],song:null,sn:'',preset:'klasik',dur:20,step:1,sel:null,int:1,cat:'all',an:3};
const NAV=[['dash','🏠','Beranda'],['studio','🎬','Studio'],['lib','✨','Variasi JJ'],['proj','📁','Proyek'],['capcut','🔗','CapCut']];
const fmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+(t%60).toFixed(1).padStart(4,'0'),PR=id=>PRESETS.find(p=>p.id==id);
const DB={o(){return new Promise(r=>{const q=indexedDB.open('jj',1);q.onupgradeneeded=()=>q.result.createObjectStore('p',{keyPath:'id'});q.onsuccess=()=>r(q.result)})},
async tx(m,f){const d=await this.o();return new Promise(r=>{const t=d.transaction('p',m),o=f(t.objectStore('p'));t.oncomplete=()=>r(o.result)})},
put(o){return this.tx('readwrite',s=>s.put(o))},all(){return this.tx('readonly',s=>s.getAll())},del(i){return this.tx('readwrite',s=>s.delete(i))}};
async function share(p){const f=new File([p.blob],'jj-'+p.id+'.'+p.ext,{type:p.blob.type});
if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else alert('Share tidak didukung. Pakai Download lalu import manual di CapCut.')}
function blueprint(p){return 'TEMPLATE BLUEPRINT - '+PR(p.preset).n+' ('+p.dur.toFixed(0)+' dtk)\n'+p.plan.map((s,i)=>(i+1)+'. '+fmt(s.t0)+'-'+fmt(s.t1)+' | foto #'+(s.img+1)+' | '+s.fx+' | '+(s.ft=='none'?'tanpa filter':s.ft)+(s.flip?' | mirror':'')+(s.tr&&s.tr!='cut'?' | transisi '+s.tr:'')+(s.dr?' | DROP':'')).join('\n')}
const V={};
V.dash=async()=>{const ps=await DB.all();$('#app').innerHTML=`<h2>JJ Studio</h2><p>Foto + lagu jadi video jedag-jedug sinkron beat, langsung di HP.</p>
<div class="grid"><div class="card hero"><h3>Buat JJ baru</h3><p>Pilih foto, lagu, dan gaya.</p><a class="btn" href="#studio">Buka Studio</a></div>
<div class="card warm"><h3>Auto JJ</h3><p>Satu klik, beberapa gaya berbeda.</p><a class="btn" href="#studio">Mulai otomatis</a></div></div>
<div class="grid"><div class="card"><p>Proyek tersimpan</p><div class="stat">${ps.length}</div></div><div class="card"><p>Gaya JJ</p><div class="stat">${PRESETS.length}</div></div>
<div class="card"><p>Media siap</p><div class="stat">${S.imgs.length} foto${S.song?' + lagu':''}</div></div></div>
<div class="card"><h3>Alur kerja</h3><p>1. Studio: buat video. 2. Proyek: cek hasil. 3. CapCut: bagikan, rapikan, lalu posting sebagai template dari aplikasi CapCut.</p></div>`};
V.studio=()=>{$('#app').innerHTML=`<h2>Studio</h2><div class="card"><div class="row"><label class="btn alt">📷 Foto<input id="f" type="file" accept="image/*" multiple></label><label class="btn alt">🎵 Lagu<input id="s" type="file" accept="audio/*"></label></div>
<p id="nf">${S.imgs.length?S.imgs.length+' foto, '+S.sn:'Belum ada media'}</p></div>
<div class="card"><h3>Gaya</h3><select id="ps">${CATS.slice(1).map(c=>`<optgroup label="${c[1]}">${PRESETS.filter(p=>p.c==c[0]).map(p=>`<option value="${p.id}" ${p.id==S.preset?'selected':''}>${p.e} ${p.n}</option>`).join('')}</optgroup>`).join('')}</select><p id="pd">${PR(S.preset).d}</p>
<label>Durasi: <b id="dv">${S.dur}</b> detik<input id="d" type="range" min="8" max="40" value="${S.dur}"></label>
<label>Intensitas efek: <b id="iv">${S.int}</b>×<input id="it" type="range" min="0.5" max="1.5" step="0.1" value="${S.int}"></label>
<label>Ganti foto tiap<select id="n">${[1,2,4].map(v=>`<option value="${v}" ${v==S.step?'selected':''}>${v} beat</option>`).join('')}</select></label></div>
<canvas id="cv" width="540" height="960"></canvas><p id="log"></p>
<div class="row"><button id="g1">🚀 Buat video</button><button id="g3" class="alt">🎲 Auto JJ</button></div><label>Jumlah varian auto<select id="an">${[3,5].map(v=>`<option ${v==S.an?'selected':''}>${v}</option>`).join('')}</select></label>`;
$('#f').onchange=async e=>{$('#nf').textContent='Memuat...';S.imgs=[];for(const f of e.target.files)try{S.imgs.push(await E.img(f))}catch(_){}V.studio()};
$('#s').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{S.song=await E.song(f);S.sn=f.name}catch(_){alert('Lagu gagal dibaca')}V.studio()};
$('#ps').onchange=e=>{S.preset=e.target.value;S.step=PR(S.preset).step;V.studio()};$('#it').oninput=e=>{S.int=+e.target.value;$('#iv').textContent=S.int};
$('#d').oninput=e=>{S.dur=+e.target.value;$('#dv').textContent=S.dur};$('#n').onchange=e=>S.step=+e.target.value;
$('#g1').onclick=()=>run(1);$('#g3').onclick=()=>{S.an=+$('#an').value;run(S.an)}};
async function run(n){if(!S.imgs.length||!S.song)return alert('Pilih foto dan lagu dulu');
document.querySelectorAll('button').forEach(b=>b.disabled=true);const ids=n>1?(()=>{const u=[],z={};sh([...PRESETS]).forEach(p=>{if(!z[p.c]){z[p.c]=1;u.push(p.id)}});return sh(u).concat(sh(PRESETS.map(p=>p.id)).filter(i=>!u.includes(i))).slice(0,n)})():[S.preset];
try{for(let i=0;i<ids.length;i++){const P=PR(ids[i]);const r=await E.render({...S,step:n>1?P.step:S.step,preset:P,canvas:$('#cv'),onp:q=>$('#log').textContent='Video '+(i+1)+'/'+ids.length+' ('+P.n+') '+Math.round(q*100)+'%. Jangan tutup layar.'});
await DB.put({id:Date.now()+i,preset:P.id,...r});}location.hash='#proj'}catch(e){$('#log').textContent='Gagal: '+e.message;document.querySelectorAll('button').forEach(b=>b.disabled=false)}}
V.lib=()=>{const L=PRESETS.filter(p=>S.cat=='all'||p.c==S.cat),id=pick(IDEAS);$('#app').innerHTML=`<h2>Variasi JJ</h2><p>${PRESETS.length} gaya siap pakai. Pilih lalu gas di Studio.</p>
<div class="chips">${CATS.map(c=>`<button class="chip ${c[0]==S.cat?'on':''}" data-c="${c[0]}">${c[1]}</button>`).join('')}</div>
<div class="grid">${L.map(p=>`<div class="card"><h3>${p.e} ${p.n}</h3><p>${p.d}</p><button data-p="${p.id}">Pakai gaya ini</button></div>`).join('')}</div>
<div class="card"><h3>💡 Ide konten</h3><p id="idea" style="color:var(--fg);font-size:17px">${id[0]}</p><div class="row"><button class="alt" id="ri">Acak ide</button><button id="ug">Pakai gaya cocok</button></div></div>`;
let cur=id;document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.cat=b.dataset.c;V.lib()});
document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{S.preset=b.dataset.p;S.step=PR(S.preset).step;location.hash='#studio'});
$('#ri').onclick=()=>{cur=pick(IDEAS);$('#idea').textContent=cur[0]};$('#ug').onclick=()=>{S.preset=pick(PRESETS.filter(p=>p.c==cur[1])).id;S.step=PR(S.preset).step;location.hash='#studio'}};
V.proj=async()=>{const ps=(await DB.all()).sort((a,b)=>b.id-a.id);$('#app').innerHTML=`<h2>Proyek</h2>${ps.length?'':'<p>Belum ada video. Buat dulu di Studio.</p>'}<div class="grid">${ps.map(p=>`<div class="card"><video src="${URL.createObjectURL(p.blob)}" controls playsinline></video><h3>${PR(p.preset).e} ${PR(p.preset).n}</h3>
<div class="row"><a class="btn alt" href="${URL.createObjectURL(p.blob)}" download="jj-${p.id}.${p.ext}">⬇️ Simpan</a><button class="alt" data-s="${p.id}">📤 Share</button></div>
<div class="row"><button data-c="${p.id}">🔗 Ke CapCut</button><button class="alt" data-x="${p.id}">🗑️</button></div></div>`).join('')}</div>`;
const g=i=>ps.find(p=>p.id==i);document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>share(g(b.dataset.s)));
document.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{S.sel=+b.dataset.c;location.hash='#capcut'});document.querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{await DB.del(+b.dataset.x);V.proj()})};
V.capcut=async()=>{const ps=(await DB.all()).sort((a,b)=>b.id-a.id),p=ps.find(x=>x.id==S.sel)||ps[0],ck=JSON.parse(localStorage.ck||'[]');
const st=['Bagikan video dari sini ke aplikasi CapCut','Di CapCut: Proyek baru, import video, tambah teks atau efek','Ekspor, lalu pilih Posting sebagai template','Isi judul dan kirim, selesai di akun CapCut kamu'];
$('#app').innerHTML=`<h2>CapCut</h2><div class="card"><h3>Ekspor ke template akun kamu</h3><p>Login, akun, dan posting template tetap dilakukan di aplikasi CapCut resmi. Web ini tidak bisa mengontrol akun CapCut, tapi menyiapkan video dan blueprint supaya prosesnya cepat.</p>
${st.map((t,i)=>`<label><input type="checkbox" data-k="${i}" ${ck.includes(i)?'checked':''}> ${t}</label>`).join('')}</div>
${p?`<div class="card"><h3>Video terpilih: ${PR(p.preset).n}</h3><video src="${URL.createObjectURL(p.blob)}" controls playsinline></video><div class="row"><button id="sh">📤 Bagikan ke CapCut</button><button class="alt" id="cp">📋 Salin blueprint</button></div><pre>${blueprint(p)}</pre></div>`:'<div class="card"><p>Belum ada video. Buat dulu di Studio.</p></div>'}`;
document.querySelectorAll('[data-k]').forEach(c=>c.onchange=()=>{const a=[...document.querySelectorAll('[data-k]')].filter(x=>x.checked).map(x=>+x.dataset.k);localStorage.ck=JSON.stringify(a)});
if(p){$('#sh').onclick=()=>share(p);$('#cp').onclick=()=>navigator.clipboard.writeText(blueprint(p)).then(()=>alert('Tersalin'))}};
function go(){const h=(location.hash||'#dash').slice(1);$('#nav').innerHTML=NAV.map(n=>`<a href="#${n[0]}" class="${n[0]==h?'on':''}"><b>${n[1]}</b>${n[2]}</a>`).join('');(V[h]||V.dash)()}
addEventListener('hashchange',go);go();
