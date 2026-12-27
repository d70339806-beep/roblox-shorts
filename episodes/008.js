// Folge 008: Wettangeln. Noob wird vom Fisch gezogen, Pro angelt den Noob, Oma zieht den Stoepsel: der See war eine Badewanne
const seg=(t,a,b)=>clamp((t-a)/(b-a)),es=(t,a,b)=>ease(seg(t,a,b));
const DV=1.95,CUT=2.5,BI=5.0,BU=7.1,LD=8.0,ZI=11.1,PO=13.6,HI=14.4,ZO=17.8,TUB=19.2,CL=21.2,QU=23.65,TE=27;
const say=(s,y,z,c,o)=>txt(s,W/2-20,y,z,c,{max:820,...o}),bub=(s,x,y,t,o={})=>bubble(s,x,y,t,{r:124,...o});
const NX=-2.75,PX=0,OX=2.75,PY=.7,FL=-5,WX=1.6,WZ=5.2,G8=.85; // Plaetze, Steghoehe, Wannenboden, Abfluss, Kachelgroesse
const lvl=t=>t<PO+.9?0:FL*seg(t,PO+.9,CL+.2)**1.15;
const zoom=t=>es(t,ZO,TUB)*(1-es(t,CL,CL+.7));
const swirl=t=>es(t,PO+.3,PO+2);
// ---- Wasser: jede Reihe einzeln, damit Figuren richtig eintauchen
function wy(x,z,t,l,w){let y=l+.07*Math.sin(x*1.3+t*2.4)+.06*Math.sin(z*1.7-t*2);if(w){const r=Math.hypot(x-WX,z-WZ);y-=1.3*w*Math.exp(-r*r/5)}return Math.max(FL-.01,y)}
function water(it,t,off=0){const l=lvl(t);if(l<=FL+.05)return;const w=swirl(t);
 for(let j=-25;j<14;j++)it.add([0,l-.3,(j+.5)*G8],()=>{for(let i=-11;i<11;i++){const a=i*G8*.97,b=a+G8*.97,c=j*G8,d=c+G8,q=[[a,c],[b,c],[b,d],[a,d]].map(([x,z])=>P([x,wy(x,z,t,l,w),z]));if(q.some(p=>p[2]<=1.2))continue;
  const jj=j-Math.floor(off/G8),mx=a+.4,mz=c+.4,r=Math.hypot(mx-WX,mz-WZ);let k=.5+.5*Math.sin(i*1.6+jj*2.1+t*2+Math.sin(jj*.7+t)*1.4);k=k*k;
  if(w)k=lerp(k,.5+.5*Math.sin(3*Math.atan2(mz-WZ,mx-WX)+r*1.9-t*11),w*Math.exp(-r/6));
  const A=[8,140,122],B=[92,236,190];poly(q,`rgb(${A.map((v,n)=>Math.round(lerp(v,B[n],k*.85))).join()})`)}})}
function arms(t){const w=swirl(t),l=lvl(t);if(w<=0||l<=FL+.3)return;g.lineCap='round';for(let a=0;a<4;a++)for(let i=0;i<26;i++){const f=u=>{const r=.35+u*.17,th=a*1.571+u*.24-t*6.5,x=WX+r*Math.cos(th),z=WZ+r*Math.sin(th);return P([x,wy(x,z,t,l,w)+.05,z])},p=f(i),q=f(i+1);if(p[2]<1.5||q[2]<1.5)continue;g.strokeStyle=`rgba(235,255,248,${w*.9*(1-i/26)})`;g.lineWidth=cam.f/p[2]*.17*(1-i/30);g.beginPath();g.moveTo(p[0],p[1]);g.lineTo(q[0],q[1]);g.stroke()}
 const q=[];for(let i=0;i<12;i++)q.push(P([WX+.4*Math.cos(i/12*6.283),wy(WX,WZ,t,l,w)+.04,WZ-.4*Math.sin(i/12*6.283)]));if(q.every(p=>p[2]>1.5)&&w>.4)poly(q,'#06493f');g.lineCap='butt'}
