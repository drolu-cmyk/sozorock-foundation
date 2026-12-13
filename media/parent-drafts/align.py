"""Keep scenes and motion fixed. Align caption boundaries to the sounds of the recorded words."""
from pathlib import Path as P
import numpy as np, re, soundfile as sf, json, sys, difflib
from kokoro_onnx.tokenizer import Tokenizer
from scipy import signal
tk=Tokenizer()
scripts=json.load(open('scripts.json'))
onsets={'F2':[.74,9.45,19.51,29.72,40.94,51.55],'F3':[.85,7.55,14.81,21.12,30.12,38.8],'F4':[.65,7.49,14.42,22.35,29.08,39.22],'F5':[.55,7.41,14.9,20.35,29.62,38.54],'F6':[.88,11.6,23.42,37.2,48.46,62.35],'F7a':[.44,9.3,20.56],'F7b':[.41,9.62,20.64]}
spaces={'F2_0':[.21,.23],'F2_1':[.23],'F2_2':[.19,.56],'F2_4':[.56],'F2_5':[.68],
'F3_0':[.3],'F3_1':[.42],'F3_2':[.48],'F3_5':[.56],'F4_0':[.27],'F4_3':[.41],'F4_5':[.45],'F5_1':[.34],'F5_5':[.5],
'F6_0':[.21,.16],'F6_1':[.34,.21],'F6_2':[.21,.28,.25,.08],'F6_3':[.37],'F6_4':[.32,.7],'F6_5':[.25,.18],
'F7a_0':[.12,.16,.1],'F7a_2':[.05,.2],'F7b_0':[.19],'F7b_2':[.28]}
def stamp(t):
 t=round(t*1000)
 return '00:%02d:%02d.%03d'%(t//60000,t//1000%60,t%1000)
def expand(s):
 return s.replace('an AI system','an artificial intelligence system').replace('where AI should','where artificial intelligence should').replace('A I ','artificial intelligence ')
def sync(r):
 code=r['code']
 lines=expand(P('prep/'+code+'.lines').read_text()).splitlines()
 content=' '.join(expand(s['line']) for s in r['shots'])
 assert content==' '.join(lines),code
 starts=onsets[code]
 if len(sys.argv)>1 and code not in sys.argv:return
 sr=24000
 out=np.zeros(r['duration']*sr)
 cursor=0;cues=[];at=0
 for i,shot in enumerate(r['shots']):
  take=code+'_'+str(i)
  base='voice/'+take
  x,_=sf.read(base+'.wav')
  info=json.load(open(base+'.json')); ph=info['phonemes']
  times=np.array(info['times'])
  begin=starts[i]
  parts=[];sub=''
  while len(sub)<len(expand(shot['line'])):
   line=lines[cursor]
   parts.append(line);sub=' '.join(parts)
   cursor+=1
  assert sub==expand(shot['line']),sub
  for mark,gap in zip([n for n,c in enumerate(ph) if c in '.?'],spaces.get(take,[])):
   # Insert breath room only at a measured low-energy point in a sentence break.
   a=max(0,round((times[mark]-.21)*sr));b=min(len(x),round((times[mark]+.03)*sr))
   quiet=signal.fftconvolve(x[a:b]**2,np.ones(480),mode='valid')
   k=a+int(quiet.argmin())+240
   x[k-200:k]*=np.linspace(1,0,200);x[k:k+200]*=np.linspace(0,1,200)
   x=np.insert(x,k,np.zeros(round(gap*sr)))
   times[times>k/sr]+=gap
  end=begin+len(x)/sr
  headroom=(starts[i+1] if i+1<len(starts) else r['duration'])-end
  print(take,round(begin,2),round(end,3),'margin',round(headroom,2),flush=True)
  if headroom<.17:print('SHORT',take)
  peaks=signal.fftconvolve(x*x,np.ones(2800)/2800,mode='same')
  x*=.129/np.sqrt(np.percentile(peaks,87))
  offset=round(begin*sr);out[offset:offset+len(x)]+=x
  phrase=[tk.phonemize(p.replace('2026','twenty twenty six').replace('Who Decides? forums','Who Decides forums'),lang='en-us') for p in parts]
  combined=' '.join(phrase)
  mapping=difflib.SequenceMatcher(None,combined,ph,autojunk=False).get_matching_blocks()
  indices={a+j:b+j for a,b,l in mapping for j in range(l)}
  cuts=[begin-.135]
  for j in range(1,len(phrase)):
   target=len(' '.join(phrase[:j]))+1
   nearest=min(indices,key=lambda n:abs(n-target));p=indices[nearest]+target-nearest
   assert abs(nearest-target)<10
   cuts.append(begin+float(times[p])-.115)
  cuts.append(end+min(.26,headroom*.44))
  for a,b,c in zip(cuts,cuts[1:],parts):
   cues.append((round(a*24)/24,round(b*24)/24,c))
 assert cursor==len(lines)
 if any(b<=a+.65 for a,b,_ in cues):print('brief',[(round(b-a,2),l) for a,b,l in cues if b-a<.7])
 assert all(a>=0 and b>a and b<=r['duration'] for a,b,_ in cues)
 assert all(b<=a for (_,b,_),(a,_,_) in zip(cues,cues[1:]))
 sf.write('voice/'+code+'.wav',out,sr,subtype='FLOAT')
 P('prep/'+code+'.lines').write_text('\n'.join(lines)+'\n')
 tpath=P('prep/'+code+'.timing')
 timeline=tpath.read_text().splitlines()
 for n,val in enumerate(timeline):
  cue=next((ix for ix,(a,b,line) in enumerate(cues) if a<=n/24<b),-1)
  timeline[n]=val.rsplit(' ',1)[0]+' '+str(cue)
 tpath.write_text('\n'.join(timeline)+'\n')
 P('render/'+code+'.vtt').write_text('WEBVTT\n\n'+'\n\n'.join(stamp(a)+' --> '+stamp(b)+'\n'+l for a,b,l in cues)+'\n')
for r in scripts[1:]:sync(r)
