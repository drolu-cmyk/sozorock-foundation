"""Generate progressive page sources and the existing public download variants."""
from masters import *
def webm(name):
    src=Path("export/"+name+".mp4")
    target=Path("web/"+name+".webm")
    hero=name.startswith("F1")
    scale=[] if hero else ['-vf','scale=1280:720:flags=lanczos']
    # No sound is present until the licensed mix is supplied.
    sp.run(ff+['-threads','2','-i',str(src),'-map','0:v:0','-an']+scale+
           ['-c:v','libvpx-vp9','-deadline','realtime','-cpu-used','6','-row-mt','1','-threads','3','-tile-columns','1',
            '-g','96','-crf','35' if hero else '31','-b:v','0','-map_metadata','-1','-fflags','+bitexact','-flags:v','+bitexact',
            '-metadata','artist=Dr. Olu Adeyemo','-metadata','copyright=The SozoRock Foundation',str(target)],check=True)
    # Preserve the EBML index offsets. Clear the two fixed-width application
    # fields and replace the tool's track tags with an equal-length EBML Void.
    data=target.read_bytes()
    at=data.index(b'\x1f\x43\xb6\x75')
    header=bytearray(data[:at])
    for tag in [b'\x4d\x80\x84',b'\x57\x41\x84']:
        pos=header.index(tag+b'Lavf')+len(tag)
        header[pos:pos+4]=bytes(4)
    old=header.rfind(b'\x73\x73',0,header.index(b'ENCODER'))
    size=len(header)-old
    if old<0 or size>126 or header[old+2]!=128+size-3:raise ValueError('Unexpected WebM track header')
    header[old:]=bytes([236,128+size-2])+bytes(size-2)
    target.write_bytes(header+data[at:])
    check=sp.check_output(['ffprobe','-v','error','-show_entries','stream=width,height,codec_name:stream_tags:format_tags','-of','json',str(target)])
    Path('checks/'+name+'-web.json').write_bytes(check)
    assert b'Lavf' not in check and b'Lavc' not in check and b'vp9' in check
    print(name,target.stat().st_size,flush=True)
if __name__=='__main__':
    for name in sys.argv[1:] or ['F1-mobile','F1-desktop']+[key+'-site' for key in reels if key!='F1']:
        webm(name)
