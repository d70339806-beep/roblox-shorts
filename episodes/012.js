// Folge 012: Der Wackelturm. Eine Regel (wer ihn umwirft, verliert), reihum Kloetze ziehen; am Ende startet ein Schmetterling, und Oma wollte nur Feuerholz
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const RE=1.4,TK=2.15,KI=6.05,SL=7.85,HB=8.75,OM=11.1,DR=11.42,Q=[13.35,13.8,14.25,14.7],LE=15.1,BF=16.1,LA=18.3,UP=20.0,CO=20.2,DU=20.95,FE=21.95,QU=23.6,TE=27.6;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>{const m=s.includes('\n')?500:480;while(y>0&&P([x,y,o.z||0])[1]<m)y-=.1;bubble(s,x,y,t,{r:124,...o})};
const SC=1.2,LV=9,BH=.8,BW=1.12,BL=3.36,FX_=4.1,FZ=-3.2;
const wob=(t,a,A,w=6,d=1.3)=>t<a?0:A*Math.exp(-(t-a)*d)*Math.cos((t-a)*w);
// ---- Turm: Biegung (Grad, + = nach rechts), Grundneigung
function bend(t){let b=0;
 if(t<RE)b=24+20*Math.sin(t*8.5-.6);else b+=wob(t,RE,44,6,.95)*(1-es(t,4.4,5.2));
 b+=wob(t,KI,-13,8,1.6);
 if(t>SL)b+=t<HB?56*Math.sin(es(t,SL,SL+.45)*Math.PI/2)+3*Math.sin(t*30):56*(1-es(t,HB,HB+.6))-(t>HB+.6?wob(t,HB+.6,0):0)+9*Math.sin((t-HB)*7)*Math.exp(-(t-HB)*1.1);
 b+=wob(t,DR,7,14,3);Q.forEach((q,i)=>b+=t>q?(i&1?-20:20)*Math.sin((t-q)*7)*Math.exp(-(t-q)*2):0);
 b+=es(t,LE,LE+.9)*(15+1.6*Math.sin(t*3)+.7*Math.sin(t*31));
 return b+(t>LA?4*Math.exp(-(t-LA)*2)*Math.sin((t-LA)*12):0)}
const lean=t=>es(t,LE,LE+.9)*(9+.8*Math.sin(t*3))+2.5*es(t,LA,LA+.2)+9*seg(t,UP,CO)**2;
const drop=t=>t<DR-.16?0:BH*(t<DR?seg(t,DR-.16,DR)**2:1);
function levelM(l,t){let m=chain(T(0,l?-drop(t):0,0));if(!l)return m;m=chain(m,T(lean(t)*.012,l==1?0:0,0),T(0,BH,0),RZ(-lean(t)*D));for(let i=1;i<l;i++)m=chain(m,T(0,BH,0),RZ(-bend(t)/7*D));return m}
const ctr=(l,j)=>l%2?[(j-1)*BW,BH/2,0]:[0,BH/2,(j-1)*BW],siz=l=>l%2?[BW*.97,BH*.96,BL]:[BL,BH*.96,BW*.97];
const WC=['#f6cf93','#eeb060','#ffe2ab'],TC=['#ff5a4d','#fff3dc','#1fa89b'];
const bcol=(l,j)=>WC[Math.floor(rnd(l*3+j+4)*3)];
function klotz(m,c,s,col,l){box(m,c,s,col,{top:shadeH(col)});const e=.16; // bemalte Enden
 const k=s[0]>s[2]?0:2;[-1,1].forEach(d=>{const cc=[...c],ss=[...s];cc[k]+=d*(s[k]/2-e/2+.012);ss[k]=e;ss[1]*=1.012;ss[2-k]*=1.012;box(m,cc,ss,TC[l%3])})}