// ---- Badezimmer und Wanne
const quad=(q,c)=>{const p=q.map(P);if(p.some(v=>v[2]<=1))return;poly(p,c)};
function bath(t,z){grad([[0,'#ff9f4a'],[.3,'#ffc766'],[.6,'#fff0b8'],[1,'#fff7dc']]);
 if(z>0){g.save();g.globalAlpha=Math.min(1,z*1.5);
  for(let x=-24;x<24;x+=3)for(let y=-9;y<33;y+=3)quad([[x+.1,y+.1,-27],[x+2.9,y+.1,-27],[x+2.9,y+2.9,-27],[x+.1,y+2.9,-27]],((x+y)/3)%5==0?'#ff9d5c':((x*7+y*3)%4==0?'#ffd98f':'#ffcf78'));
  for(let x=-24;x<24;x+=4)for(let q=-27;q<21;q+=4)quad([[x,-9,q],[x+4,-9,q],[x+4,-9,q+4],[x,-9,q+4]],((x+q+27)/4)&1?'#5b7fd6':'#e9efff');
  // Handtuch, Vorleger
  box(I(),[-14.5,9,-26],[7,.5,.6],'#c8ccd8');box(I(),[-14.5,5.6,-25.8],[5.4,7,.5],'#ff6fa5',{face:()=>{R(0,70,100,8,'#fff');R(0,82,100,5,'#fff')}});
  g.restore()}
 // Wannenraender hinten und seitlich (von nahem wirken sie wie weisse Klippen)
 quad([[-9.5,FL,-21.5],[9.5,FL,-21.5],[9.5,1.8,-21.5],[-9.5,1.8,-21.5]],'#dfe6f2');
 quad([[-9.5,FL,-21.5],[-9.5,FL,12],[-9.5,1.8,12],[-9.5,1.8,-21.5]],'#cfd8ea');quad([[9.5,FL,12],[9.5,FL,-21.5],[9.5,1.8,-21.5],[9.5,1.8,12]],'#eef2fa');
 for(let i=-10;i<10;i++)for(let j=-22;j<12;j+=2)quad([[i*.95,FL,j],[i*.95+.95,FL,j],[i*.95+.95,FL,j+2],[i*.95,FL,j+2]],(i+j/2)&1?'#dfe7f5':'#eaf0fa');
 quad([[-11.2,1.8,-23.5],[11.2,1.8,-23.5],[11.2,1.8,-21.5],[-11.2,1.8,-21.5]],'#ffffff');
 if(z>0){[-1,1].forEach(s=>quad([[s*9.5,1.8,-21.5],[s*11.2,1.8,-21.5],[s*11.2,1.8,12],[s*9.5,1.8,12]],'#ffffff'));
  // Wasserhahn, Seife, Schaumbad
  const c='#c3cad8',h='#f3f6fc';box(I(),[0,2.4,-22.5],[6.5,1.2,1.6],c,{top:h});box(I(),[0,5.4,-22.5],[1.7,5.5,1.5],c,{top:h});box(I(),[0,8.2,-20.6],[1.7,1.5,5.4],c,{top:h});box(I(),[0,7.1,-18.5],[1.4,1.2,1.3],'#a9b2c4');
  [[-2.9,'#ff4d5e'],[2.9,'#3f8cff']].forEach(([x,k])=>{box(I(),[x,3.7,-22.5],[.7,1.5,.7],c);box(I(),[x,4.6,-22.5],[2.3,.6,.7],k);box(I(),[x,4.6,-22.5],[.7,.62,2.3],k)});
  const u=(t*1.3)%1;if(t>ZO)box(I(),[0,6.4-9*u*u,-18.5],[.35,.6,.35],'#7fe0ff');
  box(I(),[7.6,2.4,-22.4],[2.7,1.1,1.6],'#ff9ecb',{top:'#ffc4e0'});box(I(),[-7.6,4.6,-22.4],[2.2,5.4,1.5],'#8b5cf0',{face:()=>{R(10,32,80,40,'#fff');g.fillStyle='#8b5cf0';g.textAlign='center';g.save();g.scale(1,.55);g.font='900 26px Poppins';g.fillText('BAD',50,104);g.restore()}});box(I(),[-7.6,7.8,-22.4],[1.1,1,1],'#ffd23f')}}
function front(z){ // vordere Wannenwand, nur wenn die Kamera davor steht
 if(z<.35)return;quad([[-11.2,1.8,12],[11.2,1.8,12],[11.2,1.8,13.8],[-11.2,1.8,13.8]],'#ffffff');quad([[-11.2,-7.4,13.8],[11.2,-7.4,13.8],[11.2,1.8,13.8],[-11.2,1.8,13.8]],'#dfe5f1');
 [-1,1].forEach(s=>box(I(),[s*8.6,-8,13],[2.2,2,2],'#ffc53a'))}
