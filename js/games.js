/* ===== 8 KIỂU MÀN CHƠI =====
   Mỗi hàm nhận ctx {root, world, node, boss, tower, sub, log, addCoins} và trả {ok,n} hoặc null khi thoát */
const GAMES={
  battle:{n:'Đấu linh thú',ic:'crossed-swords',d:'Chọn chiêu, trả lời đúng để đánh tan Bóng Quên',sub:0},
  runner:{n:'Đường bay',ic:'rocket',d:'Lái linh thú bay qua cổng có đáp án đúng',sub:0},
  bubble:{n:'Săn bong bóng',ic:'bubbles',d:'Chỉ bắt những bong bóng đúng yêu cầu',sub:0},
  link:{n:'Nối số',ic:'link',d:'Kéo nối các ô để được đúng tổng',sub:'m'},
  frog:{n:'Ếch nhảy tia số',ic:'frog',d:'Đưa ếch đến đúng vị trí trên tia số',sub:'m'},
  build:{n:'Ghép chữ',ic:'puzzle-piece',d:'Xếp chữ cái thành từ tiếng Anh',sub:'e'},
  train:{n:'Tàu câu',ic:'locomotive',d:'Xếp toa tàu thành câu đúng',sub:'e'},
  memory:{n:'Lật thẻ',ic:'joker',d:'Tìm các cặp thẻ khớp nhau',sub:0},
};
const topbar=(o='')=>`<div class="top"><button class="ib" data-quit aria-label="Thoát">${UI.i.back}</button><div class="prog"><i></i></div>${o}<div class="pill" data-coin>${ic('coin')}<span>${P.coins}</span></div></div>`;
const capt=(el,e)=>{try{el.setPointerCapture(e.pointerId)}catch(_){}};
const setProg=(r,x)=>{const e=$('.prog i',r);if(e)e.style.width=clamp(x*100,0,100)+'%'};
const quitter=(ctx,cb)=>{$('[data-quit]',ctx.root).onclick=async()=>{Snd.play('tap');ctx.paused=true;const r=await UI.modal(`<h2>Dừng chơi?</h2><p>Tiến bộ của bạn đã được lưu.</p><button class="btn" data-r="">Chơi tiếp</button><button class="btn w sm" data-r="q">Về bản đồ</button>`,{close:0});ctx.paused=false;if(r=='q'){ctx.quit=true;Voice.stop();cb()}}};
const gsub=ctx=>ctx.sub||(P.focus=='m'?(Math.random()<.8?'m':'e'):P.focus=='e'?(Math.random()<.8?'e':'m'):undefined);
const qr=(ctx,o)=>Engine.make({sub:gsub(ctx),shift:ctx.shift||0,...o});

/* ---------- 2. Đường bay ---------- */
GAMES.runner.run=ctx=>new Promise(res=>{
  const p=P.pets.find(x=>x.s===P.team[0]),total=ctx.boss?12:9,r=ctx.root;
  r.innerHTML=`<div class="game full"><div class="stage">${skyScene(ctx.world)}<div class="fly"><div class="lanes"><div class="me">${G3.on?'':petOf({...p,lv:Math.max(p.lv,18)})}</div></div></div></div></div>${topbar()}<div class="qbar"></div>`;
  let R3=G3.on?G3.runner($('.stage',r),ctx.world,p):null;if(R3)G3.off2=()=>{R3=null;$('.stage',r).insertAdjacentHTML('afterbegin',skyScene(ctx.world));$('.me',r).innerHTML=petOf({...p,lv:Math.max(p.lv,18)});$$('.gate',r).forEach(e=>e.parentNode.style.cssText='')};const L=$('.lanes',r),me=$('.me',r),bar=$('.qbar',r),fly=$('.fly',r);let dash=0,mag=0,lane=1,objs=[],over=false,n=0,ok=0,combo=0,last=0,q=null,gate=null,phase='coins',until=0,speed=1,coins=0;
  quitter(ctx,()=>{over=true;res(null)});
  const setL=l=>{l=clamp(l,0,2);if(l!=lane){const dr=l>lane?1:-1;lane=l;Snd.play('tap');const p=$('.pet',me);if(p){p.style.transform=`rotate(${dr*14}deg)`;setTimeout(()=>p.style.transform='',190)}}me.style.transform=`translateX(${lane*100}%)`;R3?.lane(lane)};setL(1);
  const pt=e=>{const b=L.getBoundingClientRect();setL(Math.floor((e.clientX-b.left)/b.width*3))};
  let y0=0;const doDash=()=>{if(gate&&!dash&&performance.now()-gate.t0>450){dash=1;Snd.play('jump')}};fly.onpointerdown=e=>{capt(fly,e);y0=e.clientY;pt(e)};fly.onpointerup=e=>{if(y0-e.clientY>50)doDash()};fly.onpointermove=e=>{if(e.buttons||e.pointerType=='touch')pt(e)};
  const kd=e=>{if(!r.isConnected||over)return document.removeEventListener('keydown',kd);if(e.key=='ArrowLeft'){e.preventDefault();setL(lane-1)}if(e.key=='ArrowRight'){e.preventDefault();setL(lane+1)}if(/^[123]$/.test(e.key))setL(+e.key-1);if(e.key=='ArrowUp'||e.key==' '){e.preventDefault();doDash()}};document.addEventListener('keydown',kd);
  const add=(html,l,v,o={})=>{const e=document.createElement('div');e.className='obj';e.innerHTML=html;L.insertBefore(e,me);const x={e,l,y:-110,v,...o};if(o.gate)e.classList.add('gt');objs.push(x);R3?.add(x);return x};
  for(let i=0;i<9;i++){const s=document.createElement('div');s.className='streak';s.style.cssText=`left:${R(100)}%;top:-80px;height:${RI(30,80)}px`;fly.prepend(s);s.animate([{transform:'translateY(0)'},{transform:`translateY(${innerHeight+200}px)`}],{duration:RI(900,1900),delay:-R(1900),iterations:Infinity})}
  const short=s=>s.short&&s.id!='fadd';
  const newQ=async()=>{let t;for(let i=0;i<30;i++){t=qr(ctx,{filter:s=>!s.gram&&!['read','dict','talk','trans','cloze','mean','more'].includes(s.id)});if(t&&!t.long&&t.w.length>=1&&[t.a,...t.w].every(x=>{const z=strip(x).trim();return z.length<13&&z.split(/[ -]/).every(y=>y.length<(innerWidth<600?10:13))}))break;t=null}
    if(!t)t=Engine.makeFor(P.focus=='e'?'picw':'add10');ctx.paused=true;await teach(t,ctx);ctx.paused=false;if(over)return;
    q=t;const ops=shuffle([q.a,...q.w.slice(0,2)]);bar.innerHTML=`<div>${q.vis||''}${askH(q)}<div class="qp">${q.p}</div></div>`;bar.style.visibility='visible';R3?.start(bar.getBoundingClientRect().bottom+44);if(q.auto)Voice.say(q.auto);else if(young()&&q.say)Voice.say(q.say,'vi');
    const base=young()?9.5:q.vis?7.5:6.4+Math.max(0,q.d-4)*.6;const T=base/speed;const H=fly.clientHeight,v=(H*.80+110)/T;
    gate={l:ops.map((x,i)=>add(`<div class="gate ${q.en?'en':''}">${x}</div>`,i,v,{gate:1,val:x})),t0:performance.now()};if(ops.length<3)gate.l.push(add('<div style="height:74px"></div>',2,v,{gate:1,val:null}));phase='gate'};
  const answer=async()=>{const g=gate,ds=dash;gate=null;dash=0;phase='wait';const x=g.l[lane],good=x.val===q.a;n++;$('.gate',x.e)?.classList.add(good?'ok':'no');g.l.forEach(o=>{if(o.val===q.a){$('.gate',o.e)?.classList.add('ok');R3?.ok(o,1)}});if(R3){if(!good)R3.ok(x,0);R3.hit(good)}
    if(!good)q.given=x.val;Engine.record(q.sk,q.d,good?1:0,3000,{guess:1/3,w:.8,q});if(q.word)Words.hit(q.word,good);
    if(good){ok++;combo++;if(ds)coins++;if(combo%3==0){mag=performance.now()+6000;UI.toast('Nam châm hút xu!')}speed=Math.min(1.45,speed+.05);Snd.play('ok',combo);UI.burst(x.e,'#3fb35d',14);bar.innerHTML=`<h3>${pick(PRAISE)}${combo>2?` Chuỗi ${combo}`:''}</h3>`;if(q.saye)Voice.say(q.saye);until=performance.now()+(young()?2600:Math.max(1300,2000-combo*90))}
    else{ctx.log.push(q);combo=0;speed=Math.max(.8,speed-.1);Snd.play('bad');$('.me .pet',r)?.classList.add('shake');bar.innerHTML=`<div class="qp" style="font-size:18px">${q.vis&&!q.en?'':q.p.replace(/<button.*?<\/button>/g,'')} Đáp án: <b class="${q.en?'en':''}">${q.a}</b><div style="font-size:15px;font-weight:600">${strip(q.ex).slice(0,130)}</div></div>`;until=performance.now()+4200;setTimeout(()=>$('.me .pet',r)?.classList.remove('shake'),500)}
    setProg(r,n/total);setTimeout(()=>{phase=n>=total?'end':'coins'},900)};
  let ct=0;until=performance.now()+1200;bar.innerHTML=`<h3>${young()?'Chạm vào làn đường để lái nhé!':'Chạm làn đường để lái. Vuốt lên hoặc phím ↑ để tăng tốc!'}</h3>`;if(young())Voice.say('Chạm vào làn đường để lái nhé','vi');
  const loop=t=>{if(over)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!r.isConnected){over=true;return}
    if(ctx.paused||document.hidden){until+=dt*1000;return requestAnimationFrame(loop)}
    const H=fly.clientHeight;
    if(phase=='coins'){ct-=dt;if(ct<0&&t<until-300){ct=.42;const l=RI(0,2);R(5)?add(ic('coin','lg'),l,H*.62*speed,{coin:1}):add(`<div style="width:74px">${`<svg viewBox="0 0 90 60"><path d="M12 50Q-2 28 20 24Q28 0 50 12Q74 4 74 28Q92 36 78 50Z" fill="#5b6b8c" stroke="#38435f" stroke-width="4"/><circle cx="34" cy="32" r="6" fill="#fff"/><circle cx="56" cy="32" r="6" fill="#fff"/><circle cx="35" cy="34" r="3"/><circle cx="55" cy="34" r="3"/></svg>`}</div>`,l,H*.55*speed,{fog:1})}if(t>until){phase='load';newQ()}}
    if(phase=='end'&&!objs.length){over=true;document.removeEventListener('keydown',kd);ctx.addCoins(coins,me);return res({ok,n})}
    for(const o of objs){o.y+=o.v*dt*(dash&&o.gate?3:1);if(R3)R3.pos(o,(o.y+110)/(H*.8+110));else o.e.style.transform=`translate(${o.l*100}%,${o.y}px)`;const hitY=H*.80;if(!o.hit&&o.y>hitY-60&&o.y<hitY+70&&!o.gate&&(o.l==lane||o.coin&&t<mag)){o.hit=1;if(o.coin){coins++;Snd.play('coin');o.e.style.opacity=0;if(R3){R3.coin();R3.rem(o)}}else{Snd.play('hurt');$('.me .pet',r)?.classList.add('shake');setTimeout(()=>$('.me .pet',r)?.classList.remove('shake'),400);coins=Math.max(0,coins-1)}}}
    R3?.speed(dash?3:speed);if(gate&&gate.l[0].y>=H*(R3?.75:.68))answer();
    objs=objs.filter(o=>{if(o.y>H+(R3?20:120)){o.e.remove();R3?.rem(o);return false}return true});
    requestAnimationFrame(loop)};requestAnimationFrame(loop);
});

