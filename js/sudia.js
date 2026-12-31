/* ===== SỬ ĐỊA: học theo bài, dòng thời gian, bản đồ, ôn tổng hợp ===== */
const SD_G={s:'Lịch sử 7',d:'Địa lí 7',o:'Ôn lại lớp 6'};
const sdT=id=>SD.find(t=>t.id==id), sdOn=p=>!!(p&&p.sd), sdDone=()=>SD.filter(t=>P.sd?.t[t.id]);
/* mỗi bài là một kỹ năng; câu nào hay sai hoặc chưa gặp thì được hỏi trước */
SD.forEach(t=>defSkill('s','sd_'+t.id,t.n,0,10,()=>{const M=P.sd?.q||{},w=t.q.map((q,i)=>[Math.random()+(M[t.id+i]??-1)*.9,q,i]).sort((a,b)=>a[0]-b[0])[0];return sdQ(t,w[2])},t.m));
function sdQ(t,i){const q=t.q[i];return{p:q.p,a:q.a,w:[...q.w],ex:q.ex,hint:`<b>Mẹo nhớ:</b> ${t.m}`,key:'sd:'+t.id+i,sdk:t.id+i,sk:'sd_'+t.id,d:P.s.th}}
const sdMark=(q,ok)=>{if(!P.sd||!/^sd:/.test(q.key||''))return;const k=q.key.slice(3),M=P.sd.q;M[k]=ok?Math.min(5,(M[k]??0)+1):0};
const sdDue=()=>SD.filter(t=>{const k=P.sk['sd_'+t.id];return P.sd?.t[t.id]&&k&&k.n&&k.due<Date.now()&&Engine.mastery('sd_'+t.id)<.95});

function sdPage(){
  if(capHit())return capCard();Snd.music(3);const T=P.sd.t,done=sdDone(),due=sdDue(),lop=lopOf(P),next=SD.find(t=>t.k!='o'&&!T[t.id]);
  const row=t=>{const s=T[t.id],d=due.includes(t);return`<button class="card sdr" data-t="${t.id}">${ic(t.ic)}<span><b>${t.n}</b><small>${s?`${d?'Đến lúc ôn lại':'Đã học'}`:`${t.c.length+1} thẻ, ${t.q.length} câu hỏi`}</small></span><span class="sds">${[1,2,3].map(i=>`<svg class="ic ${s&&s.s>=i?'':'off'}"><use href="#i-star"/></svg>`).join('')}</span></button>`};
  const a=UI.show(`<div class="page"><div class="wrap"><div class="row" style="justify-content:space-between"><h2>Lịch sử và Địa lí</h2><span class="pill" style="padding-left:14px">Lớp ${clamp(lop,1,12)}</span></div>
    <p style="margin:4px 0 12px">${lop>7?'Hiện có bài của lớp 6 và lớp 7, rất hợp để ôn lại phần nền.':'Mỗi bài vài thẻ ngắn rồi trả lời câu hỏi. Đã học '+done.length+'/'+SD.length+' bài.'}</p>
    ${next?`<button class="card sdn" data-t="${next.id}">${ic(next.ic)}<span><small>${done.length?'Học tiếp':'Bắt đầu từ đây'}</small><b>${next.n}</b></span><i class="btn sm">Học</i></button>`:''}
    <div class="cards sdg"><button class="card hot" data-g="mix">${ic('light-bulb','h')}<b>Ôn tổng hợp</b><small>${done.length?due.length?due.length+' bài cần ôn':'10 câu trộn':'Học một bài trước nhé'}</small></button><button class="card hot" data-g="line">${ic('hourglass-done','h')}<b>Dòng thời gian</b><small>Xếp sự kiện theo thứ tự</small></button><button class="card hot" data-g="map">${ic('world-map','h')}<b>Tìm trên bản đồ</b><small>Châu lục, đại dương, địa danh</small></button></div>
    ${Object.entries(SD_G).map(([k,n])=>`<h3 class="sdh">${n}</h3><div class="sdl">${SD.filter(t=>t.k==k).map(row).join('')}</div>`).join('')}</div></div>${hud()}${nav('hoc')}`);bindNav(a);
  a.addEventListener('click',e=>{const t=e.target.closest('[data-t]'),g=e.target.closest('[data-g]');if(!t&&!g)return;Snd.play('tap');if(t)return sdLearn(sdT(t.dataset.t));if(g.dataset.g=='mix'){if(!done.length)return UI.toast('Bạn học một bài trước rồi quay lại ôn nhé!');return sdMix()}g.dataset.g=='line'?sdLine():sdMapGame()},{signal:UI.sig()});
}
/* khung chung: nút quay lại, thanh tiến độ */
function sdShell(){const o={quit:false},a=UI.show(`<div class="page sdq"><div class="wrap" data-r0></div></div><div class="top"><button class="ib" data-q aria-label="Quay lại">${UI.i.back}</button><div class="prog"><i></i></div></div>`);o.a=a;o.root=$('[data-r0]',a);$('[data-q]',a).onclick=()=>{Snd.play('tap');o.quit=true;sdPage()};o.set=k=>setProg(a,k);return o}
const tapBtn=(el,s)=>new Promise(z=>{const b=$(s,el);b.onclick=()=>{Snd.play('tap');z()};b.focus({preventScroll:true});b.scrollIntoView({block:'nearest',behavior:'smooth'})});
async function sdEnd(ok,n,title,again){
  const r=n?ok/n:1,s=r>=.85?3:r>=.6?2:1,c=8+ok*2+s*3;P.coins+=c;Quests.hit('lv');dayLog().lv++;save();
  const g=await UI.modal(`<h2>${title}</h2><div class="stars">${[1,2,3].map(i=>`<svg class="ic ${s>=i?'':'off'}" style="width:62px;height:62px;${s>=i?'':'filter:grayscale(1);opacity:.35'}"><use href="#i-star"/></svg>`).join('')}</div><p>Đúng ${ok}/${n} câu.</p><div class="pill">${ic('coin')}<span>+${c}</span></div><div class="row center"><button class="btn w sm" data-r="ok">Xong</button><button class="btn" data-r="again">${again}</button></div>`,{close:0,on:()=>{Snd.play('win');if(s>1)UI.confetti(50)}});
  await giveXp(8+ok);await checkBadges();await breakCheck();return g=='again'}
