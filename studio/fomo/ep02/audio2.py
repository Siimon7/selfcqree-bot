import numpy as np, soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000; v,_=sf.read('/home/claude/vo2/ep02_vo.wav'); D=56.48; n=int(D*SR); mus=np.zeros(n); fx=np.zeros(n); R=np.random.default_rng(4)
T=lambda d:np.arange(int(d*SR))/SR
def put(b,x,t,g=1.):
    i=int(t*SR); 
    if i<n: j=min(n,i+len(x)); b[i:j]+=g*x[:j-i]
def bp(x,lo,hi): return sosfilt(butter(2,[lo,hi],btype='band',fs=SR,output='sos'),x)
def tone(f,d,dec,h=(1,)): k=T(d); return sum(a*np.sin(2*np.pi*f*(i+1)*k) for i,a in enumerate(h))*np.exp(-k/dec)*np.minimum(1,k/.003)
def sweep(a,b,d,dec=None): k=T(d); f=a*(b/a)**(k/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k/(dec or d))*np.minimum(1,k/.004)
nz=lambda d,dec,lo,hi: bp(R.standard_normal(int(d*SR)),lo,hi)*np.exp(-T(d)/dec)
kick=sweep(150,45,.28,.12); snare=nz(.16,.05,900,7000)*.7+tone(190,.16,.04)*.5; hat=nz(.05,.015,6000,14000)*.6
clang=lambda f: sum(tone(f*m,.5,.13/m**.5)*g for m,g in [(1,1),(2.32,.6),(3.87,.4),(5.1,.2)])*.4+nz(.5,.03,300,3000)*.8
boom=sweep(95,30,1.1,.4)+nz(1.1,.25,40,500)*1.5; pop=sweep(300,900,.09,.05); whoosh=lambda d=.3: bp(R.standard_normal(int(d*SR)),500,3500)*np.sin(np.pi*T(d)/d)**2*.8
b=60/126; bl=[110,110,130.8,98]; ch=[(220,261.6,329.6),(220,261.6,329.6),(196,261.6,329.6),(196,246.9,293.7)]
def groove(a,z):
    k=0;t=a
    while t<z-.02:
        put(mus,kick,t,.55) if k%4 in(0,) or k%8==5 else None
        if k%4==2: put(mus,snare,t,.3)
        put(mus,hat,t,.16)
        f=bl[(k//8)%4]; 
        if k%8 in(0,3,6): put(mus,tone(f/2,.24,.13,(1,.5,.25)),t,.34)
        if k%4==2: [put(mus,tone(c,.12,.05,(1,.3)),t,.07) for c in ch[(k//8)%4]]
        k+=1; t+=b/2
for a,z in [(0,2.8),(5.62,10.3),(12.6,18.9),(19.5,22.4),(23.96,26.4),(26.9,30.4),(43.72,45.5),(47.2,52.2)]: groove(a,z)
# barrels
for i in range(22): put(fx,clang(R.uniform(110,240)),2.95+i*.085+R.uniform(0,.05),R.uniform(.16,.34))
put(fx,boom,3.3,.5); put(fx,whoosh(),6.4,.5); put(fx,kick,6.72,.9); put(fx,whoosh(.2),12.0,.5); put(fx,nz(.05,.01,1500,8000),12.22,.8)
put(fx,clang(170),13.0,.35); put(fx,pop,14.0,.5); put(fx,tone(1568,.7,.25)+tone(2093,.7,.25),19.1,.13)
splash=lambda: nz(.7,.2,300,5000); gl=lambda t: [put(fx,sweep(R.uniform(200,320),R.uniform(400,650),.09,.06),t+i*.12,.28) for i in range(6)]
gl(19.6); put(fx,splash(),21.2,.35); gl(21.4); put(fx,tone(70,.5,.2),22.5,.5)
put(fx,boom,26.48,.8); put(fx,pop,26.5,.5)
for t,f in [(27.9,330),(28.15,415),(28.5,370),(28.8,330)]: k=T(.2); put(fx,bp(np.sign(np.sin(2*np.pi*f*k))+np.sign(np.sin(2*np.pi*f*1.26*k)),250,3000)*np.minimum(1,k/.01)*(k<.18),t,.16)
put(fx,whoosh(),29.5,.6); put(fx,pop,30.08,.5)
k=T(.32); put(fx,bp(np.sin(2*np.pi*np.cumsum(900+700*np.sin(2*np.pi*9*k))/SR),300,5000),30.42,.28)
k=T(3.2); rum=bp(R.standard_normal(len(k)),35,160)*np.minimum(1,k/1.0)*np.minimum(1,(3.2-k)/.5); put(fx,rum,31.3,1.1)
for i in range(16): put(fx,snare,31.55+i*.055,.08+.012*i)
put(fx,boom,32.47,1.0)
for i,(f,d) in enumerate([(392,.16),(392,.1),(523,.42)]): put(fx,tone(f,.6,d,(1,.7,.6,.4,.25)),32.5+[0,.17,.29][i],.13)
for t in np.arange(34.6,39.2,.5): put(mus,snare,t,.13); put(mus,snare,t+.25,.07); put(mus,kick,t,.3)
for a,d in [(39.4,.7),(40.2,.7),(41.0,.6)]: put(fx,whoosh(d),a,.6); put(fx,sweep(160,620,d,1),a,.14)
k=T(1.4); put(fx,bp(R.standard_normal(len(k)),300,900)*np.sin(np.pi*k/1.4)*.7,42.3,.35)
put(fx,tone(1319,.6,.15)+tone(1760,.6,.2),45.75,.2); [put(fx,tone(f,.4,.14,(1,.4)),47.2+i*.09,.13) for i,f in enumerate([523,659,784,1047])]
put(fx,tone(1568,.7,.25)+tone(2093,.7,.25),48.3,.13); put(fx,nz(.03,.006,1500,9000),51.55,.8); put(fx,pop,51.57,.4)
put(fx,tone(659,.9,.35,(1,.3,.1)),52.82,.36); put(fx,tone(523,1.0,.4,(1,.3,.1)),53.12,.36)
def moo(d,f0):
    k=T(d); f=f0*(1+.18*np.sin(np.pi*np.minimum(1,k/d*1.1))-.12*k/d); ph=np.cumsum(f)/SR; s=2*(ph%1)-1
    y=bp(s,200,520)+.6*bp(s,700,1100); return y*np.minimum(1,k/.12)*np.minimum(1,(d-k)/.25)
for t,d,f,g in [(53.55,1.2,118,.5),(54.0,1.1,98,.3),(54.6,.8,140,.28),(55.6,.8,112,.3)]: put(fx,moo(d,f),t,g)
put(fx,boom,53.52,.5)
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same'); duck=np.ones(n); m=min(n,len(v)); duck[:m]=1-.5*np.clip(env[:m]/.06,0,1)
mix=mus*.42*duck+fx*.6*(.55+.45*duck); mix[:m]+=v[:m]*1.05; mix=np.tanh(mix*1.05)*.93
sf.write('ep02_audio.wav',mix,SR); r=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9); print('voice',r(v),'rest',r(mus*.42*duck+fx*.6*(.55+.45*duck)))
