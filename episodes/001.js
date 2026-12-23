// Folge 001: Noob vs. Pro vs. Oma im Lava-Parkour
const PL=[{x0:-7,x1:0,y:2,col:'#28c7b7',top:'#4ff0dc'},{x0:2,x1:3.8,y:2.4,col:'#ff4d9e',top:'#ff7fbb'},{x0:5.8,x1:7.6,y:2.8,col:'#19a8ff',top:'#5cc6ff'},{x0:9.6,x1:11.4,y:3.2,col:'#8be04e',top:'#b0f57c'},{x0:13.4,x1:19,y:3.6,col:'#f0b429',top:'#ffd95e',goal:16.2}];
function world(){sky();lava(-GR*13,GR*7);plats(PL);goalSign(PL[4])}
function hero(id,s,gap){const gr=PL.find(p=>s.x>p.x0-.2&&s.x<p.x1+.2);drawChar(id,{...s,ground:s.lava?undefined:(gr&&s.y>=gr.y-.1?gr.y:undefined)});if(s.lava){lava(0,GR,gap[0],gap[1]);lava(GR,GR*7);plats(PL.filter(p=>p.x1<=gap[0]+.01))}}
const follow=(s,o={})=>setCam({x:s.x+1.1,y:Math.max(3.1,s.y*.55+2.2),dist:15.5,...o});
const N1=[{k:'run',d:.75,x:-.35},{k:'jump',d:.3,x:.7,y:2.1,h:.5,mood:'grin'},{k:'sink',d:.6,x:1,y:-2.9,mood:'scared'}];
const N2=[{k:'run',d:.45,x:-.2},{k:'jump',d:.75,x:4.6,y:3.3,h:2.1},{k:'sink',d:.6,x:4.8,y:-2.9,mood:'scared'}];
const N3=[{k:'run',d:.35,x:-.2},{k:'jump',d:.5,x:3.2,y:2.4,h:1.6},{k:'idle',d:.85,yaw:0,arms:[-165,-165]},{k:'run',d:.4,x:2.0,yaw:-20,f:22},{k:'sink',d:.65,x:1.2,y:-2.9,mood:'scared'}];
const PR=[{k:'idle',d:.75,yaw:15},{k:'run',d:.3,x:-.2,yaw:40},{k:'jump',d:.55,x:2.9,y:2.4,h:2,flips:1},{k:'jump',d:.55,x:6.7,y:2.8,h:2.2,flips:-1},{k:'jump',d:.55,x:10.5,y:3.2,h:2.4,flips:2},{k:'jump',d:.3,x:12.4,y:5.2,h:.35}];
const LAG=2.1,PRe=segEnd(PR);
const OM=[{k:'run',d:1.5,x:-.7,f:7,w:.4,mood:'n'},{k:'idle',d:1.5,yaw:10,mood:'n'}];const OMe=segEnd(OM);
const noob=(seg,nr,st,gap)=>({d:segEnd(seg)+.32,sfx:[[0,'pop'],...segSfx(seg,0)],draw(t){const s=track(seg,t,st);follow(s,{shake:s.lava&&s.u>.7&&s.u<1?14:0});world();hero('noob',s,gap);splash(gap[2],t-segEnd(seg)+.2);embers();tag('NOOB','#ff6b78',t+(nr>1?1:0));txt('VERSUCH '+nr,W/2,490,92,'#fff',{k:back(t/.2)});
 if(nr==1)bubble('Voll easy!',s.x,s.y+2.7,s.lava?-1:t-.15);if(nr==112)bubble('GESCHAFFT!',s.x,s.y+2.7,(t>.85&&t<2.05)?t-.85:-1)}});