/* một bài: thẻ học, mẹo nhớ, rồi câu hỏi; câu sai được hỏi lại ở cuối */
async function sdLearn(t){
  const S=sdShell(),C=[...t.c.map(([h,b])=>[h,b]),['Mẹo nhớ',t.m,1]],N=C.length+t.q.length;
  for(let i=0;i<C.length;){const[h,b,tip]=C[i];S.set(i/N);
    S.root.innerHTML=`<div class="sdc ${tip?'tip':''}">${ic(tip?'light-bulb':t.ic)}<small>${t.n}, thẻ ${i+1}/${C.length}</small><h2>${h}</h2><p>${b}</p></div><div class="row center">${i?'<button class="btn w sm" data-b>Xem lại</button>':''}<button class="btn" data-n>${i==C.length-1?'Vào câu hỏi':'Tiếp'}</button></div>`;
    const k=await new Promise(z=>{$('[data-n]',S.root).onclick=()=>z(1);const p=$('[data-b]',S.root);if(p)p.onclick=()=>z(-1);$('[data-n]',S.root).focus({preventScroll:true})});if(S.quit)return;Snd.play('pop');i+=k}
  const L=shuffle(rng(0,t.q.length-1)),bad=[];let ok=0;
  for(let i=0;i<L.length;i++){S.set((C.length+i)/N);const r=await ask(S.root,sdQ(t,L[i]),{recOpt:{noRetry:1}});if(S.quit)return;r.score>=.7?ok++:bad.push(L[i])}
  for(const i of bad){S.set(.97);await ask(S.root,{...sdQ(t,i),why:'thử lại câu này'},{rec:0});if(S.quit)return}
  const q=ok/L.length,s=q>=.85?3:q>=.6?2:1,o=P.sd.t[t.id];P.sd.t[t.id]={s:Math.max(s,o?.s||0),n:(o?.n||0)+1};save();
  const nx=SD.find(x=>x.k==t.k&&!P.sd.t[x.id]);if(await sdEnd(ok,L.length,t.n,nx&&s>1?'Bài tiếp':'Học lại'))return sdLearn(nx&&s>1?nx:t);sdPage()}
async function sdMix(){
  const S=sdShell(),f=s=>!!P.sd.t[s.id.slice(3)],due=sdDue().map(t=>'sd_'+t.id);let ok=0;const n=10,seen=new Set();
  for(let i=0;i<n;i++){S.set(i/n);let q;for(let j=0;j<12;j++){q=Engine.make({sub:'s',filter:due.length&&i%2==0?s=>due.includes(s.id):f});if(q&&!seen.has(q.key))break}if(!q)break;seen.add(q.key);
    const t=sdT(q.sk.slice(3));const r=await ask(S.root,{...q,why:null,ask:t.n},{});if(S.quit)return;if(r.score>=.7)ok++}
  if(await sdEnd(ok,n,'Ôn tổng hợp','Ôn tiếp'))return sdMix();sdPage()}
