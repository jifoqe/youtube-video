const INK='#1c2536',RED='#c2452b',BLU='#2b59a6',GRN='#0c7464',YEL='#e0a100',GRY='#8a8f99',TAU=Math.PI*2;
const H={
 tx(g,s,x,y,z=30,c=INK,al='center',w=700){g.font=`${w} ${z}px "Noto Sans TC"`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y)},
 c(g,x,y,r,f,s,w=3){g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}},
 l(g,x1,y1,x2,y2,c=INK,w=4,d){g.beginPath();g.setLineDash(d||[]);g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=w;g.stroke();g.setLineDash([])},
 ar(g,x1,y1,x2,y2,c=INK,w=5){H.l(g,x1,y1,x2,y2,c,w);const a=Math.atan2(y2-y1,x2-x1),k=w*3+4;g.beginPath();g.moveTo(x2+Math.cos(a)*6,y2+Math.sin(a)*6);for(const q of[2.6,-2.6])g.lineTo(x2+Math.cos(a+q)*k,y2+Math.sin(a+q)*k);g.fillStyle=c;g.fill()},
 wv(g,x1,y1,x2,y2,ph,c=RED,n=5,am=12,w=5){const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1);g.save();g.translate(x1,y1);g.rotate(a);g.beginPath();for(let i=0;i<=L;i+=3)g.lineTo(i,am*Math.sin(i/L*n*TAU-ph));g.strokeStyle=c;g.lineWidth=w;g.stroke();g.restore()},
 a(g,o,f){if(o<=0)return;g.save();g.globalAlpha*=Math.min(1,o);f();g.restore()},
 atom(g,x,y,r,f,s,z=28){H.c(g,x,y,r,f,INK,3);if(s)H.tx(g,s,x,y+1,z,'#fff')},
 rnd(i){const v=Math.sin(i*127.1+11.7)*43758.5453;return v-Math.floor(v)}
};
const nuc=(g,x,y,r,n=16)=>{for(let i=0;i<n;i++){const a=i*2.4,q=r*Math.sqrt(i/n);H.c(g,x+q*Math.cos(a),y+q*Math.sin(a),r*.33,i%2?RED:'#6d7482',INK,2)}};
const DG={
clock(g,b,on,t,c){
 if(b<5||b>=9){ // 能階跳躍 + 計數
  const nu=b>=4,f=(t*.8)%1,up=f<.5;
  H.tx(g,nu?'原子核在能階之間跳躍':b<3?'時鐘＝穩定的重複＋計數':'電子在能階之間跳躍',485,60,38,c);
  if(b<3){const a=.5*Math.sin(t*3.5);g.save();g.translate(330,150);g.rotate(a);H.l(g,0,0,0,380,INK,6);H.c(g,0,400,42,c,INK);g.restore();H.l(g,200,150,460,150,INK,8);
   H.tx(g,'重複',330,680,34);H.tx(g,'計數',720,680,34);g.fillStyle=INK;g.fillRect(590,300,260,150);H.tx(g,String(Math.floor(t*3.5/Math.PI)).padStart(4,'0'),720,376,80,'#ffd166');return}
  if(nu)nuc(g,230,360,70);else{nuc(g,230,360,26,8);H.c(g,230,360,130,null,GRY,3);H.c(g,230+130*Math.cos(t*3),360+130*Math.sin(t*3),16,BLU,INK)}
  H.tx(g,nu?'釷-229 原子核':'原子',230,560,32);
  H.l(g,480,500,860,500,INK,6);H.l(g,480,240,860,240,INK,6);H.tx(g,'基態',670,540,30);H.tx(g,'激發態',670,200,30);
  const y=up?500-260*Math.min(1,f*4):240+260*Math.min(1,(f-.5)*4);H.c(g,780,y-24,24,nu?RED:BLU,INK);
  H.wv(g,500,370,690,370,t*12,YEL,4,14);H.tx(g,`已數 ${Math.floor(t*.8)*(1)} 次`,485,670,40,c);
 }else if(b<7){
  H.tx(g,'原子核的能階差（示意，未按比例）',485,60,36,c);
  H.l(g,80,640,420,640,INK,6);H.l(g,80,150,420,150,INK,6);H.ar(g,115,630,115,165,GRY,6);H.tx(g,'一般原子核',250,690,34);H.tx(g,'通常差數千到',260,370,30);H.tx(g,'數百萬 eV',260,415,30);
  H.a(g,on(6),()=>{H.l(g,550,640,890,640,c,6);H.l(g,550,570,890,570,c,6);H.tx(g,'釷-229',720,690,34,c);H.tx(g,'只差約 8.4 eV',720,510,44,RED);H.wv(g,600,605,840,605,t*12,YEL,5,12)});
  if(b==5){H.wv(g,90,500,215,500,t*8,YEL,3,12);H.tx(g,'雷射推不動',720,400,40,RED)}
 }else if(b==7){
  H.tx(g,'148 nm 在光譜的哪裡？',485,70,38,c);const X=v=>90+(v-100)/700*790;
  const gr=g.createLinearGradient(X(380),0,X(750),0);['#6a2fb5','#2b59d6','#1fa055','#e8d21d','#ef8a1d','#c8271f'].forEach((q,i)=>gr.addColorStop(i/5,q));
  g.fillStyle='#d9d4e6';g.fillRect(X(100),300,X(200)-X(100),130);g.fillStyle='#ebe7f3';g.fillRect(X(200),300,X(380)-X(200),130);g.fillStyle=gr;g.fillRect(X(380),300,X(750)-X(380),130);
  H.tx(g,'可見光',X(565),365,36,'#fff');H.tx(g,'紫外光',X(290),365,34);H.tx(g,'真空紫外',X(150),470,26);
  for(const v of[200,400,600,750])H.tx(g,v+' nm',X(v),510,26,GRY);
  const o=on(7,1.2);H.ar(g,X(148),180,X(148),180+105*o,RED,8);H.tx(g,'148 nm',X(148)+30,145,48,RED);
  H.tx(g,'E ＝ hc ／ λ，hc ≈ 1240 eV·nm',485,620,42);
 }else{
  H.tx(g,'電子雲擋在外面，核比較不受干擾',485,60,38,c);
  for(let i=0;i<4;i++)H.c(g,485,390,110+i*42,null,`rgba(43,89,166,${.75-i*.15})`,5);nuc(g,485,390,55);
  for(let i=0;i<8;i++){const a=(i+.5)/8*TAU,q=330-40*((t*1.2+i*.3)%1);H.ar(g,485+Math.cos(a)*(q+60),390+Math.sin(a)*(q+10)*.95,485+Math.cos(a)*q*.86,390+Math.sin(a)*(q-10)*.86,RED,5)}
  H.tx(g,'外界電場、磁場',485,725,30,RED);
 }},
neutrino(g,b,on,t,c){
 if(b<3){H.tx(g,'DEAP-3600 偵測器',485,50,38,c);H.l(g,40,190,930,190,INK,6);H.tx(g,'地面',100,160,28);
  H.c(g,830,105,46,YEL,INK);H.tx(g,'太陽',740,105,30);
  H.ar(g,120,200,120,500,GRY,5);H.tx(g,'2 km',185,350,36,GRY,'center',900);
  H.c(g,500,500,190,'#dbe9f5',INK,8);H.c(g,500,500,160,'#b9d6ec');H.tx(g,'液態氬',500,490,42);H.tx(g,'3,269 kg',500,540,34);
  for(let i=0;i<14;i++){const k=(t*.35+H.rnd(i))%1,x=880-k*850+H.rnd(i+30)*260-60,y=120+k*700;if(y>190||x>700){H.a(g,.8,()=>{H.l(g,x,y,x+28,y-24,RED,4);H.c(g,x,y,7,RED)})}}
  H.tx(g,'微中子幾乎全部直接穿過',500,725,32,RED);
 }else if(b<5){H.tx(g,'氬核吸收一個電子微中子',485,60,38,c);const k=(t%3.6)/3.6,hit=k>.35;
  nuc(g,430,370,85,22);H.tx(g,hit?'鉀-40':'氬-40',430,520,44,hit?RED:INK);H.tx(g,hit?'質子 19・中子 21':'質子 18・中子 22',430,570,32);
  if(!hit){const q=k/.35;H.c(g,60+q*280,370-(1-q)*120,14,GRN,INK);H.tx(g,'νₑ',60+q*280,320-(1-q)*120,40,GRN)}
  else{const q=(k-.35)/.65;H.c(g,520+q*380,340-q*180,16,BLU,INK);H.tx(g,'e⁻',520+q*380,295-q*180,40,BLU);H.c(g,430,370,110+q*60,null,`rgba(194,69,43,${1-q})`,6)}
  H.a(g,on(4),()=>{H.tx(g,'質量數 40 ＝ 40 ＋ 0',485,640,38);H.tx(g,'電荷數 18 ＝ 19 － 1',485,695,38)});
 }else if(b<6){H.tx(g,'800 多天的資料裡',485,60,38,c);const Y=v=>620-v*75;H.l(g,120,620,880,620,INK,5);H.l(g,120,620,120,130,INK,5);
  for(let v=0;v<=6;v+=2)H.tx(g,v,85,Y(v),30,GRY);
  const o=on(5,1.5);g.fillStyle=GRY;g.fillRect(240,Y(.48*o),180,620-Y(.48*o));H.tx(g,'0.48',330,Y(.48)-35,44);H.tx(g,'預期背景',330,665,34);
  for(let i=0;i<6;i++)if(o*6>i){g.fillStyle=RED;g.fillRect(580,Y(i+1)+4,180,67)}H.tx(g,'6',670,Y(6)-35,54,RED);H.tx(g,'實際候選事件',670,665,34);
 }else{H.tx(g,'「證據」與「發現」的門檻',485,60,38,c);const X=v=>130+v*135;
  g.beginPath();g.moveTo(X(0),560);for(let v=0;v<=5.6;v+=.05)g.lineTo(X(v),560-360*Math.exp(-v*v/2));g.lineTo(X(5.6),560);g.fillStyle='#d5dfee';g.fill();g.strokeStyle=c;g.lineWidth=4;g.stroke();
  H.l(g,100,560,920,560,INK,5);for(let v=0;v<6;v++)H.tx(g,v+'σ',X(v),600,32,v==4||v==5?INK:GRY);
  H.ar(g,X(4),330,X(4),540,RED,8);H.tx(g,'這次 4.0σ',X(4),290,40,RED);H.a(g,on(6),()=>{H.l(g,X(5),160,X(5),560,INK,5,[14,10]);H.tx(g,'發現 5σ',X(5),130,36)});
  H.tx(g,'背景剛好湊成這樣的機會，越往右越小',485,690,32);}},
magnet(g,b,on,t,c){
 if(b==1){H.tx(g,'用磁場把電漿關住',485,60,38,c);for(let i=0;i<12;i++){const a=i/12*TAU,x=485+300*Math.cos(a),y=390+210*Math.sin(a);g.save();g.translate(x,y);g.rotate(Math.atan2(210*Math.sin(a),300*Math.cos(a)));g.fillStyle=c;g.fillRect(-55,-16,110,32);g.restore()}
  g.save();g.translate(485,390);g.scale(1,.7);for(let i=0;i<3;i++)H.c(g,0,0,300-8*i,null,['#f3a68f','#e9704f','#fff'][i],[64,40,10][i]);g.restore();
  for(let i=0;i<10;i++){const a=t*1.6+i/10*TAU;H.c(g,485+296*Math.cos(a),390+207*Math.sin(a),8,YEL)}H.tx(g,'高溫電漿',485,390,40,RED);H.tx(g,'藍色：超導磁鐵（俯視示意）',485,715,30);return}
 if(b==5){H.tx(g,'強化學習：試一次，打一次分數',485,60,38,c);const N=['AI 放缺陷','模擬電流','提高就加分'],P=[[485,200],[760,540],[210,540]];const k=Math.floor(t*1.1)%3;
  P.forEach((p,i)=>{const q=P[(i+1)%3];const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);H.ar(g,p[0]+dx/L*150,p[1]+dy/L*100,q[0]-dx/L*160,q[1]-dy/L*110,i==k?RED:GRY,8)});
  P.forEach((p,i)=>{g.fillStyle=i==k?c:'#dfe6f1';g.fillRect(p[0]-130,p[1]-55,260,110);H.tx(g,N[i],p[0],p[1],38,i==k?'#fff':INK)});H.tx(g,'重複幾百輪',485,420,38);return}
 if(b==6||b==7){H.tx(g,'最大電流密度（無缺陷＝1）',485,60,38,c);const o=on(6,1.5),R=[['隨機缺陷',.1,GRY,'約 0.1'],['完全無缺陷',1,BLU,'1'],['AI 設計缺陷',1.5,RED,'約 1.5']];
  R.forEach((r,i)=>{const h=300*r[1]*o,x=170+i*270;g.fillStyle=r[2];g.fillRect(x,610-h,150,h);H.tx(g,r[3],x+75,575-h,44,r[2]);H.tx(g,r[0],x+75,655,34)});H.l(g,110,610,870,610,INK,5);H.tx(g,'依「15 倍」與「近五成」換算，模擬結果',485,715,28,GRY);return}
 // 渦旋薄膜
 const pin=b>=4;H.tx(g,pin?'缺陷釘住渦旋':'電流推著磁通渦旋跑',485,60,38,c);g.fillStyle='#dfe6f1';g.fillRect(90,150,790,440);g.strokeStyle=INK;g.lineWidth=4;g.strokeRect(90,150,790,440);
 for(let i=0;i<12;i++){const x0=160+(i%4)*195+(i>>2)%2*60,y0=215+(i>>2)*150;let x=x0,y=y0;if(!pin){y=150+((y0-150+t*90)%440);}else{x+=4*Math.sin(t*6+i);y+=4*Math.cos(t*5+i);H.c(g,x0,y0,36,INK)}
  if(y<180||y>560)continue;for(let k=0;k<3;k++){g.beginPath();g.arc(x,y,13+k*9,t*5+k,t*5+k+4.4);g.strokeStyle=pin?'#ffd166':RED;g.lineWidth=4;g.stroke()}H.c(g,x,y,6,pin?'#ffd166':RED)}
 H.ar(g,90,640,350+20*Math.sin(t*3),640,BLU,9);H.tx(g,'電流 I',450,640,36,BLU);
 if(!pin){H.ar(g,925,250,925,440,RED,8);H.tx(g,'受力',890,480,0);H.tx(g,'渦旋受力向下，移動就發熱',650,710,32,RED)}else H.tx(g,'黑點＝缺陷，渦旋停住，損耗變小',560,710,32,INK);},