const EP={title:'NOOB vs PRO vs OMA',music:128,
 mute:[], // wird unten gesetzt
 scenes:[
 {d:2.0,sfx:[[0,'hit'],[.35,'hit'],[.7,'hit'],[1.55,'whoosh']],draw(t){setCam({x:-2.4+ease((t-1.5)/.5)*.8,y:3.7,dist:13.2-t*.5,shake:0});world();
  [['noob',-4.6,0],['pro',-2.6,.35],['oma',-.75,.7]].forEach(([id,x,a])=>{const j=Math.abs(Math.sin(Math.max(0,t-a)*6))*.35*clamp(1.4-(t-a));drawChar(id,{x,y:2+j,ground:2,yaw:12,mood:'grin',arms:id=='oma'?[0,0]:[-150*clamp((t-a)*5),0]})});embers();
  txt('NOOB',250,330,130,'#ff6b78',{k:back((t+.12)/.25),rot:-4});txt('PRO',620,330,130,'#19e3ff',{k:back((t-.3)/.25)*(t>.3),rot:3});txt('OMA?!',W/2,500,190,'#ffd23f',{k:back((t-.65)/.25)*(t>.65),rot:-2});txt('Wer schafft den Lava-Parkour?',W/2,665,64,'#fff',{max:900})}},
 noob(N1,1,{x:-3.6,y:2},[0,2,1]),
 noob(N2,47,{x:-2.6,y:2},[3.8,5.8,4.8]),
 noob(N3,112,{x:-2,y:2},[0,2,1.2]),
 {d:PRe+LAG+1.15,sfx:[[0,'pop'],...segSfx(PR,0),[PRe,'lag'],[PRe+LAG,'fall'],[PRe+LAG+.5,'splash']],mute:[PRe,PRe+LAG+.9],draw(t){let s;const l=t-PRe;
   if(l<0)s=track(PR,t,{x:-1.6,y:2,yaw:15});else{const base=track(PR,PRe,{x:-1.6,y:2});if(l<LAG)s={...base,mood:l>1.1?'scared':'grin',x:base.x+(Math.floor(l*9)%5==0?.09:0)};else{const u=clamp((l-LAG)/.7);s={...base,mood:'scared',lava:1,y:lerp(base.y,-2.9,u*u),arms:[-160,-160]}}}
   follow(s,{dist:l>0?lerp(15.5,12.5,ease(l/.5)):15.5,y:l>0?lerp(5.06,6.5,ease(l/.4)):Math.max(3.1,s.y*.55+2.2),shake:l>LAG+.45&&l<LAG+.8?16:0});world();hero('pro',s,[11.4,13.4]);splash(12.4,l-LAG-.5);embers();
   if(l>0&&l<LAG){g.fillStyle='rgba(20,10,40,.45)';g.fillRect(0,0,W,H);for(let i=0;i<7;i++)if(rnd(i+Math.floor(l*12))>.6){g.fillStyle='rgba(25,227,255,.35)';g.fillRect(0,rnd(i+Math.floor(l*12)+40)*H,W,14)}}
   if(l>0&&l<LAG)drawChar('pro',s);
   tag('PRO','#19e3ff',t);if(l<0)bubble('Schau zu und lern.',s.x,s.y+2.7,t<.95?t-.1:-1);
   if(l>.15&&l<LAG){txt('WLAN WEG',W/2,520,120,'#ff4d5e',{k:back((l-.15)/.2)});g.save();g.translate(800,800);g.rotate(l*7);for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.fillStyle=`rgba(255,255,255,${(i+1)/8})`;g.beginPath();g.arc(56,0,13,0,7);g.fill()}g.restore()}
   if(l>1.15&&l<LAG)bubble('MAMAAA!',s.x,s.y+2.5,l-1.15)}},
 {d:OMe+3.3,sfx:[[0,'pop'],[1.75,'tick'],[2.0,'tick'],[2.25,'tick'],[OMe,'heli'],[OMe+.05,'power']],mute:[1.5,OMe],draw(t){let s;const l=t-OMe;if(l<0)s=track(OM,t,{x:-2.6,y:2,yaw:30});else{const u=ease(l/2.9);s={x:lerp(-.7,14.7,u),y:lerp(2,3.6,u)+Math.sin(Math.PI*clamp(l/2.9))**.6*1.7,yaw:35,mood:'grin',heli:l<2.85,arms:[Math.sin(t*5)*12,-172],legs:[12+8*Math.sin(t*6),-8]}}
   follow(s,{shake:0});world();hero('oma',s);embers();tag('OMA','#c99bff',t);
   if(l<0){bubble('Mal gucken, Kindchen…',s.x,s.y+2.85,t<1.5?t-.2:-1);bubble('/admin fliegen',s.x,s.y+2.85,t-1.65,{size:70})}
   else txt('OMA HAT ADMIN!',W/2,505,104,'#ffd23f',{k:back(l/.25)*(1+.03*Math.sin(l*14)),rot:-2})}},
 {d:3.2,sfx:[[0,'win'],[1.0,'pop']],draw(t){setCam({x:15.6,y:6.5,dist:lerp(14,12.8,ease(t/3)),shake:t<.2?12:0});world();const j=Math.abs(Math.sin(t*7))*.35;drawChar('oma',{x:14.9,y:3.6+j,ground:3.6,yaw:10,mood:'grin',arms:[-160+15*Math.sin(t*14),-10],caneA:0});confetti(t);
   txt('OMA GEWINNT!',W/2,340,128,'#ffd23f',{k:back(t/.25)});if(t>1){txt('Noob, Pro oder Oma:',W/2,510,76,'#fff',{k:back((t-1)/.2)});txt('Wer bist du?',W/2,610,92,'#19e3ff',{k:back((t-1.15)/.2)*(t>1.15)})}}},
 ]};