/* chạm các sự kiện từ xưa đến nay */
async function sdLine(){
  const S=sdShell(),D=sdDone().flatMap(t=>t.y),A=SD.flatMap(t=>t.y),src=D.length>=8?D:A;let ok=0;const n=5;
  for(let r=0;r<n;r++){S.set(r/n);const L=shuffle(src).slice(0,4),O=[...L].sort((a,b)=>a[0]-b[0]);let k=0,er=0;
    S.root.innerHTML=`<div class="q"><div class="ask">Lượt ${r+1}/${n}</div><div class="qp">Chạm sự kiện theo thứ tự <b>xưa nhất trước</b></div><div class="ch lg1">${L.map((e,i)=>`<button class="tile" data-i="${i}">${e[1]}</button>`).join('')}</div><div class="hbox" style="width:100%"></div></div>`;
    await new Promise(z=>S.root.onclick=e=>{const b=e.target.closest('[data-i]');if(!b||b.disabled)return;const x=L[+b.dataset.i];
      if(x===O[k]){k++;b.disabled=true;b.classList.add('ok');b.innerHTML=`<span><b class="sdy">${x[0]}</b> ${x[1]}</span>`;b.style.order=k-9;Snd.play('ok',k);if(k==4)setTimeout(z,300)}
      else{er++;Snd.play('bad');b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');$('.hbox',S.root).innerHTML=`<div class="exp hint">${er>1?`Sự kiện tiếp theo xảy ra năm <b>${O[k][0]}</b>.`:'Còn sự kiện khác xảy ra trước đó.'}</div>`}});
    S.root.onclick=null;if(S.quit)return;if(er<2)ok++;Quests.hit('qs',er<2);save();
    $('.hbox',S.root).innerHTML='<button class="btn" data-n style="margin:6px auto 0;display:block">Tiếp</button>';await tapBtn(S.root,'[data-n]');if(S.quit)return}
  if(await sdEnd(ok,n,'Dòng thời gian','Chơi tiếp'))return sdLine();sdPage()}
/* bản đồ thế giới: chạm châu lục, đại dương, địa danh */
const SD_C={as:['Châu Á','#f3b04a'],eu:['Châu Âu','#7fb2ea'],af:['Châu Phi','#e58a5c'],am:['Châu Mỹ','#7cc47a'],oc:['Châu Đại Dương','#c48ad6'],an:['Châu Nam Cực','#f4f7fb']};
const SD_P=[['Hoang mạc Xa-ha-ra',10,23,'Hoang mạc nóng lớn nhất thế giới, trải khắp Bắc Phi.'],['Dãy Hi-ma-lay-a',86,29,'Dãy núi cao nhất thế giới, ở châu Á.'],['Dãy An-đét',-69,-22,'Dãy núi dài nhất Nam Mỹ, chạy dọc bờ tây.'],['Dãy An-pơ',10,46,'Dãy núi trẻ ở phía nam châu Âu.'],['Dãy Coóc-đi-e',-119,48,'Hệ thống núi cao ở phía tây Bắc Mỹ.'],['Rừng A-ma-dôn',-60,-5,'Rừng mưa nhiệt đới lớn nhất thế giới, ở Nam Mỹ.'],['Kênh Xuy-ê',32,30,'Nối Địa Trung Hải với Biển Đỏ, nằm ở Ai Cập.'],['Kênh Pa-na-ma',-80,9,'Nối Thái Bình Dương với Đại Tây Dương.'],['Dãy U-ran',60,58,'Ranh giới giữa châu Âu và châu Á.'],['Việt Nam',107,16,'Nằm ở Đông Nam Á, bên bờ Biển Đông.'],['Ngũ Hồ',-85,45,'Vùng hồ nước ngọt lớn nhất, giữa Hoa Kỳ và Ca-na-đa.'],['Cộng hòa Nam Phi',24,-30,'Nằm ở cực nam châu Phi.'],['Vùng Xi-bia',100,63,'Vùng lạnh giá ở Bắc Á.'],['Nhật Bản',138,37,'Quốc đảo ở Đông Á.'],['Niu Di-len',172,-42,'Quần đảo thuộc châu Đại Dương.'],['Ô-xtrây-li-a',134,-25,'Lục địa khô hạn, quê hương của cang-gu-ru.']];
const sdSea=(x,y)=>{if(y>68)return'Bắc Băng Dương';if(y<-58)return'';const am=y>31?-98:y>18?-98:y>8?-82:y>-5?-78:-70;if(x>am&&x<(y<0?20:-2))return'Đại Tây Dương';if(x>=20&&x<(y>-10?100:y>-20?122:146)&&y<26)return'Ấn Độ Dương';if(x<=am||x>100)return'Thái Bình Dương';return''};
const sdMapSVG=(pins=[])=>`<svg class="sdm" viewBox="0 0 360 170"><rect width="360" height="170" fill="#bfe3f2" data-sea/>${Object.entries(SD_MAP).map(([k,d])=>`<path data-c="${k}" d="${d}" fill="${SD_C[k][1]}" stroke="#fff" stroke-width=".5" stroke-linejoin="round"/>`).join('')}<g fill="${SD_C.as[1]}" stroke="#a5661a" stroke-width=".25" pointer-events="none"><circle cx="292" cy="67.500" r=".9"/><circle cx="294" cy="74" r=".9"/></g><path d="M0 84H360" stroke="#2f6f8f" stroke-width=".4" stroke-dasharray="2 2" pointer-events="none"/>${pins.map((p,i)=>`<g data-pin="${i}" transform="translate(${p[1]+180} ${84-p[2]})"><circle r="13" fill="#0000"/><circle r="7.500" fill="#d9472b" stroke="#fff" stroke-width="1.500"/><text y="3.400" text-anchor="middle" font-size="9.500" font-weight="800" fill="#fff">${i+1}</text></g>`).join('')}</svg>`;
async function sdMapGame(){
  const S=sdShell(),n=10;let ok=0;const B=shuffle([...shuffle(Object.keys(SD_C)).slice(0,4).map(c=>({c})),...shuffle(['Thái Bình Dương','Đại Tây Dương','Ấn Độ Dương','Bắc Băng Dương']).slice(0,2).map(o=>({o})),...shuffle(SD_P).slice(0,4).map(p=>({p}))]);
  for(let r=0;r<n;r++){S.set(r/n);const q=B[r];let pins=[];if(q.p){pins=[q.p];for(const p of shuffle(SD_P))if(pins.length<4&&pins.every(z=>Math.hypot(z[1]-p[1],(z[2]-p[2])*1.15)>42))pins.push(p);pins=shuffle(pins)}
    const nm=q.p?q.p[0]:q.o||SD_C[q.c][0];let er=0;
    S.root.innerHTML=`<div class="q sdw"><div class="ask">Câu ${r+1}/${n}. Đường nét đứt là Xích đạo.</div><div class="qp">${q.p?'Chạm số ở đúng vị trí của':'Chạm vào'} <b>${nm}</b></div>${sdMapSVG(pins)}<div class="hbox" style="width:100%"></div></div>`;const H=$('.hbox',S.root),svg=$('.sdm',S.root);
    const say=(t,c='')=>H.innerHTML=`<div class="exp ${c}">${t}</div>`;
    const show=()=>{if(q.c)$(`[data-c="${q.c}"]`,svg).classList.add('hit');else if(q.p)$(`[data-pin="${pins.indexOf(q.p)}"]`,svg).classList.add('hit')};
    await new Promise(z=>svg.onclick=e=>{const pn=e.target.closest('[data-pin]'),ct=e.target.dataset.c,b=svg.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*360-180,y=84-(e.clientY-b.top)/b.height*170;let g='';
      if(q.p){if(!pn)return;g=pins[+pn.dataset.pin][0]}else if(ct)g=SD_C[ct][0];else g=sdSea(x,y);if(!g)return;
      if(g==nm){show();Snd.play('ok',r);if(!er)ok++;Quests.hit('qs',!er);say(`<b>${pick(PRAISE)}</b> ${q.p?q.p[3]:''}`);z()}
      else{er++;Snd.play('bad');if(er>1){show();Quests.hit('qs',0);say(`Đây là ${g}. ${q.p?`${nm} ở chỗ đang sáng. ${q.p[3]}`:q.c?nm+' là phần đang sáng.':nm+({'Thái Bình Dương':' rộng nhất, nằm giữa châu Á và châu Mỹ.','Đại Tây Dương':' nằm giữa châu Mỹ với châu Âu và châu Phi.','Ấn Độ Dương':' nằm phía nam Ấn Độ, giữa châu Phi và Ô-xtrây-li-a.','Bắc Băng Dương':' nằm trên cùng bản đồ, quanh cực Bắc.'}[nm])}`);z()}else say(`Đó là ${g}. Thử lại nhé!`,'hint')}});
    svg.onclick=null;save();if(S.quit)return;H.insertAdjacentHTML('beforeend','<button class="btn" data-n style="margin:8px auto 0;display:block">Tiếp</button>');await tapBtn(S.root,'[data-n]');if(S.quit)return}
  if(await sdEnd(ok,n,'Tìm trên bản đồ','Chơi tiếp'))return sdMapGame();sdPage()}
