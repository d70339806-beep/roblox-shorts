// Folge 011: Im Greifautomaten. Neun nummerierte Noobs, Zuschauer waehlen eine Zahl; Riesen-Pro spielt, am Ende landet er selbst im Automaten und Oma greift
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const RE=1.15,G1=5.05,G2=7.7,MI=10.45,SW=11.33,KL=11.75,G3=14.0,G5=15.95,LO=16.85,HA=17.75,OI=18.05,TA=20.75,GP=23.5,QU=24.0,TE=26.2;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>{const m=s.includes('\n')?500:480;while(y>0&&P([x,y,o.z||0])[1]<m)y-=.1;bubble(s,x,y,t,{r:124,...o})};
const SC=1.25,HO=3.6,CX=2.6,RZ_=2.5,Y=r=>.7+1.95*(2-r),SX=n=>((n-1)%3-1)*CX,SR=n=>Math.floor((n-1)/3),SZ=n=>(SR(n)-1)*RZ_;
for(let n=1;n<10;n++)CHARS['n'+n]={...CHARS.noob,logo(){g.fillStyle='#fff';g.font='900 92px Poppins';g.textAlign='center';g.fillText(n,50,83)}};
CHARS.p10={...CHARS.pro,logo(){g.fillStyle='#19e3ff';g.font='900 74px Poppins';g.textAlign='center';g.fillText('10',50,77)}};
// ---- Greifer: [t,x,y,z,offen]
const KF=[[0,-CX,8.7,0,0],[RE-.05,-CX,9.3,0,0],[RE+.1,-CX,9.3,0,1],[1.8,-CX,9.5,0,1],[2.5,-CX,17,0,1],[4.2,0,17,-RZ_,1],[G1-.12,0,Y(0)+HO,-RZ_,1],[G1+.06,0,Y(0)+HO,-RZ_,0],[6.5,0,18,-RZ_,0],[6.55,0,17,RZ_,1],[6.9,0,17,RZ_,1],[G2-.12,0,Y(2)+HO,RZ_,1],[G2+.06,0,Y(2)+HO,RZ_,0],[8.7,0,9.3,RZ_,0],[9.6,0,24,RZ_,0],[9.65,0,17,-RZ_,1],[9.8,0,17,-RZ_,1],[MI-.1,0,Y(0)+2.6,-RZ_,1],[MI+.08,0,Y(0)+2.6,-RZ_,0],[SW-.3,1.5,9.2,-1.6,0],[SW-.18,1.6,9,-1.4,0],[SW+.12,-4.3,7.6,-1.2,0],[SW+.35,-4.6,8.5,-1.2,0],[12.3,-3,18,-1.2,0],[12.6,CX,18,-RZ_/2,1.35],[13.1,CX,17,-RZ_/2,1.35],[G3-.12,CX,7.8,-RZ_/2,1.35],[G3+.08,CX,7.8,-RZ_/2,.75],[14.2,CX,8,-RZ_/2,.75],[15.1,CX,20,-RZ_/2,.75],[15.15,0,17,0,1],[15.3,0,17,0,1],[G5-.12,0,Y(1)+HO,0,1],[G5+.06,0,Y(1)+HO,0,0],[LO-.06,0,9.0,0,0],[LO+.06,0,9.0,0,1],[17.4,0,9.4,0,1],[18.3,0,17,0,1],[21,CX,17,0,1],[22.5,CX,17,0,1],[GP-.12,CX,Y(1)+HO,0,1],[GP+.06,CX,Y(1)+HO,0,0],[24.5,CX,8.6,0,0],[TE,CX,8.75,0,0]];
function claw(t){let i=0;while(i<KF.length-2&&t>=KF[i+1][0])i++;const a=KF[i],b=KF[i+1],u=es(t,a[0],b[0]),q=[1,2,3,4].map(j=>lerp(a[j],b[j],u));
 const sw=t<RE?.28*Math.exp(-t*.3):t>GP+.1?.22*seg(t,GP+.1,GP+.5):t>G1&&t<6.5?.15:t>G2&&t<9.6?.12:0;return{x:q[0]+sw*Math.sin(t*6.5),y:q[1],z:q[2],o:q[3],r:sw*55*Math.cos(t*6.5)+(t>SW-.3&&t<SW+.4?-26*Math.sin(Math.PI*seg(t,SW-.3,SW+.4)):0)}}
