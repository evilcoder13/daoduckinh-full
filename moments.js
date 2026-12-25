'use strict';
// Kho điều kiện cho trang kinh. Mỗi hàm trả true (đạt), false (hỏng lượt này) hoặc undefined (chưa xong).
// p: tham số khai báo trong levels.js · m: trạng thái chạy, chỉ chứa dữ liệu thuần · G: trò chơi.
const COND={
 rest(p,m,G){const y=G.d.y;if(y<p.y0)return;if(G.act)return false;if(y>=p.y1)return true},
 stay(p,m,G,dt){
  const z=G.L.calms[p.zone],d=G.d,inside=Math.hypot(d.x-z.x,d.y-z.y)<z.r;
  if(inside&&!m.in){m.in=1;if(p.say)G.hint(p.say,6)}
  if(inside&&!G.act&&(!p.clear||d.mud<.12)&&(!p.fish||d.fish>=p.fish))m.k=(m.k||0)+dt/p.secs;else m.k=Math.max(0,(m.k||0)-dt*.3);
  if(m.k>=1)return true;if(d.y>z.y+z.r+260)return false},
 path(p,m,G){const q=p.pts[m.i||0],d=G.d,R=G.L.R;if(d.y<q[0])return;
  const s=(d.x-R.c(d.y))/R.hw(d.y);if(s<q[1]||s>q[2])return false;m.i=(m.i||0)+1;if(m.i>=p.pts.length)return true},
 yield(p,m,G,dt){const d=G.d;
  if(d.y<p.y0)return;if(m.y===undefined)m.y=p.y0+80;
  if(m.y<p.y1+500)m.y+=G.L.st.speed*.7*dt;
  if(d.y>=p.y1)return m.y>=p.y1},
 skip(p,m,G){const a=G.L.tags[p.tag],z=a[a.length-1];if(z.got)return false;
  if(G.d.y>z.y+45)return a.filter(o=>o.got).length>=p.min},
 pass(p,m,G){const a=G.L.tags[p.tag];if(a.some(o=>o.got))return false;if(G.d.y>a[a.length-1].y+45)return true},
 drain(p,m,G){if(G.drained>=p.n)return true},
 center(p,m,G){const o=G.L.gates[p.gates[m.i||0]],d=G.d;if(d.y<o.y){m.h=G.lost;return}
  const q=G.gateGap(o);if(G.lost!==m.h||Math.abs(d.x-(q[0]+q[1])/2)>p.tol)return false;m.i=(m.i||0)+1;if(m.i>=p.gates.length)return true},
 easy(p,m,G){const a=p.dams.map(i=>G.L.dams[i]);if(a.some(o=>o.seg.some(s=>s.max>3&&s.hp<s.max)))return false;
  if(a.some(o=>o.hard))return false;if(G.d.y>a[a.length-1].y+40)return true},
 soft(p,m,G){if(G.softT>=p.secs)return true},
 mudcap(p,m,G){const y=G.d.y;if(y<p.y0)return;if(G.d.mud>p.max)return false;if(y>=p.y1)return true},
 linger(p,m,G,dt){const y=G.d.y;if(y<p.y0){return}if(y>p.y1)return false;if(m.h===undefined)m.h=G.lost;if(G.lost!==m.h)return false;m.k=(m.k||0)+dt/p.secs;if(m.k>=1)return true},
 both(p,m,G){if(G.gotA>0&&G.gotB>0&&Math.abs(G.gotA-G.gotB)<.6)return true},
 one(p,m,G,dt){const d=G.d,y=d.y;if(y<p.y0)return;if(y>p.y1)return false;
  m.k=Math.abs(d.x-G.L.R.c(y))<11?(m.k||0)+dt/p.secs:Math.max(0,(m.k||0)-dt*.4);if(m.k>=1)return true},
 thrift(p,m,G,dt){const y=G.d.y;if(y<p.y0)return;if(G.act)m.u=(m.u||0)+dt;if(m.u>p.max)return false;if(y>=p.y1)return true},
 notrace(p,m,G){if(G.L.weeds.some(o=>o.hit))return false;if(G.d.y>p.y1)return true},
 light(p,m,G){if(G.d.load===0)return true},
 take(p,m,G){const o=G.L.tags[p.tag][0];if(o.got)return true;if(G.d.y>o.y+150)return false},
 // đèn hoa: giữ tay thì nó lảng ra, buông tay thì nó tự trôi lại
 vessel(p,m,G,dt){const d=G.d,R=G.L.R;if(m.y===undefined){m.y=p.y;m.x=R.X(p.y,p.s)}
  const dx=d.x-m.x,dy=d.y-m.y,h=Math.hypot(dx,dy)||1;if(h>300&&d.y<m.y)return;
  if(G.act){m.x-=dx/h*150*dt;m.y+=(G.L.st.speed+60)*dt}else{m.y+=G.L.st.speed*.8*dt+dy/h*30*dt;m.x+=dx/h*Math.min(75,h)*dt}
  const lim=R.hw(m.y)-26,c=R.c(m.y);m.x=Math.max(c-lim,Math.min(c+lim,m.x));
  if(h<d.r+20)return G.act?undefined:true;if(d.y>m.y+260||m.y>p.y+950)return false},
 recover(p,m,G){if(m.n===undefined)m.n=G.lost;if(G.lost>m.n){m.n=G.lost;m.on=1;m.ck=G.ck}if(m.on&&G.ck>m.ck)return true},
 nohit(p,m,G){const y=G.d.y;if(y<p.y0){m.h=G.lost;return}if(m.h===undefined)m.h=G.lost;if(G.lost!==m.h)return false;if(y>=p.y1)return true},
 wide(p,m,G){const o=G.L.gates[p.gates[m.i||0]],d=G.d;if(d.y<o.y){m.h=G.lost;return}
  const q=G.gateGap(o);if(G.lost!==m.h||(q[1]-q[0])/o.gap<p.min)return false;m.i=(m.i||0)+1;if(m.i>=p.gates.length)return true},
 tempcap(p,m,G){const y=G.d.y;if(y<p.y0)return;if(Math.abs(G.d.temp)>p.max)return false;if(y>=p.y1)return true},
 all(p,m,G){const a=G.L.tags[p.tag];if(a.every(o=>o.got))return true;if(a.some(o=>!o.got&&G.d.y>o.y+160))return false},
 noflip(p,m,G){const d=G.d;if(d.y<p.y0)return;if(G.flipAt(d.x,d.y))return false;if(d.y>=p.y1)return true},
 near(p,m,G,dt){const d=G.d,c=!G.act&&G.L.pikes.some(o=>Math.hypot(o.x-d.x,o.y-d.y)<85);m.k=c?(m.k||0)+dt/p.secs:Math.max(0,(m.k||0)-dt*.3);if(m.k>=1)return true},
 sides(p,m,G){if(G.gotL>=p.n&&G.gotR>=p.n)return true},
 fed(p,m,G){if(G.L.beds.some(o=>o.tag===p.tag&&o.wet))return true},
 empty(p,m,G){if(G.d.y>=p.y1)return G.d.carry===0&&G.fed>=p.min},
 noghost(p,m,G){if(G.self>0)return false;if(G.d.y>=p.y1)return true},
 learn(p,m,G){if(G.self!==(m.n||0)){m.n=G.self;m.y=G.d.y}if(m.n&&G.d.y-m.y>=p.len)return true},
 behind(p,m,G){if(G.d.y>=p.y1&&G.d.y<p.y1+60)return G.rec[0].length>0&&G.fr>=G.rec[0].length;if(G.d.y>=p.y1+60)return false},
 back(p,m,G){if(G.maxY-G.d.y>=p.dist&&G.act&&G.d.inv<=0)return true}
};
const Moments={
 // Vào chặng: trạng thái trắng. Hồi sinh: trở lại đúng trạng thái lúc chạm chỗ sen, trang đã đạt thì giữ.
 start(G){G.ms=G.L.pages.map(p=>({ch:p.ch}));this.mark(G)},
 mark(G){G.msCk=JSON.stringify(G.ms)},
 reset(G){const now=G.ms;G.ms=JSON.parse(G.msCk).map((o,i)=>now[i].done?now[i]:o)},
 tick(G,dt,onPage){G.L.pages.forEach((p,i)=>{const m=G.ms[i];if(m.done||m.fail)return;
  const r=COND[p.type](p,m,G,dt);if(r===true){m.done=1;onPage(p)}else if(r===false)m.fail=1})}
};