/* ---------- 3. Săn bong bóng ---------- */
const isPrime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i==0)return false;return true};
const RULES_M=[
  [0,1.3,()=>{const n=RI(1,d10(P.m.th));return{t:`Bắt tất cả số <b class="big">${n}</b>`,say:`Bắt tất cả số ${n}`,y:[n],no:rng(1,10).filter(x=>x!=n),dup:1,why:`Chỉ bắt số ${n}.`}}],
  [.2,1.8,()=>{const n=RI(2,5),o=pick(OBJ);return{t:`Bắt bong bóng có <b class="big">${n}</b> hình`,say:`Bắt bong bóng có ${n} hình`,y:[n],no:rng(1,6).filter(x=>x!=n),f:x=>`<span class="objs" style="--per:${x>4?3:2};gap:1px">${ic(o).repeat(x)}</span>`,dup:1,why:'Đếm từng hình nhé.'}}],
  [1.2,2.8,()=>{const n=RI(4,P.m.th>2?14:7);return{t:`Bắt số <b>lớn hơn ${n}</b>`,say:`Bắt số lớn hơn ${n}`,y:rng(n+1,n+8),no:rng(0,n),why:`Số lớn hơn ${n} đứng bên phải ${n} trên tia số.`}}],
  [1.6,3.4,()=>{const n=P.m.th<2.3?RI(5,10):RI(10,18),y=[],no=[];for(let a=1;a<n;a++)y.push(`${a} + ${n-a}`);for(let i=0;i<16;i++){const a=RI(1,n-1),b=n-a+pick([-2,-1,1,2]);if(b>0)no.push(`${a} + ${b}`)}return{t:`Bắt phép tính bằng <b class="big">${n}</b>`,say:`Bắt phép tính bằng ${n}`,y,no,why:`Tính từng tổng, chỉ bắt tổng bằng ${n}.`}}],
  [1.4,3,()=>{const n=RI(5,10),y=[],no=[];for(let a=n;a<=n+8;a++)y.push(`${a} − ${a-n}`);for(let i=0;i<16;i++){const a=RI(n,n+8);no.push(`${a} − ${Math.max(0,a-n+pick([-1,1,2]))}`)}return{t:`Bắt phép trừ bằng <b class="big">${n}</b>`,say:`Bắt phép trừ bằng ${n}`,y,no:no.filter(x=>{const[a,b]=x.split(' − ').map(Number);return a-b!=n}),why:`Tính từng hiệu, chỉ bắt hiệu bằng ${n}.`}}],
  [2,4,()=>{const a=RI(2,6)*10,b=a+20;return{t:`Bắt số <b>ở giữa ${a} và ${b}</b>`,say:`Bắt số ở giữa ${a} và ${b}`,y:rng(a+1,b-1),no:[...rng(a-12,a-1),...rng(b+1,b+12)],why:`Lớn hơn ${a} và bé hơn ${b}.`}}],
  [3.4,5.6,()=>{const n=RI(3,9),y=[],no=[];for(let a=2;a<10;a++)y.push(`${a*n} : ${a}`);for(let a=2;a<10;a++)for(const k of[n-1,n+1])no.push(`${a*k} : ${a}`);return{t:`Bắt phép chia bằng <b class="big">${n}</b>`,y,no,why:`Nhẩm ngược: ${n} nhân số chia phải bằng số bị chia.`}}],
  [4.4,6.6,()=>{const n=pick([3,9]);return{t:`Bắt số <b>chia hết cho ${n}</b>`,y:rng(20,200).filter(x=>x%n==0),no:rng(20,200).filter(x=>x%n),why:`Cộng các chữ số, tổng chia hết cho ${n} thì số đó chia hết cho ${n}.`}}],
  [6,9,()=>({t:'Bắt số <b>bằng 25%</b>',y:[fr(1,4),'0,25',fr(25,100),fr(2,8),fr(3,12),'0,250',fr(5,20)],no:['2,5',fr(1,25),'0,025',fr(2,5),fr(1,2),'0,4',fr(4,1)],why:'25% = 25 phần 100 = 0,25 = một phần tư.'})],
  [2.5,4.4,()=>{const e=R(2),mx=P.m.th>3.2?99:20;return{t:`Bắt số <b>${e?'chẵn':'lẻ'}</b>`,say:`Bắt số ${e?'chẵn':'lẻ'}`,y:rng(1,mx).filter(x=>x%2!=e),no:rng(1,mx).filter(x=>x%2==e),why:'Số chẵn tận cùng 0, 2, 4, 6, 8. Số lẻ tận cùng 1, 3, 5, 7, 9.'}}],
  [3.2,5.4,()=>{const n=P.m.th<4?pick([2,5,10,3]):RI(3,9);return{t:`Bắt số trong <b>bảng nhân ${n}</b>`,say:`Bắt số trong bảng nhân ${n}`,y:rng(1,10).map(x=>x*n),no:rng(2,n*10).filter(x=>x%n),why:`Đếm cách ${n}: ${[1,2,3,4,5].map(x=>x*n).join(', ')}...`}}],
  [3.9,6,()=>{const n=pick([12,16,18,20,24,30,36,40]),y=[],no=[];for(let a=2;a<n;a++)if(n%a==0&&a<13&&n/a<21)y.push(`${a} × ${n/a}`);for(let i=0;i<20;i++){const a=RI(2,9),b=RI(2,10);if(a*b!=n&&Math.abs(a*b-n)<9)no.push(`${a} × ${b}`)}return no.length>3?{t:`Bắt phép nhân bằng <b class="big">${n}</b>`,y,no,why:`Các cặp số nhân với nhau được ${n}.`}:null}],
  [4.9,7,()=>({t:'Bắt phân số <b>bằng một nửa</b>',y:rng(1,12).map(x=>fr(x,2*x)),no:rng(2,12).flatMap(x=>[fr(x,2*x-1),fr(x-1,2*x)]),why:'Bằng một nửa khi mẫu số gấp đôi tử số.'})],
  [5.2,7.6,()=>({t:'Bắt phân số <b>lớn hơn 1</b>',y:rng(2,11).flatMap(x=>[fr(x+1,x),fr(x+3,x)]),no:rng(2,11).flatMap(x=>[fr(x,x+1),fr(x,x),fr(x,x+4)]),why:'Lớn hơn 1 khi tử số lớn hơn mẫu số.'})],
  [5.8,8,()=>{const n=RI(2,8)/10;return{t:`Bắt số <b>lớn hơn ${N(n)}</b>`,y:[n+.1,n+.05,n+.01,n+.15,n+.2,n+.12,n+.07].map(D1).map(N),no:[n-.1,n-.01,n-.05,n-.11,n/10,n-.15,n-.06].map(D1).filter(x=>x>=0).map(N),why:`Viết ${N(n)} thành ${n.toFixed(2).replace('.',',')} rồi so sánh.`}}],
  [6.4,9.4,()=>({t:'Bắt <b>số nguyên tố</b>',y:rng(2,60).filter(isPrime),no:rng(4,60).filter(x=>!isPrime(x)&&(x%2||R(3)==0)),why:'Số nguyên tố chỉ chia hết cho 1 và chính nó.'})],
  [6.4,9,()=>{const n=pick([24,36,40,48,60,72]);return{t:`Bắt <b>ước của ${n}</b>`,y:rng(1,n).filter(x=>n%x==0),no:rng(5,n-1).filter(x=>n%x&&x<40),why:`Ước của ${n} là số mà ${n} chia hết cho nó.`}}],
  [6.9,10.5,()=>{const n=-RI(3,9);return{t:`Bắt số <b>bé hơn ${N(n)}</b>`,y:rng(n-12,n-1).map(N),no:[...rng(n,n+6),-n,-n+2,-n+5].map(N),why:`Số âm càng xa số 0 thì càng bé: ${N(n-4)} < ${N(n)}.`}}],
  [7.6,10.5,()=>{const n=pick([16,25,36,49,64]),s=Math.sqrt(n);return{t:`Bắt biểu thức bằng <b class="big">${n}</b>`,y:[`${s}²`,`(−${s})²`,`√${n*n}`,`${n+7} − 7`,`${s} × ${s}`,`−1 × (−${n})`,`${n*2} : 2`],no:[`${s} × 2`,`−${s}²`,`√${n}`,`${s} + ${s}`,`1 × (−${n})`,`${s+1}²`,`${n} : 2`],why:`(−${s})² = ${n} nhưng −${s}² = −${n}.`}}],
];
const d10=t=>t<.5?5:t<1?9:10;
const VERBS=[['eat','run','sing','write','swim','jump','read','sleep','drink','open'],['table','happy','blue','window','tall','apple','slow','river','kind','chair']];
const RULES_E=[
  [0,2.8,()=>catRule(1)],[1.2,5.4,()=>catRule(0)],[2,5.6,()=>catRule(0)],
  [.4,2.6,()=>{const L=WORDS_RAW.filter(x=>x.lv<=2&&x.w.length<8),c=pick([...'bcdfhmprst']);const y=L.filter(x=>x.w[0]==c);return y.length<4?null:{t:`Bắt từ bắt đầu bằng <b class="big en">${c.toUpperCase()} ${c}</b>`,say:'Bắt từ bắt đầu bằng chữ này',sayE:c.toUpperCase(),y:y.map(x=>x.w),no:shuffle(L.filter(x=>x.w[0]!=c)).slice(0,20).map(x=>x.w),en:1,txt:1,why:`Nhìn chữ cái đầu tiên: ${c}.`}}],
  [2.4,5.4,()=>({t:'Bắt <b>động từ</b> (chỉ hành động)',y:VERBS[0],no:VERBS[1],en:1,txt:1,why:'Động từ chỉ việc ta làm: ăn, chạy, hát...'})],
  [2.8,6,()=>({t:'Bắt <b>tính từ</b> (chỉ đặc điểm)',y:['big','happy','cold','tall','new','slow','clean','angry','heavy','quiet'],no:['eat','table','run','school','write','river','drink','teacher','sing','garden'],en:1,txt:1,why:'Tính từ tả người hoặc vật thế nào: to, vui, lạnh...'})],
  [4.4,8,()=>({t:'Bắt động từ ở <b>quá khứ</b>',y:['went','ate','saw','bought','played','took','made','drank','wrote','came','ran'],no:['go','eat','see','buy','play','take','make','drink','write','come','run'],en:1,txt:1,why:'went (go), ate (eat), saw (see), bought (buy)...'})],
  [5,8.6,()=>({t:'Bắt danh từ <b>không đếm được</b>',y:['water','rice','money','advice','milk','music','homework','furniture','bread','sugar'],no:['egg','book','chair','coin','apple','song','exercise','table','bottle','idea'],en:1,txt:1,why:'Không nói one water, two waters. Chúng đi với much, không đi với many.'})],
  [6,10.5,()=>({t:'Bắt <b>quá khứ phân từ</b> (V3)',y:['gone','eaten','seen','taken','written','drunk','swum','given','broken','known'],no:['went','ate','saw','took','wrote','drank','swam','gave','broke','knew'],en:1,txt:1,why:'V3 đi với have/has: have gone, have eaten, have seen.'})],
  [6.4,10.5,()=>({t:'Bắt từ chỉ <b>sự tương phản</b>',y:['but','however','although','nevertheless','despite','whereas','though'],no:['because','therefore','so','also','moreover','for example','since'],en:1,txt:1,why:'Tương phản: nhưng, tuy nhiên, mặc dù, trong khi...'})],
  [5.6,10,()=>({t:'Bắt động từ đi với <b>V-ing</b>',y:['enjoy','finish','avoid','mind','practise','suggest','keep'],no:['want','decide','hope','plan','promise','agree','refuse'],en:1,txt:1,why:'enjoy doing, finish doing; nhưng want to do, decide to do.'})],
];
function catRule(easy){const C={animal:'animals|con vật',food:'food|đồ ăn, thức uống',transport:'transport|phương tiện đi lại',clothes:'clothes|quần áo',nature:'nature|thiên nhiên',body:'body|bộ phận cơ thể',color:'colours|màu sắc'},th=P.e.th*.8+.8,L=WORDS_RAW.filter(x=>x.lv<=th);const ks=Object.keys(C).filter(c=>L.filter(x=>x.cat==c).length>=4);const c=pick(ks),[en,vi]=C[c].split('|'),y=L.filter(x=>x.cat==c),no=shuffle(L.filter(x=>x.cat!=c&&!(c=='animal'&&x.cat=='food')&&!(c=='food'&&x.cat=='animal')&&!(c=='nature'&&['animal','place','food'].includes(x.cat))&&!(c=='food'&&x.cat=='house')&&!['orange','doll','robot'].includes(x.w))).slice(0,24);const im=easy&&P.e.th<1.4;
  return{t:`Bắt <b class="en">${en}</b> <small>(${vi})</small>`,say:'Bắt '+vi,sayE:en,y,no,f:im?x=>pic(x):x=>x.w,obj:1,en:1,txt:!im,im,why:`${y.slice(0,4).map(x=>`<span class="en">${x.w}</span>: ${x.vi}`).join('; ')}.`}}
