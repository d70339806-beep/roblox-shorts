"""Musik + Effekte aus out/<ep>.json (eigene Synthese, lizenzfrei)"""
import sys,json,pathlib,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
SR=44100;root=pathlib.Path(__file__).parent;ep=sys.argv[1];m=json.load(open(root/f'out/{ep}.json'))
N=int(m['total']*SR);R=np.random.default_rng(int(''.join(filter(str.isdigit,ep)) or 1))
tt=lambda d:np.arange(int(d*SR))/SR
def sw(f0,f1,d,shape='sq',dec=6):
    t=tt(d);f=f0*(f1/f0)**(t/d);p=np.cumsum(f)/SR
    w={'sq':np.tanh(3*np.sin(2*np.pi*p)),'sin':np.sin(2*np.pi*p),'saw':2*(p%1)-1}[shape];return w*np.exp(-dec*t/d)*np.minimum(1,t/.004)
def nz(d,lo,hi,dec=5):
    x=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),R.standard_normal(int(d*SR)));t=tt(d)[:len(x)];return x/np.abs(x).max()*np.exp(-dec*t/d)*np.minimum(1,t/.004)
def seq(fs,d,shape='sq',g=1):return np.concatenate([sw(f,f,d,shape,3) for f in fs])*g
def mix(*a):
    o=np.zeros(max(map(len,a)));[o.__setitem__(slice(0,len(x)),o[:len(x)]+x) for x in a];return o
def heli():
    t=tt(3.0);e=np.minimum(1,t/.2)*np.clip((3-t)/.4,0,1);n=sosfilt(butter(2,[90,900],'band',fs=SR,output='sos'),R.standard_normal(len(t)));return n/np.abs(n).max()*(.35+.65*np.maximum(0,np.sin(2*np.pi*9*t))**2)*e
FX={'hit':lambda:.7*mix(sw(170,45,.28,'sin',5),.5*nz(.12,800,6000)),'pop':lambda:.4*sw(420,950,.1,'sin',3),'whoosh':lambda:.45*nz(.45,400,5000,2)*np.sin(np.pi*tt(.45)/.45),
'jump':lambda:.3*sw(260,720,.2),'flip':lambda:.28*mix(sw(300,1100,.32),.5*nz(.3,900,7000)),'fall':lambda:.32*sw(900,130,.5,'sq',1.5),
'splash':lambda:.75*mix(nz(.7,200,3500,5),.6*sw(140,40,.4,'sin',4)),'lag':lambda:.4*mix(np.concatenate([np.tile(sw(233,233,.06,'sq',.5),6),sw(233,60,.6,'saw',2)]),.0*tt(.1)),
'tick':lambda:.4*mix(nz(.05,2000,9000),sw(900,700,.05,'sin')),'heli':lambda:.5*heli(),'power':lambda:.28*seq([523,659,784,1047,1319],.075),'win':lambda:.32*mix(seq([523,523,523,698],.11),seq([330,330,330,440],.11),np.concatenate([np.zeros(int(.44*SR)),mix(sw(880,880,.9,'sq',4),sw(1047,1047,.9,'sq',4))])),
'coin':lambda:.3*seq([988,1319],.09),'boom':lambda:.9*mix(nz(1,40,1200,5),sw(110,28,.9,'sin',4)),'buzz':lambda:.35*sw(140,130,.45,'saw',1),'magic':lambda:.25*seq([784,988,1175,1568,1976],.06,'sin')}
FX.update({'boing':lambda:.4*mix(sw(180,620,.35,'sin',2),.4*sw(360,1240,.3,'sin',4)),'thud':lambda:.8*mix(sw(120,40,.25,'sin',5),.4*nz(.15,100,1500)),'rocket':lambda:.6*mix(nz(1.6,120,2500,2.5),.5*sw(120,900,1.4,'saw',2)),'crack':lambda:.55*mix(nz(.12,1500,8000),np.concatenate([np.zeros(int(.09*SR)),nz(.2,900,6000)])),'alarm':lambda:.25*seq([880,620]*3,.13)})
def roll():
    t=tt(3.0);n=sosfilt(butter(2,[35,260],'band',fs=SR,output='sos'),R.standard_normal(len(t)));return n/np.abs(n).max()*(.7+.3*np.sin(2*np.pi*5*t))*np.minimum(1,t/.05)*np.clip((3-t)/.15,0,1)
