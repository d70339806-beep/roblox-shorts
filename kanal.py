import base64,pathlib
from playwright.sync_api import sync_playwright
r=pathlib.Path('.').resolve();E=(r/'engine.js').read_text()
def shot(w,h,js,out):
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page();pg.on('pageerror',lambda e:print('JS',e));pg.goto((r/'page.html').as_uri())
        pg.evaluate(f"c.width={w};c.height={h}");pg.add_script_tag(content=E.replace('W=1080,H=1920',f'W={w},H={h}')+"\nwindow.go=async()=>{await document.fonts.load('900 50px Poppins');"+js+";return cv.toDataURL('image/png')}")
        (r/'kanal'/out).write_bytes(base64.b64decode(pg.evaluate('go()').split(',')[1]));b.close()
shot(1080,1080,"""
const G=g.createRadialGradient(540,500,60,540,540,760);G.addColorStop(0,'#fff0a0');G.addColorStop(.55,'#ffd23f');G.addColorStop(1,'#ff9a1f');g.fillStyle=G;g.fillRect(0,0,W,H);
g.save();g.translate(540,560);g.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(0,0);g.lineTo(-90,-900);g.lineTo(90,-900);g.fill()}g.restore();
time=.012;setCam({x:0,y:2.02,dist:12,yaw:0,pitch:5*D,f:7600,cy:560});
drawChar('oma',{x:0,y:0,yaw:-20,mood:'grin',arms:[0,-8],caneA:0,noCane:true})
""",'Profilbild.png')
shot(2560,1440,"""
time=2;setCam({x:-.1,y:3.2,dist:16.8,yaw:20*D,pitch:13*D,f:2150,cy:740});sky();lava(-GR*13,GR*7);plats([{x0:1.1,x1:7.6,y:2,col:'#28c7b7',top:'#4ff0dc'}]);
[['noob',2.2],['oma',3.95],['pro',5.75]].forEach(([id,x])=>drawChar(id,{x,y:2,ground:2,yaw:8,mood:'grin',arms:id=='oma'?[-150,0]:[0,0]}));embers();
txt('OMA HAT',900,640,170,'#ffffff',{rot:-2,max:760});txt('ADMIN!',900,790,190,'#ffd23f',{rot:-2,max:760});txt('Noob vs. Pro vs. Oma',900,900,54,'#19e3ff',{max:700})
""",'Banner.png')