GAMES.bubble.run=ctx=>new Promise(async res=>{
  const r=ctx.root,sub=ctx.sub||gsub(ctx)||(R(2)?'m':'e'),R_=sub=='m'?RULES_M:RULES_E,waves=3;let over=false,n=0,ok=0;const used=[];
  r.innerHTML=`<div class="game full"><div class="stage" style="touch-action:none">${scene(ctx.world)}<div data-sky style="position:absolute;inset:0"></div></div></div>${topbar()}<div class="qbar"></div>`;quitter(ctx,()=>{over=true;res(null)});
  let BB=null;if(G3.on){const s=G3.simple($('.stage',r),$('.stage',r),ctx.world,'bg');BB=G3.bubbles(s.S);G3.off2=()=>{BB=null}}const sky=$('[data-sky]',r),bar=$('.qbar',r);
  for(let w=0;w<waves&&!over;w++){
    const th=P[sub].th+(P.sk[sub=='m'?'gameRule':'gameSort']?.o||0)+(ctx.shift||0);let L=R_.filter(x=>x[0]<=th+.2&&x[1]>=th-.4);if(!L.length)L=[R_.slice().sort((a,b)=>Math.abs(a[0]-th)-Math.abs(b[0]-th))[0]];
    let rule=null,src;for(let i=0;i<30&&!rule;i++){src=pick(L);if(used.includes(src)&&i<8)continue;rule=src[2]()}if(!rule){rule=catRule(1)}used.push(src);
    let again=0,failed=false;do{again=0;const need=young()?5:7,trap=failed?3:young()?4:7,pl=(a,k)=>{const s=shuffle([...new Set(a)]);while(s.length<k&&rule.dup)s.push(...s);return s.slice(0,k)};
    const its=shuffle([...pl(rule.y,need).map(v=>({v,y:1})),...pl(rule.no,trap).map(v=>({v,y:0}))]);let left=its.filter(x=>x.y).length,miss=0;const goal=left;
    bar.innerHTML=`<div class="qp">${rule.t} ${rule.sayE&&Voice.can(rule.sayE)?`<button class="spk" data-say="${rule.sayE}">${UI.i.spk}</button>`:''}</div><div class="row center" style="font-size:16px">Còn <b data-left>${left}</b> bong bóng</div><div data-why style="font-size:15px;color:#8c3216;text-align:center"></div>`;if(young()&&rule.say){Voice.say(rule.say,'vi');if(rule.sayE)setTimeout(()=>!over&&Voice.say(rule.sayE),2000)}else if(rule.sayE)Voice.say(rule.sayE);
    await sleep(young()?1500:900);if(over)return;
    await new Promise(done=>{
      let W,H,S,cols;const size=()=>{W=sky.clientWidth;H=sky.clientHeight;S=clamp(Math.min(W/4.6,H/5),74,124);cols=Math.max(2,Math.floor(W/(S*1.18+10)))};size();
      its.forEach((o,i)=>{o.e=document.createElement('button');const h=rule.f?rule.f(o.v):o.v;const len=strip(h).trim().length;o.e.className=`bub ${rule.txt||len>5?'t':''} ${rule.en?'en':''}`;o.e.innerHTML=h;o.lay=()=>{const s=S*(len>7?1.16:1);o.e.style.setProperty('--s',s+'px');if(rule.txt||len>5)o.e.style.fontSize=Math.min(.23*s,1.55*s/Math.max(len,4))+'px';o.s=s;o.x=((i%cols)+.5)/cols*W-s/2};o.lay();o.py=H+Math.floor(i/cols)*(S+16)+R(24);o.v=(young()?34:46+Math.min(18,th*2))*(H/600);o.ph=R(6);sky.append(o.e);
        const hit=()=>{if(o.gone||over)return;
          if(o.y){o.gone=1;left--;if(rule.en&&rule.obj&&Voice.canEN())Voice.say(o.v.w);Snd.play('pop',goal-left);UI.burst(o.e,'#dff6ff',10);o.e.remove();$('[data-left]',bar).textContent=left;setProg(r,(w+1-left/goal)/waves);if(left<=0)end()}
          else{miss++;Snd.play('bad');o.e.classList.add('shake');o.e.style.background='#ffd3c6';o.gone=1;setTimeout(()=>o.e.remove(),420);$('[data-why]',bar).textContent=strip(rule.why).slice(0,110);if(rule.obj)Words.hit(o.v.w,false);if(miss>=3&&!failed){again=1;failed=true;end()}}};o.e.onpointerdown=e=>{e.preventDefault();hit()};o.e.onclick=hit});
      let last=0,fin=false;const end=()=>{fin=true};const rs=()=>{size();its.forEach(o=>o.lay())};addEventListener('resize',rs);const done_=done;done=()=>{removeEventListener('resize',rs);done_()};
      const loop=t=>{if(over)return done();if(!r.isConnected){over=true;return done()}const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!ctx.paused&&!document.hidden)for(const[i,o]of its.entries()){if(o.gone){BB?.set(i,0,0,0);continue}o.py-=o.v*dt;if(o.py<118-S*.4){o.py=H+R(40)}const ox=o.x+Math.sin(t/900+o.ph)*7;o.e.style.transform=`translate(${ox}px,${o.py}px)`;BB?.set(i,ox+o.s/2,o.py+o.s/2,o.s/2)}if(fin){its.forEach(o=>o.e.remove());BB?.clear();return done()}requestAnimationFrame(loop)};
      requestAnimationFrame(loop)});
    if(over)return;if(again){its.forEach(o=>o.e.remove());bar.innerHTML='<h3>Thử lại đợt này nhé, ít bẫy hơn rồi!</h3><div style="font-size:16px">'+rule.why+'</div>';if(young())Voice.say('Thử lại nhé','vi');await sleep(2200);if(over)return;continue}
    const s=failed?0:miss==0?1:miss==1?.7:0;const id=sub=='m'?'gameRule':'gameSort';Engine.record(id,clamp(th,SK[id].lo,SK[id].hi),s==.7?.35:s,0,{guess:.15,noRetry:1,w:.7});n++;if(miss<=1&&!failed)ok++;
    bar.innerHTML=`<h3>${miss==0?'Không sai quả nào!':miss<3?'Tốt lắm!':'Xong rồi!'}</h3><div style="font-size:16px">${rule.why}</div>`;Snd.play('star');await sleep(1700);}while(again&&!over);
  }
  if(!over){over=true;res({ok,n})}
});

