// Folge 002: Der verbotene Knopf (Ensemble-Szene, drei Effekte, Oma setzt sich drauf)
const T1=4.9,T1e=8.9,T2=11.6,T3=17.1,TQ=22.2,TE=25.6;
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const press=t=>[T1,T2].some(p=>t>p&&t<p+.35)||t>T3?1:0;
function st(id,t){ // Zustand jeder Figur
 const s={y:.0,z:.3,yaw:12,mood:'grin',ground:0};
 const home={noob:-2.0,pro:2.3,oma:-3.75}[id];s.x=home;
 if(id=='noob'){s.yaw=30;
  if(t>3.3&&t<4.3){s.x=lerp(home,-1.45,seg(t,3.3,4.1));s.run=.5;s.phase=t*9}
  else if(t>=4.3&&t<T1){const u=seg(t,4.4,T1);s.x=lerp(-1.45,0,u);s.y=.95*u+4*1.1*u*(1-u);s.arms=[-160,-160]}
  else if(t>=T1&&t<T1+.4){s.x=0;s.y=.8}
  else if(t>=T1+.4&&t<T1+.8){const u=seg(t,T1+.4,T1+.8);s.x=lerp(0,home,u);s.y=.8*(1-u)+2*u*(1-u)}
 }
 if(id=='pro'){s.yaw=-20;
  if(t>9.9&&t<10.9){s.x=lerp(home,1.35,seg(t,9.9,10.7));s.run=.8;s.phase=t*14}
  else if(t>=10.9&&t<12.2){s.x=1.35;s.yaw=-60;const h=seg(t,11.35,T2);s.arms=[0,t<T2?-170*seg(t,10.95,11.3)+100*h:-70]}
  else if(t>=12.2&&t<12.7){s.x=lerp(1.35,home,seg(t,12.2,12.7));s.run=.6;s.phase=t*14}}
 if(id=='oma'){s.yaw=25;s.mood=t<16.9?'n':'grin';
  if(t>14.6&&t<16.4){s.x=lerp(home,-.05,seg(t,14.6,16.4));s.z=lerp(.3,1.75,Math.sin(Math.PI/2*seg(t,14.6,16)));s.run=.4;s.phase=t*8}
  if(t>=16.4){s.x=0;const u=seg(t,16.6,T3);s.z=lerp(1.75,.35,u);s.y=lerp(0,.22,u)+.9*Math.sin(Math.PI*u);s.yaw=0;s.legs=[-85*u,-85*u];s.noCane=u>.3;s.ground=u>.5?undefined:0;s.arms=[-25*u,-25*u];if(u>=1)s.y=.05}}
 // Effekt 1: Schwerkraft aus
 if(t>T1+.8&&t<T1e){const u=seg(t,T1+.8,T1e-.45),d=seg(t,T1e-.35,T1e),k={noob:1,pro:2,oma:3}[id];const h=2.1*ease(u*2)+.3*Math.sin(t*2.4+k);s.y=h*(1-d*d);s.roll=(id=='oma'?8*Math.sin(t*2):(id=='pro'?-1:1)*150*ease(u))*(1-ease(d));s.mood=id=='oma'?'grin':'scared';if(id!='oma')s.arms=[-120+40*Math.sin(t*9+k),-120-40*Math.sin(t*9)];s.legs=[25*Math.sin(t*6+k),-25*Math.sin(t*6+k)]}
 // Effekt 2: Riesenkoepfe
 if(t>T2&&t<T3)s.head=1+1.0*back(seg(t,T2,T2+.35));
 if(t>T3)s.head=2-1.0*seg(t,T3,T3+.15);
 if(t>T2+.4&&t<T3&&id!='oma')s.roll=9*Math.sin(t*5+(id=='pro'?1:0));
 if(id=='noob'&&t>13.7&&t<T3){s.roll=85*ease(seg(t,13.7,14.0));s.y=.1*seg(t,13.7,14);s.mood='x'}
 // Effekt 3: Raketenstart
 if(t>T3&&id!='oma'){const l=t-T3-(id=='pro'?.35:.1);s.mood='scared';s.roll=0;s.arms=[-165,-165];if(l>0){s.y=1.5*l+16*l*l;s.fire=1}else s.y=.06*Math.sin(t*60)}
 if(t>TQ-.2&&id!='oma'){const l=t-(TQ-.2)-(id=='pro'?.45:0);s.fire=0;s.mood='x';s.y=Math.max(0,14-30*Math.max(0,l));s.roll=180;s.ground=0;if(l>.47)s.y=-.55+.06*Math.abs(Math.sin(l*22))*clamp(1-l)}
 return s}
function lab(t){grad([[0,'#0b5563'],[.45,'#19a7a0'],[1,'#c9fff0']]);
 for(let i=0;i<9;i++){g.fillStyle='rgba(255,255,255,.07)';g.fillRect(i*135-20,0,60,H)}
 for(let j=-6;j<4;j++)for(let i=-6;i<6;i++){const q=[[i*1.6,0,j*1.6],[i*1.6+1.6,0,j*1.6],[i*1.6+1.6,0,j*1.6+1.6],[i*1.6,0,j*1.6+1.6]].map(P);poly(q,(i+j)&1?'#e9fbf7':'#bfeee4')}
 const it=new Items();[-1.7,1.7].forEach(x=>it.box([x,1.9,-1.9],[.22,3.8,.22],'#5b6b78'));
 it.add([0,3.9,-1.9],()=>box(I(),[0,3.95,-1.8],[4.6,1.5,.25],'#ffd23f',signText([['NICHT',46,44],['DRÜCKEN!',88,44]],4.6,1.5,'#1a0b33')));
 it.box([0,.22,0],[2.3,.44,1.7],'#4a5663',{top:'#6a7886'},.2);const p=press(t);
 it.box([0,p?.5:.68,0],[1.5,p?.22:.55,1.1],'#e8202f',{top:Math.sin(t*8)>0?'#ff5a66':'#ff3344'},.3);return it}
