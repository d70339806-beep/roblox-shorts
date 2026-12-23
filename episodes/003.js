// Folge 003: Suchbild im Park. Oma ist die Statue, sichtbar ab dem ersten Bild
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const gray=(c)=>(b)=>{b([0,2.58,-.05],[.88,.2,.78],c);b([0,2.3,-.33],[.88,.5,.16],c);b([0,2.82,-.1],[.42,.32,.42],c)};
CHARS.statue={...CHARS.oma,skin:'#b4b8c1',shirt:'#a3a8b2',leg:'#949aa5',arm:'#a3a8b2',shoe:'#8d929d',caneCol:'#8d929d',glassCol:'#7d828d',hat:gray('#bfc3cb'),logo(){}};
const R1=2.2,F1=5.3,R2=7.5,F2=10.8,R3=13.2,F3=18.6,Q=22.6,TE=26;
const NX=-3.9,NZ=1.2,PX=3.7,PZ=2.2,SX=.9,SZ=-3.2,SOH=1.5;
function tree(it,x,z,k,c){it.box([x,1.1*k,z],[.5*k,2.2*k,.5*k],'#8a5a33');it.box([x,2.7*k,z],[2.1*k,1.5*k,1.9*k],c,{},.1);it.box([x,3.8*k,z],[1.3*k,.9*k,1.2*k],shadeHex(c,1.12),{},.15)}
const shadeHex=(h,k)=>'#'+hex(h).map(v=>Math.min(255,Math.round(v*k)).toString(16).padStart(2,'0')).join('');
function bush(it,x,z,k,c,open=0){it.box([x-.55*k-open,.5*k,z],[1*k,1*k,1*k],c,{},.2);it.box([x+.5*k+open,.45*k,z+.1],[1.1*k,.9*k,1*k],shadeHex(c,1.1),{},.25);it.box([x,(open?.45:.62)*k,z+.12+open*.8],[.9*k,(open?.9:1.24)*k,.8*k],shadeHex(c,.93),{},.3)}
function park(t){grad([[0,'#3fa9ff'],[.42,'#c7f0ff'],[.55,'#7fd05a'],[1,'#72c44f']]);clouds(6,120,560,12,.85);
 for(let j=-9;j<(cam.dist>22?9:6);j++)for(let i=-8;i<8;i++)poly([[i*2,0,j*2],[i*2+2,0,j*2],[i*2+2,0,j*2+2],[i*2,0,j*2+2]].map(P),i>=-1&&i<1?'#ecd9a8':((i+j)&1?'#7fd05a':'#72c44f'));
 const it=new Items();
 tree(it,-5.6,-6,1.25,'#3f9d46');tree(it,-2.6,-8,1.1,'#58b04a');tree(it,4.6,-6.5,1.3,'#3f9d46');tree(it,6.9,-2.5,1,'#e58a3a');tree(it,-6.3,-1.5,1,'#e5b03a');tree(it,2.6,-9.5,1.2,'#58b04a');
 bush(it,-3.6,-3.2,1.1,'#4aa84e');bush(it,-.4,3.6,.8,'#4aa84e');
 // Bank
 it.box([-1.9,.55,-1.2],[2,.16,.7],'#b87333');it.box([-1.9,1.05,-1.55],[2,.6,.14],'#b87333');[-2.7,-1.1].forEach(x=>it.box([x,.26,-1.2],[.16,.5,.6],'#4a5663'));
 // Laterne vor dem Noob
 it.box([NX,2.2,NZ+.65],[.2,4.4,.2],'#39424e',{},.3);it.box([NX,4.5,NZ+.65],[.6,.55,.6],'#ffe89a',{top:'#39424e'},.3);
 // Sockel
 it.box([SX,SOH/2,SZ],[1.9,SOH,1.7],'#a9adb7',{top:'#c3c7cf'});it.box([SX,SOH/2,SZ+.87],[1.1,.5,.06],'#d8b24a',{},.6);
 return it}