const shadeH=h=>'#'+hex(h).map(v=>Math.min(255,Math.round(v+(255-v)*.3)).toString(16).padStart(2,'0')).join('');
// gezogene Kloetze: Zeitpunkt
const OUT={'2,2':RE,'4,2':KI,'0,0':OM,'0,1':OM,'0,2':OM,'2,0':Q[0],'4,0':Q[1],'1,2':Q[2],'1,0':Q[3]};
const camY=()=>cam.y+cam.dist*Math.sin(cam.pitch);
function tower(t){const o=[];for(let l=0;l<LV;l++){const m=levelM(l,t),y=ap(m,[0,.4,0])[1];o.push({l,m,d:Math.abs(y-camY())})}
 o.sort((a,b)=>b.d-a.d).forEach(({l,m})=>{const q=[];for(let j=0;j<3;j++){const f=OUT[l+','+j];if(f&&t>=f)continue;let c=ctr(l,j);
   if(l==2&&j==2){c=[c[0]+.75*(t/RE)+.28*Math.sin(t*8.5-.6)+.3,c[1],c[2]]}
   for(const [k,i,ax,sg] of[['2,0',0,0,1],['4,0',1,0,-1],['1,2',2,2,1],['1,0',3,2,1]])if(k==l+','+j&&t>Q[i]-.3){c=[...c];c[ax]+=sg*1.3*es(t,Q[i]-.3,Q[i])}
   q.push({c,j,d:depth(m,c)})}
  q.sort((a,b)=>b.d-a.d).forEach(({c,j})=>klotz(m,c,siz(l),bcol(l,j),l))})}
// ---- Einsturz: jeder Klotz fliegt auf seinen Platz im Haufen
const REST=[];for(let l=1;l<LV;l++)for(let j=0;j<3;j++)if(!OUT[l+','+j])REST.push([l,j]);
const PX=-.75,PILE=[];
[[-2.1,-.7],[-.7,-.9],[.8,-.6],[2.1,-.8],[-2.2,1.5],[-.75,1.7],[.8,1.5],[2.2,1.6]].forEach((p,i)=>PILE.push([p[0],.4,p[1],rnd(i+3)*50-25+90]));
[[-1.7,1.5,8],[.1,1.65,-14],[1.8,1.45,12],[-1.4,-.8,70],[.2,-.9,95],[1.7,-.8,110]].forEach(p=>PILE.push([p[0],1.2,p[1],p[2]]));
[[-.5,-1.1,20],[.9,-1,-35],[-2.6,-.9,-60],[.2,2.6,24]].forEach((p,i)=>PILE.push([p[0],i==3?.4:2,p[1],p[2]]));
function einsturz(it,t){REST.forEach(([l,j],i)=>{const a=CO+(LV-l)*.022,d=.42+.05*l,u=seg(t,a,a+d),m=levelM(l,Math.min(t,CO)),p0=ap(m,ctr(l,j)),q=PILE[i],e=[q[0]+PX,q[1],q[2]];
  const ro=(lean(CO)+bend(CO)/7*(l-1)),y0=l%2?90:0,k=(i%3?1:2)*180,bo=u>=1?.35*Math.abs(Math.sin((t-a-d)*13))*Math.exp(-(t-a-d)*7):0;
  const p=[lerp(p0[0]+(u>0?2.2*Math.sin(u*Math.PI):0),e[0],u),lerp(p0[1],e[1],u*u)+1.2*u*(1-u)+bo,lerp(p0[2],e[2],u)];
  const mm=chain(T(...p),RY(lerp(0,q[3]-y0,ease(u))*D),RZ(-lerp(ro,k,u)*D));
  it.add(p,()=>klotz(mm,[0,0,0],siz(l),bcol(l,j),l),u>.9?(q[1]-.4)*.5:l*.5)})}
