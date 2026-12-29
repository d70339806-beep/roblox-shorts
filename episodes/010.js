// Folge 010: Insel im Sommer. Wer hebt Omas Handtasche hoch? Noob flitscht uebers Meer, Pros Kran hebt sich selbst, die Palme wird zum Katapult; in der Tasche wohnt noch eine Oma
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const SL=1.45,WA=2.55,PR=3.85,LI=6.45,CR=8.75,PA=10.65,SN=13.4,TW=14.55,OM=14.75,UP=16.35,DN=17.75,UM=18.35,H1=19.65,B1=20.15,H2=20.1,B2=20.6,O2=21.0,ZU=22.85,QU=23.1,TE=25.6;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
const v3=(a,b,u)=>[0,1,2].map(i=>lerp(a[i],b[i],u)),arc=(a,b,h,u)=>{const p=v3(a,b,u);p[1]+=4*h*u*(1-u);return p};
// Weltposition einer Hand (gleiche Rechnung wie drawChar)
function hand(s,i){const k=(s.scale||1)*.9,sd=i?1:-1,la=(s.arms||[0,0])[i];
 const m=chain(T(s.x,s.y,s.z||0),RY((s.yaw??35)*D),T(0,1.25*k,0),RX((s.flip||0)*D),RZ((s.roll||0)*D),T(0,-1.25*k,0),S(k,k,k));
 return ap(chain(m,T(sd*.64,1.72,0),RZ(sd*(4+(s.spread||0))*D),RX(la*D)),[0,-.78,0])}
// ---- Insel
const sea=(x,z,t)=>-.35+.1*Math.sin(x*.8+t*2)+.1*Math.sin(z*.9-t*1.6);
function insel(t){
 grad([[0,'#1677d8'],[.3,'#45b4f2'],[.55,'#b9ecff'],[1,'#fff3cf']]);
 const hz=P([cam.x,0,-90])[1],sx=170,sy=hz-900+0*t;
 g.fillStyle='rgba(255,246,190,.35)';g.beginPath();g.arc(sx,sy,150+6*Math.sin(t*3),0,7);g.fill();g.fillStyle='#fff3a0';g.beginPath();g.arc(sx,sy,98,0,7);g.fill();
 g.save();g.translate(0,hz-1130);clouds(7,330,900,22,.95);g.restore();
 // ferne Inseln und Segelboot
 [[-20,9,3.2],[17,12,4.2],[30,7,2.4]].forEach(([x,w,h],i)=>{box(I(),[x,0,-62],[w,h,3],'#2f9e8f',{top:'#6fdc9a'});box(I(),[x+1,h*.7,-62],[w*.5,h,3],'#2a8f86',{top:'#6fdc9a'})});
 g.fillStyle='#0fa3c9';g.fillRect(0,hz-2,W,H-hz+2);
 for(let j=0;j<20;j++){const z0=-60+j*2.8,z1=z0+2.8;for(let i=-13;i<13;i++){const x=i*2.6+Math.round(cam.x/2.6)*2.6,w=.5+.5*Math.sin(i*1.9+j*2.7+t*1.8+Math.sin(j+t)),f=clamp(-z0/60);
  const q=[[x,z0],[x+2.6,z0],[x+2.6,z1],[x,z1]].map(([a,b])=>P([a,sea(a,b,t),b]));poly(q,`rgb(${lerp(10,95,w*.55+f*.35)|0},${lerp(165,225,w*.6+f*.3)|0},${lerp(200,240,w*.5+f*.4)|0})`)}}
 const bx=-9+t*.5,bz=-34,by=.15*Math.sin(t*2);box(I(),[bx,.3+by,bz],[4,1,1.6],'#ff5a4d',{top:'#fff'});box(I(),[bx,3+by,bz],[.18,5,.18],'#8a5a33');poly([[bx+.2,5.4+by,bz],[bx+2.6,1.1+by,bz],[bx+.2,1.1+by,bz]].map(P),'#fff');poly([[bx-.2,4.6+by,bz],[bx-1.8,1.1+by,bz],[bx-.2,1.1+by,bz]].map(P),'#ffd23f');
 // Schaumkante und Sand
 const E=x=>-4.3-.5*Math.sin(x*.5)-.35*Math.sin(x*1.3+1),strip=(o,c)=>{const a=[];for(let i=-16;i<=16;i++)a.push(P([i,.0,E(i)-o]));a.push(P([16,-.0,7]),P([-16,0,7]));poly(a,c)};
 strip(.75+.3*Math.sin(t*1.7),'rgba(255,255,255,.75)');strip(.18,'#d9b56a');strip(0,'#ffe09a');{const y=P([0,0,6.5])[1]-3;g.fillStyle='#ffe09a';g.fillRect(0,y,W,Math.max(0,H-y))}
 for(let i=0;i<46;i++){const x=-9+rnd(i)*18,z=-3.6+rnd(i+60)*9,p=P([x,.01,z]);if(p[2]<3)continue;const k=cam.f/p[2]*.09;g.fillStyle=i%6?'#f0c978':'#fff';g.fillRect(p[0]-k,p[1]-k*.35,2*k*(1+rnd(i+5)),k*.7)}
}
const shadow=(x,z,r,a=.28)=>{const p=P([x,.02,z]);g.fillStyle=`rgba(110,60,20,${a})`;g.beginPath();g.ellipse(p[0],p[1],cam.f/p[2]*r,cam.f/p[2]*r*.32,0,0,7);g.fill()};
function deko(it,t){
 // Sandburg, Seestern, Krabbe
 if(!(t>WA-.1&&t<3.95))it.add([-3.7,0,-2.4],()=>{const b=(x,y,z,w,h)=>box(I(),[-3.7+x,y,-2.4+z],[w,h,w],'#e8bd68',{top:'#ffe6a8'});b(0,.4,0,1.5,.8);b(0,1.1,0,.8,.7);[-.65,.65].forEach(x=>b(x,.75,.5,.45,1.5));box(I(),[-3.7,1.9,-2.4],[.06,1,.06],'#8a5a33');box(I(),[-3.42,2.22+.02*Math.sin(t*9),-2.4],[.55,.34,.05],'#ff4d9e')});
 const kx=2.7+1.1*Math.sin(t*1.1),kz=3.1;if(!(t>PR-.3&&t<CR+2))it.add([kx,0,kz],()=>{const b=(x,y,z,w,h,d,c)=>box(I(),[kx+x,y,kz+z],[w,h,d],c);[-1,1].forEach(s=>{for(let i=0;i<3;i++)b(s*.42,.1+.05*Math.abs(Math.sin(t*16+i*2)),-.15+i*.15,.3,.1,.08,'#d8442f');b(s*.52,.42+.08*Math.sin(t*8+s),.12,.24,.26,.2,'#ff6a4a')});b(0,.27,0,.66,.34,.46,'#ff5a3c');[-.14,.14].forEach(x=>{b(x,.56,.1,.12,.24,.1,'#fff');b(x,.6,.16,.06,.1,.04,'#2a1a2e')})})}
