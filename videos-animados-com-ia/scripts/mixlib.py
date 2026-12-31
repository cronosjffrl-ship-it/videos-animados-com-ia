# peças do mixador: carregar, filtrar, somar efeitos com volume, velocidade e corte
import subprocess,glob,numpy as np
SR=48000;db=lambda x:10**(x/20)
def ff(a,flt):
    a=a.astype(np.float32);ch=1 if a.ndim==1 else 2
    o=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac',str(ch),'-i','-','-af',flt,'-f','f32le','-ac',str(ch),'-'],input=a.tobytes(),capture_output=True)
    if o.stderr:print(o.stderr.decode()[:300])
    r=np.frombuffer(o.stdout,np.float32).copy();r=r if ch==1 else r.reshape(-1,2);k=len(a);return r[:k] if len(r)>=k else np.concatenate([r,np.zeros((k-len(r),)+r.shape[1:],np.float32)])
def load(f,ch=2):
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).copy();return a if ch==1 else a.reshape(-1,2)
def acha(p,n):
    f=sorted(glob.glob(f'{p}/{n}.*'))
    if not f:raise SystemExit(f'Não achei o som "{n}" em {p}/. Rode: python efeitos.py')
    return f[0]
class Mix:
    def __init__(s,d,pasta='sfx'):s.N=int(d*SR);s.sfx=np.zeros((s.N+SR*4,2),np.float32);s.c={};s.p=pasta
    def fx(s,n):
        if n not in s.c:
            a=load(acha(s.p,n));s.c[n]=a/np.abs(a).max()*db(-3)
        return s.c[n]
    def add(s,n,t,g=0,rate=1,a0=0,a1=None,pan=0,fo=.03):
        s.addx(s.fx(n)[int(a0*SR):int(a1*SR) if a1 else None],t,g,rate,pan,fo)
    def addx(s,x,t,g=0,rate=1,pan=0,fo=.03):
        if x.ndim==1:x=np.stack([x,x],1)
        if rate!=1:
            idx=np.arange(0,len(x)-1,rate);x=np.stack([np.interp(idx,np.arange(len(x)),x[:,c]) for c in(0,1)],1).astype(np.float32)
        x=x*db(g);f=min(len(x),int(.003*SR));x[:f]*=np.linspace(0,1,f)[:,None];f=min(len(x),int(fo*SR));x[-f:]*=np.linspace(1,0,f)[:,None];x=x*np.array([min(1,1-pan),min(1,1+pan)],np.float32);i=int(t*SR)
        if i<0:x=x[-i:];i=0
        x=x[:max(0,len(s.sfx)-i)];s.sfx[i:i+len(x)]+=x
def env(n,K):
    x=np.arange(n)/SR;return np.interp(x,[k[0] for k in K],[k[1] for k in K])[:,None].astype(np.float32)
def pk(x):
    x=x[np.abs(x)>1e-4]
    return round(20*np.log10(np.percentile(np.abs(x),99.5)+1e-9),1) if len(x) else -99
