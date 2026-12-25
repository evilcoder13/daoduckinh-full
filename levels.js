'use strict';
// Toạ độ: y dọc dòng sông, s ngang sông (-1 bờ trái, 1 bờ phải).
const STAGES=[
{id:'c8',main:8,han:'水',name:'Như nước',ch:'Chương 8',
 rule:'Giữ tay thì lái được, nhưng nước đục dần. Buông tay thì nước trong lại và tự vòng qua đá. Nhặt sương, tránh bãi cát khô.',
 verse:'上善若水。水善利萬物而不爭。',hv:'Thượng thiện nhược thủy. Thủy thiện lợi vạn vật nhi bất tranh.',
 vi:'Bậc thiện cao nhất giống như nước. Nước khéo làm lợi cho muôn vật mà không tranh.',
 note:'Tảng đá nào bạn buông tay cũng đều vòng qua được. Nước không thắng đá, nước chỉ không giành chỗ với đá.',
 pal:{paper:'#efe6d2',water:'#b4cdc9',deep:'#7fa5a4',ink:'#25302f',far:'#8fa09a'},
 speed:135,w:235,A:120,p:0,len:6300,
 build(L){
  L.page(64,'rest',{y0:62,y1:430,did:'Bạn đã để bước đầu tiên tự đến.',clue:'Vừa vào chặng, đừng vội làm gì.'});
  L.page(22,'path',{pts:[[1650,-1,-.62]],at:[1610,-.84],did:'Bạn đã đi lối cong sát bờ, vòng ngoài tảng đá.',clue:'Hai tảng đá, ở giữa là lối thẳng. Còn một lối cong sát bờ trái.'});
  L.page(66,'yield',{y0:2470,y1:2880,s:.25,did:'Bạn đã nhường đàn vịt đi trước.',clue:'Gặp đàn vịt đang bơi, đừng vượt lên trước chúng.'});
  L.hint(120,'Buông tay. Dòng nước tự đưa bạn đi.');
  L.rock(620,0,58);L.dew(900,.1,3,.1,70);
  L.hint(780,'Giữ chuột hoặc chạm vào nơi bạn muốn đến.');
  L.dew(1230,-.55,4,0,60);
  L.rock(1650,-.45,50);L.rock(1700,.5,62);L.dew(1880,.05,3,0,60);
  L.hint(1960,'Bãi cát khô hút mất nước. Dòng chảy không tránh cát hộ bạn.');
  L.sand(2400,-.1,125,60);L.dew(2380,.72,3,0,60);
  L.check(2850);
  L.rock(3050,.1,70);L.sand(3330,.5,95,55);L.dew(3300,-.55,4,.05,60);
  L.hint(3480,'Lái ngược dòng thì nước đục nhanh nhất.');
  L.rock(3800,-.5,60);L.rock(3860,.35,46);L.dew(4020,-.1,3,.2,60);
  L.sand(4330,.15,120,60);L.dew(4330,-.72,3,0,60);
  L.check(4650);
  L.rock(4900,0,48);L.rock(5010,-.6,55);L.rock(5010,.6,55);L.dew(5180,0,4,0,60);
  L.sand(5560,-.5,100,50);L.sand(5700,.55,95,50);L.dew(5630,.02,3,0,70);
 }},
{id:'c15',main:15,han:'濁',name:'Đục và trong',ch:'Chương 15',
 rule:'Nước đục thì không thấy gì: cát, xoáy và sương đều ẩn đi. Muốn thấy đường, hãy buông tay và chờ nước lắng.',
 verse:'孰能濁以靜之徐清？',hv:'Thục năng trọc dĩ tĩnh chi từ thanh?',
 vi:'Ai có thể khiến nước đục, nhờ yên tĩnh, mà dần dần trong lại?',
 note:'Lúc không thấy đường, ta thường vùng vẫy mạnh hơn. Ở chặng này, càng vùng vẫy lại càng mù.',
 pal:{paper:'#e3e1d6',water:'#b7bfb0',deep:'#8a9685',ink:'#333a36',far:'#a0a79d'},
 speed:135,w:235,A:140,p:1.7,len:6600,murk:.85,hidden:true,
 build(L){
  L.calm(4390,-.3,85);
  L.page(14,'rest',{y0:2920,y1:3190,did:'Bạn đã buông tay đi qua chỗ mù mịt nhất.',clue:'Vào giữa mạch bùn đầu tiên, nhìn không thấy gì thì đừng quờ quạng.'});
  L.page(47,'stay',{zone:0,secs:2.2,clear:true,did:'Bạn đã ở yên một chỗ cho đến khi nhìn thấy hết.',clue:'Có một khoảng nước lặng trước chỗ sen thứ hai. Ở yên đó cho đến khi nước trong hẳn.'});
  L.hint(100,'Nước đang đục. Đừng làm gì cả, đợi nước lắng.');
  L.dew(800,-.4,3,0,60);L.sand(1150,.05,120,60);L.dew(1150,.7,3,0,60);
  L.hint(1330,'Xoáy nước cuốn vào tâm. Lách ra từ sớm.');
  L.whirl(1800,.15,125);L.dew(1800,-.75,3,0,60);
  L.rock(2200,-.3,58);L.sand(2420,.45,100,55);L.dew(2450,-.35,3,0,60);
  L.check(2700);
  L.hint(2720,'Mạch bùn làm đục nước. Đi vòng, hoặc buông tay mà trôi qua.');
  L.mud(3050,-.1,150);L.sand(3420,-.35,125,55);L.dew(3420,.55,4,0,60);
  L.whirl(3900,-.35,120);L.dew(3930,.6,3,0,60);
  L.rock(4260,.25,60);
  L.check(4500);
  L.mud(4780,.3,140);L.whirl(5120,.35,120);L.dew(5140,-.6,3,0,60);
  L.sand(5520,-.45,120,55);L.dew(5500,.4,3,0,60);
  L.mud(5800,-.2,130);L.sand(6120,.15,110,50);L.dew(6120,-.7,3,0,50);
 }},
{id:'c11',main:11,han:'無',name:'Chỗ trống',ch:'Chương 11',
 rule:'Cổng và bánh xe sơn đỏ thì cứng, chạm vào là mất nước. Chỉ chỗ trống mới đi qua được. Sương nằm trong lòng bánh xe.',
 verse:'有之以為利，無之以為用。',hv:'Hữu chi dĩ vi lợi, vô chi dĩ vi dụng.',
 vi:'Cái có đem lại tiện lợi, cái không mới làm nên công dụng.',
 note:'Chương 11 kể về bầu xe, chén đất và gian phòng: thứ ta thật sự dùng là khoảng trống bên trong chúng.',
 pal:{paper:'#f1e4c6',water:'#a9c8bc',deep:'#739e92',ink:'#372f25',far:'#aa9f84'},
 speed:130,w:245,A:100,p:3,len:6700,
 build(L){
  L.calm(3750,.3,100);
  L.page(5,'center',{gates:[0,1],tol:32,did:'Bạn đã qua hai cổng ở đúng khoảng giữa.',clue:'Hai cổng đầu tiên: đừng lệch bên nào.'});
  L.page(4,'stay',{zone:0,secs:2.2,did:'Bạn đã nghỉ trong lòng rỗng của bánh xe.',clue:'Lòng bánh xe thứ hai rất lặng. Vào rồi thì đừng vội ra.'});
  L.hint(100,'Nhìn vào chỗ trống, đừng nhìn vào cổng.');
  L.gate(750,-.3,170);L.dew(700,-.3,3,0,50);
  L.gate(1300,.4,165);L.dew(1240,.4,3,0,60);
  L.hint(1420,'Cổng này trôi qua lại. Đợi, rồi buông.');
  L.gate(1950,0,165,.45,.9);L.rock(2250,0,46);
  L.check(2500);
  L.hint(2520,'Khe hở xoay quanh bánh xe. Vào lấy sương, hoặc đi vòng.');
  L.wheel(3000,0,125,.5);L.dew(2960,0,3,0,40);
  L.sand(3400,-.55,90,50);
  L.wheel(3750,.3,125,-.6);L.dew(3710,.3,3,0,40);
  L.gate(4200,-.4,160);L.dew(4260,-.4,2,0,50);
  L.check(4450);
  L.gate(4800,.35,155,.35,1);L.gate(5150,-.35,155,.35,1);L.dew(4970,0,2,0,40);
  L.wheel(5650,0,130,.7);L.dew(5590,0,4,0,38);
  L.gate(6250,0,150,.5,1.1);L.dew(6330,0,2,0,50);
 }},
{id:'b1',han:'渡',name:'Bến đò',ch:'Bến nghỉ',rest:true,
 rule:'Không có gì để tránh, cũng không có gì để nhặt. Ghé vào những vùng nước lặng, buông tay, và nghe.',
 note:'Khách sang sông rồi đi, con đò lại nằm yên ở bến.',
 pal:{paper:'#f0d9c0',water:'#b9b8bd',deep:'#8b8596',ink:'#3a2b35',far:'#b88d86'},
 speed:115,w:260,A:110,p:2.3,len:2900,
 build(L){
  L.hint(90,'Chỗ nước lặng thì buông tay mà nghỉ.');
  L.calm(750,-.6,95,'sign');L.calm(1550,.35,95,'boat');L.calm(2350,-.55,95,'village');
  L.page(1,'stay',{zone:0,secs:4,say:'Tấm biển ở bến để trống. Người ta bảo: khắc tên vào thì thành bến khác mất.',did:'Bạn đã dừng lại bên tấm biển không tên.',clue:'Có một tấm biển trống bên bờ trái.'});
  L.page(17,'stay',{zone:1,secs:4,say:'Người lái đò: “Qua sông rồi, khách bảo tự họ sang được. Thế là tôi chèo khéo.”',did:'Bạn đã ngồi nghe người lái đò.',clue:'Người lái đò đang đợi giữa sông.'});
  L.page(80,'stay',{zone:2,secs:4,say:'Làng nhỏ có thuyền mà thuyền nằm yên. Bên kia sông nghe được tiếng gà.',did:'Bạn đã nghỉ lại bên làng nhỏ.',clue:'Cuối bến có một làng nhỏ bên bờ trái.'});
 }},
{id:'c44',main:44,han:'足',name:'Biết đủ',ch:'Chương 44',
 rule:'Mỗi hạt sương làm bạn lớn thêm một phần. Đến phần thứ mười thì vỡ tràn. Hãy về cuối chặng với 5 đến 7 phần. Ở đây, cát chỉ hút bớt phần dư.',
 verse:'知足不辱，知止不殆，可以長久。',hv:'Tri túc bất nhục, tri chỉ bất đãi, khả dĩ trường cửu.',
 vi:'Biết đủ thì không nhục, biết dừng thì không nguy, nhờ vậy có thể lâu dài.',
 note:'Ba chặng trước, sương càng nhiều càng tốt. Cùng một việc, đến lúc đã đủ, lại thành cái hại.',
 pal:{paper:'#f2dfc2',water:'#b4c6b6',deep:'#829d8c',ink:'#40291d',far:'#c08a5c'},tree:'leaf',
 speed:140,w:235,A:130,p:4.2,len:6600,fill:true,
 build(L){
  L.dew(860,0,5,0,45,'mau');L.colors('mau');
  L.page(12,'pass',{tag:'mau',at:[860,0],did:'Bạn đã đi qua năm màu mà không lấy hạt nào.',clue:'Năm hạt sương năm màu rất đẹp. Cứ để chúng ở đó.'});
  L.page(9,'skip',{tag:'chum',min:2,did:'Bạn đã bỏ lại hạt sương cuối cùng.',clue:'Sau chỗ sen thứ hai có một chùm sương thẳng hàng. Nhặt vài hạt, rồi dừng trước hạt cuối.'});
  L.page(46,'drain',{n:2,did:'Đang đầy, bạn đã chịu để vơi bớt.',clue:'Khi đã có từ 6 phần, ghé bãi cát cho vơi đi 2 phần.'});
  L.hint(100,'Sương ở khắp nơi. Bạn cần bao nhiêu?');
  L.dew(600,-.3,3,0,60);L.dew(700,.5,3,0,60);
  L.rock(1150,.1,56);
  L.row(1500,-.8,.3,6);L.gate(1950,.3,155);
  L.hint(1600,'Càng đầy thì càng khó lọt khe hẹp.');
  L.row(2350,-.2,.85,6);L.sand(2700,-.5,105,60);
  L.hint(2430,'Dư rồi thì ghé bãi cát. Vơi bớt cũng là một cách đi.');
  L.check(3000);
  L.row(3300,-.85,.85,9,.35);L.rock(3650,-.4,55);L.gate(4000,-.2,148);
  L.row(4300,-.85,.85,9,-.4);L.sand(4650,.5,100,60);
  L.check(4900);
  L.dew(5150,0,5,0,55,'chum');L.rock(5550,.35,60);
  L.gate(5850,.1,142);
  L.row(6060,-.85,.85,7,.5);L.sand(6330,-.5,90,45);
  L.hint(5900,'Về đích với 5 đến 7 phần.');
 }},
{id:'c78',main:78,han:'柔',name:'Mềm thắng cứng',ch:'Chương 78',
 rule:'Đập đá chắn ngang sông. Tựa vào mà đẩy thì đá trơ trơ. Tựa vào rồi buông tay thì đá mòn. Tìm chỗ đá đã nứt, vì đứng lâu nước cũng cạn.',
 verse:'天下莫柔弱於水，而攻堅強者莫之能勝。',hv:'Thiên hạ mạc nhu nhược ư thủy, nhi công kiên cường giả mạc chi năng thắng.',
 vi:'Dưới trời không gì mềm yếu hơn nước, mà để công phá vật cứng thì không gì hơn được nước.',
 note:'Bạn không hề đập vỡ con đập nào. Bạn chỉ chọn đúng chỗ, rồi thôi gắng sức.',
 pal:{paper:'#e9edee',water:'#a3bccb',deep:'#6d8fa6',ink:'#1f2b38',far:'#93a5b3'},tree:'bare',
 speed:140,w:230,A:110,p:5.4,len:6500,
 build(L){
  L.page(76,'soft',{secs:.5,at:[1500,.4],did:'Bạn đã áp vào đá mà không gồng.',clue:'Lướt sát một tảng đá trong lúc buông tay.'});
  L.page(63,'easy',{dams:[2,3],did:'Bạn đã phá hai đập từ đúng chỗ dễ, không đụng khối cứng.',clue:'Hai con đập liền nhau: chỉ tựa vào khối đã nứt, đừng chạm khối cứng nào.'});
  L.page(43,'rest',{y0:4722,y1:5010,did:'Bạn đã buông tay mà xuyên qua con đập.',clue:'Con đập sau chỗ sen thứ hai: từ lúc đá vỡ cho đến khi đã qua hẳn, đừng giữ tay.'});
  L.dew(450,.3,3,0,60);
  L.hint(520,'Tựa vào chỗ đá nứt, rồi buông tay.');
  L.dam(1000,[4,4,1.2,4,4]);L.dew(1100,0,3,0,60);
  L.rock(1500,.4,60);L.sand(1700,-.35,110,55);
  L.dam(2150,[1.2,5,5,5,5]);L.dew(2250,-.7,3,0,60);
  L.check(2450);
  L.whirl(2850,.2,125);L.dew(2850,-.7,3,0,60);
  L.dam(3300,[5,5,5,1.6,5]);L.dam(3560,[5,1.4,5,5,5]);L.dew(3430,0,3,0,30);
  L.sand(3950,.2,115,55);L.rock(4150,-.5,56);
  L.check(4350);
  L.dam(4750,[5,5,5,5,1.4]);L.sand(4980,.55,85,45);L.dew(5000,-.3,3,0,60);
  L.gate(5400,-.3,150,.3,.9);
  L.dam(5800,[4,4,1.4,4,4]);L.dew(5900,0,3,0,60);
 }},
{id:'c16',main:16,han:'歸',name:'Về cội',ch:'Chương 16',
 rule:'Chặng cuối gom lại mọi điều đã qua: đá, cát, xoáy, cổng và đập. Rồi sông mở ra biển.',
 verse:'夫物芸芸，各復歸其根。歸根曰靜。',hv:'Phù vật vân vân, các phục quy kỳ căn. Quy căn viết tĩnh.',
 vi:'Muôn vật sinh sôi rậm rạp, rồi vật nào cũng trở về gốc của mình. Trở về gốc gọi là tĩnh.',
 note:'Giọt nước không đến biển để thành người thắng cuộc. Nó đến để thôi làm một giọt nước.',
 pal:{paper:'#1b2740',water:'#31506f',deep:'#1d3550',ink:'#0b1424',far:'#3b4f70',dark:true},
 speed:148,w:240,A:140,p:.8,len:7600,sea:true,
 build(L){
  L.page(40,'back',{dist:70,did:'Giữa đường ra biển, bạn đã quay ngược dòng.',clue:'Chảy xuôi mãi, có lúc nào bạn thử lội ngược lên một quãng chưa? Sát bờ nước chảy nhẹ hơn.'});
  L.page(37,'rest',{y0:6150,y1:7350,did:'Bạn đã không làm gì suốt quãng sông cuối.',clue:'Khi không còn gì chắn nữa, cũng không cần làm gì nữa, kể cả nhặt sương.'});
  L.dew(500,-.3,3,0,60);L.rock(850,.2,62);L.sand(1150,-.35,115,55);L.dew(1130,.6,3,0,60);
  L.whirl(1600,.2,125);L.dew(1620,-.7,3,0,60);
  L.gate(2100,.2,155,.4,1);
  L.check(2350);
  L.mud(2650,0,150);L.wheel(3100,-.1,125,.6);L.dew(3050,-.1,3,0,40);
  L.dam(3700,[5,1.4,5,5,5]);L.sand(3950,-.5,95,50);L.dew(3950,.4,3,0,60);
  L.rock(4300,.4,60);L.rock(4330,-.4,56);
  L.check(4550);
  L.whirl(4950,-.3,120);L.gate(5350,.4,150);L.dew(5280,.4,3,0,50);
  L.dam(5800,[5,5,5,1.4,5]);L.dew(5950,.3,3,0,60);
  L.hint(6300,'Không còn gì chắn nữa.');
  L.dew(6500,-.2,4,.1,60);
 }}];

