/* ===== TIẾNG VIỆT: chữ cái, vần, dấu, đọc từ, chính tả, đọc hiểu ===== */
/* từ một tiếng: tiếng | đọc đủ | hình */
const TV1=`bò|con bò|cow
cá|con cá|fish
gà|con gà|chicken
dê|con dê|goat
bé|em bé|baby
hổ|con hổ|tiger
thỏ|con thỏ|rabbit
chó|con chó|dog
mèo|con mèo|cat
vịt|con vịt|duck
lợn|con lợn|pig
ong|con ong|honeybee
chim|con chim|bird
voi|con voi|elephant
khỉ|con khỉ|monkey
gấu|con gấu|bear
rắn|con rắn|snake
ếch|con ếch|frog
ngựa|con ngựa|horse
cua|con cua|crab
rùa|con rùa|turtle
nhện|con nhện|spider
kiến|con kiến|ant
bướm|con bướm|butterfly
sóc|con sóc|chipmunk
nhím|con nhím|hedgehog
hươu|con hươu|deer
cáo|con cáo|fox
dơi|con dơi|bat
cú|con cú|owl
cừu|con cừu|ewe
chuột|con chuột|mouse
vẹt|con vẹt|parrot
rồng|con rồng|dragon
nho|quả nho|grapes
lê|quả lê|pear
dứa|quả dứa|pineapple
dừa|quả dừa|coconut
đào|quả đào|peach
chuối|quả chuối|banana
táo|quả táo|red-apple
xoài|quả xoài|mango
trứng|quả trứng|egg
kẹo|cái kẹo|candy
nấm|cây nấm|mushroom
mũ|cái mũ|womans-hat
ô|cái ô|umbrella-with-rain-drops
váy|cái váy|dress
giày|chiếc giày|running-shoe
tất|chiếc tất|socks
ghế|cái ghế|chair
cửa|cái cửa|door
nhà|ngôi nhà|house
cặp|cái cặp|backpack
sách|quyển sách|blue-book
thước|cái thước|straight-ruler
kéo|cái kéo|scissors
búa|cái búa|hammer
thìa|cái thìa|spoon
bát|cái bát|bowl-with-spoon
dao|con dao|kitchen-knife
nến|cây nến|candle
trống|cái trống|drum
chuông|cái chuông|bell
diều|cái diều|kite
lá|chiếc lá|maple-leaf
hoa|bông hoa|hibiscus
cây|cái cây|deciduous-tree
núi|ngọn núi|snow-capped-mountain
sao|ngôi sao|star
mây|đám mây|cloud
mắt|con mắt|eye
tai|cái tai|ear
mũi|cái mũi|nose
miệng|cái miệng|mouth
răng|cái răng|tooth
chân|cái chân|leg
lưỡi|cái lưỡi|tongue
quà|món quà|wrapped-gift
nhẫn|chiếc nhẫn|ring
xương|khúc xương|bone
thang|cái thang|ladder
xô|cái xô|bucket
gương|cái gương|mirror
giường|cái giường|bed
thuyền|con thuyền|sailboat`.split('\n').map(l=>{const[w,f,i]=l.split('|');return{w,f,i}});
const TV2=`ô tô|automobile
sư tử|lion
cà rốt|carrot
cà chua|tomato
xe đạp|bicycle
máy bay|airplane
tàu hỏa|locomotive
tên lửa|rocket
khủng long|t-rex
bạch tuộc|octopus
cá sấu|crocodile
cá mập|shark
cá voi|whale
cá heo|dolphin
dưa hấu|watermelon
dâu tây|strawberry
khoai tây|potato
bí ngô|jack-o-lantern
đồng hồ|mantelpiece-clock
chìa khóa|key
cửa sổ|window
bút chì|pencil
mặt trời|sun
mặt trăng|crescent-moon
cầu vồng|rainbow
trường học|school
bác sĩ|health-worker
cảnh sát|police-officer
phi công|pilot
nông dân|farmer
điện thoại|mobile-phone
máy tính|laptop
bóng đèn|light-bulb
xe máy|motorcycle
xe tải|delivery-truck
xe buýt|bus
trực thăng|helicopter
bóng bay|balloon
bản đồ|world-map
núi lửa|volcano
hà mã|hippopotamus
gấu trúc|panda
ngựa vằn|zebra
bánh mì|bread
bánh kem|birthday-cake`.split('\n').map(l=>{const[w,i]=l.split('|');return{w,f:w,i}});
/* tách tiếng thành âm đầu, vần, thanh */
const TONES=['','huyền','sắc','hỏi','ngã','nặng'],TMARK=['','\u0300','\u0301','\u0309','\u0303','\u0323'];
const tvTone=(s,t)=>{/* đặt dấu theo kiểu cũ của sách: chó, hoa, thuyền, mũi, giày */if(!t)return s;const V='aăâeêioôơuưy';const c=[...s];let vs=c.map((x,i)=>V.includes(x)?i:-1).filter(i=>i>=0);if(c[0]=='q'&&c[1]=='u')vs=vs.filter(i=>i!=1);if(c[0]=='g'&&c[1]=='i'&&vs.length>1)vs=vs.filter(i=>i!=1);let k=vs.find(i=>'êơ'.includes(c[i])&&!(c[i]=='ơ'&&0))??vs.find(i=>'ăâô'.includes(c[i]));if(c.includes('ư')&&c.includes('ơ'))k=c.indexOf('ơ');if(k==null){const end=vs.at(-1)==c.length-1;k=vs.length==1?vs[0]:end?(vs.length==3?vs[1]:vs.length==2&&/(oa|oe|uy)$/.test(s)?vs[0]:vs[0]):vs.at(-1)}c[k]=(c[k]+TMARK[t]).normalize('NFC');return c.join('')};
const tvSplit=w=>{let t=0;const n=[...w.normalize('NFD')].filter(ch=>{const i=TMARK.indexOf(ch);if(i>0){t=i;return false}return true}).join('').normalize('NFC');const m=/^(ngh|ng|nh|ch|gh|gi(?=[aăâeêoôơuư])|kh|ph|qu|th|tr|[bcdđghklmnprstvx])?(.*)$/.exec(n);return{d:m[1]||'',v:m[2],t,n}};
const ONS={b:'bờ',c:'cờ',d:'dờ',đ:'đờ',g:'gờ',h:'hờ',k:'ca',l:'lờ',m:'mờ',n:'nờ',p:'pờ',q:'quy',r:'rờ',s:'sờ',t:'tờ',v:'vờ',x:'xờ',ch:'chờ',nh:'nhờ',th:'thờ',kh:'khờ',ph:'phờ',gh:'gờ kép',ng:'ngờ',ngh:'ngờ kép',gi:'di',qu:'quờ',tr:'trờ',a:'a',ă:'á',â:'ớ',e:'e',ê:'ê',i:'i',o:'o',ô:'ô',ơ:'ơ',u:'u',ư:'ư',y:'i dài'};
const TVCHU='a ă â b c d đ e ê g h i k l m n o ô ơ p q r s t u ư v x y'.split(' ');
/* hình minh họa cho từng chữ cái: tiếng bắt đầu hoặc có chứa chữ đó */
const CHUPIC={a:'lá',ă:'rắn',â:'nấm',b:'bò',c:'cá',d:'dê',đ:'đào',e:'mèo',ê:'lê',g:'gà',h:'hổ',i:'khỉ',k:'kéo',l:'lá',m:'mèo',n:'nho',o:'bò',ô:'ô',ơ:'dơi',p:'cặp',q:'quà',r:'rùa',s:'sao',t:'tai',u:'cú',ư:'sư tử',v:'voi',x:'xô',y:'cây'};
const tvW=w=>TV1.find(x=>x.w==w)||TV2.find(x=>x.w==w);
const danh=w=>{const z=tvSplit(w),L=[],c=s=>/([ptc]|ch)$/.test(s)?tvTone(s,2):s;if(z.d)L.push(ONS[z.d]);if(z.v)L.push(c(z.v));if(z.d)L.push(c(z.n));if(z.t)L.push(TONES[z.t],w);return L.join(', ')};/* đánh vần: bờ, o, bo, huyền, bò; vần đóng đọc kèm thanh sắc: vờ, ít, vít, nặng, vịt */
const HOMO=['s x','ch tr','d gi r','l n','ng ngh g'].map(s=>s.split(' '));/* các âm dễ lẫn khi nghe, không đặt chung trong câu hỏi âm đầu */
const TV_CT=[['c/k','c k q',[['_éo','k','kéo'],['_á','c','cá'],['_iến','k','kiến'],['_ẹo','k','kẹo'],['_ua','c','cua'],['_ừu','c','cừu'],['_ây','c','cây'],['_ửa','c','cửa']],'k đứng trước i, e, ê. Còn lại viết c.'],
 ['g/gh','g gh',[['_ế','gh','ghế'],['_à','g','gà'],['_ấu','g','gấu'],['_ương','g','gương'],['_i nhớ','gh',''],['_é thăm','gh','']],'gh đứng trước i, e, ê. Còn lại viết g.'],
 ['ng/ngh','ng ngh',[['_ựa','ng','ngựa'],['_ôi nhà','ng','nhà'],['_ỉ hè','ngh',''],['_e nhạc','ngh',''],['_ón tay','ng',''],['con _é','ngh',''],['_ủ ngon','ng','']],'ngh đứng trước i, e, ê. Còn lại viết ng.'],
 ['ch/tr','ch tr',[['_ó','ch','chó'],['_ống','tr','trống'],['_ứng','tr','trứng'],['_uối','ch','chuối'],['_uông','ch','chuông'],['_im','ch','chim'],['mặt _ời','tr','mặt trời'],['_ường học','tr','trường học']],'Đọc to rồi nhớ mặt chữ: tre, trăng, trời viết tr.'],
 ['s/x','s x',[['_ao','s','sao'],['_oài','x','xoài'],['_ách','s','sách'],['_e đạp','x','xe đạp'],['_ương','x','xương'],['_óc','s','sóc'],['cửa _ổ','s','cửa sổ'],['_ô','x','xô']],'Đọc to rồi nhớ mặt chữ: sao, sách, sóc viết s.'],
 ['l/n','l n',[['_á','l','lá'],['_ấm','n','nấm'],['_úi','n','núi'],['_ợn','l','lợn'],['_ến','n','nến'],['_ê','l','lê'],['tên _ửa','l','tên lửa'],['_ưỡi','l','lưỡi']],'Khi đọc l, đầu lưỡi cong lên. Khi đọc n, hơi đi ra mũi.'],
 ['d/gi/r','d gi r',[['_ày','gi','giày'],['_ao','d','dao'],['_ùa','r','rùa'],['_ường','gi','giường'],['_iều','d','diều'],['_ắn','r','rắn'],['_ăng','r','răng'],['_ừa','d','dừa'],['_ê','d','dê']],'Đọc to rồi nhớ mặt chữ của từng từ.']];
