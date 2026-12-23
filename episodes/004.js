// Folge 004: Der Boden verschwindet. Der Noob faellt zuerst und gewinnt aus Versehen
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const S0=1.75,tx=i=>(i-1.5)*S0,tz=j=>(j-1)*S0;
const W1=3.9,W2=6.7,W3=9.3,PF=15.7,NB=17.6,NL=18.5,TE=23;
// Fallzeit je Kachel [Spalte][Reihe]
const FT={'0,0':W1,'0,1':W1,'0,2':W1,'3,2':W1,'3,0':W2,'3,1':W2,'2,2':W2,'1,0':W2,'1,2':W3,'2,0':W3,'1,1':99,'2,1':PF};
const jump=(t,a,b,A,B,h)=>{const u=seg(t,a,b);return{x:lerp(tx(A[0]),tx(B[0]),u),z:lerp(tz(A[1]),tz(B[1]),u),y:4*h*u*(1-u),u}};
function world(t){grad([[0,'#6a5cff'],[.4,'#b18cff'],[.75,'#ffc0de'],[1,'#ffe9c9']]);clouds(16,900,1880,22,.8);clouds(4,150,520,10,.4);const it=new Items();
 Object.entries(FT).forEach(([k,f])=>{const[i,j]=k.split(',').map(Number),l=t-f,warn=t>f-.85&&l<0;if(l>1.3)return;const y=l>0?-14*l*l:0,sh=warn?.05*Math.sin(t*60+i):0;const c=warn&&Math.sin(t*28)>-.3?'#ff3b4a':((i+j)&1?'#ffd95e':'#ff9ed1');it.box([tx(i)+sh,y-.3,tz(j)],[S0-.1,.6,S0-.1],c,{top:shadeH(c)},l>0?-2:-.6)});return it}
const shadeH=h=>'#'+hex(h).map(v=>Math.min(255,Math.round(v+(255-v)*.25)).toString(16).padStart(2,'0')).join('');
function noob(t){const s={x:tx(0),z:tz(1),y:0,yaw:20,mood:'grin',ground:0};
 if(t>W1){const l=t-W1;s.y=l<.18?0:-13*(l-.18)**2;s.mood='scared';s.arms=[-165,-165];s.ground=undefined;s.legs=[20*Math.sin(t*30),-20*Math.sin(t*30)];if(l>1.3&&t<NB)return null}
 if(t>=NB){const u=seg(t,NB,NL);s.x=lerp(tx(0)-.3,tx(1),u);s.z=tz(1);s.y=lerp(-7,0,u)+4*5.2*u*(1-u);s.roll=-720*u;s.mood=t<NL?'scared':'grin';if(t>=NL){s.roll=0;s.ground=0;s.arms=t>NL+1.1?[-160+12*Math.sin(t*12),-160-12*Math.sin(t*12)]:[-10,-10];s.y=t>NL+1.1?.3*Math.abs(Math.sin(t*7)):0;s.yaw=5;s.sq=t<NL+.2?.8:1}}
 return s}
function pro(t){let s={x:tx(3),z:tz(1),y:0,yaw:-15,mood:'grin',ground:0};
 if(t>=6.1){const j=jump(t,6.1,6.65,[3,1],[2,0],2.3);s={...s,...j,flip:j.u<1?-360*ease(j.u):0}}
 if(t>=8.7){const j=jump(t,8.7,9.25,[2,0],[2,1],2.5);s={...s,...j,flip:j.u<1?720*ease(j.u):0}}
 if(t>13.3&&t<PF){s.y=.75*Math.abs(Math.sin((t-13.3)*6.5));s.arms=[-165,-165];if(t>PF-.8){s.y=0;s.mood='scared';s.arms=[-30,-30]}}
 if(t>=PF){const l=t-PF;if(l>1.3)return null;s.y=l<.35?0:-13*(l-.35)**2;s.ground=undefined;s.mood='scared';s.arms=[-165,-165]}
 return s}
const TP=12.6;
function oma(t){let s={x:tx(1),z:tz(0),y:0,yaw:10,mood:'n',ground:0};
 if(t>5.9){const u=seg(t,5.9,6.6);s.z=lerp(tz(0),tz(1),u);if(u<1){s.run=.4;s.phase=t*9}}
 if(t>TP)return null;if(t>TP-.35){s.sq=1+2*seg(t,TP-.35,TP);s.mood='grin'}return s}
