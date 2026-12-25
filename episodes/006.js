// Folge 006: Winzig auf Omas Kaffeetisch. Riesen-Oma schnarcht, in der Keksdose ist nur Naehzeug
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const WI=2.75,TV=7.1,TVe=9.0,MU=9.5,HA=12.1,GR_=14.75,TI=16.2,LI=18.25,EY=20.75,QU=23.15,TE=26.3;
const DX=1.3,DZ=-3.2,DR=1.75,DH=1.7,OZ=-12.5,OS=9; // Dose, Oma
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
// Schnarchen: in = Einatmen 0..1, out = Ausatmen 0..1
const PH=2.0,snores=t=>t<1.8||(t>WI&&t<TV)||(t>11.5&&t<EY-.5);
function breath(t){if(t<1.8)return t<.85?{i:.35+.65*seg(t,0,.5),o:0}:{i:0,o:Math.sin(Math.PI*seg(t,.85,1.7))};if(!snores(t))return{i:0,o:0};const u=((t-WI)/PH)%1;return u<.5?{i:Math.sin(u*2*Math.PI),o:0}:{i:0,o:Math.sin((u-.5)*2*Math.PI)}}
function room(t){grad([[0,'#2b1c46'],[.5,'#5a2f5e'],[1,'#7a4150']]);
 for(let i=-9;i<9;i++){const q=[[i*3,-8,-26],[i*3+1.5,-8,-26],[i*3+1.5,26,-26],[i*3,26,-26]].map(P);poly(q,'rgba(255,190,140,.09)')}
 for(let i=-6;i<7;i++)for(let j=0;j<8;j++){const p=P([i*3+2.25,-2+j*3+(i&1)*1.5,-26]),k=cam.f/p[2]*.2;g.fillStyle='rgba(255,170,160,.35)';[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>g.fillRect(p[0]+a*k-k/2,p[1]+b*k-k/2,k,k));g.fillStyle='rgba(255,226,140,.5)';g.fillRect(p[0]-k/2,p[1]-k/2,k,k)}
 // Fenster mit Mond, Standuhr mit Pendel, Lampe
 box(I(),[-9.2,11,-25.6],[6,7,.4],'#c98a4b');box(I(),[-9.2,11,-25.3],[5.2,6.2,.3],'#14224f');{const p=P([-9.6,12,-25]),k=cam.f/p[2];g.fillStyle='#fff3b8';g.beginPath();g.arc(p[0],p[1],k*1.1,0,7);g.fill()}box(I(),[-9.2,11,-25],[.25,6.2,.2],'#c98a4b');box(I(),[-9.2,11,-25],[5.2,.25,.2],'#c98a4b');
 box(I(),[9.3,5,-24],[4,22,2],'#6b3b22');box(I(),[9.3,13,-22.9],[3,3,.2],'#fff3dc');[[1.1,time*.6],[.8,time*6]].forEach(([l,a])=>{const p=P([9.3,13,-22.7]),q=P([9.3+Math.sin(a)*l,13+Math.cos(a)*l,-22.7]);g.strokeStyle='#2a1a2e';g.lineWidth=7;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()});
 box(I(),[9.3,7,-22.9],[2.6,6,.2],'#3d1f12');{const a=.35*Math.sin(time*4);limb([9.3,9.6,-22.6],[9.3+Math.sin(a)*4,9.6-Math.cos(a)*4,-22.6],.2,'#ffd23f');box(I(),[9.3+Math.sin(a)*4,9.6-Math.cos(a)*4,-22.5],[1,1,.2],'#ffd23f')}
 const G=g.createRadialGradient(W/2,820,60,W/2,820,980);G.addColorStop(0,'rgba(255,190,110,.42)');G.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=G;g.fillRect(0,0,W,H);
 // Ohrensessel
 box(I(),[0,2,OZ-4.4],[13.5,17,2.6],'#1f8a78',{top:'#35b39c'});[-1,1].forEach(d=>{box(I(),[d*6.6,1.6,OZ-2],[2.2,13,5],'#27a08b',{top:'#4cc9b2'})})}