nickel(g,b,on,t,c){
 const cube=(x0,y0,z,miss,rot,allNi)=>{const P=[];const n=3;const pr=(i,j,k)=>{let X=i-1,Y=j-1,Z=k-1;const a=rot,ca=Math.cos(a),sa=Math.sin(a);[X,Z]=[X*ca-Z*sa,X*sa+Z*ca];const e=.45;const Y2=Y*Math.cos(e)-Z*Math.sin(e),Z2=Y*Math.sin(e)+Z*Math.cos(e);const s=z*(1+Z2*.07);return[x0+X*s,y0+Y2*s,Z2]};
  const E=[];let id=0;for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){const a=pr(i,j,k);P.push([a,(i+j+k)%2]);for(const[u,v,w]of[[1,0,0],[0,1,0],[0,0,1]])if(i+u<n&&j+v<n&&k+w<n){E.push([a,pr(i+u,j+v,k+w),id++])}}
  E.forEach(e=>{const m=miss&&H.rnd(e[2]*3+5)<.29;H.l(g,e[0][0],e[0][1],e[1][0],e[1][1],m?'#d8d3c5':BLU,m?3:7,m?[6,10]:null)});
  P.sort((a,b)=>a[0][2]-b[0][2]).forEach(p=>H.c(g,p[0][0],p[0][1],20+3*p[0][2],allNi?GRN:(p[1]?RED:YEL),INK,3));return E};
 if(b==1){H.tx(g,'普魯士藍的立方骨架',485,60,38,c);cube(485,385,148,0,.5+t*.15,0);H.c(g,210,705,16,RED,INK);H.c(g,250,705,16,YEL,INK);H.tx(g,'金屬離子',340,705,30);H.l(g,560,705,640,705,BLU,8);H.tx(g,'氰根橋 CN⁻',740,705,30)}
 else if(b==2){H.tx(g,'鎳的偏好：平面四方形 → 層狀',485,60,38,c);for(let L=0;L<3;L++){const y=210+L*180,o=Math.min(1,Math.max(0,(t-10)*.0+on(2,1.5)*3-L));H.a(g,o,()=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=190+i*170+j*80,yy=y+j*70;if(i<3)H.l(g,x,yy,x+170,yy,BLU,6);if(j<1)H.l(g,x,yy,x+80,yy+70,BLU,6);H.c(g,x,yy,20,GRN,INK)}})}H.tx(g,'一層一層，層與層之間沒有橋',485,715,32)}
 else if(b==7){H.tx(g,'配位數與形狀',485,60,38,c);const M=[['平面四方形','配位數 4',[[-90,-35],[90,-35],[-70,45],[70,45]]],['四面體','配位數 4',[[0,-110],[-95,55],[95,45],[15,95]]],['八面體','配位數 6',[[0,-120],[0,120],[-100,-25],[100,-25],[-65,40],[65,40]]]];
  M.forEach((m,i)=>{const x=180+i*305,y=350;m[2].forEach(p=>{H.l(g,x,y,x+p[0],y+p[1],INK,6);H.c(g,x+p[0],y+p[1],22,BLU,INK)});H.c(g,x,y,32,GRN,INK);H.tx(g,m[0],x,560,38);H.tx(g,m[1],x,610,30,GRY)})}
 else{H.tx(g,b==3?'100°C 合成：全鎳立方骨架':b<5?'約 29% 的橋不見了，骨架還在':'質子穿過骨架',485,60,38,c);const E=cube(485,385,148,b>=4,.6+t*.12,1);
  if(b>=5&&b!=7)for(let i=0;i<7;i++){const k=(t*.3+i/7)%1,x=120+k*740,y=370+150*Math.sin(k*9+i*1.7)*.8;H.c(g,x,y,19,'#fff',RED,5);H.tx(g,'H⁺',x,y,20,RED)}
  H.c(g,230,705,16,GRN,INK);H.tx(g,'鎳離子',310,705,30);if(b>=4){H.l(g,420,705,490,705,'#b9b3a2',4,[6,10]);H.tx(g,'缺少的橋',570,705,30)}if(b>=5)H.tx(g,'質子導電',770,705,30,RED)}},