/* ---------- 4. Nối số ---------- */
GAMES.link.run=ctx=>new Promise(async res=>{
  const r=ctx.root,G=5,total=ctx.boss?8:6;let over=false,n=0,ok=0,cells=[],path=[],tries=0,tip=0,target=0,busy=false;const th=()=>clamp(P.m.th+(P.sk.gameLink?.o||0)+(ctx.shift||0)+Engine.run.boost,0,10);
  const mode=()=>{const t=th();return t<1.6?{v:()=>RI(1,3),k:[2,2]}:t<2.4?{v:()=>RI(1,5),k:[2,3]}:t<3.4?{v:()=>RI(1,9),k:[2,3]}:t<4.4?{v:()=>RI(2,12),k:[3,4]}:t<5.4?(R(2)?{v:()=>RI(2,9),k:[2,2],mul:1}:{v:()=>RI(1,6)*5,k:[3,4]}):t<6.8?(R(2)?{v:()=>pick([2,3,4,5,6]),k:[3,3],mul:1}:{v:()=>RI(1,9)/pick([1,2]),k:[3,4],dec:1}):{v:()=>RI(-9,9)||3,k:[3,5]}};let m=mode();
  r.innerHTML=`<div class="game full" style="background:var(--cream)">${G3.on?scene(ctx.world||0):''}<div class="linkbox" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:72px 12px 16px;height:100%;overflow:auto"><div class="target"></div><div class="grid"></div><div class="row center"><button class="btn y sm" data-h>${ic('light-bulb')} Gợi ý</button></div></div></div>${topbar()}`;
  quitter(ctx,()=>{over=true;res(null)});const g=$('.grid',r),tb=$('.target',r);const HUE=['#1b5f97','#b5431f','#247a3d','#8a4aa0','#a05a00'];
  const val=v=>N(D1(v)),calc=p=>p.reduce((a,i)=>m.mul?a*cells[i]:a+cells[i],m.mul?1:0);
  const paint=(nw=[])=>{g.innerHTML=cells.map((v,i)=>`<div class="cell ${nw.includes(i)?'new':''}" data-c="${i}" style="--h:${HUE[Math.abs(Math.round(v))%5]}">${val(v)}</div>`).join('')};
  const adj=(a,b)=>Math.abs(a%G-b%G)<=1&&Math.abs((a/G|0)-(b/G|0))<=1&&a!=b;
  let sol=[];const mk=()=>{for(let z=0;z<60;z++){const p=[R(25)],k=RI(...m.k);while(p.length<k){const o=[...Array(25).keys()].filter(i=>adj(p.at(-1),i)&&!p.includes(i));if(!o.length)break;p.push(pick(o))}const t=D1(calc(p));if(p.length==k&&t!=0&&!cells.includes(t)&&(m.mul?t<400:Math.abs(t)<200)){sol=p;target=t;break}}
    tries=0;tip=0;tb.innerHTML=`<span>${m.mul?'Nhân lại bằng':'Cộng lại bằng'}</span><b>${val(target)}</b>`;if(young())Voice.say(`Nối các ô để được ${target}`,'vi')};
  const fill=()=>{cells=[...Array(25)].map(m.v).map(D1)};fill();paint();mk();
  const live=()=>{const e=$('[data-live]',r);if(path.length){tb.innerHTML=`<span style="font-size:20px">${path.map(i=>val(cells[i])).join(m.mul?' × ':' + ').replace(/\+ −/g,'− ')} = ${val(calc(path))}</span><b>${val(target)}</b>`}else tb.innerHTML=`<span>${m.mul?'Nhân lại bằng':'Cộng lại bằng'}</span><b>${val(target)}</b>`};
  const mark=()=>$$('.cell',g).forEach((e,i)=>e.classList.toggle('on',path.includes(i)));
  const at=e=>{const x=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.cell');if(!x)return-1;const b=x.getBoundingClientRect(),f=.14;if(path.length&&(e.clientX<b.left+b.width*f||e.clientX>b.right-b.width*f||e.clientY<b.top+b.height*f||e.clientY>b.bottom-b.height*f))return-1;return+x.dataset.c};
  let down=false,moved=false;
  const step=i=>{if(i<0)return;if(path.length>1&&i==path.at(-2)){path.pop()}else if(!path.includes(i)&&(!path.length||adj(path.at(-1),i))){path.push(i);Snd.play('pop',path.length)}else return;mark();live()};
  g.onpointerdown=e=>{if(busy||over)return;down=true;moved=false;const i=at({clientX:e.clientX,clientY:e.clientY});if(path.length&&i>=0&&path.includes(i)&&i==path.at(-1)){path=[];mark();live();return}if(path.length&&i>=0&&!adj(path.at(-1),i)){path=[]}step(i)};
  g.onpointermove=e=>{if(down&&!busy){const l=path.length;step(at(e));if(path.length!=l)moved=true}};
  const up=async()=>{if(!down||busy||over)return;down=false;if(path.length<2)return; // chạm từng ô cũng được
    const v=D1(calc(path));if(v===target){busy=true;const p=[...path];path=[];Snd.play('ok',p.length);p.forEach(i=>{const c=$$('.cell',g)[i];c.classList.add('pop');UI.burst(c,'#ffc93c',6)});const s=tip?.35:tries<=1?1:tries<=3?.35:0;const T=th();Engine.record('gameLink',clamp(T,1.2,9),s,0,{guess:.05,noRetry:1,w:.6});n++;if(s==1)ok++;setProg(r,n/total);if(p.length>=4)ctx.addCoins(2,g);await sleep(260);if(over)return;
        const nw=[];for(let c=0;c<G;c++){const col=[];for(let y=G-1;y>=0;y--){const i=y*G+c;if(!p.includes(i))col.push(cells[i])}for(let y=G-1,k=0;y>=0;y--,k++){const i=y*G+c;if(k<col.length)cells[i]=col[k];else{cells[i]=D1(m.v());nw.push(i)}}}
        if(n>=total){over=true;UI.confetti(30);await sleep(400);return res({ok,n})}
        const m2=mode();if(!!m2.mul!=!!m.mul||n%2==0){m=m2;if(n%2==0){fill();nw.length=0}}paint(nw);mk();busy=false}
    else if(moved||(!m.mul&&th()<6.8?v>target:path.length>=5)){tries++;Snd.play('bad');g.classList.add('shake');setTimeout(()=>g.classList.remove('shake'),300);path=[];mark();live();if(tries==4)UI.toast('Thử bấm Gợi ý nhé!')}};
  window.addEventListener('pointerup',function f(){if(!r.isConnected||over)return window.removeEventListener('pointerup',f);up()});
  $('[data-h]',r).onclick=()=>{if(busy)return;Snd.play('tap');tip++;sol.slice(0,tip+1).forEach(i=>{const c=$$('.cell',g)[i];c.classList.remove('tip');void c.offsetWidth;c.classList.add('tip')})};
  if(!P.seen.link){P.seen.link=1;UI.modal(`${ic('link','xl')}<h2>Nối số</h2><p>Kéo ngón tay qua các ô cạnh nhau (chéo cũng được) để được đúng số trên bảng.</p><button class="btn" data-r="1">Chơi thôi</button>`)}
});

/* ---------- 5. Ếch nhảy tia số ---------- */
GAMES.frog.run=ctx=>new Promise(async res=>{
  const r=ctx.root,total=ctx.boss?9:7;let over=false,n=0,ok=0;
  r.innerHTML=`<div class="game"><div class="stage">${scene(2)}<div class="fig" style="left:50%;transform:translateX(-50%);bottom:4%" data-f>${G3.on?'':pet('echsen',2)}</div></div><div class="panel"></div></div>${topbar()}`;quitter(ctx,()=>{over=true;res(null)});const pn=$('.panel',r);let S3=G3.on?G3.simple($('.stage',r),$('.stage',r),2,'frog'):null;const F_=m=>{if(S3){S3.mood(m||'happy');if(m=='joy')S3.hop(1);else if(m)S3.hop(0)}else $('[data-f]',r).innerHTML=pet('echsen',2,{mood:m})};if(S3)G3.off2=()=>{S3=null;F_()};
  const mk=()=>{const t=clamp(P.m.th+(P.sk.gameLine?.o||0)+(ctx.shift||0)+Engine.run.boost,0,9.5);const o=(a,b,v,p,ex,x={})=>({a,b,v,p,ex,t,...x});const S=n=>`Đưa ếch đến số <b class="big">${n}</b>`;
    if(t<1){const m=t<.5?5:10,v=RI(1,m-1);return o(0,m,v,S(v),`Đếm từ 0: ${rng(0,v).join(', ')}.`,{tick:1,all:1,say:`Đưa ếch đến số ${v}`})}
    if(t<2.2){const m=t<1.6?10:20,a=RI(1,m-4),k=RI(1,Math.min(m-a,6)),bk=R(2)&&a>k;const v=bk?a-k:a+k;return o(0,m,v,`Ếch ở số <b>${a}</b>, nhảy ${bk?'lùi':'tới'} <b class="big">${k}</b> bước. Ếch đến đâu?`,`${a} ${bk?'−':'+'} ${k} = ${v}.`,{tick:1,all:m==10,from:a,say:`Ếch ở số ${a}, nhảy ${bk?'lùi':'tới'} ${k} bước. Ếch đến đâu?`})}
    if(t<3.4){const v=RI(3,97);return o(0,100,v,S(v),`${v} nằm giữa ${Math.floor(v/10)*10} và ${Math.floor(v/10)*10+10}. Số 50 ở chính giữa.`,{tick:10,say:`Đưa ếch đến số ${v}`})}
    if(t<4.4){if(R(2)){const v=RI(5,95)*10+RI(0,9);return o(0,1000,v,S(v),`Tia chia 10 phần, mỗi phần 100. ${v} gần ${Math.round(v/100)*100}.`,{tick:100})}const a=RI(12,60),b=RI(10,35);return o(0,100,a+b,`Đưa ếch đến <b class="big">${a} + ${b}</b>`,`${a} + ${b} = ${a+b}.`,{tick:10})}
    if(t<5.8){const b=RI(3,8),a=RI(1,b-1);return o(0,1,a/b,`Đưa ếch đến phân số ${big(fr(a,b))}`,`Chia đoạn từ 0 đến 1 thành ${b} phần bằng nhau, lấy ${a} phần.`,{tick:1/b,lab:x=>x==0?'0':x==1?'1':'',show:fr(a,b)})}
    if(t<6.8){if(R(2)){const v=RI(3,97)/100;return o(0,1,v,S(N(v)),`Tia chia 10 phần, mỗi phần 0,1. ${N(v)} gần ${N(Math.round(v*10)/10)}.`,{tick:.1})}const b=RI(2,5),a=RI(b+1,b*3-1);return o(0,3,a/b,`Đưa ếch đến ${big(fr(a,b))}`,`${fr(a,b)} = ${N(Math.round(a/b*100)/100)}, ở giữa ${Math.floor(a/b)} và ${Math.ceil(a/b)}.`,{tick:1,show:fr(a,b)})}
    if(t<8){const a=RI(-9,9),b=RI(-9,9),v=a+b;if(Math.abs(v)>10||R(3)==0){const x=RI(-9,-1);return o(-10,10,x,S(N(x)),`Số âm nằm bên trái số 0, cách 0 đúng ${-x} đơn vị.`,{tick:1,five:1})}return o(-10,10,v,`Đưa ếch đến ${big(`${N(a)} + ${b<0?`(${N(b)})`:b}`)}`,`${N(a)} + (${N(b)}) = ${N(v)}.`,{tick:1,five:1})}
    const q=RI(2,60);if(R(2)&&!Number.isInteger(Math.sqrt(q)))return o(0,8,Math.sqrt(q),`Đưa ếch đến ${big(`√${q}`)}`,`${Math.floor(Math.sqrt(q))}² = ${Math.floor(Math.sqrt(q))**2} và ${Math.ceil(Math.sqrt(q))}² = ${Math.ceil(Math.sqrt(q))**2}, nên √${q} ≈ ${N(Math.round(Math.sqrt(q)*10)/10)}.`,{tick:1,show:`√${q}`});const p=pick([15,35,45,65,85,12.5,62.5]);return o(0,80,p*.8,`Đưa ếch đến ${big(`${N(p)}% của 80`)}`,`80 × ${N(p)} : 100 = ${N(p*.8)}.`,{tick:10})};
  while(n<total&&!over){const q=mk(),W=640,x=v=>40+(v-q.a)/(q.b-q.a)*(W-80);let pos=q.from??q.a;
    const lab=v=>q.lab?q.lab(Math.round(v*1e6)/1e6):N(Math.round(v*1000)/1000);let tk='';const cnt=Math.round((q.b-q.a)/q.tick);for(let i=0;i<=cnt;i++){const v=q.a+i*q.tick,mj=q.all||cnt<=10||i%5==0;tk+=`<line x1="${x(v)}" x2="${x(v)}" y1="${mj?88:93}" y2="${mj?112:107}" stroke="#17323a" stroke-width="${mj?4:2.5}"/>${mj?`<text x="${x(v)}" y="142" text-anchor="middle" font-size="${cnt>10&&!q.five?20:24}" font-weight="800" fill="#17323a">${lab(v)}</text>`:''}`}
    pn.innerHTML=`<div class="q"><div class="qp">${q.p}</div><svg class="nl" viewBox="0 0 ${W} 170" role="slider" tabindex="0" aria-label="Tia số" aria-valuemin="${q.a}" aria-valuemax="${q.b}"><rect x="10" y="84" width="${W-20}" height="32" rx="16" fill="#9fdbe8"/><line x1="24" x2="${W-24}" y1="100" y2="100" stroke="#17323a" stroke-width="5" stroke-linecap="round"/>${tk}<g data-an></g><g data-fr>${'<ellipse cx="0" cy="98" rx="26" ry="9" fill="#3f9e6b"/><use href="#i-frog" x="-29" y="38" width="58" height="58"/>'}</g></svg><div data-ex style="width:100%"></div><button class="btn" data-go>Nhảy vào đây!</button></div>`;if(q.say&&young())Voice.say(q.say,'vi');
    const sv=$('.nl',pn),fg=$('[data-fr]',pn);const put=()=>{fg.setAttribute('transform',`translate(${x(pos)} 0)`);sv.setAttribute('aria-valuenow',pos)};put();let moved=false,lock=false;
    const set=e=>{if(lock)return;const b=sv.getBoundingClientRect(),px=(e.clientX-b.left)/b.width*W;let v=clamp(q.a+(px-40)/(W-80)*(q.b-q.a),q.a,q.b);if(q.tick==1&&(q.all||q.b==20||q.five))v=Math.round(v);pos=v;moved=true;put()};
    sv.onpointerdown=e=>{capt(sv,e);set(e);Snd.play('jump')};sv.onpointermove=e=>{if(e.buttons)set(e)};sv.onkeydown=e=>{const d=(e.key=='ArrowRight')-(e.key=='ArrowLeft');if(d&&!lock){e.preventDefault();pos=clamp(pos+d*(q.tick==1?1:(q.b-q.a)/100),q.a,q.b);moved=true;put()}};
    await new Promise(z=>{$('[data-go]',pn).onclick=async()=>{if(!moved){UI.toast('Kéo ếch trên tia số trước nhé!');return}if(lock)return;lock=true;const er=Math.abs(pos-q.v)/(q.b-q.a),disc=q.tick==1&&(q.all||q.b==20||q.five),good=disc?er<1e-6:er<=.045,near=!disc&&er<=.09;n++;const s=good?1:near?.35:0;if(good)ok++;Snd.play(good?'ok':near?'star':'bad',n);if(good)UI.burst($('.fig',r),'#ffc93c',18);F_(good?'joy':s?'happy':'hurt');
      $('[data-an]',pn).innerHTML=`<path d="M${x(q.v)} 78L${x(q.v)-11} 56H${x(q.v)+11}Z" fill="#3fb35d" stroke="#17323a" stroke-width="2.5"/>`;$('[data-ex]',pn).innerHTML=`<div class="exp"><div>${good?(er<.012?'Chính xác tuyệt đối! ':'Rất chuẩn! '):near?'Gần lắm rồi! ':'Vị trí đúng ở mũi tên xanh. '}${q.ex}</div></div>`;Engine.record('gameLine',clamp(q.t,.5,8.5),s,0,{guess:.1,noRetry:1,w:.7});if(!good)ctx.log.push({p:q.p,a:q.show||N(Math.round(q.v*100)/100),ex:q.ex});setProg(r,n/total);const g=$('[data-go]',pn);g.textContent='Tiếp tục';g.onclick=()=>{Snd.play('tap');z()};if(good&&!young())setTimeout(()=>lock&&z(),2300)}});
    if(!over)F_()}
  if(!over){over=true;res({ok,n})}
});

/* ---------- 6. Ghép chữ ---------- */
GAMES.build.run=ctx=>new Promise(async res=>{
  const r=ctx.root,total=ctx.boss?7:6;let over=false,n=0,ok=0;const used=[];
  r.innerHTML=`<div class="game"><div class="stage">${scene(ctx.world)}<div data-pic style="position:absolute;inset:64px 0 26px;display:grid;place-items:center"></div></div><div class="panel"></div></div>${topbar()}`;quitter(ctx,()=>{over=true;res(null)});const pn=$('.panel',r),pc=$('[data-pic]',r);
  while(n<total&&!over){const t=clamp(P.e.th+(P.sk.gameSpell?.o||0)+(ctx.shift||0)+Engine.run.boost,0,8);let x;
    if(t>2.4&&R(5)<2)x=pick(WORDS2.filter(v=>/^[a-z]+$/.test(v.w)&&v.lv<=t+.6&&v.lv>=t-2.4&&v.w.length<(t<3?7:14)&&!used.includes(v.w)))||null;if(!x&&t>4.2&&R(2))x=pick(VOCAB_RAW.filter(v=>v.lv<=t+.4&&v.lv>=t-2.6&&!used.includes(v.w)))||null;
    if(!x)x=Words.pick(WORDS_RAW.filter(w=>!used.includes(w.w)&&/^[a-z ]+$/.test(w.w)&&w.w.length<=(t<1?3:t<1.6?4:t<2.4?5:t<3.4?7:14)&&w.lv<=t*.8+.8&&w.lv>=t*.8-2.6),t)||pick(WORDS_RAW);
    used.push(x.w);const W=x.w.toLowerCase(),let_=[...W].filter(c=>c!=' '),extra=t<1.4?0:t<2.8?1:t<4.4?2:3,tl=shuffle([...let_,...shuffle([...'aeioulnrstmp'].filter(c=>!let_.includes(c))).slice(0,extra)]);const pre=t<.9&&W.length>2?1:0;
    pc.innerHTML=`<div style="background:#fff8e6;border-radius:30px;padding:12px 26px;text-align:center;box-shadow:0 6px 0 #0003;max-width:88%">${x.pic?pic(x,'xl'):!x.ex?'':`<div class="en" style="font-size:19px">${x.ex.replace('___','<u>&nbsp;?&nbsp;</u>')}</div>`}<div class="d" style="font-size:22px;font-weight:800">${x.vi}</div></div>`;
    pn.innerHTML=`<div class="q">${Voice.can(x.w)?`<button class="spk" data-say="${x.w}" aria-label="Nghe">${UI.i.spk}</button>`:''}<div class="slots">${[...W].map(c=>c==' '?'<span style="width:16px"></span>':'<div class="slot"></div>').join('')}</div><div class="lets">${tl.map((c,i)=>`<button class="tile" data-i="${i}">${c}</button>`).join('')}</div></div>`;if(n==0&&young()){Voice.say('Xếp chữ cái thành từ','vi');setTimeout(()=>!over&&Voice.say(x.w),2200)}else Voice.say(x.w);
    let i=0,bad=0,run=0;const sl=$$('.slot',pn),put=(b)=>{sl[i].textContent=let_[i];sl[i].classList.add('f');b.classList.add('used');i++;run=0;$$('.glow',pn).forEach(e=>e.classList.remove('glow'))};const find=()=>$$('.lets .tile',pn).find(b=>!b.classList.contains('used')&&b.textContent==let_[i]);if(pre)put(find());
    await new Promise(z=>{const tap=b=>{if(!b||b.classList.contains('used')||i>=let_.length)return;if(b.textContent==let_[i]){put(b);Snd.play('pop',i);if(i>=let_.length)z()}else{bad++;run++;Snd.play('bad');b.classList.remove('no');void b.offsetWidth;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),400);if(run>=2)find()?.classList.add('glow')}};$('.lets',pn).onclick=e=>tap(e.target.closest('.tile'));const kd=e=>{if(!r.isConnected||over||i>=let_.length||!pn.contains(sl[0]))return document.removeEventListener('keydown',kd);if($('#modal').classList.contains('on'))return;if(/^[a-z]$/i.test(e.key))tap($$('.lets .tile',pn).find(b=>!b.classList.contains('used')&&b.textContent==e.key.toLowerCase())||$$('.lets .tile:not(.used)',pn)[0])};document.addEventListener('keydown',kd)});
    if(over)return;const s=bad==0?1:bad<=1?.35:0;Engine.record('gameSpell',clamp(t,.8,8),s,0,{guess:.05,noRetry:1,w:.7});Words.hit(x.w,s==1);n++;if(bad<=1)ok++;else ctx.log.push({p:x.vi,a:`<span class="en">${x.w}</span>`,ex:'Đọc to và viết lại một lần nhé.'});Snd.play('ok',n);UI.burst(pc,'#ffc93c',16);setProg(r,n/total);$('.lets',pn).innerHTML=`<h3>${s==1?pick(PRAISE):'Được rồi!'} <span class="en">${x.w}</span> = ${x.vi}</h3>`;Voice.say(x.w);await sleep(1500)}
  if(!over){over=true;res({ok,n})}
});