// ---- Palme: Punkte entlang des Stammes, ang = Neigung der Spitze (Grad, + = rechts)
const PB=[4.0,0,-1.6];
function palmPts(ang){const n=9,p=[[...PB,0]];for(let i=1;i<=n;i++){const a=ang*(i/n)**1.05,q=p[i-1];p.push([q[0]+.62*Math.sin(a*D),q[1]+.62*Math.cos(a*D),PB[2],a])}return p}
function palmA(t){const r=-14+2.5*Math.sin(t*1.7);if(t<PA)return r;if(t<SN)return lerp(-108,-122,seg(t,12.0,SN))+(t>12?1.8*Math.sin(t*46):1*Math.sin(t*20));
 const l=t-SN;return r+(-122+14)*Math.exp(-l*2.6)*Math.cos(l*15)}
function palm(t){const p=palmPts(palmA(t));for(let i=0;i<9;i++)limb(p[i],p[i+1],.5-.022*i,i&1?'#a8703c':'#8f5a2e');const q=p[9],a=q[3];
 const L_=[];for(let j=0;j<8;j++){const an=j/8*6.2832+.3,m=chain(T(q[0],q[1],q[2]),RZ(-a*D),RY(an));L_.push([ap(chain(view,m),[0,0,1.5])[2],m,j])}
 L_.sort((x,y)=>x[0]-y[0]).forEach(([,m,j])=>{let s=m;for(let k=0;k<4;k++){s=chain(s,RX((k?24:-16)*D+.04*Math.sin(t*5+j)));box(s,[0,0,.38],[.62-.1*k,.1,.8],j&1?'#2fbf62':'#22a552',{top:'#63e07f'});s=chain(s,T(0,0,.74))}});
 [[-.25,.25],[.28,.2],[0,-.3]].forEach(([x,z])=>box(chain(T(q[0],q[1],q[2]),RZ(-a*D)),[x,-.25,z],[.36,.36,.36],'#6b3b1e'))}
