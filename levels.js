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
{id:'c23',main:23,han:'風',name:'Gió qua rồi',ch:'Chương 23',need:.45,wind:true,
 rule:'Gió giật từng cơn, đẩy bạn dạt sang một bên. Chống lại cơn gió thì nước đục rất nhanh. Cứ để gió đưa, rồi lái khi gió ngớt.',
 verse:'故飄風不終朝，驟雨不終日。',hv:'Cố phiêu phong bất chung triêu, sậu vũ bất chung nhật.',
 vi:'Gió lốc không thổi suốt buổi sáng, mưa rào không đổ suốt ngày.',
 note:'Cơn gió nào ở chặng này cũng chỉ dài chừng ba giây. Lúc đang ở trong gió, ba giây ấy có vẻ dài hơn.',
 pal:{paper:'#e2e4d3',water:'#a9bfae',deep:'#6f8f80',ink:'#2c3a33',far:'#8fa38f'},
 speed:130,w:250,A:90,p:2.6,len:6100,
 build(L){
  L.hint(120,'Gió sắp nổi. Khi gió thổi, đừng chống.');
  L.page(26,'rest',{y0:1010,y1:1900,did:'Gió lay suốt, bạn vẫn yên.',clue:'Quãng sông trống sau bãi cát đầu: gió giật mấy cũng đừng động tay.'});
  L.page(73,'linger',{y0:2930,y1:3275,secs:4.2,did:'Trước cánh cổng, bạn đã không vội dám.',clue:'Trước cổng đỏ đầu tiên, hãy nán lại một lúc lâu rồi hẵng qua.'});
  L.page(24,'mudcap',{y0:4050,y1:4750,max:.3,did:'Bạn đã đi một quãng dài mà không lần nào gắng quá.',clue:'Sau chỗ sen thứ hai, đừng để nước đục quá một phần ba.'});
  L.dew(520,0,3,0,55);L.sand(900,.55,100,50);L.dew(900,-.4,3,0,55);
  L.dew(1350,.75,3,0,60);L.dew(1650,-.75,3,0,60);
  L.sand(2120,-.6,95,55);L.sand(2160,.6,95,55);L.dew(2140,0,3,0,55);
  L.check(2550);
  L.rock(2760,.2,56);L.gate(3300,0,175,.45,.8);L.dew(3380,0,3,0,50);
  L.check(3900);
  L.dew(4120,.5,3,0,60);L.sand(4400,-.1,95,50);L.dew(4600,-.5,3,0,60);
  L.whirl(5000,-.3,115);L.dew(5020,.55,3,0,60);
  L.gate(5480,.3,165);L.dew(5560,.2,3,0,50);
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
{id:'c2',main:2,han:'對',name:'Hai bờ một bóng',ch:'Chương 2',twin:true,
 rule:'Bên kia sông có một giọt nước tối soi ngược mọi bước của bạn. Bạn qua trái thì nó qua phải. Nó nhặt được sương, và nó vấp cát thì bạn cũng mất nước.',
 verse:'故有無相生，難易相成，高下相傾，前後相隨。',hv:'Cố hữu vô tương sinh, nan dị tương thành, cao hạ tương khuynh, tiền hậu tương tùy.',
 vi:'Có và không sinh ra nhau, khó và dễ làm nên nhau, cao và thấp dựa vào nhau, trước và sau theo nhau.',
 note:'Muốn cứu một bên thì phải nhìn cả hai bên. Chưa lúc nào ở chặng này bạn đi một mình.',
 pal:{paper:'#e6e3dc',water:'#b3bac0',deep:'#737d88',ink:'#22262c',far:'#969a9f'},
 speed:125,w:265,A:80,p:1.1,len:6000,
 build(L){
  L.hint(100,'Giọt nước tối kia là bóng của bạn, ngược bờ.');
  L.page(42,'both',{did:'Bạn và bóng cùng nhặt một lúc, và điều thứ ba hiện ra.',clue:'Hai hạt sương ở hai bờ đối nhau: hãy để bạn và bóng nhặt cùng lúc.'});
  L.page(39,'one',{y0:3150,y1:3900,secs:2.4,did:'Bạn và bóng đã nhập làm một.',clue:'Sau chỗ sen đầu tiên, đưa bạn và bóng về chung một chỗ giữa sông.'});
  L.dew(520,.35,3,0,55);L.dew(520,-.35,3,0,55);
  L.sand(950,0,110,55);L.sand(1420,-.72,75,55);L.dew(1420,.15,3,0,50);
  L.hint(1080,'Cát ở một bờ cũng là cát ở cả hai bờ.');
  L.sand(1850,.2,95,50);L.dew(1850,-.75,3,0,50);
  L.whirl(2350,.62,100);L.dew(2330,-.2,3,0,55);
  L.check(2800);
  L.sand(3050,.3,85,50);L.sand(3080,-.35,80,50);L.dew(3420,0,3,0,55);
  L.gate(4020,0,175);
  L.check(4200);
  L.sand(4500,-.1,120,55);L.dew(4500,.75,3,0,50);L.sand(4930,.7,80,60);L.dew(4950,-.3,3,0,50);
  L.sand(5330,-.15,115,50);L.dew(5330,.7,3,0,50);
  L.dew(5640,.4,2,0,50);L.dew(5640,-.4,2,0,50);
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
{id:'c36',main:36,han:'張',name:'Khép và mở',ch:'Chương 36',
 rule:'Những cánh cổng này biết thở: mở ra, khép lại, rồi lại mở. Cổng khép hẹp nhất là lúc sắp mở. Hãy đợi đúng nhịp.',
 verse:'將欲歙之，必固張之。',hv:'Tương dục hấp chi, tất cố trương chi.',vi:'Sắp muốn thu lại, tất phải mở ra đã.',
 note:'Cổng nào cũng tự mở. Người vội chỉ thấy lúc nó khép.',
 pal:{paper:'#eee0d6',water:'#a9c0c4',deep:'#6e8f98',ink:'#2d2a31',far:'#a08f93'},
 speed:125,w:245,A:110,p:1.4,len:6000,need:.5,
 build(L){
  L.hint(100,'Cổng biết thở. Nhìn nhịp của nó.');
  L.page(57,'rest',{y0:3000,y1:3900,did:'Bạn không bày việc, và hai cánh cổng tự mở.',clue:'Sau chỗ sen thứ hai, thử buông tay mà trôi qua cả hai cổng.'});
  L.page(38,'wide',{gates:[3,4],min:.74,did:'Cả hai lần, bạn đều qua ở chỗ rộng nhất.',clue:'Hai cổng cuối: chỉ qua khi cổng mở gần hết cỡ.'});
  L.dew(450,-.2,3,0,55);L.breath(850,-.1,230,1.3);L.dew(930,-.1,3,0,50);L.rock(1250,.35,58);L.dew(1240,-.5,3,0,55);
  L.breath(1650,.3,220,1.5);L.dew(1730,.3,3,0,50);
  L.check(1950);
  L.sand(2150,-.2,115,55);L.dew(2150,.6,3,0,55);L.breath(2560,-.35,215,1.5);L.dew(2640,-.35,2,0,50);
  L.check(2900);
  L.gate(3300,0,190);L.gate(3700,0,190);L.dew(3500,.5,3,0,50);
  L.whirl(4100,.3,115);L.dew(4120,-.6,3,0,55);
  L.check(4400);
  L.breath(4800,.2,210,1.4);L.dew(4880,.2,2,0,50);L.breath(5300,-.25,210,1.4);L.dew(5380,-.25,3,0,50);
 }},
{id:'c60',main:60,han:'鮮',name:'Đàn cá nhỏ',ch:'Chương 60',fish:true,
 rule:'Đàn cá nhỏ bơi theo bạn. Khi nước đục quá nửa, cá hoảng và bỏ đi từng con. Đi ngang cá lạc thì nó nhập đàn. Về đích với ít nhất 5 con.',
 verse:'治大國若烹小鮮。',hv:'Trị đại quốc nhược phanh tiểu tiên.',
 vi:'Trị nước lớn giống như nấu cá nhỏ.',
 note:'Cá nhỏ mà lật qua lật lại thì nát. Bạn dẫn đàn cá được là nhờ những lúc để yên cho chúng.',
 pal:{paper:'#ece5cf',water:'#a5cbc4',deep:'#5f9a94',ink:'#1f3536',far:'#8aa79c'},
 speed:125,w:245,A:125,p:5,len:6100,
 build(L){
  L.hint(100,'Cá theo dòng nước êm. Đừng lái gắt.');
  L.page(61,'stay',{zone:0,secs:2.6,fish:5,did:'Bạn nằm yên ở chỗ trũng cùng cả đàn cá.',clue:'Dẫn từ 5 con cá vào khoảng nước lặng và ở yên đó.'});
  L.page(59,'thrift',{y0:3150,y1:4450,max:1.6,did:'Cả quãng dài, bạn chỉ dùng rất ít sức.',clue:'Từ chỗ sen thứ hai trở đi, qua đá và cát mà chỉ giữ tay thật ít.'});
  L.fish(560,-.3);L.rock(850,.1,60);L.fish(1080,.55);L.sand(1400,-.25,115,55);L.fish(1400,.65);
  L.check(1700);
  L.rock(1950,-.45,52);L.rock(1990,.45,56);L.calm(2400,-.4,95);
  L.whirl(2780,.25,115);L.fish(2790,-.7);
  L.check(3060);
  L.sand(3480,.3,105,55);L.rock(3800,-.2,58);L.fish(4000,.4);L.sand(4200,-.5,90,50);
  L.check(4550);
  L.gate(4900,.3,170);L.sand(5250,.45,100,50);L.fish(5250,-.4);L.rock(5550,0,62);L.fish(5780,.2);
 }},
{id:'c53',main:53,han:'徑',name:'Đường lớn, lối tắt',ch:'Chương 53',need:.5,
 rule:'Cồn đất chia sông làm hai. Một bên là đường lớn, rộng và êm. Một bên là lối tắt, nhiều sương nhưng hẹp, chảy xiết và lắm bẫy.',
 verse:'大道甚夷，而民好徑。',hv:'Đại Đạo thậm di, nhi dân hiếu kính.',
 vi:'Đường lớn rất bằng phẳng, mà người ta lại thích lối tắt.',
 note:'Không ai giấu đường lớn cả. Nó chỉ không lấp lánh bằng lối tắt.',
 pal:{paper:'#efe3c8',water:'#b3c9b0',deep:'#7d9c78',ink:'#2f3320',far:'#a3a57c'},
 speed:130,w:275,A:85,p:3.7,len:6500,
 build(L){
  L.hint(100,'Phía trước có cồn đất. Chọn bên từ sớm.');
  L.page(70,'path',{pts:[[1250,-1,.2],[2800,-.2,1],[4500,-1,.2]],did:'Cả ba lần, bạn đều chọn con đường dễ.',clue:'Ba cồn đất, ba lần chọn. Cứ đi đường lớn.'});
  L.page(27,'notrace',{y1:6110,at:[5330,0],did:'Bạn đã đi qua mà mặt bèo không lay.',clue:'Cuối sông có ba mảng bèo. Đi qua mà đừng chạm vào mảng nào.'});
  L.dew(450,0,3,0,55);
  L.isle(850,1650,.38,46,1);L.dew(1000,.76,5,0,60);L.gate2(1420,.78,72,.5);L.dew(1300,-.3,2,0,60);
  L.check(1850);L.rock(2050,.1,52);
  L.isle(2350,3250,-.38,46,-1);L.dew(2480,-.76,5,0,60);L.sand(2900,-.74,48,55);L.dew(3050,-.78,2,0,60);L.dew(2900,.3,2,0,60);
  L.check(3480);L.sand(3720,-.35,110,55);L.dew(3720,.5,3,0,60);
  L.isle(4000,5000,.36,46,1);L.dew(4130,.74,4,0,60);L.gate2(4450,.76,70,.6);L.dew(4560,.74,3,0,60);L.gate2(4820,.76,70,.6);L.dew(4600,-.35,2,0,60);
  L.check(5130);
  L.weed(5430,-.4,110,46);L.weed(5710,.42,110,46);L.weed(5990,-.38,110,46);L.dew(5700,-.6,3,0,60);
 }},
{id:'b2',han:'童',name:'Bến trẻ thơ',ch:'Bến nghỉ',rest:true,
 rule:'Trời sẩm tối, bên kia có hội đèn. Ghé vào những vùng nước lặng, buông tay, và nghe.',
 note:'Hội tan, đèn tắt dần. Đứa trẻ đã ngủ từ lâu.',
 pal:{paper:'#d9d3dd',water:'#8f9bb5',deep:'#5b678a',ink:'#262a42',far:'#8a88a8'},
 speed:115,w:260,A:110,p:.5,len:2900,
 build(L){
  L.hint(90,'Lại một bến nữa. Cứ thong thả.');
  L.calm(750,.55,95,'kite');L.calm(1550,-.55,95,'mirror');L.calm(2350,.5,95,'feast');
  L.page(55,'stay',{zone:0,secs:4,say:'Đứa bé nắm dây diều rất chặt mà bàn tay vẫn mềm.',did:'Bạn đã ngắm đứa trẻ thả diều.',clue:'Có đứa trẻ thả diều bên bờ phải.'});
  L.page(10,'stay',{zone:1,secs:4,say:'Người phụ nữ rửa gương: “Lau thì sạch. Nhưng hễ khuấy nước lên thì lại chẳng thấy gì.”',did:'Bạn đã lặng yên bên người rửa gương.',clue:'Có người rửa gương bên bờ trái.'});
  L.page(20,'stay',{zone:2,secs:4,say:'Hội đèn đông vui. Riêng một người ngồi quay lưng lại, nhìn ra sông.',did:'Bạn đã ngồi cùng người đứng ngoài cuộc vui.',clue:'Cuối bến có hội đèn. Tìm người ngồi một mình.'});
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
{id:'c48',main:48,han:'損',name:'Mỗi ngày một bớt',ch:'Chương 48',load:5,
 rule:'Bạn mang theo 5 hòn đá. Càng nặng thì càng khó lái và càng mau đục. Buông tay liền một hơi thì rơi bớt một hòn. Vàng trên sông cũng là gánh nặng.',
 verse:'為學日益，為道日損。損之又損，以至於無為。',hv:'Vi học nhật ích, vi Đạo nhật tổn. Tổn chi hựu tổn, dĩ chí ư vô vi.',
 vi:'Theo học thì ngày một thêm, theo Đạo thì ngày một bớt. Bớt rồi lại bớt, cho đến chỗ vô vi.',
 note:'Mọi chặng khác đều hỏi bạn nhặt được gì. Chặng này hỏi bạn đã bỏ lại được gì.',
 pal:{paper:'#eadfd0',water:'#b7bdb2',deep:'#838c82',ink:'#33302b',far:'#a59a8b'},
 speed:130,w:245,A:115,p:.2,len:6100,
 build(L){
  L.hint(100,'Nặng quá. Buông tay một lúc xem sao.');
  L.page(3,'pass',{tag:'vang',at:[1290,-.2],did:'Vàng bày ra trước mắt, bạn để nguyên đó.',clue:'Hàng vàng đầu tiên nằm ngay giữa dòng. Đừng lấy thỏi nào.'});
  L.page(19,'light',{did:'Bạn đã bỏ được hòn đá cuối cùng.',clue:'Trút cho hết sạch, không còn hòn đá nào.'});
  L.page(29,'vessel',{y:4350,s:.35,did:'Bạn thôi đuổi theo, và chiếc đèn tự trôi về.',clue:'Có một chiếc đèn hoa trôi trên sông. Càng đuổi nó càng xa.'});
  L.rock(700,.05,58);L.sand(1000,-.4,100,55);L.gold(1290,-.2,4,0,60,'vang');
  L.rock(1750,.4,56);L.sand(2050,.1,115,55);L.gold(2050,-.7,2,0,60);
  L.check(2350);
  L.whirl(2700,-.2,115);L.gold(2720,.6,3,0,55);L.gate(3150,-.3,165);L.gold(3230,-.3,2,0,50);
  L.sand(3520,-.3,110,55);
  L.check(3850);
  L.rock(4900,-.3,58);L.sand(5080,.45,100,50);L.gold(5100,-.35,3,0,55);
  L.gate(5500,.25,160,.3,.8);L.gold(5620,.1,3,0,55);
 }},
{id:'c45',main:45,han:'寒',name:'Lạnh và nóng',ch:'Chương 45',temp:true,
 rule:'Khúc sông lạnh: buông tay lâu thì đóng băng, phải động mới ấm. Khúc sông nóng: gắng sức thì bỏng, phải tĩnh mới mát.',
 verse:'躁勝寒，靜勝熱。清靜為天下正。',hv:'Táo thắng hàn, tĩnh thắng nhiệt. Thanh tĩnh vi thiên hạ chính.',vi:'Động thì thắng lạnh, tĩnh thì thắng nóng. Trong lặng là chuẩn mực của thiên hạ.',
 note:'Suốt các chặng trước, buông tay gần như luôn đúng. Đến chỗ lạnh thì không. Đạo không phải một mẹo để dùng mãi.',
 pal:{paper:'#eceae6',water:'#b5c6c9',deep:'#7b97a0',ink:'#2a2f38',far:'#9aa5ab'},tree:'bare',
 speed:128,w:245,A:110,p:3.1,len:6000,need:.5,
 build(L){
  L.hint(300,'Phía trước là băng. Đừng buông tay lâu quá.');
  L.page(13,'tempcap',{y0:4050,y1:5150,max:.62,did:'Qua cả nóng lẫn lạnh, bạn vẫn giữ được mức vừa.',clue:'Sau chỗ sen thứ hai, đi hết hai khúc lạnh và nóng mà vòng nhiệt không quá nửa.'});
  L.zone(600,1500,'cold');L.dew(760,.4,3,0,55);L.dew(1050,-.4,3,0,55);L.dew(1320,.3,2,0,55);
  L.dew(1640,0,3,0,50);L.hint(1700,'Hơi nóng bốc lên. Giờ thì phải tĩnh.');
  L.zone(1950,2750,'hot');L.sand(2150,-.05,100,50);L.dew(2350,-.45,3,0,55);L.rock(2600,.1,56);
  L.check(2900);
  L.zone(3050,3750,'cold');L.sand(3250,.35,95,50);L.dew(3250,-.4,3,0,55);L.sand(3560,-.35,95,50);L.dew(3560,.4,3,0,55);
  L.check(3950);
  L.zone(4100,4550,'hot');L.dew(4300,.15,3,0,55);L.zone(4600,5100,'cold');L.dew(4760,-.4,3,0,55);
  L.zone(5280,5800,'hot');L.sand(5480,.2,105,50);L.dew(5480,-.6,3,0,50);
 }},
{id:'c28',main:28,han:'黑',name:'Biết sáng, giữ tối',ch:'Chương 28',need:.55,sun:true,
 rule:'Nắng gắt. Ở ngoài nắng thì nóng dần, vòng cam đầy là bốc hơi mất nước. Nương vào các bóng râm mà đi.',
 verse:'知其白，守其黑，為天下式。',hv:'Tri kỳ bạch, thủ kỳ hắc, vi thiên hạ thức.',
 vi:'Biết cái trắng mà giữ lấy cái đen, làm khuôn mẫu cho thiên hạ.',
 note:'Bạn thấy rõ chỗ sáng, và biết sương nằm ở đó. Bạn chỉ không ở lại đó lâu.',
 pal:{paper:'#fbeed0',water:'#b5d6d3',deep:'#6fa9a8',ink:'#3a2c1c',far:'#cfae7c'},
 speed:130,w:255,A:105,p:4.6,len:6200,
 build(L){
  L.hint(100,'Nắng lên rồi. Tìm bóng râm mà nghỉ.');
  L.page(6,'stay',{zone:0,secs:3,did:'Bạn đã nghỉ trong lòng hang tối.',clue:'Có một vực nước lặng nằm giữa bóng râm lớn nhất.'});
  L.page(52,'take',{tag:'nho',did:'Trong bóng tối, bạn đã thấy hạt sương bé nhất.',clue:'Trong một bóng râm sau chỗ sen thứ hai có hạt sương nhỏ hơn mọi hạt khác.'});
  L.page(58,'recover',{did:'Vừa mất nước xong, bạn đã đi tới được chỗ sen nở.',clue:'Chỉ tìm được khi lỡ mất nước. Đừng nản, từ đó đi tiếp cho lành lặn tới chỗ sen kế.'});
  L.shade(350,0,150,90);L.shade(760,-.55,120,95);L.dew(780,.4,3,0,55);L.shade(1180,.5,125,90);L.sand(1200,-.35,100,50);
  L.shade(1600,-.3,120,85);L.dew(1580,.55,3,0,55);
  L.shade(2000,.4,120,85);L.check(2120);
  L.rock(2320,0,55);L.shade(2720,-.4,175,170);L.calm(2720,-.4,95);L.dew(2700,.55,3,0,60);
  L.sand(3080,-.5,95,50);L.shade(3180,.5,115,85);L.shade(3600,-.45,115,85);L.dew(3560,.35,3,0,60);
  L.check(3820);
  L.shade(4060,.45,120,90);L.tiny(4090,.72,'nho');L.dew(4060,-.5,3,0,55);
  L.gate(4430,.1,170);L.shade(4620,-.3,120,85);L.sand(4900,.35,105,50);L.shade(5040,-.6,105,85);
  L.dew(5200,.3,3,0,55);L.shade(5460,.5,115,85);L.whirl(5720,-.35,110);L.shade(5900,.35,130,90);L.dew(5950,-.4,2,0,50);
 }},
{id:'c69',main:69,han:'客',name:'Lùi một thước',ch:'Chương 69',
 rule:'Thuyền chiến tuần ngang sông, chạm vào là mất nước. Đừng lao tới. Lùi ngược dòng một chút cho thuyền qua, rồi hẵng đi.',
 verse:'不敢進寸，而退尺。',hv:'Bất cảm tiến thốn, nhi thoái xích.',vi:'Chẳng dám tiến một tấc, mà lùi một thước.',
 note:'Thuyền chiến không đuổi theo bạn. Chúng chỉ đi qua đi lại, và cần một ai đó lao vào.',
 pal:{paper:'#e8d9c6',water:'#a8b5a4',deep:'#6f8069',ink:'#2b241f',far:'#a18a72'},
 speed:122,w:260,A:95,p:.9,len:6000,need:.5,
 build(L){
  L.hint(150,'Phía trước có thuyền tuần. Lùi lại cũng là một cách đi.');
  L.page(68,'nohit',{y0:2300,y1:4050,did:'Bạn đi qua ba lớp thuyền mà không đụng ai.',clue:'Giữa hai chỗ sen đầu tiên, qua hết thuyền mà không mất giọt nước nào.'});
  L.page(67,'all',{tag:'bau',did:'Bạn đã giữ đủ ba của báu.',clue:'Có ba viên ngọc xanh, mỗi quãng sông một viên. Tìm đủ cả ba.'});
  L.dew(420,.2,3,0,55);L.boat(900,.8,0);L.dew(1000,-.3,3,0,55);L.gem(1130,.8,'bau');L.boat(1420,.95,2);L.rock(1750,0,56);L.dew(1740,.5,3,0,55);
  L.check(2150);
  L.boat(2600,.9,1);L.dew(2720,0,3,0,50);L.gem(3010,-.8,'bau');L.boat(3150,1,3.4);L.boat(3650,.85,.5);L.dew(3760,.4,3,0,50);
  L.check(4100);
  L.sand(4350,-.3,100,50);L.gem(4400,-.82,'bau');L.dew(4350,.4,3,0,55);L.boat(4750,1,1.5);L.boat(5020,1,4.6);L.dew(5140,0,3,0,50);
  L.gate(5550,.2,170);L.dew(5630,.2,2,0,50);
 }},
{id:'b4',han:'戈',name:'Bến sau trận mạc',ch:'Bến nghỉ',rest:true,
 rule:'Trận đánh đã qua lâu rồi. Ghé vào những vùng nước lặng, buông tay, và nghe.',
 note:'Mùa sau, trên bãi chiến trường cũ, có người gieo hạt.',
 pal:{paper:'#e0d2c4',water:'#a6aaa8',deep:'#72787a',ink:'#2f2a2a',far:'#9b8a80'},tree:'bare',
 speed:115,w:260,A:110,p:4,len:2900,
 build(L){
  L.hint(90,'Chỗ này từng có giặc giã.');
  L.calm(750,-.55,95,'thorns');L.calm(1550,.5,95,'soldier');L.calm(2350,-.5,95,'farmer');
  L.page(30,'stay',{zone:0,secs:4,say:'Doanh trại cũ giờ chỉ còn gai. Gai mọc thì chẳng cần ai trồng.',did:'Bạn đã dừng lại nơi quân từng đóng.',clue:'Bên bờ trái có một doanh trại bỏ hoang.'});
  L.page(31,'stay',{zone:1,secs:4,say:'Người lính già: “Năm ấy chúng tôi thắng. Tôi để tang từ đó đến giờ.”',did:'Bạn đã ngồi bên người lính già.',clue:'Có người lính già ngồi trước thanh gươm, bên bờ phải.'});
  L.page(75,'stay',{zone:2,secs:4,say:'Người nông dân đếm lúa: “Phần quan, phần quân, phần thuế. Còn nắm này là phần nhà tôi.”',did:'Bạn đã nghe người nông dân đếm lúa.',clue:'Cuối bến, có người đếm lúa bên bờ trái.'});
 }},
{id:'c41',main:41,han:'退',name:'Tiến như lùi',ch:'Chương 41',
 rule:'Trong vùng nước tím, mọi thứ đảo ngược: kéo sang trái thì trôi sang phải, đẩy tới thì lùi lại.',
 verse:'明道若昧；進道若退；夷道若纇。',hv:'Minh Đạo nhược muội; tiến Đạo nhược thoái; di Đạo nhược lỗi.',vi:'Đường sáng dường như tối, đường tiến dường như lùi, đường phẳng dường như gồ ghề.',
 note:'Kẻ sĩ bậc thấp nghe Đạo thì cười lớn. Lần đầu lọt vào vùng nước tím, có lẽ bạn cũng đã bực.',
 pal:{paper:'#e6dfe6',water:'#adb9c6',deep:'#74849a',ink:'#2b2838',far:'#978fa8'},
 speed:122,w:255,A:100,p:2.2,len:6000,need:.5,
 build(L){
  L.hint(300,'Nước tím thì mọi thứ đảo ngược.');
  L.page(65,'all',{tag:'nguoc',did:'Đi ngược với mọi thói quen, bạn lại đến đúng chỗ.',clue:'Trong vùng nước tím đầu tiên có ba hạt sương. Nhặt đủ cả ba.'});
  L.page(21,'take',{tag:'mo',did:'Trong chỗ mờ mịt nhất, bạn đã thấy có hình.',clue:'Giữa vùng nước tím lớn nhất, có một hạt sương bé tí thấp thoáng.'});
  L.page(18,'noflip',{y0:4350,y1:5450,did:'Bạn giữ lấy đường lớn, chẳng cần ai chỉ lối.',clue:'Sau chỗ sen thứ hai, đi hết quãng sông mà không lạc vào vùng nước tím nào.'});
  L.dew(420,0,3,0,55);L.flip(900,.3,140);L.dew(840,.45,3,0,55,'nguoc');L.sand(1250,-.1,110,50);L.dew(1250,.65,3,0,50);
  L.flip(1700,-.35,145);L.dew(1660,-.5,3,0,50);L.sand(1960,.35,95,50);
  L.check(2250);
  L.rock(2480,0,56);L.flip(2950,0,190);L.tiny(2980,.33,'mo');L.sand(3130,-.42,85,50);L.dew(2850,-.25,3,0,55);L.dew(3260,.3,3,0,55);
  L.gate(3700,-.2,180);L.dew(3780,-.2,3,0,50);
  L.check(4150);
  L.flip(4600,-.45,120);L.dew(4560,-.6,3,0,50);L.flip(4960,.42,120);L.dew(4930,.6,2,0,50);L.flip(5280,-.45,120);L.sand(5620,.1,105,50);L.dew(5620,.7,3,0,45);
 }},
{id:'c50',main:50,han:'虎',name:'Không chỗ vồ',ch:'Chương 50',hunt:true,
 rule:'Cá dữ rình trong nước. Chúng không nhìn thấy bạn, chỉ nghe tiếng vùng vẫy. Gần chúng thì buông tay, chúng sẽ lướt qua.',
 verse:'兕無所投其角，虎無所措其爪。夫何故？以其無死地。',hv:'Hủy vô sở đầu kỳ giác, hổ vô sở thố kỳ trảo. Phù hà cố? Dĩ kỳ vô tử địa.',vi:'Tê giác không có chỗ húc sừng, hổ không có chỗ vồ móng. Vì sao vậy? Vì người ấy không có chỗ chết.',
 note:'Cá dữ vẫn ở đó suốt chặng. Chúng chỉ tìm được những ai đang sợ.',
 pal:{paper:'#dfe3d6',water:'#8fb0a6',deep:'#4d7a72',ink:'#1d2c2a',far:'#7f9a8b'},
 speed:122,w:255,A:115,p:5.6,len:6000,need:.45,
 build(L){
  L.hint(150,'Có cá dữ. Đừng vùng vẫy ở gần nó.');
  L.page(56,'near',{secs:1.1,did:'Cá dữ lướt sát bên, bạn không để lộ một tiếng động.',clue:'Để cá dữ đi sát bên mình mà vẫn buông tay.'});
  L.page(62,'stay',{zone:0,secs:2.6,did:'Bạn đã nương vào chỗ lặng, và cá dữ bỏ đi.',clue:'Có một khoảng nước lặng ngay giữa vùng cá dữ. Vào đó mà nương.'});
  L.dew(420,-.2,3,0,55);L.pike(950,.1);L.dew(900,.6,3,0,55);L.sand(1250,-.3,100,50);L.dew(1500,-.5,3,0,55);L.pike(1650,-.1);
  L.check(2050);
  L.rock(2250,.3,56);L.pike(2620,.35);L.calm(2750,-.35,95);L.pike(2960,-.2);L.dew(2620,.5,3,0,55);L.sand(3280,.25,105,50);L.dew(3280,-.5,3,0,50);
  L.pike(3700,.1);L.dew(3640,.35,3,0,55);
  L.check(4050);
  L.gate(4400,.1,175);L.pike(4750,-.35);L.pike(4900,.35);L.dew(4800,0,3,0,55);L.sand(5200,-.4,95,50);L.dew(5200,.35,3,0,55);L.pike(5550,0);L.dew(5550,-.45,2,0,55);
 }},
{id:'c32',main:32,han:'露',name:'Sương ngọt',ch:'Chương 32',
 rule:'Sương rơi từ trời. Vòng trắng khép lại ở đâu thì sương rơi ở đó. Vòng đỏ là sét, hãy tránh xa. Không ai chia phần, nhưng đâu cũng có.',
 verse:'天地相合，以降甘露，民莫之令而自均。',hv:'Thiên địa tương hợp, dĩ giáng cam lộ, dân mạc chi lệnh nhi tự quân.',vi:'Trời đất hòa nhau mà sương ngọt rơi, dân không ai sai khiến mà tự đều.',
 note:'Bạn không làm ra hạt sương nào ở chặng này. Bạn chỉ có mặt đúng lúc.',
 pal:{paper:'#dcdde2',water:'#9db1bf',deep:'#627b8d',ink:'#262c37',far:'#8b95a4'},rainy:true,
 speed:122,w:255,A:105,p:1.9,len:6000,need:.45,
 build(L){
  L.hint(120,'Nhìn những chiếc vòng trên mặt nước.');
  L.page(34,'sides',{n:3,did:'Sang trái, sang phải, chỗ nào bạn cũng tới được.',clue:'Nhặt ít nhất ba hạt sát bờ trái và ba hạt sát bờ phải.'});
  L.page(79,'pass',{tag:'khe',at:[2400,0],did:'Phần sương ấy là của bạn, mà bạn không đòi.',clue:'Sau chỗ sen đầu tiên có ba hạt sương nằm sẵn giữa dòng. Thôi, đừng lấy.'});
  L.page(72,'nohit',{y0:4150,y1:5800,did:'Bạn biết sợ sấm sét, và đi qua cơn dông bình yên.',clue:'Sau chỗ sen thứ hai, đi hết cơn dông mà không mất giọt nước nào.'});
  const R=[[420,0],[560,-.6],[700,-.7],[840,-.6],[1050,.55],[1190,.7],[1330,.6],[1560,0],[1700,-.3],[1840,-.6],[2750,.6],[2890,.7],[3050,.3],[3200,-.2],[3350,-.6],[3520,-.3],[3680,.1],[4300,.4],[4470,.1],[4650,-.3],[4830,-.55],[5010,-.2],[5190,.2],[5380,.5],[5560,.1],[5740,-.2]];
  R.forEach(q=>L.rain(q[0],q[1]));
  [[900,.1],[1450,.35],[1650,.45],[2820,-.1],[3120,.65],[3440,.25],[4330,-.35],[4560,.6],[4750,.2],[4930,.35],[5100,-.7],[5280,-.3],[5470,-.35],[5650,.6]].forEach(q=>L.bolt(q[0],q[1]));
  L.check(2100);L.dew(2400,0,3,0,55,'khe');L.rock(2600,-.4,54);
  L.check(3950);
 }},
{id:'b3',han:'匠',name:'Bến làng nghề',ch:'Bến nghỉ',rest:true,
 rule:'Tiếng đục, tiếng cuốc, tiếng sáo. Ghé vào những vùng nước lặng, buông tay, và nghe.',
 note:'Đi một quãng xa, bạn vẫn còn nghe tiếng đục gỗ.',
 pal:{paper:'#f0e3c4',water:'#aebfa6',deep:'#74906e',ink:'#33301f',far:'#a8a27a'},
 speed:115,w:260,A:110,p:3.3,len:2900,
 build(L){
  L.hint(90,'Có làng nghề ven sông.');
  L.calm(750,.5,95,'carpenter');L.calm(1550,-.55,95,'planter');L.calm(2350,.5,95,'inn');
  L.page(74,'stay',{zone:0,secs:4,say:'Cậu học trò băng tay: “Con đẽo thay thầy có một nhát thôi mà.”',did:'Bạn đã ghé xưởng mộc.',clue:'Có xưởng mộc bên bờ phải.'});
  L.page(54,'stay',{zone:1,secs:4,say:'Bà cụ trồng cây cùng đứa cháu: “Rễ này là để cho cháu của cháu.”',did:'Bạn đã xem hai bà cháu trồng cây.',clue:'Có hai bà cháu trồng cây bên bờ trái.'});
  L.page(35,'stay',{zone:2,secs:4,say:'Quán có nhạc, có bánh, khách ghé rất đông. Uống xong chén nước lã, họ mới đi tiếp được.',did:'Bạn đã dừng ở quán ven sông rồi lại đi.',clue:'Cuối bến có quán nhạc bên bờ phải.'});
 }},
{id:'c77',main:77,han:'弓',name:'Bù chỗ thiếu',ch:'Chương 77',give:true,
 rule:'Hoa bên sông đang héo. Lấy nước ở những vũng dư, mỗi lần mang được 3 phần, rồi ghé qua hoa héo mà cho. Tưới được 9 khóm là đủ.',
 verse:'天之道，損有餘而補不足。',hv:'Thiên chi đạo, tổn hữu dư nhi bổ bất túc.',vi:'Đạo của trời bớt chỗ dư mà bù chỗ thiếu.',
 note:'Đi hết chặng, trên người bạn chẳng còn gì. Quay nhìn lại, hai bờ đã nở hoa.',
 pal:{paper:'#efe6d6',water:'#a9cbbf',deep:'#6a9c8e',ink:'#2c332c',far:'#a2a98c'},
 speed:125,w:255,A:110,p:.4,len:6100,
 build(L){
  L.hint(100,'Vũng sáng thì dư nước. Hoa héo thì thiếu.');
  L.page(49,'fed',{tag:'gai',did:'Hoa gai góc, bạn cũng cho nước như mọi hoa khác.',clue:'Có một khóm đầy gai giữa quãng sông đầu. Nó cũng khát.'});
  L.page(51,'pass',{tag:'qua',at:[3560,.42],did:'Bạn nuôi hoa nở, rồi không lấy lại gì.',clue:'Sau chỗ sen đầu tiên, có khóm hoa kết ba hạt sương vàng. Cứ để đó cho hoa.'});
  L.page(81,'empty',{y1:6040,min:8,did:'Bạn đã cho đi hết, tới đích với hai bàn tay không.',clue:'Tưới ít nhất 8 khóm hoa, rồi về đích mà không giữ lại phần nước nào.'});
  L.pool(420,-.2);L.bed(720,.3);L.bed(980,-.5);L.bed(1250,.1,'gai');
  L.pool(1560,.5);L.sand(1800,0,100,50);L.bed(2020,-.45);L.bed(2280,.4);
  L.check(2500);
  L.pool(2720,-.5);L.bed(3000,-.1);L.bed(3200,.55);L.bed(3450,.4);L.dew(3560,.42,3,0,50,'qua');
  L.whirl(3850,-.2,110);L.pool(4100,.45);
  L.check(4350);
  L.bed(4580,-.3);L.bed(4800,.4);L.bed(5050,-.55);L.pool(5300,.1);L.bed(5520,.5);L.bed(5700,-.2);L.bed(5890,.25);
 }},
{id:'c25',main:25,han:'返',name:'Đi xa rồi về',ch:'Chương 25',laps:3,per:2000,
 rule:'Dòng sông này chảy vòng tròn, bạn sẽ đi qua nó ba lần. Từ vòng hai, cái bóng của chính bạn ở vòng trước vẫn trôi ở đó. Đừng va vào nó.',
 verse:'大曰逝，逝曰遠，遠曰反。',hv:'Đại viết thệ, thệ viết viễn, viễn viết phản.',vi:'Lớn thì trôi đi, trôi đi thì xa, xa thì trở lại.',
 note:'Ba vòng sông, cùng những tảng đá ấy. Chướng ngại mới duy nhất là con đường cũ của bạn.',
 pal:{paper:'#e9e4da',water:'#a7bcc6',deep:'#6b8797',ink:'#242c33',far:'#929ea3'},
 speed:128,w:265,A:80,p:0,len:6000,need:.6,
 build(L){
  L.hint(100,'Nhớ lấy khúc sông này. Bạn sẽ còn gặp lại.');
  L.hint(2010,'Lại chỗ cũ. Cái bóng mờ kia là bạn của vòng trước.');L.hint(4010,'Vòng cuối. Giờ có hai cái bóng.');
  L.page(7,'behind',{y1:3985,did:'Bạn để mình của ngày trước đi trước, và không mất gì.',clue:'Ở vòng hai, hãy về tới cuối vòng sau cái bóng của mình.'});
  L.page(33,'noghost',{y1:5980,did:'Cả ba vòng, bạn không hề vấp phải chính mình.',clue:'Đi hết ba vòng mà không chạm cái bóng nào của mình.'});
  L.page(71,'learn',{len:1700,did:'Bạn đã vấp vào chính mình một lần, và không lặp lại nữa.',clue:'Lỡ va vào bóng của mình rồi thì đi tiếp gần trọn một vòng mà không va thêm lần nào.'});
  L.check(2000);L.check(4000);
  for(let k=0;k<3;k++){const o=k*2000;
   L.rock(o+620,0,58);L.lap(o+860,-.6,3,55,'a');L.lap(o+860,.6,3,55,'b');L.sand(o+1120,-.05,85,50);L.lap(o+1340,-.15,3,55,'c');
   L.rock(o+1560,.45,52);L.lap(o+1640,-.65,3,55,'d');L.lap(o+1700,.75,2,55,'e')}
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
 if(st.per){const w=2*Math.PI/st.per;return{c:y=>st.A*Math.sin(y*w+st.p)+st.A*.4*Math.sin(y*w*2),hw:y=>st.w+20*Math.sin(y*w*2+1),X(y,s){return this.c(y)+s*this.hw(y)}}}
 const c=y=>st.A*Math.sin(y/560+st.p)+st.A*.5*Math.sin(y/1190+st.p*2);
 const hw=y=>{let w=st.w+22*Math.sin(y/640+st.p);if(st.sea&&y>st.len-1100){const k=Math.min(1.2,(y-st.len+1100)/1100);w+=k*k*900}return w};
 return{c,hw,X:(y,s)=>c(y)+s*hw(y)};
}
function makeLevel(i){
 const st=STAGES[i],R=river(st);
 const L={st,i,R,len:st.len,rocks:[],dews:[],sands:[],whirls:[],muds:[],gates:[],wheels:[],dams:[],hints:[],checks:[],calms:[],pages:[],tags:{},isles:[],weeds:[],shades:[],zones:[],flips:[],pikes:[],boats:[],pools:[],beds:[],sky:[]};
 const special=(y,s,tag,o)=>{const q=Object.assign({x:R.X(y,s),y},o);L.dews.push(q);if(tag)(L.tags[tag]=L.tags[tag]||[]).push(q)};
 st.build({
  rock:(y,s,r)=>L.rocks.push({x:R.X(y,s),y,r}),
  dew:(y,s,n,ds,dy,tag)=>{for(let k=0;k<n;k++){const yy=y+k*dy,o={x:R.X(yy,s+k*ds),y:yy};L.dews.push(o);if(tag)(L.tags[tag]=L.tags[tag]||[]).push(o)}},
  breath:(y,s,gap,sp)=>L.gates.push({y,s,gap,amp:0,sp:0,br:sp}),
  zone:(y0,y1,k)=>L.zones.push({y0,y1,k}),
  flip:(y,s,r)=>L.flips.push({x:R.X(y,s),y,r}),
  pike:(y,s)=>L.pikes.push({hx:R.X(y,s),hy:y,x:R.X(y,s),y,al:0,a:0}),
  boat:(y,sp,ph)=>L.boats.push({y,sp,ph}),
  gem:(y,s,tag)=>special(y,s,tag,{kind:'gem'}),
  pool:(y,s)=>L.pools.push({x:R.X(y,s),y,r:62}),
  bed:(y,s,tag)=>L.beds.push({x:R.X(y,s),y,tag,wet:0}),
  rain:(y,s)=>L.sky.push({x:R.X(y,s),y,k:0,t:2.6}),
  bolt:(y,s)=>L.sky.push({x:R.X(y,s),y,bad:1,k:0,t:2.6}),
  lap:(y,s,n,dy,id)=>{for(let k=0;k<n;k++){const yy=y+k*dy;L.dews.push({x:R.X(yy,s),y:yy,link:id+k})}},
  fish:(y,s)=>special(y,s,null,{kind:'fish'}),
  gold:(y,s,n,ds,dy,tag)=>{for(let k=0;k<n;k++)special(y+k*dy,s+k*ds,tag,{kind:'gold'})},
  tiny:(y,s,tag)=>special(y,s,tag,{kind:'tiny'}),
  isle:(y0,y1,s,w,fast)=>L.isles.push({y0,y1,s,w,fast}),
  gate2:(y,s,gap,amp)=>{const o=L.isles.find(q=>q.y0<y&&q.y1>y);L.gates.push({y,s,gap:gap,amp:.05,sp:amp*2,from:o})},
  weed:(y,s,rx,ry)=>L.weeds.push({x:R.X(y,s),y,rx,ry}),
  shade:(y,s,rx,ry)=>L.shades.push({x:R.X(y,s),y,rx,ry}),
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
 L.total=st.laps?L.dews.length/st.laps:L.dews.filter(o=>!o.kind).length+L.sky.filter(o=>!o.bad).length;
 return L;
}

// Nửa bề rộng của cồn đất tại y, thon dần ở hai đầu.
function isleW(o,y){if(y<=o.y0||y>=o.y1)return 0;const a=Math.min((y-o.y0)/190,(o.y1-y)/190,1);return o.w*Math.sin(a*Math.PI/2)}
