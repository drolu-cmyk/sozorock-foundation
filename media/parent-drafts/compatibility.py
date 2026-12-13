"""Preserve the existing 720p Foundation file at its original address."""
from masters import *
name='F2-720'
sp.run(ff+['-i','export/F2-site.mp4','-map','0:v:0','-map','0:a:0','-vf','scale=1280:720:flags=lanczos','-threads','3','-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p','-profile:v','high','-flags:v','+bitexact','-bsf:v','filter_units=remove_types=6','-c:a','copy']+mp4+['tmp/'+name+'.mp4'],check=True)
jpg=poster('tmp/'+name+'.mp4',name)
sp.run(ff+['-i','tmp/'+name+'.mp4','-i',jpg,'-map','0:v:0','-map','0:a','-map','1:v:0','-c','copy','-disposition:v:1','attached_pic']+mp4+['export/'+name+'.mp4'],check=True)