// ---- Fliegende Kloetze
const flug=(t,a,d,A,B,h,sp)=>{const u=(t-a)/d;if(u<0||u>1)return null;return{p:[0,1,2].map(i=>lerp(A[i],B[i],u)+(i==1?4*h*u*(1-u):0)),r:sp*u}};
function fliegt(it,t){const put=(p,r,l,j,b=3,ry=0)=>it.add(p,()=>klotz(chain(T(...p),RY(ry*D),RZ(r*D)),[0,0,0],siz(l),bcol(l,j),l),b);
 // Noobs erster Klotz: hoch, auf den Kopf, dann daneben
 let f=flug(t,RE,.85,[2.6,2,1.1],[3.7,2.35,1.25],2.2,-360);if(f)put(f.p,f.r,2,2,4);
 else if(t>=RE+.85&&t<3.1)put([3.7+.03*Math.sin(t*30)*Math.exp(-(t-RE-.85)*3),2.35,1.25],3,2,2,4);
 else if(t>=3.1&&t<CO){const u=seg(t,3.1,3.45);put([lerp(3.7,5.0,u),lerp(2.35,.4,u*u),lerp(1.25,-.6,u)],lerp(3,-180,u),2,2,-1)}
 // Pros Klotz: rechts raus, einmal um die Welt, links wieder rein
 f=flug(t,KI,.5,[1,3.6,1.1],[16,4.4,.6],.4,-200);if(f)put(f.p,f.r,4,2,3);
 f=flug(t,SL-.42,.42,[-15,3.4,1.2],[-4.6,2.7,1.2],.3,-540);if(f)put(f.p,f.r,4,2,3);
 f=flug(t,SL,.6,[-4.6,2.7,1.2],[-6.4,.4,2.4],1.6,540);if(f)put(f.p,f.r,4,2,3);
 // Oma zieht die ganze unterste Lage und traegt sie weg
 if(t>=OM&&t<21.2){for(let j=0;j<3;j++){const u=back(seg(t,OM,OM+.28)),v=es(t,OM+.5,OM+.85),w=omaP(t),tr=[w.x,w.y+SC*3.02+.45+j*.8,w.z],gr=[lerp(0,3.9,u),.4,(j-1)*BW];
   if(t<12.95)put([0,1,2].map(i=>lerp(gr[i],tr[i],v)+(i==1?1.2*4*v*(1-v)*.4:0)),0,0,j,j*.6+(v>0?1:-.5),lerp(0,w.yaw*.3,v));else put([FX_+.9+j*.25,.4+(j==2?.8:0),FZ-1.2+(j==1?1.2:0)],0,0,j,-1,20*j)}}
 // schnelle Runde
 f=flug(t,Q[0],.7,[1.6,1.2,-1.1],[11,5,-1],2,-500);if(f)put(f.p,f.r,2,0,1);f=flug(t,Q[1],.7,[-1.6,2.8,-1.1],[-11,6,-1],2,500);if(f)put(f.p,f.r,4,0,1);
 f=flug(t,Q[2],.6,[1.1,.4,1.6],[7,6,9],1.5,-400);if(f)put(f.p,f.r,1,2,6);f=flug(t,Q[3],.6,[-1.1,.4,1.6],[-7,6,9],1.5,400);if(f)put(f.p,f.r,1,0,6)}
// ---- Figuren
const zap=t=>({arms:[-160+18*Math.sin(t*31),-160-18*Math.sin(t*31)],mood:'scared'});
const starr=t=>({mood:'scared',arms:[-60,-60],spread:30,x_:.02*Math.sin(t*50)});
function noobP(t){const b={x:3.6,y:0,z:1.5,yaw:-32,scale:SC,ground:0,mood:'grin',arms:[-8,-8]};
 if(t<RE){const p=Math.sin(t*8.5-.6);return{...b,x:3.6+.45*(t/RE)+.28*p,y:.55+.1*p,z:1.75,yaw:-40,flip:-30-10*p,arms:[-66,-66],legs:[-62,-48+16*Math.sin(t*26)],mood:'scared'}}
 if(t<RE+.4){const u=seg(t,RE,RE+.4);return{...b,...zap(t),x:lerp(3.9,3.7,u),y:.5+1.6*u*(1-u)*2-.5*u-.9*u*0,z:1.25,yaw:-20,flip:-40*(1-u)-0*u,legs:[-80,-80]}}
 if(t<3.1){const h=t>RE+.85,l=t-RE-.85;return{...b,x:3.7,y:-.82*SC*.9,z:1.25,yaw:-18,legs:[-88,-88],spread:h?0:30,mood:h?'x':'scared',arms:h?[-12,-12]:[-150,-150],sq:h&&l<.3?1-.25*Math.sin(l/.3*Math.PI):1}}
 if(t<3.4)return{...b,x:3.7,z:1.4,y:1.2*4*seg(t,3.1,3.4)*(1-seg(t,3.1,3.4))*.5};
 if(t<SL-.1)return{...b,x:3.6,y:.1*Math.abs(Math.sin(t*5)),yaw:-25,arms:t>4.4&&t<5.8?[-8,-8]:[-8,-8]};
 if(t<8.1)return{...b,x:3.6,...zap(t)};
 if(t<8.75){const u=seg(t,8.1,8.75);return{...b,x:lerp(3.6,-3.75,u),z:lerp(1.5,2.6,Math.sin(u*Math.PI/2)),yaw:-75,run:1,phase:t*20,mood:'scared'}}
 if(t<12.5){const u=t<9.5;return{...b,x:-3.75+(u?.1*Math.sin(t*20):0),z:2.6,yaw:28,...(u?{arms:[-95,-95],mood:'scared',yaw:60}:t>OM-.15?{mood:'scared',arms:[-120,-120],yaw:22}:{mood:'n'})}}
 if(t<13.05){const u=seg(t,12.5,13.05);return{...b,x:lerp(-3.75,3.6,u),z:2.6,yaw:75,run:1,phase:t*22}}
 if(t<LE){const a=pull(t,Q[0])+pull(t,Q[2]);return{...b,x:3.45+a*.5,z:t<13.9?.6:2,yaw:-48,arms:[-95,-95],flip:-24*a,mood:'grin'}}
 if(t<LA+.45)return{...b,x:3.7,...starr(t),yaw:-20};
 if(t<UP)return{...b,x:3.7,y:.35*Math.abs(Math.sin((t-LA)*8)),yaw:-12,arms:[-160+15*Math.sin(t*14),-160-15*Math.sin(t*14)]};
 if(t<DU)return{...b,x:3.7,...zap(t)};
 return{...b,x:PX+1.15,y:.12,z:.45,yaw:t<FE?8:18,ground:undefined,mood:t<23?'x':'n',arms:t<FE?[-60,-60]:[-150,-20],spread:12}}