oled(g,b,on,t,c){
 if(b<4){H.tx(g,'電激發後的兩種激發態',485,60,38,c);H.l(g,90,620,880,620,INK,6);H.tx(g,'基態',485,665,32);H.l(g,120,220,400,220,BLU,7);H.l(g,540,300,860,300,RED,7);H.tx(g,'單重態 1/4',260,140,38,BLU);H.tx(g,'三重態 3/4',700,220,38,RED);
  const sp=(x,y,u,c)=>H.ar(g,x,y+(u?22:-22),x,y+(u?-22:22),c,6);const f=(t*1.4)%1,s=(t*.28)%1;
  sp(190,220,1,BLU);sp(225,220,0,BLU);sp(610,300,1,RED);sp(645,300,1,RED);
  H.a(g,b>=2?1:.25,()=>{H.ar(g,320,235,320,605,BLU,5);H.c(g,320,235+f*360,16,BLU,INK);H.ar(g,780,315,780,605,RED,5);H.c(g,780,315+s*290,16,RED,INK);H.tx(g,'螢光：快',200,430,36,BLU);H.tx(g,'磷光：慢',660,460,36,RED)});
  if(b==3)H.tx(g,'停太久 → 互相碰撞 → 分子損壞',485,720,34,RED);return}
 if(b<7){H.tx(g,'兩側基團往哪邊扭？（示意）',485,60,38,c);[['同向',1,15],['反向',-1,80]].forEach((m,i)=>{const y=220+i*230,w=.55*Math.min(1,on(4,1.5));const ring=(x,a)=>{g.save();g.translate(x,y);g.scale(1,Math.cos(a)*.9);g.rotate(a*.8);g.beginPath();for(let k=0;k<6;k++)g.lineTo(62*Math.cos(k*TAU/6),62*Math.sin(k*TAU/6));g.closePath();g.fillStyle=i?'#f2c9bd':'#c9d8ef';g.fill();g.strokeStyle=INK;g.lineWidth=5;g.stroke();g.restore()};
   H.l(g,180,y,500,y,INK,6);ring(340,0);ring(180,w*1.3);ring(500,w*1.3*m[1]);H.ar(g,180,y-85,180+45,y-85,RED,6);H.ar(g,500,y-85,500+45*m[1],y-85,RED,6);H.tx(g,m[0],60,y,36);
   H.a(g,on(5),()=>{const k=(t*.5)%1*160,al=Math.exp(-k/m[2]);H.c(g,690,y,58,`rgba(43,110,230,${al})`,INK,4);H.tx(g,m[2]+' μs',845,y,52,i?RED:BLU)})});
  H.a(g,on(6),()=>{g.fillStyle='#e7f0e9';g.fillRect(150,580,670,120);H.tx(g,'放進塑膠薄膜：12 μs',485,640,46,GRN)});return}
 H.tx(g,'藍光消失得多快？越短越好',485,60,38,c);const R=[['反向扭',80,GRY],['同向扭',15,BLU],['薄膜中',12,GRN],['銥材料',1.2,RED]];const o=on(7,1.2);R.forEach((r,i)=>{const y=190+i*120;H.tx(g,r[0],200,y,36,INK,'right');g.fillStyle=r[2];g.fillRect(230,y-32,Math.max(4,r[1]*6.3*o),64);H.tx(g,i==3?'約 1 μs（依「快約 10 倍」估）':r[1]+' μs',250+r[1]*6.3*o,y,i==3?30:38,r[2],'left')});H.tx(g,'磷光壽命（微秒）',485,690,30,GRY)},
