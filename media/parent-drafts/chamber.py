"""A small sampled chamber group with tempo variation and a shared room."""
import numpy as np, soundfile as sf, re, math
from scipy import signal,ndimage
from functools import lru_cache
from pathlib import Path as P
R=48000
def db(n):return 10**(n/20)
def idx(t):return int(round(t*R))
def env(t,xy):return np.interp(t,[i for i,v in xy],[v for i,v in xy])
def filterband(v,edge,kind='highpass',n=2):
 return signal.sosfilt(signal.butter(n,edge,btype=kind,output='sos',fs=R),v,axis=0).astype('f')
def norm(x):return x/max(1e-8,np.abs(x).max())
pitch_offsets={'harp':-12}
pans={'reed':-.2,'viola':.44,'cello':-.32,'bassoon':.22,'flute':-.43,'harp':.3,'bass':0,'pluck':.34,'pizz':-.26,'wood':-.13,'bell':.36}
bow={'cello','viola'}
air={'reed','flute','bassoon'}
bank={}
for path in sorted(P('orchestra').glob('*.wav')):
 ins,num=re.match(r'(\D+)(\d+)',path.stem).groups()
 pitch=int(num)+pitch_offsets.get(ins,0)
 bank.setdefault(ins,[]).append((pitch,str(path)))