/* câu khuyết: câu, đáp án, từ sai */
const TV_CAU=`Con mèo bắt ___.|chuột|mây,ghế
Bé đi học bằng xe ___.|đạp|sách,cây
Con cá bơi dưới ___.|nước|trời,cây
Mặt trời mọc vào buổi ___.|sáng|tối,đêm
Mẹ nấu ___ cho cả nhà.|cơm|mũ,bút
Bé rửa ___ trước khi ăn.|tay|bàn,vở
Con chim có hai cái ___.|cánh|răng,bánh
Bố đọc ___ cho em nghe.|truyện|đá,cá
Trời mưa, em mang theo cái ___.|ô|kéo,thìa
Con ong làm ra ___.|mật|sữa,trứng
Em dùng bút chì để ___.|vẽ|ăn,ngủ
Con gà mái đẻ ___.|trứng|kẹo,sữa
Buổi tối, em đi ___ sớm.|ngủ|chợ,tắm biển
Cô giáo viết chữ lên ___.|bảng|lá,mây
Lan tưới nước cho ___.|cây|bút,đèn
Con voi có cái vòi rất ___.|dài|chua,nhỏ
Mùa đông trời rất ___.|lạnh|nóng,ngọt
Quả chanh có vị ___.|chua|cay,mặn
Bạn Nam đá ___ rất giỏi.|bóng|cơm,vở
Em chào ông bà khi đi học ___.|về|ngủ,chơi
Đèn đỏ thì xe phải ___.|dừng lại|chạy nhanh,bay lên
Trên trời có nhiều ngôi ___ sáng.|sao|nhà,bàn
Bà kể chuyện, cháu ngồi ___.|nghe|bơi,hát
Hai chị em ___ đồ chơi cho gọn.|cất|ném,xé`.split('\n').map(l=>{const[s,a,w]=l.split('|');return{s,a,w:w.split(',')}});
const TV_SX=['Em yêu gia đình em.','Con mèo nằm trên ghế.','Bé Lan có cái mũ đỏ.','Bố em lái xe tải.','Mẹ mua cho em quyển sách.','Đàn cá bơi trong hồ.','Hôm nay trời nắng to.','Chúng em chơi ở sân trường.','Con chó giữ nhà rất giỏi.','Ông trồng cây trong vườn.','Em giúp mẹ quét nhà.','Buổi sáng em tập thể dục.'];
const TV_DOC=[[4,'Nhà bà có con mèo mướp. Mèo rất thích nằm sưởi nắng ở sân. Khi thấy bé về, mèo chạy ra và kêu meo meo.',[['Mèo thích làm gì?',['Nằm sưởi nắng','Tắm mưa','Leo lên mái nhà']],['Khi bé về, mèo làm gì?',['Chạy ra và kêu','Trốn vào bếp','Nằm ngủ tiếp']]]],
[4,'Sáng chủ nhật, Tú và bố rửa xe. Tú xách nước, bố lau xe. Chiếc xe sạch bóng. Bố khen Tú giỏi.',[['Tú và bố làm gì?',['Rửa xe','Sửa xe','Đi chợ']],['Tú làm việc gì?',['Xách nước','Lau xe','Lái xe']]]],
[4.6,'Trời sắp mưa. Đàn kiến nối đuôi nhau tha mồi về tổ. Một chú kiến nhỏ tha miếng bánh to. Các bạn liền chạy tới giúp.',[['Đàn kiến tha mồi về đâu?',['Về tổ','Ra sông','Lên cây']],['Vì sao các bạn chạy tới giúp?',['Vì miếng bánh to quá','Vì chú kiến bị lạc','Vì chú kiến ngủ quên']]]],
[4.6,'Khoa có chiếc ô tô đồ chơi màu xanh. Bạn Hùng sang chơi, Khoa cho bạn mượn xe. Hai bạn chơi rất vui rồi cùng cất đồ gọn gàng.',[['Xe của Khoa màu gì?',['Màu xanh','Màu đỏ','Màu vàng']],['Chơi xong, hai bạn làm gì?',['Cất đồ gọn gàng','Đi ngủ','Bỏ đồ ra sân']]]],
[5.2,'Rùa bò chậm nhưng rất chăm. Ngày nào rùa cũng tập đi thêm một đoạn. Mùa hè năm ấy, rùa đã leo được lên đỉnh đồi để ngắm biển.',[['Vì sao rùa lên được đỉnh đồi?',['Vì ngày nào cũng chăm tập','Vì được thỏ cõng','Vì rùa chạy rất nhanh']],['Rùa lên đỉnh đồi để làm gì?',['Ngắm biển','Tìm thức ăn','Đi ngủ']]]],
[5.2,'Chiều thứ bảy, lớp em trồng hoa ở sân trường. Bạn đào đất, bạn gieo hạt, bạn tưới nước. Cô giáo bảo hai tuần nữa hạt sẽ nảy mầm.',[['Lớp em trồng hoa ở đâu?',['Ở sân trường','Ở công viên','Ở nhà cô giáo']],['Bao lâu nữa hạt nảy mầm?',['Hai tuần','Hai ngày','Hai tháng']]]],
[6,'Ngày xưa, có chú ếch sống dưới đáy giếng. Nhìn lên, ếch chỉ thấy bầu trời bé bằng cái vung nên nghĩ mình to nhất. Một hôm mưa lớn, nước đưa ếch ra ngoài, ếch mới biết trời đất thật rộng.',[['Vì sao ếch nghĩ bầu trời bé?',['Vì ếch ở dưới đáy giếng','Vì trời nhiều mây','Vì ếch bị cận thị']],['Câu chuyện khuyên ta điều gì?',['Nên đi và học để hiểu biết rộng','Nên sống dưới giếng','Không nên ra ngoài khi mưa']]]],
[6,'Đội bóng lớp 2A thua hai bàn trong hiệp một. Các bạn không cãi nhau mà ngồi lại bàn cách chuyền bóng. Hiệp hai, đội ghi liền ba bàn và thắng trận.',[['Hiệp một, đội 2A thế nào?',['Thua hai bàn','Thắng ba bàn','Hòa']],['Nhờ đâu đội thắng trận?',['Nhờ cùng nhau bàn cách chơi','Nhờ đội bạn bỏ về','Nhờ trời mưa']]]]];