battery(g,b,on,t,c){
 if(b<3){H.tx(g,'充電中：鋰離子往負極移動',485,60,38,c);g.fillStyle='#f2c9bd';g.fillRect(90,210,230,400);g.fillStyle='#d5d8dd';g.fillRect(650,210,230,400);g.fillStyle='#eef3f8';g.fillRect(320,210,330,400);H.l(g,485,210,485,610,GRY,4,[12,12]);g.strokeStyle=INK;g.lineWidth=5;g.strokeRect(90,210,790,400);
  H.tx(g,'正極',205,650,38,RED);H.tx(g,'負極',765,650,38);for(let i=0;i<9;i++){const k=(t*.22+i/9)%1,x=170+k*630,y=265+(i*131%300);H.c(g,x,y,24,YEL,INK);H.tx(g,'Li⁺',x,y,20)}
  H.l(g,205,210,205,140,INK,5);H.l(g,205,140,765,140,INK,5);H.l(g,765,140,765,210,INK,5);for(let i=0;i<5;i++){const k=(t*.3+i/5)%1;H.c(g,205+k*560,140,13,BLU,INK)}H.tx(g,'e⁻ 走外電路',485,178,28,BLU);if(b==2)H.tx(g,'電子來自：鈷、鎳等金屬（氧化數上升）',485,710,34,RED);return}
 if(b<6){H.tx(g,b==3?'研磨後，銅離子進入鋰鹽':b==4?'銅抓住氧，鋰順利離開':'陰離子失去電子 ＝ 氧化',485,60,38,c);const o=on(3,3);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const x=170+i*155,y=180+j*135;H.atom(g,x,y,34,RED,'O',30);const gone=b>=4&&(i+j)%2==0;let lx=x+76,ly=y+66;if(gone){const k=Math.min(1,Math.max(0,on(4,6)*1.3-H.rnd(i*4+j)*.3));lx+=k*(900-lx+200)}if(i<4&&j<3){H.atom(g,lx,ly,22,YEL,'Li',20)}}
  for(let k=0;k<4;k++){const tx=[247,557,402,712][k],ty=[180,180,450,450][k],x=-60+(tx+60)*o;if(b>=4&&o>=1){H.l(g,tx-45,ty,tx+45,ty,GRN,10)}H.atom(g,x,ty,28,GRN,'Cu',22)}
  if(b==5)for(let i=0;i<5;i++){const k=(t*.5+i/5)%1,x=170+i*155;H.a(g,1-k,()=>{H.c(g,x+18,170-k*70,12,BLU,INK);H.tx(g,'e⁻',x+48,165-k*70,26,BLU)})}
  H.tx(g,'示意圖，非實際晶體結構',485,725,28,GRY);return}
 H.tx(g,'循環 400 次後的容量',485,60,38,c);const o=on(6,1.8);[['開始',1,GRN],['400 次後',1-.28*o,RED]].forEach((r,i)=>{const x=220+i*330,h=400;g.fillStyle='#ece8db';g.fillRect(x,180,200,h);g.fillStyle=r[2];g.fillRect(x,180+h*(1-r[1]),200,h*r[1]);g.strokeStyle=INK;g.lineWidth=6;g.strokeRect(x,180,200,h);g.fillStyle=INK;g.fillRect(x+65,155,70,25);H.tx(g,Math.round(r[1]*100)+'%',x+100,400,60,'#fff');H.tx(g,r[0],x+100,625,36)});H.tx(g,'硒化亞銅配方；754 Wh/kg 是另一個硫化亞銅配方',485,705,30)},