const EP={title:'Findest du alle drei?',music:112,song:2,scenes:[{d:TE,mute:[F3-.05,Q],
 sfx:[[0,'whoosh'],[.4,'hit'],[R1,'pop'],[R1+1,'tick'],[R1+2,'tick'],[F1,'coin'],[F1+.5,'pop'],[R2,'pop'],[R2+1,'tick'],[R2+2,'tick'],[F2,'crack'],[F2+.1,'coin'],[F2+.5,'pop'],[R3,'hit'],...[1,2,3,4,5].map(i=>[R3+i*.9,'tick']),[F3+.9,'crack'],[F3+1.5,'boom'],[F3+1.5,'magic'],[F3+2.0,'pop'],[Q,'win']],
 draw(t){const z1=ease(seg(t,F1-.1,F1+.35))*(1-ease(seg(t,R2-.4,R2))),z2=ease(seg(t,F2-.1,F2+.35))*(1-ease(seg(t,R3-.4,R3))),z3=ease(seg(t,F3-.1,F3+.7));
  const sum=z1+z2+z3,wx=.25*Math.sin(t*.5);
  setCam({x:wx*(1-sum)+NX*z1+PX*z2+SX*z3,y:2.5*(1-sum)+1.9*z1+1.7*z2+3.0*z3,dist:27*(1-sum)+13*z1+13*z2+(14-1.0*seg(t,Q,TE))*z3,yaw:4*D,pitch:13*D,cy:1130+(z3*20),shake:t>F3+1.5&&t<F3+1.75?16:0});
  const it=park(t),op=.55*back(seg(t,F2,F2+.25))*(t>F2);
  it.char('noob',{x:NX,y:0,z:NZ,yaw:0,ground:0,mood:t>F1+.4?'grin':'n',arms:t>F1+.4?[-20,-20]:[-140,-140],sq:1+.02*Math.sin(t*6)});
  it.char('pro',{x:PX,y:t>F2?.0+.5*Math.abs(Math.sin((t-F2)*5))*clamp(1-(t-F2)):0,sq:t>F2?1:.7,z:PZ-.1,yaw:-10,ground:0,mood:'grin',arms:t>F2?[-150,-150]:[0,0]});
  if(t>F2)bush(it,PX,PZ,1.35,'#4aa84e',op*2.6);else bush(it,PX,PZ,1.35,'#4aa84e');
  const alive=t>F3+1.5;it.char(alive?'oma':'statue',{x:SX,y:SOH+(alive?.25*Math.abs(Math.sin((t-F3-1.5)*6)):0),z:SZ,yaw:t>F3+.9&&!alive?8+3*Math.sin(t*50):8,mood:alive?'grin':(t>F3+.75?'n':'stone'),arms:[-150,-5]},.5);it.draw();
  puff([PX,1,PZ],t-F2,['#4aa84e','#6cc66a','#3f8f46'],26,4);puff([SX,SOH+1.5,SZ+.6],t-F3-1.5,['#b4b8c1','#8d929d','#d5d8de'],40,5);
  if(t<R1){txt('3 HABEN SICH',W/2,330,120,'#fff',{k:back(seg(t,-.1,.2)),rot:-2});txt('VERSTECKT!',W/2,470,150,'#ffd23f',{k:back(seg(t,.3,.55)),rot:-2});txt('Findest du alle?',W/2,620,76,'#fff',{k:back(seg(t,.7,.9))})}
  const rd=(a,b,n,c,l)=>{if(t>a&&t<b){tag(n,c,t-a);txt(l,W/2,480,66,'#fff')}};
  rd(R1,F1,'NOOB','#ff6b78','Wo ist er?');rd(R2,F2,'PRO','#19e3ff','Wo steckt er?');rd(R3,F3,'OMA','#c99bff','Schau genau hin!');
  if(t>R1)countdown(3,seg(t,R1,F1-.1),660);if(t>R2)countdown(3,seg(t,R2,F2-.1),660);if(t>R3)countdown(5,seg(t,R3+.2,F3-.2),660);
  if(t>F1&&t<R2-.3)bubble('Ich bin unsichtbar!',NX,3.0,t-F1-.45,{z:NZ});
  if(t>F2&&t<R3-.3)bubble('Wer hat gepetzt?!',PX,3.1,t-F2-.45,{z:PZ});
  if(t>F3+1.9&&t<Q)bubble('Ich steh hier seit\nSekunde 1!',SX,SOH+2.9,t-F3-1.95,{z:SZ});
  if(t>Q){txt('Oma gefunden?',W/2,340,124,'#ffd23f',{k:back(seg(t,Q,Q+.25))});txt('Ehrlich: JA oder NEIN',W/2,480,80,'#fff',{k:back(seg(t,Q+.5,Q+.7))});confetti(t-Q)}
 }}],
 // Stimmen: [Sekunde, Rolle, Text]
 voice:[[0.1, "erzaehler", "Drei haben sich versteckt!"], [2.4, "erzaehler", "Wo ist der Noob?"], [5.8, "noob", "Ich bin unsichtbar!"], [7.7, "erzaehler", "Wo steckt der Pro?"], [11.3, "pro", "Wer hat gepetzt?"], [13.4, "erzaehler", "Und jetzt Oma. Schau genau hin!"], [20.6, "oma", "Ich steh hier seit Sekunde eins!"], [22.8, "erzaehler", "Oma gefunden? Ja oder nein?"]]};