def note(s):
 if not isinstance(s,str):return s
 return 12*(1+int(s[-1]))+{'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}[s[0]]+s.count('#')-s.count('b')
@lru_cache(None)
def sample(inst,midi):
 src,file=min(bank[inst],key=lambda x:abs(x[0]-midi))
 sig,fs=sf.read(file,always_2d=True,dtype='float32')
 a=np.mean(sig,axis=1)
 onset=np.flatnonzero(abs(a)>abs(a).max()*.025)[0]
 a=a[max(0,onset-int(fs*(.028 if inst in bow or inst in air else .006))):]
 d=midi-src+(0.075 if inst=='harp' else .02 if inst in ('pluck','pizz') else 0)
 n=min(len(a),int(fs*6))
 step=(fs/R)*2**(d/12)
 b=np.interp(np.arange(0,n-1,step),np.arange(n),a[:n]).astype('f')
 b=filterband(b,29 if midi<47 else 55)
 if inst in bow or inst in air:
  b=filterband(b,6400 if inst in bow else 8700,'lowpass')
 b=norm(b)
 if inst in bow or inst in air or inst in ['pizz','harp','wood','bass','pluck']:
  avg=np.sqrt(np.mean(b[:min(len(b),int(R*(1.5 if inst in bow|air else .22)))]**2))
  b*=min(2.1,.148/max(avg,.007))
 return b
def room(v,sec,seed):
 rng=np.random.default_rng(seed);m=idx(sec);n=np.arange(m)/R
 out=np.zeros_like(v)
 for j in range(2):
  taps=np.zeros(m,'f')
  for i,b in enumerate([.016,.029,.034,.045,.071,.102,.127,.167,.231]):
   taps[idx(b+rng.uniform(-.004,.004))]=((1 if i%3 else -1)*.52*np.exp(-i/6))
  tail=filterband(rng.normal(size=m),[230,5600],'bandpass')*np.exp(-6.8*n/sec)*np.clip((n-.023)*15,0,1)
  ir=taps+tail/np.linalg.norm(tail)*2.25
  out[:,j]=signal.oaconvolve(v[:,j]*.74+v[:,1-j]*.26,ir.astype('f'),mode='full')[:len(v)]
 return out
class Hall:
 def __init__(self,duration,seed):
  self.n=idx(duration);self.dur=duration;self.seed=seed
  self.r=np.random.default_rng(seed)
  self.x=np.zeros((self.n,2),'f');self.fx=np.zeros_like(self.x);self.wet=np.zeros_like(self.x)
 def put(self,t,sig,vol,pan,send=.1,fx=False):
  k=idx(max(t,0));k1=min(k+len(sig),self.n)
  if k1<=k:return
  a=(pan+1)*np.pi/4
  out=sig[:k1-k,None]*db(vol)*np.asarray([np.cos(a),np.sin(a)],dtype='f')
  (self.fx if fx else self.x)[k:k1]+=out
  if not fx:self.wet[k:k1]+=out*send
 def play(self,t,ins,m,span,gain=-8,pan=None,express=.12):
  pitch=note(m);src=sample(ins,pitch)
  long=ins in bow|air
  amount=self.r.uniform(.92,1.03)
  atk=.175 if ins in bow else .06 if ins in air else .003
  release=(min(.62,.32*span) if long else min(.36,.42*span))
  size=min(len(src),idx(span+release*.84))
  x=src[:size].copy();u=np.arange(size)/R
  x*=np.sin(np.clip(u/atk,0,1)*np.pi/2)**1.2
  x*=np.sin(np.clip((u[-1]-u)/release,0,1)*np.pi/2)**1.45
  if long:
   x*=1-express*np.cos(2*np.pi*u/(max(.39,span)*1.2)+self.r.uniform(-.6,.45))
  if pan==None:pan=pans.get(ins,0)+self.r.uniform(-.065,.065)
  self.put(t+self.r.normal(0,.009)-(atk*.48 if long else 0),x*amount,gain,pan,.16 if long else .116)
 def chord(self,t,sz,pitches,level=-12):
  for j,n in enumerate(pitches.split()):
   self.play(t+(j%2)*.067,'cello' if j==0 or note(n)<50 else 'viola',n,sz-.1*(j%3),level-[0,2.2,3.8,5][j],[-.31,.36,-.42,.51][j],.19)
 def motif(self,t,ins,notes,offsets,durs,gain=-6,shapes=None):
  pitches=notes.split()
  assert len(pitches)==len(offsets)==len(durs)
  for j,n in enumerate(pitches):self.play(t+offsets[j],ins,n,durs[j],gain+(shapes[j] if shapes else self.r.uniform(-2,1)))
 def stroke(self,t,kind='brush',gain=-15,pan=0):
  # Close sounds placed at the moment a paper surface or key moves.
  if kind in ('paper','pencil','bus','brush','drawer'):
   length={'paper':.53,'pencil':.38,'bus':1.35,'drawer':.72,'brush':.23}[kind]
   n=idx(length);s=np.arange(n)/n;x=self.r.normal(size=n)
   if kind=='pencil':
    y=filterband(x,[1100,6550],'bandpass');a=np.sin(np.pi*s)**.8*(.45+.37*np.sin(43*s)+.14*np.sin(115*s))
   elif kind=="paper":
    y=filterband(x,[460,7130],'bandpass')*.35+filterband(x,[270,970],'bandpass')
    a=env(s,[(0,0),(.05,.25),(.2,.14),(.4,.58),(.47,.23),(.67,1),(.73,.04),(.92,.16),(1,0)])*(1+.22*np.sin(168*s)+.24*np.sin(260*s))
   elif kind=='drawer':
    y=filterband(x,[70,410],'bandpass');a=np.sin(np.pi*s)**1.22*(.68+.25*np.sin(94*s))
    self.stroke(t+.58,'stick',gain-.7,pan)
   elif kind=='bus':
    y=filterband(x,[140,1950],'bandpass')+filterband(x,[62,132],'bandpass')*2.2
    a=env(s,[(0,0),(.06,.1),(.23,.4),(.4,.23),(.53,1),(.64,.26),(1,0)])
    self.stroke(t+.7,'low',gain+.9,pan)
   else:
    y=filterband(x,[2450,9950],'bandpass');a=np.sin(np.pi*s)**.52*np.exp(-s*3.8)
   self.put(t,norm(y*a).astype("f"),gain-(6 if kind=="brush" else 0),pan,fx=kind!="brush")
  else:
   src=sample(kind,0)[:idx(.9)].copy()
   if kind in ('stick','snap','skin'):src=filterband(src,6900,'lowpass')
   src[-400:]*=np.linspace(1,0,400)
   self.put(t,src,gain,pan,fx=kind in ('stick','snap'))
 def finish(self,points):
  x=self.x+room(self.wet,1.86,self.seed)
  z=np.arange(len(x))/R
  f=idx(.8)
  x[-f:]*=np.linspace(1,0,f)[:,None]**1.42
  x[:idx(.019)]*=np.linspace(0,1,idx(.019))[:,None]
  x*=db(env(z,points))[:,None]
  return filterband(x,39),self.fx