const pull=(t,q)=>t>q-.3&&t<q+.28?(t<q?es(t,q-.3,q):1-es(t,q,q+.28)):0;
function proP(t){const b={x:-3.7,y:0,z:1.1,yaw:26,scale:SC,ground:0,mood:'grin',arms:[-8,-8]};
 if(t<RE+.6)return{...b,x:-3.9,mood:'scared',arms:[-120,-120]};
 if(t<4.35)return{...b,mood:t<TK?'scared':'grin',arms:t<TK?[-120,-120]:[-55,-55],spread:t<TK?0:-25};
 if(t<5.55)return{...b,arms:[-55,-90+14*Math.sin(t*12)],spread:-10};
 if(t<KI-.18){const u=seg(t,5.55,KI-.18);return{...b,x:lerp(-3.7,-5.3,Math.sin(u*Math.PI)),yaw:62,run:1,phase:t*22}}
 if(t<KI+.12){const u=seg(t,KI-.18,KI);return{...b,x:lerp(-3.7,-2.75,u),y:2.7*Math.sin(u*Math.PI/2),yaw:66,flip:-22*u,legs:[-88*u,25*u],arms:[30,-60]}}
 if(t<KI+.5){const u=seg(t,KI+.12,KI+.5);return{...b,x:lerp(-2.75,-3.6,u),y:2.7*(1-u*u),yaw:66-40*u,flip:-360*ease(u),legs:[-30,20],arms:[-120,-120]}}
 if(t<SL)return{...b,x:-3.6,yaw:20,arms:[-60,-60],spread:-28,sq:t<KI+.65?.86:1};
 if(t<SL+.3){const u=seg(t,SL,SL+.3);return{...b,x:lerp(-3.6,-2.55,u),y:.9*u,yaw:lerp(20,72,u),flip:22*u,mood:'x',arms:[-100,-100]}}
 if(t<9.5){const v=es(t,HB,HB+.6),p=ap(levelM(3,t),[-2.45,-1.95,1.1]);return{...b,x:p[0]-.25*v,y:Math.max(0,p[1]-.3)*(1-v),yaw:72,flip:lerp(20,-14,v),mood:t<8.2?'x':'scared',arms:[-98,-98],legs:v<.5?[20*Math.sin(t*25),-20*Math.sin(t*25)]:[-10,20]}}
 if(t<OM-.1)return{...b,x:-3.1,mood:'grin',yaw:30,arms:[-8,-110+30*Math.sin(t*10)]};
 if(t<12.9)return{...b,x:-3.2,mood:'scared',yaw:26,arms:t>11.7?[-70,-70]:[-150,-150],spread:t>11.7?35:0};
 if(t<LE){const a=pull(t,Q[1])+pull(t,Q[3]);return{...b,x:-3.3-a*.5,z:t<14.35?.6:2,yaw:48,arms:[-95,-95],flip:-24*a}}
 if(t<LA+.45)return{...b,x:-3.4,...starr(t),yaw:22};
 if(t<UP)return{...b,x:-3.4,mood:'grin',yaw:22,arms:[-150,-8],roll:3*Math.sin(t*6)};
 if(t<DU)return{...b,x:-3.4,...zap(t)};
 return{...b,x:PX-1.0,y:.75,z:.4,yaw:-15,flip:180,ground:undefined,legs:[22*Math.sin(t*9),-22*Math.sin(t*9)]}}