// ---- Handtasche. o: open 0..1, pull=[x,y,z] zieht den Henkel
function tasche(m,o={}){const c='#e02f73',w=1.9,h=1.3,d=.95;
 const A=[ap(m,[-.55,h,.1]),ap(m,[.55,h,.1])];
 if(o.pull){A.forEach((q,i)=>limb(q,o.pull[i],.11,'#ffb01f'));limb(o.pull[0],o.pull[1],.11,'#ffb01f')}else{const n=9;let pr=null;for(let i=0;i<=n;i++){const a=Math.PI*i/n,q=ap(m,[-.55*Math.cos(a),h-.02+(o.hh||.75)*Math.sin(a),o.open?.0:.1]);if(pr&&!o.open)limb(pr,q,.11,'#ffb01f');pr=q}}
 box(m,[0,h/2,0],[w,h,d],c,{top:o.open?'#3a0f2c':'#f0588f'});box(m,[0,.09,0],[w+.08,.18,d+.08],'#a81d55');
 [[-.62,.5],[.6,.42],[-.35,.86],[.36,.9]].forEach(([x,y],i)=>{const cc=i&1?'#fff':'#ffd23f';box(m,[x,y,d/2+.02],[.26,.09,.04],cc);box(m,[x,y,d/2+.02],[.09,.26,.04],cc)});
 if(o.open){const l=chain(m,T(0,h,-d/2),RX(-105*o.open*D));box(l,[0,.0,d/2],[w,.12,d],'#c42465',{top:'#c42465'});}
 else{box(m,[0,h-.2,d/2+.03],[w,.46,.08],'#c42465');box(m,[0,h-.42,d/2+.08],[.42,.3,.12],'#ffd23f')}}
// ---- Kran: Drehpunkt = vordere Raeder
const PV=[2.35,0,-.2];
const tilt=t=>t<LI?0:t<7.2?6*seg(t,LI,7.2)+1.3*Math.sin(t*42):t<8.2?lerp(6,42,es(t,7.2,8.2))+1.4*Math.sin(t*36):lerp(42,150,seg(t,8.2,CR)**1.7);
const kx=t=>7*(1-es(t,PR,PR+.75));
const kranM=t=>chain(T(PV[0]+kx(t),PV[1]+(t<LI?.03*Math.abs(Math.sin(t*30)):0),PV[2]),RZ(tilt(t)*D));
const KT=[-2.35,5.6,0];
function kran(t){const m=kranM(t),ps=[],b=(c,s,col,o={},bias=0)=>ps.push([depth(m,c)-bias,()=>box(m,c,s,col,o)]);
 b([1.55,.85,0],[3.7,.5,1.5],'#2b3350');b([2.6,1.45,0],[1.5,.8,1.45],'#ffb01f',{top:'#ffd366'},.1);b([.45,1.65,0],[1.2,1.25,1.4],'#ffb01f',{top:'#ffd366'},.1);b([.45,1.8,.71],[.8,.6,.06],'#bdf0ff',{},.4);b([2.6,1.35,.74],[1.2,.16,.05],'#1a0b33',{},.4);
 [0,1.4,2.7].forEach(x=>[-.7,.7].forEach(z=>ps.push([depth(m,[x,.4,z])-(z>0?.3:0),()=>{const w=chain(m,T(x,.42,z),RX(90*D));cyl(w,[0,0,0],.42,.3,'#20222e',{n:14,top:'#59617a'});cyl(w,[0,(z>0?1:-1)*.03,0],.2,.32,'#ffd366',{n:10})}])));
 ps.sort((x,y)=>y[0]-x[0]).forEach(q=>q[1]());
 const A=ap(m,[1.7,1.9,0]),B=ap(m,KT);limb(A,B,.36,'#ff7a1f');for(let i=1;i<6;i++){const q=v3(A,B,i/6);box(chain(T(...q),RZ(i)),[0,0,.2],[.3,.1,.05],'#fff')}
 return B}
const TEILE=[...Array(22)].map((_,i)=>({c:['#ffb01f','#2b3350','#ff7a1f','#20222e','#bdf0ff'][i%5],s:[.35+.7*rnd(i),.25+.45*rnd(i+9),.3+.4*rnd(i+4)],vx:(rnd(i+20)-.5)*9,vy:5+rnd(i+30)*7,vz:-1+rnd(i+40)*4.2}));
function teile(it,t){const l=t-CR;if(l<0||t>PA+.1)return;TEILE.forEach((q,i)=>{const e=(q.vy+Math.sqrt(q.vy**2+80))/20,u=Math.min(l,e),x=q.vx*u*.8,z=q.vz*u*.7-.2,y=Math.max(q.s[1]/2,1.6+q.vy*u-10*u*u),k=1-es(t,PA-.45,PA);if(k<.02)return;if(y>12)return;
 it.add([x,1,z],()=>box(chain(T(x,y*k,z),RY(i),RZ(l<e?u*(6+i%5):0)),[0,0,0],q.s.map(v=>v*k),q.c),l<e?.5:-.2)})}
