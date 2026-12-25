'use strict';
(()=>{
const $=i=>document.getElementById(i),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const store=()=>Save.store();
const MAXW=5;
const G={mode:'title',t:0,fx:[],ck:0,act:false,aim:null,cam:{x:0,y:0}};
window.__game=G;G.STAGES=STAGES;
const input={ptr:null,keys:{},bot:null};G.input=input;

// ---------- gió ----------
// Mỗi 7 giây một cơn, đổi chiều luân phiên. Trả về -1..1.
G.windAt=t=>{const L=G.L;if(!L.st.wind||G.d&&G.d.y<330)return 0;const c=t%7,k=clamp((c-3)/.7,0,1)*clamp((6.6-c)/.7,0,1);return k*(Math.floor(t/7)%2?-1:1)};
// ---------- dòng chảy ----------
G.flow=(x,y)=>{
 const L=G.L,R=L.R,w=R.hw(y),c=R.c(y),s=clamp((x-c)/w,-1,1),e=8;
 const dc=(R.c(y+e)-c)/e,dw=(R.hw(y+e)-w)/e;
 const U=L.st.speed*Math.pow(L.st.w/w,.75)*(1.08-.5*s*s);
 let vx=U*(dc+dw*s),vy=U;const bx=vx,by=vy;
 for(const o of L.isles){if(y<=o.y0||y>=o.y1)continue;
  const m=R.X(y,o.s),side=x>m?1:-1,a=m+side*isleW(o,y),b=c+side*w,m2=R.X(y+e,o.s),a2=m2+side*isleW(o,y+e),b2=R.c(y+e)+side*R.hw(y+e),u=clamp((x-a)/(b-a),0,1);
  const k=side===o.fast?1.45:.92;vy=U*k;vx=U*k*((1-u)*(a2-a)/e+u*(b2-b)/e)}
 for(const o of L.rocks){
  const dx=x-o.x,dy=y-o.y,rr=o.r+12,lim=rr*3.2;if(Math.abs(dy)>lim||Math.abs(dx)>lim)continue;
  const d=Math.max(rr,Math.hypot(dx,dy));if(d>lim)continue;
  const h=Math.hypot(dx,dy)||1,nx=dx/h,ny=dy/h,k=rr*rr/(d*d)*(1-Math.pow(d/lim,3)),vn=bx*nx+by*ny;
  vx+=k*(bx-2*vn*nx);vy+=k*(by-2*vn*ny);
 }
 for(const o of L.whirls){
  const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy)||1;if(d>o.r*1.15)continue;
  const k=clamp(1.15-d/o.r,0,.7)/.7;vx=vx*(1-k*.85)+(-dy/d*170-dx/d*115)*k;vy=vy*(1-k*.85)+(dx/d*170-dy/d*115)*k;
 }
 // vùng lặng giữ nhẹ giọt nước ở lại, và thả ra khi trang kinh đã hiện (hoặc đã lỡ)
 for(let i=0;i<L.calms.length;i++){const o=L.calms[i];if(!G.calmOn(i))continue;const dx=o.x-x,dy=o.y-y,h=Math.hypot(dx,dy);if(h<o.r){const k=clamp((1-h/o.r)*2.6,0,1),q=h>6?26*k/h:0;vx=vx*(1-k)+dx*q;vy=vy*(1-k)+dy*q}}
 if(L.st.wind)vx+=G.gust*165*(1-Math.pow(Math.abs(s),6));
 return[vx,vy];
};
G.calmOn=i=>{const k=G.L.pages.findIndex(p=>p.zone===i),m=G.ms&&G.ms[k];return !!m&&!m.done&&!m.fail};
G.gateGap=o=>{const R=G.L.R,c=R.X(o.y,o.s+o.amp*Math.sin(G.t*o.sp)),w=o.gap*(o.br?.32+.68*(.5+.5*Math.sin(G.t*o.br)):1);return[c-w/2,c+w/2]};
G.flipAt=(x,y)=>G.L.flips.some(o=>Math.hypot(x-o.x,y-o.y)<o.r);
G.zoneAt=y=>G.L.zones.find(o=>y>o.y0&&y<o.y1);
G.boatX=o=>G.L.R.X(o.y,.72*Math.sin(G.t*o.sp+o.ph));
// các bóng của những vòng trước, tại đúng thời điểm này của vòng
G.ghosts=()=>{const L=G.L,a=[];if(!L.st.laps)return a;for(let j=0;j<G.lap;j++){const q=G.rec[j][G.fr];if(q)a.push({x:q[1]+L.R.c(q[0]),y:q[0]+G.lap*L.st.per})}return a};
G.gateSpan=(o,pad)=>{const R=G.L.R;if(!o.from)return[R.X(o.y,-1)-pad,R.X(o.y,1)+pad];const m=R.X(o.y,o.from.s),w=isleW(o.from,o.y);return o.s>o.from.s?[m+w-6,R.X(o.y,1)+pad]:[R.X(o.y,-1)-pad,m-w+6]};
G.twinX=()=>2*G.L.R.c(G.d.y)-G.d.x;
G.inShade=(x,y)=>G.L.shades.some(o=>{const a=(x-o.x)/o.rx,b=(y-o.y)/o.ry;return a*a+b*b<1});
G.damRects=o=>{const R=G.L.R,a=R.X(o.y,-1)-12,w=(R.hw(o.y)*2+24)/o.seg.length;return o.seg.map((s,i)=>({x:a+i*w,y:o.y-22,w,h:44,s}))};

// ---------- chặng ----------
function load(i,mode){
 G.L=makeLevel(i);G.t=0;G.time=0;G.rest=0;G.lost=0;G.falls=0;G.ck=60;G.fx=[];G.seaT=0;G.hintI=-1;G.deadT=0;
 G.d={x:0,y:0,vx:0,vy:0,r:14,mud:0,trail:[],inv:0,fade:1,spent:false,water:MAXW,fill:0,sand:0,wait:0,fish:G.L.st.fish?5:0,load:G.L.st.load||0,heat:0,still:0,scare:0,sandB:0,temp:0,carry:0};G.gotL=G.gotR=G.fed=G.self=0;G.lap=0;G.fr=0;G.rec=[[],[],[]];G.gust=0;G.gotA=G.gotB=-9;
 place(60);G.d.mud=G.L.st.murk||0;G.cam.x=G.d.x;G.cam.y=G.d.y;G.mode=mode;
 document.body.classList.toggle('dark',!!G.L.st.pal.dark);
 document.documentElement.style.setProperty('--paper',G.L.st.pal.paper);document.body.style.setProperty('--paper',G.L.st.pal.paper);
 if(!G.L.st.pal.dark)document.body.style.setProperty('--ink',G.L.st.pal.ink);else document.body.style.removeProperty('--ink');
 G.got=0;G.drained=0;G.softT=0;G.maxY=60;G.pagesNow=[];Moments.start(G);G.msL=G.L;G.ckMs=G.ck;page(null);hud();hint('');
}
function place(y){
 const d=G.d;d.x=G.L.R.c(y);d.y=y;d.vx=0;d.vy=80;d.trail=[];d.water=MAXW;d.mud=0;d.spent=false;d.inv=1;d.fade=1;d.sand=0;d.wait=0;d.heat=0;d.temp=0;d.still=0;if(G.L.st.laps){G.lap=Math.min(G.L.st.laps-1,Math.floor(y/G.L.st.per));G.fr=0;G.rec[G.lap]=[]}
 G.L.pikes.forEach(o=>{o.x=o.hx;o.y=o.hy;o.al=0});G.L.sky.forEach(o=>{if(o.y>y&&!o.got){o.k=0;o.t=2.6}});d.sandB=0;G.L.weeds.forEach(o=>{if(o.y>y)o.hit=false});
 for(const o of G.L.dams)if(o.y>y){o.hard=false;o.seg.forEach(s=>s.hp=s.max)}
 G.maxY=y;for(const k in G.L.tags)for(const o of G.L.tags[k])if(o.y>y&&o.got){o.got=false;G.got--}
 if(G.ms&&G.msL===G.L)Moments.reset(G);
}
G.load=load;
function ring(x,y,c,n=50){G.fx.push({x,y,c,ring:n,l:.7,m:.7})}
function splash(x,y,c,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*150;G.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c,r:2+Math.random()*4,l:.6,m:.6})}}
function hurt(kind){
 const d=G.d;if(d.inv>0)return;d.inv=1.3;d.water--;G.lost++;splash(d.x,d.y,'#2f7286',14);
 kind==='sand'?Snd.sand():Snd.hit();hud();
 if(d.water<=0){G.mode='dead';G.deadT=1.5;G.falls++;Snd.lose();hint('Nước cạn. Trở lại chỗ sen nở.',2.5)}
}
function bounce(nx,ny,k){const d=G.d,v=d.vx*nx+d.vy*ny;if(v<0){d.vx-=(1+k)*v*nx;d.vy-=(1+k)*v*ny}}
function rect(q){ // tròn với chữ nhật → pháp tuyến hoặc null
 const d=G.d,cx=clamp(d.x,q.x,q.x+q.w),cy=clamp(d.y,q.y,q.y+q.h);let dx=d.x-cx,dy=d.y-cy,h=Math.hypot(dx,dy);
 if(h>=d.r)return null;
 if(h<.001){dy=d.y<q.y+q.h/2?-1:1;dx=0;d.y=dy<0?q.y-d.r:q.y+q.h+d.r;return[0,dy]}
 dx/=h;dy/=h;d.x+=dx*(d.r-h);d.y+=dy*(d.r-h);return[dx,dy];
}