function omaP(t){const b={x:FX_+1.5,y:0,z:FZ+.3,yaw:-30,scale:SC,ground:0,mood:'n',arms:[-10,-15]};
 if(t<9.35)return b;
 if(t<10.1){const u=seg(t,9.35,10.1);return{...b,x:lerp(b.x,4.0,u),z:lerp(b.z,1.7,u),yaw:-20,run:.6,phase:t*13}}
 if(t<OM-.1)return{...b,x:4.0,z:1.7,yaw:-38,arms:[-10,-40]};
 if(t<OM+.5){const u=back(seg(t,OM-.02,OM+.2));return{...b,x:4+.3*u,z:1.7,yaw:-52,arms:[-20,-70+30*u],flip:-10*u,mood:'grin'}}
 if(t<12.1)return{...b,x:4.2,z:1.7,yaw:-15,arms:[-172,-172],noCane:true,mood:'grin'};
 if(t<12.95){const u=seg(t,12.1,12.95);return{...b,x:lerp(4.2,b.x+.6,u),z:lerp(1.7,b.z,u),yaw:60,run:.8,phase:t*15,arms:[-172,-172],noCane:true,mood:'grin'}}
 if(t<FE-.3)return{...b,arms:[-10,-15]};
 if(t<QU-.3){return{...b,x:4.6,z:-.5,yaw:-32,mood:'grin',y:.14*Math.abs(Math.sin(t*7)),arms:[-125+14*Math.sin(t*12),-125-14*Math.sin(t*12)],noCane:true,spread:22}}
 return{...b,x:5.0,z:-.6,yaw:-42,mood:'grin',arms:[-8,-62],noCane:true}}
// ---- Schmetterling
const topP=t=>ap(levelM(8,Math.min(t,CO)),[0,BH+.1,.2]);
function bfP(t){if(t<BF)return null;if(t<LA){const u=seg(t,BF,LA),e=topP(LA),x=lerp(7,e[0],ease(u)),r=(1-u);return[x+1.7*Math.sin(u*9)*r,lerp(8.3,e[1],u*u)+1.0*Math.sin(u*13)*r,lerp(3.4,e[2],u)]}
 if(t<UP)return topP(t);const e=topP(UP),nk=headN();if(t<22.8){const u=seg(t,UP,21.1);return[lerp(e[0],5,u),e[1]+2.6*u+.4*Math.sin(t*9),lerp(e[2],2,u)]}
 const u=es(t,22.8,24.2);return[lerp(4.6,nk[0],u)+.8*Math.sin(u*8)*(1-u),lerp(8.4,nk[1],u)+.5*Math.sin(u*11)*(1-u),lerp(2,nk[2],u)]}
const headN=()=>[PX+1.15,.12+SC*.9*2.98,.45];
function falter(t){const p=bfP(t);if(!p)return;const sit=t>LA&&t<UP||t>24.2,fl=sit?32+20*Math.sin(t*5):20+62*Math.sin(t*30),m=chain(T(...p),RY((sit?20:-25)*D),RX(35*D),S(1.15,1.15,1.15));
 [-1,1].forEach(s=>{const w=chain(m,RZ(s*fl*D));[[[0,0],[s*.75,-.62],[s*.95,-.2],[s*.5,.08]],[[0,0],[s*.55,.08],[s*.65,.5],[s*.2,.45]]].forEach((q,i)=>{const f=q.map(([x,z])=>P(ap(w,[x,.02,z])));poly(f,i?'#ff7ad1':'#ff3fb4');const c=P(ap(w,[s*(i?.42:.62),.04,i?.27:-.27])),k=cam.f/c[2]*.09;g.fillStyle='#fff';g.fillRect(c[0]-k,c[1]-k,2*k,2*k)})});
 box(m,[0,.04,0],[.12,.14,.85],'#3a1a4e');[-1,1].forEach(s=>limb(ap(m,[0,.08,-.4]),ap(m,[s*.2,.3,-.65]),.045,'#3a1a4e'))}