function river(st){
 const c=y=>st.A*Math.sin(y/560+st.p)+st.A*.5*Math.sin(y/1190+st.p*2);
 const hw=y=>{let w=st.w+22*Math.sin(y/640+st.p);if(st.sea&&y>st.len-1100){const k=Math.min(1.2,(y-st.len+1100)/1100);w+=k*k*900}return w};
 return{c,hw,X:(y,s)=>c(y)+s*hw(y)};
}
function makeLevel(i){
 const st=STAGES[i],R=river(st);
 const L={st,i,R,len:st.len,rocks:[],dews:[],sands:[],whirls:[],muds:[],gates:[],wheels:[],dams:[],hints:[],checks:[],calms:[],pages:[],tags:{}};
 st.build({
  rock:(y,s,r)=>L.rocks.push({x:R.X(y,s),y,r}),
  dew:(y,s,n,ds,dy,tag)=>{for(let k=0;k<n;k++){const yy=y+k*dy,o={x:R.X(yy,s+k*ds),y:yy};L.dews.push(o);if(tag)(L.tags[tag]=L.tags[tag]||[]).push(o)}},
  colors:tag=>L.tags[tag].forEach((o,k)=>o.col=['#2f8f86','#c8402c','#e0a92e','#ffffff','#2b2b33'][k%5]),
  calm:(y,s,r,kind)=>L.calms.push({x:R.X(y,s),y,r,kind,s}),
  page:(ch,type,o)=>L.pages.push({ch,type,...o}),
  row:(y,a,b,n,sl=0)=>{for(let k=0;k<n;k++){const yy=y+k*40*sl;L.dews.push({x:R.X(yy,a+(b-a)*k/(n-1)),y:yy})}},
  sand:(y,s,rx,ry)=>L.sands.push({x:R.X(y,s),y,rx,ry}),
  whirl:(y,s,r)=>L.whirls.push({x:R.X(y,s),y,r}),
  mud:(y,s,r)=>L.muds.push({x:R.X(y,s),y,r}),
  gate:(y,s,gap,amp=0,sp=0)=>L.gates.push({y,s,gap,amp,sp}),
  wheel:(y,s,r,sp)=>L.wheels.push({x:R.X(y,s),y,r,sp,gap:.56}),
  dam:(y,a)=>L.dams.push({y,seg:a.map(h=>({hp:h,max:h}))}),
  hint:(y,t)=>L.hints.push({y,t}),check:y=>L.checks.push(y)});
 return L;
}
