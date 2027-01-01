import json,glob,re,numpy as np,soundfile as sf
from script import S
SR=44100;d={};import subprocess,os
os.makedirs('wav',exist_ok=True)
for s in S:
    for i,b in enumerate(s['beats']):
        fs=sorted(glob.glob(f"seg/{s['id']}_{i}_*.wav"),key=lambda f:int(f[:-4].split('_')[-1]));out=[]
        for f in fs:
            a,sr=sf.read(f,dtype='f4');e=np.abs(a);nz=np.where(e>.012)[0];a=a[max(0,nz[0]-int(.05*sr)):nz[-1]+int(.1*sr)]
            n=int(.01*sr);a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n);a*=.09/np.sqrt((a[np.abs(a)>.01]**2).mean())
            if out:out.append(np.zeros(int(.28*sr),'f4'))
            out.append(a)
        sf.write('t24.wav',np.concatenate(out),sr)
        k=f"{s['id']}_{i}";subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t24.wav','-af','atempo=1.08,highpass=f=70,treble=g=3:f=3500','-ar',str(SR),f'wav/{k}.wav'],check=True)
        d[k]=sf.info(f'wav/{k}.wav').duration
json.dump(d,open('dur.json','w'));print(len(d),sum(d.values()))
