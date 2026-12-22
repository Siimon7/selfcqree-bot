import json,re,difflib,sys,numpy as np,soundfile as sf
V='/home/claude/vo2/ep02_vo.wav'; W=json.load(open('/home/claude/vo2/ep02_words.json'))
T=[w for l in open('/home/claude/selfcqree-bot/studio/fomo/ep02/lines.txt') for w in l.split()]
n=lambda s:re.sub(r"[^a-z']","",s.lower()); sm=difflib.SequenceMatcher(None,[n(x) for x in T],[n(a) for a,_ in W],autojunk=False)
t=[None]*len(T)
for o,a,b,c,d in sm.get_opcodes():
    if o=='equal':
        for k in range(b-a): t[a+k]=W[c+k][1]
    elif d>c:
        s0=W[c][1]; s1=W[d][1] if d<len(W) else sf.info(V).duration-.3
        L=[len(x)+1 for x in T[a:b]]; q=0
        for k,l in enumerate(L): t[a+k]=s0+(s1-s0)*q/sum(L); q+=l
known=[(i,x) for i,x in enumerate(t) if x is not None]; t=list(np.interp(range(len(T)),[i for i,_ in known],[x for _,x in known]))
caps=[]; WEAK=set("a an the to of on at in and or your you're he's it's like so".split()); a=0
def split(w):
    N=len(w); best={0:(0,[])}
    for e in range(1,N+1):
        for b in range(max(0,e-4),e):
            if b not in best: continue
            txt=' '.join(w[b:e]); k=len(txt)
            if k>17 and e-b>1: continue
            cost=best[b][0]+(k-12)**2/20+(9 if n(w[e-1]) in WEAK and e<N else 0)+(8 if k<4 and N>1 else 0)
            if e not in best or cost<best[e][0]: best[e]=(cost,best[b][1]+[(b,e)])
    return best[N][1]
while a<len(T):
    b=a
    while T[b][-1] not in '.,?': b+=1
    b+=1
    for u,v in split(T[a:b]): caps.append([re.sub(r'[.,]$','',' '.join(T[a+u:a+v])).upper(),round(max(0,t[a+u]-.04),2)])
    a=b
D=sf.info(V).duration+.05
for i,c in enumerate(caps): c.append(caps[i+1][1] if i+1<len(caps) else round(D,2))
x,sr=sf.read(V); H=sr//30; e=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x),H)]); e=np.repeat((e/np.percentile(e,95))[::2],2); env=[round(float(min(1,v)),2) for v in e[1:]]
s=open('scene_ep02.js').read().replace('__CAPS__',json.dumps(caps)).replace('__ENV__',json.dumps(env)).replace('__END__',f'{D:.3f}')
import shutil,os; shutil.rmtree('ep02',ignore_errors=True); shutil.copytree('work','ep02')
open('ep02/index.html','w').write((open('kit_head.html').read()+'\n'+s).replace('__SPEC__','{}').replace('__DURATION__',f'{D:.3f}'))
json.dump(caps,open('ep02_caps.json','w')); print(D,len(caps),[c[0] for c in caps])
