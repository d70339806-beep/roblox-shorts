"""python3 render.py 001 [--stills t1,t2,...]  -> out/001.mp4"""
import sys,json,base64,subprocess,os,pathlib
from multiprocessing import Process
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).parent.resolve();ep=sys.argv[1];out=root/'out';out.mkdir(exist_ok=True)
JS='''()=>{let a=0;window.ST=EP.scenes.map(s=>{const r=a;a+=s.d;return r});window.TOTAL=a;
window.frame=t=>{time=t;let i=ST.length-1;while(i&&t<ST[i])i--;g.setTransform(1,0,0,1,0,0);EP.scenes[i].draw(t-ST[i]);return cv.toDataURL('image/jpeg',.93)};
const ev=[],mute=[];EP.scenes.forEach((s,i)=>{(s.sfx||[]).forEach(e=>ev.push([e[0]+ST[i],e[1]]));if(s.mute)mute.push(s.mute.map(v=>v+ST[i]))});
return document.fonts.load('900 50px Poppins').then(()=>({total:TOTAL,ev,mute,bpm:EP.music,song:EP.song||0,voice:EP.voice||[],starts:ST}))}'''
def page(p):
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('JS',e))
    pg.goto((root/'page.html').as_uri());pg.add_script_tag(content=(root/'engine.js').read_text()+'\n'+(root/f'episodes/{ep}.js').read_text()+'\nwindow.EP=EP;')
    return b,pg,pg.evaluate(JS)
def part(n,a,b_):
    with sync_playwright() as p:
        b,pg,_=page(p);tmp=out/f'{ep}_{n}.tmp.mp4'
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p','-threads','1',str(tmp)],stdin=subprocess.PIPE)
        for f in range(a,b_):ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({f/30})').split(',')[1]))
        ff.stdin.close();assert ff.wait()==0;tmp.rename(out/f'{ep}_{n}.mp4');b.close()
if __name__=='__main__':
    with sync_playwright() as p:
        b,pg,meta=page(p)
        if '--stills' in sys.argv:
            for t in sys.argv[-1].split(','):(out/f's_{float(t):05.2f}.jpg').write_bytes(base64.b64decode(pg.evaluate(f'frame({t})').split(',')[1]))
            print(meta);sys.exit()
        b.close()
    N=int(meta['total']*30);json.dump(meta,open(out/f'{ep}.json','w'))
    ps=[Process(target=part,args=(i,N*i//2,N*(i+1)//2)) for i in (0,1)];[q.start() for q in ps];[q.join() for q in ps];assert all(q.exitcode==0 for q in ps)
    subprocess.check_call([sys.executable,str(root/'sound.py'),ep])
    (out/f'{ep}.txt').write_text(''.join(f"file '{ep}_{i}.mp4'\n" for i in (0,1)))
    subprocess.check_call(['ffmpeg','-y','-loglevel','error','-f','concat','-i',str(out/f'{ep}.txt'),'-i',str(out/f'{ep}.wav'),'-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',str(out/f'{ep}.mp4')])
    print('fertig',meta['total'],os.path.getsize(out/f'{ep}.mp4'))
