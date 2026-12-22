import json,base64,sys,subprocess,numpy as np,soundfile as sf
sys.path.insert(0,'/home/claude/ref')
T='/root/.claude/projects/-home-claude-selfcqree-bot/6f6b9a9b-6d29-59b2-b865-467ae3e0902c/tool-results/mcp-Speko-audio_synthesize-'
def load(name,f):
    for p in json.load(open(T+f+'.txt')):
        try: d=json.loads(p['text'])
        except Exception: continue
        open(name+'.bin','wb').write(base64.b64decode(d['audio_base64'])); print(name,d['duration_seconds'],'cost',d.get('cost_usd'))
    subprocess.run(['ffmpeg','-v','error','-y','-i',name+'.bin','-ar','48000','-ac','1',name+'.wav'],check=True)
def tighten(src,dst,maxgap=.11,tempo=1.0):
    x,sr=sf.read(src,dtype='float32'); H=int(.01*sr); r=np.array([np.sqrt((x[i:i+H]**2).mean()) for i in range(0,len(x)-H,H)])
    thr=max(.004,np.percentile(r,95)*.045); act=r>thr; keep=[];run=0;G=int(maxgap*100)
    i=0;n=len(act);segs=[]
    while i<n:
        if act[i]:
            j=i
            while j<n and act[j]: j+=1
            segs.append([i,j]); i=j
        else: i+=1
    out=np.zeros(0,'float32'); prev=None; F=int(.005*sr)
    for a,b in segs:
        a0=a if prev is None else max(prev,a-min(a-prev,G)) 
        s=x[a0*H:b*H+ (H*2 if b+2<n else 0)].copy()
        s[:F]*=np.linspace(0,1,F); s[-F:]*=np.linspace(1,0,F)
        out=np.concatenate([out[:-F*1] if len(out) else out,s]); prev=b
    sf.write('/tmp/_t.wav',out,sr); subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/_t.wav','-af',f'atempo={tempo:.3f},loudnorm=I=-15:TP=-1.5',"-ar","48000",dst],check=True)
