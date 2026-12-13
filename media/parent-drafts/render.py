"""Produce review copies only. No site files are written."""
import json,sys,subprocess as sp,concurrent.futures
from pathlib import Path
from time import monotonic
from PIL import Image
from io import BytesIO
reels={r['code']:r for r in json.load(open('scripts.json'))}
out=Path('render')
meta=['-map_metadata','-1','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation','-metadata:s:v:0','handler_name=','-metadata:s:v:0','encoder=','-fflags','+bitexact','-movflags','+faststart']
ff=['ffmpeg','-nostdin','-y','-v','error']
def encode(name):
    start=monotonic()
    portrait=name=='F1m'
    key='F1' if portrait else name
    info=reels[key]
    tmp=f'testing/{name}.mp4'
    jpg=str(out/(name+'.jpg'))
    path=out/(name+'.mp4')
    size='540x960' if portrait else '960x540'
    with sp.Popen(['./cinema',key,'portrait' if portrait else 'landscape'],stdout=sp.PIPE) as anim:
        sp.run(ff+['-f','rawvideo','-pixel_format','bgra','-video_size',size,'-framerate','24','-i','pipe:0',
                   '-an','-c:v','libx264','-preset','veryfast','-threads','2','-crf','18','-pix_fmt','yuv420p','-profile:v','high',
                   '-flags:v','+bitexact','-bsf:v','filter_units=remove_types=6']+meta+[tmp],stdin=anim.stdout,check=True)
        if anim.wait(): raise RuntimeError('Renderer stopped')
    raw=sp.check_output(ff+['-i',tmp,'-frames:v','1','-vcodec','png','-f','image2pipe','-'])
    frame=Image.open(BytesIO(raw))
    # The exact JPEG in the MP4 cover atom is also the standalone preview.
    exif=Image.Exif();exif[315]='Dr. Olu Adeyemo';exif[33432]='The SozoRock Foundation'
    frame.save(jpg,subsampling=0,quality=96,exif=exif)
    sp.run(ff+['-i',tmp,'-i',jpg,'-map','0:v:0','-map','1:v:0','-c','copy','-disposition:v:1','attached_pic']+meta+[str(path)],check=True)
    probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)]))
    (Path('checks')/(name+'.json')).write_text(json.dumps(probe,indent=1))
    a,b=probe['streams']
    assert a['codec_name']=='h264' and a['profile']=='High' and a['pix_fmt']=='yuv420p'
    assert int(a['nb_frames'])==info['duration']*24 and b['disposition']['attached_pic']==1
    assert not any(q['codec_type']=='audio' for q in probe['streams'])
    data=path.read_bytes()
    assert data.index(b'moov')<data.index(b'mdat') and Path(jpg).read_bytes() in data and len(data)<25000000
    print(name,round(monotonic()-start,2),int(a['nb_frames']),len(data),flush=True)
if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(3) as jobs:
        list(jobs.map(encode,sys.argv[1:] or [*reels,'F1m']))
