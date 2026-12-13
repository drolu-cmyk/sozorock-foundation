from pathlib import Path as P
import re, subprocess as sp,json,numpy as np
from concurrent.futures import ThreadPoolExecutor
from scipy.signal import correlate
import pyloudnorm as pyln
import soundfile as sf
from functools import lru_cache
@lru_cache(8)
def pcm(stem):
 return np.frombuffer(sp.check_output(['ffmpeg','-nostdin','-v','error','-i','stems/'+stem+'-master.wav','-ar','12000','-ac','1','-f','f32le','-']),dtype='f')
def check(f):
 x=f.stem.split('-')[0];mp=f.suffix=='.mp4'
 dur=len(pcm(x))/12000
 probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(f)]))
 v,a=probe['streams'][:2]
 assert v['codec_name']==('h264' if mp else 'vp9') and v['pix_fmt']=='yuv420p' and v['r_frame_rate']=='24/1'
 assert a['codec_name']==('aac' if mp else 'opus') and a['sample_rate']=='48000' and a['channels']==2
 assert f.stat().st_size<25000000 and abs(float(probe['format']['duration'])-dur)<.05
 data=f.read_bytes()
 if mp:
  assert v['profile']=='High' and data.index(b'moov')<data.index(b'mdat') and probe['streams'][-1]['disposition']['attached_pic']==1
  stem=P('posters')/(f.stem+'.jpg')

  assert stem.read_bytes() in data
  assert stem.stat().st_size>1500
 meta=sp.check_output(['exiftool','-a','-s','-Artist','-Copyright','-Producer','-Creator','-WritingApp','-MuxingApp','-Software','-Encoder',str(f)])
 strings=sp.check_output(['strings','-n','4',str(f)])
 assert b'Dr. Olu Adeyemo' in meta and b'The SozoRock Foundation' in meta
 assert not re.search(rb'(?i)openai|chatgpt|codex|python|blender|remotion|ffmpeg|lavc|lavf|x264|libvpx|libopus|cairo',strings+meta),meta
 a=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-nostdin','-i',str(f),'-map','0:a:0','-ar','12000','-ac','1','-f','f32le','-']),dtype='f')
 ref=pcm(x);a=a[:len(ref)]
 n=min(len(a),len(ref));assert len(ref)-n<100
 corr=np.corrcoef(ref[:n],a[:n])[0,1]
 assert corr>.95,corr
 l=sp.check_output(['ffmpeg','-nostdin','-hide_banner','-i',str(f),'-map','0:a:0','-af','ebur128=peak=true:framelog=verbose','-f','null','-'],stderr=sp.STDOUT).split(b'Summary:')[-1]
 loud=float(re.search(rb'I:\s+([-\.\d]+)',l)[1]);peak=float(re.search(rb'Peak:\s+([-\.\d]+)',l)[1])
 assert -17.3<loud<-14.5 and peak<-.9,(loud,peak)
 raw=sp.check_output(['ffmpeg','-v','error','-nostdin','-threads','2','-i',str(f),'-filter_threads','1','-map','0:v:0','-vf','scale=100:60:flags=fast_bilinear','-fps_mode','passthrough','-f','rawvideo','-pix_fmt','gray','-'])
 imgs=np.frombuffer(raw,dtype='uint8').reshape(-1,6000)
 assert len(imgs)==dur*24 and int((imgs>155).sum(axis=1).min())>8
 print('OK',f.name,round(corr,5),loud,peak,len(imgs),flush=True)
 doc=dict(name=f.name,bytes=f.stat().st_size,seconds=dur,lufs=loud,peak=peak,match=round(corr,5),frames=len(imgs))
 (P('checks')/(f.name+'.json')).write_text(json.dumps(doc))
targets = sorted(P("media").glob("*"))
assert len(targets) == 43
with ThreadPoolExecutor(3) as pool:
 list(pool.map(check, targets))
