'use strict';
// Kinh văn: chữ Hán theo bản Vương Bật, âm Hán Việt và bản dịch nghĩa soạn riêng cho trò chơi này.
// name: tên gọi ngắn · q: câu hiện trên sông · han/hv/vi: toàn chương, mỗi dòng ứng với nhau.
const CHAPTERS={
1:{name:'Không gọi được tên',c:'道',q:'Đạo nói ra được thì không còn là Đạo thường hằng.',
han:`道可道，非常道。名可名，非常名。
無名天地之始；有名萬物之母。
故常無欲，以觀其妙；常有欲，以觀其徼。
此兩者，同出而異名，同謂之玄。玄之又玄，衆妙之門。`,
hv:`Đạo khả đạo, phi thường Đạo. Danh khả danh, phi thường danh.
Vô danh thiên địa chi thủy; hữu danh vạn vật chi mẫu.
Cố thường vô dục, dĩ quan kỳ diệu; thường hữu dục, dĩ quan kỳ kiếu.
Thử lưỡng giả, đồng xuất nhi dị danh, đồng vị chi huyền. Huyền chi hựu huyền, chúng diệu chi môn.`,
vi:`Đạo nói ra được thì không còn là Đạo thường hằng. Tên gọi ra được thì không còn là tên thường hằng.
Không tên là khởi đầu của trời đất; có tên là mẹ của muôn vật.
Cho nên thường không ham muốn thì thấy được chỗ nhiệm mầu; thường có ham muốn thì chỉ thấy được chỗ giới hạn.
Hai điều ấy cùng một gốc mà khác tên, đều gọi là huyền. Huyền rồi lại huyền, đó là cửa của mọi điều nhiệm mầu.`},
4:{name:'Rỗng mà không cạn',c:'沖',q:'Đạo rỗng không, mà dùng hoài chẳng đầy.',
han:`道沖而用之或不盈。淵兮似萬物之宗。
挫其銳，解其紛，和其光，同其塵。
湛兮似或存。吾不知誰之子，象帝之先。`,
hv:`Đạo xung nhi dụng chi hoặc bất doanh. Uyên hề tự vạn vật chi tông.
Tỏa kỳ nhuệ, giải kỳ phân, hòa kỳ quang, đồng kỳ trần.
Trạm hề tự hoặc tồn. Ngô bất tri thùy chi tử, tượng đế chi tiên.`,
vi:`Đạo rỗng không, mà dùng hoài chẳng đầy. Sâu thẳm thay, dường như là tổ của muôn vật.
Nó mài nhụt chỗ sắc, gỡ chỗ rối, dịu bớt ánh sáng, hòa cùng bụi bặm.
Trong lặng thay, dường như có đó. Ta không biết nó là con ai, hình như có trước cả thượng đế.`},
5:{name:'Giữ lấy khoảng giữa',c:'中',q:'Nói nhiều thì chóng cùng, chẳng bằng giữ lấy khoảng giữa.',
han:`天地不仁，以萬物為芻狗；聖人不仁，以百姓為芻狗。
天地之間，其猶橐籥乎？虛而不屈，動而愈出。
多言數窮，不如守中。`,
hv:`Thiên địa bất nhân, dĩ vạn vật vi sô cẩu; thánh nhân bất nhân, dĩ bách tính vi sô cẩu.
Thiên địa chi gian, kỳ do thác thược hồ? Hư nhi bất khuất, động nhi dũ xuất.
Đa ngôn sác cùng, bất như thủ trung.`,
vi:`Trời đất không thiên vị, coi muôn vật như chó rơm; thánh nhân không thiên vị, coi trăm họ như chó rơm.
Khoảng giữa trời đất há chẳng giống cái ống bễ sao? Rỗng mà không kiệt, càng động hơi càng ra.
Nói nhiều thì chóng cùng, chẳng bằng giữ lấy khoảng giữa.`},
8:{name:'Như nước',c:'水',q:'Bậc thiện cao nhất giống như nước.',
han:`上善若水。水善利萬物而不爭，處衆人之所惡，故幾於道。
居善地，心善淵，與善仁，言善信，正善治，事善能，動善時。
夫唯不爭，故無尤。`,
hv:`Thượng thiện nhược thủy. Thủy thiện lợi vạn vật nhi bất tranh, xử chúng nhân chi sở ố, cố cơ ư Đạo.
Cư thiện địa, tâm thiện uyên, dữ thiện nhân, ngôn thiện tín, chính thiện trị, sự thiện năng, động thiện thời.
Phù duy bất tranh, cố vô vưu.`,
vi:`Bậc thiện cao nhất giống như nước. Nước khéo làm lợi cho muôn vật mà không tranh, ở chỗ mọi người đều ghét, nên gần với Đạo.
Ở thì khéo chọn chỗ, lòng thì khéo giữ sâu lặng, cư xử thì khéo giữ lòng nhân, nói thì khéo giữ lời, cầm quyền thì khéo trị, làm việc thì khéo dùng sức, hành động thì khéo hợp thời.
Chính vì không tranh nên không mang lỗi.`},
9:{name:'Dừng khi còn vơi',c:'盈',q:'Giữ chậu cho đầy mãi, chẳng bằng thôi đi.',
han:`持而盈之，不如其已；揣而銳之，不可長保。
金玉滿堂，莫之能守；富貴而驕，自遺其咎。
功遂身退，天之道。`,
hv:`Trì nhi doanh chi, bất như kỳ dĩ; sủy nhi nhuệ chi, bất khả trường bảo.
Kim ngọc mãn đường, mạc chi năng thủ; phú quý nhi kiêu, tự di kỳ cữu.
Công toại thân thoái, thiên chi đạo.`,
vi:`Giữ chậu cho đầy mãi, chẳng bằng thôi đi; mài lưỡi cho sắc mãi, chẳng thể giữ lâu.
Vàng ngọc đầy nhà, không ai giữ nổi; giàu sang mà kiêu, tự rước lấy họa.
Việc xong thì lui về, đó là đạo của trời.`},
11:{name:'Chỗ trống',c:'無',q:'Cái không mới làm nên công dụng.',
han:`三十輻，共一轂，當其無，有車之用。
埏埴以為器，當其無，有器之用。
鑿戶牖以為室，當其無，有室之用。
故有之以為利，無之以為用。`,
hv:`Tam thập phúc, cộng nhất cốc, đương kỳ vô, hữu xa chi dụng.
Duyên thực dĩ vi khí, đương kỳ vô, hữu khí chi dụng.
Tạc hộ dũ dĩ vi thất, đương kỳ vô, hữu thất chi dụng.
Cố hữu chi dĩ vi lợi, vô chi dĩ vi dụng.`,
vi:`Ba mươi nan hoa chung một bầu, nhờ chỗ trống ở giữa mà có cái dùng của xe.
Nhào đất làm chén bát, nhờ chỗ trống bên trong mà có cái dùng của chén bát.
Đục cửa làm nhà, nhờ chỗ trống bên trong mà có cái dùng của nhà.
Cho nên cái có đem lại tiện lợi, cái không mới làm nên công dụng.`},
12:{name:'Năm màu làm mờ mắt',c:'色',q:'Năm màu khiến mắt người ta mù.',
han:`五色令人目盲；五音令人耳聾；五味令人口爽；
馳騁畋獵，令人心發狂；難得之貨，令人行妨。
是以聖人為腹不為目，故去彼取此。`,
hv:`Ngũ sắc linh nhân mục manh; ngũ âm linh nhân nhĩ lung; ngũ vị linh nhân khẩu sảng;
Trì sính điền liệp, linh nhân tâm phát cuồng; nan đắc chi hóa, linh nhân hành phương.
Thị dĩ thánh nhân vị phúc bất vị mục, cố khứ bỉ thủ thử.`,
vi:`Năm màu khiến mắt người ta mù; năm âm khiến tai người ta điếc; năm vị khiến miệng người ta tê;
Rong ruổi săn bắn khiến lòng người ta hóa cuồng; của cải khó kiếm khiến người ta làm điều sai quấy.
Vì thế thánh nhân lo cho cái bụng mà không chạy theo con mắt, bỏ cái kia mà lấy cái này.`},
14:{name:'Nhìn mà không thấy',c:'夷',q:'Nhìn mà không thấy, gọi là Di.',
han:`視之不見，名曰夷；聽之不聞，名曰希；搏之不得，名曰微。
此三者不可致詰，故混而為一。
其上不皦，其下不昧。繩繩不可名，復歸於無物。
是謂無狀之狀，無物之象，是謂惚恍。
迎之不見其首，隨之不見其後。
執古之道，以御今之有。能知古始，是謂道紀。`,
hv:`Thị chi bất kiến, danh viết Di; thính chi bất văn, danh viết Hi; bác chi bất đắc, danh viết Vi.
Thử tam giả bất khả trí cật, cố hỗn nhi vi nhất.
Kỳ thượng bất kiểu, kỳ hạ bất muội. Thằng thằng bất khả danh, phục quy ư vô vật.
Thị vị vô trạng chi trạng, vô vật chi tượng, thị vị hốt hoảng.
Nghênh chi bất kiến kỳ thủ, tùy chi bất kiến kỳ hậu.
Chấp cổ chi Đạo, dĩ ngự kim chi hữu. Năng tri cổ thủy, thị vị Đạo kỷ.`,
vi:`Nhìn mà không thấy, gọi là Di; lắng mà không nghe, gọi là Hi; nắm mà không được, gọi là Vi.
Ba điều ấy không thể gạn hỏi đến cùng, nên hòa lẫn làm một.
Trên nó không sáng, dưới nó không tối. Miên man không gọi được tên, rồi lại trở về chỗ không vật.
Đó là trạng thái không có trạng thái, hình tượng không có vật, gọi là thấp thoáng.
Đón nó thì không thấy đầu, theo nó thì không thấy đuôi.
Nắm lấy Đạo xưa để điều khiển cái có ngày nay. Biết được khởi đầu xa xưa, gọi là nắm được giềng mối của Đạo.`},
15:{name:'Đục và trong',c:'濁',q:'Ai có thể khiến nước đục, nhờ yên tĩnh, mà dần dần trong lại?',
han:`古之善為士者，微妙玄通，深不可識。夫唯不可識，故強為之容。
豫焉若冬涉川；猶兮若畏四鄰；儼兮其若容；渙兮若冰之將釋；
敦兮其若樸；曠兮其若谷；混兮其若濁。
孰能濁以靜之徐清？孰能安以久動之徐生？
保此道者，不欲盈。夫唯不盈，故能蔽不新成。`,
hv:`Cổ chi thiện vi sĩ giả, vi diệu huyền thông, thâm bất khả thức. Phù duy bất khả thức, cố cưỡng vi chi dung.
Dự yên nhược đông thiệp xuyên; do hề nhược úy tứ lân; nghiễm hề kỳ nhược dung; hoán hề nhược băng chi tương thích;
Đôn hề kỳ nhược phác; khoáng hề kỳ nhược cốc; hỗn hề kỳ nhược trọc.
Thục năng trọc dĩ tĩnh chi từ thanh? Thục năng an dĩ cửu động chi từ sinh?
Bảo thử Đạo giả, bất dục doanh. Phù duy bất doanh, cố năng tế bất tân thành.`,
vi:`Bậc khéo hành Đạo thời xưa tinh tế, nhiệm mầu, thông suốt, sâu đến mức không thể biết. Vì không thể biết, nên đành gượng tả dáng vẻ:
Dè dặt như qua sông mùa đông; ngập ngừng như sợ láng giềng bốn phía; trang nghiêm như làm khách; buông ra như băng sắp tan;
Mộc mạc như gỗ chưa đẽo; trống trải như hang núi; hỗn độn như nước đục.
Ai có thể khiến nước đục, nhờ yên tĩnh, mà dần dần trong lại? Ai có thể khiến cái yên lặng, nhờ động lâu, mà dần dần sống dậy?
Người giữ Đạo ấy không muốn đầy. Chính vì không đầy, nên có thể cũ đi mà không cần làm mới.`},
16:{name:'Về cội',c:'歸',q:'Trở về gốc gọi là tĩnh.',
han:`致虛極，守靜篤。萬物並作，吾以觀復。
夫物芸芸，各復歸其根。歸根曰靜，是謂復命。
復命曰常，知常曰明。不知常，妄作凶。
知常容，容乃公，公乃王，王乃天，天乃道，道乃久，沒身不殆。`,
hv:`Trí hư cực, thủ tĩnh đốc. Vạn vật tịnh tác, ngô dĩ quan phục.
Phù vật vân vân, các phục quy kỳ căn. Quy căn viết tĩnh, thị vị phục mệnh.
Phục mệnh viết thường, tri thường viết minh. Bất tri thường, vọng tác hung.
Tri thường dung, dung nãi công, công nãi vương, vương nãi thiên, thiên nãi Đạo, Đạo nãi cửu, một thân bất đãi.`,
vi:`Đạt đến chỗ cùng cực của hư không, giữ vững sự yên tĩnh. Muôn vật cùng sinh sôi, ta nhờ đó mà xem chúng trở về.
Muôn vật sinh sôi rậm rạp, rồi vật nào cũng trở về gốc của mình. Trở về gốc gọi là tĩnh, tĩnh gọi là trở lại với mệnh.
Trở lại với mệnh gọi là thường, biết lẽ thường gọi là sáng. Không biết lẽ thường mà làm càn thì gặp dữ.
Biết lẽ thường thì bao dung, bao dung thì công bằng, công bằng thì làm vua được, làm vua thì hợp trời, hợp trời thì hợp Đạo, hợp Đạo thì lâu dài, suốt đời không nguy.`},
17:{name:'Người chèo không ai nhớ',c:'信',q:'Bậc cao nhất, kẻ dưới chỉ biết là có đó.',
han:`太上，下知有之；其次，親而譽之；其次，畏之；其次，侮之。
信不足焉，有不信焉。
悠兮其貴言。功成事遂，百姓皆謂我自然。`,
hv:`Thái thượng, hạ tri hữu chi; kỳ thứ, thân nhi dự chi; kỳ thứ, úy chi; kỳ thứ, vũ chi.
Tín bất túc yên, hữu bất tín yên.
Du hề kỳ quý ngôn. Công thành sự toại, bách tính giai vị ngã tự nhiên.`,
vi:`Bậc cao nhất, kẻ dưới chỉ biết là có đó; bậc kế thì dân gần gũi và khen ngợi; bậc kế nữa thì dân sợ; bậc kế nữa thì dân khinh.
Lòng tin không đủ, thì có người không tin.
Ung dung thay, họ quý lời nói. Công thành việc xong, trăm họ đều bảo: tự nhiên chúng tôi được thế.`},
22:{name:'Cong thì được vẹn',c:'曲',q:'Cong thì được vẹn, khuất thì được ngay.',
han:`曲則全，枉則直，窪則盈，弊則新，少則得，多則惑。
是以聖人抱一為天下式。
不自見，故明；不自是，故彰；不自伐，故有功；不自矜，故長。
夫唯不爭，故天下莫能與之爭。
古之所謂曲則全者，豈虛言哉！誠全而歸之。`,
hv:`Khúc tắc toàn, uổng tắc trực, oa tắc doanh, tệ tắc tân, thiểu tắc đắc, đa tắc hoặc.
Thị dĩ thánh nhân bão nhất vi thiên hạ thức.
Bất tự hiện, cố minh; bất tự thị, cố chương; bất tự phạt, cố hữu công; bất tự căng, cố trưởng.
Phù duy bất tranh, cố thiên hạ mạc năng dữ chi tranh.
Cổ chi sở vị khúc tắc toàn giả, khởi hư ngôn tai! Thành toàn nhi quy chi.`,
vi:`Cong thì được vẹn, khuất thì được ngay, trũng thì được đầy, cũ thì được mới, ít thì được thêm, nhiều thì hóa mê.
Vì thế thánh nhân ôm lấy cái Một làm mẫu cho thiên hạ.
Không tự phô mình nên sáng; không tự cho là phải nên rạng; không tự khoe nên có công; không tự kiêu nên bền lâu.
Chính vì không tranh, nên thiên hạ không ai tranh nổi với mình.
Người xưa nói cong thì được vẹn, há phải lời suông! Thật được vẹn thì mọi sự đều về với mình.`},
37:{name:'Không làm mà không gì không làm',c:'靜',q:'Đạo thường không làm, mà không gì không được làm.',
han:`道常無為而無不為。侯王若能守之，萬物將自化。
化而欲作，吾將鎮之以無名之樸。
無名之樸，夫亦將無欲。
不欲以靜，天下將自定。`,
hv:`Đạo thường vô vi nhi vô bất vi. Hầu vương nhược năng thủ chi, vạn vật tương tự hóa.
Hóa nhi dục tác, ngô tương trấn chi dĩ vô danh chi phác.
Vô danh chi phác, phù diệc tương vô dục.
Bất dục dĩ tĩnh, thiên hạ tương tự định.`,
vi:`Đạo thường không làm, mà không gì không được làm. Bậc vua chúa nếu giữ được Đạo, muôn vật sẽ tự chuyển hóa.
Chuyển hóa rồi mà ham muốn lại nổi lên, ta sẽ lấy cái mộc mạc không tên mà trấn lại.
Cái mộc mạc không tên ấy rồi cũng sẽ khiến lòng không còn ham muốn.
Không ham muốn mà yên tĩnh, thiên hạ sẽ tự ổn định.`},
40:{name:'Ngược dòng',c:'反',q:'Quay trở lại là cách vận động của Đạo.',
han:`反者道之動；弱者道之用。
天下萬物生於有，有生於無。`,
hv:`Phản giả Đạo chi động; nhược giả Đạo chi dụng.
Thiên hạ vạn vật sinh ư hữu, hữu sinh ư vô.`,
vi:`Quay trở lại là cách vận động của Đạo; mềm yếu là cách dùng của Đạo.
Muôn vật dưới trời sinh từ cái có, cái có sinh từ cái không.`},
43:{name:'Vào chỗ không kẽ hở',c:'柔',q:'Cái mềm nhất dưới trời rong ruổi trong cái cứng nhất.',
han:`天下之至柔，馳騁天下之至堅。
無有入無間，吾是以知無為之有益。
不言之教，無為之益，天下希及之。`,
hv:`Thiên hạ chi chí nhu, trì sính thiên hạ chi chí kiên.
Vô hữu nhập vô gián, ngô thị dĩ tri vô vi chi hữu ích.
Bất ngôn chi giáo, vô vi chi ích, thiên hạ hi cập chi.`,
vi:`Cái mềm nhất dưới trời rong ruổi trong cái cứng nhất dưới trời.
Cái không hình vào được chỗ không kẽ hở, nhờ đó ta biết cái lợi của vô vi.
Dạy mà không dùng lời, cái lợi của vô vi, dưới trời ít ai theo kịp.`},
44:{name:'Biết đủ',c:'足',q:'Biết đủ thì không nhục, biết dừng thì không nguy.',
han:`名與身孰親？身與貨孰多？得與亡孰病？
是故甚愛必大費，多藏必厚亡。
知足不辱，知止不殆，可以長久。`,
hv:`Danh dữ thân thục thân? Thân dữ hóa thục đa? Đắc dữ vong thục bệnh?
Thị cố thậm ái tất đại phí, đa tàng tất hậu vong.
Tri túc bất nhục, tri chỉ bất đãi, khả dĩ trường cửu.`,
vi:`Danh tiếng với thân mình, cái nào thân hơn? Thân mình với của cải, cái nào quý hơn? Được với mất, cái nào hại hơn?
Cho nên yêu quá thì tất hao tổn lớn, cất giữ nhiều thì tất mất mát nhiều.
Biết đủ thì không nhục, biết dừng thì không nguy, nhờ vậy có thể lâu dài.`},
46:{name:'Vơi bớt',c:'止',q:'Không họa nào lớn bằng không biết đủ.',
han:`天下有道，卻走馬以糞；天下無道，戎馬生於郊。
禍莫大於不知足；咎莫大於欲得。
故知足之足，常足矣。`,
hv:`Thiên hạ hữu Đạo, khước tẩu mã dĩ phẩn; thiên hạ vô Đạo, nhung mã sinh ư giao.
Họa mạc đại ư bất tri túc; cữu mạc đại ư dục đắc.
Cố tri túc chi túc, thường túc hĩ.`,
vi:`Thiên hạ có Đạo thì ngựa chạy được đưa về bón ruộng; thiên hạ không có Đạo thì ngựa trận đẻ ngay ngoài thành.
Không họa nào lớn bằng không biết đủ; không lỗi nào lớn bằng ham được thêm.
Cho nên cái đủ của người biết đủ là cái đủ mãi mãi.`},
47:{name:'Không ra khỏi cửa',c:'明',q:'Không ra khỏi cửa mà biết thiên hạ.',
han:`不出戶知天下；不闚牖見天道。
其出彌遠，其知彌少。
是以聖人不行而知，不見而名，不為而成。`,
hv:`Bất xuất hộ tri thiên hạ; bất khuy dũ kiến thiên đạo.
Kỳ xuất di viễn, kỳ tri di thiểu.
Thị dĩ thánh nhân bất hành nhi tri, bất kiến nhi danh, bất vi nhi thành.`,
vi:`Không ra khỏi cửa mà biết thiên hạ; không nhìn qua cửa sổ mà thấy đạo trời.
Đi càng xa, biết càng ít.
Vì thế thánh nhân không đi mà biết, không nhìn mà gọi được tên, không làm mà nên việc.`},
63:{name:'Việc khó từ chỗ dễ',c:'易',q:'Lo việc khó từ lúc còn dễ, làm việc lớn từ chỗ còn nhỏ.',
han:`為無為，事無事，味無味。大小多少，報怨以德。
圖難於其易，為大於其細；
天下難事，必作於易，天下大事，必作於細。
是以聖人終不為大，故能成其大。
夫輕諾必寡信，多易必多難。是以聖人猶難之，故終無難矣。`,
hv:`Vi vô vi, sự vô sự, vị vô vị. Đại tiểu đa thiểu, báo oán dĩ đức.
Đồ nan ư kỳ dị, vi đại ư kỳ tế;
Thiên hạ nan sự, tất tác ư dị, thiên hạ đại sự, tất tác ư tế.
Thị dĩ thánh nhân chung bất vi đại, cố năng thành kỳ đại.
Phù khinh nặc tất quả tín, đa dị tất đa nan. Thị dĩ thánh nhân do nan chi, cố chung vô nan hĩ.`,
vi:`Làm mà như không làm, lo việc mà như không việc, nếm cái không vị. Dù lớn dù nhỏ, dù nhiều dù ít, lấy đức đáp lại oán.
Lo việc khó từ lúc còn dễ, làm việc lớn từ chỗ còn nhỏ;
Việc khó dưới trời tất khởi từ chỗ dễ, việc lớn dưới trời tất khởi từ chỗ nhỏ.
Vì thế thánh nhân trọn đời không làm việc lớn, nên mới thành được việc lớn.
Hứa dễ thì tất ít giữ lời, coi mọi việc là dễ thì tất gặp nhiều cái khó. Vì thế thánh nhân còn coi là khó, nên rốt cuộc không gặp gì khó.`},
64:{name:'Bước đầu tiên',c:'始',q:'Đường đi nghìn dặm bắt đầu từ dưới chân.',
han:`其安易持，其未兆易謀。其脆易泮，其微易散。
為之於未有，治之於未亂。
合抱之木，生於毫末；九層之臺，起於累土；千里之行，始於足下。
為者敗之，執者失之。是以聖人無為故無敗；無執故無失。
民之從事，常於幾成而敗之。慎終如始，則無敗事。
是以聖人欲不欲，不貴難得之貨；學不學，復衆人之所過，
以輔萬物之自然，而不敢為。`,
hv:`Kỳ an dị trì, kỳ vị triệu dị mưu. Kỳ thúy dị phán, kỳ vi dị tán.
Vi chi ư vị hữu, trị chi ư vị loạn.
Hợp bão chi mộc, sinh ư hào mạt; cửu tằng chi đài, khởi ư lũy thổ; thiên lý chi hành, thủy ư túc hạ.
Vi giả bại chi, chấp giả thất chi. Thị dĩ thánh nhân vô vi cố vô bại; vô chấp cố vô thất.
Dân chi tòng sự, thường ư cơ thành nhi bại chi. Thận chung như thủy, tắc vô bại sự.
Thị dĩ thánh nhân dục bất dục, bất quý nan đắc chi hóa; học bất học, phục chúng nhân chi sở quá,
Dĩ phụ vạn vật chi tự nhiên, nhi bất cảm vi.`,
vi:`Lúc còn yên thì dễ giữ, lúc chưa hiện điềm thì dễ tính. Lúc còn giòn thì dễ vỡ, lúc còn nhỏ thì dễ tan.
Làm từ khi việc chưa có, trị từ khi chưa loạn.
Cây to một ôm sinh từ cái mầm bé tí; đài cao chín tầng dựng từ sọt đất; đường đi nghìn dặm bắt đầu từ dưới chân.
Cố làm thì hỏng, cố nắm thì mất. Vì thế thánh nhân không cố làm nên không hỏng, không cố nắm nên không mất.
Người ta làm việc thường hỏng khi gần xong. Cẩn thận lúc cuối như lúc đầu thì không hỏng việc.
Vì thế thánh nhân ham cái không ham, không quý của khó kiếm; học cái không học, đưa mọi người trở lại từ chỗ họ đã đi quá,
Để giúp muôn vật được tự nhiên, mà không dám can thiệp.`},
66:{name:'Đi sau',c:'下',q:'Muốn đi trước dân, tất phải đặt mình ra sau.',
han:`江海所以能為百谷王者，以其善下之，故能為百谷王。
是以聖人欲上民，必以言下之；欲先民，必以身後之。
是以聖人處上而民不重，處前而民不害。
是以天下樂推而不厭。以其不爭，故天下莫能與之爭。`,
hv:`Giang hải sở dĩ năng vi bách cốc vương giả, dĩ kỳ thiện há chi, cố năng vi bách cốc vương.
Thị dĩ thánh nhân dục thượng dân, tất dĩ ngôn há chi; dục tiên dân, tất dĩ thân hậu chi.
Thị dĩ thánh nhân xử thượng nhi dân bất trọng, xử tiền nhi dân bất hại.
Thị dĩ thiên hạ lạc thôi nhi bất yếm. Dĩ kỳ bất tranh, cố thiên hạ mạc năng dữ chi tranh.`,
vi:`Sông biển làm vua được trăm khe suối, vì khéo ở chỗ thấp, nên làm vua được trăm khe suối.
Vì thế thánh nhân muốn ở trên dân, tất phải nói lời khiêm hạ; muốn đi trước dân, tất phải đặt mình ra sau.
Vì thế thánh nhân ở trên mà dân không thấy nặng, ở trước mà dân không thấy hại.
Vì thế thiên hạ vui lòng đẩy lên mà không chán. Vì không tranh, nên thiên hạ không ai tranh nổi với mình.`},
76:{name:'Mềm là sống',c:'生',q:'Cứng mạnh là bạn của cái chết, mềm yếu là bạn của sự sống.',
han:`人之生也柔弱，其死也堅強。
萬物草木之生也柔脆，其死也枯槁。
故堅強者死之徒，柔弱者生之徒。
是以兵強則不勝，木強則兵。
強大處下，柔弱處上。`,
hv:`Nhân chi sinh dã nhu nhược, kỳ tử dã kiên cường.
Vạn vật thảo mộc chi sinh dã nhu thúy, kỳ tử dã khô cảo.
Cố kiên cường giả tử chi đồ, nhu nhược giả sinh chi đồ.
Thị dĩ binh cường tắc bất thắng, mộc cường tắc binh.
Cường đại xử hạ, nhu nhược xử thượng.`,
vi:`Người ta khi sống thì mềm yếu, khi chết thì cứng đờ.
Muôn vật cỏ cây khi sống thì mềm dịu, khi chết thì khô héo.
Cho nên cứng mạnh là bạn của cái chết, mềm yếu là bạn của sự sống.
Vì thế binh mạnh thì không thắng, cây cứng thì bị đốn.
Cứng mạnh ở dưới, mềm yếu ở trên.`},
78:{name:'Mềm thắng cứng',c:'弱',q:'Dưới trời không gì mềm yếu hơn nước.',
han:`天下莫柔弱於水，而攻堅強者莫之能勝，以其無以易之。
弱之勝強，柔之勝剛，天下莫不知，莫能行。
是以聖人云：受國之垢，是謂社稷主；受國不祥，是為天下王。
正言若反。`,
hv:`Thiên hạ mạc nhu nhược ư thủy, nhi công kiên cường giả mạc chi năng thắng, dĩ kỳ vô dĩ dịch chi.
Nhược chi thắng cường, nhu chi thắng cương, thiên hạ mạc bất tri, mạc năng hành.
Thị dĩ thánh nhân vân: Thụ quốc chi cấu, thị vị xã tắc chủ; thụ quốc bất tường, thị vi thiên hạ vương.
Chính ngôn nhược phản.`,
vi:`Dưới trời không gì mềm yếu hơn nước, mà để công phá vật cứng thì không gì hơn được nước, vì không gì thay được nó.
Yếu thắng mạnh, mềm thắng cứng, thiên hạ không ai không biết, mà không ai làm được.
Vì thế thánh nhân nói: Nhận lấy nhơ nhuốc của nước, mới gọi là chủ xã tắc; nhận lấy điều chẳng lành của nước, mới là vua thiên hạ.
Lời đúng nghe như trái ngược.`},
80:{name:'Làng nhỏ bên sông',c:'鄰',q:'Có thuyền có xe mà không ai cần ngồi.',
han:`小國寡民。使有什伯之器而不用；使民重死而不遠徙。
雖有舟輿，無所乘之，雖有甲兵，無所陳之。
使民復結繩而用之。
甘其食，美其服，安其居，樂其俗。
鄰國相望，雞犬之聲相聞，民至老死，不相往來。`,
hv:`Tiểu quốc quả dân. Sử hữu thập bách chi khí nhi bất dụng; sử dân trọng tử nhi bất viễn tỉ.
Tuy hữu chu dư, vô sở thừa chi, tuy hữu giáp binh, vô sở trần chi.
Sử dân phục kết thằng nhi dụng chi.
Cam kỳ thực, mỹ kỳ phục, an kỳ cư, lạc kỳ tục.
Lân quốc tương vọng, kê khuyển chi thanh tương văn, dân chí lão tử, bất tương vãng lai.`,
vi:`Nước nhỏ, dân ít. Có khí cụ gấp chục gấp trăm mà không dùng; khiến dân coi trọng cái chết mà không dời đi xa.
Tuy có thuyền có xe mà không ai cần ngồi; tuy có giáp có binh mà không có chỗ bày ra.
Khiến dân trở lại thắt nút dây mà dùng.
Thấy món ăn mình ngon, áo mặc mình đẹp, chỗ ở mình yên, phong tục mình vui.
Nước láng giềng trông thấy nhau, nghe được tiếng gà tiếng chó của nhau, mà dân đến già đến chết không qua lại với nhau.`}
};
