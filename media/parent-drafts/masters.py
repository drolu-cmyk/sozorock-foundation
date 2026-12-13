"""Offline production exports. No credentials, network access or site writes."""
import json,sys,subprocess as sp,concurrent.futures
from pathlib import Path
from time import monotonic
from PIL import Image
from io import BytesIO
reels={r['code']:r for r in json.load(open('scripts.json'))}
sizes={'site':'1920x1080','wide':'1920x1080','vertical':'1080x1920','square':'1080x1080','feed':'1080x1350','desktop':'1440x810','mobile':'720x1280','hero':'1920x1080','heroPhone':'1080x1920'}
ff=['ffmpeg','-nostdin','-y','-v','error','-filter_threads','1']
credits=['-map_metadata','-1','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation','-metadata:s:v:0','handler_name=','-metadata:s:v:0','encoder=','-metadata:s:a:0','encoder=','-fflags','+bitexact']
mp4=credits+['-movflags','+faststart']
def poster(src,name):
    raw=sp.check_output(ff+['-threads','1','-i',str(src),'-map','0:v:0','-frames:v','1','-vcodec','png','-f','image2pipe','-'])
    frame=Image.open(BytesIO(raw))
    meta=Image.Exif();meta[315]='Dr. Olu Adeyemo';meta[33432]='The SozoRock Foundation'
    jpg='posters/'+name+'.jpg'
    frame.save(jpg,subsampling=0,quality=94,exif=meta)
    for q in (92,87,82,77,72,67):
        webp=Path('posters/'+name+'.webp')
        frame.save(webp,quality=q,method=5,exif=meta)
        if webp.stat().st_size<150000:break
    assert webp.stat().st_size<150000
    return jpg
def encode(name):
    start=monotonic()
    key,layout=name.split('-')
    seconds=reels[key]['duration']
    hero=key=='F1'
    tmp=f'tmp/{name}.mp4'
    path=Path('export/'+name+'.mp4')
    size=sizes[layout]
    quality='23' if hero else '18.5' if name in ('F5-wide','F7b-feed') else '19'
    with sp.Popen(['./cinema',key,layout],stdout=sp.PIPE) as anim:
        # Temporary audio keeps the intermediate picture compatible with the legacy encoder.
        sound=[] if hero else ['-f','lavfi','-i','anullsrc=channel_layout=stereo:sample_rate=48000:d='+str(seconds)]
        audio=['-an'] if hero else ['-map','1:a','-c:a','aac','-ar','48000','-b:a','128k','-flags:a','+bitexact']
        sp.run(ff+['-f','rawvideo','-pixel_format','bgra','-video_size',size,'-framerate','24','-i','pipe:0']+sound+
            ['-map','0:v:0','-c:v','libx264','-preset','veryfast','-threads:v','3','-crf',quality,'-maxrate','1800k' if hero else '2250k',
             '-bufsize','2100k' if hero else '4100k','-pix_fmt','yuv420p','-profile:v','high','-g','48','-flags:v','+bitexact',
             '-bsf:v','filter_units=remove_types=6']+audio+mp4+[tmp],stdin=anim.stdout,check=True)
        if anim.wait(): raise RuntimeError('Renderer stopped')
    jpg=poster(tmp,name)
    sp.run(ff+['-i',tmp,'-i',jpg,'-map','0:v:0','-map','0:a?','-map','1:v:0','-c','copy','-disposition:v:1','attached_pic']+mp4+[str(path)],check=True)
    probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(path)]))
    Path('checks/'+name+'.json').write_text(json.dumps(probe,indent=1))
    a,b=[v for v in probe['streams'] if v['codec_type']=='video']
    assert a['codec_name']=='h264' and a['profile']=='High' and a['pix_fmt']=='yuv420p'
    assert int(a['nb_frames'])==seconds*24 and b['disposition']['attached_pic']==1
    sound=[s for s in probe['streams'] if s['codec_type']=='audio']
    assert (not sound) if hero else (sound[0]['sample_rate']=='48000' and sound[0]['codec_name']=='aac')
    data=path.read_bytes()
    assert data.index(b'moov')<data.index(b'mdat') and Path(jpg).read_bytes() in data and len(data)<25000000
    print(name,round(monotonic()-start,2),int(a['nb_frames']),len(data),flush=True)
def jobs():
    return ['F1-'+n for n in ('mobile','desktop','hero','heroPhone')]+[code+'-'+fmt for fmt in ('site','vertical','square','feed','wide') for code in reels if code!='F1']
if __name__=='__main__':
    for d in ('checks','export','posters','web','tmp'):Path(d).mkdir(exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(3) as pool:
        list(pool.map(encode,sys.argv[1:] or jobs()))