FX.update({'roll':lambda:.45*roll(),'tock':lambda:.9*mix(sw(900,500,.09,'sin',4),nz(.04,1500,6000))})
def snore(d,lo,hi,f):
    t=tt(d);n=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),R.standard_normal(len(t)));n/=np.abs(n).max();return n*(.35+.65*np.maximum(0,np.sin(2*np.pi*f*t))**1.5)*np.sin(np.pi*t/d)**.6
def tv():
    t=tt(1.85);return .22*np.tanh(2*sum(np.sin(2*np.pi*f*t*(1+.0*t)) for f in (392,494,587)))*(np.sin(2*np.pi*4*t)>-.6)+.08*R.standard_normal(len(t))
FX.update({'ein':lambda:.75*snore(.9,120,900,27),'aus':lambda:.6*snore(.9,500,3500,4),'tv':tv,'klick':lambda:.5*nz(.05,1500,7000)})
def gurgel(d=3.6):
    t=tt(d);f=150+90*np.sin(2*np.pi*7*t)+70*np.sin(2*np.pi*11.3*t)+160*t/d;n=sosfilt(butter(2,[150,1600],'band',fs=SR,output='sos'),R.standard_normal(len(t)));n/=np.abs(n).max()
    return (.6*np.sin(2*np.pi*np.cumsum(f)/SR)*np.maximum(0,np.sin(2*np.pi*9*t))+.6*n)*np.minimum(1,t/.3)*np.clip((d-t)/.4,0,1)
FX.update({'gurgel':lambda:.42*gurgel(),'kurbel':lambda:np.concatenate([.3*nz(.05,1800,7000) for _ in range(14)]),'plopp':lambda:.95*mix(sw(170,1250,.16,'sin',1.5),np.concatenate([np.zeros(int(.13*SR)),.5*nz(.2,300,3000)])),'gischt':lambda:.4*nz(2.0,500,6000,.6)})
fx=np.zeros(N+SR*4)
for t,k in m['ev']:
    x=FX[k]();i=int(t*SR);fx[i:i+len(x)]+=x
# Musik
b=60/m['bpm'];mu=np.zeros(N+SR*4)
def put(x,t,g):i=int(t*SR);mu[i:i+len(x)]+=x[:max(0,len(mu)-i)]*g
hz=lambda n:440*2**((n-69)/12)
kick=sw(150,42,.22,'sin',5);clap=nz(.16,900,5000,6);hat=nz(.05,7000,15000,5)
prog,mel=[([45,41,48,43],[0,3,7,12,7,3,10,7]),([48,43,45,41],[0,4,7,4,12,7,4,2]),([43,46,41,48],[12,7,3,7,0,7,10,3]),([41,48,43,45],[0,7,12,14,12,7,4,7]),([45,45,41,43],[12,12,7,3,12,10,7,3]),([40,40,43,42],[0,3,7,6,3,0,-5,3]),([48,43,48,41],[0,7,4,7,12,11,9,7]),([41,41,48,43],[0,4,7,9,12,9,7,4])][m.get("song",0)%8]
for k in range(int(m['total']/b)+1):
    t=k*b;root_=prog[(k//4)%4]
    put(kick,t,.75);
    if k%2:put(clap,t,.4)
    put(hat,t+b/2,.22)
    for h in (0,.5,.75):put(sw(hz(root_-12 if h!=.5 else root_),hz(root_-12 if h!=.5 else root_),b*.4,'saw',3),t+h*b,.2)
    for h in range(2):put(sw(hz(root_+24+mel[(k*2+h)%8]),hz(root_+24+mel[(k*2+h)%8]),b*.45,'sq',5),t+h*b/2,.085)
env=np.ones(len(mu))
for a,z in m['mute']:env[int(a*SR):int(z*SR)]=0
VO=np.zeros(N+SR*4);duck=np.ones(len(mu));last=0
if m.get('voice'):
    from stimme.stimme import sprich
    for t,w,x in m['voice']:
        y=sprich(w,x);i=int(t*SR);VO[i:i+len(y)]+=y;e=t+len(y)/SR;duck[max(0,i-2000):i+len(y)+3000]=.3
        print(f"{t:5.2f}-{e:5.2f} {w}: {x}",'  << UEBERLAPPT' if t<last-.02 else '','  << ZU LANG' if e>m['total']-.1 else '');last=e
duck=np.convolve(duck,np.ones(2500)/2500,'same')
env=np.convolve(env,np.ones(600)/600,'same')
o=(mu*env*duck*.62+fx*(.45+.55*duck)+VO*.95)[:N];o[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR));o=np.tanh(o*1.15);o/=np.abs(o).max()/.93
wavfile.write(root/f'out/{ep}.wav',SR,(np.stack([o,o],1)*32767).astype(np.int16))
