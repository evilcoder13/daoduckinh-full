'use strict';
// Bộ sưu tập 81 chương, trang đọc, xuất và nhập file save.
(()=>{
const $=i=>document.getElementById(i),ui=__game.ui;let filter='all',pending=null,from='coll';
const WHERE={};STAGES.forEach((st,i)=>{const L=makeLevel(i);if(st.main)WHERE[st.main]={st,main:true};L.pages.forEach(p=>WHERE[p.ch]={st,p})});
__game.WHERE=WHERE;
function render(){
 const P=Save.data.pages,n=Object.keys(P).length,av=Object.keys(WHERE).length;
 $('cCount').textContent=n>=81?'Đã đủ 81 chương. Giờ thì quên chúng đi cũng được.':`Đã có ${n} trong 81 chương.`+(av<81?` Hiện tìm được ${av} chương trên sông.`:'');
 document.querySelectorAll('#cFilter button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filter));
 let h='';for(let c=1;c<=81;c++){
  const got=!!P[c],w=WHERE[c];if(filter==='got'&&!got||filter==='miss'&&(got||!w))continue;
  const x=got&&CHAPTERS[c];
  h+=`<button data-c="${c}" class="${got?'got':w?'miss':'later'}" aria-label="Chương ${c}, ${got?(x?x.name:'đã có'):w?'chưa có':'sẽ có ở đợt sau'}"><span>${c}</span><i class="han">${x?x.c:''}</i></button>`}
 $('cGrid').innerHTML=h;$('cEmpty').hidden=!!h;$('cEmpty').textContent=filter==='got'?'Chưa có trang nào. Hãy xuôi dòng và thử buông tay.':'Không còn trang nào chưa có.';
 $('cUndo').hidden=!Save.hasBackup();$('cWarn').hidden=Save.ok;
}
function open(){__game.mode='menu';render();ui.show('coll')}
function read(c,back='coll'){
 from=back;const got=Save.data.pages[c],w=WHERE[c],x=CHAPTERS[c],b=$('pBody');
 $('pTitle').textContent=got&&x?x.name:'Chương '+c;$('pSub').textContent=got&&x?'Đạo Đức Kinh, chương '+c:'';
 const P=(cls,t)=>{const e=document.createElement('p');e.className=cls;e.textContent=t;b.append(e)};b.textContent='';
 if(got&&x){
  const V=x.vi.split('\n'),A=x.hv.split('\n');x.han.split('\n').forEach((l,i)=>{P('han l1',l);P('l2',A[i]);P('l3',V[i])});
  if(w)P('note',w.main?`Trang này có được khi đi hết chặng “${w.st.name}”.`:`${w.p.did} (chặng “${w.st.name}”)`);
 }else if(got)P('l3','Bạn đã có trang này, nhưng bản trò chơi hiện tại chưa có lời kinh của chương.');
 else if(w){P('l3',w.main?'Đi hết chặng này để có trang kinh.':w.p.clue);P('note',`Nơi tìm: chặng “${w.st.name}”`)}
 else P('l3','Chương này sẽ có ở đợt sau.');
 $('pRev').hidden=!(got&&x);$('pGo').hidden=!w||!ui.isOpen(STAGES.indexOf(w.st))||back!=='coll';$('pGo').onclick=()=>ui.intro(STAGES.indexOf(w.st));
 ui.show('read');$('read').scrollTop=0;
}
$('cGrid').onclick=e=>{const b=e.target.closest('button');if(b)read(+b.dataset.c)};
$('cFilter').onclick=e=>{const b=e.target.closest('button');if(b){filter=b.dataset.f;render()}};
$('pBack').onclick=()=>from==='coll'?(render(),ui.show('coll')):ui.show(from);
$('bColl').onclick=$('bColl2').onclick=open;$('cBack').onclick=ui.title;
const say=t=>{$('cMsg').textContent=t};
$('cExp').onclick=()=>{
 const u=URL.createObjectURL(new Blob([Save.text()],{type:'application/json'})),a=document.createElement('a'),d=new Date(),z=n=>String(n).padStart(2,'0');
 a.href=u;a.download=`dong-dao-${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);
 say('Đã xuất file save.')};
$('cImp').onclick=()=>$('cFile').click();
const desc=s=>{const n=Save.count(s);return`${n.pages} trang kinh, ${n.stages} chặng đã qua`};
$('cFile').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 try{if(f.size>200000)throw Error('Tệp quá lớn, không phải file save của Dòng Đạo.');
  pending=Save.parse(await f.text());$('iNew').textContent=desc(pending);$('iNow').textContent=desc(Save.data);ui.show('imp')
 }catch(x){pending=null;say(x.message+' Tiến độ hiện tại không thay đổi.')}};
$('iYes').onclick=()=>{if(!pending)return;Save.replace(pending);pending=null;ui.sound();open();say('Đã nhập file save. Tiến độ trước đó được giữ làm bản dự phòng.')};
$('iNo').onclick=()=>{pending=null;open();say('Đã hủy. Tiến độ không thay đổi.')};
$('cUndo').onclick=()=>{Save.restore();ui.sound();render();say('Đã đổi lại bản dự phòng. Bấm lần nữa để quay về bản vừa rồi.')};
let back='title';const contact=b=>{back=b;__game.mode='menu';ui.show('contact');$('contact').scrollTop=0};
$('bContact').onclick=()=>contact('title');
document.querySelectorAll('[data-contact]').forEach(b=>b.onclick=()=>contact(b.dataset.contact));
$('kBack').onclick=()=>back==='title'?ui.title():ui.show(back);
__game.read=read;
ui.title();
})();
