from pathlib import Path as P
import subprocess as sp,concurrent.futures as cf,re
import numpy as np,soundfile as sf
def flac(p):
 dest=p.with_suffix('.flac')
 x,r=sf.read(p)
 info=['-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact','-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation']
 cmd=['ffmpeg','-y','-loglevel','error','-i',str(p)]
 if p.stem.endswith('voice'):
  assert (x[:,0]==x[:,1]).all()
  cmd+=['-af','pan=mono|c0=c0']
 for level,block in [(9,4608),(9,4096),(8,3072),(6,2048),(10,2304)]:
  sp.run(cmd+['-c:a','flac','-compression_level',str(level),'-frame_size',str(block)]+info+[str(dest)],check=True)
  data=dest.read_bytes()
  # Keep the two author fields and clear the optional Vorbis comment vendor.
  start=data.index(b'\x06\x00\x00\x00ffmpeg',4,128)
  assert data[start-4]==4
  size=int.from_bytes(data[start-3:start],"big")
  dest.write_bytes(data[:start-3]+(size-6).to_bytes(3,"big")+bytes(4)+data[start+10:])
  readable=sp.check_output(['strings','-n','4',str(dest)])
  if not re.search(rb'(?i)openai|chatgpt|codex|python|blender|remotion|ffmpeg|lavc|lavf|x264|libvpx|libopus|cairo',readable):break
 else:raise ValueError("Unexpected strings in "+str(dest))
 y,r=sf.read(dest)
 assert np.array_equal(y,x if x.shape==y.shape else x[:,0])
 print(dest,dest.stat().st_size,flush=True)
with cf.ThreadPoolExecutor(4) as pool:list(pool.map(flac,[p for p in sorted(P('stems').glob('*.wav')) if 'master' not in p.stem]))
for k in ['F2','F3','F4','F5','F6','F7a','F7b']:
 print(k,sum(p.stat().st_size for p in P('stems').glob(k+'-*.flac')))
