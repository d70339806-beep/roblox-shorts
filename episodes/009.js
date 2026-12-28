// Folge 009: Silvester an der Riesen-Kuckucksuhr. Noob haengt am Sekundenzeiger, Pro sitzt auf dem Stundenzeiger, Oma ist der Kuckuck: die Uhr geht noch nach Sommerzeit
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const ST0=1.15,GO=2.45,K1=7.65,K2=8.6,K3=9.55,C3=10.35,MN=12.6,PL=13.5,DO=15.45,FA=16.1,RW=20.05,RE=22.1,CL9=23.75,QU=23.95,TE=26.9;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
const SC=1.25,K=SC*.9,CO=1.25*K,LH=1.3,HL=2.15,ML=4.15,DR=4.45; // Figurengroesse, Zeigerlaengen, Zifferblatt
// ---- Zeiger (Grad im Uhrzeigersinn ab 12)
const tk=(t,n)=>{const f=t*n;return (Math.floor(f)+back(clamp((f%1)*2.4)))/n}; // Ticken mit Ruck
function secA(t){
 if(t<ST0)return lerp(70,540,1-(1-t/ST0)**1.5);
 if(t<GO)return 540+7*Math.sin((t-ST0)*17)*Math.exp(-(t-ST0)*3);
 if(t<7.1)return lerp(540,672,seg(tk(t-GO,3),0,7.1-GO));
 if(t<K1)return lerp(672,720,seg(t,7.1,K1)**2);
 if(t<K2)return lerp(720,1080,seg(t,K1,K2));if(t<K3)return lerp(1080,1440,seg(t,K2,K3));
 if(t<C3)return lerp(1440,1575,1-(1-seg(t,K3,C3))**2);
 if(t<MN)return lerp(1575,1800,seg(tk(t-C3,8/3),0,MN-C3));
 return t<RW?1800:1800-1440*es(t,RW,RE)}
const minA=t=>t<GO?-30:t<MN?lerp(-30,0,seg(tk(t-GO,2),0,MN-GO)):-360*es(t,RW,RE);
const hourA=t=>t<MN?0:-30*es(t,RW,RE);
const pol=(r,a)=>[r*Math.sin(a*D),r*Math.cos(a*D)];
// Figur haengt mit den Haenden an Punkt p, Koerper zeigt in Richtung a
const hang=(p,a,z,o)=>({x:p[0]+LH*Math.sin(a*D),y:p[1]+LH*Math.cos(a*D)-CO,z,yaw:0,roll:180-a,scale:SC,arms:[-174,-174],spread:-6,mood:'scared',...o});
const T9=t=>t<RW?t-MN:t>RE-.12?-1:7.4*(1-es(t,RW,RE-.1)); // Feuerwerkszeit, laeuft beim Zurueckdrehen rueckwaerts
// ---- Kulisse
const quad=(q,c)=>{const p=q.map(P);if(p.every(a=>a[2]>1))poly(p,c)};
const disc=(x,y,z,r,c,n=40)=>{const q=[];for(let i=0;i<n;i++)q.push(P([x+r*Math.cos(i/n*6.2832),y+r*Math.sin(i/n*6.2832),z]));poly(q,c)};
function burst(T,i,x,y,z,col,s=1){const a=T-i;if(a<0||a>1.7)return;const e=1-(1-Math.min(1,a/1.1))**2.4,c=P([x,y,z]),k=cam.f/c[2];
 if(a<.25){const G=g.createRadialGradient(c[0],c[1],0,c[0],c[1],k*5*s);G.addColorStop(0,`rgba(255,255,255,${.7*(1-a*4)})`);G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.fillRect(c[0]-k*5*s,c[1]-k*5*s,k*10*s,k*10*s)}
 g.globalAlpha=clamp((1.7-a)/.7);for(let r=0;r<2;r++)for(let j=0;j<18;j++){const an=j/18*6.2832+r*.17+i,R=(r?2:3.6)*s*e*k,q=k*s*(.2-.07*r);for(let h=0;h<3;h++){const f=1-h*.13*Math.min(1,a*3);g.fillStyle=h?col:'#fff';const w=q*(1-h*.22);g.fillRect(c[0]+Math.cos(an)*R*f-w/2,c[1]-Math.sin(an)*R*f+a*a*k*.7*s-w/2,w,w)}}g.globalAlpha=1}