hebe(g,b,on,t,c){
 if(b<3){g.fillStyle='#14122b';g.fillRect(3,3,964,754);for(let i=0;i<110;i++)H.c(g,H.rnd(i)*960+5,H.rnd(i+200)*740+8,1+H.rnd(i+400)*2.2,`rgba(255,255,255,${.35+.5*Math.abs(Math.sin(t+i))})`);
  const gl=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'#fff');q.addColorStop(.2,col);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};gl(360,300,190,'#e59b5a');gl(690,420,80+8*Math.sin(t*2),'#7db4ff');H.tx(g,'GN-z11 星系',360,500,34,'#fff');H.tx(g,'Hebe',690,520,40,'#9cc8ff');H.tx(g,'示意圖',890,50,26,'#aaa');
  H.l(g,90,640,880,640,'#fff',5);const X=v=>90+v/138*790;H.c(g,X(0),640,11,'#fff');H.c(g,X(4.4),640,12,'#ffd166');H.c(g,X(138),640,11,'#fff');H.tx(g,'大霹靂',90,690,26,'#fff');H.tx(g,'4.4 億年',X(4.4)+45,600,30,'#ffd166');H.tx(g,'現在，138 億年',810,690,26,'#fff');return}
 if(b==3){H.tx(g,'光譜裡有誰？（示意）',485,60,38,c);H.l(g,90,600,890,600,INK,5);g.beginPath();const o=on(3,2);for(let x=90;x<=90+800*o;x+=2){let y=585+5*Math.sin(x*1.3)+4*Math.sin(x*.47);y-=330*Math.exp(-(((x-260)/12)**2))+240*Math.exp(-(((x-690)/12)**2));g.lineTo(x,y)}g.strokeStyle=c;g.lineWidth=5;g.stroke();H.tx(g,'氦離子',260,215,38,RED);H.tx(g,'氫',690,305,38,BLU);H.tx(g,'重元素：沒有看到',475,480,34,GRY);H.l(g,370,540,580,540,GRY,4,[10,10]);H.tx(g,'波長 →',840,645,28);return}
 if(b<=6){H.tx(g,b==4?'氦離子發光的過程':'打掉最後一顆電子要多少能量？',485,60,38,c);
  if(b==4){const k=(t%4)/4;nuc(g,400,380,34,4);H.tx(g,'He',400,450,34);H.c(g,400,380,120,null,GRY,3);H.c(g,400,380,200,null,GRY,3);if(k<.45){const q=k/.45;H.wv(g,40+q*100,380,180+q*100,380,t*14,YEL,4,14);H.c(g,400-120*Math.cos(.3),380-120*Math.sin(.3),16,BLU,INK);H.tx(g,'高能光子打掉電子',485,680,36)}else{const q=(k-.45)/.55,r=200-80*Math.min(1,q*2);H.c(g,400+r*Math.cos(q*5),380-r*Math.sin(q*5),16,BLU,INK);if(q>.4)H.wv(g,560+q*120,300,700+q*150,250,t*14,RED,4,12);H.tx(g,'電子落回來，放出氦離子譜線',485,680,36,RED)}return}
  const o=on(5,1.5);[['氫 H（Z＝1）',13.6,BLU],['氦離子 He⁺（Z＝2）',54.4,RED]].forEach((r,i)=>{const x=200+i*350,h=r[1]*7.8*o;g.fillStyle=r[2];g.fillRect(x,600-h,190,h);H.tx(g,(r[1]*o).toFixed(1)+' eV',x+95,565-h,46,r[2]);H.tx(g,r[0],x+95,645,34)});H.l(g,120,600,850,600,INK,5);H.tx(g,'能量 ∝ Z²',485,710,38);return}
 H.tx(g,'宇宙膨脹，把波長拉長',485,60,38,c);const k=on(7,5);H.wv(g,110,230,110+760,230,t*5,'#6a2fb5',22,46,6);H.tx(g,'出發時：164 nm，紫外光',485,330,36,'#6a2fb5');H.a(g,Math.max(k,b>7?1:0),()=>{H.wv(g,110,510,870,510,t*2,RED,22-19.5*(b>7?1:k),60,7);H.tx(g,'到達時：約 1900 nm，紅外線',485,630,36,RED)});H.tx(g,'紅移 z ＝ 10.6，波長變成 11.6 倍',485,705,34)},
