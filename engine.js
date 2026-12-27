// Mini-3D-Engine fuer Block-Shorts (1080x1920, 30 fps)
const W=1080,H=1920,FPS=30;
const cv=document.getElementById('c'),g=cv.getContext('2d');
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>{t=clamp(t);return t*t*(3-2*t)},back=t=>{t=clamp(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const D=Math.PI/180;
// ---- Matrizen 3x4
const I=()=>[1,0,0,0,0,1,0,0,0,0,1,0];
const mul=(a,b)=>{const o=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++)o.push(a[r*4]*b[c]+a[r*4+1]*b[4+c]+a[r*4+2]*b[8+c]+(c==3?a[r*4+3]:0));return o};
const T=(x,y,z)=>[1,0,0,x,0,1,0,y,0,0,1,z];
const S=(x,y,z)=>[x,0,0,0,0,y,0,0,0,0,z,0];
const RX=a=>{const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,0,c,-s,0,0,s,c,0]};
const RY=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,0,1,0,0,-s,0,c,0]};
const RZ=a=>{const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,0,s,c,0,0,0,0,1,0]};
const ap=(m,p)=>[m[0]*p[0]+m[1]*p[1]+m[2]*p[2]+m[3],m[4]*p[0]+m[5]*p[1]+m[6]*p[2]+m[7],m[8]*p[0]+m[9]*p[1]+m[10]*p[2]+m[11]];
const chain=(...m)=>m.reduce(mul);
// ---- Kamera
const cam={x:0,y:3,dist:16,yaw:20*D,pitch:13*D,f:2050,cy:1060,shake:0};
let view=I(),time=0;
function setCam(o){Object.assign(cam,o);view=chain(T(0,0,-cam.dist),RX(cam.pitch),RY(cam.yaw),T(-cam.x,-cam.y,-(cam.z||0)))}
function P(p){const q=ap(view,p),z=Math.max(.5,-q[2]),k=cam.f/z;const sh=cam.shake;
 return[W/2+q[0]*k+sh*Math.sin(time*91),cam.cy-q[1]*k+sh*Math.cos(time*77),z]}
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const shade=(h,k)=>{const c=hex(h);return`rgb(${c.map(v=>Math.round(k<1?v*k:v+(255-v)*(k-1))).join()})`};
function poly(pts,col){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fillStyle=col;g.fill();g.strokeStyle=col;g.lineWidth=1.2;g.lineJoin='round';g.stroke()}
const F=[[[0,3,2,1],[0,0,-1]],[[4,5,6,7],[0,0,1]],[[0,4,7,3],[-1,0,0]],[[1,2,6,5],[1,0,0]],[[3,7,6,2],[0,1,0]],[[0,1,5,4],[0,-1,0]]];
const L=(()=>{const l=[-.45,.8,.55],n=Math.hypot(...l);return l.map(v=>v/n)})();
// Box: m=Matrix, Mitte c, Groesse s ; face(cb) malt auf die Vorderseite
function box(m,c,s,col,o={}){
 const[x,y,z]=c,[w,h,d]=s.map(v=>v/2);
 const v=[[x-w,y-h,z-d],[x+w,y-h,z-d],[x+w,y+h,z-d],[x-w,y+h,z-d],[x-w,y-h,z+d],[x+w,y-h,z+d],[x+w,y+h,z+d],[x-w,y+h,z+d]].map(p=>ap(m,p));
 const q=v.map(P);
 F.forEach(([ix,n],fi)=>{const a=ix.map(i=>q[i]);
  const ar=(a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0]);if(ar>=0)return;
  const nn=[m[0]*n[0]+m[1]*n[1]+m[2]*n[2],m[4]*n[0]+m[5]*n[1]+m[6]*n[2],m[8]*n[0]+m[9]*n[1]+m[10]*n[2]],l=Math.hypot(...nn)||1;
  const k=.66+.42*(nn[0]*L[0]+nn[1]*L[1]+nn[2]*L[2])/l;
  poly(a,fi==4&&o.top?shade(o.top,Math.max(.8,k)):shade(col,k));
  if(fi==1&&o.face){const A=a[3],B=a[2],C=a[0];g.save();g.transform((B[0]-A[0])/100,(B[1]-A[1])/100,(C[0]-A[0])/100,(C[1]-A[1])/100,A[0],A[1]);o.face(g);g.restore()}
 });
}
const depth=(m,c)=>-ap(view,ap(m,c))[2];
// ---- Figuren (eigene Designs)
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const OPEN={m:.5,look:0}; // Mund (sleep) und Blick (one), ab Folge 006
const eyes=(mood)=>{ // 100x100 Gesicht
 if(mood=='stone'){[27,73].forEach(x=>R(x-8,32,16,20,'#8d929d'));R(36,72,28,6,'#8d929d');return}
 if(mood=='x'){g.strokeStyle='#2a1a2e';g.lineWidth=7;[[28],[72]].forEach(([x])=>{g.beginPath();g.moveTo(x-9,32);g.lineTo(x+9,52);g.moveTo(x+9,32);g.lineTo(x-9,52);g.stroke()});R(38,72,24,7,'#2a1a2e');return}
 if(mood=='sleep'||mood=='one'){const st=(x)=>{g.strokeStyle='#2a1a2e';g.lineWidth=5;g.beginPath();g.moveTo(x-10,42);g.quadraticCurveTo(x,51,x+10,42);g.stroke()};st(27);if(mood=='sleep')st(73);else{R(63,31,20,24,'#fff');R(66+OPEN.look,35,11,18,'#2a1a2e')}
  g.fillStyle='#7a2233';g.beginPath();if(mood=='one'){g.moveTo(26,68);g.lineTo(74,68);g.quadraticCurveTo(50,98,26,68)}else g.ellipse(50,78,7+9*OPEN.m,2+15*OPEN.m,0,0,7);g.fill();return}
 const wide=mood=='scared';[27,73].forEach(x=>{R(x-(wide?12:9),wide?24:30,wide?24:18,wide?34:26,'#fff');R(x-(wide?4:5),wide?34:34,wide?9:12,wide?14:20,'#2a1a2e')});
 g.fillStyle='#7a2233';g.beginPath();
 if(wide)g.ellipse(50,78,13,14,0,0,7);else if(mood=='grin'){g.moveTo(24,66);g.lineTo(76,66);g.quadraticCurveTo(50,102,24,66)}else{g.rect(36,72,28,7)}
 g.fill();if(mood=='grin'){R(31,66,38,7,'#fff')}
};
const CHARS={
 noob:{skin:'#f2b285',shirt:'#ff4d5e',leg:'#3b4cc0',arm:'#f2b285',hat(b){b([0,2.6,0],[.86,.2,.76],'#35c46a');b([0,2.76,0],[.08,.14,.08],'#ffd23f');b([0,2.86,0],[.95,.06,.14],'#ffd23f',{spin:1})},logo(){g.fillStyle='#fff';g.font='900 60px Poppins';g.textAlign='center';g.fillText('?',50,72)}},
 pro:{skin:'#c98a5e',shirt:'#20222e',leg:'#12131b',arm:'#20222e',shades:1,hat(b){b([0,2.58,-.03],[.86,.18,.8],'#5b2df0');b([0,2.72,.05],[.6,.16,.5],'#6e45ff');b([-.44,2.15,0],[.13,.34,.34],'#19e3ff');b([.44,2.15,0],[.13,.34,.34],'#19e3ff')},logo(){g.fillStyle='#19e3ff';g.beginPath();g.moveTo(58,14);g.lineTo(28,56);g.lineTo(48,56);g.lineTo(40,88);g.lineTo(72,42);g.lineTo(52,42);g.fill()}},
 oma:{skin:'#f6cbb0',shirt:'#a56be0',leg:'#5a4a78',arm:'#a56be0',glasses:1,cane:1,hat(b){b([0,2.58,-.05],[.88,.2,.78],'#e9e9f2');b([0,2.3,-.33],[.88,.5,.16],'#e9e9f2');b([0,2.82,-.1],[.42,.32,.42],'#dcdce8')},logo(){[24,50,76].forEach((x,i)=>{g.fillStyle=['#ffd23f','#ff8fc0','#fff'][i];g.beginPath();g.arc(x,i==1?60:42,10,0,7);g.fill()})}},
 kid:{skin:'#e8a878',shirt:'#ffd23f',leg:'#2f8f5b',arm:'#e8a878',hat(b){b([0,2.6,-.02],[.86,.22,.78],'#6b3b1e')},logo(){}},
};
// s.bare=0|1: dieser Fuss ist barfuss (ab Folge 008)
// s: {x,y,z,yaw(deg),flip,roll,run,arms:[l,r],legs:[l,r],mood,sq,cane}
function drawChar(id,s){
 const c=CHARS[id],k=(s.scale||1)*.9,sq=s.sq||1;
 const m=chain(T(s.x,s.y,s.z||0),RY((s.yaw??35)*D),T(0,1.25*k,0),RX((s.flip||0)*D),RZ((s.roll||0)*D),T(0,-1.25*k,0),S(k/Math.sqrt(sq),k*sq,k/Math.sqrt(sq)));
 const w=s.run||0,ph=(s.phase||0);
 const la=s.arms||[Math.sin(ph)*w*55,-Math.sin(ph)*w*55],ll=s.legs||[-Math.sin(ph)*w*48,Math.sin(ph)*w*48];
 const parts=[];const add=(mm,ce,si,col,o={},bias=0)=>parts.push({d:depth(mm,ce)-bias,f:()=>box(mm,ce,si,col,o)});
 [-1,1].forEach((sd,i)=>{
  const lm=chain(m,T(sd*.225,.87,0),RX(ll[i]*D));add(lm,[0,-.36,0],[.43,.76,.46],c.leg);add(lm,[0,-.79,.03],s.bare===i?[.4,.14,.5]:[.45,.16,.54],s.bare===i?c.skin:c.shoe||'#f4f4fa',{},.02);
  const am=chain(m,T(sd*.64,1.72,0),RZ(sd*(4+(s.spread||0))*D),RX(la[i]*D));add(am,[0,-.2,0],[.36,.5,.42],c.shirt);add(am,[0,-.62,0],[.34,.36,.4],c.skin,{},-.01);
  if(c.cane&&i==1&&!s.noCane){if(s.heli){const hm=chain(m,T(.0,3.45,0),RY(time*28));add(hm,[0,0,0],[3.2,.12,.16],(c.caneCol||'#8a5a33'),{},.6);add(m,[0,3.2,0],[.09,.6,.09],(c.caneCol||'#8a5a33'),{},.5)}
   else{const cm=chain(am,T(0,-.75,0),RX(-la[i]*D+(s.caneA||0)*D));add(cm,[0,-.05,.32],[.1,1.7,.1],(c.caneCol||'#8a5a33'));add(cm,[0,.8,.2],[.1,.12,.36],(c.caneCol||'#8a5a33'))}}
 });
 add(m,[0,1.32,0],[.92,.94,.5],c.shirt,{face:()=>c.logo()});
 const hd=chain(m,T(0,1.78,0),S(s.head||1,s.head||1,s.head||1),T(0,-1.78,0));
 add(hd,[0,2.14,0],[.8,.74,.74],c.skin,{face:()=>{eyes(s.mood);
  if(c.shades&&s.mood!='x'&&s.mood!='scared'){R(6,28,88,8,'#0b0b12');R(8,30,38,24,'#0b0b12');R(54,30,38,24,'#0b0b12');R(14,34,12,6,'#6fe9ff');R(60,34,12,6,'#6fe9ff')}
  if(c.glasses){g.strokeStyle=c.glassCol||'#4a3a6a';g.lineWidth=5;g.strokeRect(12,24,31,34);g.strokeRect(57,24,31,34);g.beginPath();g.moveTo(43,38);g.lineTo(57,38);g.stroke()}}},.05);
 c.hat((ce,si,col,o={})=>{const mm=o.spin?chain(hd,RY(time*14)):hd;add(mm,ce,si,col,{},.12+ce[1]*.05)});
 // Schatten
 if(s.ground!==undefined){const h=clamp(1-(s.y-s.ground)/4,.25,1),p=P([s.x,s.ground+.02,s.z||0]);g.fillStyle=`rgba(20,5,40,${.38*h})`;g.beginPath();g.ellipse(p[0],p[1],cam.f/p[2]*.62*h,cam.f/p[2]*.2*h,0,0,7);g.fill()}
 parts.sort((a,b)=>b.d-a.d).forEach(p=>p.f());
}
// ---- Welt
const GR=1.3;
function lava(z0,z1,x0,x1){
 const cx=Math.floor(cam.x/GR);
 for(let j=Math.round(z0/GR);j<Math.round(z1/GR);j++)for(let i=cx-13;i<cx+20;i++){
  let a=i*GR,b=a+GR;if(x0!==undefined){a=Math.max(a,x0);b=Math.min(b,x1);if(a>=b)continue}
  const w=.5+.5*Math.sin(i*1.7+j*2.3+time*2.1+Math.sin(j+time)*1.5),far=clamp(-j/13);
  const c=[255,lerp(70,185,w*w),lerp(20,50,w)];const f=[120,30,95];
  const q=[[a,0,j*GR],[b,0,j*GR],[b,0,(j+1)*GR],[a,0,(j+1)*GR]].map(P);
  poly(q,`rgb(${c.map((v,n)=>Math.round(lerp(v,f[n],far*.8))).join()})`)}
}
function sky(top='#1b0f45',mid='#6a1f7a',low='#ff7a3c'){
 const G=g.createLinearGradient(0,0,0,1250);G.addColorStop(0,top);G.addColorStop(.6,mid);G.addColorStop(1,low);g.fillStyle=G;g.fillRect(0,0,W,H);
 for(let i=0;i<46;i++){g.fillStyle=`rgba(255,255,255,${.25+.5*Math.abs(Math.sin(time*1.3+i))})`;const s=3+rnd(i)*5;g.fillRect(rnd(i+9)*W,rnd(i+50)*760,s,s)}
 for(let i=0;i<14;i++){const h=2+rnd(i+3)*6,x=-22+i*5+rnd(i)*2;box(I(),[x+cam.x*.7,h/2,-19],[3+rnd(i+7)*2,h,2],'#4b1c66',{top:'#7a2d80'})}
}
function embers(){for(let i=0;i<26;i++){const l=(time*(.12+rnd(i)*.15)+rnd(i+20))%1;g.fillStyle=`rgba(255,${170+rnd(i)*60|0},70,${.8*(1-l)})`;const s=6+rnd(i+4)*9;g.fillRect(rnd(i+31)*W+Math.sin(time+i)*30,1650-l*1300,s,s)}}
function plats(list){[...list].map(p=>({p,d:depth(I(),[(p.x0+p.x1)/2,0,0])})).sort((a,b)=>b.d-a.d).forEach(({p})=>{
 const cx=(p.x0+p.x1)/2,w=p.x1-p.x0;box(I(),[cx,(p.y-.35)/2,0],[w-.2,p.y-.35,2.4],p.base||'#3a2a6b');box(I(),[cx,p.y-.2,0],[w,.4,2.6],p.col,{top:p.top||p.col});
 if(p.goal){const gx=p.goal;[-.95,.95].forEach(z=>box(I(),[gx,p.y+1.9,z],[.25,3.8,.25],'#fff'));}})}
