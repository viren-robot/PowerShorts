"""python3 sound.py  (run in the project folder). Mixes voice.wav, the sounds in sfx.py and looping music into mix.wav."""
import json,os,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
sr=48000;T=json.load(open('timing.json'));D=round(T['dur']*30)/30;N=int(D*sr);rng=np.random.default_rng(4)
st={}
for l in T['lines']: st.setdefault(l['id'],l['t0'])
W=lambda w,n=0:[x['a'] for x in T['words'] if x['w'].startswith(w)][n]
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
tt=lambda d:np.arange(int(d*sr))/sr
ns=lambda d:rng.standard_normal(int(d*sr))
fx=np.zeros((N,2))
def put(x,t,g=1,pan=0):
    i=int(t*sr);x=np.asarray(x)
    if i<0:x=x[-i:];i=0
    x=x[:N-i];f=min(200,len(x)//2);x=x.copy();x[-f:]*=np.linspace(1,0,f)
    fx[i:i+len(x),0]+=x*g*min(1,1-pan);fx[i:i+len(x),1]+=x*g*min(1,1+pan)
def whoosh(d,lo=300,hi=3500,peak=.6):
    t=tt(d);u=t/d;e=np.where(u<peak,(u/peak)**2,((1-u)/(1-peak))**1.5);n=ns(d);return (bp(n,lo,hi*.5)*(1-u)+bp(n,lo*2,hi)*u)*e
def boom(d=2.2):
    t=tt(d);f=38+80*np.exp(-t*9);return np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t*2.6))+lp(ns(d),900)*np.exp(-t*3)*2.2+bp(ns(d),1500,7000)*np.exp(-t*14)*.8
def clunk(f=180):
    t=tt(.5);return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*q) for k,a,q in[(1,.9,18),(2.76,.5,14),(5.4,.35,12),(8.9,.2,20)])+bp(ns(.5),800,5000)*np.exp(-t*70)
def click():t=tt(.08);return bp(ns(.08),1500,8000)*np.exp(-t*120)+np.sin(2*np.pi*900*t)*np.exp(-t*90)*.5
def bub(f):t=tt(.11);return np.sin(2*np.pi*(f*t+f*3.2*t*t))*np.sin(np.pi*t/.11)
def sizz(d):t=tt(d);return bp(ns(d),3500,11000)*np.minimum(1,t*30)*np.exp(-t*1.4/d)
def fire_bed(lev):
    "Crackling fire. lev = [(time, loudness 0-1.5), ...]"
    x=np.arange(N)/sr;L=np.interp(x,*zip(*lev))
    rum=lp(ns(D+.01),260)[:N];rum/=rum.std();hs=bp(ns(D+.01),500,2600)[:N];hs/=hs.std();cr=np.zeros(N)
    for i in range(int(D*26)):
        p=rng.integers(0,N-1500);k=rng.integers(150,1200);cr[p:p+k]+=rng.standard_normal(k)*np.exp(-np.arange(k)/k*6)*rng.uniform(.2,1)
    fx[:]+=((rum*.05+hs*.012*(1+.5*np.sin(x*13))+cr*.09)*L)[:,None]
music_stop=(0,0)   # sfx.py can set (from, to): music drops out, for a rewind or a shock
music_calm=(0,0)   # sfx.py can set (from, to): lighter beat, for the "do this instead" part
exec(open('sfx.py').read())
# music: a whole number of bars, so it loops cleanly
mu=np.zeros((N,2));NB=max(8,round(D/.52/4)*4);bt=D/NB;nt=[55,55,65.41,49]
def m(x,t,g,p=0):
    i=int(t*sr);x=x[:N-i];mu[i:i+len(x),0]+=x*g*(1-p);mu[i:i+len(x),1]+=x*g*(1+p)
for b in range(NB*2):
    tm=b*bt/2;F=nt[(b//16)%4];q=music_stop[0]<=tm<music_stop[1];calm=music_calm[0]<=tm<music_calm[1]
    if q:continue
    t=tt(bt/2*.95);saw=sum(np.sin(2*np.pi*F*(2 if b%8==6 else 1)*k*t)/k for k in range(1,7));m(saw*np.exp(-t*8)*np.minimum(1,t*400),tm,.2)
    if b%2==0:
        t=tt(.3);
        if b%4==0 or not calm:m(np.sin(2*np.pi*np.cumsum(45+110*np.exp(-t*30))/sr)*np.exp(-t*11),tm,.5)
    m(bp(ns(.05),6000,14000)*np.exp(-tt(.05)*90),tm,.10 if b%2 else .05,.3)
    if b%8==4:m(bp(ns(.18),900,6000)*np.exp(-tt(.18)*24),tm,.22)
    ch=[1,1.2,1.5,2,1.5,1.2][b%6];t=tt(.4);m(np.sin(2*np.pi*F*4*ch*(1.26/1.2 if calm and ch==1.2 else 1)*t)*np.exp(-t*9),tm,.075,-.3 if b%2 else .3)
v,s0=sf.read('voice.wav');v=resample_poly(v,2,1);v=np.pad(v,(0,max(0,N-len(v))))[:N];v=sosfilt(butter(2,80,'high',fs=sr,output='sos'),v);v/=np.sqrt(np.mean(v[abs(v)>.02]**2))
env=lp((abs(v)>.15).astype(float),5);env=np.clip(env*1.6,0,1)[:,None]
def nrm(x,p):return x/np.percentile(abs(x),99.7)*p
mix=v[:,None]*.17+np.tanh(nrm(fx,.62))*(1-.55*env)+nrm(mu,.3)*(1-.45*env)
mix=np.tanh(mix*1.05);sf.write('mix.wav',mix/max(1,abs(mix).max()/.95),sr);print(D,abs(mix).max())