const FC=['#ffd23f','#ff5fa8','#4de3ff','#7dff9a','#ff8a3c','#c08bff'];
function fireworks(T){if(T<0)return;for(let i=0;i<17;i++){const s=i&1?1:-1;burst(T,i*.42,s*(4.6+rnd(i+2)*5),9.5+rnd(i+5)*8-(i%3==2?9:0),-7,FC[i%6],1.25)}}
function front9(T){if(T<0)return;[[0,-3.6,9.6],[.3,3.7,11.2],[.75,0,13],[1.3,-4,12.2],[1.7,4,8.6]].forEach(([a,x,y],i)=>burst(T,a,x,y,2,FC[(i+1)%6],1))}
function back9(t){grad([[0,'#0a0a2e'],[.35,'#2a1c66'],[.68,'#7b3a93'],[1,'#ff9a6b']]);
 for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${.25+.6*Math.abs(Math.sin(time*1.2+i))})`;const s=3+rnd(i)*5;g.fillRect(rnd(i+9)*W,rnd(i+50)*1100,s,s)}
 for(let r=0;r<2;r++)for(let i=0;i<13;i++){const x=-30+i*5+rnd(i+r*20)*2,z=r?-26:-38,h=8+rnd(i+r*31)*7,y=(r?-15:-9)-6;box(I(),[x,y+h/2-3,z],[4,h+6,4],r?'#3b2a72':'#54378c',{top:'#f3f6ff'});
  for(let w=0;w<6;w++)if(rnd(i*7+w+r*50)>.4)box(I(),[x-1+(w%2)*2,y+h-1.8-Math.floor(w/2)*1.9,z+2.05],[.7,.9,.05],'#ffd76b')}
 fireworks(T9(t))}
function house(t){ // Haus, Dach, Zifferblatt
 box(I(),[0,-.6,-2],[11,10.6,4],'#8b4a2b');
 poly([[-5.5,4.5,0],[5.5,4.5,0],[0,11,0]].map(P),'#9c5531');
 for(let i=0;i<9;i++){const y=-5.9+i*1.3;quad([[-5.5,y,.01],[5.5,y,.01],[5.5,y+.1,.01],[-5.5,y+.1,.01]],'#6d3820')}
 // Tuerloch
 quad([[-1.75,5.3,.02],[1.75,5.3,.02],[1.75,9.1,.02],[-1.75,9.1,.02]],'#ffd23f');quad([[-1.45,5.5,.03],[1.45,5.5,.03],[1.45,8.85,.03],[-1.45,8.85,.03]],'#2a1430');
 [-1,1].forEach(s=>{limb([s*7,3.5,.7],[0,11.7,.7],1.05,'#d5372f',{top:'#fff'});limb([s*7.1,4.2,.7],[0,12.5,.7],.5,'#f4f8ff')});
 box(I(),[0,12.3,.8],[1.5,1.1,1.6],'#f4f8ff');box(I(),[0,-6,.4],[12,.9,1.6],'#d5372f',{top:'#fff'});
 [[-4.9,4.2],[4.9,4.2],[-4.9,-4.4],[4.9,-4.4]].forEach(([x,y],i)=>{[[0,0],[.75,-.35],[-.55,.55],[.2,.75]].forEach(([a,b],j)=>box(chain(T(x+a*(x<0?1:-1),y+b*(y<0?1:-1),.25),RZ(j+i)),[0,0,0],[.95,.55,.3],j&1?'#2fae5f':'#23914c'));box(I(),[x,y,.5],[.45,.45,.4],'#ffd23f')});
 disc(0,0,.1,4.95,'#6d3820');disc(0,0,.25,4.8,'#ffc53a');disc(0,0,.3,DR,'#fff4d9');disc(0,0,.31,2.9,'#ffe9bd');
 for(let i=0;i<60;i++){const m=chain(T(0,0,.32),RZ(-i*6*D));box(m,[0,DR-.17,0],[i%5?.05:.14,.24,.02],'#3a2a5e')}
 for(let i=1;i<=12;i++){const[x,y]=pol(3.6,i*30),p=P([x,y,.33]),k=cam.f/p[2];g.fillStyle=i==12?'#d5372f':'#3a2a5e';g.font=`900 ${k*.95}px Poppins`;g.textAlign='center';g.textBaseline='middle';g.fillText(''+i,p[0],p[1]+k*.05)}}
function hand9(a,len,w,z,c,o){const m=chain(T(0,0,z),RZ(-a*D));box(m,[0,len/2-.3,0],[w,len,.16],c);if(o)box(chain(m,T(0,len-.55,0),RZ(45*D)),[0,0,0],[o,o,.18],c)}
function doors(t){const o=t<DO?0:back(seg(t,DO,DO+.18))*(1-es(t,CL9-.2,CL9));[-1,1].forEach(s=>{const m=chain(T(s*1.5,7.17,.1),RY(s*118*o*D));box(m,[-s*.75,0,0],[1.5,3.4,.16],'#2fae5f');box(m,[-s*.75,0,.1],[.9,2.5,.06],'#23914c');box(m,[-s*1.25,0,.2],[.2,.2,.2],'#ffd23f')})}
const omaZ=t=>t<DO?-3:t<RE+1.35?-1+3.9*back(seg(t,DO+.05,DO+.35))+.35*Math.sin((t-DO)*13)*Math.exp(-(t-DO-.2)*2.2):lerp(2.9,-3,es(t,CL9-.35,CL9-.1));
function kuckuck(t){const z=omaZ(t);if(z<-.9)return;const by=5.55;
 for(let i=0;i<8;i++)box(I(),[0,by+.05,lerp(0,z-.6,i/7)],[i&1?1.1:.7,i&1?.5:.3,.2],i&1?'#c3cad8':'#8f98ab');
 box(I(),[0,by+.12,z],[2,.3,1.8],'#ffd23f',{top:'#ffe37a'});
 const s={x:0,y:by+.27,z,yaw:0,scale:SC,mood:'n',arms:[-10,-15]};
 if(t<16.55){s.mood='grin';s.arms=[-8,-8];s.noCane=true;s.spread=75+38*Math.sin(t*24)}
 else if(t<18.28){s.yaw=6*Math.sin(t*4);s.arms=[-10,-60+14*Math.sin(t*14)]}
 else if(t<RW){s.mood='grin';s.arms=[-150+8*Math.sin(t*9),-15]}
 else if(t<RE){s.mood='grin';s.arms=[-20,-95+45*Math.sin(t*15)]}
 else{s.mood='sleep';OPEN.m=.4+.4*Math.sin(t*4)}
 drawChar('oma',s)}
const penA=t=>(t<PL?.14:.14+.32*Math.exp(-(t-PL)*.12))*Math.sin((t-PL)*3.1);
function below(t){const A=penA(t),m=chain(T(0,-5.2,-.6),RZ(A));box(m,[0,-2.3,0],[.22,4.7,.2],'#ffc53a');
 [-3.6,3.6].forEach((x,i)=>{for(let j=0;j<7;j++)box(I(),[x,-6.6-j*.36,0],[.16,.26,.16],j&1?'#ffd23f':'#c98f1f');for(let j=0;j<3;j++)box(I(),[x,-9.4-j*.55,0],[1.1-j*.25,.6,1.1-j*.25],j&1?'#7a4526':'#935733')});
 const q=ap(m,[0,-5.2,.2]);disc(q[0],q[1],q[2],1.35,'#c98f1f');disc(q[0],q[1],q[2]+.1,1.15,'#ffd23f');
 if(t>=PL){const p=ap(m,[0,-3.05,.9]);drawChar('pro',{x:p[0],y:p[1]-CO,z:p[2],yaw:0,roll:A/D,scale:SC,mood:t<15.4||t>RW?'x':'scared',arms:[-165,-165],spread:-14,legs:[-70,-70]})}}
// ---- Figuren an der Uhr
function pro9(t){if(t>=PL)return;const sit={x:0,y:HL-.87*K+.1,z:1.15,yaw:0,scale:SC,mood:'grin',arms:[-35,-35],legs:[-82,-82]};
 if(t>5.1&&t<7.2){sit.arms=[-35,-120+16*Math.sin(t*10)]}
 [K1,K2,K3].forEach(h=>{const a=t-h;if(a>-.02&&a<1){const e=Math.exp(-a*4.5);sit.roll=-34*e*Math.cos(a*13);sit.x+=.35*e*Math.cos(a*13);sit.mood=a<.55?'x':'scared'}});
 if(t>K3+.7){const u=seg(t,C3,MN);sit.mood='scared';const w=Math.max(0,minA(t)+17);sit.x=w*.045;sit.roll=-w*2.1+3*Math.sin(t*22);sit.arms=[-120-30*Math.sin(t*25),-120+30*Math.sin(t*25)];sit.legs=[-82+20*u*Math.sin(t*20),-82-20*u*Math.sin(t*20)]}
 if(t>=MN){const u=seg(t,MN,PL),e=[.0,-5.2-3.05-CO];sit.x=lerp(.75,e[0],u)+4*2.6*u*(1-u);sit.y=lerp(sit.y,e[1],u*u)+1.6*4*u*(1-u);sit.z=2;sit.roll=-360*u;sit.arms=[-150+30*Math.sin(t*30),-150-30*Math.sin(t*30)]}
 drawChar('pro',sit);return sit}
function noob9(t){const a=secA(t);let s;
 if(t<MN){const v=(secA(t+.02)-secA(t-.02))/.04;s=hang(pol(1.75,a),a-clamp(v*.045,-26,26)+(t>ST0&&t<GO?9*Math.sin(t*6):0),1.5,{});
  const w=t<ST0||t>K1-.5&&t<C3?1:.45;s.legs=[-25+30*w*Math.sin(t*24),-25-30*w*Math.sin(t*24)];if(t>1.2&&t<GO)s.mood='x';if(t>1.75&&t<GO)s.mood='scared'}
 else if(t<13.15){const u=seg(t,MN,13.15);s={x:1.6*Math.sin(Math.PI*u),y:lerp(pol(3.05,0)[1]-CO,ML+.05,u),z:1.6,yaw:0,roll:180*(1-ease(u)),scale:SC,mood:'grin',arms:[-150,-150]}}
 else if(t<DO+.08){s={x:0,y:ML+.05+.45*Math.abs(Math.sin((t-13.15)*8)),z:1.2,yaw:22*Math.sin(t*5),scale:SC,mood:'grin',arms:[-155+20*Math.sin(t*16),-155-20*Math.sin(t*16)]}}
 else if(t<FA){const u=seg(t,DO+.08,FA),h=hang([0,ML-.2],180,1.5);s={...h,x:1.7*Math.sin(Math.PI*u),y:lerp(ML,h.y,u)+3.2*u*(1-u),z:1.5+2*Math.sin(Math.PI*u),roll:-360*u,mood:'scared'}}
 else{const m=minA(t),v=(minA(t+.02)-minA(t-.02))/.04,sp=clamp(Math.abs(v)/200),b=180+10*Math.sin((t-FA)*4)*Math.exp(-(t-FA)*.25);s=hang(pol(ML-.2,m),lerp(b,((m%360)+360)%360<180?((m%360)+360)%360+0:((m%360)+360)%360,0),1.5,{});
  const al=t>RW?lerp(b,180-28*Math.sin((t-RW)*7),sp):b;s=hang(pol(ML-.2,m),al,1.5,{mood:'scared'});s.legs=[-10+35*(sp+.2)*Math.sin(t*20),-10-35*(sp+.2)*Math.sin(t*20)]}
 drawChar('noob',s);return s}
function clock9(t){ // Anzeige oben: sichtbar, wie viel Zeit bleibt
 if(t<GO+.1)return;const k=back(seg(t,GO+.1,GO+.4));let s;if(t<MN)s='23:'+(55+Math.min(4,Math.floor(5*seg(t,GO,MN))));else if(t<RW)s='00:00';else{const m=Math.round(60*(1-es(t,RW,RE)));s=m>=60?'00:00':'23:'+String(m).padStart(2,'0')}
 const p=(t>MN&&t<MN+1?1+.3*Math.exp(-(t-MN)*5):1)*k;g.save();g.translate(W/2-20,290);g.scale(p,p);g.fillStyle='#1a0b33';g.beginPath();g.roundRect(-190,-66,380,132,36);g.fill();g.fillStyle=t>MN&&t<16.6?'#5dff8f':t>=RE?'#ff9a4d':'#ffd23f';g.font='900 96px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText(s,0,6);g.restore()}
function draw9(t){
 const c={x:0,y:.2,dist:20.6,yaw:4*Math.sin(t*.6),pitch:3,cy:1260},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 const a=secA(t),nb=pol(3.0,a);
 if(t<GO+.7)mv({x:nb[0]*.72,y:nb[1]*.72-.1,dist:10.6,yaw:-10,pitch:4,cy:1120},1-es(t,GO,GO+.65));
 mv({x:0,y:2.7,dist:13.4,yaw:-7,pitch:0,cy:1180},es(t,5.0,5.5)*(1-es(t,C3-.35,C3+.15)));
 mv({x:.2,y:1.8,dist:15.5,yaw:5,cy:1230},es(t,11.1,12.3));
 mv({x:0,y:-.9,dist:33,yaw:0,pitch:-2,cy:1290},es(t,MN,MN+.5));
 mv({x:0,y:5.4,dist:17,yaw:-9,pitch:3,cy:1150},es(t,14.0,14.5));
 mv({x:0,y:6.9,dist:14.4,yaw:9,pitch:5,cy:1080},es(t,16.35,16.8));
 mv({x:0,y:1.6,dist:25.5,yaw:-4,pitch:0,cy:1190},es(t,RW-.15,RW+.35));
 mv({x:0,y:6.4,dist:15.5,yaw:-6,pitch:4,cy:1120},es(t,RE-.05,RE+.35));
 mv({x:0,y:-1.6,dist:27,yaw:3*Math.sin(t),pitch:-1,cy:1290},es(t,CL9-.05,CL9+.35));
 const hit=[K1,K2,K3,DO,CL9-.05].some(q=>t>q&&t<q+.2);
 setCam({...c,z:0,yaw:c.yaw*D,pitch:c.pitch*D,shake:hit?15:t>MN&&t<MN+.35?22:t<ST0?6:t>RW+.2&&t<RE-.2?7:0});
 back9(t);below(t);house(t);doors(t);
 hand9(hourA(t),HL+.25,.42,.55,'#d5372f',.75);hand9(minA(t),ML+.3,.36,.8,'#2447b8',.62);box(chain(T(0,0,1.4),RZ(-minA(t)*D)),[0,ML-.23,0],[2.0,.22,.2],'#2447b8');
 let n,p;
 {hand9(a,3.4,.14,1.02,'#12a86b');box(chain(T(0,0,1.02),RZ(-a*D)),[0,-.75,0],[.4,1.1,.16],'#12a86b');box(chain(T(0,0,1.45),RZ(-a*D)),[0,1.72,0],[2.0,.2,.2],'#0d8a56')}
 disc(0,0,1.2,.38,'#ffc53a',16);disc(0,0,1.22,.2,'#8a5a10',12);
 if(t<DO+.3&&t>MN){kuckuck(t);p=pro9(t);n=noob9(t)}else{p=pro9(t);n=noob9(t);kuckuck(t)}
 // Tempo-Streifen am Sekundenzeiger
 if(t<ST0||t>K1-.4&&t<C3-.3){g.lineCap='round';for(let i=0;i<4;i++){const r=2.3+i*.65;g.strokeStyle=`rgba(255,77,94,${.55*(t<ST0?1-t/ST0*.8:.7)})`;g.lineWidth=cam.f/cam.dist*.09;g.beginPath();for(let j=0;j<9;j++){const q=P([...pol(r,a-24-j*(4+i)),1.3]);j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()}g.lineCap='butt'}
 [K1,K2,K3].forEach(h=>puff([.2,4,1.8],t-h,['#ffd23f','#fff','#ff4d5e'],20,5));puff([.7,3,2],t-MN,['#ffd23f','#fff','#4de3ff'],40,7);puff([0,7,1],t-DO,['#fff','#ffd23f','#7dff9a'],40,6);
 const F=T9(t);if(F<2.9)front9(F);if(t>MN&&F>0&&F<2.5){g.globalAlpha=clamp((2.5-F)/.6);confetti(F);g.globalAlpha=1}
 if(t>RW&&t<RE){g.lineCap='round';for(let i=0;i<3;i++){g.strokeStyle='rgba(36,71,184,.45)';g.lineWidth=cam.f/cam.dist*.12;g.beginPath();for(let j=0;j<9;j++){const q=P([...pol(2.6+i*.7,minA(t)+10+j*5),1.3]);j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()}g.lineCap='butt'}
 clock9(t);
 const B=(s,q,a,e,o={})=>{if(q&&t>a&&t<e)bub(s,q.x+(o.dx||0),q.y+(o.dy||3.2),t-a,{z:q.z,...o})};
 if(t<1.2)say('FESTHALTEN!',330,132,'#ffd23f',{k:t<.12?1.12-t:1,rot:-3});
 B('Falscher\nZeiger!',n,1.25,GO,{dy:2.95});
 if(t>GO+.15&&t<5.05){say('WER FÄLLT',455,112,'#fff',{k:back(seg(t,GO+.15,GO+.4)),rot:-2});say('ZUERST?',585,128,'#ffd23f',{k:back(seg(t,GO+.35,GO+.6)),rot:-2})}
 B('Meiner bewegt\nsich fast nie.',{x:0,y:HL-.98,z:1},5.2,7.3);
 if(t>K1+.05&&t<K2)bub('Tschuldigung!',.9,5.1,t-K1-.05,{z:1});if(t>K2+.05&&t<K3)bub('Aua!',0,4.9,t-K2-.05,{z:1});if(t>K3+.05&&t<C3)bub('Tut mir leid!',.9,5.1,t-K3-.05,{z:1});
 if(t>C3&&t<MN){const i=Math.floor((t-C3)/.75),u=(t-C3)%.75;say(''+(3-i),520,230,i==2?'#ff4d5e':'#fff',{k:1+.5*Math.exp(-u*9)})}
 if(t>MN+.1&&t<14.1){say('FROHES',455,126,'#fff',{k:back(seg(t,MN+.1,MN+.35)),rot:-2});say('NEUES JAHR!',595,126,'#ffd23f',{k:back(seg(t,MN+.25,MN+.5)),rot:-2})}
 B('Gewonnen!',{x:0,y:ML+.4,z:1.2},14.2,DO,{dy:3.3});
 const om={x:0,y:5.8,z:2.9};B('Kuckuck!',om,DO+.2,16.55);B('Es ist doch\nerst elf!',om,16.6,18.28);B('Die steht noch\nauf Sommerzeit!',om,18.33,RW);
 if(t>RW+.1&&t<RE)say('NICHT SCHON WIEDER!',470,96,'#ff6b7a',{k:back(seg(t,RW+.1,RW+.35)),rot:-2});
 B('Weckt mich\num zwölf!',om,RE+.12,CL9-.12);
 if(t>QU){say('WELCHE UHR GEHT',455,96,'#fff',{k:back(seg(t,QU,QU+.25)),rot:-2});say('BEI DIR FALSCH?',580,104,'#ffd23f',{k:back(seg(t,QU+.2,QU+.45)),rot:-2})}}
const TK=[];for(let i=0;i<14;i++)TK.push([GO+.35+i/3,'tick']);for(let i=0;i<3;i++)TK.push([C3+i*.75,'tock'],[C3+.375+i*.75,'tick']);
const EP={title:'Wer fällt zuerst?',music:132,song:3,scenes:[{d:TE,mute:[DO-.05,DO+.75],
 sfx:[[0,'whoosh'],[.05,'flip'],[.35,'whoosh'],[.7,'whoosh'],[ST0,'boing'],[GO,'whoosh'],...TK.filter(e=>e[0]<7.2||e[0]>C3-.1),[7.2,'whoosh'],[K1,'hit'],[K1+.35,'whoosh'],[K2,'hit'],[K2+.02,'boing'],[K2+.4,'whoosh'],[K3,'hit'],[MN,'boom'],[MN+.05,'fall'],[MN+.3,'crack'],[MN+.75,'boom'],[PL,'thud'],[13.55,'boing'],[14,'crack'],[14.3,'boom'],[DO,'thud'],[DO+.08,'boing'],[FA,'tock'],[16.6,'pop'],[17.4,'crack'],[18.33,'pop'],[RW,'kurbel'],[RW+.1,'whoosh'],[RW+.6,'whoosh'],[RW+1.1,'kurbel'],[RW+1.2,'whoosh'],[RE,'coin'],[CL9-.05,'thud'],[QU,'win']],
 draw(t){draw9(t)}}],
 voice:[[.05,'erzaehler','Festhalten!'],[1.3,'noob','Falscher Zeiger!'],[GO+.08,'erzaehler','Wer fällt zuerst? Noob oder Pro?'],[5.3,'pro','Meiner bewegt sich fast nie.'],[K1+.07,'noob','Tschuldigung!'],[K2+.07,'pro','Aua!'],[K3+.07,'noob','Tut mir leid!'],[C3+.02,'erzaehler','Drei!'],[C3+.77,'erzaehler','Zwei!'],[C3+1.52,'erzaehler','Eins!'],[MN+.12,'erzaehler','Frohes neues Jahr!'],[14.25,'noob','Gewonnen!'],[DO+.22,'oma','Kuckuck!'],[16.65,'oma','Es ist doch erst elf!'],[18.36,'oma','Die steht noch auf Sommerzeit!'],[RW+.15,'noob','Nicht schon wieder!'],[RE+.15,'oma','Weckt mich um zwölf!'],[QU+.05,'erzaehler','Welche Uhr geht bei dir falsch?']]};