function goalSign(p){const m=T(p.goal,p.y+3.9,1.1);box(m,[0,0,0],[2.9,.9,.2],'#ffd23f',{face:()=>{g.fillStyle='#3a1a5e';g.textAlign='center';g.save();g.scale(.32,1);g.font='900 78px Poppins';g.fillText('ZIEL',156,78);g.restore()}})}
// ---- Text (sicherer Bereich: y 230..620, rechts 120 px frei)
function txt(s,x,y,size,fill='#fff',o={}){g.save();g.translate(x,y);g.rotate((o.rot||0)*D);const k=o.k??1;g.scale(k,k);g.font=`900 ${size}px Poppins`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';
 const mw=o.max||940,w=g.measureText(s).width;if(w>mw)g.scale(mw/w,mw/w);
 g.strokeStyle=o.stroke||'#1a0b33';g.lineWidth=size*.26;g.strokeText(s,0,size*.05);g.fillStyle=fill;g.fillText(s,0,0);g.restore()}
function tag(s,col,t){const k=back(t/.3);g.save();g.translate(W/2,330);g.scale(k,k);g.font='900 104px Poppins';const w=g.measureText(s).width+110;g.fillStyle='#1a0b33';g.beginPath();g.roundRect(-w/2-8,-82,w+16,172,44);g.fill();g.fillStyle=col;g.beginPath();g.roundRect(-w/2,-76,w,146,38);g.fill();g.fillStyle='#1a0b33';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,4);g.restore()}
function bubble(s,wx,wy,t,o={}){if(t<0)return;const p=P([wx,wy,o.z||0]),k=back(t/.22);g.save();g.font=`800 ${o.size||62}px Poppins`;const ls=s.split('\n'),w=Math.max(...ls.map(l=>g.measureText(l).width))+80,h=ls.length*76+48;
 const x=clamp(p[0],w/2+40,W-w/2-(o.r||60)),y=p[1]-h/2-40;g.translate(x,y);g.scale(k,k);g.fillStyle='#1a0b33';g.beginPath();g.roundRect(-w/2-7,-h/2-7,w+14,h+14,40);g.fill();const tx=clamp(p[0]-x,-w/2+60,w/2-60);
 g.beginPath();g.moveTo(tx-32,h/2);g.lineTo(tx+32,h/2);g.lineTo(tx,h/2+50);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(-w/2,-h/2,w,h,34);g.fill();g.beginPath();g.moveTo(tx-22,h/2-2);g.lineTo(tx+22,h/2-2);g.lineTo(tx,h/2+36);g.fill();
 g.fillStyle='#1a0b33';g.textAlign='center';g.textBaseline='middle';ls.forEach((l,i)=>g.fillText(l,0,(i-(ls.length-1)/2)*76+3));g.restore()}
