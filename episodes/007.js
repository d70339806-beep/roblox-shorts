// Folge 007: Omas Becherspiel auf dem Nachtjahrmarkt. Mitmachen: Unter welchem Becher steckt der Noob?
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const HIT=.42,ST_=3.3,D1=3.6,D2=3.85,SH=5.45,PK=10.2,PI_=12.35,L1=14.2,BI=14.85,CR=16.5,L3=18.75,OP=22.75,PL=24.35,QU=24.85,TE=27.8;
const SX=[-3.1,0,3.1],CH=3.1;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
// Tausche: [Platz a, Platz b, Dauer, ueber Kopf]
const SW=[[0,1,.7],[1,2,.6],[0,2,.6],[1,2,.8,1],[0,1,.42],[1,2,.4],[0,2,.42],[0,1,.36]];
const NOOBCUP=1;
function cups(t){const pos=[0,1,2],o=[0,1,2].map(i=>({x:SX[i],y:0,z:0,r:0}));let a=SH;
 for(const[p,q,d,up]of SW){const u=seg(t,a,a+d);if(u<=0)break;const i=pos.indexOf(p),j=pos.indexOf(q),e=ease(u),s=Math.sin(Math.PI*e);
  o[i]={x:lerp(SX[p],SX[q],e),y:0,z:1.7*s,r:-7*s};o[j]={x:lerp(SX[q],SX[p],e),y:up?3.7*s:0,z:up?.3*s:-1.0*s,r:up?14*Math.sin(u*25)*s:7*s};pos[i]=q;pos[j]=p;a+=d+.05}
 o.forEach((c,i)=>c.slot=pos[i]);
 if(t<ST_+.5){const n=o[1];if(t<HIT){n.y=lerp(3.5,.85,seg(t,0,HIT)**2);n.z=1}else if(t<ST_){const l=t-HIT;n.x=.7*Math.sin(l*2.5)*Math.min(1,l*3);n.z=1.0;n.y=.8+.1*Math.abs(Math.sin(t*20));n.r=9*Math.sin(t*20)+8*Math.cos(l*2.5);n.z=lerp(1,0,es(t,2.6,3.2));n.x*=1-es(t,2.6,3.2);n.y+=.0}else n.r=0;
  [[0,D1],[2,D2]].forEach(([i,h])=>{o[i].y=t<h-.35?99:14*(1-seg(t,h-.35,h)**2)})}
 const at=s=>o.find(c=>c.slot===s);
 if(t>PI_){const a=at(0),b=at(1),c=at(2);if(t>L1){a.y=24*seg(t,L1,L1+1.5)**1.6;a.r=20*seg(t,L1,L1+1)}else if(t>13.6)a.r=3*Math.sin(t*45);
  if(t>CR){const l=t-CR;b.y=14*l;b.r=500*l;b.x-=2*l}if(t>L3)c.y=24*seg(t,L3,L3+1.35)**1.5;else if(t>L3-.5)c.r=4*Math.sin(t*50)}
 return o}