// ---- Tasche und Schirm im Ablauf
const omaX=-1.25;
function omaS(t){const s={x:omaX,y:0,z:.5,yaw:22,mood:'grin',ground:0,arms:[-8,-18],noCane:t>UP-.15,scale:1.08};
 if(t<OM+.95){s.x=lerp(-6.5,omaX,seg(t,OM,OM+.95));s.run=.7;s.phase=t*11;s.arms=undefined;s.yaw=60;s.noCane=false;s.y=.06*Math.abs(Math.sin(t*11))}
 else if(t<UP-.15){s.yaw=lerp(60,40,es(t,15.7,16));s.arms=[-10,lerp(-18,-55,es(t,16,UP-.15))]}
 else if(t<DN){const u=back(seg(t,UP,UP+.4));s.yaw=20;s.arms=[-10,lerp(-55,-172,u)+4*Math.sin(t*8)*(t>UP+.4)]}
 else if(t<UM){s.arms=[lerp(-10,-8,1),lerp(-172,-50,es(t,DN,DN+.4))]}
 else{s.arms=[-172,lerp(-50,-12,es(t,UM,UM+.3))];s.yaw=14;s.mood=t<H1-.2?'n':'grin'}
 [H1,H2].forEach(h=>{const l=t-h;if(l>0&&l<.35)s.sq=1-.13*Math.exp(-l*10)});if(t>O2+.05){s.yaw=32}
 return s}
const BE=[1.15,0,.6];
function bagM(t){
 if(t<SL)return chain(T(0,0,0),RZ(-1.5*Math.sin(t*38)*D));
 if(t<UP)return chain(T(0,0,0),RZ((t>LI&&t<CR?1.2*Math.sin(t*44):t>SL&&t<SL+.5?7*Math.sin((t-SL)*30)*Math.exp(-(t-SL)*7):0)*D));
 const o=omaS(t),h=hand(o,1);if(t<UP+.0)return I();
 const hp=[h[0]+.12,h[1]+.12,h[2]];
 if(t<UP+.25){const p=v3([0,0,0],hp,es(t,UP,UP+.25));return chain(T(...p),RZ(12*Math.sin(t*20)*D))}
 if(t<DN)return chain(T(...hp),RZ(5*Math.sin(t*9)*D));
 if(t<DN+.4){return T(...arc([hp[0],hp[1],hp[2]],BE,.0,es(t,DN,DN+.4)))}
 let sq=1;[DN+.4,B1,B2,O2,ZU].forEach(h=>{const l=t-h;if(l>0&&l<.6)sq+=-.24*Math.exp(-l*8)*Math.cos(l*26)});if(t>B2+.1&&t<O2)sq+=.05*Math.sin(t*60);
 return chain(T(...BE),S(1/Math.sqrt(sq),sq,1/Math.sqrt(sq)))}
const bagOpen=t=>t<UM-.15?0:t<UM+.1?es(t,UM-.15,UM+.1):t<ZU-.12?1:1-seg(t,ZU-.12,ZU);
function schirm(t,o){const h=hand(o,0);let u=back(seg(t,UM+.3,UM+.6)),dip=0;[H1,H2].forEach(q=>{const l=t-q;if(l>0&&l<.5)dip-=.5*Math.exp(-l*9)*Math.cos(l*22)});
 const top=[h[0],h[1]+2.05+dip,h[2]];limb([h[0],h[1]-.35,h[2]],top,.11,'#8a5a33');u=lerp(.14,1,u);const n=10,R_=2.05*u,ry=top[1]-lerp(1.5,.72,u),pt=i=>[top[0]+R_*Math.cos(i/n*6.2832),ry,top[2]+R_*Math.sin(i/n*6.2832)];
 const f=[];for(let i=0;i<n;i++){const a=pt(i),b=pt(i+1);f.push([depth(I(),[(a[0]+b[0])/2,ry,(a[2]+b[2])/2]),i,a,b])}
 f.sort((a,b)=>b[0]-a[0]).forEach(([,i,a,b])=>{const mid=[top[0]*.45+(a[0]+b[0])*.275,(top[1]-ry)*.62+ry,top[2]*.45+(a[2]+b[2])*.275],an=(i+.5)/n*6.2832,c=shade(i&1?'#ffd23f':'#7a4be0',.88+.22*(Math.cos(an)*L[0]+Math.sin(an)*L[2]));
  const ma=[lerp(top[0],a[0],.6),lerp(top[1],a[1],.42),lerp(top[2],a[2],.6)],mb=[lerp(top[0],b[0],.6),lerp(top[1],b[1],.42),lerp(top[2],b[2],.6)];poly([top,ma,mb].map(P),c);poly([ma,a,b,mb].map(P),c)});
 box(I(),[top[0],top[1]+.12,top[2]],[.12,.35,.12],'#ffd23f');return top}