function fog(z){const a=1-clamp(z*1.6);if(a<=0)return;const y=P([0,0,-21])[1],G=g.createLinearGradient(0,y-620,0,y+130);[[0,0],[.45,.55],[.8,.95],[1,0]].forEach(([p,v])=>G.addColorStop(p,`rgba(255,244,206,${v*a})`));g.fillStyle=G;g.fillRect(0,y-620,W,750);
 for(let i=0;i<12;i++){const s=60+rnd(i)*80,x=((rnd(i+3)*1400+time*(12+20*rnd(i+7)))%1400)-160;g.fillStyle=`rgba(255,255,240,${.4*a})`;[[0,0,2.6,.55],[.6,-.4,1.3,.5]].forEach(([dx,dy,w,h])=>g.fillRect(x+dx*s,y-90-rnd(i+5)*260+dy*s,w*s,h*s))}}
function duck(it,t){const l=Math.max(lvl(t),FL)+.1*Math.sin(t*1.8),x=-2.9+.3*Math.sin(t*.5),z=-14;it.add([x,0,z],()=>{const m=chain(T(x,l,z),RY((12+6*Math.sin(t*.7))*D),RZ(3*Math.sin(t*1.8)*D));box(m,[0,.9,0],[2.6,1.8,3.4],'#ffd000');box(m,[0,2.0,-1.7],[1.4,.8,.8],'#ffc000');box(m,[0,2.7,.8],[1.8,1.8,1.8],'#ffdc2e');box(m,[0,2.5,2.0],[1.1,.45,.8],'#ff7a1f');[-1,1].forEach(s=>box(m,[s*.5,3.0,1.72],[.3,.42,.06],'#20222e'))},1)}
// ---- Steg
function pier(it,t,oz=0){const l=lvl(t),b=4.2;[[-3.7,2],[3.7,2],[-3.7,-1.2],[3.7,-1.2]].forEach(([x,z])=>it.box([x,(l+PY+.5)/2-.1,z+oz],[.42,PY+.7-l,.42],'#7a4526',{top:'#fff'},z>0?1.2:.2));
 it.add([0,.5,oz],()=>{for(let i=0;i<9;i++)box(I(),[-4+i,PY-.13,.5+oz],[.95,.26,4],i&1?'#c9803f':'#b56f33',{top:i&1?'#e8a55c':'#d9934b'})},b);
 it.add([0,.5,oz-1],()=>{box(I(),[-4.0,PY+.4,-.9+oz],[.7,.8,.7],'#ff5a4a',{top:'#7fe0ff'})},b+.1)}
// ---- Der Fisch: eigenes Design, orange mit Zornesbrauen
function fish(m,t,mouth=.4){const o='#ff7a2b',p='#ffb347';box(m,[0,.95,-1.5],[1.5,1.6,1.4],o);const w=Math.sin(t*16)*.5,tl=chain(m,T(0,1,-2.1),RY(w));box(tl,[0,0,-.4],[.5,.8,.8],p);box(tl,[0,.65,-1],[.3,1.1,.8],'#e8432e');box(tl,[0,-.5,-1],[.3,.9,.8],'#e8432e');
 box(m,[0,2.1,-.6],[.28,.9,1.7],'#e8432e');[-1,1].forEach(s=>box(chain(m,T(s*1.1,.7,-.3),RZ(s*(.5+.4*Math.sin(t*14)))),[s*.4,0,0],[1,.2,.8],'#e8432e'));
 box(m,[0,1,0],[2.1,2,2],o,{top:'#ff9340',face:()=>{R(0,60,100,40,p);[24,76].forEach((x,i)=>{R(x-13,22,26,26,'#fff');R(x-3+(i?-4:4),30,10,16,'#20222e')});g.strokeStyle='#7a2a10';g.lineWidth=8;g.beginPath();g.moveTo(8,12);g.lineTo(38,24);g.moveTo(92,12);g.lineTo(62,24);g.stroke();
  const h=8+26*mouth;R(22,62,56,h,'#5a1020');for(let i=0;i<4;i++){R(25+i*13.5,62,9,7,'#fff')}}})}
