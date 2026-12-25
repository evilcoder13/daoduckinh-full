'use strict';
// Vẽ thủy mặc bằng Canvas 2D. Mọi hình đều sinh ra bằng mã.
const Paint=(()=>{
 const cv=document.getElementById('cv'),g=cv.getContext('2d');
 let W,H,D,S,art=null;
 const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${a})`};
 const mk=(w,h,f,q=1.5)=>{const c=document.createElement('canvas');c.width=w*q;c.height=h*q;const x=c.getContext('2d');x.scale(q,q);f(x);c.w=w;c.h=h;return c};
 function resize(){D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;S=Math.min(H/840,W/590);}
 addEventListener('resize',resize);resize();

 function mountain(seed,p){
  const r=rng(seed),w=520,h=420;
  return mk(w,h,x=>{
   for(let k=0;k<3;k++){
    const pk=w*(.3+.4*r()),top=30+k*70+r()*50,sp=70+r()*60,pts=[];
    let n1=r()*9,n2=r()*9;
    for(let i=0;i<=w;i+=6){
     const d=Math.abs(i-pk)/sp;let y=top+(h-top)*(1-1/(1+d*d*.42));
     y+=9*Math.sin(i/17+n1)+6*Math.sin(i/7.3+n2)+4*(r()-.5);pts.push([i,y]);
    }
    const path=()=>{x.beginPath();x.moveTo(0,h);pts.forEach(q=>x.lineTo(q[0],q[1]));x.lineTo(w,h);x.closePath()};
    let gr=x.createLinearGradient(0,top,0,h-20);gr.addColorStop(0,p.paper);gr.addColorStop(.6,rgba(p.paper,.85));gr.addColorStop(1,rgba(p.paper,0));
    path();x.fillStyle=gr;x.fill();
    gr=x.createLinearGradient(0,top,0,h-50);const c=k<1?p.far:p.ink,a=[.55,.5,.62][k];
    gr.addColorStop(0,rgba(c,a));gr.addColorStop(.45,rgba(c,a*.42));gr.addColorStop(1,rgba(c,0));path();x.fillStyle=gr;x.fill();
    x.save();path();x.clip();
    for(let i=0;i<150;i++){
     const q=pts[r()*pts.length|0],s=Math.sign(q[0]-pk)||1;let X=q[0],Y=q[1]+r()*130;
     x.strokeStyle=rgba(p.ink,.05+.13*r()*(1-(Y-top)/h));x.lineWidth=.8+r()*3;x.beginPath();x.moveTo(X,Y);
     for(let j=0;j<4;j++){X+=s*(2+r()*9);Y+=8+r()*15;x.lineTo(X,Y)}x.stroke();
    }x.restore();
    x.strokeStyle=rgba(p.ink,.5);x.lineJoin='round';
    for(let i=1;i<pts.length;i++){if(pts[i][1]>h-110)continue;x.lineWidth=.6+1.8*r();x.beginPath();x.moveTo(...pts[i-1]);x.lineTo(...pts[i]);x.stroke()}
   }
   // chân núi tan vào sương, không để mép cắt
   x.globalCompositeOperation='destination-out';
   let e=x.createLinearGradient(0,0,w,0);e.addColorStop(0,'#000');e.addColorStop(.22,'transparent');e.addColorStop(.78,'transparent');e.addColorStop(1,'#000');x.fillStyle=e;x.fillRect(0,0,w,h);
   e=x.createLinearGradient(0,h*.55,0,h);e.addColorStop(0,'transparent');e.addColorStop(1,'#000');x.fillStyle=e;x.fillRect(0,0,w,h);
  },1.2);
 }
 function pine(seed,p,kind){
  const r=rng(seed),w=170,h=200;
  return mk(w,h,x=>{
   x.lineCap='round';x.strokeStyle=rgba(p.ink,.85);let X=85,Y=195;const lean=(r()-.5)*9;
   const P=[[X,Y]];for(let i=0;i<9;i++){X+=lean+(r()-.5)*13;Y-=17;P.push([X,Y])}
   for(let i=1;i<P.length;i++){x.lineWidth=9-i*.8;x.beginPath();x.moveTo(...P[i-1]);x.lineTo(...P[i]);x.stroke()}
   for(let i=3;i<P.length;i++){
    const s=i%2?1:-1,l=(kind==='bare'?46:58)*(1.15-i/12)*(.8+r()*.4),bx=P[i][0]+s*l,by=P[i][1]-4-r()*10;
    x.lineWidth=2.4;x.strokeStyle=rgba(p.ink,.8);x.beginPath();x.moveTo(...P[i]);x.quadraticCurveTo(P[i][0]+s*l*.5,by+9,bx,by);x.stroke();
    if(kind==='bare'){for(let j=0;j<4;j++){x.lineWidth=1;const q=.4+j*.18;x.beginPath();x.moveTo(P[i][0]+s*l*q,by+4);x.lineTo(P[i][0]+s*l*q+s*12*r(),by-14-r()*12);x.stroke()}continue}
    for(let j=0;j<5;j++){const cx=P[i][0]+s*l*(.35+j*.16),cy=by-3+r()*6;
     if(kind==='leaf'){for(let q=0;q<9;q++){x.fillStyle=rgba(r()<.5?'#a8482a':'#c98336',.35+r()*.4);x.beginPath();x.ellipse(cx+(r()-.5)*28,cy+(r()-.5)*22,2+r()*4,1.5+r()*3,r()*3,0,7);x.fill()}continue}
     x.fillStyle=rgba(p.ink,.15);x.beginPath();x.ellipse(cx,cy-3,19,8,0,0,7);x.fill();x.lineWidth=.8;x.strokeStyle=rgba(p.ink,.6);
     for(let q=0;q<13;q++){const a=Math.PI+q/12*Math.PI;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*18,cy+Math.sin(a)*12);x.stroke()}}
   }});
 }
 function rock(o,p,seed){
  const r=rng(seed),R=o.r,m=26,sz=(R+m)*2;
  return mk(sz,sz,x=>{
   x.translate(sz/2,sz/2);const n=22,P=[];for(let i=0;i<n;i++){const a=i/n*6.283,q=R*(.93+.1*r());P.push([Math.cos(a)*q,Math.sin(a)*q*.97])}
   const path=()=>{x.beginPath();for(let i=0;i<=n;i++){const a=P[i%n],b=P[(i+1)%n];const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;i?x.quadraticCurveTo(a[0],a[1],mx,my):x.moveTo(mx,my)}x.closePath()};
   x.save();x.translate(4,9);path();x.fillStyle=rgba(p.ink,.2);x.filter='blur(5px)';x.fill();x.restore();
   const base=p.dark?'#51627c':p.paper;path();x.fillStyle=base;x.fill();
   const gr=x.createLinearGradient(-R*.4,-R,R*.5,R);gr.addColorStop(0,rgba(p.ink,.08));gr.addColorStop(.5,rgba(p.ink,.4));gr.addColorStop(1,rgba(p.ink,.85));x.fillStyle=gr;x.fill();
   x.save();path();x.clip();for(let i=0;i<46;i++){let X=(r()-.5)*2*R,Y=(r()-.7)*1.6*R;x.strokeStyle=rgba(p.ink,.1+.3*r());x.lineWidth=.8+r()*3.4;x.beginPath();x.moveTo(X,Y);for(let j=0;j<3;j++){X+=(r()-.25)*R*.3;Y+=r()*R*.32;x.lineTo(X,Y)}x.stroke()}x.restore();
   path();x.strokeStyle=rgba(p.ink,.8);x.lineWidth=2.4;x.stroke();
   for(let i=0;i<13;i++){x.fillStyle=rgba(p.ink,.7);x.beginPath();x.arc((r()-.5)*R*1.3,-R*(.45+.4*r()),1+r()*2.2,0,7);x.fill()}
  },2);
 }
 function sand(o,p,seed){
  const r=rng(seed),w=o.rx*2+50,h=o.ry*2+50;
  return mk(w,h,x=>{x.translate(w/2,h/2);
   const c=p.dark?'#b59b6c':'#d9b36c';
   for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=30;i++){const a=i/30*6.283,q=(1.1-k*.12)+.035*Math.sin(a*5+k+seed)+.03*Math.sin(a*9);x.lineTo(Math.cos(a)*o.rx*q,Math.sin(a)*o.ry*q)}x.fillStyle=rgba(c,.42);x.fill()}
   x.strokeStyle=rgba('#7a4f1f',.55);x.lineWidth=1.4;x.setLineDash([9,6,3,7]);x.stroke();x.setLineDash([]);
   for(let i=0;i<190;i++){const a=r()*6.283,q=Math.sqrt(r());x.fillStyle=rgba('#6b431a',.25+.4*r());x.fillRect(Math.cos(a)*o.rx*q,Math.sin(a)*o.ry*q,1.6,1.6)}
   x.strokeStyle=rgba('#7a4f1f',.35);for(let i=-2;i<3;i++){x.beginPath();x.moveTo(-o.rx*.6,i*o.ry*.3);x.quadraticCurveTo(0,i*o.ry*.3-9,o.rx*.6,i*o.ry*.3+3);x.stroke()}
  });
 }
 function prepare(L){
  const p=L.st.pal,r=rng(77+L.i);
  const m=[1,2,3,4,5].map(i=>mountain(i*31+L.i*7,p)),kind=L.st.tree||'pine',t=[1,2,3,4].map(i=>pine(i*17+L.i,p,kind));
  const sc=[];
  for(let y=-700;y<L.len+1500;y+=165)for(const s of[-1,1]){
   if(L.st.sea&&y>L.len-600)continue;
   const e=L.R.c(y)+s*L.R.hw(y);
   sc.push({im:m[r()*5|0],x:e+s*(215+r()*260),y:y+r()*110,k:.75+r()*.6});
   if(r()<.62){const o={im:t[r()*4|0],x:e+s*(42+r()*70),y:y+r()*140,k:.5+r()*.4,f:r()<.5};
    if(!L.calms.some(c=>c.kind&&s===Math.sign(c.s)&&o.y>c.y-170&&o.y<c.y+230))sc.push(o)}
  }
  sc.sort((a,b)=>a.y-b.y);
  L.rocks.forEach((o,i)=>o.im=rock(o,p,i+9));L.sands.forEach((o,i)=>o.im=sand(o,p,i+3));
  const grain=mk(256,256,x=>{const d=x.createImageData(256,256);for(let i=0;i<d.data.length;i+=4){const v=r()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r()<.1?26:9}x.putImageData(d,0,0)},1);
  art={L,sc,t,grain:g.createPattern(grain,'repeat'),st:Array.from({length:230},()=>({x:0,y:-1e9,h:[],l:0}))};
 }

 function duck(x,y,k,p,t){g.save();g.translate(x,y);g.scale(k,k);
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=1.6;g.beginPath();g.moveTo(-15,-26);g.lineTo(-5,-4);g.moveTo(15,-26);g.lineTo(5,-4);g.stroke();
  g.fillStyle='#f7efdc';g.strokeStyle=p.ink;g.lineWidth=1.8;g.beginPath();g.moveTo(0,-19);g.bezierCurveTo(13,-10,12,9,0,11);g.bezierCurveTo(-12,9,-13,-10,0,-19);g.fill();g.stroke();
  g.beginPath();g.moveTo(-5,-8);g.quadraticCurveTo(-7,0,-2,5);g.moveTo(5,-8);g.quadraticCurveTo(7,0,2,5);g.stroke();
  g.fillStyle='#4c6b52';g.beginPath();g.arc(Math.sin(t*1.5),14,6.2,0,7);g.fill();g.stroke();g.fillStyle='#d98b2b';g.beginPath();g.moveTo(-3,19);g.lineTo(3,19);g.lineTo(0,26);g.closePath();g.fill();g.restore()}
 function fishy(x,y,a,k,p,t,lone){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);const w=Math.sin(t*9+x)*3;g.fillStyle=lone?'#f0b48c':'#e2683c';g.strokeStyle=p.ink;g.lineWidth=1.3;
  g.beginPath();g.moveTo(11,0);g.quadraticCurveTo(3,-7,-7,-1);g.lineTo(-15,-6+w);g.lineTo(-13,w);g.lineTo(-15,6+w);g.lineTo(-7,1);g.quadraticCurveTo(3,7,11,0);g.fill();g.stroke();g.fillStyle=p.ink;g.beginPath();g.arc(6,-1.5,1.2,0,7);g.fill();g.restore()}
 function pike(o,p,t){const hot=o.al>.45;g.save();g.translate(o.x,o.y);g.rotate(o.a);const w=Math.sin(t*(hot?13:5)+o.hy)*5;
  g.fillStyle='rgba(15,30,30,.22)';g.beginPath();g.ellipse(-4,9,50,10,0,0,7);g.fill();
  g.beginPath();g.moveTo(50,0);g.quadraticCurveTo(24,-15,-14,-11);g.quadraticCurveTo(-32,-7,-44,w*.5);g.lineTo(-62,-15+w);g.lineTo(-55,w);g.lineTo(-62,15+w);g.lineTo(-44,w*.5);g.quadraticCurveTo(-32,9,-14,11);g.quadraticCurveTo(24,15,50,0);g.closePath();g.fillStyle=hot?'#7c3626':'#3f5b50';g.fill();g.strokeStyle=p.ink;g.lineWidth=2.2;g.stroke();
  g.fillStyle=hot?'#a14e33':'#5a7a69';for(const s of[-1,1]){g.beginPath();g.moveTo(4,s*12);g.lineTo(-10,s*24);g.lineTo(-13,s*11);g.closePath();g.fill();g.stroke()}
  g.lineWidth=1.3;for(let k=0;k<5;k++){g.beginPath();g.moveTo(8-k*9,-8);g.quadraticCurveTo(4-k*9,0,8-k*9,8);g.stroke()}
  g.fillStyle=hot?'#ffd23e':'#e9e4b8';for(const s of[-1,1]){g.beginPath();g.arc(29,s*6,3.4,0,7);g.fill();g.stroke()}g.restore();
  if(o.al>.08){g.strokeStyle=hot?'#c4321c':'#d59a2b';g.lineWidth=4;g.beginPath();g.arc(o.x,o.y,60,-1.571,-1.571+6.283*o.al);g.stroke()}}
 function warboat(x,y,s,p,t){g.save();g.translate(x,y+Math.sin(t*2)*1.5);g.scale(s,1);
  g.fillStyle='rgba(30,20,15,.22)';g.beginPath();g.ellipse(0,17,88,9,0,0,7);g.fill();
  for(let k=-3;k<4;k++){g.strokeStyle='#5a3d28';g.lineWidth=2.6;g.beginPath();g.moveTo(k*18,8);g.lineTo(k*18-9+Math.sin(t*4+k)*7,28);g.stroke()}
  g.beginPath();g.moveTo(-82,-10);g.quadraticCurveTo(0,4,72,-9);g.lineTo(90,-17);g.quadraticCurveTo(76,16,40,17);g.lineTo(-50,17);g.quadraticCurveTo(-76,14,-82,-10);g.closePath();g.fillStyle='#a8321f';g.fill();g.strokeStyle='#33100a';g.lineWidth=2.6;g.stroke();g.strokeStyle='rgba(255,220,170,.5)';g.lineWidth=2;g.beginPath();g.moveTo(-72,3);g.quadraticCurveTo(0,13,70,2);g.stroke();
  g.strokeStyle='#33100a';for(let k=-2;k<3;k++){g.fillStyle='#d9a94e';g.lineWidth=1.7;g.beginPath();g.arc(k*22-6,-7,8,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(k*22+5,-3);g.lineTo(k*22+5,-37);g.stroke();g.fillStyle='#c9ccce';g.beginPath();g.moveTo(k*22+1,-36);g.lineTo(k*22+5,-47);g.lineTo(k*22+9,-36);g.closePath();g.fill();g.stroke()}
  g.lineWidth=2.6;g.beginPath();g.moveTo(-64,-6);g.lineTo(-64,-62);g.stroke();g.fillStyle='#d9a94e';g.beginPath();g.moveTo(-64,-62);g.quadraticCurveTo(-82,-60+Math.sin(t*4)*4,-98,-52);g.lineTo(-64,-42);g.closePath();g.fill();g.lineWidth=1.8;g.stroke();g.restore()}
 function flower(o,p,t){const th=!!o.tag;g.save();g.translate(o.x,o.y);
  g.fillStyle=o.wet?'#5f8a63':'#a39a72';g.strokeStyle=p.ink;g.lineWidth=1.8;g.beginPath();g.ellipse(0,9,37,15,0,.35,6.2);g.lineTo(0,9);g.closePath();g.fill();g.stroke();
  g.strokeStyle=o.wet?'#3f6d46':'#7d7048';g.lineWidth=4;g.beginPath();g.moveTo(0,8);if(o.wet)g.quadraticCurveTo(-3,-8,0,-24);else g.quadraticCurveTo(0,-26,19,-11);g.stroke();
  if(th){g.lineWidth=2;for(let k=0;k<7;k++){const a=k*.9;g.beginPath();g.moveTo(Math.cos(a)*24,9+Math.sin(a)*9);g.lineTo(Math.cos(a)*37,4+Math.sin(a)*19);g.stroke()}}
  if(o.wet){for(let k=-3;k<4;k++){g.save();g.translate(0,-20);g.rotate(k*.42+Math.sin(t+o.y)*.04);g.fillStyle=th?(k%2?'#8d5fa8':'#b48cc9'):(k%2?'#d9707a':'#f0aab0');g.strokeStyle=p.ink;g.lineWidth=1.3;g.beginPath();g.ellipse(0,-14,7,17,0,0,7);g.fill();g.stroke();g.restore()}}
  else{g.fillStyle=th?'#7a6a80':'#9a7a66';g.strokeStyle=p.ink;g.lineWidth=1.5;g.beginPath();g.ellipse(22,-3,7,12,.5,0,7);g.fill();g.stroke()}g.restore()}
 let school=[],leaves=[];
 const poly=(a,f,s,w=2)=>{g.beginPath();a.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};
 function boat(x,y,k,p,man,t){g.save();g.translate(x,y+2*Math.sin(t*1.2));g.scale(k,k);g.rotate(.02*Math.sin(t));
  g.fillStyle='rgba(40,28,40,.18)';g.beginPath();g.ellipse(0,20,92,11,0,0,7);g.fill();
  g.beginPath();g.moveTo(-94,-9);g.quadraticCurveTo(0,17,98,-15);g.quadraticCurveTo(66,27,0,27);g.quadraticCurveTo(-66,27,-94,-9);g.fillStyle='#8a5f43';g.fill();g.strokeStyle=p.ink;g.lineWidth=2.6;g.stroke();
  g.lineWidth=1.1;g.beginPath();g.moveTo(-78,3);g.quadraticCurveTo(0,25,80,-1);g.stroke();
  g.beginPath();g.moveTo(-42,8);g.quadraticCurveTo(-38,-33,-4,-33);g.quadraticCurveTo(29,-33,33,8);g.closePath();g.fillStyle='#c9a46a';g.fill();g.lineWidth=2.2;g.stroke();
  g.lineWidth=1;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(-4+i*15,7);g.quadraticCurveTo(-4+i*13,-22,-4+i*8,-32);g.stroke()}
  if(man){g.lineWidth=3;g.strokeStyle='#5a4030';g.beginPath();g.moveTo(88,-62);g.lineTo(50,42);g.stroke();
   poly([[55,3],[58,-31],[66,-37],[76,-31],[80,1]],'#4b5a6e',p.ink,2);g.strokeStyle='#4b5a6e';g.lineWidth=6;g.beginPath();g.moveTo(73,-27);g.lineTo(80,-36);g.stroke();
   g.fillStyle='#e3bd97';g.strokeStyle=p.ink;g.lineWidth=1.6;g.beginPath();g.arc(67,-44,7.5,0,7);g.fill();g.stroke();poly([[47,-45],[67,-62],[87,-45]],'#dcc083',p.ink,2)}
  g.restore()}
 function person(x,y,k,c,o={}){g.save();g.translate(x,y);g.scale(k*(o.flip?-1:1),k);const I=o.ink;
  g.fillStyle='rgba(30,28,50,.2)';g.beginPath();g.ellipse(0,2,20,5,0,0,7);g.fill();
  if(o.sit){g.beginPath();g.moveTo(-19,0);g.quadraticCurveTo(-15,-30,-4,-34);g.quadraticCurveTo(10,-33,14,-14);g.lineTo(23,-4);g.lineTo(21,0);g.closePath()}
  else{g.beginPath();g.moveTo(-12,0);g.quadraticCurveTo(-9,-30,-5,-38);g.lineTo(6,-38);g.quadraticCurveTo(10,-28,13,0);g.closePath()}
  g.fillStyle=c;g.fill();g.strokeStyle=I;g.lineWidth=2;g.stroke();const h=o.sit?-43:-47;
  g.fillStyle='#eccaa8';g.beginPath();g.arc(1,h,8.5,0,7);g.fill();g.stroke();g.fillStyle=I;g.beginPath();g.arc(o.back?1:0,h-2,8.8,Math.PI*(o.back?0:.95),Math.PI*(o.back?2:2.02));g.fill();g.beginPath();g.arc(0,h-11,4,0,7);g.fill();
  if(o.arm){g.strokeStyle=c;g.lineWidth=5.5;g.lineCap='round';g.beginPath();g.moveTo(3,-28);g.lineTo(o.arm[0],o.arm[1]);g.stroke();g.fillStyle='#eccaa8';g.beginPath();g.arc(o.arm[0],o.arm[1],3.4,0,7);g.fill()}
  g.restore()}
 const KINDS={
  kite:(o,p,R,t)=>{const x=R.X(o.y,1)+62,y=o.y+40,kx=x+95+Math.sin(t*.8)*16,ky=y-205+Math.sin(t*1.3)*9;
   g.strokeStyle=rgba(p.ink,.7);g.lineWidth=1.2;g.beginPath();g.moveTo(x+21,y-46);g.quadraticCurveTo(x+80,y-90,kx,ky);g.stroke();
   poly([[kx,ky-30],[kx+22,ky],[kx,ky+30],[kx-22,ky]],'#c4472f',p.ink);g.lineWidth=1.2;g.beginPath();g.moveTo(kx,ky-30);g.lineTo(kx,ky+30);g.moveTo(kx-22,ky);g.lineTo(kx+22,ky);g.stroke();
   g.strokeStyle='#d9a94e';g.lineWidth=3;g.beginPath();g.moveTo(kx,ky+30);for(let i=1;i<9;i++)g.lineTo(kx+Math.sin(t*3+i)*6,ky+30+i*8);g.stroke();
   person(x,y,.85,'#d98b2b',{ink:p.ink,arm:[24,-54]})},
  thorns:(o,p,R,t)=>{const X=R.X(o.y,-1),y=o.y+30;
   poly([[X-190,y+12],[X-135,y-72],[X-80,y+12]],'#b9a88c',p.ink,2.2);poly([[X-150,y+12],[X-135,y-40],[X-118,y+12]],'#6d5f50',p.ink,1.6);g.strokeStyle=p.ink;g.lineWidth=3;g.beginPath();g.moveTo(X-60,y+18);g.lineTo(X-48,y-78);g.stroke();
   poly([[X-48,y-78],[X-14,y-70],[X-26,y-60],[X-18,y-50],[X-51,y-54]],'#8c3a2c',p.ink,1.7);
   const r=rng(5);for(let i=0;i<11;i++){let x=X-205+r()*185,v=y+20;g.strokeStyle='#4f5236';g.lineWidth=2.2;g.beginPath();g.moveTo(x,v);for(let k=0;k<4;k++){x+=(r()-.5)*26;v-=9+r()*9;g.lineTo(x,v)}g.stroke();for(let k=0;k<3;k++){g.lineWidth=1.3;g.beginPath();g.moveTo(x,v+k*10);g.lineTo(x+(k%2?9:-9),v+k*10-6);g.stroke()}}},
  soldier:(o,p,R,t)=>{const x=R.X(o.y,1)+58,y=o.y+34;person(x+36,y,1.15,'#e9e2d3',{ink:p.ink,sit:true,flip:true});
   g.fillStyle='#8a8172';g.strokeStyle=p.ink;g.lineWidth=2;g.beginPath();g.ellipse(x-14,y+3,20,7,0,0,7);g.fill();g.stroke();poly([[x-17,y],[x-17,y-48],[x-14,y-56],[x-11,y-48],[x-11,y]],'#c5cacc',p.ink,1.7);poly([[x-25,y-0],[x-3,y-0],[x-3,y-5],[x-25,y-5]],'#a57f35',p.ink,1.5);
   g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.6;g.beginPath();for(let k=0;k<9;k++)g.lineTo(x+8+Math.sin(k*.8+t)*4,y-6-k*8);g.stroke()},
  farmer:(o,p,R,t)=>{const X=R.X(o.y,-1),y=o.y+34;person(X-52,y,1.1,'#7d6f52',{ink:p.ink,sit:true,arm:[26,-14]});
   [[-108,34],[-150,30],[-190,25]].forEach(([a,h])=>{poly([[X+a-17,y+4],[X+a-6,y-h],[X+a+6,y-h],[X+a+17,y+4]],'#d9b358',p.ink,1.8);g.fillStyle='#a8321f';g.fillRect(X+a-9,y-h*.5,18,4)});
   poly([[X-20,y+4],[X-15,y-7],[X-9,y+4]],'#d9b358',p.ink,1.5)},
  carpenter:(o,p,R,t)=>{const X=R.X(o.y,1),y=o.y+34;poly([[X+130,y],[X+130,y-66],[X+138,y-66],[X+138,y]],'#7a5638',p.ink,1.8);poly([[X+250,y],[X+250,y-66],[X+258,y-66],[X+258,y]],'#7a5638',p.ink,1.8);poly([[X+112,y-62],[X+194,y-104],[X+276,y-62]],'#a78c55',p.ink,2.2);
   poly([[X+62,y-14],[X+176,y-14],[X+176,y-27],[X+62,y-27]],'#c89a5e',p.ink,2);for(const a of[78,160])poly([[X+a,y],[X+a+5,y-14],[X+a+10,y]],'#7a5638',p.ink,1.5);
   const k=Math.abs(Math.sin(t*3));person(X+196,y,1.05,'#5d6f7a',{ink:p.ink,flip:true,arm:[24,-24-k*18]});g.fillStyle='#c5cacc';g.strokeStyle=p.ink;g.lineWidth=1.5;g.fillRect(X+158,y-40-k*18,14,10);g.strokeRect(X+158,y-40-k*18,14,10);
   person(X+40,y+4,.82,'#c98a4a',{ink:p.ink,arm:[15,-44]});g.fillStyle='#fff';g.beginPath();g.arc(X+52,y-33,5.4,0,7);g.fill();g.stroke()},
  planter:(o,p,R,t)=>{const X=R.X(o.y,-1),y=o.y+34;person(X-118,y,1.02,'#7b5b73',{ink:p.ink,arm:[24,-30]});person(X-34,y+4,.66,'#d98b2b',{ink:p.ink,flip:true,arm:[24,-30]});
   g.fillStyle='#8a6a48';g.strokeStyle=p.ink;g.lineWidth=1.8;g.beginPath();g.ellipse(X-74,y+5,25,8,0,0,7);g.fill();g.stroke();g.strokeStyle='#5d4630';g.lineWidth=4;g.beginPath();g.moveTo(X-74,y+3);g.quadraticCurveTo(X-77,y-26,X-73,y-52);g.stroke();
   for(let k=0;k<8;k++){const a=k*.8+Math.sin(t)*.05;g.fillStyle=k%2?'#6f9a4e':'#8bb061';g.strokeStyle=p.ink;g.lineWidth=1.1;g.beginPath();g.ellipse(X-73+Math.cos(a)*14,y-55+Math.sin(a)*13,9,5,a,0,7);g.fill();g.stroke()}},
  inn:(o,p,R,t)=>{const X=R.X(o.y,1),y=o.y+20;poly([[X+92,y],[X+92,y-66],[X+232,y-66],[X+232,y]],'#d6b27c',p.ink,2);poly([[X+72,y-60],[X+98,y-104],[X+226,y-104],[X+252,y-60]],'#7a5a3c',p.ink,2.2);
   poly([[X+104,y-54],[X+132,y-54],[X+132,y-22],[X+118,y-30],[X+104,y-22]],'#a8321f',p.ink,1.5);
   person(X+168,y+4,.85,'#4b7a74',{ink:p.ink,arm:[19,-39]});g.strokeStyle='#8a5f2c';g.lineWidth=4;g.beginPath();g.moveTo(X+176,y-36);g.lineTo(X+206,y-30);g.stroke();
   poly([[X+52,y+38],[X+130,y+38],[X+130,y+31],[X+52,y+31]],'#8d633c',p.ink,1.7);person(X+44,y+52,.8,'#8a6fa0',{ink:p.ink,sit:true});person(X+146,y+52,.8,'#b5683f',{ink:p.ink,sit:true,flip:true});
   for(let k=0;k<3;k++){const a=(t*.35+k/3)%1;g.globalAlpha=1-a;g.fillStyle=p.ink;g.beginPath();g.ellipse(X+212+a*42+Math.sin(t*2+k)*5,y-42-a*62,4.4,3.3,-.4,0,7);g.fill();g.fillRect(X+215.4+a*42+Math.sin(t*2+k)*5,y-57-a*62,1.6,15);g.globalAlpha=1}},
  mirror:(o,p,R,t)=>{const x=R.X(o.y,-1)-30,y=o.y+18;poly([[x-70,y+4],[x+44,y+4],[x+60,y+15],[x-70,y+15]],'#8a6a55',p.ink);
   person(x-12,y+4,1.1,'#7d6aa0',{ink:p.ink,sit:true,arm:[26,-22]});const z=.6+.4*Math.sin(t);g.fillStyle='#c9a04a';g.strokeStyle=p.ink;g.lineWidth=2;g.beginPath();g.arc(x+26,y-27,15,0,7);g.fill();g.stroke();g.fillStyle=`rgba(240,248,255,${.5+.4*z})`;g.beginPath();g.arc(x+26,y-27,11,0,7);g.fill()},
  feast:(o,p,R,t)=>{const X=R.X(o.y,1),y=o.y-60;
   poly([[X+95,y+40],[X+95,y-35],[X+245,y-35],[X+245,y+40]],'#8d5a55',p.ink);g.beginPath();g.moveTo(X+72,y-30);g.quadraticCurveTo(X+170,y-55,X+268,y-30);g.lineTo(X+225,y-82);g.lineTo(X+115,y-82);g.closePath();g.fillStyle='#4a4766';g.fill();g.strokeStyle=p.ink;g.lineWidth=2.2;g.stroke();
   for(let i=0;i<5;i++){const lx=X+92+i*39,ly=y-14+Math.sin(t*1.4+i)*3,z=g.createRadialGradient(lx,ly,2,lx,ly,40);z.addColorStop(0,'rgba(255,190,90,.75)');z.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=z;g.fillRect(lx-40,ly-40,80,80);g.fillStyle='#dd4a30';g.strokeStyle=p.ink;g.lineWidth=1.5;g.beginPath();g.ellipse(lx,ly,10,12,0,0,7);g.fill();g.stroke()}
   ['#c0564a','#5f7da0','#c99a3e','#6d8f63'].forEach((c,i)=>person(X+110+i*38,y+62+(i%2)*9+Math.abs(Math.sin(t*2.4+i))*-4,.72,c,{ink:p.ink,flip:i%2,arm:[14,-46]}));
   person(X+36,o.y+66,1,'#6b7280',{ink:p.ink,sit:true,flip:true})},
  boat:(o,p,R,t)=>boat(o.x+30,o.y-o.r-28,1.15,p,true,t),
  sign:(o,p,R)=>{const x=R.X(o.y,-1)-78,y=o.y+20;g.lineCap='round';g.strokeStyle=p.ink;
   g.fillStyle='rgba(40,28,40,.16)';g.beginPath();g.ellipse(x,y+50,72,9,0,0,7);g.fill();
   for(const s of[-44,44])poly([[x+s-6,y+50],[x+s-5,y-76],[x+s+5,y-76],[x+s+6,y+50]],'#7a4a35',p.ink);
   g.beginPath();g.moveTo(x-74,y-76);g.quadraticCurveTo(x,y-94,x+74,y-76);g.lineTo(x+56,y-106);g.quadraticCurveTo(x,y-120,x-56,y-106);g.closePath();g.fillStyle='#6d5d62';g.fill();g.strokeStyle=p.ink;g.lineWidth=2.4;g.stroke();
   poly([[x-34,y-66],[x+34,y-66],[x+34,y-34],[x-34,y-34]],'#efe2c4',p.ink,2.4)},
  village:(o,p,R,t)=>{const X=R.X(o.y,-1);
   [[-190,-60,.85],[-95,-88,.8],[-120,10,1.05],[-225,40,1]].forEach(([a,b,k],i)=>{const x=X+a,y=o.y+b;g.save();g.translate(x,y);g.scale(k,k);
    poly([[-34,0],[-34,34],[34,34],[34,0]],'#e8d3b0',p.ink);poly([[-6,34],[-6,12],[9,12],[9,34]],'#6b4a3a',p.ink,1.6);
    poly([[-47,4],[-26,-31],[26,-31],[47,4]],'#a9824f',p.ink,2.2);g.lineWidth=1;for(let j=-3;j<4;j++){g.beginPath();g.moveTo(j*7,-30);g.lineTo(j*12,3);g.stroke()}
    if(i%2===0)for(let j=0;j<4;j++){g.fillStyle=`rgba(255,255,255,${.42-j*.09})`;g.beginPath();g.arc(14+Math.sin(t*.7+j)*6+j*4,-40-j*17-(t*6%17),7+j*3,0,7);g.fill()}g.restore()});
   boat(X+62,o.y+118,.62,p,false,t)}
 };

 function draw(G,dt){
  const L=G.L,p=L.st.pal,R=L.R,d=G.d,t=G.t;if(!art||art.L!==L)prepare(L);
  const dark=p.dark;
  const vw=W/S,vh=H/S,x0=G.cam.x-vw/2,y0=G.cam.y-vh*.36,y1=y0+vh,vis=(y,m)=>y>y0-m&&y<y1+m;
  g.setTransform(D,0,0,D,0,0);g.fillStyle=p.paper;g.fillRect(0,0,W,H);
  g.save();g.scale(S,S);g.translate(-x0,-y0);
  // sông
  const ys=[];for(let y=Math.floor(y0/24)*24-24;y<y1+48;y+=24)ys.push(y);
  const edge=(s,o)=>{for(const y of ys)g.lineTo(R.c(y)+s*(R.hw(y)+o+5*Math.sin(y/43+s)+3*Math.sin(y/17)),y)};
  const body=()=>{g.beginPath();edge(-1,0);ys.reverse();edge(1,0);ys.reverse();g.closePath()};
  for(const s of art.sc)if(s.y>y0-40&&s.y-s.im.h*s.k<y1&&Math.abs(s.x-G.cam.x)<vw/2+330*s.k&&s.im.w>300)g.drawImage(s.im,s.x-s.im.w*s.k/2,s.y-s.im.h*s.k,s.im.w*s.k,s.im.h*s.k);
  body();g.fillStyle=p.paper;g.fill();g.fillStyle=rgba(p.water,.9);g.fill();
  g.save();body();g.clip();
  for(const s of[-1,1])for(const[w,a]of[[150,.13],[90,.16],[44,.2],[16,.3]]){g.beginPath();edge(s,0);g.lineWidth=w;g.strokeStyle=rgba(p.deep,a);g.stroke()}
  if(L.st.sea&&y1>L.len-300){ // trăng in đáy nước
   const mx=R.c(L.len),my=L.len+90;let q=g.createRadialGradient(mx,my,40,mx,my,420);q.addColorStop(0,'rgba(240,232,200,.45)');q.addColorStop(1,'rgba(240,232,200,0)');g.fillStyle=q;g.fillRect(mx-420,my-420,840,840);
   g.fillStyle='rgba(243,236,208,.92)';g.beginPath();g.arc(mx,my,80,0,7);g.fill();for(let i=0;i<7;i++){const w=66-i*8+7*Math.sin(t*1.1+i*1.9),yy=my+100+i*17;g.fillStyle=`rgba(243,236,208,${.6-i*.075})`;g.beginPath();g.ellipse(mx+5*Math.sin(t*.8+i),yy,w,2.6,0,0,7);g.fill()}}
  // vệt dòng chảy: chính là trường vận tốc thật
  g.lineCap='round';
  for(const q of art.st){
   if(q.l<=0||q.y>y1+60||q.y<y0-90){const init=q.y<-1e8;q.y=init||Math.random()<.6?y0+Math.random()*vh:y0-30;q.x=R.X(q.y,Math.random()*1.9-.95);q.h=[];q.l=1.4+Math.random()*2.6;q.k=q.l;q.w=Math.random()<.4}
   const f=G.flow(q.x,q.y);q.x+=f[0]*dt*1.15;q.y+=f[1]*dt*1.15;q.l-=dt;q.h.push(q.x,q.y);if(q.h.length>34)q.h.splice(0,2);
   if(q.h.length<6)continue;const a=Math.min(1,q.l*2,(q.k-q.l)*2);
   g.beginPath();g.moveTo(q.h[0],q.h[1]);for(let i=2;i<q.h.length;i+=2)g.lineTo(q.h[i],q.h[i+1]);
   g.strokeStyle=q.w?`rgba(255,255,255,${(dark?.3:.62)*a})`:rgba(dark?'#9cc4de':p.ink,(dark?.26:.2)*a);g.lineWidth=q.w?2:1.3;g.stroke();
  }
  const clear=1-d.mud,hid=L.st.hidden?Math.pow(clear,1.6):1;
  for(const o of L.muds)if(vis(o.y,o.r)){for(let i=0;i<5;i++){const a=t*.3+i*1.256,q=g.createRadialGradient(o.x+Math.cos(a)*o.r*.3,o.y+Math.sin(a)*o.r*.25,0,o.x+Math.cos(a)*o.r*.3,o.y+Math.sin(a)*o.r*.25,o.r*.75);q.addColorStop(0,'rgba(92,70,44,.4)');q.addColorStop(1,'rgba(92,70,44,0)');g.fillStyle=q;g.fillRect(o.x-o.r*1.2,o.y-o.r*1.2,o.r*2.4,o.r*2.4)}}
  g.globalAlpha=hid;
  for(const o of L.sands)if(vis(o.y,100))g.drawImage(o.im,o.x-o.im.w/2,o.y-o.im.h/2,o.im.w,o.im.h);
  for(const o of L.whirls)if(vis(o.y,o.r)){
   const q=g.createRadialGradient(o.x,o.y,0,o.x,o.y,o.r);q.addColorStop(0,rgba(p.ink,.75));q.addColorStop(.25,rgba(p.deep,.6));q.addColorStop(1,rgba(p.deep,0));g.fillStyle=q;g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill();
   for(let k=0;k<4;k++){g.beginPath();for(let i=0;i<34;i++){const a=t*2.4+k*1.571-i*.13,z=8+i/34*(o.r-14);g.lineTo(o.x+Math.cos(a)*z,o.y+Math.sin(a)*z)}g.strokeStyle=k&1?rgba(dark?'#cfe4f2':p.ink,.5):'rgba(255,255,255,.75)';g.lineWidth=2.2;g.stroke()}
  }
  g.globalAlpha=1;
  for(const o of L.zones)if(o.y1>y0&&o.y0<y1){const cold=o.k==='cold',e=70,h=o.y1-o.y0,q=g.createLinearGradient(0,o.y0,0,o.y1),C=cold?'#e9f6ff':'#e0592a',al=cold?.62:.42;
   q.addColorStop(0,rgba(C,0));q.addColorStop(e/h,rgba(C,al));q.addColorStop(1-e/h,rgba(C,al));q.addColorStop(1,rgba(C,0));g.fillStyle=q;g.fillRect(x0,o.y0,vw,h);
   const r=rng(o.y0|0);for(let i=0;i<h/22;i++){const y=o.y0+e+r()*(h-2*e),s=r()*1.8-.9,x=R.X(y,s);if(!vis(y,40)){r();continue}const z=9+r()*20;
    if(cold){g.strokeStyle='rgba(90,130,165,.55)';g.lineWidth=1.3;for(let k=0;k<3;k++){const a=k*1.047+i;g.beginPath();g.moveTo(x-Math.cos(a)*z,y-Math.sin(a)*z);g.lineTo(x+Math.cos(a)*z,y+Math.sin(a)*z);g.stroke()}}
    else{const b=(t*.5+i*.37)%1;g.strokeStyle=`rgba(255,240,215,${.75*(1-b)})`;g.lineWidth=2;g.beginPath();for(let k=0;k<7;k++)g.lineTo(x+Math.sin(k*1.1+t*2)*5,y-b*26-k*6);g.stroke()}}}
  for(const o of L.flips)if(vis(o.y,o.r)){const q=g.createRadialGradient(o.x,o.y,o.r*.3,o.x,o.y,o.r);q.addColorStop(0,'rgba(112,72,150,.5)');q.addColorStop(.85,'rgba(112,72,150,.42)');q.addColorStop(1,'rgba(112,72,150,0)');g.fillStyle=q;g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill();
   g.strokeStyle='rgba(245,232,255,.6)';g.lineWidth=2;for(let k=0;k<2;k++){const a=-t*.5+k*3.1416;g.beginPath();g.arc(o.x,o.y,o.r*.72,a,a+2.2);g.stroke();const b=a,X=o.x+Math.cos(b)*o.r*.72,Y=o.y+Math.sin(b)*o.r*.72;g.beginPath();g.moveTo(X+Math.cos(b+.9)*13,Y+Math.sin(b+.9)*13);g.lineTo(X,Y);g.lineTo(X+Math.cos(b+2.3)*13,Y+Math.sin(b+2.3)*13);g.stroke()}
   g.setLineDash([4,9]);g.strokeStyle='rgba(112,72,150,.8)';g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.stroke();g.setLineDash([])}
  for(const o of L.pools)if(vis(o.y,90)){const q=g.createRadialGradient(o.x,o.y,5,o.x,o.y,o.r+14);q.addColorStop(0,'rgba(235,252,255,.95)');q.addColorStop(.6,'rgba(120,205,225,.6)');q.addColorStop(1,'rgba(120,205,225,0)');g.fillStyle=q;g.beginPath();g.arc(o.x,o.y,o.r+14,0,7);g.fill();for(let k=0;k<3;k++){const a=(t*.45+k/3)%1;g.strokeStyle=`rgba(20,95,120,${.6*(1-a)})`;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y,o.r*a,0,7);g.stroke()}}
  for(const o of L.weeds)if(vis(o.y,80)){const r=rng(o.y|0);for(let i=0;i<120;i++){const a=r()*6.283,q=Math.sqrt(r())*(o.hit?1.16:1),w=Math.sin(t*1.3+i)*(o.hit?3:.6);g.fillStyle=['#6f9a4e','#5a8445','#8bb061'][i%3];g.beginPath();g.ellipse(o.x+Math.cos(a)*o.rx*q+w,o.y+Math.sin(a)*o.ry*q,6.5,4.6,a,.4,6);g.lineTo(o.x+Math.cos(a)*o.rx*q+w,o.y+Math.sin(a)*o.ry*q);g.fill()}}
  if(L.st.sun){g.fillStyle='rgba(255,226,140,.22)';g.fillRect(x0,y0,vw,vh)}
  for(const o of L.shades)if(vis(o.y,o.ry+20)){const r=rng(o.y|0);g.fillStyle=rgba('#17444c',.17);for(let k=0;k<3;k++){g.beginPath();for(let i=0;i<=40;i++){const a=i/40*6.283,q=1.03-k*.1+.05*Math.sin(a*6+k+o.y)+.03*Math.sin(a*11+t*.6);g.lineTo(o.x+Math.cos(a)*o.rx*q,o.y+Math.sin(a)*o.ry*q)}g.fill()}
   g.strokeStyle=rgba('#17444c',.3);g.lineWidth=2;for(let i=0;i<16;i++){const a=r()*6.283,q=r()*.75,x=o.x+Math.cos(a)*o.rx*q,y=o.y+Math.sin(a)*o.ry*q;for(let k=-2;k<3;k++){g.beginPath();g.moveTo(x,y);g.lineTo(x+k*6,y-13+Math.abs(k)*3);g.stroke()}}}
  for(const[i,o]of L.calms.entries())if(vis(o.y,o.r)&&G.calmOn(i)){ // vùng nước lặng
   const q=g.createRadialGradient(o.x,o.y,o.r*.2,o.x,o.y,o.r);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill();
   for(let k=0;k<3;k++){const a=(t*.16+k/3)%1;g.strokeStyle=`rgba(255,255,255,${.6*(1-a)})`;g.lineWidth=1.6;g.beginPath();g.arc(o.x,o.y,o.r*a,0,7);g.stroke()}}
  L.pages.forEach((q,i)=>{const m=G.ms[i];if(m.done||m.fail)return; // cánh hoa trôi: có trang kinh ẩn quanh đây
   if(q.at&&vis(q.at[0],90))for(let k=0;k<6;k++){const a=k*1.05+t*.25,x=R.X(q.at[0],q.at[1])+Math.cos(a)*(16+k*5),y=q.at[0]+Math.sin(a*1.3)*34;g.save();g.translate(x,y);g.rotate(a*2);g.fillStyle='rgba(214,104,120,.85)';g.beginPath();g.ellipse(0,0,5.5,3,0,0,7);g.fill();g.restore()}});
  // bọt quanh đá
  for(const o of L.rocks)if(vis(o.y,o.r+30)){g.strokeStyle='rgba(255,255,255,.6)';for(let k=0;k<3;k++){g.lineWidth=2.4-k*.6;g.beginPath();g.arc(o.x,o.y,o.r+5+k*6+2*Math.sin(t*2+k),3.6-k*.1,5.8+k*.1);g.stroke()}}
  g.restore();
  for(const s of[-1,1]){g.beginPath();edge(s,1);g.lineWidth=5;g.strokeStyle=rgba(p.ink,.28);g.stroke();g.beginPath();edge(s,3);g.lineWidth=1.8;g.strokeStyle=rgba(p.ink,.75);g.stroke()}
  for(const o of L.rocks)if(vis(o.y,o.r+30))g.drawImage(o.im,o.x-o.im.w/2,o.y-o.im.h/2,o.im.w,o.im.h);
  for(const y of L.checks)if(vis(y,60)){const on=y<=G.ck;for(const s of[-1,1])for(let k=0;k<3;k++){const x=R.X(y,s*(.8-.13*k)),yy=y+(k%2)*22+2*Math.sin(t+k);
    g.fillStyle=on?'#5f8a63':rgba(p.ink,.45);g.beginPath();g.moveTo(x,yy);g.arc(x,yy,19-k*3,.5,6.1);g.fill();
    if(!k){g.fillStyle=on?'#d9707a':rgba('#d9707a',.4);for(let i=0;i<5;i++){g.save();g.translate(x,yy-7);g.rotate(-1.1+i*.55);g.beginPath();g.ellipse(0,-9,4.5,10,0,0,7);g.fill();g.restore()}}}}
  const red='#a8321f';
  L.pages.forEach((q,i)=>{const m=G.ms[i];if(q.type!=='yield')return;const by=m.y===undefined?q.y0+80:m.y;
   for(let k=0;k<4;k++){const y=by-k*30,x=R.X(y,q.s)+(k%2?16:-14)+3*Math.sin(t*2+k);if(vis(y,30))duck(x,y,k?.75:1,p,t+k)}});
  for(const o of L.isles)if(o.y1>y0-20&&o.y0<y1+20){ // cồn đất
   const A=[],B=[];for(let y=Math.max(o.y0,y0-40);y<=Math.min(o.y1,y1+40);y+=12){const m=R.X(y,o.s),w=isleW(o,y)+3*Math.sin(y/19);A.push([m-w,y]);B.unshift([m+w,y])}
   if(A.length>1){const q=A.concat(B);g.lineJoin='round';poly(q,'#e2d3a6',null);g.save();poly(q,null,null);g.clip();
    for(const[w,a]of[[34,.12],[16,.16]]){g.beginPath();A.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.lineWidth=w;g.strokeStyle=rgba('#6d5a2c',a);g.stroke();g.beginPath();B.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.stroke()}
    const r=rng(o.y0);for(let i=0;i<70;i++){const y=o.y0+r()*(o.y1-o.y0),x=R.X(y,o.s)+(r()-.5)*2*isleW(o,y),h=5+r()*9;g.strokeStyle=rgba(p.ink,.35+.3*r());g.lineWidth=1.2;g.beginPath();g.moveTo(x-3,y-h);g.lineTo(x,y);g.lineTo(x+4,y-h*.8);g.stroke()}g.restore();
    g.lineWidth=2;g.strokeStyle=rgba(p.ink,.75);for(const Z of[A,B]){g.beginPath();Z.forEach((v,i)=>i?g.lineTo(...v):g.moveTo(...v));g.stroke()}
    for(let y=o.y0+150;y<o.y1-90;y+=210)if(vis(y,200)){const im=art.t[(y|0)%art.t.length],k=.52;g.drawImage(im,R.X(y,o.s)-85*k,y-190*k,170*k,200*k)}}}
  L.pages.forEach((q,i)=>{if(q.type!=='vessel')return;const m=G.ms[i];if(m.fail||m.done)return;const x=m.x===undefined?R.X(q.y,q.s):m.x,y=(m.y===undefined?q.y:m.y)+2*Math.sin(t*2);if(!vis(y,60))return;
   const z=g.createRadialGradient(x,y-8,3,x,y-8,58);z.addColorStop(0,'rgba(255,190,90,.75)');z.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=z;g.fillRect(x-58,y-66,116,116);
   for(let k=-3;k<4;k++){g.save();g.translate(x,y+5);g.rotate(k*.42);g.fillStyle=k%2?'#d9707a':'#eba0a3';g.strokeStyle=p.ink;g.lineWidth=1.3;g.beginPath();g.ellipse(0,-13,6,15,0,0,7);g.fill();g.stroke();g.restore()}
   g.fillStyle='#fff3c4';g.beginPath();g.ellipse(x,y-9,4,8+Math.sin(t*9),0,0,7);g.fill()});
  for(const o of L.beds)if(vis(o.y,60))flower(o,p,t);
  for(const o of L.boats)if(vis(o.y,80))warboat(G.boatX(o),o.y,Math.cos(t*o.sp+o.ph)>0?1:-1,p,t);
  for(const o of L.pikes)if(vis(o.y,90))pike(o,p,t);
  for(const o of L.sky)if(o.k&&o.k<3&&vis(o.y,90)){
   if(o.k===1){const a=1-o.t/2.6,c=o.bad?'#c4321c':'#ffffff';g.fillStyle=rgba(o.bad?'#c4321c':'#ffffff',.1+.22*a);g.beginPath();g.arc(o.x,o.y,o.bad?50:26,0,7);g.fill();g.strokeStyle=rgba(o.bad?'#c4321c':'#ffffff',.95);g.lineWidth=2.6;g.beginPath();g.arc(o.x,o.y,(o.bad?50:20)+70*(1-a),0,7);g.stroke();
    if(!o.bad){const h=o.t*250;g.fillStyle='#fffbea';g.strokeStyle='#8a641c';g.lineWidth=1.4;g.beginPath();g.moveTo(o.x,o.y-h-15);g.quadraticCurveTo(o.x+8,o.y-h,o.x,o.y-h+3);g.quadraticCurveTo(o.x-8,o.y-h,o.x,o.y-h-15);g.fill();g.stroke()}}
   else if(o.bad){g.strokeStyle=`rgba(255,236,150,${o.t/.45})`;g.lineWidth=5;g.beginPath();g.moveTo(o.x+34,o.y-440);for(let k=1;k<9;k++)g.lineTo(o.x+34-34*k/8+(k%2?17:-15)*(k<8),o.y-440+55*k);g.stroke();g.fillStyle=`rgba(255,236,150,${o.t})`;g.beginPath();g.arc(o.x,o.y,50,0,7);g.fill()}
   else{const q=g.createRadialGradient(o.x,o.y,1,o.x,o.y,20);q.addColorStop(0,'rgba(255,250,215,.95)');q.addColorStop(1,'rgba(255,240,170,0)');g.globalAlpha=Math.min(1,o.t*1.4);g.fillStyle=q;g.beginPath();g.arc(o.x,o.y,20,0,7);g.fill();g.fillStyle='#fffbea';g.strokeStyle='#b07c1e';g.lineWidth=1.8;g.beginPath();g.arc(o.x,o.y,7,0,7);g.fill();g.stroke();g.globalAlpha=1}}
  for(const o of L.calms)if(o.kind&&vis(o.y,260))KINDS[o.kind](o,p,R,t);
  L.pages.forEach((q,i)=>{const m=G.ms[i];if((q.type==='stay'||q.type==='one'||q.type==='linger'||q.type==='near')&&m.k>.02&&!m.done&&!m.fail){g.strokeStyle='#d6a63c';g.lineWidth=4;g.beginPath();g.arc(d.x,d.y,d.r+18,-1.571,-1.571+6.283*m.k);g.stroke()}});
  for(const o of L.gates)if(vis(o.y,60)){const q=G.gateGap(o),[a,b]=G.gateSpan(o,24);
   for(const[u,v,s]of[[a,q[0],1],[q[1],b,-1]]){if(v-u<4)continue;g.fillStyle=rgba('#1a0d08',.25);g.fillRect(u,o.y-4,v-u,22);g.fillStyle=red;g.fillRect(u,o.y-12,v-u,21);g.fillStyle='rgba(255,220,170,.3)';g.fillRect(u,o.y-10,v-u,4);g.strokeStyle='#3d120a';g.lineWidth=1.8;g.strokeRect(u,o.y-12,v-u,21);
    const e=s>0?v:u;g.fillStyle='#7d2114';g.fillRect(e-(s>0?17:0),o.y-23,17,43);g.strokeRect(e-(s>0?17:0),o.y-23,17,43);g.fillStyle='#d9a94e';g.fillRect(e-(s>0?17:0),o.y-23,17,6)}}
  for(const o of L.wheels)if(vis(o.y,o.r+20)){g.lineCap='butt';for(let k=0;k<3;k++){const a=o.sp*t+k*2.094;
    for(const[w,c]of[[17,'#3d120a'],[13,red],[3,'rgba(255,220,170,.4)']]){g.beginPath();g.arc(o.x,o.y,o.r,a+o.gap,a+2.094-o.gap);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
    g.save();g.translate(o.x,o.y);g.rotate(a+1.047);g.strokeStyle='rgba(125,33,20,.35)';g.lineWidth=5;g.beginPath();g.moveTo(o.r*.72,0);g.lineTo(o.r-6,0);g.stroke();g.restore()}g.lineCap='round'}
  for(const o of L.dams)if(vis(o.y,50))G.damRects(o).forEach((q,i)=>{const s=q.s;if(s.hp<=0)return;const k=s.hp/s.max,soft=s.max<3,r=rng(i*7+o.y);
    g.fillStyle=rgba(p.ink,.25);g.fillRect(q.x,q.y+8,q.w,q.h);g.beginPath();for(let j=0;j<16;j++){const a=j/16,u=a<.35?a/.35:a<.5?1:a<.85?1-(a-.5)/.35:0,v=a<.35?0:a<.5?(a-.35)/.15:a<.85?1:1-(a-.85)/.15;g.lineTo(q.x+3+u*(q.w-6)+(r()-.5)*7,q.y+v*q.h+(r()-.5)*7)}g.closePath();
    g.fillStyle=soft?(dark?'#8b98a5':'#c9c1ae'):(dark?'#3b4a60':'#6f7a82');g.fill();g.strokeStyle=rgba(p.ink,.9);g.lineWidth=2.6;g.stroke();
    if(soft){g.lineWidth=1.8;for(let j=0;j<3+(1-k)*7;j++){let X=q.x+q.w*(.15+.7*r()),Y=q.y+3;g.beginPath();g.moveTo(X,Y);for(let z=0;z<3;z++){X+=(r()-.5)*19;Y+=q.h/3.4;g.lineTo(X,Y)}g.stroke()}}
    else{g.lineWidth=1;g.strokeStyle='rgba(255,255,255,.25)';g.beginPath();g.moveTo(q.x+12,q.y+8);g.lineTo(q.x+q.w-14,q.y+9);g.stroke()}
    if(k<1){g.fillStyle=rgba(p.ink,.3);g.fillRect(q.x+10,q.y-15,q.w-20,5);g.fillStyle='#2f7286';g.fillRect(q.x+10,q.y-15,(q.w-20)*(1-k),5)}});
  // sương
  for(const o of L.dews)if(!o.got&&o.kind&&vis(o.y,30)){const b=Math.sin(t*2+o.y)*2;
   if(o.kind==='fish')fishy(o.x+Math.sin(t+o.y)*7,o.y+b,Math.cos(t+o.y)>0?0:Math.PI,1.15,p,t,true);
   else if(o.kind==='gold'){const z=g.createRadialGradient(o.x,o.y+b,2,o.x,o.y+b,26);z.addColorStop(0,'rgba(255,214,90,.8)');z.addColorStop(1,'rgba(255,214,90,0)');g.fillStyle=z;g.beginPath();g.arc(o.x,o.y+b,26,0,7);g.fill();
    g.beginPath();g.moveTo(o.x-15,o.y+b-5);g.quadraticCurveTo(o.x-9,o.y+b+11,o.x,o.y+b+10);g.quadraticCurveTo(o.x+9,o.y+b+11,o.x+15,o.y+b-5);g.quadraticCurveTo(o.x+7,o.y+b,o.x+5,o.y+b-3);g.arc(o.x,o.y+b-3,5.5,0,Math.PI,true);g.quadraticCurveTo(o.x-7,o.y+b,o.x-15,o.y+b-5);g.fillStyle='#eab52f';g.fill();g.strokeStyle='#6d4708';g.lineWidth=1.8;g.stroke()}
   else if(o.kind==='gem'){const z=g.createRadialGradient(o.x,o.y+b,2,o.x,o.y+b,28);z.addColorStop(0,'rgba(120,235,190,.85)');z.addColorStop(1,'rgba(120,235,190,0)');g.fillStyle=z;g.beginPath();g.arc(o.x,o.y+b,28,0,7);g.fill();g.fillStyle='#3fa58a';g.strokeStyle=p.ink;g.lineWidth=2;g.beginPath();g.arc(o.x,o.y+b,12,0,7);g.arc(o.x,o.y+b,4,0,7,true);g.fill();g.beginPath();g.arc(o.x,o.y+b,12,0,7);g.stroke();g.beginPath();g.arc(o.x,o.y+b,4,0,7);g.stroke()}
   else{g.fillStyle='#fffbea';g.strokeStyle='#7d5a1a';g.lineWidth=1;g.beginPath();g.arc(o.x,o.y+b,3.4,0,7);g.fill();g.stroke();g.strokeStyle=`rgba(255,250,215,${.4+.4*Math.sin(t*3)})`;g.beginPath();g.moveTo(o.x-9,o.y+b);g.lineTo(o.x+9,o.y+b);g.moveTo(o.x,o.y+b-9);g.lineTo(o.x,o.y+b+9);g.stroke()}}
  for(const o of L.dews)if(!o.got&&!o.kind&&vis(o.y,20)){const b=Math.sin(t*2+o.y)*2;g.globalAlpha=hid;const q=g.createRadialGradient(o.x,o.y+b,1,o.x,o.y+b,19);q.addColorStop(0,'rgba(255,250,215,.95)');q.addColorStop(1,'rgba(255,240,170,0)');g.fillStyle=q;g.beginPath();g.arc(o.x,o.y+b,19,0,7);g.fill();
    g.fillStyle=o.col||'#fffbea';g.strokeStyle='#b07c1e';g.lineWidth=1.8;g.beginPath();g.arc(o.x,o.y+b,o.col?9:7,0,7);g.fill();g.stroke()}
  g.globalAlpha=1;
  for(const s of art.sc)if(s.im.w<300&&vis(s.y,220)){g.save();g.translate(s.x,s.y);g.scale(s.f?-s.k:s.k,s.k);g.drawImage(s.im,-85,-195,170,200);g.restore()}
  // đích
  if(!L.st.sea&&vis(L.len,80)){g.strokeStyle=rgba(p.ink,.5);g.setLineDash([3,13]);g.lineWidth=3;g.beginPath();g.moveTo(R.X(L.len,-1),L.len);g.lineTo(R.X(L.len,1),L.len);g.stroke();g.setLineDash([])}
  // vòng lan, hạt bắn
  for(const q of G.fx){const a=q.l/q.m;if(q.ring){g.strokeStyle=rgba(q.c,a*.8);g.lineWidth=2.4*a+.4;g.beginPath();g.arc(q.x,q.y,q.ring*(1-a)+8,0,7);g.stroke()}else{g.fillStyle=rgba(q.c,a);g.beginPath();g.arc(q.x,q.y,q.r*a+.5,0,7);g.fill()}}
  if(L.st.wind){while(leaves.length<46)leaves.push({x:Math.random(),y:Math.random(),v:.5+Math.random(),s:Math.random()*6});
   const w=G.gust;for(const q of leaves){q.x+=w*dt*q.v*.75;q.y+=dt*.03*q.v;q.x-=Math.floor(q.x);q.y-=Math.floor(q.y);if(Math.abs(w)<.03)continue;const X=x0+q.x*vw,Y=y0+q.y*vh+Math.sin(t*4+q.s)*9;
    g.globalAlpha=Math.min(1,Math.abs(w)*1.3);g.save();g.translate(X,Y);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1.6;g.beginPath();g.moveTo(0,0);g.lineTo(-w*70*q.v,3);g.stroke();g.rotate(t*3+q.s);g.fillStyle=q.s<3?'#5f7d4c':'#a7853f';g.beginPath();g.ellipse(0,0,7,3,0,0,7);g.fill();g.restore()}g.globalAlpha=1}
  if(L.st.fish){while(school.length<d.fish)school.push({x:d.x+(Math.random()-.5)*60,y:d.y-50,a:1.57,s:Math.random()*6});
   for(let i=0;i<school.length;i++){const q=school[i],away=i>=d.fish;let tx=d.x+Math.sin(i*2.4+t*.7)*(22+i*3.2),ty=d.y-30-Math.floor(i/2)*15+Math.cos(t+i)*5;if(away){tx=q.x+(q.x>d.x?300:-300);ty=q.y-120;q.f=(q.f===undefined?1:q.f)-dt*.8}
    const k=1-Math.exp(-dt*(away?1.6:3.2)),ox=q.x,oy=q.y;q.x+=(tx-q.x)*k;q.y+=(ty-q.y)*k;const vx=q.x-ox,vy=q.y-oy;if(Math.hypot(vx,vy)>.3){let da=Math.atan2(vy,vx)-q.a;da=Math.atan2(Math.sin(da),Math.cos(da));q.a+=da*.14}
    g.globalAlpha=Math.max(0,q.f===undefined?1:q.f);fishy(q.x,q.y,q.a,1,p,t+q.s);g.globalAlpha=1}
   school=school.filter((q,i)=>i<d.fish||(q.f===undefined||q.f>0)&&Math.abs(q.y-d.y)<900)}
  if(L.st.rainy){g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=1.2;for(let i=0;i<70;i++){const a=(i*.6180+t*(.9+i%5*.1))%1,X=x0+((i*.7548)%1)*vw,Y=y0+a*vh;g.beginPath();g.moveTo(X,Y);g.lineTo(X-4,Y+22);g.stroke()}}
  if(L.st.laps)for(const q of G.ghosts()){g.globalAlpha=(q.y-G.lap*L.st.per>380?.85:.3)*d.fade;const z=g.createRadialGradient(q.x,q.y,2,q.x,q.y,d.r+3);z.addColorStop(0,'rgba(255,255,255,.95)');z.addColorStop(.6,'rgba(190,175,215,.75)');z.addColorStop(1,'rgba(120,95,150,.55)');g.fillStyle=z;g.strokeStyle='#5d4a78';g.lineWidth=2;g.setLineDash([4,4]);g.beginPath();g.arc(q.x,q.y,d.r,0,7);g.fill();g.stroke();g.setLineDash([]);g.globalAlpha=1}
  if(L.st.twin){const X=G.twinX(),r=d.r;g.globalAlpha=d.fade;g.strokeStyle='rgba(34,38,44,.35)';g.lineWidth=1.4;g.setLineDash([2,9]);g.beginPath();g.moveTo(d.x,d.y);g.lineTo(X,d.y);g.stroke();g.setLineDash([]);
   if(!(d.inv>0&&Math.sin(t*28)>.2)){const q=g.createRadialGradient(X-r*.2,d.y-r*.3,1,X,d.y,r);q.addColorStop(0,'#8c97a3');q.addColorStop(.4,'#3a424c');q.addColorStop(1,'#0e1115');g.fillStyle=q;g.strokeStyle='#0e1115';g.lineWidth=2.4;g.beginPath();g.arc(X,d.y,r,0,7);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=1.2;g.beginPath();g.arc(X,d.y,r+2.4,0,7);g.stroke()}g.globalAlpha=1}
  // màn nước đục, chừa khoảng sáng quanh giọt nước
  if(d.mud>.02){const k=L.st.hidden?1:.82,rr=460-300*d.mud,q=g.createRadialGradient(d.x,d.y,rr*.25,d.x,d.y,rr+190),c=dark?'10,16,28':'112,100,78';q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(1,`rgba(${c},${Math.pow(d.mud,.8)*k*.93})`);g.fillStyle=q;g.fillRect(x0,y0,vw,vh)}
  { // giọt nước
   const r=d.r,al=d.fade;g.globalAlpha=al;
   const T=d.trail;for(let i=0;i+3<T.length;i+=2){const k=i/T.length;g.strokeStyle=`rgba(255,255,255,${k*.6*al})`;g.lineWidth=k*r*1.3;g.beginPath();g.moveTo(T[i],T[i+1]);g.lineTo(T[i+2],T[i+3]);g.stroke()}
   if(G.act&&G.aim){g.strokeStyle=rgba(dark?'#ffffff':p.ink,.55);g.lineWidth=1.8;g.setLineDash([3,8]);g.beginPath();g.moveTo(d.x,d.y);g.lineTo(G.aim[0],G.aim[1]);g.stroke();g.setLineDash([]);g.beginPath();g.arc(G.aim[0],G.aim[1],9,0,7);g.stroke()}
   if(!(d.inv>0&&Math.sin(t*28)>.2)){
    const sp=Math.hypot(d.vx,d.vy),a=Math.atan2(d.vy,d.vx),k=Math.min(.22,sp/1600);g.save();g.translate(d.x,d.y);g.rotate(a);g.scale(1+k,1-k);
    const q=g.createRadialGradient(-r*.2,-r*.3,r*.1,0,0,r);const m=d.mud;const mix=(a,b)=>Math.round(a+(b-a)*m);
    q.addColorStop(0,'#fff');q.addColorStop(.45,`rgb(${mix(150,176)},${mix(214,152)},${mix(228,112)})`);q.addColorStop(1,`rgb(${mix(28,92)},${mix(104,70)},${mix(132,44)})`);
    g.fillStyle=q;g.strokeStyle='#fff';g.lineWidth=2.4;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.stroke();g.restore();
   }
   if(d.load)for(let i=0;i<d.load;i++){const a=t*.8+i*6.283/d.load,x=d.x+Math.cos(a)*(r+13),y=d.y+Math.sin(a)*(r+13)*.8;g.fillStyle='#7b766b';g.strokeStyle=p.ink;g.lineWidth=1.5;g.beginPath();for(let k=0;k<6;k++)g.lineTo(x+Math.cos(k*1.047+i)*(6.5+k%2),y+Math.sin(k*1.047+i)*(5.5+k%2));g.closePath();g.fill();g.stroke()}
   if(L.st.give)for(let i=0;i<d.carry;i++){const a=t*1.1+i*2.094,x=d.x+Math.cos(a)*(r+13),y=d.y+Math.sin(a)*(r+13);g.fillStyle='#4fb3cc';g.strokeStyle='#fff';g.lineWidth=1.8;g.beginPath();g.arc(x,y,6,0,7);g.fill();g.stroke()}
   if(L.st.temp&&Math.abs(d.temp)>.05){const c=d.temp<0;g.lineWidth=5;g.strokeStyle='rgba(30,30,40,.2)';g.beginPath();g.arc(d.x,d.y,r+17,0,7);g.stroke();g.strokeStyle=c?'#2f7fc0':'#d8451c';g.beginPath();g.arc(d.x,d.y,r+17,-1.571,-1.571+6.283*Math.min(1,Math.abs(d.temp)));g.stroke()}
   if(d.heat>.05){g.lineWidth=5;g.strokeStyle='rgba(120,50,10,.2)';g.beginPath();g.arc(d.x,d.y,r+17,0,7);g.stroke();g.strokeStyle=d.heat>.7?'#d2401c':'#ee8a22';g.beginPath();g.arc(d.x,d.y,r+17,-1.571,-1.571+6.283*Math.min(1,d.heat));g.stroke()}
   if(L.st.fish&&d.mud>.04){g.strokeStyle='#a8321f';g.lineWidth=3;g.beginPath();g.moveTo(d.x,d.y+r+5);g.lineTo(d.x,d.y+r+16);g.stroke()}
   if(d.mud>.04){g.lineWidth=4;g.strokeStyle='rgba(60,42,22,.25)';g.beginPath();g.arc(d.x,d.y,r+10,0,7);g.stroke();g.strokeStyle=d.spent?'#a8321f':dark?'#d8b98a':'#5c4224';g.beginPath();g.arc(d.x,d.y,r+10,-1.571,-1.571+6.283*d.mud);g.stroke()}
   g.globalAlpha=1;
  }
  g.restore();
  g.fillStyle=art.grain;g.fillRect(0,0,W,H);
 }
 return{draw,toWorld:(x,y,G)=>[(x-W/2)/S+G.cam.x,y/S+G.cam.y-H/S*.36]};
})();
