'use strict';
// Tiến độ: {game, v, pages:{chương:1}, seals:{mãMàn:[0|1,0|1,0|1]}, snd}
const Save=(()=>{
 const KEY='dong-dao-81',BAK=KEY+'-backup',OLD='dong-dao-1',GAME='dong-dao-81',V=1;
 const fresh=()=>({game:GAME,v:V,pages:{},seals:{},snd:true});
 let ok=true;
 const get=k=>{try{return localStorage.getItem(k)}catch(e){ok=false;return null}};
 const put=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){ok=false;return false}};
 // Chỉ nhận đúng những trường đã biết; ném lỗi có lời giải thích nếu tệp không dùng được.
 function parse(text){
  let j;try{j=JSON.parse(text)}catch(e){throw Error('Tệp này không đọc được. Có thể nó bị hỏng hoặc không phải file save.')}
  if(!j||typeof j!=='object'||j.game!==GAME)throw Error('Đây không phải file save của Dòng Đạo.');
  if(!Number.isInteger(j.v)||j.v<1)throw Error('File save thiếu số phiên bản nên không dùng được.');
  if(j.v>V)throw Error('File save này thuộc phiên bản mới hơn. Hãy tải lại trang để cập nhật trò chơi rồi thử lại.');
  const s=fresh();
  for(const k of Object.keys(j.pages||{}))if(/^\d{1,2}$/.test(k)&&+k>=1&&+k<=81&&j.pages[k])s.pages[+k]=1;
  for(const k of Object.keys(j.seals||{}))if(/^[a-z]\d{1,2}$/.test(k)&&Array.isArray(j.seals[k]))s.seals[k]=[0,1,2].map(i=>j.seals[k][i]?1:0);
  s.snd=j.snd!==false;return s;
 }
 function fromOld(){ // chép một lần từ bản gốc, chỉ đọc
  const s=fresh();try{const o=JSON.parse(get(OLD)||'null');if(!o)return s;
   ['c8','c15','c11','c44','c78','c16'].forEach((id,i)=>{const q=o.seals&&o.seals[i];if(Array.isArray(q)){s.seals[id]=[0,1,2].map(k=>q[k]?1:0);s.pages[+id.slice(1)]=1}});
   if(o.snd===false)s.snd=false}catch(e){}return s;
 }
 let data;const raw=get(KEY);
 if(raw){try{data=parse(raw)}catch(e){put(BAK,raw);data=fresh()}}else data=fromOld();
 const count=s=>({pages:Object.keys(s.pages).length,stages:Object.keys(s.seals).length});
 const api={
  get data(){return data},get ok(){return ok},parse,count,
  store(){return put(KEY,JSON.stringify(data))},
  text:()=>JSON.stringify(data,null,1),
  replace(s){put(BAK,JSON.stringify(data));data=s;api.store()},
  hasBackup(){const t=get(BAK);if(!t)return false;try{parse(t);return true}catch(e){return false}},
  restore(){const t=get(BAK);const s=parse(t);api.replace(s)}
 };
 return api;
})();