// ---- Figuren
function noob(t){const s={x:-2.35,y:0,z:.35,yaw:62,mood:'scared',ground:0};
 if(t<SL){const u=seg(t,0,SL);s.x=-1.75-.75*u-.08*Math.sin(t*30);s.flip=-40-6*u;s.arms=[-98,-98];s.spread=-8;s.legs=[-38+22*Math.sin(t*34),-38-22*Math.sin(t*34)];s.y=-.05;s.yaw=34;s.scale=1.1;return s}
 if(t<WA){const l=t-SL,ks=[[0,.42,[-2.5,.3,.35],[.8,-.3,-8],3.1],[.42,.72,[.8,-.3,-8],[1.7,-.3,-14],1.5],[.72,.94,[1.7,-.3,-14],[2.2,-.3,-19],.9],[.94,1.1,[2.2,-.3,-19],[2.5,-1.6,-22],.4]];
  const k=ks.find(q=>l<q[1])||ks[3],p=arc(k[2],k[3],k[4],seg(l,k[0],k[1]));s.x=p[0];s.y=p[1];s.z=p[2];s.flip=l*1150;s.arms=[-160,-160];s.spread=30;s.ground=undefined;return s}
 if(t<3.75){const l=t-WA;s.x=-1.9;s.z=-6;s.y=lerp(-3,-1.0,back(seg(l,.05,.35)))+.08*Math.sin(t*6);s.yaw=12;s.ground=undefined;s.arms=[-20,-20];s.mood=l<.9?'scared':'n';if(t>3.55)s.y-=3*seg(t,3.55,3.75);s.inSea=1;return s}
 if(t<PA){s.x=-2.9;s.z=.9;s.yaw=30;s.mood='n';if(t<PR+.4)s.x=lerp(-6,-2.9,seg(t,3.75,PR+.4)),s.run=1,s.phase=t*20,s.yaw=70;if(t>7.1)s.mood='scared';if(t>7.9&&t<CR+.4){s.x=lerp(-2.9,-3.5,es(t,7.9,8.3));s.arms=[-150,-150]}if(t>CR+.5){s.x=-3.2;s.mood='grin';s.arms=[-10,-10];s.y=.1*Math.abs(Math.sin(t*12))}return s}
 return flieger(t,9,.85,0)}
function flieger(t,i,z,w){const p=palmPts(palmA(t)),q=p[i];
 const o={mood:t>12.6?'scared':'grin',yaw:w?-10:10,scale:1};
 if(t<SN){return{...o,x:q[0],y:q[1]-.55,z:PB[2]+z-.3,roll:0,arms:[-60,-60],legs:[-80,-80],yaw:w?-8:12,sit:1}}
 const l=t-SN;if(l<1.25){const v=w?[-1.0,17,-13]:[-3.2,19,-15],s0=palmPts(-122)[i];return{...o,mood:'scared',x:s0[0]+v[0]*l,y:s0[1]+.1+v[1]*l-3.2*l*l,z:PB[2]+z+v[2]*l,flip:l*620,roll:l*200,arms:[-160+20*Math.sin(t*30),-160-20*Math.sin(t*30)],spread:25}}
 return null}
function fall(t,h,b,k){ // Sturz auf den Schirm, dann in die Tasche
 const a=h-.75;if(t<a||t>b)return null;const top=[omaX-.45,4.35,.4];
 if(t<h){const u=seg(t,a,h);return{x:top[0],y:lerp(17,top[1],u**1.4),z:top[2],yaw:20,roll:180+18*Math.sin(t*20),mood:'scared',arms:[-160+25*Math.sin(t*34),-160-25*Math.sin(t*34)],spread:20}}
 const u=seg(t,h,b),p=arc(top,[BE[0],1.0,BE[2]],1.9,u);return{x:p[0],y:p[1],z:p[2],yaw:20,flip:360*u,mood:'x',arms:[-150,-150],scale:lerp(1,.4,u*u)}}
function pro(t){
 if(t<PR||t>PA)return t>PA?flieger(t,6,.95,1):null;
 const m=kranM(t),seat=[2.6,1.85,.25];
 if(t<8.3){const p=ap(m,seat),s={x:p[0],y:p[1],z:p[2],yaw:-22,roll:tilt(t),mood:'grin',arms:[-20,-70]};if(t>6.6)s.arms=[-20,-150];if(t>7.15){s.mood='scared';s.arms=[-150+20*Math.sin(t*30),-150-20*Math.sin(t*30)]}return s}
 const p0=ap(kranM(8.3),seat),e=[-1.7,-.62,1.9],u=seg(t,8.3,9.3),p=arc(p0,e,2.4,u);
 return{x:p[0],y:p[1],z:p[2],yaw:lerp(-22,18,u),roll:u<1?tilt(8.3)+(360-tilt(8.3))*u:0,mood:t<9.55?'x':'n',arms:u<1?[-160,-160]:[-62,-62],legs:u<1?[20,-20]:[-86,-86],ground:u>.6?-.0:undefined,sq:t>9.3&&t<9.8?1-.2*Math.exp(-(t-9.3)*8):1,wheel:u>=1}}