// ---- Angeln
function curve(A,B,C,w,col){g.lineCap='round';const q=[];for(let i=0;i<=14;i++){const u=i/14;q.push(P([0,1,2].map(k=>(1-u)**2*A[k]+2*u*(1-u)*B[k]+u*u*C[k])))}for(let i=0;i<14;i++){g.strokeStyle=col;g.lineWidth=Math.max(3,cam.f/q[i][2]*w*(1-.55*i/14));g.beginPath();g.moveTo(q[i][0],q[i][1]);g.lineTo(q[i+1][0],q[i+1][1]);g.stroke()}g.lineCap='butt'}
function rod(it,h,tip,bend,end,col,lcol,lw){it.add([h[0],1,h[2]+1.5],()=>{const mid=[lerp(h[0],tip[0],.45),lerp(h[1],tip[1],.45)+bend+.5,lerp(h[2],tip[2],.45)];if(end)curve(tip,[lerp(tip[0],end[0],.5),lerp(tip[1],end[1],.5),lerp(tip[2],end[2],.5)],end,lw,lcol);curve(h,mid,tip,.13,col)},5)}
function shoe(m){box(m,[0,.16,0],[.42,.32,1],'#f4f4fa');box(m,[0,.5,-.26],[.42,.5,.46],'#f4f4fa',{top:'#20222e'});box(m,[0,.03,0],[.46,.1,1.04],'#19e3ff')}
function board(t){if(t<CUT)return;const k=back(seg(t,CUT,CUT+.3)),c=[['NOOB','#ff4d5e',t>9.0?'1 SCHUH':'?',9.0],['PRO','#19e3ff',t>LD?'1 NOOB':'?',LD],['OMA','#c08bff',t>19.6?'1 SEE!':t>15?'1 STÖPSEL':'?',t>19.6?19.6:15]];
 g.save();g.translate(W/2-20,300);g.scale(k,k);g.fillStyle='#1a0b33';g.beginPath();g.roundRect(-430,-74,860,156,34);g.fill();
 c.forEach(([n,col,v,a],i)=>{const x=-284+i*284,p=t>a?1+.25*Math.exp(-(t-a)*6):1;g.fillStyle=col;g.beginPath();g.roundRect(x-134,-62,268,56,22);g.fill();g.fillStyle='#1a0b33';g.font='900 44px Poppins';g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,-32);g.save();g.translate(x,40);g.scale(p,p);g.fillStyle=v=='1 SEE!'?'#ffd23f':'#fff';g.font=`900 ${v.length>8?40:50}px Poppins`;g.fillText(v,0,0);g.restore()});g.restore()}
