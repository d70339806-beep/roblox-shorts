"""Deutsche Figurenstimmen (SVOX Pico, Apache 2.0). sprich('oma','Hallo') -> numpy @44100"""
import subprocess,pathlib,numpy as np
from scipy.signal import resample_poly,butter,sosfilt
from fractions import Fraction
H=pathlib.Path(__file__).resolve().parent;BIN=H/'sprich';SR=44100
# f = Klangfarbe (hoeher = kindlicher), pitch/speed = Pico-Regler in Prozent
ROLLEN={'erzaehler':dict(f=1.0,pitch=104,speed=112),'noob':dict(f=1.24,pitch=112,speed=92),'pro':dict(f=.80,pitch=84,speed=138),'oma':dict(f=.94,pitch=118,speed=100,zitter=1)}
# Aussprache-Hilfen, nur fuer die Stimme
AUS={'Noob':'Nuhb','NOOB':'Nuhb','WLAN':'Weh-Lahn','Shorts':'Schorts','Roblox':'Roh-blocks'}
def bau():
    if not BIN.exists():subprocess.check_call(['gcc','-O2','-w','-o',str(BIN),str(H/'sprich.c'),*map(str,(H/'pico').glob('*.c')),'-I',str(H/'pico'),'-lm'])
def sprich(rolle,text):
    bau();r=ROLLEN[rolle]
    for a,b in AUS.items():text=text.replace(a,b)
    raw=subprocess.run([str(BIN),str(H/'de-DE_ta.bin'),str(H/'de-DE_gl0_sg.bin'),f"<pitch level='{r['pitch']}'><speed level='{r['speed']}'>{text}</speed></pitch>"],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,np.int16).astype(float)/32768
    q=Fraction(SR/16000/r['f']).limit_denominator(200);x=resample_poly(x,q.numerator,q.denominator)
    if r.get('zitter'):
        n=np.arange(len(x));x=np.interp(n+22*np.sin(2*np.pi*6.2*n/SR),n,x)*(1+.12*np.sin(2*np.pi*5.4*n/SR))
    x=sosfilt(butter(2,110,'high',fs=SR,output='sos'),x);x=x+.7*sosfilt(butter(1,[2200,5200],'band',fs=SR,output='sos'),x)
    k=np.where(np.abs(x)>.012)[0];x=x[max(0,k[0]-600):k[-1]+1500]
    x=np.tanh(x/np.sqrt(np.mean(x**2))*.23);return x*.8/np.abs(x).max()
