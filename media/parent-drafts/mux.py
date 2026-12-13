"""Copy approved picture streams, replace sound and retain the covers."""
from pathlib import Path as P
import subprocess as sp,json,sys,shutil,re
from concurrent.futures import ThreadPoolExecutor
base=P('.');out=P('media');out.mkdir(exist_ok=True)
keys=['F2','F3','F4','F5','F6','F7a','F7b']
common=['ffmpeg','-nostdin','-y','-loglevel','error','-threads','1']
meta=['-map_metadata','-1','-map_metadata:s','-1','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation','-metadata:s:v:0','handler_name=','-metadata:s:a:0','handler_name=','-metadata:s:v:0','encoder=','-metadata:s:a:0','encoder=','-fflags','+bitexact','-flags:a','+bitexact']
def make(name):
 video=P(name);key,fmt=video.stem.split('-')
 web=name.endswith('.webm')
 src=(base/'web' if web else base/'export' if fmt in ('site','720') else P('export'))/name
 target=out/name
 cmd=common+['-i',str(src),'-i','stems/'+key+'-master.wav','-map','0:v:0','-map','1:a:0']
 if not web:cmd+=['-map','0:v:1','-disposition:v:1','attached_pic']
 cmd+=['-c:v','copy','-c:a','libopus' if web else 'aac','-ar','48000','-ac','2','-b:a','128k' if web else '160k']+meta
 if not web:cmd+=['-movflags','+faststart']
 sp.run(cmd+[str(target)],check=True)
 if web:clean(target)
 print(name,target.stat().st_size,flush=True)
def clean(target):
 data=target.read_bytes()
 end=data.index(b'\x1f\x43\xb6\x75')
 head=bytearray(data[:end])
 for tag in [b'\x4d\x80\x84',b'\x57\x41\x84']:
  k=head.index(tag+b'Lavf')+len(tag)
  head[k:k+4]=bytes(4)
 # Preserve EBML offsets by padding the track-specific Tags with a Void.
 start=head.index(b'\x73\x73',head.index(b'COPYRIGHT'))
 while start<end:
  assert head[start:start+2]==b'\x73\x73' and head[start+2]&128
  size=(head[start+2]&127)+3
  head[start:start+size]=bytes([236,128+size-2])+bytes(size-2)
  start+=size
 assert start==end
 target.write_bytes(head+data[end:])
if __name__=='__main__':
 names=[k+'-'+t+'.mp4' for k in keys for t in ('site','feed','square','vertical','wide')]+['F2-720.mp4']+[k+'-site.webm' for k in keys]
 with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(make,sys.argv[1:] or names))
