import json,re,sys,wave,subprocess
sys.path.insert(0,'.')
from script import S,META
import numpy as np,soundfile as sf
SR=44100;dur=json.load(open('dur.json'));t=0;out=[];buf=[];srt=[];chap=[]
def chunks(x):
    parts=re.findall(r'[^，。：；？]+[，。：；？]?',x);r=[];c=''
    for p in parts:
        if c and len(c+p)>25:r.append(c);c=''
        c+=p
        if p[-1] in '。？；':r.append(c);c=''
    if c:r.append(c)
    return r
for s in S:
    t0=t;B=[]
    if not s.get('kind') or s['id'] in('intro','quiz'): chap.append((t,s.get('title') or {'intro':'開場','quiz':'快問快答'}[s['id']]))
    for i,b in enumerate(s['beats']):
        o=b[1] if len(b)>1 else {};lead=.35 if i==0 else 0
        gap=o.get('gap',.75 if i==len(s['beats'])-1 else .42)
        a,_=sf.read(f"wav/{s['id']}_{i}.wav",dtype='f4');a=a[:,0] if a.ndim>1 else a
        d=len(a)/SR;vs=t+lead;ch=chunks(b[0]);tot=sum(len(c)for c in ch);q=vs;caps=[]
        for k,c in enumerate(ch):
            e=q+d*len(c)/tot;caps.append(dict(s=q-(lead if k==0 else 0),e=e+(gap if k==len(ch)-1 else 0),x=c.rstrip('，。；')));srt.append((q,e,c.rstrip('，。；')));q=e
        end=vs+d+gap;n=round(end*SR);have=sum(map(len,buf));pad=np.zeros(round(vs*SR)-have,'f4');buf+=[pad,a];have+=len(pad)+len(a);buf.append(np.zeros(n-have,'f4'))
        B.append(dict(start=t,voice=vs+d,end=end,caps=caps,**{k:o[k]for k in('p','eq','lim')if k in o}));t=end
    out.append(dict({k:v for k,v in s.items() if k!='beats'},start=t0,end=t,beats=B))
open('data.js','w').write('const D='+json.dumps(dict(meta=META,scenes=out,total=t),ensure_ascii=False))
sf.write('voice.wav',np.concatenate(buf),SR)
f=lambda x:'%02d:%02d:%02d,%03d'%(x//3600,x//60%60,x%60,int(x*1000)%1000)
open('sub.srt','w').write('\n'.join(f'{i+1}\n{f(a)} --> {f(b)}\n{c}\n' for i,(a,b,c) in enumerate(srt)))
open('chap.txt','w').write('\n'.join('%d:%02d %s'%(a//60,a%60,n) for a,n in chap))
print(t,t/60)