const OY=-13.1;
function oma(t){const b=breath(t),wake=t>EY;OPEN.m=snores(t)?.18+.82*b.i+.35*b.o:(t>MU+.1&&t<MU+1.9?.25+.5*Math.abs(Math.sin(t*13)):.08);OPEN.look=-3+3*Math.sin(t*1.5);
 const mm=wake?'one':'sleep',jolt=t>TV&&t<TVe?.10*Math.sin(t*50):0;
 drawChar('oma',{x:jolt,y:OY+.35*b.i,z:OZ,scale:OS,yaw:3*Math.sin(t*.6),noCane:true,mood:mm,head:1+.05*b.i,arms:[0,0],roll:wake?0:2.2*Math.sin(t*.8)});
 if(wake)for(let i=0;i<9;i++){const u=(t*1.1+rnd(i))%1,p=P([(rnd(i+4)-.5)*3,1.9-3*u*u,OZ+3.6]),k=cam.f/p[2]*.12;g.fillStyle='#d9963f';g.fillRect(p[0]-k,p[1]-k,2*k,2*k)}
 if(t>WI&&snores(t))for(let i=0;i<3;i++){const u=((t*.5+i/3)%1),p=P([2.6+u*2.2+.5*Math.sin(u*9),4+u*5,OZ+3]);g.globalAlpha=1-u;txt('Z',p[0],p[1],50+60*u,'#fff');g.globalAlpha=1}}
function table(){for(let j=-4;j<9;j++)for(let i=-9;i<9;i++){const s=1.5,q=[[i*s,0,j*s],[i*s+s,0,j*s],[i*s+s,0,j*s+s],[i*s,0,j*s+s]].map(P);if(q.some(p=>p[2]<=.8))continue;const n=(i&1?1:0)+(j&1?1:0);poly(q,['#fff1e2','#f7a49a','#e2504f'][n])}}
function button(m,r,c){cyl(m,[0,0,0],r,.16,c,{n:14,top:shadeH(c)});[[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]].forEach(([a,b])=>{const p=P(ap(m,[a*r,.09,b*r])),k=cam.f/p[2]*.09*r;g.fillStyle='#2a1a2e';g.beginPath();g.ellipse(p[0],p[1],k,k*.6,0,0,7);g.fill()})}
const shadeH=h=>'#'+hex(h).map(v=>Math.min(255,Math.round(v+(255-v)*.25)).toString(16).padStart(2,'0')).join('');
function spool(m,c){cyl(m,[0,-.42,0],.42,.12,'#c98a4b',{top:'#e0ab6e'});cyl(m,[0,0,0],.31,.72,c,{stripe:shadeH(c)});cyl(m,[0,.42,0],.42,.12,'#c98a4b',{top:'#e0ab6e'})}
const LOOT=[['b',-2.6,.4,'#19a8ff'],['s',-1.9,-1.3,'#5dd67a'],['b',3.1,-.4,'#ffd23f'],['s',.5,-.35,'#ff5fa8'],['b',1.7,.7,'#a56be0'],['s',3.3,-1.9,'#19c8e8'],['b',-.1,.9,'#ff8a3c'],['b',-2.4,-2.7,'#fff1b8'],['s',2.3,-.9,'#ffd23f']];
function props(it,t){
 // Tasse
 it.add([-3.7,1,-3.6],()=>{box(I(),[-4.95,1.2,-3.6],[.9,1.1,.3],'#3aa7c9');cyl(I(),[-3.7,1.1,-3.6],1.1,2.2,'#4cc3e6',{top:'#4a2a1a'});for(let i=0;i<4;i++){const u=(t*.4+i/4)%1,p=P([-3.7+.3*Math.sin(u*8+i),2.3+u*2,-3.6]),k=cam.f/p[2]*(.15+.2*u);g.fillStyle=`rgba(255,255,255,${.35*(1-u)})`;g.fillRect(p[0]-k,p[1]-k,2*k,2*k)}});
 // Fernbedienung
 it.add([-1.7,.1,-.4],()=>{const dn=t>TV&&t<TV+.2||t>TVe-.1&&t<TVe+.1;box(I(),[-1.7,.17,-.3],[1.5,.34,3.6],'#20222e',{top:'#363a4c'});for(let j=0;j<4;j++)for(let i=0;i<3;i++){const red=!j&&i==1;box(I(),[-2.12+i*.42,red&&dn?.36:.39,-1.6+j*.62],[.3,red&&dn?.06:.12,.36],red?'#ff3b4a':'#aeb4c6')}},-.6);
 // Dose
 const open=t>LI,wig=t>TI+.3&&!open?.05*Math.sin(t*45):0;
 it.add([DX,.8,DZ],()=>{const m=T(DX+wig,0,DZ);
  cyl(m,[0,DH/2,0],DR,DH,'#6a4be0',{stripe:'#7d5ff2',top:open?'#241640':'#6a4be0',n:24});
  const lb=chain(m,T(0,DH*.5,DR));box(lb,[0,0,0],[2.3,.85,.12],'#fff3dc',{face:()=>{g.fillStyle='#6a2b1a';g.textAlign='center';g.save();g.scale(.36,1);g.font='900 74px Poppins';g.fillText('KEKSE',139,77);g.restore()}});
  if(t>TI+.5&&t<LI+1.2){const u=seg(t,TI+.5,TI+1)*(1-seg(t,LI+.5,LI+1.2)),p=P([DX,DH,DZ]),k=cam.f/p[2];g.save();g.globalCompositeOperation='lighter';const G=g.createRadialGradient(p[0],p[1],10,p[0],p[1],k*4.5);G.addColorStop(0,`rgba(255,215,90,${.75*u})`);G.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=G;g.fillRect(0,0,W,H);
   for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.3+.1*Math.sin(t*2);g.fillStyle=`rgba(255,226,120,${.22*u})`;g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(p[0]+Math.cos(a-.05)*k*6,p[1]+Math.sin(a-.05)*k*6);g.lineTo(p[0]+Math.cos(a+.05)*k*6,p[1]+Math.sin(a+.05)*k*6);g.fill()}g.restore()}});
 const lm=open?(()=>{const l=t-LI,u=clamp(l/.75);return chain(T(DX+3.0*u,lerp(DH,.2,u)+4*3*u*(1-u),DZ+.2*u),RZ(-7*u*(1-u)*2),RX(6.28*u))})():chain(T(DX-DR+wig,DH+.02,DZ),RZ(.32*seg(t,TI+.45,TI+.8)+(t>TI+.5?.04*Math.sin(t*20):0)),T(DR,.14,0));
 it.add([DX,DH+.3,DZ],()=>cyl(lm,[0,0,0],DR+.1,.3,'#ffd23f',{top:'#ffe27a',n:24}),open?3:.4);
 if(open)LOOT.forEach(([k,x,z,c],i)=>{const u=clamp((t-LI-.02*i)/(.75+.3*rnd(i))),tx=lerp(DX,x,u),tz=lerp(DZ,z,u),h=lerp(DH,k=='b'?.1:.42,u)+4*(2.2+1.6*rnd(i+3))*u*(1-u);
  it.add([tx,h,tz],()=>{const m=chain(T(tx,h,tz),RX(k=='b'?12.566*u:6.283*u+(i&1&&u==1?0:0)),RY(i),RZ((1-u)*5));k=='b'?button(m,.55,c):spool(chain(m,S(1.0,1.0,1.0)),c)},u<1?1.5:.2)})}