function step(dt){
 G.t+=dt;const L=G.L,d=G.d,R=L.R;G.gust=G.windAt(G.t);
 for(let i=G.fx.length;i--;){const q=G.fx[i];q.l-=dt;if(q.vx){q.x+=q.vx*dt;q.y+=q.vy*dt}if(q.l<=0)G.fx.splice(i,1)}
 if(G.mode==='dead'){d.fade=Math.max(0,d.fade-dt*1.5);G.deadT-=dt;if(G.deadT<=0){place(G.ck);G.mode='play';hud()}return}
 const play=G.mode==='play',title=G.mode==='title';
 if(!play&&!title&&G.mode!=='sea')return;
 // ý muốn
 let ax=0,ay=0;G.aim=null;G.act=false;
 if(!title){
  const k=input.keys,kx=(k.r?1:0)-(k.l?1:0),ky=(k.d?1:0)-(k.u?1:0);
  if(input.bot){G.aim=input.bot}else if(kx||ky){const h=Math.hypot(kx,ky);G.aim=[d.x+kx/h*90,d.y+ky/h*90]}
  else if(input.ptr)G.aim=Paint.toWorld(input.ptr[0],input.ptr[1],G);
  if(G.aim){const dx=G.aim[0]-d.x,dy=G.aim[1]-d.y,h=Math.hypot(dx,dy)||1,m=Math.min(1,h/45);G.act=true;ax=dx/h*m;ay=dy/h*m}
 }
 if(G.act&&L.flips.length&&G.flipAt(d.x,d.y)){ax=-ax;ay=-ay;once('flip','Nước tím: tay kéo một đằng, nước trôi một nẻo.')}
 const f=G.flow(d.x,d.y);
 if(G.act&&!d.spent){
  const sp=Math.hypot(f[0],f[1])||1,cos=(ax*f[0]+ay*f[1])/sp;
  let up=.09+.3*(1-cos)/2;if(G.gust&&ax*G.gust<-.2)up+=.35*Math.abs(G.gust);d.mud+=dt*up*(1+.13*d.load);
  if(d.mud>=1){d.mud=1;d.spent=true;hint('Đục quá rồi. Buông tay đi.',2.5)}
 }else d.mud-=dt*(L.st.hidden?.27:.34);
 d.mud=clamp(d.mud,0,1);if(d.spent&&d.mud<.5)d.spent=false;
 const P=d.spent?0:640*(1-.35*d.mud)*(1-.08*d.load);
 d.vx+=((f[0]-d.vx)*3+ax*P)*dt;d.vy+=((f[1]-d.vy)*3+ay*P)*dt;
 if(G.mode==='sea'){const k=1-dt*2;d.vx=d.vx*k+(R.c(L.len)-d.x)*dt*1.5;d.vy=d.vy*k+(L.len+90-d.y)*dt*3-f[1]*3*dt}
 d.x+=d.vx*dt;d.y+=d.vy*dt;d.inv=Math.max(0,d.inv-dt);
 const tr=L.st.fill?11+d.fill*1.9:14+d.load*1.3;d.r+=(tr-d.r)*Math.min(1,dt*6);
 // bờ: mềm, vô hại
 const lim=R.hw(d.y)-d.r-4,c=R.c(d.y);if(Math.abs(d.x-c)>lim){d.x=c+Math.sign(d.x-c)*lim;d.vx*=.6}
 for(const o of L.isles)if(d.y>o.y0&&d.y<o.y1){const q=R.X(d.y,o.s),k=isleW(o,d.y)+d.r-2;if(Math.abs(d.x-q)<k){const s=d.x>q?1:-1;d.x=q+s*k;if(d.vx*s<0)d.vx*=.3}}
 if(d.y<30){d.y=30;d.vy=Math.max(0,d.vy)}
 for(const o of L.rocks){const dx=d.x-o.x,dy=d.y-o.y,h=Math.hypot(dx,dy)||1,m=o.r+d.r-2;if(play&&!G.act&&h<m+11)G.softT+=dt;if(h<m){const nx=dx/h,ny=dy/h,v=-(d.vx*nx+d.vy*ny);d.x=o.x+nx*m;d.y=o.y+ny*m;
   if(G.act&&!d.spent&&v>45){bounce(nx,ny,.7);hurt('rock');once('rock','Va đá khi đang gắng sức thì mất nước. Buông tay thì trượt qua.')}else{bounce(nx,ny,0);if(Math.abs(nx)<.25)d.vx+=(nx<0?-1:1)*90*dt}}}
 if(play||title){
  let onSand=false;for(const o of L.sands){const a=(d.x-o.x)/o.rx,b=(d.y-o.y)/o.ry;if(a*a+b*b<1)onSand=true}
  if(onSand){d.sand+=dt;d.vx*=1-dt*.8;if(play&&d.sand>.3){if(L.st.fill){d.sand=-.05;if(d.fill>0){if(d.fill>=6||G.drT>0){G.drained++;G.drT=1.2}d.fill--;splash(d.x,d.y,'#c79a4e',5);Snd.sand();hud()}}else hurt('sand')}}else d.sand=0;
  for(const o of L.muds){const h=Math.hypot(d.x-o.x,d.y-o.y);if(h<o.r)d.mud=Math.min(.97,d.mud+dt*(G.act?.55:.42))}
 }
 if(play){
  G.time+=dt;if(!G.act)G.rest+=dt;G.maxY=Math.max(G.maxY,d.y);G.drT=Math.max(0,(G.drT||0)-dt);
  for(const o of L.whirls)if(Math.hypot(d.x-o.x,d.y-o.y)<24){hurt('whirl');d.vy=520;d.vx=(d.x<R.c(d.y)?1:-1)*120;d.y=o.y+26}
  for(const o of L.gates)if(Math.abs(d.y-o.y)<80){const q=G.gateGap(o),[a,b]=G.gateSpan(o,60);if(o.from&&(d.x<a-20||d.x>b+20))continue;
   for(const z of[{x:a,y:o.y-12,w:q[0]-a,h:22},{x:q[1],y:o.y-12,w:b-q[1],h:22}]){const n=rect(z);if(n){bounce(n[0],n[1],.8);if(n[1]<0)d.vy=Math.min(d.vy,-110);hurt('gate')}}}
  for(const o of L.wheels){const dx=d.x-o.x,dy=d.y-o.y,h=Math.hypot(dx,dy)||1;if(Math.abs(h-o.r)<d.r+7){
    let a=(Math.atan2(dy,dx)-o.sp*G.t)%2.0944;if(a<0)a+=2.0944;const off=Math.min(a,2.0944-a);
    if(off>o.gap-d.r/o.r*.75){const s=h<o.r?-1:1,nx=dx/h*s,ny=dy/h*s;const m=o.r+s*(d.r+7);d.x=o.x+dx/h*m;d.y=o.y+dy/h*m;bounce(nx,ny,.8);hurt('wheel')}}}
  for(const o of L.weeds){const a=(d.x-o.x)/(o.rx+8),b=(d.y-o.y)/(o.ry+8);if(a*a+b*b<1&&!o.hit){o.hit=true;ring(d.x,d.y,'#5f8a4a',70)}}
  if(L.st.twin){const tx=G.twinX();let on=false;for(const o of L.sands){const a=(tx-o.x)/o.rx,b=(d.y-o.y)/o.ry;if(a*a+b*b<1)on=true}
   if(on){d.sandB+=dt;if(d.sandB>.3){hurt('sand');splash(tx,d.y,'#22262c',10);once('twin','Bóng vấp cát, bạn cũng mất nước.')}}else d.sandB=0;
   for(const o of L.whirls)if(Math.hypot(tx-o.x,d.y-o.y)<40)hurt('whirl');
   for(const o of L.dews)if(!o.got&&Math.hypot(tx-o.x,d.y-o.y)<d.r+15){o.got=true;G.got++;G.gotB=G.t;ring(o.x,o.y,'#22262c',36);Snd.dew(G.got);hud()}}
  if(L.st.sun){if(G.inShade(d.x,d.y))d.heat=Math.max(0,d.heat-dt*.7);else d.heat+=dt*.2;if(d.heat>=1){d.heat=.35;hurt('sun');once('sun','Nắng làm bốc hơi. Tìm bóng râm.')}}
  if(L.st.load){if(G.act)d.still=0;else if(d.load>0){d.still+=dt;if(d.still>2.3){d.still=0;d.load--;splash(d.x,d.y,'#6b665c',9);ring(d.x,d.y,'#6b665c',44);Snd.erode();hud()}}}
  if(L.st.fish&&d.fish>0){if(d.mud>.5){d.scare+=dt;if(d.scare>.75){d.scare=0;d.fish--;Snd.sand();hud();once('fish','Nước đục, cá hoảng bỏ đi. Buông tay cho êm.')}}else d.scare=Math.max(0,d.scare-dt)}
  if(L.st.temp){const z=G.zoneAt(d.y);
   if(z&&z.k==='cold')d.temp=G.act&&!d.spent?Math.min(Math.max(0,d.temp),d.temp+dt*.55):d.temp-dt*.2;
   else if(z)d.temp=G.act&&!d.spent?d.temp+dt*.5:Math.max(Math.min(0,d.temp),d.temp-dt*.28);
   else d.temp-=Math.sign(d.temp)*Math.min(Math.abs(d.temp),dt*.3);
   if(Math.abs(d.temp)>=1){const c=d.temp<0;d.temp=c?-.35:.35;hurt('sun');if(G.mode==='play')hint(c?'Đóng băng rồi. Phải động cho ấm.':'Bỏng rồi. Phải tĩnh cho mát.',2.5)}}
  for(const o of L.boats)if(Math.abs(d.y-o.y)<70){const n=rect({x:G.boatX(o)-82,y:o.y-15,w:164,h:30});if(n){bounce(n[0],n[1],.8);if(n[1]<0)d.vy=Math.min(d.vy,-130);hurt('gate')}}
  for(const o of L.pikes){const dx=d.x-o.x,dy=d.y-o.y,h=Math.hypot(dx,dy)||1;
   o.al=clamp(o.al+(G.act&&!d.spent&&h<330?dt*1.15:-dt*.75),0,1);
   let tx,ty,v;if(o.al>.45&&h<460){tx=dx/h;ty=dy/h;v=235}
   else{const wx=o.hx+Math.sin(G.t*.55+o.hy)*150,wy=o.hy+Math.sin(G.t*.8+o.hy)*70,q=Math.hypot(wx-o.x,wy-o.y)||1;tx=(wx-o.x)/q;ty=(wy-o.y)/q;v=Math.min(95,q*1.5)}
   o.x+=tx*v*dt;o.y+=ty*v*dt;const lim=R.hw(o.y)-24,c=R.c(o.y);o.x=clamp(o.x,c-lim,c+lim);
   let da=Math.atan2(ty,tx)-o.a;da=Math.atan2(Math.sin(da),Math.cos(da));o.a+=da*Math.min(1,dt*6);
   if(h<d.r+17&&o.al>.45){o.al=0;hurt('gate');once('pike','Cá dữ nghe tiếng vùng vẫy. Buông tay thì nó mất dấu.')}}
  for(const o of L.sky){if(o.k===0&&d.y>o.y-330)o.k=1;if(o.k===1){o.t-=dt;if(o.t<=0){o.k=2;o.t=o.bad?.45:3.2;
     if(o.bad){Snd.hit();splash(o.x,o.y,'#ffe27a',12);if(Math.hypot(d.x-o.x,d.y-o.y)<50+d.r*.5)hurt('sun')}else ring(o.x,o.y,'#ffffff',46)}}
   else if(o.k===2){o.t-=dt;if(o.t<=0)o.k=3;else if(!o.bad&&Math.hypot(d.x-o.x,d.y-o.y)<d.r+17){o.k=3;o.got=1;G.got++;const s=(d.x-R.c(d.y))/R.hw(d.y);if(s<-.45)G.gotL++;if(s>.45)G.gotR++;ring(o.x,o.y,'#d6a63c',36);Snd.dew(G.got);hud()}}}
  if(L.st.give){for(const o of L.pools)if(d.carry<3&&Math.hypot(d.x-o.x,d.y-o.y)<o.r){d.carry=3;ring(o.x,o.y,'#2f7286',80);Snd.dew(3);hud()}
   for(const o of L.beds)if(!o.wet&&d.carry>0&&Math.hypot(d.x-o.x,d.y-o.y)<d.r+38){o.wet=1;d.carry--;G.fed++;ring(o.x,o.y,'#d9707a',70);Snd.dew(6+G.fed);hud()}}
  if(L.st.laps){const k=Math.min(L.st.laps-1,Math.floor(d.y/L.st.per));if(k!==G.lap){G.lap=k;G.fr=0;G.rec[k]=[]}
   G.rec[k][G.fr]=[d.y-k*L.st.per,d.x-R.c(d.y)];G.rec[k].length=G.fr+1;G.fr++;
   if(d.y-k*L.st.per>380)for(const q of G.ghosts())if(d.inv<=0&&Math.hypot(q.x-d.x,q.y-d.y)<d.r+11){G.self++;hurt('sun');once('self','Bạn vừa va vào chính mình.')}}
  let lean=false;
  for(const o of L.dams)if(Math.abs(d.y-o.y)<70)for(const q of G.damRects(o)){if(q.s.hp<=0)continue;const n=rect(q);if(!n)continue;bounce(n[0],n[1],0);
    if(n[1]>-.6)continue;d.vx*=1-dt*5;lean=true;if(q.s.max>3)o.hard=true;
    if(!G.act||d.spent){q.s.hp-=dt;if(Math.random()<dt*14)G.fx.push({x:d.x+(Math.random()-.5)*20,y:q.y,vx:(Math.random()-.5)*90,vy:-40-Math.random()*50,c:'#8a8f90',r:3,l:.5,m:.5});
     if((G.er=(G.er||0)+dt)>.4){G.er=0;Snd.erode()}
     if(q.s.hp<=0){splash(q.x+q.w/2,o.y,'#8a8f90',26);ring(q.x+q.w/2,o.y,'#ffffff',90);Snd.crack()}}
    else{d.mud=Math.min(1,d.mud+dt*.25);once('dam','Đang gắng sức thì đá không mòn. Buông tay ra.')}}
  if(lean){d.wait+=dt;if(d.wait>3.2){d.wait=0;hurt('dry')}}else d.wait=Math.max(0,d.wait-dt);
  for(const o of L.dews)if(!o.got&&Math.hypot(d.x-o.x,d.y-o.y)<d.r+15){o.got=true;
   if(o.kind==='fish'){d.fish=Math.min(9,d.fish+1);ring(o.x,o.y,'#2f7286',46);Snd.dew(d.fish);hud();continue}
   if(o.kind==='gem'){ring(o.x,o.y,'#3fa58a',70);Snd.check();continue}
   if(o.link)for(const z of L.dews)if(z.link===o.link)z.got=true;
   if(o.kind==='gold'){d.load=Math.min(7,d.load+1);d.still=0;ring(o.x,o.y,'#d6a63c',46);Snd.erode();hud();continue}
   G.got++;G.gotA=G.t;ring(o.x,o.y,'#d6a63c',36);Snd.dew(G.got);
   if(L.st.fill&&++d.fill>=10){d.fill=3;ring(d.x,d.y,'#2f7286',120);hurt('spill');if(G.mode==='play')hint('Đầy quá thì tràn.',2.5)}hud()}
  for(const y of L.checks)if(d.y>y&&G.ck<y){G.ck=y;d.water=Math.min(MAXW,d.water+2);Snd.check();ring(d.x,d.y,'#d9707a',80);hud()}
  L.hints.forEach((h,i)=>{if(d.y>h.y&&i>G.hintI){G.hintI=i;hint(h.t,4.2)}});
  Moments.tick(G,dt,p=>{if(!Save.data.pages[p.ch])Stat('kinh_page',{chapter:p.ch,level_name:G.L.st.name});Save.data.pages[p.ch]=1;store();G.pagesNow.push(p.ch);ring(d.x,d.y,'#d6a63c',150);Snd.page();page(p)});
  if(G.ckMs!==G.ck){G.ckMs=G.ck;Moments.mark(G)}
  $('prog').firstElementChild.style.top=clamp(d.y/L.len,0,1)*100+'%';
  if(G.mode==='play'&&d.y>=L.len){if(L.st.sea){G.mode='sea';hint('Đến biển rồi. Buông tay.')}else finish()}
 }
 if(G.mode==='sea'){
  if(G.act){G.seaT=Math.max(0,G.seaT-dt*2)}else G.seaT+=dt;
  d.fade=1-clamp((G.seaT-.8)/4,0,1);d.r=14+G.seaT*6;if(Math.random()<dt*1.6)ring(d.x,d.y,'#cfe4f2',120+G.seaT*60);
  if(G.seaT>5.2)finish();
 }
 if(title&&d.y>L.len-900)load(0,'title');
 d.trail.push(d.x,d.y);if(d.trail.length>44)d.trail.splice(0,2);
 const k=1-Math.exp(-dt*4);G.cam.x+=((d.x*.55+R.c(d.y+150)*.45)-G.cam.x)*k;G.cam.y+=(d.y-G.cam.y)*(1-Math.exp(-dt*7));
}
G.step=step;