function splash(x,t){if(t<0||t>.9)return;for(let i=0;i<22;i++){const a=rnd(i)*6.28,v=1+rnd(i+5)*2.4,p=P([x+Math.cos(a)*v*t*1.2,Math.max(0,(3+rnd(i+9)*5)*t-9*t*t),Math.sin(a)*v*t*.8+.2]);const s=cam.f/p[2]*(.12+.16*rnd(i+2))*(1-t);g.fillStyle=i%3?'#ff8a1f':'#ffe066';g.fillRect(p[0]-s,p[1]-s,2*s,2*s)}}
function confetti(t){if(t<0)return;for(let i=0;i<90;i++){const y=-60+((rnd(i)*500+t*(500+rnd(i+3)*500))%2100);g.save();g.translate(rnd(i+8)*W+Math.sin(t*3+i)*40,y);g.rotate(t*5+i);g.fillStyle=['#ffd23f','#19e3ff','#ff4d9e','#5dff8f','#fff'][i%5];g.fillRect(-13,-8,26,16);g.restore()}}
// ---- Bewegungsablauf. Segmente: {k:'idle|run|jump|fall|sink', d, x, y, h, flips, mood}
function track(segs,t,start){let s={x:start.x,y:start.y,mood:start.mood||'grin',yaw:start.yaw??35},t0=0;
 for(const q of segs){const e=t0+q.d,u=clamp((t-t0)/q.d),nx=q.x??s.x,ny=q.y??s.y;const o={...s,mood:q.mood||s.mood,yaw:q.yaw??s.yaw,seg:q,u};
  if(q.k=='run'){o.x=lerp(s.x,nx,u);o.run=q.w??1;o.phase=(t-t0)*(q.f||17);o.y=s.y+Math.abs(Math.sin(o.phase))*.09}
  else if(q.k=='jump'){o.x=lerp(s.x,nx,u);o.y=lerp(s.y,ny,u)+4*(q.h||1.5)*u*(1-u);o.arms=q.arms||[-150,-150];o.legs=[-35,30];o.flip=(q.flips||0)*360*ease(u)}
  else if(q.k=='sink'){o.x=lerp(s.x,nx,Math.min(1,u*1.6));o.y=lerp(s.y,ny,u*u);o.arms=[-160+20*Math.sin(t*40),-160-20*Math.sin(t*40)];o.legs=[20*Math.sin(t*38),-20*Math.sin(t*38)];o.lava=1}
  else{o.sq=1+.025*Math.sin(t*7);if(q.arms)o.arms=q.arms}
  if(t<e||q===segs[segs.length-1])return o;s={x:nx,y:ny,mood:q.keep?q.mood:s.mood,yaw:q.yaw??s.yaw};t0=e}
}
function segSfx(segs,off){const r=[];let t=off;for(const q of segs){if(q.k=='jump')r.push([t,q.flips?'flip':'jump']);if(q.k=='sink'){r.push([t,'fall']);r.push([t+q.d*.72,'splash'])}t+=q.d}return r}
const segEnd=s=>s.reduce((a,q)=>a+q.d,0);