function cup(m){const n=22,rings=[[0,1.36,'#fff4e0'],[.45,1.31,'#e8313f'],[2.55,1.08,'#ffd23f'],[2.8,1.05,'#e8313f'],[CH,1.0,'']],pt=(i,y,r)=>P(ap(m,[r*Math.cos(i/n*6.2832),y,r*Math.sin(i/n*6.2832)]));
 const vis=a=>(a[1][0]-a[0][0])*(a[2][1]-a[0][1])-(a[1][1]-a[0][1])*(a[2][0]-a[0][0])<0;
 const cap=(y,r,c,up)=>{const a=[];for(let i=0;i<n;i++)a.push(pt(up?-i:i,y,r));if(vis(a))poly(a,c)};
 // Henkel hinten rechts
 [[1.62,2.3,.75,.3],[1.9,1.55,.3,1.75],[1.66,.8,.75,.3]].forEach(([x,y,w,h])=>box(m,[x-.12,y,-.1],[w,h,.42],'#c9202f'));
 for(let k=0;k<4;k++)for(let i=0;i<n;i++){const[y,r,c]=rings[k],[Y,R_]=rings[k+1],a=[pt(i,y,r),pt(i,Y,R_),pt(i+1,Y,R_),pt(i+1,y,r)];if(vis(a)){const an=(i+.5)/n*6.2832;poly(a,shade(c,.84+.3*(Math.cos(an)*L[0]+Math.sin(an)*L[2])))}}
 cap(CH,1.0,'#ff5a66',1);cap(CH+.01,.72,'#d92a38',1);cap(0,1.36,'#fff4e0');cap(-.01,1.2,'#4a1020');
 const A=P(ap(m,[-.75,2.4,1.2])),B=P(ap(m,[.75,2.4,1.2])),C=P(ap(m,[-.75,.6,1.32]));g.save();g.transform((B[0]-A[0])/100,(B[1]-A[1])/100,(C[0]-A[0])/100,(C[1]-A[1])/100,A[0],A[1]);g.fillStyle='#fff4e0';g.font='900 118px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText('?',50,56);g.restore()}
function teeth(m,o){const jaw=(q,s)=>{box(q,[0,s*.16,0],[1.15,.24,.85],'#ff7f9c');for(let i=0;i<6;i++)box(q,[-.46+i*.184,-s*.05,.34],[.16,.24,.17],'#ffffff');[-1,1].forEach(d=>[0,1].forEach(k=>box(q,[d*.48,-s*.05,.12-k*.22],[.17,.22,.18],'#f4f4fa')))};
 jaw(chain(m,T(0,.2,0)),-1);jaw(chain(m,T(0,.42,-.4),RX(-38*o*D),T(0,0,.4)),1)}
const bulb=(x,y,z,i)=>{const p=P([x,y,z]),k=cam.f/p[2]*.13,on=(i+Math.floor(time*5))%3;g.fillStyle=on?'#fff0a8':'#ff9a3c';if(on){g.save();g.globalAlpha=.25;g.beginPath();g.arc(p[0],p[1],k*2.3,0,7);g.fill();g.restore()}g.beginPath();g.arc(p[0],p[1],k,0,7);g.fill()};
function fair(t){grad([[0,'#04122e'],[.35,'#0c3a5e'],[.62,'#1c7a86'],[1,'#0a2a3c']]);
 for(let i=0;i<50;i++){g.fillStyle=`rgba(255,255,255,${.2+.5*Math.abs(Math.sin(t+i))})`;const s=3+rnd(i)*4;g.fillRect(rnd(i+9)*W,rnd(i+50)*800,s,s)}
 // Riesenrad
 const wx=-6.5,wy=9,wz=-22,R0=8.2,a0=t*.35,n=12,pw=(a,r)=>P([wx+Math.cos(a)*r,wy+Math.sin(a)*r,wz]);g.lineWidth=9;g.strokeStyle='#3fd0c9';[R0,R0*.72].forEach(r=>{g.beginPath();for(let i=0;i<=36;i++){const p=pw(i/36*6.2832,r);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()});
 g.lineWidth=5;for(let i=0;i<n;i++){const p=pw(a0+i/n*6.2832,R0),c=pw(0,0);g.beginPath();g.moveTo(c[0],c[1]);g.lineTo(p[0],p[1]);g.stroke()}for(let i=0;i<n;i++){const a=a0+i/n*6.2832;box(I(),[wx+Math.cos(a)*R0,wy+Math.sin(a)*R0-.8,wz],[1.5,1.3,1.2],['#ff5fa8','#ffd23f','#5dd6ff'][i%3]);bulb(wx+Math.cos(a+.26)*R0,wy+Math.sin(a+.26)*R0,wz,i)}
 // Zelt
 const tx=10,tz=-20;for(let i=0;i<8;i++){const c=i&1?'#fff4e0':'#ff7a3c',x=tx-6+i*1.5;poly([[x,0,tz],[x+1.5,0,tz],[x+1.5,6,tz],[x,6,tz]].map(P),c);poly([[x,6,tz],[x+1.5,6,tz],[tx,11.5,tz]].map(P),shade(c,.88))}
 poly([[-40,-2.4,-30],[40,-2.4,-30],[40,-2.4,4],[-40,-2.4,4]].map(P).map(p=>p),'#123a48')}
const PLATE=['#ffffff','#cfeaff','#ffe0ea','#fff1b8'];
function dishes(t){const s=[[-3.2,-8.4,30],[-1.1,-8.6,40],[1.1,-8.5,36],[3.1,-8.4,31],[-2.2,-7,22],[0,-7,29],[2.2,-7,20]];
 s.forEach(([x,z,n],i)=>{for(let k=0;k<n;k++){const y=.15+k*.27,w=.0018*k*k*Math.sin(t*2.2+i);const r=k%9==8?.6:.98;if(y<2.4)continue;cyl(T(x+w+.09*Math.sin(k*2.3+i),y,z),[0,0,0],r,r<.7?.34:.16,PLATE[(k*3+i)%4],{n:14,top:'#fff'});if(k%4==1){const p=P([x+w-.3+.6*rnd(k+i),y,z+.97]),q=cam.f/p[2]*.13;g.fillStyle='#8a5a33';g.fillRect(p[0]-q,p[1]-q*.7,2*q,1.4*q)}}
  const y=.15+n*.27,w=.0018*n*n*Math.sin(t*2.2+i);i%2?cyl(T(x+w,y+.4,z),[0,0,0],.75,.9,'#e8313f',{n:14,top:'#4a1020'}):cyl(T(x+w,y+.4,z),[0,0,0],.95,.8,'#7c8794',{n:14,top:'#3b434d'})})}
function stage(t){const op=es(t,OP,OP+.7);
 poly([[-4.8,0,-9.3],[4.8,0,-9.3],[4.8,7.9,-9.3],[-4.8,7.9,-9.3]].map(P),'#2a1030');if(op>0)dishes(t);
 // Vorhang
 const n=9;[-1,1].forEach(sd=>{for(let i=0;i<n;i++){const w=4.9*(1-.86*op)/n,a=sd*(4.9-i*w),b=sd*(4.9-(i+1)*w),y0=.12*Math.sin(t*3+i);poly([[a,2+y0,-4.6],[b,2+y0,-4.6],[b,7.9,-4.6],[a,7.9,-4.6]].map(P),i&1?'#8b2fc9':'#6d1fa8')}});
 for(let i=0;i<10;i++)box(I(),[-4.5+i,7.75,-4.4],[1,.9,.2],i&1?'#ffd23f':'#ff7a3c');[-5.1,5.1].forEach(x=>{box(I(),[x,4,-4.5],[.45,8.4,.45],'#1fb5a8',{top:'#6ff0e0'});for(let i=0;i<9;i++)bulb(x,.6+i*.9,-4.2,i)});for(let i=0;i<11;i++)bulb(-5+i,8.35,-4.3,i);
 // Podest
 box(I(),[0,1.45,-3.3],[8.4,2.9,1.7],'#128a86',{top:'#4fe0d0'});for(let i=0;i<9;i++)bulb(-4+i,2.7,-2.42,i);
 // Buehne
 for(let i=-8;i<8;i++)poly([[i*.75,0,-2.45],[i*.75+.75,0,-2.45],[i*.75+.75,0,3],[i*.75,0,3]].map(P),i&1?'#d98d4a':'#c67a3a');box(I(),[0,-1.2,2.95],[12,2.4,.1],'#b3262f');for(let i=0;i<13;i++)bulb(-5.7+i*.95,-.35,3.05,i);
 for(let i=0;i<8;i++)poly([[-6+i*1.5,-.7,3.02],[-4.5+i*1.5,-.7,3.02],[-5.25+i*1.5,-1.6,3.02]].map(P),i&1?'#ffd23f':'#fff4e0')}
function crowd(t){if(cam.dist<14.5)return;const k=clamp((cam.dist-14.5)/3);for(let i=0;i<9;i++){const x=-4.4+i*1.1,j=(t>L3||(t>SH&&t<PK))?.35*Math.abs(Math.sin(t*7+i*1.3)):.08*Math.sin(t*4+i),y=-3.35-3*(1-k)+j,z=5+.6*(i&1);box(I(),[x,y,z],[1,1.6,.6],['#0b2433','#0e2c3d'][i&1]);box(I(),[x,y+1.2,z],[.72,.72,.65],['#123a4c','#164559'][i&1]);if(i%3==1)box(I(),[x+.1,y+1.68,z],[.8,.28,.75],'#1d5a70')}}
// Schaum: Haufen und Kopfbedeckung
function foam(it,t){const l=t-CR;if(l<0)return;const k=back(seg(l,0,.35));for(let i=0;i<30;i++){const a=rnd(i)*6.283,r=1.5*Math.sqrt(rnd(i+7)),s=(.35+.5*rnd(i+3))*k,x=-.2+Math.cos(a)*r,z=-.2+Math.sin(a)*r*.7,y=s*.4+(1.5-r)*.55*k+.03*Math.sin(t*4+i);it.box([x,y,z],[s,s,s],['#ffffff','#e2f6ff','#f6eaff'][i%3])}}
function foamOn(p){const m=chain(T(p.x,p.y,p.z),RY(p.yaw*D),RZ((p.roll||0)*D));[[0,2.62,0,.9,.35],[-.25,2.85,0,.5,.4],[.22,2.95,.05,.45,.42],[.02,3.18,0,.35,.35],[0,1.62,.42,.6,.32],[-.22,1.72,.4,.3,.3],[.22,1.72,.4,.3,.3],[.02,1.4,.44,.34,.3],[-.62,1.5,.1,.4,.35]].forEach(([x,y,z,w,h],i)=>box(m,[x,y,z],[w,h,w*.8],i&1?'#e2f6ff':'#fff'))}
function pro(t){const s={x:2.5,y:2.9,z:-3.2,yaw:-14,mood:'grin',ground:2.9};
 if(t>4&&t<5.3)s.arms=[-20,-150];if(t>SH&&t<PK)s.yaw=-14+22*Math.sin((t-SH)*5);if(t>8.3&&t<PK)s.mood='scared';
 if(t>PI_){const u=seg(t,PI_,PI_+.65);s.x=lerp(2.5,-1.1,u);s.z=lerp(-3.2,1.9,u);s.y=lerp(2.9,0,u)+4*1.5*u*(1-u);s.flip=u<1?-360*ease(u):0;s.ground=u>.5?0:undefined;s.yaw=lerp(-14,-38,u);if(u>=1)s.arms=[-20,t>13.6&&t<L1+.3?-95:-20]}
 if(t>L1+.15){s.mood='scared';s.arms=[-90,-90]}
 if(t>BI-.25)s.yaw=lerp(-38,90,es(t,BI-.25,BI));
 if(t>BI){const l=t-BI,a=seg(l,.1,.85),b=seg(l,.95,CR-BI);s.run=1.2;s.phase=t*24;s.arms=[-160+25*Math.sin(t*30),-160-25*Math.sin(t*30)];s.x=lerp(lerp(-1.1,3.2,a),1.1,b*b);s.z=lerp(1.9,b>0?.9:2.3,b>0?b:a);s.yaw=lerp(90,-90,es(l,.85,1.0));s.y=l<.14?1.2*Math.sin(Math.PI*l/.14):.12*Math.abs(Math.sin(t*24))}
 if(t>CR){const l=t-CR,u=seg(l,0,.45);s.run=0;s.x=lerp(1.1,.35,u);s.z=lerp(.9,1.9,u);s.y=4*1.0*u*(1-u);s.yaw=lerp(-90,-6,u);s.arms=[-25,-25];s.mood=l<.6?'x':'n';s.roll=l<.6?0:3*Math.sin(t*4)}
 if(t>L3)s.yaw=22;if(t>OP+.2){s.mood='scared';s.yaw=-8;s.x=lerp(.35,-1.6,es(t,OP-.4,OP+.1));s.arms=[-10,-10];s.roll=0}
 if(t>PL){s.mood='x';s.sq=1-.2*Math.exp(-(t-PL)*7)}
 return s}
function oma(t){const s={x:-2.3,y:2.9,z:-3.2,yaw:14,mood:'n',ground:2.9,arms:[0,-20]};
 if(t<2.75){s.y=-50;return s}
 if(t<ST_){const u=seg(t,2.75,ST_);s.x=lerp(-2.6,0,u);s.z=lerp(-3.2,0,u);s.y=lerp(2.9,CH,u)+4*1.9*u*(1-u);s.arms=[-150,-150];s.mood='grin';s.ground=undefined;s.yaw=5;return s}
 if(t<4.25){const u=seg(t,3.75,4.25);s.x=lerp(0,-2.3,u);s.z=lerp(0,-3.2,u);s.y=lerp(CH,2.9,u)+4*1.0*u*(1-u);s.mood='grin';s.ground=undefined;s.sq=t<ST_+.2?.8:1;return s}
 if(t>SH-.35&&t<PK){s.mood='grin';s.arms=[-90+50*Math.sin(t*13),-90-50*Math.sin(t*13)];s.caneA=60*Math.sin(t*13);s.yaw=14+10*Math.sin(t*6)}
 if(t>L1-.3&&t<L1+.6||t>L3-.3&&t<L3+.6)s.arms=[0,-150];if(t>BI&&t<CR){s.arms=[-140,-20];s.yaw=30}
 if(t>L3+2.3){s.mood='grin';if(t>OP-.2)s.arms=[-150+8*Math.sin(t*9),-20];s.y+=t>PL?.0:.0}
 return s}
function noob(t,c){const s={x:c.x,y:0,z:c.z,yaw:0,mood:'scared',ground:0};
 if(t<HIT){s.run=1.2;s.phase=t*24;s.arms=[-160+25*Math.sin(t*30),-160-25*Math.sin(t*30)];s.z=1;s.y=.1*Math.abs(Math.sin(t*24));s.x=0;s.yaw=10*Math.sin(t*12)}
 else if(t<ST_){s.run=1.1;s.phase=t*21;s.arms=[0,0]}
 else if(t<PI_){if(c.y<.05)return null;s.y=c.y-.62;s.ground=undefined;s.arms=[0,0];s.legs=[45*Math.sin(t*30),-45*Math.sin(t*30)]}
 else{if(t<L3)return null;const l=t-L3;s.z=lerp(0,1.4,es(l,.9,1.4));s.yaw=l<.95?1080*(1-(1-l/.95)**2):4;s.mood=l<1?'x':'grin';s.roll=(l<1?14:7)*Math.sin(t*7);s.spread=l<1?70:0;if(l>1.05){s.arms=[-155+15*Math.sin(t*12),-155-15*Math.sin(t*12)];s.y=.4*Math.abs(Math.sin(t*7));s.x=c.x-.4}if(t>OP+.2){s.mood='grin';s.arms=[-20,-20];s.y=0;s.roll=0;s.x=2.4}}
 return s}
const EP={title:'Omas Becherspiel',music:128,song:6,scenes:[{d:TE,mute:[OP-.1,PL+.35],
 sfx:[[0,'fall'],[HIT,'boom'],[HIT+.1,'boing'],[1.35,'pop'],[2.75,'jump'],[ST_,'boom'],[D1,'thud'],[D2,'thud'],[3.95,'pop'],...(()=>{let a=SH;return SW.map(s=>{const r=[a,s[3]?'jump':'whoosh'];a+=s[2]+.05;return r})})(),[PK,'hit'],[PK+.7,'tick'],[PK+1.4,'tick'],[PI_,'flip'],[PI_+.65,'thud'],[L1,'whoosh'],...[.15,.3,.45].map(a=>[L1+a,'klick']),[BI,'crack'],[BI+.05,'fall'],...[.3,.5,.7,.9,1.1,1.3].map(a=>[BI+a,'klick']),[CR,'splash'],[CR+.05,'boing'],[17.0,'pop'],[L3,'whoosh'],[L3+.1,'magic'],[OP,'whoosh'],[OP+.5,'crack'],[PL,'crack'],[PL+.02,'boing'],[QU,'win']],
 draw(t){cam.z=0;const c={x:0,y:1.75,z:0,dist:6.4,pitch:5,cy:1200},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
  mv({dist:10,y:1.95,cy:1190},es(t,.1,.75));mv({y:2.4,dist:19.8,pitch:13,cy:1150},es(t,2.85,3.6));mv({x:-1.9,y:2.0,z:1,dist:12.6,pitch:9},es(t,PI_+.1,PI_+.8));mv({x:.4,y:2.2,z:0,dist:17,pitch:12},es(t,BI,BI+.4));mv({x:.2,y:2.0,z:1,dist:12.4,pitch:9},es(t,CR-.1,CR+.4));mv({x:2.3,y:2.0,dist:12.8},es(t,L3-.4,L3+.1));mv({x:0,y:3.0,z:0,dist:19.8,pitch:8,cy:1180},es(t,L3+2.2,L3+2.9));
  setCam({...c,yaw:4*Math.sin(t*.6)*D*(t>SH&&t<PK?.4:1),pitch:c.pitch*D,shake:[HIT,ST_,D1,D2,BI,CR,PL].some(a=>t>a&&t<a+.22)?17:(t<HIT?5:0)});
  fair(t);stage(t);const it=new Items(),cs=cups(t),p=pro(t),o=oma(t),nc=cs[NOOBCUP],n=noob(t,nc);
  if(t>ST_-.5)it.char('pro',p,.3);if(o.y>-9)it.char('oma',o,t<4.25?3:.3);
  if(n)it.char('noob',n,t<PI_&&t>HIT?-.6:.3);
  cs.forEach((q,i)=>{if(q.y>20)return;const h=clamp(1-q.y/6,.2,1),sp=P([q.x,.02,q.z]);g.fillStyle=`rgba(40,8,10,${.4*h})`;g.beginPath();g.ellipse(sp[0],sp[1],cam.f/sp[2]*1.55*h,cam.f/sp[2]*.45*h,0,0,7);g.fill();it.add([q.x,1.2,q.z],()=>cup(chain(T(q.x,q.y,q.z),T(0,CH/2,0),RZ(q.r*D),T(0,-CH/2,0))),t<HIT?.5:.6)});
  // Gebiss
  if(t>L1){let m,op=Math.abs(Math.sin(t*17));if(t<BI-.35)m=chain(T(SX[0],.45*Math.abs(Math.sin(t*12)),.4),RY(30*D));else if(t<BI){const u=seg(t,BI-.35,BI);m=chain(T(lerp(SX[0],-1.95,u),lerp(.2,.75,u)+4*.8*u*(1-u),lerp(.4,1.9,u)),RY(80*D));op=1}
   else if(t<CR){const d=Math.sin(p.yaw*D);m=chain(T(p.x-d*.62,p.y+.62,p.z-Math.cos(p.yaw*D)*.5),RY((p.yaw)*D));op=.35+.3*op}
   else{const u=seg(t,CR,CR+.5);m=chain(T(lerp(1.7,.55,u),lerp(.7,.95,u)+4*2*u*(1-u),lerp(.9,.7,u)),RY((15+720*u)*D));}
   const q=ap(m,[0,0,0]);it.add([q[0],1.2,q[2]],()=>teeth(m,op),.7)}
  foam(it,t);if(t>CR+.1)it.add([p.x,1.2,p.z],()=>{foamOn({...p,y:p.y*1,x:p.x});},.45);
  if(t>OP+.3){it.box([p.x+.62,.62+p.y,p.z+.3],[.6,.35,.4],'#ffd23f',{top:'#3fae5a'},.7)}
  if(t>PL-.55){const u=seg(t,PL-.55,PL),y=lerp(9,3.1,u*u)-(t>PL?.12*Math.exp(-(t-PL)*7):0);it.add([p.x,1.2,p.z],()=>cyl(chain(T(p.x,y,p.z),RX(14*D),RZ(t>PL?6*D*Math.sin(t*9)*Math.exp(-(t-PL)*2):u*6)),[0,0,0],1.0,.14,'#cfeaff',{n:20,top:'#fff'}),1.2)}
  it.draw();crowd(t);
  puff([0,.3,1],t-HIT,['#fff','#ffd23f','#d98d4a'],34,5);puff([0,.3,.5],t-ST_,['#fff','#ffd23f'],26,5);puff([SX[0],.2,.5],t-D1,['#fff','#d98d4a'],16,4);puff([SX[2],.2,.5],t-D2,['#fff','#d98d4a'],16,4);puff([p.x,1,p.z],t-BI,['#ff7f9c','#fff'],14,3);puff([0,1.4,.6],t-CR,['#fff','#e2f6ff','#f6eaff','#bfe9ff'],90,8);puff([SX[2],1.4,.4],t-L3,['#ffd23f','#5dd6ff','#ff5fa8'],30,5);puff([p.x,3.1,p.z],t-PL,['#cfeaff','#fff'],16,3);
  if(t>CR)for(let i=0;i<16;i++){const u=((t-CR)*.22+rnd(i))%1,q=P([-2+4*rnd(i+4)+.3*Math.sin(t*2+i),u*7,.8]),k=cam.f/q[2]*(.08+.14*rnd(i+8));g.strokeStyle=`rgba(220,245,255,${.8*(1-u)})`;g.lineWidth=4;g.beginPath();g.arc(q[0],q[1],k,0,7);g.stroke()}
  if(t>L3+.1&&t<OP-.3)confetti(t-L3-.1);
  if(t<2.0){say('BEHALT NOOB',320,134,'#fff',{k:t<.12?1.06-.5*t:1,rot:-2});say('IM AUGE!',465,150,'#ffd23f',{k:back(seg(t,.1,.35)),rot:-2})}
  if(t>1.95&&t<2.0+1.3)bub('Wer hat das Licht\nausgemacht?',nc.x,2.95,t-2.0,{z:nc.z});
  const B=(s,q,a,z,o_)=>{if(q&&t>a&&t<z)bub(s,q.x,q.y+2.75,t-a,{z:q.z,...o_})};
  B('Viel zu leicht.',p,3.95,5.2);B('Schön aufpassen!',o,SH-.15,SH+1.5);
  if(t>PK&&t<PI_){say('WO IST NOOB?',330,136,'#ffd23f',{k:back(seg(t,PK,PK+.25)),rot:-2});countdown(3,seg(t,PK+.05,PI_-.02),520);SX.forEach((x,i)=>{const q=P([x,CH,1]);txt(''+(i+1),q[0],q[1]-52,130,'#fff',{k:back(seg(t,PK+.1*i,PK+.3+.1*i))})})}
  B('Ganz klar:\nBecher 1!',p,PI_+.65,L1);
  if(t>BI+.05&&t<CR-.05)bub('Mein Gebiss!',o.x,o.y+2.75,t-BI-.05,{z:o.z});
  B('Ist das Spülmittel?',{...p,y:p.y+.7},CR+.5,L3-.15);
  if(t>L3&&t<L3+2.5)say('ES WAR DIE 3!',330,136,'#ffd23f',{k:back(seg(t,L3,L3+.25)),rot:-2});
  B('Nochmal Karussell!',n,L3+1.15,L3+2.5);
  B('Der Verlierer\nspült ab!',o,L3+2.6,OP+.05);B('Ist noch von\nWeihnachten.',o,OP+.55,QU-.05);
  if(t>QU){say('Hattest du recht?',300,104,'#fff',{k:back(seg(t,QU,QU+.2))});say('Oder spülst du mit?',425,104,'#ffd23f',{k:back(seg(t,QU+.9,QU+1.15))})}
 }}],
 voice:[[.05,'erzaehler','Behalt Noob im Auge!'],[1.95,'noob','Wer hat das Licht ausgemacht?'],[4.0,'pro','Viel zu leicht.'],[SH-.1,'oma','Schön aufpassen!'],[PK+.05,'erzaehler','Wo ist Noob?'],[PI_+.6,'pro','Ganz klar, Becher eins!'],[BI+.1,'oma','Mein Gebiss!'],[CR+.55,'pro','Ist das Spülmittel?'],[L3+.02,'erzaehler','Es war die Drei!'],[L3+1.2,'noob','Nochmal Karussell!'],[L3+2.65,'oma','Der Verlierer spült ab!'],[OP+.6,'oma','Ist noch von Weihnachten.'],[QU+.05,'erzaehler','Hattest du recht, oder spülst du mit?']]};