// ---- Kulisse: rote Schlucht am Morgen
function cactus(x,z,s,k){const c='#2f9e58',o={top:'#57c47b'};box(I(),[x,1.5*s,z],[.8*s,3*s,.8*s],c,o);box(I(),[x+k*.9*s,1.5*s,z],[1.1*s,.5*s,.55*s],c,o);box(I(),[x+k*1.3*s,2.15*s,z],[.55*s,1.6*s,.55*s],c,o);box(I(),[x-k*.75*s,1.0*s,z],[.8*s,.5*s,.5*s],c,o);box(I(),[x-k*1*s,1.5*s,z],[.5*s,1.2*s,.5*s],c,o);box(I(),[x,3.05*s,z],[.35*s,.25*s,.35*s],'#ff7ad1')}
function canyon(t){grad([[0,'#1f58e0'],[.3,'#5fa4ff'],[.52,'#d6efff'],[.62,'#fff3d6'],[1,'#e8804a']]);
 {const p=P([-13,19,-60]),r=cam.f/p[2]*3.4;g.fillStyle='rgba(255,244,190,.35)';g.beginPath();g.arc(p[0],p[1],r*1.6,0,7);g.fill();g.fillStyle='#fff6cf';g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()}
 clouds(5,250,760,12,.75);
 const far=['#e79a86','#dd8570'],near=['#c9502f','#b8432a'];
 for(let i=0;i<9;i++){const x=-44+i*11+rnd(i)*4,h=9+rnd(i+4)*11,w=8+rnd(i+8)*5;box(I(),[x,h/2-2,-58],[w,h+4,6],far[i%2],{top:'#f6c3a8'})}
 const G=[[-60,-.02,-60],[60,-.02,-60],[60,-.02,9],[-60,-.02,9]].map(P);poly(G,'#e8804a');
 for(let i=0;i<9;i++){const x=[-30,-22,-15.5,-9.5,9.5,15,21,28,36][i],h=10+rnd(i+14)*9,w=5+rnd(i+18)*3;for(let k=0;k<4;k++){const hh=h/4;box(I(),[x,hh*(k+.5),-28-rnd(i)*4],[w-k*.55,hh,5-k*.4],k%2?near[1]:near[0],{top:'#f0a070'});if(k<3)box(I(),[x,hh*(k+1)-.2,-28-rnd(i)*4],[w-k*.55+.1,.4,5.1-k*.4],'#ffb887')}}
 for(let i=0;i<26;i++){const x=-14+rnd(i+30)*28,z=-20+rnd(i+60)*25;if(Math.abs(x)<4.5&&z>-4)continue;const w=.5+rnd(i)*1.6;poly([[x-w,0,z],[x+w,0,z],[x+w*.7,0,z+.35],[x-w*.7,0,z+.35]].map(P),'#d66c38')}
 cactus(-6.8,-7,1.25,1);cactus(8.6,-11,1.5,-1);cactus(-3.6,-15,1.1,-1);
 poly(Array.from({length:28},(_,i)=>P([4.9*Math.cos(i/28*6.2832),0,3.6*Math.sin(i/28*6.2832)+.3])),'#f6a56b')}
function feuer(t){const big=1+.8*es(t,QU-.3,QU+.1);[[0,20],[60,-10],[120,8]].forEach(([a,r])=>box(chain(T(FX_,.22,FZ),RY(a*D),RZ(r*D)),[0,0,0],[1.6,.28,.32],'#8a4b28',{top:'#a9643a'}));
 for(let i=0;i<13;i++){const l=(t*(1.1+rnd(i)*.6)+rnd(i+5))%1,s=(.62-.5*l)*big,p=P([FX_+(rnd(i+9)-.5)*.8*(1-l)+.12*Math.sin(t*9+i),.35+l*2.0*big,FZ]),k=cam.f/p[2]*s*.5;g.fillStyle=['#ff4b1f','#ff9a1f','#ffe066'][Math.floor((1-l)*2.99)];g.fillRect(p[0]-k,p[1]-k,2*k,2*k)}}