chip(g,b,on,t,c){
 if(b==1){H.tx(g,'十二月十七日公告',485,70,38,c);H.tx(g,'約 226 億美元',485,260,96,c,'center',900);H.tx(g,'德州布拉索斯郡',485,380,48);g.fillStyle=c;const o=on(1,2);[120,300,480,660].forEach((x,i)=>{const h=120*Math.min(1,Math.max(0,o*4-i));g.fillRect(x+20,650-h,160,h)});H.l(g,90,650,880,650,INK,6);H.tx(g,'先進晶圓廠（2 奈米技術據報導）',485,705,32);return}
 if(b==5){H.tx(g,'同樣的材料，形狀不同',485,60,38,c);const w=(y,L,h,col,n)=>{g.fillStyle=col;g.fillRect(120,y-h/2,L,h);for(let i=0;i<5;i++){const k=(t*(h/120)+i/5)%1;H.c(g,120+k*L,y,Math.min(12,h/2.4),'#ffd166',INK,2)}H.tx(g,n,120,y+h/2+45,36,INK,'left')};w(200,720,28,GRY,'長、細：電阻 R');w(430,360,56,c,'長度一半、截面積兩倍：電阻 R／4');H.tx(g,'電阻小 → 發熱少、電壓降小',485,660,42,RED);return}
 if(b==6||b==7){H.tx(g,'A16 與加強版 2 奈米（N2P）相比',485,60,38,c);const o=on(6,1.5);[['同功耗，速度',8,10,'+8～10%',GRN],['同速度，功耗',15,20,'－15～20%',RED]].forEach((r,i)=>{const y=240+i*210;H.tx(g,r[0],110,y-60,38,INK,'left');g.fillStyle='#e6e2d5';g.fillRect(110,y-25,560,70);g.fillStyle=r[4];g.fillRect(110,y-25,560*r[1]/25*o,70);g.globalAlpha=.45;g.fillRect(110+560*r[1]/25*o,y-25,560*(r[2]-r[1])/25*o,70);g.globalAlpha=1;H.tx(g,r[3],790,y+10,42,r[4])});H.tx(g,'深色為下限，淺色為上限；數字為媒體引述',485,690,30,GRY);return}
 const back=b>=4&&b!=8;
 if(b==8){H.tx(g,'「2 奈米」是世代名稱',485,60,38,c);['3 奈米','2 奈米','A16','A14'].forEach((n,i)=>{const x=150+i*223;H.a(g,Math.min(1,Math.max(0,on(8,2)*4-i)),()=>{g.fillStyle=i==2?c:'#dbe9e5';g.fillRect(x-85,310,170,130);H.tx(g,n,x,375,42,i==2?'#fff':INK);if(i<3)H.ar(g,x+92,375,x+126,375,INK,5)})});H.tx(g,'就像車款的年份，不是量出來的線寬',485,570,38);return}
 H.tx(g,back?'背面供電：各走各的路':b==2?'晶片剖面（示意）':'傳統：訊號和電源擠在正面',485,60,38,c);
 const Y=430;g.fillStyle='#c9ccd2';g.fillRect(90,Y,790,60);H.tx(g,'電晶體層',485,Y+30,32);
 for(let r=0;r<4;r++)for(let i=0;i<9;i++){const pw=!back&&i%3==1;const x=110+i*86;g.fillStyle=pw?RED:BLU;g.fillRect(x,130+r*72,pw?52:back?34:52,34);if(back){g.fillRect(x+44,130+r*72,34,34)}}
 if(back){const o=on(4,1.5);H.a(g,o,()=>{g.fillStyle=RED;for(let i=0;i<4;i++){g.fillRect(120+i*200,Y+80+(1-o)*80,140,90);g.fillRect(175+i*200,Y+60,30,30)}})}
 const N=8;for(let i=0;i<N;i++){const k=(t*.5+i/N)%1;if(back){H.c(g,190+(i%4)*200,Y+170-k*110,12,'#ffd166',INK,2)}else H.c(g,222+(i%3)*258,130+k*290,11,'#ffd166',INK,2)}
 H.c(g,0,0,0);g.fillStyle=BLU;g.fillRect(230,690,40,30);H.tx(g,'訊號線',330,705,30);g.fillStyle=RED;g.fillRect(530,690,40,30);H.tx(g,'電源線',630,705,30);H.tx(g,'正面',48,250,26,GRY);H.tx(g,'背面',48,Y+130,26,GRY)}
};