const EP={title:'Der Boden verschwindet',music:134,song:3,scenes:[{d:TE,mute:[PF-.8,NL],
 sfx:[[0,'hit'],[.45,'hit'],[2.2,'pop'],[W1-.85,'alarm'],[W1,'crack'],[W1+.2,'fall'],[W2-.85,'alarm'],[6.1,'flip'],[W2,'crack'],[W3-.85,'alarm'],[8.7,'flip'],[W3,'crack'],[9.9,'hit'],[10.1,"pop"],[11.7,'tick'],[11.9,'tick'],[12.1,'tick'],[TP-.35,'magic'],[13.3,'coin'],[PF-.8,'crack'],[PF+.35,'fall'],[NB-.05,'boing'],[NL,'thud'],[NL+.35,'pop'],[NL+1.1,'win']],
 draw(t){const c=ease(seg(t,9.7,10.3)),e=ease(seg(t,NL,NL+.6));setCam({x:lerp(0,.1,c)+(tx(1)-.1)*e,y:1.5+.5*e,dist:18-2.5*c-1.5*e,yaw:(14+5*Math.sin(t*.4))*D,pitch:(27-6*c)*D,cy:1130,shake:[W1,W2,W3,PF,NL].some(a=>t>a&&t<a+.22)?14:0});
  const it=world(t),n=noob(t),p=pro(t),o=oma(t);if(n)it.char('noob',n,n.y<-.5?-2:.6);if(p)it.char('pro',p,p.y<-.5?-2:.6);if(o)it.char('oma',o,.6);it.draw();
  puff([tx(1),1.6,tz(1)],t-TP,['#ffd23f','#fff','#c99bff'],34,4);
  if(t<2.1){txt('DER BODEN',W/2,330,140,'#fff',{k:back(seg(t,-.1,.2)),rot:-2});txt('VERSCHWINDET!',W/2,475,138,'#ff4d5e',{k:back(seg(t,.35,.6)),rot:-2});txt('Wer bleibt übrig?',W/2,620,76,'#fff',{k:back(seg(t,.8,1))})}
  const b=(q,s,a,z,o)=>{if(s&&t>a&&t<z)bubble(q,s.x,s.y+2.75,t-a,{z:s.z,...o})};
  b('Welcher Boden?',n,2.2,W1);if(t>W1+.5&&t<W1+1.7)txt('NOOB IST RAUS',W/2,350,120,'#ff6b78',{k:back(seg(t,W1+.5,W1+.7))});
  b('Zu langsam!',p,6.75,8.4);if(t>9.8&&t<11.4){txt('FINALE',W/2,330,130,'#ffd23f',{k:back(seg(t,9.8,10))});txt('Pro gegen Oma',W/2,460,84,'#fff',{k:back(seg(t,10,10.2))})}
  b('Oh, Kaffeezeit!',o,10.1,11.65);b('/teleport Küche',o,11.65,TP-.05);
  b('ICH HAB GEWONNEN!',p,13.3,PF-.8,{size:54});b('Oh.',p,PF-.7,PF+.4);
  if(t>PF+.9&&t<NB)txt('Und jetzt?',W/2,420,100,'#fff',{k:back(seg(t,PF+.9,PF+1.1))});
  if(t>NL)b('Bin ich Erster?',n,NL+.35,NL+1.3);
  if(t>NL+1.1){txt('NOOB GEWINNT!',W/2,340,126,'#ffd23f',{k:back(seg(t,NL+1.1,NL+1.35))});confetti(t-NL-1.1);if(t>NL+2){txt('Verdient oder',W/2,490,88,'#fff',{k:back(seg(t,NL+2,NL+2.2))});txt('nur Glück?',W/2,600,100,'#19e3ff',{k:back(seg(t,NL+2.15,NL+2.35))})}}
 }}],
 // Stimmen: [Sekunde, Rolle, Text]
 voice:[[0.1, "erzaehler", "Der Boden verschwindet!"], [2.4, "noob", "Welcher Boden?"], [4.45, "erzaehler", "Noob ist raus!"], [6.8, "pro", "Zu langsam!"], [9.3, "erzaehler", "Finale!"], [10.15, "oma", "Oh, Kaffeezeit!"], [11.75, "oma", "Teleport Küche!"], [13.35, "pro", "Ich hab gewonnen!"], [15.0, "pro", "Oh."], [16.6, "erzaehler", "Und jetzt?"], [18.85, "noob", "Bin ich Erster?"], [19.95, "erzaehler", "Noob gewinnt! Verdient, oder nur Glück?"]]};