function rolle(t){if(t<15.3||t>18.2)return;const x=lerp(-9,9,(t-15.3)/2.9),y=.7+.6*Math.abs(Math.sin(t*4.5)),p=P([x,y,-2.6]),k=cam.f/p[2]*.75;g.save();g.translate(p[0],p[1]);g.rotate(t*6);g.strokeStyle='#8a5a2c';g.lineWidth=k*.09;for(let i=0;i<9;i++){g.beginPath();g.ellipse(0,0,k,k*(.25+.7*rnd(i)),i*.7,0,7);g.stroke()}g.restore()}
function staub(t){const l=t-DU+.35;if(l<0||l>1.7)return;for(let i=0;i<150;i++){const a=rnd(i)*6.28,r=1.5+rnd(i+7)*5*Math.min(1,l*2.4),p=P([PX+1.2+Math.cos(a)*r,.3+rnd(i+3)*4.4*Math.min(1,l*2.6)+l*.6,1+Math.sin(a)*2.2]),k=cam.f/p[2]*(.4+rnd(i+12)*.75)*Math.min(1,l*5);g.fillStyle=`rgba(${i%2?'255,214,170':'240,176,124'},${.95*clamp((1.7-l)/1.0)})`;g.fillRect(p[0]-k,p[1]-k,2*k,2*k)}}
function draw12(t){
 const c={x:0,y:3.75,z:0,dist:18.8,yaw:-9+3*Math.sin(t*.6),pitch:7,cy:1190},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 mv({x:2.35,y:3.5,dist:11.8,yaw:-14+3*Math.sin(t*3),pitch:2,cy:1190},1-es(t,RE+.7,TK+.35));
 mv({x:-1.5,y:3.3,dist:14},es(t,4.35,4.8)*(1-es(t,KI-.1,KI+.35)));
 mv({x:-1.3,dist:15.6},es(t,6.5,7)*(1-es(t,SL,SL+.3)));
 mv({x:1.1,y:3.4,dist:15},es(t,9.4,10)*(1-es(t,OM+.3,OM+.7)));
 mv({x:.45,dist:20.5},es(t,OM+.3,OM+.7)*(1-es(t,12.7,13.2)));
 mv({x:1.4,y:5.6,dist:12.8,pitch:4},es(t,BF+.5,LA-.1)*(1-es(t,UP-.05,UP+.4)));
 mv({x:.95,y:3.1,dist:18,yaw:-5,pitch:9,cy:1230},es(t,UP+.3,DU+.2));
 const hit=[RE,RE+.85,KI,SL,DR,...Q].some(q=>t>q&&t<q+.2)||t>CO+.25&&t<CO+1;
 setCam({...c,yaw:c.yaw*D,pitch:c.pitch*D,shake:hit?15:0});
 canyon(t);feuer(t);rolle(t);const it=new Items(),n=noobP(t),p=proP(t),o=omaP(t);
 if(t<CO)it.add([0,1.2,0],()=>tower(t));else einsturz(it,t);fliegt(it,t);
 it.char('noob',n,t<DU?1:0);it.char('pro',p,t<DU?1:0);it.char('oma',o,o.z<0?-1:1);
 if(t>QU-.3)it.add([4.6,1.6,-1],()=>{const h=[4.55,1.75,.0],e=[FX_-.35,1.75,-2.3];limb(h,e,.1,'#8a5a33');box(chain(T(...e),RY(25*D)),[0,.02,0],[.95,.36,.36],'#d2452f',{top:'#f0745a'});for(let i=-1;i<2;i++)box(chain(T(...e),RY(25*D)),[i*.25,.2,.02],[.07,.05,.3],'#7a2413')},2);
 it.draw();staub(t);falter(t);
 const CC=['#ffd9ae','#e8a06a','#fff'];puff([2.4,2,1.2],t-RE,CC,24,5);puff([3.7,2.9,1.4],t-RE-.85,['#ffd23f','#fff'],14,4);puff([-1.6,3.6,1.2],t-KI,['#fff','#ffd23f'],26,5);puff([-4.3,2.7,1.3],t-SL,['#fff','#ffd23f','#19e3ff'],26,5);puff([0,.2,1.7],t-DR,CC,40,7);
 Q.forEach((q,i)=>puff([i&1?-1.8:1.8,i<2?2:.5,1.4],t-q,CC,18,5));
 // Texte
 if(t<1.95){const k=t<.12?1.12-t:1+.03*Math.sin(t*20);say('BLOSS NICHT',320,132,'#fff',{k,rot:-2});say('WACKELN!',470,160,'#ffd23f',{k,rot:2.2*Math.sin(t*14)})}
 if(t>TK&&t<4.45){say('WER IHN UMWIRFT,',320,104,'#fff',{k:back(seg(t,TK,TK+.25)),rot:-2});say('VERLIERT!',455,150,'#ff5a4d',{k:back(seg(t,TK+.75,TK+1)),rot:-2,stroke:'#2a0b14'})}
 const B=(s,q,a,e,dy=3.45)=>{if(t>a&&t<e)bub(s,q.x,q.y+dy,t-a,{z:q.z})};
 B('Reine Physik.',p,4.5,5.6);B('Zu einfach!',p,6.55,SL);B('Festhalten!',n,8.2,9.35);
 B('Die nehm ich mit!',o,9.75,OM-.02);B('Wie geht das?!',p,11.75,12.9);
 if(t>12.95&&t<14.7)say('SCHNELLER!',340,150,'#ffd23f',{k:back(seg(t,12.95,13.15))*(1+.05*Math.sin(t*24)),rot:-2});
 if(t>LE+.1&&t<16.7){const k=back(seg(t,LE+.1,LE+.35));say('KEINER',320,140,'#fff',{k,rot:-2});say('ATMET!',465,150,'#ffd23f',{k,rot:-2})}
 if(t>17.0&&t<LA+.1)bub('Bitte nicht!',-1.6,5.6,t-17.0,{z:1.1});
 if(t>LA+.45&&t<UP)bub('Er hält!',3.6,4.5,t-LA-.45,{z:1.5});
 B('So viel Feuerholz!',o,FE,QU-.1);
 if(t>QU){say('WER HAT VERLOREN?',310,104,'#fff',{k:back(seg(t,QU,QU+.25)),rot:-2});say('Noob, Pro oder der',435,82,'#ffd23f',{k:back(seg(t,QU+1.1,QU+1.35))});say('Schmetterling?',540,100,'#ff8fdc',{k:back(seg(t,QU+1.9,QU+2.15))})}}