const EP={title:'Der verbotene Knopf',music:122,song:1,scenes:[{d:TE,mute:[T3+2.0,TQ],
 sfx:[[0,'hit'],[.5,'hit'],[2.35,'pop'],[3.0,'pop'],[4.4,'jump'],[T1,'thud'],[T1+.1,'alarm'],[T1+.8,'magic'],[7.0,'pop'],[T1e,'thud'],[9.3,'pop'],[T2,'thud'],[T2+.05,'boing'],[12.7,'pop'],[14.0,'thud'],[14.7,'pop'],[16.6,'jump'],[T3,'thud'],[T3+.1,'alarm'],[T3+.2,'rocket'],[20.3,'pop'],[TQ+.25,'boom'],[TQ+.7,'thud'],[TQ+1.0,'coin']],
 draw(t){const z=ease(seg(t,1.5,2.3)),e=ease(seg(t,T3+1.6,T3+2.4)),q=ease(seg(t,TQ-.4,TQ));
  setCam({x:0,y:lerp(2.2,3.6,z)-1.0*e*(1-q),dist:lerp(9.5,18.6,z)-6.5*e*(1-q),yaw:(8-8*Math.cos(t*.25))*D,pitch:12*D,cy:1010,shake:[T1,T1e,T2,T3,TQ+.27,TQ+.72].some(a=>t>a&&t<a+.25)?16:(t>T3&&t<T3+1?7:0)});
  const it=lab(t);['noob','pro','oma'].forEach(id=>{const s=st(id,t);
   if(s.y<28)it.char(id,s,id=='oma'&&t>16.6?1.2:(id=='noob'&&t>4.4&&t<T1+.8?1.2:0));
   if(s.fire)it.add([s.x,0,s.z],()=>{for(let i=0;i<9;i++){const p=P([s.x+(rnd(i+Math.floor(t*30))-.5)*.7,s.y-.2-i*.22,s.z]),r=cam.f/p[2]*(.3-.025*i);g.fillStyle=['#fff3a0','#ffb52e','#ff5a1f'][i%3];g.fillRect(p[0]-r,p[1]-r,2*r,2*r)}},.1)});it.draw();
  if(t<2.2){txt('DRÜCK NIEMALS',W/2,330,128,'#fff',{k:back(seg(t,-.1,.2)),rot:-2});txt('DIESEN KNOPF!',W/2,480,136,'#ff4d5e',{k:back(seg(t,.4,.65)),rot:-2})}
  const b=(s,id,a,z,o)=>{const c=st(id,t);bubble(s,c.x,c.y+2.75+(c.head>1.3?.95:0),t<z?t-a:-1,{z:c.z,...o})};
  b('Nur einmal kurz…','noob',2.35,3.35);b('NEIN!','pro',3.4,4.9);
  if(t>T1+.5&&t<T1e)txt('SCHWERKRAFT WEG',W/2,350,112,'#ffd23f',{k:back(seg(t,T1+.5,T1+.75))});
  b('Gut für die Hüfte!','oma',6.6,8.5);b('Ich repariere das.','pro',9.2,11.2);
  if(t>T2+.15&&t<14.5)txt('RIESENKOPF!',W/2,350,140,'#ff8fc0',{k:back(seg(t,T2+.15,T2+.4))});
  b('Ich seh normal aus, oder?','noob',12.4,13.65,{size:52});b('Oh, ein Hocker!','oma',14.7,16.5);
  if(t>T3+.1&&t<T3+1.7)txt('RAKETENSTART!',W/2,350,124,'#ff4d5e',{k:back(seg(t,T3+.1,T3+.3))});
  b('Endlich Ruhe.','oma',T3+3.1,TQ-.1);
  if(t>TQ+.9){txt('Hättest DU',W/2,340,130,'#fff',{k:back(seg(t,TQ+.9,TQ+1.1))});txt('gedrückt?',W/2,490,150,'#ffd23f',{k:back(seg(t,TQ+1.05,TQ+1.3))})}
 }}],
 // Stimmen: [Sekunde, Rolle, Text]
 voice:[[0.1, "erzaehler", "Drück niemals diesen Knopf!"], [2.35, "noob", "Nur einmal kurz!"], [3.5, "pro", "Nein!"], [5.5, "erzaehler", "Schwerkraft weg!"], [6.75, "oma", "Gut für die Hüfte!"], [9.2, "pro", "Ich repariere das."], [11.8, "erzaehler", "Riesenkopf!"], [12.75, "noob", "Ich seh normal aus, oder?"], [14.75, "oma", "Oh, ein Hocker!"], [17.6, "erzaehler", "Raketenstart!"], [20.25, "oma", "Endlich Ruhe."], [23.2, "erzaehler", "Hättest du gedrückt?"]]};