// ---- Freie Szenen (ab Folge 002): Objekte sammeln, nach Tiefe sortiert malen
function grad(stops){const G=g.createLinearGradient(0,0,0,H);stops.forEach(([p,c])=>G.addColorStop(p,c));g.fillStyle=G;g.fillRect(0,0,W,H)}
function clouds(n,y0,y1,sp=14,a=.9){for(let i=0;i<n;i++){const s=70+rnd(i+2)*90,x=((rnd(i)*1500+time*sp*(.5+rnd(i+6)))%1500)-200,y=y0+rnd(i+11)*(y1-y0);g.fillStyle=`rgba(255,255,255,${a*(.5+.5*rnd(i+4))})`;[[0,0,2.2,.7],[.5,-.45,1.2,.6],[1.3,.1,1.6,.6]].forEach(([dx,dy,w,h])=>g.fillRect(x+dx*s,y+dy*s,w*s,h*s))}}
class Items{constructor(){this.l=[]}
 add(c,f,bias=0){this.l.push({d:depth(I(),c)-bias,f});return this}
 box(c,s,col,o={},bias=0){return this.add(c,()=>box(I(),c,s,col,o),bias)}
 char(id,s,bias=0){return this.add([s.x,1.2,s.z||0],()=>drawChar(id,s),bias)}
 draw(){this.l.sort((a,b)=>b.d-a.d).forEach(q=>q.f())}}