// ---------- giao diện ----------
const said={};function once(k,t){if(!said[k]){said[k]=1;hint(t,4)}}
let hT;function hint(t,s){const h=$('hint');clearTimeout(hT);if(t)h.textContent=t;h.classList.toggle('on',!!t);if(t&&s)hT=setTimeout(()=>h.classList.remove('on'),s*1000)}
let pT;function page(p){const e=$('toast');clearTimeout(pT);e.classList.toggle('on',!!p);if(!p)return;
 $('tCh').textContent='Trang kinh, chương '+p.ch;$('tQ').textContent=CHAPTERS[p.ch].q;$('tDid').textContent=p.did;pT=setTimeout(()=>e.classList.remove('on'),6500)}
G.hint=hint;
function hud(){
 const L=G.L,d=G.d;if(!L||!d)return;$('hud').classList.toggle('quiet',!!L.st.rest);$('hName').textContent=L.st.name;$('hCh').textContent=L.st.ch;
 $('hWater').innerHTML=Array.from({length:MAXW},(_,i)=>`<u class="${i<d.water?'f':''}"></u>`).join('');
 $('hWater').setAttribute('aria-label',d.water+' trên '+MAXW);
 const s=L.st;$('hDewL').textContent=s.fill?'Đầy (cần 5–7)':s.fish?'Đàn cá (cần 5)':s.load?'Gánh đá (cần ≤1)':s.give?'Hoa đã tưới':'Sương';
 $('hDew').textContent=s.fill?d.fill+' / 10':s.fish?d.fish+' con':s.load?d.load+' hòn':s.give?(G.fed||0)+' / '+L.beds.length:(G.got||0)+' / '+L.total;
}
const scr=['title','book','intro','result','pause','coll','read','imp','contact'];
const passed=i=>!!Save.data.seals[STAGES[i].id],isOpen=i=>i===0||passed(i)||passed(i-1),nextStage=()=>{const i=STAGES.findIndex((s,k)=>!passed(k));return i<0?0:i};
function show(id){scr.forEach(s=>$(s).hidden=s!==id);$('hud').hidden=!!id;if(id){hint('');page(null);const b=$(id).querySelector('.main');b&&b.focus({preventScroll:true})}}
function intro(i){load(i,'intro');const s=G.L.st;$('iHan').textContent=s.han;$('iName').textContent=s.name;$('iCh').textContent=s.rest?s.ch:'Đạo Đức Kinh, '+s.ch.toLowerCase();$('iRule').textContent=s.rule;show('intro')}
function finish(){
 const L=G.L,s=L.st,d=G.d;G.mode='result';Snd.win();
 const rest=Math.round(G.rest/G.time*100),need=Math.ceil((s.give?L.beds.length*.6:L.total*(s.need||.6))),dew=s.fill?d.fill>=5&&d.fill<=7:s.fish?d.fish>=5:s.load?d.load<=1:s.give?G.fed>=need:G.got>=need;
 const S=[[ '足',s.fill?`Vừa đủ: ${d.fill} phần (5–7)`:s.fish?`Đàn cá: ${d.fish} con (cần 5)`:s.load?`Còn gánh: ${d.load} hòn (tối đa 1)`:s.give?`Hoa đã tưới: ${G.fed}/${L.beds.length} (cần ${need})`:`Sương: ${G.got}/${L.total} (cần ${need})`,dew],
  ['柔',`Mất nước: ${G.lost} lần (tối đa 2)`,G.lost<=2],['無',`Buông tay: ${rest}% (cần 60%)`,rest>=60]];
 G.res={rest,lost:G.lost,got:G.got,n:L.total,fed:G.fed,self:G.self,fill:d.fill,fish:d.fish,load:d.load,time:G.time,falls:G.falls,ok:S.map(x=>x[2])};
 const D=Save.data,old=D.seals[s.id]||[0,0,0];D.seals[s.id]=s.rest?[0,0,0]:S.map((x,k)=>x[2]||old[k]?1:0);if(s.main)D.pages[s.main]=1;store();
 $('rHan').textContent=s.rest?s.han:s.verse;$('rHV').textContent=s.rest?'':s.hv;$('rVi').textContent=s.rest?s.name:s.vi;$('rNote').textContent=s.note;
 $('rSeals').hidden=!!s.rest;
 $('rSeals').innerHTML=S.map(x=>`<li><span class="seal han ${x[2]?'on':''}" aria-hidden="true">${x[0]}</span>${x[1]}${x[2]?'':'<br>Chưa đạt'}</li>`).join('');
 const all=[...(s.main?[s.main]:[]),...L.pages.map(p=>p.ch)],left=all.filter(c=>!D.pages[c]).length;
 $('rPages').innerHTML=all.filter(c=>D.pages[c]).map(c=>`<button data-c="${c}">Chương ${c}</button>`).join('');
 $('rLeft').textContent=Object.keys(D.pages).length>=81?'Bạn đã có đủ 81 chương. Giờ thì quên chúng đi cũng được.':left?`Còn ${left} trang kinh ẩn ở chặng này. Gợi ý nằm trong Bộ sưu tập.`:'Bạn đã tìm đủ trang kinh của chặng này.';
 $('bNext').textContent=L.i<STAGES.length-1?'Chặng tiếp theo':'Về lại nguồn';show('result');
 Stat('level_end',{level_name:s.name,success:true,seals:s.rest?0:S.filter(x=>x[2]).length,seconds:Math.round(G.time)});
}
function book(){
 G.mode='menu';
 $('list').innerHTML=STAGES.map((s,i)=>{const o=isOpen(i),q=Save.data.seals[s.id],n=q?q.reduce((a,b)=>a+b,0):0;
  return`<button data-i="${i}" ${o?'':'disabled'}><span class="han">${s.han}</span><b>${s.name}</b><small>${s.ch}${s.rest?(o?'':' · chưa mở'):q?` · ${n}/3 ấn`:o?'':' · chưa mở'}</small><small>${q?(s.vi||s.note):o?'Chưa đi qua chặng này.':'Đi hết chặng trước để mở.'}</small></button>`}).join('');
 $('list').querySelectorAll('button').forEach(b=>b.onclick=()=>{Snd.start();intro(+b.dataset.i)});show('book');
}
function title(){load(0,'title');$('bPlay').textContent=STAGES.every((s,k)=>passed(k))?'Đi lại từ nguồn':passed(0)?'Đi tiếp':'Bắt đầu';show('title')}
function begin(){Snd.start();Stat('level_start',{level_name:G.L.st.name});G.mode='play';input.ptr=null;show(null)}
function pause(){if(G.mode==='play'||G.mode==='sea'||G.mode==='dead'){G.prev=G.mode;G.mode='pause';input.ptr=null;input.keys={};show('pause')}}
function resume(){G.mode=G.prev;input.ptr=null;show(null)}
function sndLabel(){for(const b of['bSnd','bSnd2'])$(b).textContent=Save.data.snd?'Tắt tiếng':'Bật tiếng'}
function toggleSnd(){Save.data.snd=!Save.data.snd;Snd.set(Save.data.snd);store();sndLabel()}
$('bPlay').onclick=()=>{Snd.start();intro(nextStage())};
$('bBook').onclick=$('bBook2').onclick=book;$('bBack').onclick=title;$('bGo').onclick=begin;
$('bNext').onclick=()=>G.L.i<STAGES.length-1?intro(G.L.i+1):title();
$('bAgain').onclick=$('bRe').onclick=()=>{load(G.L.i,'play');begin()};
$('bRes').onclick=resume;$('bQuit').onclick=title;$('bPause').onclick=pause;$('bSnd').onclick=$('bSnd2').onclick=toggleSnd;
const cv=$('cv');
cv.addEventListener('pointerdown',e=>{if(e.button)return;input.ptr=[e.clientX,e.clientY];try{cv.setPointerCapture(e.pointerId)}catch(_){}});
cv.addEventListener('pointermove',e=>{if(input.ptr)input.ptr=[e.clientX,e.clientY]});
for(const n of['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(n,()=>input.ptr=null);
cv.addEventListener('contextmenu',e=>e.preventDefault());
const map={ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d'};
addEventListener('keydown',e=>{if(e.code==='Escape'){G.mode==='pause'?resume():pause();return}if(e.code==='KeyM'&&!e.repeat)toggleSnd();
 if(map[e.code]&&(G.mode==='play'||G.mode==='sea'||G.mode==='dead')){input.keys[map[e.code]]=1;e.preventDefault()}});
addEventListener('keyup',e=>{if(map[e.code])input.keys[map[e.code]]=0});
addEventListener('blur',()=>{input.ptr=null;input.keys={}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();Snd.hush()}else Snd.wake()});

let last=0,acc=0;
function loop(n){
 const dt=Math.min(.05,(n-last)/1000||0);last=n;
 if(!G.manual){acc+=dt;while(acc>=1/60){step(1/60);acc-=1/60}}
 const live=G.mode!=='pause';if(!G.noDraw)Paint.draw(G,live?dt:0);Snd.tick(G.mode==='play',G.d.mud,G.act,Math.abs(G.gust));requestAnimationFrame(loop);
}
Snd.set(Save.data.snd);sndLabel();title();
G.ui={show,title,intro,isOpen,sound(){Snd.set(Save.data.snd);sndLabel()}};
$('rPages').onclick=e=>{const b=e.target.closest('button');if(b)G.read(+b.dataset.c,'result')};
requestAnimationFrame(loop);
})();