const EP={title:'Der Wackelturm',music:128,song:7,scenes:[{d:TE,mute:[LE-.05,FE-.1],
 sfx:[[0,'crack'],[.05,'boing'],[.55,'crack'],[1.0,'crack'],[RE,'plopp'],[RE+.85,'tock'],[TK,'pop'],[TK+.75,'hit'],[3.35,'thud'],[5.55,'whoosh'],[KI,'hit'],[KI+.05,'whoosh'],[KI+.5,'thud'],[SL-.42,'whoosh'],[SL,'tock'],[SL+.2,'thud'],[SL+.45,'crack'],[HB+.3,'boing'],[OM-.02,'whoosh'],[DR,'boom'],[Q[0],'plopp'],[Q[1],'plopp'],[Q[2],'plopp'],[Q[3],'plopp'],[LE+.2,'crack'],[LE+.7,'crack'],[BF,'magic'],[17.9,'crack'],[LA,'tick'],[LA+.4,'pop'],[UP,'tick'],[CO,'crack'],[CO+.15,'fall'],[CO+.35,'boom'],[CO+.5,'thud'],[CO+.65,'thud'],[CO+.8,'boom'],[FE-.25,'pop'],[24.2,'tick'],[QU,'coin'],[QU+.02,'whoosh']],
 draw(t){draw12(t)}}],
 voice:[[.05,'erzaehler','Bloß nicht wackeln!'],[TK+.05,'erzaehler','Wer ihn umwirft, verliert!'],[4.55,'pro','Reine Physik.'],[6.6,'pro','Zu einfach!'],[8.25,'noob','Festhalten!'],[9.8,'oma','Die nehm ich mit!'],[11.8,'pro','Wie geht das?'],[12.98,'erzaehler','Schneller!'],[LE+.15,'erzaehler','Keiner atmet!'],[17.05,'pro','Bitte nicht!'],[LA+.5,'noob','Er hält!'],[FE+.05,'oma','So viel Feuerholz!'],[QU+.05,'erzaehler','Wer hat verloren? Noob, Pro oder der Schmetterling?']]};
