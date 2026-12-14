from pathlib import Path as P
import os,sys,subprocess as sp,json,re,numpy as np
from PIL import Image
ex=os.getenv('EXIFTOOL','exiftool')
names='Desktop Mobile Foundation Access Capacity Society Shelf Review Outlook Interactions'.split()
ds=[10,10,60,45,45,45,75,30,30,36]
def run(*q):return sp.check_output(list(map(str,q)))
def probe(f):return json.loads(run('ffprobe','-v','error','-show_streams','-show_format','-of','json',f))
def meta(f):run(ex,'-overwrite_original','-all=','-Artist=Dr. Olu Adeyemo','-Copyright=The SozoRock Foundation',f)
def wrap(f,n,d):
 pic=P('out',n+'.jpg');out=pic.with_suffix('.mp4')
 if not pic.exists():run('ffmpeg','-v','error','-i',f,'-frames:v','1','-q:v','2',pic)
 meta(pic)
 run('ffmpeg','-loglevel','error','-y','-i',f,'-i',pic,'-map','0:v:0','-map','1:v:0','-map_metadata','-1','-map_metadata:s','-1','-c:v:1','copy','-c:v:0','libx264','-profile:v:0','high','-filter:v:0','scale=in_range=auto:out_range=tv,format=yuv420p','-color_range:v:0','tv','-threads','2','-crf','16' if n=='Foundation' else '15','-preset','fast','-disposition:v:1','attached_pic','-bsf:v:0','filter_units=remove_types=6','-fflags','+bitexact','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation','-metadata:s:v:0','encoder=','-movflags','+faststart',out)
 run('ffmpeg','-v','error','-y','-i',out,'-map','0:v:0','-map','0:v:1','-map_metadata','-1','-map_metadata:s','-1','-c','copy','-fflags','+bitexact','-disposition:v:1','attached_pic','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation','-movflags','+faststart',str(out)+'.mp4');P(str(out)+'.mp4').replace(out)
 a=probe(out);v,b=a['streams'];raw=out.read_bytes();assert v['codec_name']=='h264' and v['profile']=='High' and v['pix_fmt']=='yuv420p' and b['disposition']['attached_pic']==1 and pic.read_bytes() in raw and int(v['nb_frames'])==12*d and len(raw)<25000000 and raw.index(b'moov')<raw.index(b'mdat')
 for x in [out,pic]:
  assert not re.search(b'Lavc|Lavf|libx264|ffmpeg|codex|OpenAI|python|blender|remotion|hyperframes',run('strings',x),re.I)
  y=run(ex,'-Artist','-Copyright',x);assert b'Adeyemo' in y and b'SozoRock' in y
 w,h=(54,96) if n=='Mobile' else (144,81)
 data=np.frombuffer(run('ffmpeg','-v','error','-threads','2','-i',out,'-map','0:v:0','-vf',f'scale={w}:{h}','-pix_fmt','rgb24','-f','rawvideo','-'),np.uint8).reshape(-1,h,w,3)
 assert len(data)==12*d and data.std((1,2,3)).min()>5 and data.max((1,2,3)).min()>140
 if n in names[:2]:print(n,'loop difference',np.abs(data[0].astype(float)-data[-1]).mean())
 frames=data[::6];columns=min(10,len(frames));sheet=Image.new('RGB',(columns*(w+1),((len(frames)+columns-1)//columns)*(h+1)),(6,68,173))
 for j,img in enumerate(frames):sheet.paste(Image.fromarray(img),((j%columns)*(w+1),(j//columns)*(h+1)))
 sheet.save('check/'+n+'.jpg',quality=88)
 print(n,d,len(raw),len(frames),flush=True)
for index in map(int,sys.argv[1:]):
 n=names[index]
 if not os.getenv('ONLY_SHORT'):wrap(n+'.mp4',n,ds[index])
 if 2<=index<=8:
  code=['F2','F3','F4','F5','F6','F7a','F7b'][index-2]
  cues=P('cues/'+code+'.vtt').read_text();P('out/'+n+'.vtt').write_text(cues)
  cut=n+'-Short';seconds=[9,7,7,7,11,10,10][index-2]
  wrap(cut+'.mp4',cut,seconds)
  first,last=['Your shift starts Tuesday.|So does your appointment.','The bus arrives too late.|Plan a ride to a licensed provider.','A staff member changes roles.|Should the old login still work?','A course application stalls.|Who can ask for a review?','How long must a record stay private?|Allow time to change encryption.','Attempts within a day|Who confirms the fix?','SozoRock Outlook|Read the December Outlook.'][index-2].split('|')
  mid=5 if index==8 else seconds*.45+.2
  P('out/'+cut+'.vtt').write_text(f'WEBVTT\n\n00:00:00.000 --> 00:00:{mid:06.3f}\n{first}\n\n00:00:{mid:06.3f} --> 00:00:{seconds:02}.000\n{last}\n')