function noob(t){const s={x:-.2,y:0,z:1.9,yaw:-8,mood:'scared',ground:0};
 if(t>4.7){const u=seg(t,4.8,6.6);s.x=lerp(-.2,.3,u);s.z=lerp(1.9,1.2,u);s.run=u<1&&u>0?.35:0;s.phase=t*9;s.yaw=-10}
 if(t>TV&&t<TVe){s.arms=[-165,-165];s.y=.25*Math.abs(Math.sin(t*16));s.yaw=-20}
 if(t>=TVe&&t<11.4)s.arms=[-70,-110];
 if(t>GR_){const u=seg(t,GR_+.75,TI);s.x=lerp(.3,-1.0,u);s.z=lerp(1.2,DZ+.6,u);s.run=u>0&&u<1?1:0;s.phase=t*20;s.yaw=u<1&&u>0?-160:20;s.mood='grin';if(u>=1){s.yaw=55;s.arms=[-110,-110]}}
 if(t>LI){const l=t-LI;s.mood=l<.7?'scared':'n';s.yaw=lerp(55,12,ease(seg(t,LI+.2,LI+.6)));s.arms=l<.6?[-165,-165]:[0,0];s.y=l<.5?4*.8*l*(1-l*2):0;if(t>EY){s.mood='scared';s.yaw=lerp(12,-165,ease(seg(t,EY+.1,EY+.45)))}if(t>QU){s.yaw=8;s.mood='n'}}
 return s}
