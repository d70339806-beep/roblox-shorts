// Folge 005: Flucht vor der Riesenschneekugel. Drin steckt Omas Wolle
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const V=12,JL=1.45,SN=6.05,CA=6.4,RA=9.6,LA=10.6,CO=12.7,ST_=15.9,BU=17.1,CS=19.6,QU=22.9,TE=25.6;
const say=(s,x,y,z,c,o)=>txt(s,W/2-30,y,z,c,{max:800,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
const mixc=(a,b,u)=>{const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(lerp(v,B[i],clamp(u))).toString(16).padStart(2,'0')).join('')};
const mod=(a,n)=>((a%n)+n)%n;
function sky5(){grad([[0,'#071a3f'],[.22,'#12487c'],[.40,'#6fc4d8'],[1,'#d9f4ff']]);
 for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.2+.5*Math.abs(Math.sin(time+i))})`;const s=3+rnd(i)*4;g.fillRect(rnd(i+9)*W,rnd(i+50)*520,s,s)}
 for(let b=0;b<3;b++)for(let i=0;i<36;i++){const x=i*30,y=170+b*95+45*Math.sin(i*.22+time*.7+b*2),G=g.createLinearGradient(0,y-110,0,y+60);G.addColorStop(0,'rgba(60,255,170,0)');G.addColorStop(.8,['rgba(70,255,170,.30)','rgba(120,190,255,.24)','rgba(200,120,255,.22)'][b]);G.addColorStop(1,'rgba(60,255,170,0)');g.fillStyle=G;g.fillRect(x,y-110,31,170)}}
// off = gelaufene Strecke; Boden, Tannen und Lichterketten ziehen daran vorbei
function snow(off,z1,z2=z1-1){sky5();
 [[-34,17],[-17,12],[-2,16],[15,11],[30,18]].forEach(([x,h],i)=>{const q=[[x-13,0,-62],[x+13,0,-62],[x+1,h,-62]].map(P);poly(q,['#4f86b8','#5f97c6'][i%2]);const k=.34,a=[x+1,h,-62];poly([a,[lerp(x+1,x-13,k),h*(1-k),-62],[x+.2,h*.74,-62],[lerp(x+1,x+13,k),h*(1-k),-62]].map(P),'#f4fbff')});
 const o=mod(off,4);for(let z=-60;z<z1;z+=2){const za=z-o,zb=za+2,k=Math.round((za+off)/2),far=clamp((-za-14)/46);
  [[-26,-9],[-9,-3.7],[-3.7,-1.25],[-1.25,1.25],[1.25,3.7],[3.7,9],[9,26]].forEach(([a,b],i)=>{const q=[[a,0,za],[b,0,za],[b,0,zb],[a,0,zb]].map(P);if(q.some(p=>p[2]<=.6))return;const lane=i>1&&i<5;poly(q,mixc(lane?((k+i)&1?'#8fd6f2':'#a9e4fa'):((k+i)&1?'#eaf6ff':'#ffffff'),'#bfe6f5',far))})}
 const it=new Items();
 for(let i=0;i<14;i++)[-1,1].forEach((sd,n)=>{const z=mod(i*5-off+n*2.5,70)-60,x=sd*(6.2+rnd(i+n*20)*4),k=.8+rnd(i+n*7)*.6;if(z>z2)return;
  it.add([x,0,z],()=>{box(I(),[x,.5*k,z],[.45*k,k,.45*k],'#6a4630');[[2.3,1.5],[1.7,2.5],[1,3.4]].forEach(([w,y])=>box(I(),[x,y*k,z],[w*k,.95*k,w*k],'#1f7f77',{top:'#f7fcff'}))})});
 for(let i=0;i<10;i++)[-1,1].forEach(sd=>{const z=mod(i*7-off,70)-60,x=sd*4.0;if(z>z2)return;it.box([x,.9,z],[.16,1.8,.16],'#ff8a3c');it.box([x,1.85,z],[.42,.42,.42],['#ffd23f','#ff5fa8','#5dffb0'][(i+(sd>0))%3])});
 return it}
const RB=t=>2.0+.25*ease(seg(t,1.7,2.1))+.35*ease(seg(t,CA,CA+.5))+.2*ease(seg(t,RA+.3,RA+.7)); // waechst mit allem, was sie frisst
const ANG=t=>Math.min(t,ST_)*4.4;
const icy=(f,i,j)=>['#ffffff','#e6f3ff','#d3e9fb'][Math.floor(rnd(f*41+i*7+j*13)*3)];
const wool=(f,i,j)=>['#ff3f58','#d92443','#ff6176'][(f%2?i:j)%3];
function stuck(it,t,zb,R){ // Pro platt auf der Kugel, dazu Hut und Moehre vom Schneemann
 const a=ANG(t)-ANG(CA)+1.1,c=[0,R,zb],q=[c[1]+Math.cos(a)*(R+.12),c[2]+Math.sin(a)*(R+.12)],vis=Math.sin(a)*Math.cos(cam.pitch)+Math.cos(a)*Math.sin(cam.pitch)>.1;
 it.add([0,R,zb],()=>drawChar('pro',{x:.45,y:q[0]-1.12,z:q[1],yaw:0,flip:(a/D)-90,mood:Math.floor(t*3)%2?'x':'scared',spread:95,arms:[0,0],legs:[8*Math.sin(t*20),-8*Math.sin(t*20)]}),vis?.4:-.4);
 [[2.2,-1.1,'#20222e',.55],[4.1,.8,'#ff8a3c',.3],[5.2,-.5,'#8a5a33',.5]].forEach(([da,x,col,s])=>{const b=a+da,rr=Math.sqrt(Math.max(.1,R*R-x*x))+.1,up=Math.sin(b)*Math.cos(cam.pitch)+Math.cos(b)*Math.sin(cam.pitch)>.1;it.add([0,R,zb],()=>box(chain(T(x,R+Math.cos(b)*rr,zb+Math.sin(b)*rr),RX(b)),[0,0,0],[s,s,s],col),up?.3:-.3)})}
function shadow(x,z,r){const p=P([x,.02,z]),k=cam.f/p[2];g.fillStyle='rgba(15,50,95,.32)';g.beginPath();g.ellipse(p[0],p[1],k*r,k*r*.3,0,0,7);g.fill()}
function flakes(t,sp){for(let i=0;i<46;i++){const u=mod(rnd(i)+t*sp*(.25+rnd(i+5)*.3),1),a=rnd(i+9)*6.28,r=80+u*u*1300,s=3+u*13;g.fillStyle=`rgba(255,255,255,${.75*u})`;g.fillRect(W/2+Math.cos(a)*r,880+Math.sin(a)*r,s,s)}}
function snowman(it,x,z){it.box([x,.6,z],[1.25,1.2,1.2],'#ffffff');it.box([x,1.6,z],[.9,.8,.85],'#f1f9ff',{},.1);it.box([x,2.25,z],[.8,.6,.7],'#20222e',{},.2);it.box([x,1.65,z+.6],[.15,.15,.5],'#ff8a3c',{},.3);[-.2,.2].forEach(d=>it.box([x+d,1.82,z+.45],[.12,.12,.08],'#20222e',{},.3))}
function chase(t){const zb=-3.7,R=RB(t),off=V*t;
 const z=ease(seg(t,1.0,1.9)),f=ease(seg(t,RA-.5,LA-.3));
 setCam({x:lerp(.1,.35,z)*(1-f),z:lerp(0,-2.6,f),y:lerp(1.85,2.6,z)+1.5*f,dist:lerp(7.2,12.6,z)+3.9*f,yaw:(lerp(16,-13,ease(seg(t,.8,4)))+8*f)*D,pitch:lerp(6,11,z)*D,cy:1120+60*z,shake:t<.9?9:(t>CA&&t<CA+.3?20:4)});
 const it=snow(off,cam.dist-1);shadow(0,zb,R);
 it.add([0,R,zb],()=>ball([0,R,zb],R,ANG(t),icy));
 // roter Faden, der von Anfang an hinterherschleift
 it.add([0,0,zb-R-1],()=>{g.strokeStyle='#ff3f58';g.lineWidth=7;g.lineJoin='round';g.beginPath();for(let i=0;i<24;i++){const p=P([-1.6+.5*Math.sin((i*1.2-off)*.5),.04,zb-i*1.2]);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()});
 const ob=(th,fn)=>{const zz=V*(th-t);if(zz<cam.dist-2.5&&zz>zb+R*.7)fn(zz)};
 ob(JL,zz=>it.box([0,.35,zz],[4.2,.7,.7],'#8a5a33',{top:'#f7fcff'}));
 ob(SN,zz=>snowman(it,1.75,zz+.6));
 ob(RA,zz=>it.add([-.3,.2,zz],()=>{const m=chain(T(-.3,.35,zz-.4),RX(-22*D));box(m,[0,0,0],[2.5,.22,2.6],'#ff5fa8',{top:'#ff9acb'})}));
 it.add([0,0,zb+R+.1],()=>{for(let i=0;i<3;i++){const n=Math.floor((t+i*.2)/.6);[-1,1].forEach(d=>puff([d*(.9+rnd(n+i)*.8),.1,zb+R*.6],mod(t+i*.2,.6),['#fff','#d3e9fb','#bfe6f5'],8,4))}});
 // Noob
 const n={x:-.35,y:0,z:0,yaw:8+10*Math.sin(t*3),mood:'scared',run:1.15,phase:t*19,ground:0,arms:[-150+30*Math.sin(t*23),-150-30*Math.sin(t*23)]};n.y=.1*Math.abs(Math.sin(n.phase));
 const j=seg(t,JL-.3,JL+.32);if(j>0&&j<1){n.y=4*1.35*j*(1-j);n.legs=[-55,45]}
 if(t>RA){const u=seg(t,RA,LA);n.z=lerp(0,zb,ease(u));n.y=lerp(.5,2*R-.08,u)+4*2.0*u*(1-u);n.flip=-720*ease(u);n.ground=undefined;
  if(u>=1){n.y=2*R-.06+.08*Math.abs(Math.sin(t*20));n.mood='grin';n.x=-.2+.35*Math.sin(t*5);n.roll=9*Math.sin(t*6);n.arms=[-95+25*Math.sin(t*8),-95-25*Math.sin(t*8)];n.spread=60}}
 it.char('noob',n,t>RA+.35?3:.2);
 // Pro auf dem Snowboard
 let p=null;if(t>3.35&&t<CA+.02){const u=ease(seg(t,3.35,4.0)),h=seg(t,SN+.02,CA);p={x:lerp(5.5,1.75,u),z:lerp(4.5,.55,u)-2.1*h,y:.16+.9*Math.sin(Math.PI*h),yaw:lerp(-45,12,u),mood:t>SN-.2?'scared':'grin',ground:0,arms:t>SN-.2?[-165,-165]:[-60,-30],legs:[-14,14],roll:t<SN?6*Math.sin(t*4):-70*h};
  it.char('pro',p,.3);if(!h)it.box([p.x,.09,p.z],[.62,.12,2.0],'#19e3ff',{},.1)}
 if(t>=CA)stuck(it,t,zb,R);it.draw();
 const wc=['#fff','#d3e9fb','#bfe6f5'];puff([0,.8,zb+R],t-JL-.18,['#8a5a33','#fff','#c58a55'],26,4);puff([1.75,1.2,.4],t-SN,wc,36,5);puff([.8,1.4,zb+R],t-CA,wc,40,5);puff([-.3,.6,zb+R],t-RA-.12,['#ff5fa8','#fff'],24,4);
 flakes(t,1.5);
 if(t<1.75){say('NICHT',W/2,330,150,'#fff',{k:t<.15?1.25-1.6*t:1,rot:-3});say('STEHEN BLEIBEN!',W/2,490,122,'#ff4d5e',{k:back(seg(t,.12,.38)),rot:-2})}
 const b=(s,q,a,e,o)=>{if(q&&t>a&&t<e)bub(s,q.x,q.y+2.75,t-a,{z:q.z,...o})};
 b('Warum wird die größer?!',n,1.95,3.6,{size:56});b('Locker.\nIch bin Profi.',p,4.0,SN-.12);
 if(t>CA+.1&&t<8.0)say('PRO EINGEROLLT!',W/2,350,122,'#19e3ff',{k:back(seg(t,CA+.1,CA+.35)),rot:-2});
 if(t>8.1&&t<RA)bub('Mir ist so schlecht!',.6,2*R+.1,t-8.1,{z:zb});
 b('König der Kugel!',n,LA+.15,CO)}
function finish(t){const R=RB(t),dz=-R-1.75,zb=dz-V*Math.max(0,ST_-t),e=ease(seg(t,14.9,ST_)),done=t>BU;
 setCam({x:.2+.3*e,z:-2.4*e,y:lerp(1.9,3.0,e),dist:lerp(8.6,14.5,e),yaw:lerp(-3,-40,e)*D,pitch:lerp(6,11,e)*D,cy:1150,shake:t>ST_&&t<ST_+.15?14:(t>14&&t<ST_?4+6*e:(t>BU&&t<BU+.3?20:0))});
 const it=snow(140,cam.dist-1.5,lerp(6,-2,e));shadow(0,zb,done?1.7:R);
 // Zielbogen
 [-3.4,3.4].forEach(x=>it.box([x,2.3,.9-6],[.4,4.6,.4],'#ff5fa8'));
 if(!done){it.add([0,R,zb],()=>{ball([0,R,zb],R,ANG(t),icy);if(t>ST_+.6){const u=seg(t,ST_+.6,BU);g.strokeStyle='#ff3f58';g.lineWidth=9;for(let k=0;k<6;k++){g.beginPath();let a=k*1.05+.3,c=P([0,R,zb+R]),x=c[0],y=c[1];g.moveTo(x,y);for(let i=0;i<7*u;i++){a+=(rnd(k*9+i)-.5)*1.3;x+=Math.cos(a)*48;y+=Math.sin(a)*48;g.lineTo(x,y)}g.stroke()}}});stuck(it,t,zb,R)}
 else it.add([0,1.7,zb],()=>{const r=1.75*(.8+.2*back(seg(t,BU,BU+.3))),m=ball([0,r,zb],r,.5,wool,9);});
 const l=t-BU,fr=t>ST_;
 // Noob: rennt oben, faellt beim Platzen links runter
 const n=done?{x:lerp(-.2,-2.2,seg(l,0,.4)),z:lerp(zb,-.9,seg(l,0,.4)),y:l<.4?lerp(2*R,0,l/.4)+3*(l/.4)*(1-l/.4):.0,yaw:25,mood:'x',ground:0,legs:[-85*seg(l,.3,.4),-85*seg(l,.3,.4)],roll:l<.4?-360*l/.4:4*Math.sin(t*4)}:{x:-.2,z:zb,y:2*R-.06+(fr?0:.08*Math.abs(Math.sin(t*20))),yaw:5,mood:'scared',run:fr?0:1,phase:t*22,arms:[-160+(fr?0:20*Math.sin(t*20)),-160-(fr?0:20*Math.sin(t*20))]};
 if(done&&l>.4)n.y=-.45;it.char('noob',n,done?.2:3);
 if(done){const u=seg(l,0,.45);it.char('pro',{x:lerp(.45,2.5,u),z:lerp(zb+R,-2.2,u),y:u<1?1.2*(1-u)+2*u*(1-u):-.45,yaw:-15,mood:'x',ground:0,legs:[-85*u,-85*u],roll:-4*Math.sin(t*4)},.2)}
 // Oma stoppt die Kugel nach hinten, ohne hinzusehen
 const pk=back(seg(t,ST_-.22,ST_)),tu=ease(seg(t,BU+.25,BU+.6));
 it.char('oma',{x:.15,z:0,y:done&&l>.3?.14*Math.abs(Math.sin(l*7)):0,yaw:8+(tu*28),mood:t>BU+.3?'grin':'n',ground:0,arms:tu>0?[-150*tu,-20]:[-25+4*Math.sin(t*5),t>ST_-.22?88*pk:0],caneA:90*pk*(1-tu)},.6);it.draw();
 puff([.3,1.5,-1.4],t-ST_,['#fff','#ffd23f'],14,3);const wc=['#fff','#e6f3ff','#d3e9fb','#bfe6f5'];puff([0,R,zb+1],l,wc,80,8);puff([0,R+1,zb+1],l-.08,wc,60,6);
 for(let i=0;i<26;i++){const u=mod(rnd(i)+t*(.05+.05*rnd(i+3)),1);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(rnd(i+7)*W+30*Math.sin(t+i),u*H,8+rnd(i)*7,8+rnd(i)*7)}
 if(t>CO+.1&&t<14.45)bub('Irgendwas fehlt.',.15,2.85,t-CO-.1);
 if(t>14.5&&t<ST_)bub('Oma, weg da!',n.x,n.y+2.7,t-14.5,{z:zb});
 if(t>ST_+.02&&t<BU)say('TOCK.',W/2,360,150,'#ffd23f',{k:back(seg(t,ST_+.02,ST_+.2)),rot:-3});
 if(t>BU+.5)bub('Da ist ja meine Wolle!',.15,2.95,t-BU-.5)}
function scarf(t){const l=t-CS,q=ease(seg(t,QU-.3,QU+.2));setCam({x:.3,z:0,y:lerp(2.1,2.35,q),dist:lerp(10.6,12,q),yaw:-6*D,pitch:8*D,cy:1230,shake:l<.15?12:0});
 const it=snow(140,cam.dist-1.5),wob=2.2*Math.sin(t*5);
 it.char('noob',{x:-1.35,y:0,z:0,yaw:14,ground:0,mood:t>QU?'grin':'scared',roll:wob},0);it.char('pro',{x:.05,y:0,z:0,yaw:-8,ground:0,mood:'n',roll:wob},0);
 // ein Schal fuer zwei: zwei Lagen und ein langes Ende
 const cs=['#ff3f58','#ffffff','#ff3f58','#ffd23f'];
 it.add([-.65,1.2,.7],()=>{const m=chain(T(-.65,0,0),RZ(wob*.5*D));const row=(y,h,w,o)=>{for(let i=0;i<9;i++){const a=w/9;box(m,[-w/2+a*(i+.5),y,.42],[a+.01,h,.42],cs[(i+o)%4],{})}};row(.92,.42,2.75,0);row(1.34,.46,2.95,2);
  for(let i=0;i<5;i++)box(m,[-1.0,.62-i*.24,.72],[.62,.25,.16],cs[i%4]);for(let i=0;i<4;i++)box(m,[-1.22+i*.15,-.52,.72],[.07,.2,.08],'#ff3f58')},1);
 it.char('oma',{x:1.95,y:t>21.5&&t<QU?.16*Math.abs(Math.sin(t*9)):0,z:.3,yaw:-16,ground:0,mood:'grin',arms:[t>21.4&&t<QU?-125+10*Math.sin(t*12):-10,0]},.3);it.draw();
 puff([-.65,1.6,.8],l,['#ff3f58','#fff','#ffd23f'],40,5);
 for(let i=0;i<30;i++){const u=mod(rnd(i)+t*(.05+.05*rnd(i+3)),1);g.fillStyle='rgba(255,255,255,.75)';g.fillRect(rnd(i+7)*W+30*Math.sin(t+i),u*H,8+rnd(i)*7,8+rnd(i)*7)}
 if(l<.95)say('KURZ DARAUF…',W/2,360,104,'#fff',{k:back(seg(l,-.05,.2))});
 if(t>20.55&&t<21.55)bub('Das kratzt.',.05,2.8,t-20.55);
 if(t>21.6&&t<QU)bub('Wird getragen!',1.95,2.85,t-21.6);
 if(t>QU){say('Würdest du den',W/2,340,104,'#fff',{k:back(seg(t,QU,QU+.2))});say('Schal tragen?',W/2,480,132,'#ffd23f',{k:back(seg(t,QU+.15,QU+.4))})}}
const EP={title:'Die Riesenkugel',music:140,song:4,scenes:[{d:TE,mute:[ST_,BU+.3],
 sfx:[[0,'roll'],[0,'boom'],[JL-.3,'jump'],[JL+.18,'crack'],[2.7,'roll'],[3.35,'whoosh'],[5.4,'roll'],[SN,'thud'],[CA,'splash'],[CA+.1,'boing'],[8.1,'roll'],[RA,'flip'],[RA+.12,'crack'],[LA,'boing'],[10.9,'roll'],[CO,'pop'],[13.0,'roll'],[14.5,'pop'],[ST_,'tock'],[ST_+.6,'crack'],[BU,'boom'],[BU+.05,'magic'],[CS,'coin'],[20.55,'pop'],[21.6,'pop'],[QU,'win']],
 draw(t){cam.z=0;t<CO?chase(t):t<CS?finish(t):scarf(t)}}],
 // Stimmen: [Sekunde, Rolle, Text]
 voice:[[0.05,'erzaehler','Nicht stehen bleiben!'],[2.0,'noob','Warum wird die größer?'],[4.05,'pro','Locker. Ich bin Profi.'],[6.5,'erzaehler','Pro eingerollt!'],[8.15,'pro','Mir ist so schlecht!'],[10.8,'noob','König der Kugel!'],[12.85,'oma','Irgendwas fehlt.'],[14.55,'noob','Oma, weg da!'],[17.65,'oma','Da ist ja meine Wolle!'],[19.65,'erzaehler','Kurz darauf.'],[20.6,'pro','Das kratzt.'],[21.65,'oma','Wird getragen!'],[23.0,'erzaehler','Würdest du den Schal tragen?']]};
