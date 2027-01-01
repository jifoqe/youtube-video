const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const [,,mode,a,b,out]=process.argv;const br=await chromium.launch({args:['--allow-file-access-from-files']});const p=await br.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+__dirname+'/index.html');await p.evaluate(()=>window.ready);
const cdp=await p.context().newCDPSession(p);const snap=async()=>Buffer.from((await cdp.send('Page.captureScreenshot',{format:'jpeg',quality:92})).data,'base64');
if(mode=='still'){const D=await p.evaluate(()=>D);let n=0;fs.mkdirSync('st',{recursive:true});for(const s of D.scenes)for(let i=0;i<s.beats.length;i++){const x=s.beats[i];await p.evaluate(t=>render(t),Math.max(x.start,x.end-.8));
  const over=await p.evaluate(()=>{const l=document.querySelector('.L');const e=[...document.querySelectorAll('.eq')].some(q=>q.offsetWidth>740);return (l&&l.offsetHeight>790?'H'+l.offsetHeight:'')+(e?'W':'')});if(over)console.log(s.id,i,over);fs.writeFileSync(`st/${String(n++).padStart(3,'0')}_${s.id}_${i}.jpg`,await snap())}}
else{const FPS=15;const ff=require('child_process').spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-threads','1','-pix_fmt','yuv420p',out]);ff.stderr.pipe(process.stderr);
 for(let f=+a;f<+b;f++){await p.evaluate(t=>render(t),f/FPS);if(!ff.stdin.write(await snap()))await new Promise(r=>ff.stdin.once('drain',r));if(f%300==0)console.log(f)}ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await br.close()})()