const cheek=[3.75,4.3,OZ+5];
function pro(t){const s={x:-3.2,y:0,z:2.4,yaw:14,mood:'grin',ground:0};
 if(t>5.0){const u=seg(t,5.2,TV-.15);s.x=lerp(-3.2,-1.7,Math.min(1,u*1.4));s.z=lerp(2.4,-1.45,u);s.y=u>.3?.36:0;if(u>0&&u<1){s.run=.55;s.phase=t*8;s.yaw=150;s.arms=[-95,-95];s.y+=.1*Math.abs(Math.sin(t*8))}else if(u>=1)s.yaw=25;s.ground=s.y>.3?.36:0}
 if(t>TV&&t<TVe){s.mood='scared';s.y=.4+.9*Math.abs(Math.sin((t-TV)*5*Math.PI/1.9*1.0));s.arms=[-150+30*Math.sin(t*30),-150-30*Math.sin(t*30)];s.yaw=20*Math.sin(t*14)}
 if(t>=TVe){s.mood='scared';s.arms=[-20,-20];s.x+=.03*Math.sin(t*45)}
 if(t>HA){s.mood='scared';s.arms=[-150,-150]}
 return s}
function hand(t){ // Omas Riesenhand greift den Pro und drueckt ihn an die Wange
 if(t<HA-.55)return null;const a=[5.2,5.5,-7],b=[-1.7,3.1,-1.45],c=cheek;let u=ease(seg(t,HA-.5,HA));if(t<HA+.25)return{p:a.map((v,i)=>lerp(v,b[i],u)+(i==1?1.6*Math.sin(Math.PI*u):0)),g:0};
 u=ease(seg(t,HA+.25,HA+1.1));return{p:b.map((v,i)=>lerp(v,c[i],u)+(i==1?2.6*Math.sin(Math.PI*u):0)),g:1}}
function wind(t,b){const m=P([0,2.3,OZ+3.4]),v=b.i-b.o;if(Math.abs(v)<.15)return;for(let i=0;i<34;i++){const a=rnd(i)*6.283,u=((t*1.9+rnd(i+5))%1),w=v>0?1-u:u,r=60+w*w*1100,r2=r+40+w*130;g.strokeStyle=`rgba(255,255,255,${.55*Math.abs(v)*Math.sin(Math.PI*u)})`;g.lineWidth=3+5*w;g.beginPath();g.moveTo(m[0]+Math.cos(a)*r,m[1]+Math.sin(a)*r);g.lineTo(m[0]+Math.cos(a)*r2,m[1]+Math.sin(a)*r2);g.stroke()}}
function meter(t){const v=t<TV?.12+.06*Math.sin(t*3):t<TVe?lerp(.2,.93,back(seg(t,TV,TV+.3)))+.02*Math.sin(t*50):t<11.4?.88+.02*Math.sin(t*30):t<TI?lerp(.88,.2,ease(seg(t,11.4,12))):t<LI?.35:t<EY?.62:1;
 const k=back(seg(t,WI+.1,WI+.4)),x=W/2-20;g.save();g.translate(x,262);g.scale(k,k);g.fillStyle='#1a0b33';g.beginPath();g.roundRect(-390,-42,780,84,36);g.fill();g.fillStyle='#4a3a6a';g.beginPath();g.roundRect(-110,-22,476,44,20);g.fill();g.fillStyle=v>.8?'#ff3b4a':v>.45?'#ffb52e':'#5dd67a';g.beginPath();g.roundRect(-110,-22,Math.max(44,476*clamp(v)),44,20);g.fill();g.fillStyle='#fff';g.font='900 42px Poppins';g.textAlign='left';g.textBaseline='middle';g.fillText('OMA WACH',-366,3);g.restore()}