function spray(x,z,t,n=26,w=1,h=1){for(let i=0;i<n;i++){const u=(t*2.2+rnd(i))%1,s=i&1?1:-1,p=P([x+s*((h<1?.75:.3)+u*2.4*rnd(i+3))*w,(1.2+2.2*rnd(i+6))*4*u*(1-u)*.55*h,z-u*2.5]),k=cam.f/p[2]*(.07+.15*rnd(i+9))*(1-u*.6);g.fillStyle=i%3?'#ffffff':'#aef5dd';g.fillRect(p[0]-k,p[1]-k,2*k,2*k)}}
// ---- Einstieg: Wasserski hinter dem Fisch
function hook(t){const run=9*t,dv=seg(t,DV,DV+.3);setCam({x:-.35,z:0,y:lerp(1.75,1.9,seg(t,0,2)),dist:lerp(8.6,9.4,seg(t,0,1.6)),yaw:-24*D,pitch:12*D,cy:985,shake:t>DV+.22?20:7});
 bath(t,0);const it=new Items();water(it,t,-run);it.add([0,0,-13],()=>fog(0));
 const oz=-7-3.2*t;pier(it,t,oz);[['pro',-.6],['oma',2]].forEach(([c,x])=>it.char(c,{x,y:PY,z:oz+.6,yaw:0,mood:c=='pro'?'scared':'grin',arms:[-150+25*Math.sin(t*14),-150-25*Math.sin(t*14)],noCane:true},4.4));
 const hop=.28*Math.abs(Math.sin(t*9)),n={x:-.75+.35*Math.sin(t*6),y:.05+hop,z:-.3,yaw:-14+8*Math.sin(t*7),mood:'scared',flip:-24+7*Math.sin(t*9),roll:9*Math.sin(t*6),arms:[-86,-86],legs:[-14,-26],spread:-14};
 if(dv>0){n.flip=lerp(-24,80,ease(dv));n.y=lerp(.1,-.9,dv*dv)+.9*Math.sin(Math.PI*dv);n.z=lerp(-.3,1.2,dv)}
 const f={x:1.0+.3*Math.sin(t*5),y:-.42+.42*Math.sin(t*8+.6)-(dv>0?3.2*dv*dv:0),z:2.7};
 if(t<DV+.3)it.add([f.x,0,f.z],()=>fish(chain(T(f.x,f.y,f.z),RY((-18+10*Math.sin(t*5))*D),RX((-10+12*Math.sin(t*8+1)+50*dv)*D),S(.78,.78,.78)),t,.5+.5*Math.sin(t*11)),.9);
 if(t<DV+.33)it.char('noob',n,.7);
 it.add([0,0,0],()=>spray(n.x,n.z+.3,t,30,1.1,.55),1.4);it.add([0,0,f.z],()=>spray(f.x,f.z-.2,t+.4,18,1.3,.6),.2);
 if(dv<1){const h=[n.x,n.y+1.74,n.z+.62];it.add([h[0],0,h[2]],()=>{curve([h[0],h[1]+.0,h[2]],[lerp(h[0],f.x,.5),1.25,1.6],[f.x,f.y+1.3,f.z],.05,'#fff');curve([h[0]-.45,h[1],h[2]],[h[0],h[1]+.03,h[2]],[h[0]+.45,h[1],h[2]],.13,'#ffd23f')},3)}
 it.draw();puff([-.4,.2,.9],t-DV-.2,['#fff','#aef5dd','#5cecbe'],46,8);
 say('LASS LOS, NOOB!',330,128,'#ffd23f',{k:t<.12?1.12-t:1,rot:-3});
 if(t>1.35&&t<DV+.1)bub('Niemals!',n.x-.2,3.05,t-1.35,{z:n.z})}