/* ---------- 7. Tàu câu ---------- */
GAMES.train.run=ctx=>new Promise(async res=>{
  const r=ctx.root,total=ctx.boss?6:5;let over=false,n=0,ok=0;const used=[];
  r.innerHTML=`<div class="game"><div class="stage">${scene(ctx.world)}<div style="position:absolute;inset:64px 0 24px;display:flex;align-items:flex-end;justify-content:center;gap:4px"><span data-tr style="display:flex;align-items:flex-end;transition:transform 1s ease-in">${ic('locomotive','xl')}</span></div></div><div class="panel"></div></div>${topbar()}`;quitter(ctx,()=>{over=true;res(null)});const pn=$('.panel',r),tr=$('[data-tr]',r);let S3=G3.on?G3.simple($('.stage',r),$('.stage',r),ctx.world,'train'):null;if(S3)G3.off2=()=>{S3=null};
  while(n<total&&!over){const t=clamp(P.e.th+(P.sk.gameOrder?.o||0)+(ctx.shift||0)+Engine.run.boost,1.4,9.8);let L=SENT_RAW.filter(s=>s.lv<=t+.4&&!used.includes(s.s)).sort((a,b)=>b.lv-a.lv).slice(0,7);if(!L.length)L=SENT_RAW.slice(0,6);const s=pick(L);used.push(s.s);const w=s.s.split(' ');let mix_;do mix_=shuffle(w.map((x,i)=>({x,i})));while(mix_.every((o,i)=>o.i==i));const hard=t>4.6;const sh=x=>hard?x.replace(/[.?!,]$/,'').replace(/^(?!I\b|I'|Da|Nang|Japanese)([A-Z])/,c=>c.toLowerCase()):x;
    if(S3){if(n)S3.back();S3.mood('happy')}else{tr.style.transition='none';tr.style.transform='';}if(!S3)tr.innerHTML=ic('locomotive','xl')+pet(P.team[0],1).replace('class="pet','style="width:92px" class="pet');
    pn.innerHTML=`<div class="q"><div class="qp">${esc(s.vi)}</div><div class="train"></div><div class="lets w"></div><div class="row center"><button class="btn w sm" data-u>Xóa hết</button><button class="btn" data-go disabled>Khởi hành</button></div><div data-ex style="width:100%"></div></div>`;
    let put=[],fails=0;const T=$('.train',pn),B=$('.lets',pn),G=$('[data-go]',pn);
    const dr=(res_)=>{T.innerHTML=put.map((k,j)=>`<button class="wag ${res_?(sh(mix_[k].x)==sh(w[j])?'g':'r'):''}" data-w="${j}">${esc(sh(mix_[k].x))}</button>`).join('')||'<span style="color:var(--mut)">Chạm từ để nối toa tàu</span>';B.innerHTML=mix_.map((o,k)=>`<button class="tile ${put.includes(k)?'used':''}" data-k="${k}">${esc(sh(o.x))}</button>`).join('');G.disabled=put.length<w.length;G.classList.toggle('dis',G.disabled)};dr();
    await new Promise(z=>{B.onclick=e=>{const b=e.target.closest('.tile');if(b&&!b.classList.contains('used')){put.push(+b.dataset.k);Snd.play('pop',put.length);Voice.say(sh(mix_[+b.dataset.k].x).replace(/[.?!,]$/,''));dr()}};T.onclick=e=>{const b=e.target.closest('.wag');if(b){put.splice(+b.dataset.w,1);Snd.play('tap');dr()}};$('[data-u]',pn).onclick=()=>{put=[];Snd.play('tap');dr()};
      let fin=false;G.onclick=async()=>{if(fin)return;const made=put.map(k=>sh(mix_[k].x)).join(' '),nz=x=>x.toLowerCase().replace(/[.?!,]/g,''),good=[s.s,...s.alts].some(z=>nz(z)==nz(made));if(good&&nz(made)!=nz(s.s))w.splice(0,w.length,...put.map(k=>mix_[k].x));if(good){fin=true;const sc=fails==0?1:fails==1?.35:0;Engine.record('gameOrder',t,sc,0,{guess:.05,noRetry:1,w:.8});n++;if(fails<=1)ok++;dr(1);Snd.play('ok',n);setProg(r,n/total);Voice.say(s.s);if(S3){S3.mood('joy');S3.go()}else{tr.style.transition='';tr.style.transform='translateX(120vw)'}$('[data-ex]',pn).innerHTML=`<div class="exp"><b class="en">${esc(s.s)}</b></div>`;B.innerHTML='';$('[data-u]',pn).remove();G.style.display='none';await sleep(Voice.can(s.s)?2600:1600);z()}
        else{fails++;Snd.play('bad');dr(1);if(fails>=2){$('[data-ex]',pn).innerHTML=`<div class="exp hint">Câu đúng: <b class="en">${esc(s.s)}</b><br>Xếp lại một lần cho nhớ nhé.</div>`;if(fails==2)ctx.log.push({p:esc(s.vi),a:`<span class="en">${esc(s.s)}</span>`,ex:'Để ý vị trí của chủ ngữ và động từ.'})}else $('[data-ex]',pn).innerHTML=`<div class="exp hint">Toa xanh đã đúng chỗ. Sắp lại các toa đỏ nhé!</div>`}}});
  }
  if(!over){over=true;res({ok,n})}
});

/* ---------- 8. Lật thẻ ---------- */
GAMES.memory.run=ctx=>new Promise(async res=>{
  const r=ctx.root,sub=ctx.sub||gsub(ctx)||(R(2)?'m':'e'),k=young()?(P.age<5?4:6):ctx.boss?10:8;let over=false;let prs=[];
  if(sub=='e'){const t=P.e.th;const L=t>2.8&&R(2)?shuffle([...VOCAB_RAW,...WORDS2].filter(v=>v.lv<=t+.5&&v.lv>=t-2.5&&v.w.length<12)).slice(0,k).map(x=>({a:x.w,b:x.vi.split(' hoặc ')[0],w:x.w,vi:x.vi})):[];const src=wpool(t);while(L.length<k){const x=Words.pick(src.filter(y=>!L.some(z=>z.w==y.w||z.vi==y.vi)),t)||pick(WORDS_RAW);if(L.some(z=>z.w==x.w))continue;L.push({a:x.w,b:pic(x),w:x.w,vi:x.vi})}prs=L}
  else if(P.m.th<1.3){prs=shuffle(rng(1,9)).slice(0,k).map(v=>({a:`<span class="numpic">${v}</span>`,b:`<span class="objs" style="--per:3;gap:1px">${ic(OBJ[v%10]).replace('class="ic','style="width:23px;height:23px" class="ic').repeat(v)}</span>`}))}
  else{const ids=['add10','sub10','add20','sub20','mul','div','add100','sub100','dadd','dmul','intadd','intmul','pow','sqrt'];const seen=new Set();for(let i=0;i<300&&prs.length<k;i++){const c=Engine.choose({sub:'m',filter:s=>ids.includes(s.id),shift:-.3});const q=c.sk.gen(c.d);if(!q||q.html||seen.has(q.a)||strip(q.p).length>26)continue;seen.add(q.a);prs.push({a:q.p.replace(' = ?','').replace(/class="big"/g,''),b:q.a})}}
  const cs=shuffle(prs.flatMap((p,i)=>[{i,h:p.a,en:sub=='e',w:p.w},{i,h:p.b}])),NC=()=>innerWidth>innerHeight?{8:4,12:6,16:8,20:10}[cs.length]||6:cs.length>8||innerWidth>600?4:cs.length==8?4:2,cols=NC();
  r.innerHTML=`<div class="game full" style="background:var(--cream)">${G3.on?scene(ctx.world||0):''}<div style="display:flex;padding:74px 12px 16px;height:100%;overflow:auto"><div class="mem" style="--n:${cols}">${cs.map((c,i)=>`<button class="mc" data-i="${i}" aria-label="Thẻ ${i+1}">${ic('star','bk')}</button>`).join('')}</div></div></div>${topbar()}`;
  const fit=()=>{const m=$('.mem',r);if(!m||over)return removeEventListener('resize',fit);const c=NC();m.style.setProperty('--n',c);m.style.width=`min(100%,${Math.round((innerHeight-100)/Math.ceil(cs.length/c)*.86*c)}px)`};fit();addEventListener('resize',fit);quitter(ctx,()=>{over=true;res(null)});let op=[],found=0,flips=0,lock=false;const seenAt={},E=$$('.mc',r);let ok=0,mist={};
  const face=(i,f)=>{E[i].className='mc'+(f?' f':'')+(f&&cs[i].en?' en':'');E[i].innerHTML=f?cs[i].h:ic('star','bk');const tx=strip(cs[i].h).trim(),l=Math.max(...tx.split(' ').map(z=>z.length),tx.length/2.6);E[i].style.fontSize=f&&l>5?`min(25px,calc((100vw - 60px)/${NC()}*${(1.5/l).toFixed(3)}))`:'';E[i].setAttribute('aria-label',f?strip(cs[i].h).trim()||'Hình':'Thẻ '+(i+1))};
  E.forEach((_,i)=>face(i,1));lock=true;UI.toast('Nhớ vị trí các thẻ nhé!');await sleep(young()?3200:2200);if(over)return;E.forEach((_,i)=>face(i,0));lock=false;
  $('.mem',r).onclick=async e=>{const b=e.target.closest('.mc');if(!b||lock||over)return;const i=+b.dataset.i;if(op.includes(i)||b.classList.contains('ok'))return;face(i,1);Snd.play('pop',op.length);if(cs[i].en)Voice.say(cs[i].w);op.push(i);if(op.length<2)return;lock=true;const[x,y]=op;op=[];flips++;
    if(cs[x].i==cs[y].i){await sleep(260);[x,y].forEach(j=>E[j].classList.add('ok'));Snd.play('ok',found);UI.burst(E[y],'#3fb35d',8);found++;const m=mist[cs[x].i]||0;if(m<=2)ok++;const p=prs[cs[x].i];if(p.w)Words.hit(p.w,m<=2);if(p.vi)UI.toast(`${p.w} = ${p.vi}`);setProg(r,found/prs.length);if(found==prs.length){over=true;const id=sub=='e'?'gameMem':'gameRule';Engine.record(id,clamp(P[sub].th,SK[id].lo,SK[id].hi),ok>=prs.length*.7?1:.35,0,{guess:.3,noRetry:1,w:.35});await sleep(900);return res({ok,n:prs.length})}lock=false}
    else{mist[cs[x].i]=(mist[cs[x].i]||0)+(seenAt[x]?1:0);mist[cs[y].i]=(mist[cs[y].i]||0)+(seenAt[y]?1:0);seenAt[x]=seenAt[y]=1;await sleep(young()?1300:900);if(over)return;face(x,0);face(y,0);lock=false}};
});