function hook(t){const b=breath(t);setCam({x:0,z:0,y:3.0,dist:14,yaw:0,pitch:4*D,cy:1040,shake:t>1.28&&t<1.5?26:6*(b.i+b.o)});
 room(t);oma(t);table();const it=new Items();props(it,t);it.draw();wind(t,b);
 // rein in den Mund, raus gegen die Scheibe
 let s={yaw:0,mood:'scared',arms:[0,0],legs:[40*Math.sin(t*30),-40*Math.sin(t*30)],spread:112+22*Math.sin(t*34)};
 if(t<.85){const u=t/.85;s.x=lerp(.1,0,u);s.y=lerp(.9,1.6,u)+.5*Math.sin(u*3);s.z=lerp(7.6,-7.6,u*u*.75+u*.25);s.roll=-35+260*u;s.flip=-20}
 else if(t<1.28){const u=seg(t,.85,1.28);s.x=0;s.y=lerp(1.6,1.75,u);s.z=lerp(-7.6,10.6,u*u);s.roll=720*u}
 else{const l=t-1.28;s.x=0;s.z=10.6;s.y=1.75-.9*Math.max(0,l-.75)**2*4;s.mood='x';s.spread=125;s.legs=[0,0];s.sq=1-.12*Math.exp(-l*9);s.roll=6}
 drawChar('noob',s);
 if(t>1.28){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;for(let i=0;i<9;i++){let a=i*.7+.2,x=W/2+Math.cos(a)*250,y=1050+Math.sin(a)*330;g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){a+=(rnd(i*5+k)-.5)*.9;x+=Math.cos(a)*75;y+=Math.sin(a)*75;g.lineTo(x,y)}g.stroke()}}
 say('WECK SIE',330,138,'#fff',{k:t<.12?1.2-1.6*t:1,rot:-2});say('NICHT AUF!',475,148,'#ffd23f',{k:back(seg(t,.1,.35)),rot:-2})}
function main(t){const b=breath(t),e1=ease(seg(t,WI,WI+1.2)),tv=t>TV&&t<TVe,m=ease(seg(t,TVe+.1,MU+.1))*(1-ease(seg(t,11.3,11.8))),d=ease(seg(t,GR_+.5,TI)),o=ease(seg(t,EY-.05,EY+.45));
 const c={x:lerp(1.3,-.65,e1),y:lerp(1.6,2.9,e1),z:lerp(-3,0,e1),dist:lerp(9.5,17,e1),pitch:lerp(9,14,e1)};
 const mix2=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 mix2({x:-.3,y:3.2,z:-3,dist:17,pitch:11},m);mix2({x:.4,y:3.0,z:-3.2,dist:14.2,pitch:13},ease(seg(t,HA+.2,HA+1.1)));mix2({x:.3,y:2.1,z:-2.6,dist:11.5,pitch:15},d);mix2({x:.4,y:3.1,z:-5,dist:15.5,pitch:9},o);
 setCam({...c,yaw:(5*Math.sin(t*.5)*(1-o))*D,pitch:c.pitch*D,cy:1130+60*d,shake:tv?15:[HA,LI,TVe].some(a=>t>a&&t<a+.25)?18:0});
 room(t);oma(t);table();const it=new Items();props(it,t);
 const n=noob(t),p=pro(t),h=hand(t);it.char('noob',n,.4);
 if(h&&h.g){const q=h.p;p.x=q[0];p.y=q[1]-3.0+.0;p.z=q[2]+.9;p.ground=undefined;p.yaw=-12;p.scale=1.15;p.roll=10*Math.sin(t*5);p.legs=[30*Math.sin(t*14),-30*Math.sin(t*14)]}
 it.char('pro',p,h?2.5:.4);
 if(h)it.add([h.p[0],1.2,h.p[2]],()=>{const q=h.p,sh=[5.6,-1.2,OZ+2];limb(sh,[q[0]+.5,q[1]-.2,q[2]-1.2],2.3,'#a56be0');box(T(...q),[0,0,-.2],[2.7,1.0,2.2],'#f6cbb0')},h.g?1.5:2);
 if(h&&h.g)it.add([h.p[0],1.2,h.p[2]+1],()=>[-1,0,1].forEach(i=>box(T(...h.p),[i*.86,-1.3,1.55],[.72,1.0,.5],i?'#f2c2a5':'#f6cbb0')),4);
 it.draw();
 if(t>LI+1.0){ // Nadelkissen landet auf dem Kopf
  const u=seg(t,LI+.55,LI+1.15),y=lerp(9,2.85,u*u);const q=[n.x,n.y+y,n.z];ball(q,.5,.4,(f,i,j)=>['#ff3f58','#e02b45'][(i+j)&1],4);[[-.3,.4],[.05,.55],[.35,.38]].forEach(([a,c_],i)=>{limb([q[0]+a*.6,q[1]+c_*.7,q[2]],[q[0]+a*1.5,q[1]+c_+.45,q[2]],.06,'#e8ebf2');box(T(q[0]+a*1.5,q[1]+c_+.5,q[2]),[0,0,0],[.18,.18,.18],['#ffd23f','#19e3ff','#5dff8f'][i])})}
 if(t<EY)wind(t,{i:b.i*.6,o:b.o*.6});
 puff([-1.7,.6,-1],t-HA,['#fff','#f7a49a'],26,5);puff([DX,DH,DZ],t-LI,['#ffd23f','#fff','#ff5fa8','#19e3ff'],44,6);
 if(tv){g.save();g.globalCompositeOperation='overlay';g.fillStyle=['rgba(60,160,255,.55)','rgba(255,80,200,.5)','rgba(90,255,170,.5)','rgba(255,240,120,.55)'][Math.floor((t-TV)*2.2)%4];g.fillRect(0,0,W,H);g.restore()}
 if(t<QU)meter(t);
 const B=(s,q,a,z,o_)=>{if(t>a&&t<z)bub(s,q.x,q.y+2.75,t-a,{z:q.z,...o_})};
 if(t>WI+.15&&t<4.6){say('ZIEL:',400,92,'#fff',{k:back(seg(t,WI+.15,WI+.35))});say('OMAS KEKSDOSE',525,124,'#ffd23f',{k:back(seg(t,WI+.35,WI+.6)),rot:-2})}
 B('Folg mir.\nIch bin lautlos.',p,4.7,TV-.1);
 if(tv){say('GUTEN ABEND,',410,122,'#fff',{k:back(seg(t,TV+.05,TV+.25)),rot:3});say('DEUTSCHLAND!',550,130,'#ff4d5e',{k:back(seg(t,TV+.25,TV+.45)),rot:3})}
 if(t>MU&&t<11.4)bub('Heinz, lass\nden Dackel!',0,7.6,t-MU,{z:OZ+3});
 if(t>HA+.3&&t<13.65)bub('Mein Teddy!',-.8,7.6,t-HA-.3,{z:OZ+3});
 if(t>13.7&&t<GR_)bub('Hilf mir!',p.x-.5,p.y+3.0,t-13.7,{z:p.z});
 B('Erst der Keks!',n,GR_+.05,TI+.25);B('Endlich Kekse!',n,TI+.5,LI-.05);
 B('Das ist ja\nNähzeug!',{...n,y:n.y+1.0},LI+1.15,EY-.1);
 if(t>EY+.3&&t<QU)bub('Die Kekse sind\nlängst weg.',0,7.4,t-EY-.3,{z:OZ+3});
 if(t>QU){say('War bei deiner Oma',300,92,'#fff',{k:back(seg(t,QU,QU+.2))});say('auch Nähzeug drin?',420,100,'#ffd23f',{k:back(seg(t,QU+.2,QU+.45))})}}
