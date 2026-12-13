from music import *
import pyloudnorm as pyln
import json
def meter(v):return pyln.Meter(R).integrated_loudness(v.astype('f'))
def exp_rms(x,width):
 return np.sqrt(abs(ndimage.uniform_filter1d(x**2,size=idx(width),mode='constant'))+1e-10)
def voice(k):
 v,s=sf.read('voice/'+k+'.wav',dtype='float32')
 a=signal.resample_poly(v,2,1)
 a=filterband(a,68)
 lo=filterband(a,[110,235],'bandpass');a+=lo*.1
 mid=filterband(a,[2100,4100],'bandpass');a+=mid*.065
 hiss=filterband(a,[5750,10100],'bandpass')
 a-=np.clip(exp_rms(hiss,.053)*5.1,0,.42)*hiss
 comp=20*np.log10(exp_rms(a,.088))
 a*=db(-np.maximum(comp+22,0)*.45)
 a=.8*np.tanh(a/.8)
 a*=db(-17.9-meter(a))
 return a
def mk(code):
 a=voice(code)
 raw,fx=globals()[dict(F2='foundation',F3='access',F4='work',F5='society',F6='shelf',F7a='security',F7b='outlook')[code]]()
 focus=ndimage.maximum_filter1d(exp_rms(a,.127),idx(.28))
 focus=np.clip(focus/.041,0,1)
 focus=ndimage.uniform_filter1d(ndimage.uniform_filter1d(focus,idx(.154)),idx(.276))
 # Keep the center clear. The score rises to carry the scene changes.
 raw-=.25*filterband(raw,[540,3300],'bandpass')
 raw*=db(-22.6-meter(raw))
 bed=raw*db((-7.45*focus))[:,None]
 fx=fx*db(-38.9-meter(fx))*db(-2*focus[:,None]) if np.any(fx) else fx
 centered=np.stack([a,a],axis=1)*.707107
 mix=bed+fx+centered
 gain=db(-15.7-meter(mix));mix*=gain
 peak=ndimage.maximum_filter1d(np.abs(mix).max(axis=1),idx(.066))
 limiter=ndimage.uniform_filter1d(np.minimum(1,db(-2.2)/(peak+.0001)),idx(.022))
 mix*=limiter[:,None]
 for name,x in [('master',mix),('voice',centered),('score',bed),('detail',fx)]:
  if name!='master':x=x*gain*limiter[:,None]
  sf.write(f'stems/{code}-{name}.wav',x,R,subtype='PCM_24')
  print(code,name,round(meter(x),1),round(20*np.log10(max(abs(x).max(),1e-7)),2),flush=True)
if __name__=='__main__':
 for code in sys.argv[1:]:mk(code)