const clawM=c=>chain(T(c.x,c.y,c.z),RZ(c.r*D));
function clawDraw(c,front){const m=clawM(c),o=c.o,S1='#b9c2d6',S2='#8c97b3';
 if(!front){limb([c.x*.96,c.y+22,c.z],ap(m,[0,.4,0]),.13,'#3a3f5c')}
 [24,156,204,336].forEach(an=>{const s=Math.sin(an*D),k=Math.cos(an*D);if((s>0)!==front)return;const p=(r,y)=>ap(m,[r*k,y,r*s]);
  const A=p(.4,-.15),B=p(.95+.45*o,-.85+.2*o),E=p(.62+1.15*o,-1.75+.3*o);limb(A,B,.22,S1,{top:'#e4e9f5'});limb(B,E,.2,S2,{top:'#dfe5f2'});box(chain(T(...B)),[0,0,0],[.32,.32,.32],'#ff3f8e');box(T(...E),[0,0,0],[.26,.3,.26],'#ff3f8e')});
 if(front){box(m,[0,.12,0],[1.15,.55,1.15],'#ff3f8e',{top:'#ff85b8'});box(m,[0,.5,0],[.7,.35,.7],'#ffd23f',{top:'#ffe98a'});box(m,[0,.12,.59],[.6,.22,.06],'#fff')}}
// ---- Kulisse: helle Spielhalle, von innen durch die Scheibe gesehen
function halle(t){grad([[0,'#0fb5a6'],[.35,'#54dcb8'],[.62,'#ffe98a'],[1,'#ffb35c']]);
 for(let i=0;i<7;i++){const x=-24+i*8,h=17+rnd(i)*5,c=['#ff6a5c','#3f7bff','#ffb01f','#8c5bff','#ff5fa8','#1fae7a','#ff8a3c'][i];box(I(),[x,h/2-9,-32],[6,h+6,4],c);box(I(),[x,h-7.5,-29.9],[4.8,4.6,.1],'#12264d');
  for(let j=0;j<6;j++)if((j+i+Math.floor(t*3))%3)box(I(),[x-1.6+(j%3)*1.6,h-8.4+Math.floor(j/3)*1.8,-29.8],[.8,.8,.1],['#fff','#ffd23f','#5dff8f'][j%3]);box(I(),[x,h-3.6,-29.6],[6,1.6,.4],'#fff4d9')}
 for(let i=0;i<9;i++){const p=P([-20+i*5,19+Math.sin(i*2)*1.2,-26]),r=cam.f/p[2]*(.75+.12*Math.sin(t*4+i));g.fillStyle='rgba(255,255,220,.35)';g.beginPath();g.arc(p[0],p[1],r*1.7,0,7);g.fill();g.fillStyle='#fffbe0';g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill()}}
const GS=10,GZ=-13;
function riesen(t){const c=claw(t),look=clamp(c.x*5,-20,20),hop=t>HA&&t<OI+.1?.5*Math.abs(Math.sin((t-HA)*20)):0;
 if(t<TA){const s={x:-4.1*es(t,OI,OI+.4),y:-11.6+.15*Math.sin(t*3)-hop,z:GZ,yaw:look*.8,scale:GS,mood:'grin',arms:[-20,-20]};
  if(t>SW-.6&&t<13)s.mood='n';if(t>LO)s.mood='n';if(t>19.2)s.mood='scared';if(t>HA&&t<OI+.1)s.roll=4*Math.sin(t*40);if(t>TA-.4)s.x+=.25*Math.sin(t*70);if(t>OI)s.yaw=26;drawChar('pro',s)}
 if(t>OI-.05){const u=back(seg(t,OI,OI+.4)),v=es(t,TA,TA+.4);drawChar('oma',{x:lerp(lerp(15,4.3,u),0,v),y:-11.6+.2*Math.sin(t*4),z:GZ+.5,yaw:t<TA?-24:look*.7,scale:GS,mood:t<19.2?'n':'grin',arms:[-20,-20],noCane:true})}}
