from common import *
import sys,json,re,os
from script import S
from opencc import OpenCC
from pypinyin import lazy_pinyin
cc=OpenCC('t2s');W=int(sys.argv[1]);N=int(sys.argv[2])
def norm(t):
    t=re.sub(r'[^\u4e00-\u9fff]','',cc.convert(t))
    o=[]
    for p in lazy_pinyin(t):
        p=re.sub('^(z|c|s)h',r'\1',p);p=re.sub('ng$','n',p);o.append(p)
    return o
def ed(a,b):
    d=list(range(len(b)+1))
    for i,x in enumerate(a,1):
        q=d[:];d[0]=i
        for j,y in enumerate(b,1):d[j]=min(q[j]+1,d[j-1]+1,q[j-1]+(x!=y))
    return d[-1]
def todo(j):
    f=f'seg/{j[0]}.json'
    if not os.path.exists(f):return True
    d=json.load(open(f))
    return d['want']!=j[1] or d['err']>0
if __name__=='__main__':
    os.makedirs('seg',exist_ok=True)
    jobs=[]
    for s_ in S:
        for i,b in enumerate(s_['beats']):
            x=cc.convert(b[0]).replace('A 十六','诶十六')
            for k,c in enumerate(re.findall(r'[^。？；]+[。？；]?',x)):jobs.append((f"{s_['id']}_{i}_{k}",c))
    jobs=sorted(jobs,key=lambda j:-len(j[1]))
    KEEP=set()
    jobs=[j for j in jobs if j[0] not in KEEP and todo(j)]
    if W==0:print(len(jobs),flush=True)
    import time;time.sleep(3)
    jobs=jobs[W::4]
    a,sr=sf.read('models/me.wav',dtype='f4');p=a[int(.8*sr):int(5*sr)];pt='你好，A I，这是我自己的声音，帮我把我的声音录进去。'
    t=tts();r=asr();e=spk();ref=emb(e,a[int(.8*sr):],sr)
    for k,x in jobs:
        f=f'seg/{k}.json';best=json.load(open(f)) if os.path.exists(f) else None;best=best if best and best['want']==x else None;n=best['n'] if best else 0
        want=norm(x)
        while n<N and not(best and best['err']==0):
            n+=1;g=t.generate(x,pt,p.tolist(),sr,speed=.93,num_steps=4 if n<3 else 8);y=np.array(g.samples,dtype='f4')
            h=hear(r,y,g.sample_rate);er=ed(want,norm(h));sim=float(emb(e,y,g.sample_rate)@ref)
            if best is None or (er,-sim)<(best['err'],-best['sim']):
                best=dict(err=er,sim=sim,len=len(want),want=x,heard=h,dur=len(y)/g.sample_rate);sf.write(f'seg/{k}.wav',y,g.sample_rate)
            best['n']=n;json.dump(best,open(f,'w'),ensure_ascii=False)