const dV=(id,n,lo,hi,g,tip)=>defSkill('v',id,n,lo,hi,g,tip,{});
const bigV=t=>`<span class="tvb">${t}</span>`,tvIc=(x,c='lg')=>ic(x.i,c),near1=(L,x,n,f)=>shuffle(L.filter(y=>y!==x&&(!f||f(y)))).slice(0,n);
const LOOK={a:'ăâo',ă:'aâ',â:'aă',b:'dđh',c:'eo',d:'bđq',đ:'db',e:'cê',ê:'eâ',g:'qy',h:'nkb',i:'lt',k:'hl',l:'ith',m:'nh',n:'mhu',o:'ôơc',ô:'oơ',ơ:'oô',p:'qbg',q:'pgd',r:'nv',s:'xc',t:'il',u:'ưnv',ư:'uơ',v:'yux',x:'vs',y:'vg'};
const tvLen=d=>d<1.5?x=>[...x.w].length<=3&&!/^(ch|tr|ng|nh|th|kh|gi|qu|gh)/.test(x.w):d<2.6?x=>[...x.w].length<=4:()=>true;
dV('v_chu','Nghe, tìm chữ cái',0,2.4,d=>{const c=pick(d<.7?[...'abcdehiomnlt']:TVCHU),w=shuffle([...LOOK[c],...shuffle(TVCHU).slice(0,4)]).filter(x=>x!=c),s=`Đâu là chữ ${ONS[c]}?`,x=tvW(CHUPIC[c]);return{p:s,a:bigV(c),w:[...new Set(w)].slice(0,d<1?2:3).map(bigV),html:1,short:1,say:s,ex:`Chữ <b class="tvb">${c}</b> có trong tiếng <b>${x.w}</b>. ${tvIc(x,'md')}`,key:'vc'+c}},'Mỗi chữ có một âm riêng. Nghe âm rồi nhìn thật kỹ hình của chữ.');
dV('v_hoa','Chữ hoa, chữ thường',.6,2.6,d=>{const c=pick([...'abcdeghiklmnqrtđêơư']),U_=c.toUpperCase(),up=R(2),w=shuffle([...LOOK[c],...shuffle(TVCHU).slice(0,4)]).filter(x=>x!=c).slice(0,3),f=x=>bigV(up?x.toUpperCase():x);return{ask:up?'Chọn chữ hoa đi với chữ này.':'Chọn chữ thường đi với chữ này.',p:bigV(up?c:U_),a:f(c),w:[...new Set(w)].map(f),html:1,short:1,say:up?'Chọn chữ hoa đi với chữ này':'Chọn chữ thường đi với chữ này',ex:`${U_} là chữ hoa của ${c}.`,key:'vh'+c+up}},'Chữ hoa đứng đầu câu và đầu tên riêng.');
dV('v_dau','Âm đầu của từ',.8,3.6,d=>{const L=TV1.filter(tvLen(d)).filter(x=>tvSplit(x.w).d&&!/^(k|gh|ngh|c)$/.test(tvSplit(x.w).d)),x=pick(L),z=tvSplit(x.w).d,B=z.length>1?['ch','nh','th','kh','tr','ng','gi']:[...'bdđghlmnrstvx'],rest=x.w.slice(z.length),w=shuffle(B.filter(y=>y!=z&&!HOMO.some(h=>h.includes(y)&&h.includes(z))&&!TV1.some(q=>q.w==y+rest))).slice(0,d<1.6?2:3);return{ask:'Chọn chữ còn thiếu.',vis:tvIc(x,'xl'),p:bigV(`<u>?</u>${rest}`),a:bigV(z),w:w.map(bigV),html:1,short:1,say:`${cap1(x.f)}.`,ex:`<b>${x.w}</b> bắt đầu bằng <b>${z}</b>.`,key:'vd'+x.w}},'Nói to tên hình, lắng nghe âm vang lên đầu tiên.');
dV('v_tu','Nhìn hình, chọn từ',1,5,d=>{const two=d>3&&R(2),S=two?TV2:TV1.filter(tvLen(d)),x=pick(S),z=two?0:tvSplit(x.w),w=near1(S,x,8).sort((a,b)=>two?0:(tvSplit(b.w).v==z.v)+(tvSplit(b.w).d==z.d)-(tvSplit(a.w).v==z.v)-(tvSplit(a.w).d==z.d)).slice(0,d<1.8?2:3);return{ask:'Chọn từ đúng với hình.',p:tvIc(x,'xl'),a:bigV(x.w),w:w.map(y=>bigV(y.w)),html:1,short:!two,say:`${cap1(x.f)}.`,ex:`Đây là <b>${x.f}</b>.`,key:'vt'+x.w}},'Đọc nhẩm từng chữ rồi mới chọn.');
dV('v_doc','Đọc từ, chọn hình',1.4,5.4,d=>{const S=d>3.2&&R(2)?TV2:TV1.filter(tvLen(d)),x=pick(S),w=near1(S,x,d<2?2:3);return{ask:'Đọc từ rồi chọn hình đúng.',p:bigV(x.f),a:tvIc(x),w:w.map(y=>tvIc(y)),html:1,say:'Đọc từ rồi chọn hình đúng',ex:`<b>${x.f}</b> ${tvIc(x,'md')}`,key:'vo'+x.w}},'Đánh vần từng tiếng, đọc trơn cả từ, rồi tìm hình.');
dV('v_thanh','Dấu thanh',1.5,4.6,d=>{const L=TV1.filter(x=>tvSplit(x.w).t&&!/[ptc]$|ch$/.test(tvSplit(x.w).n)&&[...x.w].length<=5),x=pick(L),z=tvSplit(x.w),w=shuffle([0,1,2,3,4,5].filter(t=>t!=z.t)).map(t=>tvTone(z.n,t)).filter(y=>!TV1.some(q=>q.w==y)).slice(0,d<2.4?2:3);return{ask:'Chọn từ viết đúng dấu.',p:tvIc(x,'xl'),a:bigV(x.w),w:w.map(bigV),html:1,short:1,say:`${cap1(x.f)}.`,ex:`<b>${x.w}</b> có dấu <b>${TONES[z.t]}</b>.`,key:'vs'+x.w}},'Đọc kéo dài tiếng để nghe giọng lên hay xuống: sắc đi lên, huyền đi xuống, nặng rơi mạnh.');
dV('v_van','Chọn vần đúng',2,5.6,d=>{const L=TV1.filter(x=>tvSplit(x.w).d&&tvSplit(x.w).v.length>1),x=pick(L),z=tvSplit(x.w),R_=x.w.slice(z.d.length),A=[...new Set(L.map(y=>tvSplit(y.w).v))].filter(v=>v!=z.v),nr=A.sort((a,b)=>(b[0]==z.v[0])+(b.at(-1)==z.v.at(-1))-(a[0]==z.v[0])-(a.at(-1)==z.v.at(-1))+(Math.random()-.5)*.6),w=nr.filter(v=>!/[ptc]$|ch$/.test(v)||z.t==2||z.t==5).map(v=>tvTone(z.d+v,z.t).slice(z.d.length)).filter(v=>v!=R_&&!TV1.some(q=>q.w==z.d+v)).slice(0,d<3?2:3);return{ask:'Chọn vần còn thiếu.',vis:tvIc(x,'xl'),p:bigV(`${z.d}<u>?</u>`),a:bigV(R_),w:w.map(bigV),html:1,short:1,say:`${cap1(x.f)}.`,ex:`<b>${x.w}</b> có vần <b>${z.v}</b>.`,key:'vv'+x.w}},'Bỏ âm đầu đi, phần còn lại chính là vần.');
dV('v_ct','Chính tả',3,8,d=>{const g=pick(TV_CT),[p,a,im]=pick(g[2]),x=im&&tvW(im);return{ask:'Điền chữ đúng vào chỗ trống.',vis:x?tvIc(x,'xl'):'',p:bigV(p.replace('_','<u>?</u>')),a:bigV(a),w:g[1].split(' ').filter(y=>y!=a).map(bigV),html:1,short:1,say:x?`${cap1(x.f)}.`:'',ex:`Viết là <b>${p.replace('_',a)}</b>. ${g[3]}`,hint:g[3],key:'vq'+p}},'Nhớ luật: k, gh, ngh chỉ đứng trước i, e, ê.');
dV('v_cau','Điền từ vào câu',2.6,7,()=>{const x=pick(TV_CAU);return{ask:'Chọn từ hợp với câu.',p:x.s.replace('___','<u>?</u>'),a:x.a,w:[...x.w],short:1,say:'',ex:x.s.replace('___',`<b>${x.a}</b>`),key:'vk'+x.s}},'Đọc cả câu, thử từng từ vào chỗ trống xem câu nào có nghĩa.');
dV('v_sx','Sắp xếp thành câu',3.4,7.6,()=>{const s=pick(TV_SX),W=s.replace('.','').split(' '),mix=()=>{const l=W.map((w,i)=>i?w:w.toLowerCase()),k=shuffle(l).join(' ');return cap1(k)+'.'},w=new Set();for(let i=0;i<20&&w.size<2;i++){const k=mix();if(k.toLowerCase()!=s.toLowerCase())w.add(k)}return{ask:'Câu nào viết đúng thứ tự?',p:'Đọc từng câu rồi chọn câu có nghĩa.',a:s,w:[...w],row:1,long:1,ex:`Câu đúng: <b>${s}</b>`,key:'vx'+s}},'Câu đúng thường nói: ai, làm gì, ở đâu.');
dV('v_hieu','Đọc hiểu đoạn ngắn',4,9,d=>{const L=TV_DOC.filter(r=>r[0]<=d+.5),r=pick(L.length?L:TV_DOC.slice(0,2)),q=pick(r[2]);return{p:`<div class="passage">${r[1]}</div><b>${q[0]}</b>`,a:q[1][0],w:q[1].slice(1),row:1,long:1,vlong:1,ex:'Đọc lại đoạn văn để tìm câu có ý này.',hint:'Tìm trong đoạn văn câu nói đúng điều được hỏi.',key:'vz'+q[0]+r[0]}},'Đọc câu hỏi trước, rồi đọc đoạn văn để tìm câu trả lời.');
const TV_ST=[.3,.8,2,3.3,4.5,5.5,6.2,7,7.6,8,8.4];