// ---- Hauptteil auf dem Steg
const hand=(s,a)=>[s.x+.5,s.y+1.5-.62*Math.cos(a*D),(s.z||0)+.62*Math.sin(-a*D)+.1];
function main(t){const z=zoom(t),dz=es(t,ZO,TUB),fin=es(t,CL,CL+.7);
 const c={x:0,y:2.1,z:0,dist:15.8,pitch:10,yaw:3*Math.sin(t*.5),cy:1180},mv=(q,u)=>{for(const k in q)c[k]=lerp(c[k],q[k],u)};
 if(t<ZO){mv({x:.35,y:1.9,dist:13.2,yaw:9},es(t,BI,BI+.5)*(1-es(t,BU-.15,BU+.15)));mv({x:-1.2,dist:13.4,yaw:-6},es(t,LD+.2,LD+.7)*(1-es(t,ZI-.3,ZI+.1)));mv({x:1.9,y:1.9,dist:12.6,yaw:-9},es(t,ZI-.3,ZI+.2)*(1-es(t,PO-.05,PO+.3)));mv({y:1.6,z:1,dist:18.5,pitch:21},es(t,HI+1.9,HI+2.7))}
 else if(z>0&&t<CL)mv({y:1.6,z:1,dist:18.5,pitch:21},1-z);
 mv({x:0,y:-1.2,z:-5,dist:47,pitch:37,yaw:0,cy:1130},z);if(t>=CL)mv({x:.4,y:1.9,z:0,dist:15.6,pitch:14,yaw:-4+2*Math.sin(t)},fin);
 const pull=t>ZI&&t<PO;setCam({...c,yaw:c.yaw*D,pitch:c.pitch*D,shake:[BU,LD,HI].some(a=>t>a&&t<a+.2)||t>PO&&t<PO+.35?16:pull?3+7*seg(t,ZI+.8,PO):t>BI+1.3&&t<BU?6:0});
 bath(t,dz);const it=new Items();water(it,t);duck(it,t);it.add([0,0,-16.5],()=>fog(dz));pier(it,t);
 // Abfluss
 if(t>PO)it.add([WX,FL,WZ],()=>{[[.95,'#aab4c8'],[.62,'#20222e']].forEach(([r,k])=>{const q=[];for(let i=0;i<14;i++)q.push(P([WX+r*Math.cos(i/14*6.283),FL+.02,WZ-r*Math.sin(i/14*6.283)]));if(q.every(p=>p[2]>1))poly(q,k)})},-8);
 it.add([WX,0,WZ+3.4],()=>arms(t),0);
 // Pro
 const p={x:PX,y:PY,z:.3,yaw:6,mood:'grin',arms:[-20,-70],bare:0,ground:PY};
 if(t>BI&&t<BU){const s=seg(t,BI,BU);p.arms=[-75,-80-14*Math.sin(t*22)*s];p.flip=-16*s;p.mood=t>BI+1.4?'scared':'grin';p.yaw=8+5*Math.sin(t*20)*s}
 if(t>=BU){p.arms=t<BU+.9?[-150,-160]:[-10,-20];p.flip=t<BU+.5?-14*(1-seg(t,BU,BU+.5)):0;p.mood='grin'}
 if(t>9.0){p.mood='n';p.yaw=-40;if(t>9.85&&t<11){p.arms=[-10,-95];p.legs=[-42,0]}}
 if(t>ZI)p.yaw=34;if(t>PO-1)p.mood='scared';if(t>HI){p.mood='x';p.sq=1-.28*Math.exp(-(t-HI)*6);p.yaw=10;p.arms=[-10,-10]}if(t>HI+2.2){p.mood='scared';p.arms=[-60,-60]}
 if(t>CL)p.yaw=20;
 // Oma
 const o={x:OX,y:PY,z:.3,yaw:-8,mood:'n',arms:[-20,-70],noCane:true,ground:PY};
 if(pull){const s=seg(t,ZI+.5,PO);o.arms=[-20,-75-10*Math.sin(t*20)*s];o.yaw=-8+4*Math.sin(t*15)*s;o.mood='grin'}
 if(t>=PO){o.arms=t<PO+.8?[-20,-165]:[-10,-20];o.flip=t<PO+.8?-10:0;o.yaw=-14;if(t>17)o.mood='grin'}
 if(t>CL){o.mood='n';o.yaw=-14;o.arms=[-10,t>21.9&&t<23.4?-120+14*Math.sin(t*12):-20]}
 // Noob
 let n=null;const m=[.4,.0,5];
 if(t>=BU){n={x:NX,y:PY,z:.3,yaw:12,mood:'grin',arms:[-10,-10],ground:PY};if(t<LD){const u=seg(t,BU,LD);n.x=lerp(m[0],NX,u);n.z=lerp(m[2],.3,u);n.y=lerp(-1.6,PY,u)+4*3.6*u*(1-u);n.flip=-720*u;n.mood='scared';n.arms=[-160,-160];n.ground=undefined}
  else{n.sq=1-.3*Math.exp(-(t-LD)*6);if(t<8.6){n.mood='x'}else if(t<ZI){n.arms=[-10,-165+10*Math.sin(t*12)];n.y+=.2*Math.abs(Math.sin(t*7));n.ground=PY}
   if(t>ZI){n.yaw=30}if(t>PO){n.mood='scared'}if(t>16.4&&t<ZO+.4){n.arms=[-160+22*Math.sin(t*26),-160-22*Math.sin(t*26)];n.yaw=10+20*Math.sin(t*9);n.y=PY+.25*Math.abs(Math.sin(t*12))}if(t>CL){n.yaw=24;n.mood='scared'}}}
 [['pro',p],['oma',o]].forEach(([k,s])=>it.char(k,s,5));if(n)it.char('noob',n,t<BU+.35?.6:5);
 // Schuh aus dem See
 if(n&&t>BU){const h=t<LD?null:n;if(t<10.9&&h&&t>8.6)it.add([n.x,1,n.z],()=>shoe(chain(T(n.x+.62,n.y+2.35,n.z+.1),RZ(.15*Math.sin(t*12)),S(1.25,1.25,1.25))),6);else if(t<=8.6)it.add([n.x,1,n.z],()=>{const u=seg(t,BU,LD+.35);shoe(chain(T(n.x+.62,(t<LD?n.y+2.6:lerp(4.2,3.1,seg(t,LD,8.6))),n.z+.2),RX(t*9),S(1.25,1.25,1.25)))},t<BU+.35?.7:6)}
 // Angel Pro
 {const pl=seg(t,BI+.2,BU);let tip=[.35,lerp(3.0,1.7+.25*Math.sin(t*24)*pl,pl),3.4],end=[m[0]+.8*Math.sin(t*6)*seg(t,BI,BI+.5)*(1-seg(t,BU-.6,BU)),0,m[2]],b=.4+.9*pl;if(t>=BU){const u=seg(t,BU,BU+.25);tip=[lerp(.35,.9,u),lerp(1.7,5.1,u),lerp(3.4,.4,u)];end=t<LD&&n?[n.x,n.y+1.6,n.z]:null;b=0}
  if(t<LD+.3)rod(it,hand(p,p.arms[1]),tip,b,end,'#19e3ff','#fff',.03);if(t<BU){const u=t>BI?.25*Math.sin(t*20):.06*Math.sin(t*3);it.box([end[0],.1+u,end[2]],[.34,.34,.34],'#ff4d5e',{top:'#fff'},.6)}
  if(t>BI&&t<BU)it.add([end[0],0,end[2]],()=>spray(end[0],end[2],t,14,.5),.8)}
 // Oma angelt mit Gehstock und Wolle
 {const pl=seg(t,ZI+.1,PO);let tip=[2.6,lerp(2.6,1.2+.2*Math.sin(t*26)*pl,pl),3.0],b=.05+.45*pl,end=[WX+.6,0,WZ];
  if(t<PO)rod(it,hand(o,o.arms[1]),tip,b,end,'#a5622e','#ff5fa8',.05);else if(t<CL)rod(it,hand(o,o.arms[1]),[t<PO+.8?3.3:2.9,t<PO+.8?5.2:3.0,t<PO+.8?.4:2.4],0,null,'#a5622e','#ff5fa8',.05);
  if(t>=CL)rod(it,hand(o,o.arms[1]),[o.x+1.0,PY+.1,1.6],0,null,'#a5622e');
  if(pull&&t>ZI+.2)it.add([end[0],0,end[2]],()=>spray(end[0],end[2],t,10+18*pl|0,.5+.5*pl),.8);
  if(!pull&&t<ZI)it.add(end,()=>{},0)}
 // Stoepsel fliegt und landet auf Pro
 if(t>PO){const u=seg(t,PO,HI),l=t-HI,sl=seg(t,CL-.4,CL);let q=[lerp(WX+.6,p.x,u),lerp(-.4,PY+2.62,u)+4*2.9*u*(1-u),lerp(WZ,p.z,u)];if(l>0)q[1]=PY+2.5*p_sq(p)+.12;
  if(sl<1)it.add([q[0],1,q[2]],()=>{const mm=chain(T(...q),RX(u<1?u*12.57:0),RZ(l>0?.12*Math.sin(l*16)*Math.exp(-l*2):0));cyl(mm,[0,.1,0],.98,.42,'#20222e',{top:'#4a4e60'});cyl(mm,[0,.38,0],.6,.24,'#33374a',{top:'#5a5f74'});for(let i=0;i<9;i++){const a=u<1?[0,.6+i*.3,-.0+.2*Math.sin(i+t*20)]:[.3+i*.13,.6-Math.max(0,i-3)*.3-.02*i*i*.4,.85+.02*i];box(mm,a,[.2,.2,.2],i&1?'#e8ecf5':'#aeb6c8')}},7)}
 // Der Fisch schmollt am Ende hinter ihnen
 if(t>17.6){const g0=t<CL+.2?FL:FL,h=t>CL+.45?Math.abs(Math.sin((t-CL-.45)*2.6)):0,fx=t<CL+.2?3.6:-1.35;it.add([fx,0,-4],()=>fish(chain(T(fx,Math.max(lvl(t)-1.5,g0)+(t>CL+.2?8.0*h**.8:.5*Math.abs(Math.sin(t*9))),-4.2),RY((t>CL+.2?6:-20)*D),RZ((t>CL+.2?5*Math.sin(t*6):70)*D),S(1.15,1.15,1.15)),t,.5+.5*Math.sin(t*9)),t>CL+.2?1:-1)}
 it.draw();front(z);
 puff([m[0],.2,m[2]],t-BU,['#fff','#aef5dd','#5cecbe'],50,7);puff([NX,PY,.6],t-LD,['#fff','#aef5dd','#e8a55c'],24,5);puff([WX+.6,.2,WZ],t-PO,['#fff','#aef5dd','#5cecbe','#ff5fa8'],60,9);puff([p.x,PY+2.9,.5],t-HI,['#ffd23f','#fff'],18,4);
 // Duschhaube und Buerste fuer Oma
 board(t);
 const B=(s,q,a,e,o_)=>{if(q&&t>a&&t<e)bub(s,q.x,q.y+2.75,t-a,{z:q.z,...o_})};
 if(t<BI-.02){say('WER FÄNGT',482,106,'#fff',{k:back(seg(t,CUT+.05,CUT+.3)),rot:-2});say('AM MEISTEN?',600,116,'#ffd23f',{k:back(seg(t,CUT+.25,CUT+.5)),rot:-2});if(t>4.15)say('Tipp jetzt!',702,76,'#fff',{k:back(seg(t,4.15,4.35))})}
 B('Ich spüre\nwas Großes!',p,BI+.05,BU-.1);if(t>BU+.3&&t<8.6)say('PRO FÄNGT: NOOB',490,104,'#19e3ff',{k:back(seg(t,BU+.3,BU+.55)),rot:-2});
 B('Und ich\neinen Schuh!',{...(n||p),y:PY+.75},8.65,9.8);B('Das ist\nmeiner!',{...p,x:p.x+.75},9.85,ZI-.1);B('Huch, da\nzieht was!',o,ZI+.05,PO-.15);
 B('Nanu, ein\nStöpsel?',o,HI+.25,16.5);B('Der See\nläuft aus!',n,16.55,ZO+.1);
 if(t>18.85&&t<CL)[['DAS WAR NIE',480,'#fff'],['EIN SEE.',600,'#ffd23f']].forEach(([s,y,c],i)=>say(s,y,112,c,{k:back(seg(t,18.85+i*.35,19.1+i*.35)),rot:-2}));
 B('Ich wollte\ndoch baden!',o,CL+.75,QU-.05);
 if(t>QU){say('WER HAT GEWONNEN?',480,104,'#ffd23f',{k:back(seg(t,QU,QU+.25)),rot:-2});say('Noob, Pro oder Oma?',600,88,'#fff',{k:back(seg(t,QU+1.1,QU+1.35))})}}
