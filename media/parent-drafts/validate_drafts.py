"""Audit decoded review frames, title safety and the loop join at native speed."""
import subprocess as sp
from pathlib import Path
import numpy as np,json,re,sys
from concurrent.futures import ThreadPoolExecutor
reels={r['code']:r for r in json.load(open('scripts.json'))}
def inspect(key):
    movie=Path('render/'+key+'.mp4')
    reel=reels[key.rstrip('m')]
    phone=key=='F1m'
    hero=key.startswith('F1')
    w,h=(540,960) if phone else (960,540)
    total=reel['duration']*24
    cuts={s['start']*24 for s in reel['shots']}
    if not hero:
        text=movie.with_suffix('.vtt').read_text().splitlines()
        clean=' '.join(t for t in text if t and not (t=='WEBVTT' or '-->' in t))
        assert clean==' '.join(s['line'].replace('A I','AI') for s in reel['shots'])
    first=last=None;deltas=[];lowest=1e9;peak=0;band=0
    count=0
    with sp.Popen(['ffmpeg','-v','error','-threads','1','-i',str(movie),'-map','0:v:0','-f','rawvideo','-pix_fmt','gray','-'],stdout=sp.PIPE) as reader:
        while True:
            raw=reader.stdout.read(h*w)
            if not raw:break
            img=np.frombuffer(raw,dtype=np.uint8).reshape(h,w)
            lowest=min(lowest,int((img>184).sum()))
            if count==0:first=img
            if hero:
                # Gap between the edge of the headline and the moving relief.
                gap=img[420:468,:] if phone else img[110:355,479:487]
                band=max(band,int(np.max(gap)))
                zone=img[:416,:] if phone else img[:360,:478]
                if count==0:ref=zone
                peak=max(peak,float(np.abs(zone.astype('int16')-ref).mean()))
            if last is not None and count not in cuts:
                delta=np.abs(img[::3,::3].astype('int16')-last[::3,::3]).mean()
                deltas.append((float(delta),count))
            last=img;count+=1
        assert reader.wait()==0
    assert count==total and lowest>700
    join=float(np.abs(last.astype('int16')-first).mean()) if hero else 0
    if hero:assert join<1.5*max(deltas)[0] and band<82
    stats=dict(name=key,total=count,bright_pixels_min=lowest,peak_change=max(deltas),hero_join=join,gap_peak=band,headline_delta=peak)
    Path('checks/'+key+'-quality.json').write_text(json.dumps(stats,indent=1))
    print(key,count,lowest,tuple(round(v,2) for v in max(deltas)),round(join,2),band,round(peak,2),flush=True)
if __name__=='__main__':
    with ThreadPoolExecutor(3) as pool:list(pool.map(inspect,sys.argv[1:] or [*reels,'F1m']))
