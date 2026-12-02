const CW=540,CH=960,TR=.14,pick=a=>a[Math.random()*a.length|0],sh=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
cf=(f,b)=>((f&&f!='none'?f:'')+(b>.5?' blur('+b.toFixed(1)+'px)':'')).trim()||'none';
const E={ac:null,oc:null,
async song(f){this.ac=this.ac||new (window.AudioContext||window.webkitAudioContext)();return this.ac.decodeAudioData(await f.arrayBuffer())},
async img(f){try{return await createImageBitmap(f,{resizeHeight:1400})}catch(_){return createImageBitmap(f)}},
analyze(buf,dur){const d=buf.getChannelData(0),hop=Math.floor(buf.sampleRate*.02),n=Math.floor(d.length/hop),e=new Float32Array(n),fx=new Float32Array(n),ps=new Float64Array(n+1);
for(let i=0;i<n;i++){let s=0,c=0;for(let j=0;j<hop;j+=4){const v=d[i*hop+j];s+=v*v;c++}e[i]=Math.sqrt(s/c);ps[i+1]=ps[i]+e[i]}
for(let i=1;i<n;i++)fx[i]=Math.max(0,e[i]-e[i-1]);
const wn=Math.round(dur/.02);let best=0,bs=-1;for(let i=0;i+wn<=n;i+=25){const c=ps[i+wn]-ps[i];if(c>bs){bs=c;best=i}}
const pk=[];let last=-99;for(let i=best+2;i<best+wn-2&&i<n-2;i++){let m=0,c=0;for(let k=Math.max(0,i-25);k<Math.min(n,i+25);k++){m+=fx[k];c++}m/=c;
if(fx[i]>m*1.8+1e-4&&fx[i]>=fx[i-1]&&fx[i]>=fx[i+1]&&i-last>15){pk.push((i-best)*.02);last=i}}
let dr=0,db=-1;for(let i=best+25;i+25<=best+wn&&i+25<=n;i+=5){const r=(ps[i+25]-ps[i])-(ps[i]-ps[i-25]);if(r>db){db=r;dr=(i-best)*.02}}
return{start:best*.02,drop:dr,beats:pk.length>=4?pk:Array.from({length:Math.floor(dur/.5)},(_,i)=>i*.5)}},
plan(beats,dur,step,P,n,drop){const cuts=beats.filter((_,i)=>i%step==0);if(!(cuts[0]<=.05))cuts.unshift(0);cuts.push(dur);
let pool=[],pl=[],pf='';for(let i=0;i<cuts.length-1;i++){if(!pool.length)pool=sh([...Array(n).keys()]);
const fl=P.fx.filter(v=>v!=pf),fx=pick(fl.length?fl:P.fx);pf=fx;pl.push({t0:cuts[i],t1:cuts[i+1],img:pool.pop(),fx,pv:i-1,tr:i?pick(P.tr||['cut']):'cut',flip:P.flip&&i%2?1:0,ft:P.hue?'hue-rotate('+(i*47%360)+'deg) saturate(1.8)':pick(P.ft)||'none'})}
const di=pl.findIndex(s=>drop>=s.t0&&drop<s.t1);if(di>=0){const s=pl[di];s.dr=1;s.fx=pick(['punch','rgb']);if(di)s.tr='zoom'}return pl},
pose(fx,q,P,I){const p={z:1.08,rot:0,ox:0,oy:0,bl:0,rgb:0,gl:0};
switch(fx){case'in':p.z=1+.2*I*q;break;case'out':p.z=1+.2*I*(1-q);break;case'punch':p.z=1+.25*I*(1-q)**2;break;case'bounce':p.z=1.05+.1*I*Math.sin(q*Math.PI);break;
case'shake':{const a=P.sh*I*(1-q);p.ox=(Math.random()-.5)*2*a;p.oy=(Math.random()-.5)*2*a;p.z=1.1+P.sh*I/300}break;
case'spin':p.rot=(q-.5)*.6*I;p.z=1.4+.4*I;break;
case'rgb':p.rgb=18*I*(1-q);p.z=1.2;p.ox=(Math.random()-.5)*P.sh*(1-q);break;
case'ramp':p.z=1+.3*I*q**3;p.bl=10*I*q**3;break;
case'glow':p.z=1.05+.05*I*Math.sin(q*Math.PI);p.gl=1}
return p},
put(x,im,p,f,flip){const r=Math.max(CW/im.width,CH/im.height)*p.z;x.save();x.filter=f;x.translate(CW/2+p.ox,CH/2+p.oy);x.rotate(p.rot);if(flip)x.scale(-1,1);x.drawImage(im,-im.width*r/2,-im.height*r/2,im.width*r,im.height*r);x.restore()},
rgbs(x,im,p,f,flip){const o=this.oc||(this.oc=Object.assign(document.createElement('canvas'),{width:CW,height:CH})),c=o.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,CW,CH);x.globalCompositeOperation='lighter';
[['#f00',-1],['#0f0',0],['#00f',1]].forEach(([col,d])=>{c.globalCompositeOperation='source-over';c.clearRect(0,0,CW,CH);this.put(c,im,{...p,ox:p.ox+d*p.rgb},f,flip);c.globalCompositeOperation='multiply';c.fillStyle=col;c.fillRect(0,0,CW,CH);x.drawImage(o,0,0)});x.globalCompositeOperation='source-over'},
lay(x,s,q,P,imgs,I,plain){const im=imgs[s.img],p=this.pose(s.fx,q,P,s.dr?I*1.4:I);p.bl+=s.xb||0;const f=cf(s.ft,p.bl);
if(p.rgb>.5&&!plain)this.rgbs(x,im,p,f,s.flip);else{this.put(x,im,p,f,s.flip);if(p.gl&&!plain){x.globalCompositeOperation='screen';x.globalAlpha=.4;this.put(x,im,p,cf(s.ft,16),s.flip);x.globalAlpha=1;x.globalCompositeOperation='source-over'}}},
frame(x,pl,k,t,P,imgs,I=1){const s=pl[k],q=Math.min(1,t/(s.t1-s.t0)),u=Math.min(1,t/TR);
if(s.tr!='cut'&&s.pv>=0&&t<TR){const e=u*u*(3-2*u);this.lay(x,pl[s.pv],1,P,imgs,I,1);x.save();
if(s.tr=='fade')x.globalAlpha=e;else if(s.tr=='zoom'){x.globalAlpha=e;x.translate(CW/2,CH/2);x.scale(1.5-.5*e,1.5-.5*e);x.translate(-CW/2,-CH/2)}else x.translate((1-e)*CW*(k%2?1:-1),0);
this.lay(x,s.tr=='whip'?{...s,xb:12*(1-e)}:s,q,P,imgs,I,1);x.restore()}else this.lay(x,s,q,P,imgs,I);
const f=Math.max(0,1-t/.09)*Math.min(1,P.fl*I*(s.dr?1.4:1));if(f>0){x.fillStyle='rgba(255,255,255,'+f+')';x.fillRect(0,0,CW,CH)}},
async render({imgs,song,dur,step,preset:P,canvas:cv,onp,int:I=1}){const ac=this.ac,x=cv.getContext('2d');dur=Math.min(dur,song.duration-.5);
const a=this.analyze(song,dur),plan=this.plan(a.beats,dur,step,P,imgs.length,a.drop),dest=ac.createMediaStreamDestination(),src=ac.createBufferSource();
src.buffer=song;src.connect(dest);const st=cv.captureStream(30);dest.stream.getAudioTracks().forEach(t=>st.addTrack(t));
const mt=['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
const rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:6e6}),ch=[];rec.ondataavailable=e=>e.data.size&&ch.push(e.data);
const done=new Promise(r=>rec.onstop=r);await ac.resume();this.frame(x,plan,0,0,P,imgs,I);rec.start();
const t0=ac.currentTime+.15;src.start(t0,a.start,dur);let k=0;
await new Promise(res=>{(function lp(){const t=ac.currentTime-t0;if(t>=dur)return res();
if(t>=0){while(k<plan.length-1&&t>=plan[k].t1)k++;E.frame(x,plan,k,t-plan[k].t0,P,imgs,I);onp&&onp(t/dur)}requestAnimationFrame(lp)})()});
rec.stop();await done;return{blob:new Blob(ch,{type:mt.split(';')[0]}),ext:mt.includes('mp4')?'mp4':'webm',plan,dur,start:a.start,int:I}}};