const p_sq=p=>p.sq||1;
const EP={title:'Wer fängt am meisten?',music:116,song:7,scenes:[{d:TE,mute:[PO-.1,HI+.3],
 sfx:[[0,'gischt'],[0,'splash'],[.7,'boing'],[1.3,'boing'],[DV,'whoosh'],[DV+.22,'splash'],[CUT,'hit'],[4.15,'pop'],[BI,'tick'],[BI+.2,'tick'],[BI+1.35,'kurbel'],[BU,'splash'],[BU+.05,'flip'],[LD,'thud'],[LD+.05,'coin'],[9.0,'coin'],[ZI,'tick'],[ZI+.2,'tick'],[ZI+1.9,'kurbel'],[PO,'plopp'],[PO+.1,'splash'],[HI,'tock'],[HI+.03,'boing'],[15.0,'coin'],[15.4,'gurgel'],[ZO,'whoosh'],[18.6,'gurgel'],[19.6,'power'],[CL,'whoosh'],[CL+.45,'boing'],[CL+1.66,'boing'],[QU,'win']],
 draw(t){cam.z=0;t<CUT?hook(t):main(t)}}],
 voice:[[.05,'erzaehler','Lass los, Noob!'],[1.38,'noob','Niemals!'],[CUT+.02,'erzaehler','Wer fängt am meisten? Tipp jetzt!'],[BI+.1,'pro','Ich spüre was Großes!'],[BU+.35,'erzaehler','Pro fängt einen Noob!'],[8.7,'noob','Und ich einen Schuh!'],[9.9,'pro','Das ist meiner!'],[ZI+.1,'oma','Huch, da zieht was!'],[HI+.28,'oma','Nanu, ein Stöpsel?'],[16.6,'noob','Der See läuft aus!'],[18.9,'erzaehler','Das war nie ein See.'],[CL+.8,'oma','Ich wollte doch baden!'],[QU+.05,'erzaehler','Wer hat gewonnen? Noob, Pro oder Oma?']]};
