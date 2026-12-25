'use strict';
// Kho điều kiện cho trang kinh. Mỗi hàm trả true (đạt), false (hỏng lượt này) hoặc undefined (chưa xong).
// p: tham số khai báo trong levels.js · m: trạng thái chạy, chỉ chứa dữ liệu thuần · G: trò chơi.
const COND={
 rest(p,m,G){const y=G.d.y;if(y<p.y0)return;if(G.act)return false;if(y>=p.y1)return true},
 stay(p,m,G,dt){
  const z=G.L.calms[p.zone],d=G.d,inside=Math.hypot(d.x-z.x,d.y-z.y)<z.r;
  if(inside&&!m.in){m.in=1;if(p.say)G.hint(p.say,6)}
  if(inside&&!G.act&&(!p.clear||d.mud<.12))m.k=(m.k||0)+dt/p.secs;else m.k=Math.max(0,(m.k||0)-dt*.3);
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
 back(p,m,G){if(G.maxY-G.d.y>=p.dist&&G.act&&G.d.inv<=0)return true}
};
const Moments={
 reset(G){G.ms=G.L.pages.map(p=>{const o=G.ms&&G.msL===G.L&&G.ms.find(x=>x.ch===p.ch);return o&&o.done?o:{ch:p.ch}});G.msL=G.L},
 tick(G,dt,onPage){G.L.pages.forEach((p,i)=>{const m=G.ms[i];if(m.done||m.fail)return;
  const r=COND[p.type](p,m,G,dt);if(r===true){m.done=1;onPage(p)}else if(r===false)m.fail=1})}
};