function scheibe(){for(const s of[-1,1]){limb([s*5,-1,-4.2],[s*5,26,-4.2],.4,'#ff3f8e',{top:'#fff'});limb([s*5.45,-1,-4.1],[s*5.45,26,-4.1],.22,'#fff')}
 g.fillStyle='rgba(255,255,255,.13)';[[-3.6,1.3],[-1.6,.5]].forEach(([x,w])=>{g.beginPath();[[x,2],[x+w,2],[x+w+4.5,16],[x+4.5,16]].forEach(([a,b],i)=>{const p=P([a,b,-4]);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.fill()})}
const weg={1:SW,2:G1,3:G3,4:SW+.03,6:G3,7:G2+.35,8:G2,9:G2+.65};
function stufe(r,t){const y=Y(r),z=(r-1)*RZ_,c=['#7b5cff','#6a49f2','#5a39de'][r];box(I(),[0,y/2-1,z],[8.9,y+2,RZ_],c,{top:'#a995ff'});
 for(let i=0;i<12;i++){const on=(i+r+Math.floor(t*4))%2;box(I(),[-4.1+i*.745,y-.22,z+RZ_/2+.02],[.24,.24,.06],on?'#ffe98a':'#ff8fc0')}
 for(let k=0;k<3;k++){const n=r*3+k+1,off=weg[n]&&t>weg[n]+.1&&!(n==6&&t>TA);box(I(),[SX(n),y+.03,z],[1.9,.08,1.9],off?'#4a3a9a':'#ffd23f',{top:off?'#5a48b0':'#ffe37a'})}}
const BC=['#ff5fa8','#19c8e8','#ffd23f','#5ddc7a','#ff7a4a','#fff'];
function baelle(){for(let j=0;j<5;j++)for(let i=-8;i<=8;i++){const p=P([i*.95+(j%2)*.47,.05+.25*rnd(i*3+j+40)-j*.12,4.3+j*.8]),r=cam.f/p[2]*.52,c=BC[Math.floor(rnd(i*7+j*13+90)*6)];g.fillStyle=shade(c,.78);g.beginPath();g.arc(p[0],p[1],r,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(p[0]-r*.08,p[1]-r*.1,r*.86,0,7);g.fill();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(p[0]-r*.32,p[1]-r*.4,r*.2,0,7);g.fill()}}
// ---- Noobs
const zap=(t,k=1)=>({arms:[-160+18*Math.sin(t*31),-160-18*Math.sin(t*31)],legs:[26*k*Math.sin(t*24),-26*k*Math.sin(t*24)],mood:'scared',ground:undefined});
const held=(c,t)=>{const p=ap(clawM(c),[0,-HO,0]);return{x:p[0],y:p[1],z:p[2],roll:c.r,...zap(t)}};
function ziel(n,t){ // Flug an die Frontscheibe
 const a=n==1?SW:SW+.03,k=n==1?KL:KL+.2,e=n==1?[-1.75,5.6,6.6]:[1.35,3.5,6.6],u=seg(t,a,k),s0=[SX(n),Y(SR(n)),SZ(n)];
 if(t<k)return{x:lerp(s0[0],e[0],u),y:lerp(s0[1],e[1],u)+2.5*4*u*(1-u),z:lerp(s0[2],e[2],u),flip:-720*u,...zap(t),fl:1};
 const l=t-k,f=Math.max(0,l-.55);return{x:e[0],y:e[1]-.25*l-9*f*f,z:e[2],yaw:n==1?-6:5,roll:n==1?-14:11,mood:'x',arms:[-168,-168],spread:-34,legs:[-8,-8],sq:l<.2?1.25-l:1.05,fl:1}}
function noob(n,t){const c=claw(t),r=SR(n),s={x:SX(n),y:Y(r),z:SZ(n),yaw:6*Math.sin(t*1.3+n*2),mood:'grin',scale:SC,ground:Y(r),arms:[-8,-8]};
 const near=Math.hypot(c.x-s.x,(c.z-s.z)*.7)<1.9&&c.y<14;s.y+=.13*Math.abs(Math.sin(t*(4+n%3)+n));if(near){s.mood='scared';s.arms=[-150+20*Math.sin(t*20),-150-20*Math.sin(t*20)]}
 if(n==4){if(t<RE)return{...s,...held(c,t)};if(t<1.6){const u=seg(t,RE,1.6);return{...s,...zap(t),y:lerp(5.7,Y(1),u*u),flip:0}}if(t<2.6){s.sq=1-.3*Math.exp(-(t-1.6)*7)*Math.cos((t-1.6)*22);s.mood='x';s.y=Y(1);s.arms=[-8,-8]}}
 if(n==2&&t>=G1){if(t>6.5)return null;return{...s,...held(c,t),mood:'grin',arms:[-95+18*Math.sin(t*18),-95+18*Math.sin(t*18)],spread:70}}
 if([7,8,9].includes(n)&&t>=G2){if(t>9.6)return null;if(n==8)return{...s,...held(c,t),legs:t>8.1?[8,-8]:[25*Math.sin(t*24),-25*Math.sin(t*24)]};
  const j=n==7?1:2,a=weg[n],h=held(c,t),tx=h.x+Math.sin(t*6.5-j*.7)*.18*j,ty=h.y-3.02*j,u=seg(t,a,a+.3);if(t<a)return s;
  const q={...s,...zap(t),arms:[-172,-172],spread:-5,roll:6*Math.sin(t*6.5-j)};return{...q,x:lerp(s.x,tx,ease(u)),y:Math.max(lerp(s.y,ty,ease(u))+1.8*u*(1-u),u<1?.4:-9),z:RZ_+.1}}
 if((n==1||n==4)&&t>=weg[n]){if(t>13.2)return null;return{...s,ground:undefined,...ziel(n,t)}}
 if(n==1&&t>MI&&t<SW-.12){s.mood='grin';s.arms=[-10,-95];s.yaw=30;s.y=Y(0)+.3*Math.abs(Math.sin(t*12))}
 if((n==3||n==6)&&t>12.6){if(t>=G3){if(t>15.1)return null;const u=es(t,G3,G3+.12),d=n==3?.55:-.55;return{...s,...zap(t),x:lerp(s.x,c.x+d,u),y:lerp(s.y,c.y-3.5,u),z:lerp(s.z,c.z+(n==3?-.1:.1),u),roll:n==3?9:-9}}
  s.yaw=n==3?-20:25;s.arms=n==3?[-10,-75+12*Math.sin(t*16)]:[-125+12*Math.sin(t*16),-10];s.mood=t>13.5?'scared':'grin'}
 if(n==5){if(t>=G5&&t<LO)return{...s,...held(c,t)};if(t>=LO&&t<LO+.35){const u=seg(t,LO,LO+.35);return{...s,...zap(t),y:lerp(5.4,Y(1),u*u)}}
  if(t>LO+.35&&t<LO+.8)s.sq=1-.3*Math.exp(-(t-LO-.35)*7)*Math.cos((t-LO-.35)*22);if(t>LO+.5&&t<HA+.2){s.arms=[-160,-160];s.y=Y(1)+.5*Math.abs(Math.sin(t*9));s.mood='grin'}if(t>TA+.3&&t<GP-.4){s.mood='grin';s.yaw=48;s.arms=[-10,-130+25*Math.sin(t*13)]}if(t>GP){s.mood='grin';s.arms=[-10,-150+25*Math.sin(t*12)];s.yaw=20}}
 return s}
function klein(t){if(t<TA)return null;const c=claw(t),s={x:CX,y:Y(1),z:0,yaw:-8,scale:SC,mood:'n',ground:Y(1),arms:[-10,-10]};
 if(t<TA+.4){const u=seg(t,TA,TA+.4);s.y=lerp(9,Y(1),u*u);return{...s,...zap(t)}}if(t<TA+.9)s.sq=1-.3*Math.exp(-(t-TA-.4)*7)*Math.cos((t-TA-.4)*22);
 if(t>22.6)s.arms=[-150+20*Math.sin(t*24),-150-20*Math.sin(t*24)];if(t>=GP)return{...s,...held(c,t),mood:'n'};return s}
function draw11(t){
 const c={x:0,y:4.6,z:0,dist:18.6,yaw:3*Math.sin(t*.7),pitch:13,cy:1160},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 mv({x:-CX+.15,y:6.9,dist:8.6,yaw:-9+4*Math.sin(t*2),pitch:3,cy:1090},1-es(t,RE,RE+.55));
 mv({y:5.7,z:-1,dist:16.8},es(t,4.4,4.9)*(1-es(t,6.4,6.9)));
 mv({y:4.1,z:1,dist:17.2},es(t,7,7.5)*(1-es(t,9.3,9.8)));
 mv({x:-.7,y:5.6,dist:16.5},es(t,9.8,10.3)*(1-es(t,SW-.1,SW+.25)));
 mv({x:.9,y:5.7,z:-1,dist:15.5},es(t,12.9,13.4)*(1-es(t,14.9,15.4)));
 mv({y:5.7,dist:16.6},es(t,15.4,15.9)*(1-es(t,HA-.1,HA+.3)));
 mv({y:5.7,dist:19},es(t,HA,HA+.4)*(1-es(t,TA-.1,TA+.3)));
 mv({x:.9,y:5.5,dist:16.6},es(t,TA,TA+.4)*(1-es(t,GP,GP+.5)));
 mv({x:CX-.1,y:6.3,dist:10.2,yaw:7,pitch:3,cy:1180},es(t,GP+.05,GP+.75));
 const hit=[1.6,G1,G2,SW,KL,KL+.2,G3,LO+.35,TA,TA+.4,GP].some(q=>t>q&&t<q+.2);
 setCam({...c,yaw:c.yaw*D,pitch:c.pitch*D,shake:hit?15:t>HA&&t<OI+.1?17:t<RE?5:0});
 halle(t);riesen(t);scheibe();const cl=claw(t),L_=[];
 for(let n=1;n<10;n++){const s=noob(n,t);if(s)L_.push(['n'+n,s])}const k=klein(t);if(k)L_.push(['p10',k]);
 const row=z=>z<-1.8?0:z<1.25?1:2,cr=row(cl.z);
 for(let r=0;r<3;r++){stufe(r,t);if(cr==r)clawDraw(cl,false);L_.filter(([,s])=>!s.fl&&row(s.z)==r).sort((a,b)=>a[1].z-b[1].z).forEach(([id,s])=>drawChar(id,s));if(cr==r)clawDraw(cl,true)}
 baelle();
 L_.filter(([,s])=>s.fl).forEach(([id,s])=>drawChar(id,s));
 // Aufprall an der Scheibe
 [[KL,-1.75,7.5],[KL+.2,1.35,5.4]].forEach(([a,x,y])=>{const l=t-a;if(l>0&&l<.4){const p=P([x,y,6.7]);g.strokeStyle='#fff';g.lineWidth=13*(1-l/.4);g.lineCap='round';for(let i=0;i<11;i++){const an=i/11*6.283,q=250+420*l;g.beginPath();g.moveTo(p[0]+Math.cos(an)*q,p[1]+Math.sin(an)*q);g.lineTo(p[0]+Math.cos(an)*(q+85),p[1]+Math.sin(an)*(q+85));g.stroke()}g.lineCap='butt'}});
 const CC=['#ffd23f','#fff','#ff5fa8'];puff([-CX,Y(1),.6],t-1.6,CC,22,4);[[0,Y(0)+2,-2],[0,Y(2)+2,3]].forEach((p,i)=>puff(p,t-[G1,G2][i],CC,16,4));puff([-CX,Y(0)+2,-1],t-SW,CC,40,7);puff([CX,Y(1)+2.5,0],t-G3,CC,20,4);puff([0,Y(1),.6],t-LO-.35,CC,22,4);puff([-3,9,-6],t-TA,['#c99bff','#fff','#ffd23f'],60,9);puff([CX,Y(1),.6],t-TA-.4,CC,26,4);
 if(t>TA&&t<TA+.18){g.fillStyle=`rgba(255,255,255,${.85*(1-seg(t,TA,TA+.18))})`;g.fillRect(0,0,W,H)}
 // Texte
 const N_=(a,b,s,c_)=>{if(t>a&&t<b)say(s,330,150,c_||'#ffd23f',{k:back(seg(t,a,a+.22)),rot:-2})};
 if(t<1.9){const q=t<.12?1.12-t:1;say('WÄHLE',320,150,'#fff',{k:q,rot:-2});say('EINE ZAHL!',475,150,'#ffd23f',{k:q,rot:-2})}
 if(t>2.1&&t<4.75){say('WELCHER NOOB',310,108,'#fff',{k:back(seg(t,2.1,2.35)),rot:-2});say('BLEIBT ÜBRIG?',435,116,'#ffd23f',{k:back(seg(t,2.3,2.55)),rot:-2})}
 N_(6.55,7.5,'NOCH 8!');N_(9.3,10.2,'NOCH 5!');N_(12.45,13.1,'NOCH 3!');N_(14.75,16.0,'NUR NOCH DIE 5!','#fff');
 const B=(s,n,a,e,dy=3.7)=>{if(t>a&&t<e){const q=n=='p'?klein(t):noob(n,t);if(q)bub(s,q.x,q.y+dy,t-a,{z:q.z})}};
 B('Ich kann fliegen!',2,G1+.15,6.5,4.6);if(t>G2+.5&&t<9.05){const q=noob(9,t);bub('Nehmt mich\nmit!',q.x+3.1,Math.max(q.y+3,1),t-G2-.5,{z:q.z})}B('Daneben!',1,MI+.12,SW-.05);
 if(t>13.1&&t<G3+.1)bub('Nimm den da!',CX-.6,Y(0)+3.6,t-13.1,{z:-RZ_});
 const GB=(s,x,a,e)=>{if(t>a&&t<e)bub(s,x,15.6,t-a,{z:GZ})};
 GB('Betrug!',0,LO+.3,OI);GB('Nicht hauen!',4.3,OI+.2,19.15);GB('Geh doch\nselber rein!',4.3,19.2,TA);
 B('Oh nein.',"p",TA+.45,21.75);GB('Ich nehme den\nmit der Brille!',0,21.8,QU-.1);
 if(t>QU){say('WELCHE ZAHL',320,122,'#fff',{k:back(seg(t,QU,QU+.25)),rot:-2});say('HATTEST DU?',455,132,'#ffd23f',{k:back(seg(t,QU+.2,QU+.45)),rot:-2})}}
const EP={title:'Welcher Noob bleibt übrig?',music:138,song:6,scenes:[{d:TE,mute:[LO+.3,OI+.2],
 sfx:[[0,'kurbel'],[.1,'whoosh'],[RE,'klick'],[RE+.05,'fall'],[1.6,'boing'],[2.1,'pop'],[4.3,'kurbel'],[G1,'crack'],[G1+.2,'whoosh'],[6.55,'coin'],[7.0,'kurbel'],[G2,'crack'],[G2+.35,'pop'],[G2+.65,'pop'],[8.7,'whoosh'],[9.3,'coin'],[9.8,'kurbel'],[MI,'klick'],[SW-.3,'whoosh'],[SW,'hit'],[KL,'thud'],[KL+.02,'crack'],[KL+.2,'thud'],[12.45,'coin'],[13.2,'kurbel'],[G3,'crack'],[14.2,'whoosh'],[14.75,'power'],[15.3,'kurbel'],[G5,'crack'],[LO,'klick'],[LO+.02,'fall'],[LO+.35,'boing'],[HA,'thud'],[HA+.16,'thud'],[OI-.02,'boing'],[TA-.35,'magic'],[TA,'boom'],[TA+.4,'boing'],[22.5,'kurbel'],[GP,'crack'],[QU,'win']],
 draw(t){draw11(t)}}],
 voice:[[.05,'erzaehler','Wähle eine Zahl!'],[2.1,'erzaehler','Welcher Noob bleibt übrig?'],[G1+.2,'noob','Ich kann fliegen!'],[6.6,'erzaehler','Noch acht!'],[G2+.55,'noob','Nehmt mich mit!'],[9.35,'erzaehler','Noch fünf!'],[MI+.14,'noob','Daneben!'],[12.45,'erzaehler','Noch drei!'],[13.15,'noob','Nimm den da!'],[14.75,'erzaehler','Nur noch die Fünf!'],[LO+.32,'pro','Betrug!'],[OI+.22,'oma','Nicht hauen!'],[19.25,'oma','Geh doch selber rein!'],[TA+.5,'pro','Oh nein.'],[21.85,'oma','Ich nehme den mit der Brille!'],[QU+.05,'erzaehler','Welche Zahl hattest du?']]};