// ---- Szene
function draw10(t){
 const c={x:0,y:1.75,z:0,dist:15.5,yaw:3*Math.sin(t*.7),pitch:9,cy:1160},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 mv({x:-1.25,y:1.45,dist:8.6,yaw:-8,pitch:5,cy:1210},1-es(t,SL,SL+.35));
 mv({x:.3,y:2.2,dist:15,pitch:12},es(t,SL,SL+.35)*(1-es(t,WA-.1,WA+.2)));
 mv({x:-1.9,y:.9,z:-6,dist:10,pitch:9,cy:1230},es(t,WA-.1,WA+.2)*(1-es(t,3.6,PR+.1)));
 mv({x:1.1,y:2.7,dist:21,pitch:7,cy:1190},es(t,3.6,PR+.1)*(1-es(t,CR+.1,CR+.6)));
 mv({x:.3,y:3.2,dist:20,pitch:6},es(t,7.1,7.9)*(1-es(t,CR+.1,CR+.6)));
 mv({x:-1.6,y:1.4,z:.8,dist:11.5,pitch:8,cy:1180},es(t,CR+.35,CR+.85)*(1-es(t,PA-.25,PA+.15)));
 mv({x:1.55,y:2.2,dist:15.2,pitch:6,cy:1190},es(t,PA-.25,PA+.15)*(1-es(t,OM-.1,OM+.4)));
 mv({x:1.2,y:9.5,dist:20,pitch:-6,cy:1000},es(t,SN+.02,SN+.55)*(1-es(t,TW+.05,OM+.35)));
 mv({x:-.4,y:2.2,dist:14.6,pitch:7,cy:1210},es(t,OM,OM+.4));
 mv({x:.0,y:2.75,dist:16.5,pitch:5,cy:1210},es(t,UM,UM+.5)*(1-es(t,O2-.2,O2+.12)));
 mv({x:.45,y:1.95,z:.5,dist:11.3,pitch:9,cy:1230},es(t,O2-.2,O2+.12)*(1-es(t,ZU-.1,ZU+.35)));
 mv({x:.0,y:2.4,dist:14.6,pitch:7,cy:1240},es(t,ZU-.1,ZU+.35));
 const hit=[SL,CR,SN,DN+.4,ZU].some(q=>t>q&&t<q+.22);
 setCam({...c,yaw:c.yaw*D,pitch:c.pitch*D,shake:hit?16:t<SL?5:t>LI&&t<8.2?4:t>12&&t<SN?5:0});
 insel(t);const it=new Items();deko(it,t);
 const n=noob(t),p=pro(t),o=t>OM?omaS(t):null,bm=bagM(t),bp=ap(bm,[0,0,0]),op=bagOpen(t);
 if(bp[1]<6)shadow(bp[0],bp[2],1.15*(1-bp[1]*.08),.3);
 if(t<SN+1.3||t>OM-.2)it.add([PB[0],1.2,PB[2]],()=>palm(t),t>PA&&t<SN?-.3:0);
 // Tasche
 let pull=null;if(t<SL){const a=hand(n,0),b=hand(n,1);pull=[a,b]}
 it.add([bp[0],1.2,bp[2]],()=>{tasche(bm,{open:op,pull});
  if(t>O2&&t<ZU+.02){const l=t-O2,u=back(seg(l,0,.25))*(1-seg(t,ZU-.3,ZU-.08)),y=P([BE[0],1.3,BE[2]+.1])[1];g.save();g.beginPath();g.rect(0,0,W,y);g.clip();
   if(l>.45){const w=back(seg(l,.45,.7))*(1-seg(t,ZU-.3,ZU-.1));drawChar('noob',{x:BE[0]+.62,y:lerp(-1.3,.22,w),z:BE[2]-.15,yaw:-8,scale:.68,mood:'scared'})}
   drawChar('oma',{x:BE[0]-.18,y:lerp(-1.6,.32,u),z:BE[2],yaw:6+4*Math.sin(t*5),scale:.86,mood:'n',arms:[-10,l>.2?-120+25*Math.sin(t*15):-10],noCane:true});g.restore()}},t<SL?-.2:.1);
 let tip=null;
 if(t>PR-.05&&t<CR){it.add([PV[0]+kx(t),1.2,PV[2]],()=>{tip=kran(t);if(p&&t<8.3)drawChar('pro',p);
   if(t>PR+.6){const u=es(t,PR+.65,PR+1.15),hk=v3([tip[0],tip[1]-1,tip[2]],[0,2.0,.1],u);limb(tip,hk,.09,'#1a0b33');box(I(),hk,[.4,.4,.3],'#9aa3b8')}},t>8.2?1:-.1)}
 teile(it,t);
 if(n)it.add([n.x,1.2,n.z],()=>{if(n.inSea){const y=P([n.x,-.25,n.z])[1];g.save();g.beginPath();g.rect(0,0,W,y);g.clip();drawChar('noob',n);g.restore();g.fillStyle='rgba(255,255,255,.8)';const q=P([n.x,-.25,n.z]),k=cam.f/q[2];g.beginPath();g.ellipse(q[0],q[1],k*(.75+.06*Math.sin(t*9)),k*.13,0,0,7);g.fill();
   const h=P([n.x,n.y+2.55,n.z]);if(t<3.5)for(let i=0;i<5;i++){const a=i/5*6.28-1.57;poly([[h[0]+Math.cos(a)*k*.4,h[1]+Math.sin(a)*k*.4],[h[0]+Math.cos(a+.63)*k*.17,h[1]+Math.sin(a+.63)*k*.17],[h[0],h[1]],[h[0]+Math.cos(a-.63)*k*.17,h[1]+Math.sin(a-.63)*k*.17]],i&1?'#ff8a3c':'#ff7a2a')}}else drawChar('noob',n)},t<SL?.6:0);
 if(p&&(t>=8.3))it.add([p.x,1.2,p.z],()=>{drawChar('pro',p);if(p.wheel){const h=v3(hand(p,0),hand(p,1),.5);const m=chain(T(h[0],h[1]+.1,h[2]+.15),RX(60*D));cyl(m,[0,0,0],.48,.12,'#20222e',{n:16,top:'#4a5068'})}},t<9.3?2:.3);
 if(t>PA-.1&&t<SN)it.add([1.5,1.2,PB[2]+.5],()=>{const q=palmPts(palmA(t))[9];limb([q[0],q[1],q[2]+.2],[0,2.0,.1],.12,'#fff4d9')},.2);
 if(t>=SN&&t<SN+.7){const l=t-SN;it.add([0,1.2,1],()=>{limb([0,2,.1],[-.5-l*2,2.6-3*l,.2],.12,'#fff4d9')},1)}
 if(o)it.char('oma',o,t<DN?-.1:.1);
 if(t>UM)it.add([omaX,1.2,.5],()=>schirm(t,o),.6);
 const f1=fall(t,H1,B1),f2=fall(t,H2,B2);if(f1)it.add([f1.x,1.2,f1.z],()=>drawChar('noob',f1),1.2);if(f2)it.add([f2.x,1.2,f2.z],()=>drawChar('pro',f2),1.4);
 it.draw();
 // Partikel
 if(t<SL){for(let i=0;i<14;i++){const u=(t*2.2+rnd(i))%1,q=P([-1.5-u*1.6*rnd(i+3),.1+u*(1-u)*2.4*rnd(i+8),.9+rnd(i+5)*.6]),k=cam.f/q[2]*.07*(1-u);g.fillStyle='#f0c978';g.fillRect(q[0]-k,q[1]-k,2*k,2*k)}}
 const WS=['#fff','#bdf4ff','#5fdcf5'];puff([-2.4,.6,.4],t-SL,['#fff','#ffb01f','#ffe09a'],26,5);puff([.8,-.2,-8],t-SL-.42,WS,30,5);puff([1.7,-.2,-14],t-SL-.72,WS,30,6);puff([2.2,-.2,-19],t-SL-.94,WS,40,8);puff([-1.9,-.2,-5.8],t-WA-.08,WS,34,4);
 puff([0,1.3,.4],t-CR,['#ffb01f','#fff','#ff7a1f','#ffe09a'],70,8);puff([-1.7,.2,2],t-9.3,['#ffe09a','#f0c978'],24,4);puff([.6,2.4,0],t-SN,['#fff','#63e07f','#ffd23f'],50,7);puff([-.3,.3,.5],t-UP,['#ffe09a','#fff'],26,4);puff([BE[0],.2,1],t-DN-.4,['#ffe09a','#f0c978'],24,5);
 puff([omaX-.4,4.3,.5],t-H1,['#fff','#ffd23f'],16,4);puff([omaX-.4,4.3,.5],t-H2,['#fff','#ffd23f'],16,4);[B1,B2].forEach(q=>puff([BE[0],1.5,.7],t-q,['#ff8fc0','#fff','#ffd23f'],24,4));
 // Kraftlinien an der Tasche beim Kran, Funkeln am Himmel
 if(t>LI&&t<8.2)for(let i=0;i<6;i++){const a=-2.6+i*.42,q=P([0,1.2,.5]),r=170+25*Math.sin(t*20+i);g.strokeStyle='#fff';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r);g.lineTo(q[0]+Math.cos(a)*(r+45),q[1]+Math.sin(a)*(r+45));g.stroke();g.lineCap='butt'}
 [[SN+1.2,430,620],[SN+1.3,640,560]].forEach(([a,x,y],j)=>{const l=t-a;if(l>0&&l<.45){const r=150*Math.sin(Math.PI*l/.45);g.fillStyle=j?'#fff':'#ffd23f';g.beginPath();for(let i=0;i<8;i++){const q=i&1?r*.16:r,an=i/8*6.2832+l*2;g.lineTo(x+Math.cos(an)*q,y+Math.sin(an)*q)}g.fill()}});
 // Texte
 const B=(s,q,a,e,o_={})=>{if(q&&t>a&&t<e)bub(s,q.x+(o_.dx||0),q.y+(o_.dy||2.75),t-a,{z:q.z,...o_})};
 if(t<2.2){say('WER HEBT',330,136,'#fff',{k:t<.12?1.12-t:1,rot:-2});say('OMAS TASCHE?',480,136,'#ffd23f',{k:t<.12?1.12-t:1,rot:-2})}
 B('Die klebt fest!',n,2.72,3.6,{dy:3.0});
 B('Platz da. Ich\nhabe einen Kran!',p,4.0,6.5);B('Warum\nfliege ich?',p,7.15,8.4,{dy:3.0});B('Das war der Wind.',p,9.55,PA-.1,{dy:3.0});
 if(t>10.85&&t<11.85)B('Zusammen!',n,10.85,11.85,{dy:2.9});
 [[12.0,'EINS!','#fff'],[12.75,'ZWEI!','#ffd23f']].forEach(([a,s,c_],i)=>{if(t>a&&t<(i?SN+.15:12.72))say(s,420,190,c_,{k:1+.5*Math.exp(-(t-a)*9),rot:i?3:-3})});
 B('Ach, da ist ja\nmein Täschchen!',o,15.15,17.45,{dy:lerp(3.0,5.15,es(t,UP,UP+.25))});
 if(t>17.6&&t<19.5)bub('Oh, gleich\nregnet es.',omaX-.3,5.2,t-17.6,{z:.5});
 if(t>O2+.1&&t<ZU-.08)bub('Tür zu,\nes zieht!',BE[0]-.1,3.0,t-O2-.1,{z:BE[2]});
 if(t>QU){say('WAS HAT DEINE OMA',330,96,'#fff',{k:back(seg(t,QU,QU+.25)),rot:-2});say('IN DER TASCHE?',465,122,'#ffd23f',{k:back(seg(t,QU+.2,QU+.45)),rot:-2})}}
