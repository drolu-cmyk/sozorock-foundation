"""Generate original speech, retaining phoneme lengths for phrase alignment."""
import numpy as np, soundfile as sf, onnxruntime as ort, json,os,re,sys,difflib
from pathlib import Path
from kokoro_onnx import Kokoro
so=ort.SessionOptions();so.inter_op_num_threads=1;so.intra_op_num_threads=3
ko=Kokoro.from_session(ort.InferenceSession('ref/WithTiming.onnx',sess_options=so,providers=['CPUExecutionProvider']),'ref/voices.bin')
ko.has_timings=True
mix={'am_michael':.60,'am_puck':.23,'am_echo':.11,'am_fenrir':.06}
style=sum(ko.voices[k]*w for k,w in mix.items())
scripts=json.load(open('scripts.json'))
tempo={'F2':[.876,.952,.926,1.006,.886,.9],'F3':[.889,.915,.94,.968,1,.909],'F4':[.94,.93,.926,.95,1.02,.9],'F5':[.953,.896,.897,.995,.962,.92],'F6':[.969,.961,.996,.92,.917,.998],'F7a':[.903,1.064,.99],'F7b':[.945,1.04,.963]}
def ph(s):
 s=s.replace('2026','twenty twenty six').replace('Who Decides? forums','Who Decides forums').replace('A I ','artificial intelligence ').replace('AI ','artificial intelligence ')
 d=ko.tokenizer.phonemize(s,lang='en-us')
 d=d.replace('kˈæspɚski','kæspˈɜːski').replace('jˈuːs ðə tɛk','jˈuːz ðə tɛk')
 return d
def render(r,i):
 code=r['code'];shot=r['shots'][i];text=shot['line'].replace('A I ','artificial intelligence ')
 prefix='voice/'+code+'_'+str(i)
 if len(sys.argv)>1 and code not in sys.argv and code+'_'+str(i) not in sys.argv:return
 speed=tempo[code][i]
 text=text.replace('ride, a protected record and a voice','ride, a protected record, and a voice').replace('the cost and prepare','the cost, and prepare')
 phones=ph(text)
 tokens=ko.tokenizer.tokenize(phones)
 assert len(tokens)==len(phones)
 x,dt=ko._infer(tokens,ko._style_for(style,len(tokens)),speed)
 dt=dt.ravel(); assert len(x)==sum(dt)*600
 on=np.nonzero(abs(x)>.0035)[0];cut=max(0,on[0]-1950);last=min(len(x),on[-1]+4100)
 x=x[cut:last].copy();x[:250]*=np.linspace(0,1,250);x[-620:]*=np.linspace(1,0,620)
 info={'line':text,'phonemes':phones,'speed':speed,'seconds':len(x)/24000,'times':(np.cumsum(dt) / 40. - cut/24000.).tolist()}
 sf.write(prefix+'.wav',x,24000,subtype='FLOAT')
 Path(prefix+'.json').write_text(json.dumps(info,ensure_ascii=False))
 print(code,i,'duration',round(len(x)/24000,3),'space',round(shot['end']-shot['start']-len(x)/24000,2),flush=True)
for r in scripts[1:]:
 for i in range(len(r['shots'])):render(r,i)