const EP={title:'Omas Keksdose',music:104,song:5,scenes:[{d:TE,mute:[TV-.05,11.5],
 sfx:[[0,'ein'],[0,'whoosh'],[.85,'aus'],[.85,'whoosh'],[1.28,'splash'],[1.3,'crack'],[WI,'ein'],[WI+.2,'hit'],[WI+1,'aus'],[WI+2,'ein'],[5.5,'tick'],[5.9,'tick'],[6.3,'tick'],[6.7,'tick'],[TV-.05,'klick'],[TV,'tv'],[TVe,'klick'],[MU-.05,'pop'],[11.75,'aus'],[HA-.45,'whoosh'],[HA,'boom'],[HA+.3,'boing'],[13.7,'pop'],[GR_+.8,'jump'],[TI,'thud'],[TI+.5,'magic'],[LI,'boom'],[LI+.2,'whoosh'],...[.75,.85,.95,1.05].map(a=>[LI+a,'tick']),[LI+1.15,'boing'],[EY,'tock'],[EY+.3,'pop'],[QU,'win']],
 draw(t){cam.z=0;t<WI?hook(t):main(t)}}],
 voice:[[.05,'erzaehler','Weck sie nicht auf!'],[1.75,'noob','Autsch!'],[WI+.15,'erzaehler','Ziel: Omas Keksdose!'],[4.75,'pro','Folg mir. Ich bin lautlos.'],[TV+.1,'erzaehler','Guten Abend, Deutschland!'],[MU+.05,'oma','Heinz, lass den Dackel!'],[HA+.35,'oma','Mein Teddy!'],[13.75,'pro','Hilf mir!'],[GR_+.05,'noob','Erst der Keks!'],[TI+.55,'noob','Endlich Kekse!'],[LI+1.2,'noob','Das ist ja Nähzeug!'],[EY+.35,'oma','Die Kekse sind längst weg.'],[QU+.1,'erzaehler','War bei deiner Oma auch Nähzeug drin?']]};