const EP={title:'Wer hebt Omas Tasche?',music:126,song:4,scenes:[{d:TE,mute:[SN+.45,OM+.1],
 sfx:[[0,'crack'],[.5,'crack'],[1.0,'crack'],[SL,'boing'],[SL+.05,'whoosh'],[SL+.42,'splash'],[SL+.72,'splash'],[SL+.94,'splash'],[WA+.1,'plopp'],[PR,'roll'],[PR+.75,'thud'],[PR+1.15,'klick'],[LI,'kurbel'],[LI+.75,'kurbel'],[7.2,'crack'],[8.2,'fall'],[CR,'boom'],[CR+.05,'crack'],[CR+.3,'klick'],[CR+.5,'klick'],[9.3,'boing'],[PA,'whoosh'],[11.9,'crack'],[12.4,'crack'],[12.9,'crack'],[SN,'hit'],[SN+.02,'boing'],[SN+.05,'rocket'],[SN+1.2,'coin'],[SN+1.3,'coin'],[UP,'pop'],[UP+.05,'magic'],[DN+.4,'boom'],[UM,'whoosh'],[UM+.35,'plopp'],[H1-.7,'fall'],[H1,'boing'],[B1,'plopp'],[H2,'boing'],[B2,'plopp'],[O2,'magic'],[O2+.45,'pop'],[ZU,'thud'],[QU,'win']],
 draw(t){draw10(t)}}],
 voice:[[.05,'erzaehler','Wer hebt Omas Handtasche hoch?'],[2.75,'noob','Die klebt fest!'],[4.05,'pro','Platz da. Ich habe einen Kran.'],[7.2,'pro','Warum fliege ich?'],[9.6,'pro','Das war der Wind.'],[10.95,'noob','Zusammen!'],[12.0,'noob','Eins!'],[12.75,'noob','Zwei!'],[15.2,'oma','Ach, da ist ja mein Täschchen!'],[17.65,'oma','Oh, gleich regnet es.'],[O2+.15,'oma','Tür zu, es zieht!'],[QU+.05,'erzaehler','Was hat deine Oma in der Tasche?']]};