function signText(txts,w,h,col){return{face:()=>{g.fillStyle=col;g.textAlign='center';g.save();g.scale(h/w,1);txts.forEach(([s,y,sz])=>{g.font=`900 ${sz}px Poppins`;g.fillText(s,50*w/h,y)});g.restore()}}}
function countdown(n,u,y=560){if(u<=0||u>=1)return;const v=Math.ceil(n*(1-u)),f=(n*(1-u))%1;txt(''+v,W/2,y,190,v<=2?'#ff4d5e':'#fff',{k:1+.35*Math.max(0,f-.7)/.3})}
function puff(p,t,cols,n=20,v=3){if(t<0||t>.9)return;for(let i=0;i<n;i++){const a=rnd(i)*6.28,b=rnd(i+3)*3,q=P([p[0]+Math.cos(a)*v*t*(.4+rnd(i+7)),p[1]+b*t*1.6-3*t*t,p[2]+Math.sin(a)*v*t*.6]),s=cam.f/q[2]*(.1+.15*rnd(i+9))*(1-t/.9);g.fillStyle=cols[i%cols.length];g.fillRect(q[0]-s,q[1]-s,2*s,2*s)}}
// Rollende Facettenkugel (ab Folge 005): c=Mitte, r=Radius, a=Rollwinkel, col(face,i,j)=Farbe
function ball(c,r,a,col,n=6){const m=chain(T(...c),RX(a));const ax=[[0,1,2],[1,2,0],[2,0,1]],e=ap(chain(RY(-cam.yaw),RX(-cam.pitch)),[0,0,cam.dist]);e[0]+=cam.x;e[1]+=cam.y;e[2]+=cam.z||0;
 const nv=(f,u,v)=>{const q=[0,0,0],k=ax[f%3];q[k[0]]=f<3?1:-1;q[k[1]]=Math.tan(u*Math.PI/4);q[k[2]]=Math.tan(v*Math.PI/4);const l=Math.hypot(...q);return q.map(x=>x/l*r)};
 for(let f=0;f<6;f++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){const w=x=>x/n*2-1,mid=ap(m,nv(f,w(i+.5),w(j+.5))),N=mid.map((x,k)=>(x-c[k])/r);
  if(N[0]*(e[0]-mid[0])+N[1]*(e[1]-mid[1])+N[2]*(e[2]-mid[2])<-.15*r)continue;
  poly([[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([x,y])=>P(ap(m,nv(f,w(x),w(y))))),shade(col(f,i,j),.72+.36*(N[0]*L[0]+N[1]*L[1]+N[2]*L[2])))}
 return m}

// Zylinder und Gliedmassen (ab Folge 006)
function cyl(m,c,r,h,col,o={}){const n=o.n||18,pt=(i,y)=>P(ap(m,[c[0]+r*Math.cos(i/n*6.2832),c[1]+y,c[2]+r*Math.sin(i/n*6.2832)]));
 const vis=a=>(a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])<0;
 for(let i=0;i<n;i++){const a=[pt(i,-h/2),pt(i,h/2),pt(i+1,h/2),pt(i+1,-h/2)];if(vis(a)){const an=(i+.5)/n*6.2832,k=.8+.3*(Math.cos(an)*L[0]+Math.sin(an)*L[2]);poly(a,shade(o.stripe&&i%2?o.stripe:col,k))}}
 for(const y of[h/2,-h/2]){const a=[];for(let i=0;i<n;i++)a.push(pt(y>0?-i:i,y));if(vis(a))poly(a,shade(o.top||col,1.03))}}
function limb(A,B,w,col,o){const d=[0,1,2].map(i=>B[i]-A[i]),l=Math.hypot(...d);box(chain(T(...A),RY(Math.atan2(d[0],d[2])),RX(-Math.asin(d[1]/l))),[0,0,l/2],[w,w,l],col,o)}
