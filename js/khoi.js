/* ===== THẾ GIỚI KHỐI: nhân vật, xe, khung chơi chung cho các trò cảm giác mạnh ===== */
const KSK={
  bong:{n:'Cầu thủ',c:'#e23b3b',p:'#ffffff',s:'#f3c79a',h:'#2a1d18',cost:0},
  robo:{n:'Rô-bốt',c:'#5b6b84',p:'#39465c',s:'#aebdd1',h:'#39465c',cost:0},
  ninja:{n:'Ninja',c:'#23283a',p:'#23283a',s:'#f3c79a',h:'#23283a',cost:0},
  hong:{n:'Cô bé tóc hồng',c:'#ff7fb0',p:'#7a55c9',s:'#f7d2ae',h:'#ff9ec6',cost:0,g:1},
  sieu:{n:'Siêu anh hùng',c:'#2563d9',p:'#2563d9',s:'#f3c79a',h:'#3a2418',cost:150},
  canh:{n:'Cảnh sát',c:'#2f66b0',p:'#1f2f52',s:'#e8b98c',h:'#1f2f52',cost:200},
  khung:{n:'Khủng long',c:'#35b45a',p:'#2a9149',s:'#35b45a',h:'#2a9149',cost:250},
  vutru:{n:'Phi hành gia',c:'#f2f5fa',p:'#dfe6ef',s:'#f3c79a',h:'#f2f5fa',cost:300},
  hiep:{n:'Hiệp sĩ',c:'#9aa8bd',p:'#5a6780',s:'#9aa8bd',h:'#9aa8bd',cost:350},
  vang:{n:'Người vàng',c:'#ffc93c',p:'#f0a81e',s:'#ffd968',h:'#ffc93c',cost:800}};
const KCAR={
  do:{n:'Tia chớp đỏ',c:'#e5322d',d:'#ffffff',cost:0},
  xanh:{n:'Sóng xanh',c:'#1f7ae0',d:'#ffd23c',cost:0},
  cs:{n:'Xe cảnh sát',c:'#f2f5fa',d:'#1d2b4f',cost:200},
  dia:{n:'Xe địa hình',c:'#f08a1e',d:'#2b2f3a',cost:250},
  tl:{n:'Xe tương lai',c:'#7b3ff2',d:'#35f0e0',cost:400},
  rong:{n:'Xe rồng lửa',c:'#22262f',d:'#ff6a1e',cost:600}};
const kP=()=>{const k=P.k&&typeof P.k=='object'?P.k:(P.k={});k.sk=k.sk||{};k.ca=k.ca||{};if(!KSK[k.s])k.s=P.g==1?'hong':['bong','robo','ninja'][(P.hero>0?P.hero:0)%3];if(!KCAR[k.c])k.c='do';return k};
const KB=(c,x,y,z,a,b,d,gl=0,r=[0,0,0])=>m('b',c,[x,y,z],[a,b,d],r,gl),KR=(c,x,y,z,a,b,d,gl=0,r=[0,0,0])=>m('rb',c,[x,y,z],[a,b,d],r,gl);
/* nhân vật khối: chân đứng ở y=0, nhìn về +z */
function kman(id='bong'){const s=KSK[id]||KSK.bong,A=new Actor('#161b28');A.ow=.02;const D='#141a28',T=new THREE.Group();T.position.y=.56;A.b.add(T);A.T=T;const dk=mix(s.c,'#000000',.22);
  const bd=[KR(s.c,0,.33,0,.66,.68,.38),KB(dk,0,.03,0,.64,.09,.385)];
  if(id=='bong')bd.push(KB('#ffffff',0,.36,.196,.2,.3,.02),KB('#ffffff',0,.36,-.196,.28,.34,.02));
  if(id=='robo')bd.push(KR('#22e0ff',0,.38,.19,.24,.24,.05,1.7),KB('#ffcf3a',-.22,.15,.19,.08,.08,.04,1.4),KB('#ff5a4a',.22,.15,.19,.08,.08,.04,1.4));
  if(id=='ninja')bd.push(KB('#d8323a',0,.12,0,.68,.1,.4),KB('#d8323a',.14,-.03,.2,.1,.24,.03),KB('#c9d3e2',-.12,.55,-.24,.06,.9,.05,.8,[0,0,.6]));
  if(id=='hong')bd.push(m('c','#ff7fb0',[0,-.2,0],[.5,.36,.36]),KB('#ffffff',0,.6,.18,.24,.08,.05));
  if(id=='sieu')bd.push(KB('#ffd23c',0,.40,.196,.26,.2,.02,.6),KB('#e5322d',0,.12,-.215,.6,1.1,.04),KB('#ffd23c',0,.03,.01,.66,.08,.4,.5));
  if(id=='canh')bd.push(KB('#ffd23c',-.18,.46,.196,.11,.12,.02,.9),KB('#111827',0,.05,0,.68,.1,.4),KB('#ffd23c',0,.05,.2,.12,.09,.02,.9),KB('#e8eef7',0,.42,.195,.06,.4,.015));
  if(id=='khung')bd.push(KR('#c9f2b0',0,.32,.13,.42,.5,.2),...[0,1,2].map(i=>m('c','#ffb02e',[0,.62-i*.26,-.2],[.1,.24,.1],[-1.4,0,0])),m('c','#2a9149',[0,.06,-.2],[.16,.6,.16],[-1.9,0,0]));
  if(id=='vutru')bd.push(KR('#c7d1de',0,.36,-.28,.5,.6,.24),KB('#e5322d',-.12,.4,.196,.1,.1,.02,1),KB('#2f8fe0',.1,.4,.196,.16,.1,.02,1.2));
  if(id=='hiep')bd.push(KB('#e5322d',0,.36,.196,.12,.4,.02),KB('#e5322d',0,.42,.198,.34,.11,.02));
  A.part(bd,T);
  const arm=x=>A.part([KR(id=='vutru'||id=='hiep'?s.c:s.c,0,-.12,0,.24,.36,.28),KR(id=='robo'?'#22e0ff':s.s,0,-.36,0,.22,.24,.26)],T,{p:[x,.56,0]});A.aL=arm(-.46);A.aR=arm(.46);
  const leg=x=>A.part([KR(s.p,0,-.18,0,.29,.46,.32),KR(id=='bong'?D:mix(s.p,'#000000',.35),0,-.46,.04,.30,.18,.42)],A.b,{p:[x,.56,0]});A.lL=leg(-.165);A.lR=leg(.165);
  const H=new THREE.Group();H.position.set(0,.70,0);T.add(H);A.H=H;const hd=[KR(s.s,0,.28,0,.62,.58,.56)];
  if(id=='bong')hd.push(KR(s.h,0,.54,-.03,.66,.18,.62),KR(s.h,0,.36,-.27,.64,.36,.12));
  if(id=='robo')hd.push(KB('#22303f',0,.3,.28,.5,.26,.03),m('y','#39465c',[0,.56,0],[.03,.22,.03]),m('s','#ff5a4a',[0,.82,0],.08,[0,0,0],1.6,10),KB('#39465c',-.34,.28,0,.08,.2,.2),KB('#39465c',.34,.28,0,.08,.2,.2));
  if(id=='ninja')hd.push(KR('#23283a',0,.30,-.02,.66,.62,.58),KB('#f3c79a',0,.32,.275,.5,.17,.03),KB('#d8323a',0,.46,0,.68,.09,.62),KB('#d8323a',.16,.42,-.42,.08,.05,.3,0,[.4,.3,0]));
  if(id=='hong')hd.push(KR(s.h,0,.54,-.03,.68,.2,.62),KR(s.h,0,.24,-.27,.66,.66,.14),KR(s.h,-.40,.14,-.05,.16,.46,.2),KR(s.h,.40,.14,-.05,.16,.46,.2),KB('#ffd23c',.2,.66,.12,.18,.1,.08,.8));
  if(id=='sieu')hd.push(KR(s.h,0,.54,-.03,.66,.18,.62),KR(s.h,0,.36,-.27,.64,.36,.12),KB('#e5322d',0,.33,.278,.56,.16,.02),KR(s.h,.12,.63,.2,.2,.1,.2));
  if(id=='canh')hd.push(KR(s.h,0,.60,0,.7,.2,.66),KB('#111827',0,.50,.32,.56,.05,.2,.6),KB('#ffd23c',0,.6,.335,.13,.12,.03,1));
  if(id=='khung')hd.push(KR('#35b45a',0,.18,.34,.46,.28,.34),KR('#c9f2b0',0,.06,.34,.42,.1,.34),...[-.14,0,.14].map(x=>KB('#ffffff',x,.10,.52,.06,.08,.03)),...[0,1].map(i=>m('c','#ffb02e',[0,.58,-.02-i*.24],[.1,.2,.1])));
  if(id=='vutru')hd.push(KR('#f2f5fa',0,.30,-.04,.8,.76,.70),KR('#16233f',0,.30,.29,.58,.42,.09,.9));
  if(id=='hiep')hd.push(KR('#b9c5d6',0,.32,0,.70,.68,.64,.7),KB('#1b2233',0,.34,.32,.48,.09,.03),KB('#1b2233',0,.18,.32,.05,.24,.03),KB('#e5322d',0,.74,-.06,.1,.24,.5));
  if(id=='vang')hd.push(m('y','#fff0a8',[0,.56,0],[.28,.1,.28],[0,0,0],1),...rng(0,4).map(i=>m('c','#fff0a8',[Math.sin(i*1.257)*.24,.64,Math.cos(i*1.257)*.24],[.08,.2,.08],[0,0,0],1)));
  A.part(hd,H);const cy=id=='robo'?'#35f0e0':id=='vutru'?'#8fe0ff':D,z=id=='khung'?.29:id=='vutru'?.345:id=='robo'?.30:.295,gl=id=='robo'||id=='vutru'?1.7:.2,ey=id=='khung'?.40:.33;
  if(id!='hiep'){A.face('happy',[-1,1].flatMap(q=>[KB(cy,q*.13,ey,z,.085,.13,.02,gl),KB('#ffffff',q*.13-.018,ey+.035,z+.012,.03,.035,.01,1.8)]),H);A.face('joy',[-1,1].flatMap(q=>[m('ta',cy,[q*.13,ey-.02,z],[.06,.07,.3],[0,0,0],gl,.3)]),H);A.face('hurt',[-1,1].flatMap(q=>[KB(cy,q*.13,ey,z,.13,.035,.02,gl,[0,0,.7]),KB(cy,q*.13,ey,z,.13,.035,.02,gl,[0,0,-.7])]),H);
    if(!['khung','ninja','vutru'].includes(id)){A.face('happy',[m('ta',cy,[0,.17,z],[.09,.06,.3],[3.14,0,0],gl,.26)],H);A.face('joy',[KR(cy,0,.13,z-.02,.2,.12,.06,gl)],H);A.face('hurt',[KB(cy,0,.13,z,.14,.035,.02,gl)],H)}}
  A.wk=0;A.air=0;A.cy=0;A.idle=(t,dt)=>{A.cy+=dt*(4+A.wk*10);const q=Math.sin(A.cy)*A.wk*1.05;A.lL.rotation.x=q;A.lR.rotation.x=-q;A.aL.rotation.set(-q,0,-.06);A.aR.rotation.set(q,0,.06);T.rotation.x=A.wk*.10;A.b.position.y=Math.abs(Math.cos(A.cy))*.06*A.wk;H.rotation.y=(1-A.wk)*Math.sin(t*.8)*.25;
    if(A.air){A.lL.rotation.x=.7;A.lR.rotation.x=-.5;A.aL.rotation.set(-2.7,0,-.25);A.aR.rotation.set(-2.7,0,.25)}
    if(A.sit){A.lL.rotation.x=A.lR.rotation.x=-1.4;A.aL.rotation.set(-1.2,0,.1);A.aR.rotation.set(-1.2,0,-.1)}
    if(A.sl){A.b.rotation.x=-1.25;A.b.position.y=.2;A.aL.rotation.x=A.aR.rotation.x=-2.8}
    if(A.md=='joy'&&!A.air&&!A.sit&&A.wk<.3){A.aL.rotation.set(-2.9,0,-.3+Math.sin(t*13)*.25);A.aR.rotation.set(-2.9,0,.3-Math.sin(t*13)*.25);A.b.position.y=Math.abs(Math.sin(t*7))*.16}};
  A.mood('happy');return A}
/* xe: đầu xe hướng về -z */
function kcar(id='do'){const s=KCAR[id]||KCAR.do,A=new Actor('#10141f');A.ow=.022;const c=s.c,d=s.d,k='#151a26',g='#8fd6ff',B=[];const up=id=='dia'?.18:0;
  B.push(KR(c,0,.40+up,0,1.16,.34,2.3,.35),KR(c,0,.46+up,-.62,1.06,.24,1.0,.35),KB(k,0,.24+up,0,1.1,.12,2.1),KB(d,0,.585+up,-.66,.26,.02,.92,.2),KB(d,0,.582+up,.95,.26,.02,.36,.2));
  if(id!='tl')B.push(KR(k,0,.72+up,.16,.90,.36,.96,.2),KR(g,0,.74+up,-.30,.80,.24,.08,1.1,[-.5,0,0]),KB(g,-.455,.74+up,.14,.02,.2,.6,1),KB(g,.455,.74+up,.14,.02,.2,.6,1),KR(c,0,.90+up,.2,.84,.08,.72,.35));
  else B.push(m('s',g,[0,.60,.1],[.46,.40,.78],[0,0,0],1,18),KB(d,-.59,.40,0,.03,.07,2.0,1.8),KB(d,.59,.40,0,.03,.07,2.0,1.8));
  B.push(KB('#fff6c9',-.40,.44+up,-1.15,.24,.12,.04,1.8),KB('#fff6c9',.40,.44+up,-1.15,.24,.12,.04,1.8),KB('#ff3b30',-.40,.46+up,1.15,.26,.1,.04,1.6),KB('#ff3b30',.40,.46+up,1.15,.26,.1,.04,1.6));
  if(id=='do'||id=='xanh'||id=='rong'||id=='tl')B.push(KB(k,-.38,.72,1.02,.06,.26,.08),KB(k,.38,.72,1.02,.06,.26,.08),KR(id=='rong'?d:c,0,.88,1.04,1.24,.07,.30,.4));
  if(id=='cs')B.push(KB(d,-.585,.40,0,.02,.22,1.2),KB(d,.585,.40,0,.02,.22,1.2),KB('#ff3b30',-.2,1.0,.2,.3,.12,.18,1.8),KB('#2f7dff',.2,1.0,.2,.3,.12,.18,1.8));
  if(id=='dia')B.push(KB(k,0,.62,-1.24,1.0,.10,.08),KB(k,0,.42,-1.24,1.0,.10,.08),KB('#fff6c9',-.22,1.18,-.1,.2,.12,.1,1.8),KB('#fff6c9',.22,1.18,-.1,.2,.12,.1,1.8),m('y',k,[0,.62,1.2],[.36,.2,.36],[1.57,0,0]));
  if(id=='rong')B.push(...mir([m('c',d,[.42,.62,-.9],[.1,.36,.1],[-.7,0,-.3],.4),KB(d,.585,.42,.1,.02,.10,1.5,1.3),KB('#ffe14a',.30,.52,-1.13,.2,.06,.05,1.9,[0,0,-.4])]),...[0,1,2].map(i=>m('c',d,[0,.94,.0+i*.26],[.09,.24,.09],[.3,0,0],.5)));
  A.part(B,A.b);A.wh=[];const R_=id=='dia'?.36:.27;for(const x of[-.56,.56])for(const z of[-.74,.76]){const w=A.part([m('y','#11151f',[-.12,0,0],[R_,.24,R_],[0,0,-1.571]),m('y','#d6deea',[x<0?-.135:.03,0,0],[R_*.55,.1,R_*.55],[0,0,-1.571],.8),KB('#11151f',x<0?-.14:.14,0,0,.02,R_*.9,.06),KB('#11151f',x<0?-.14:.14,0,0,.02,.06,R_*.9)],A.b,{p:[x,R_,z]});A.wh.push(w)}
  A.spin=0;A.st=0;A.idle=(t,dt)=>{A.wh.forEach((w,i)=>{w.rotation.order='YXZ';w.rotation.x-=A.spin*dt;w.rotation.y=i%2==0?A.st*.4:0});A.b.rotation.z=A.st*.05;A.b.position.y=A.spin>1?Math.sin(t*38)*.008:0};A.mood('happy');return A}
/* khủng long khối đuổi theo */
function kdino(){const A=new Actor('#1a1220');A.ow=.03;const c='#c43a3a',l='#ffcf8a',k='#8a1f2c',T=new THREE.Group();T.position.y=1.25;A.b.add(T);
  A.part([KR(c,0,.55,-.1,1.5,1.5,1.7),KR(l,0,.42,.55,1.1,1.1,.5),...[0,1,2,3].map(i=>m('c','#ffb02e',[0,1.35-i*.12,.2-i*.42],[.2,.42,.2],[-.4-i*.2,0,0])),KR(c,0,.25,-1.2,1.0,.8,1.0),KR(c,0,.2,-1.9,.6,.5,.9),KR(c,0,.2,-2.5,.34,.3,.7)],T);
  const H=new THREE.Group();H.position.set(0,1.3,.55);T.add(H);A.part([KR(c,0,.55,.35,1.35,.9,1.5),KR(k,-.32,.92,.7,.42,.14,.3,0,[0,0,-.35]),KR(k,.32,.92,.7,.42,.14,.3,0,[0,0,.35]),...[-.5,-.3,-.1,.1,.3,.5].map(x=>m('c','#ffffff',[x,.13,1.0],[.08,.24,.08],[3.14,0,0])),KB(k,-.2,.72,1.12,.14,.08,.04),KB(k,.2,.72,1.12,.14,.08,.04)],H);
  A.face('happy',[-1,1].flatMap(q=>[KB('#fff3b0',q*.36,.66,1.115,.34,.24,.02,1.5),KB('#1a1220',q*.32,.64,1.13,.12,.2,.02)]),H);
  const J=new THREE.Group();J.position.set(0,.12,-.2);H.add(J);A.part([KR(c,0,-.12,.55,1.2,.26,1.35),KB('#ff7f93',0,.02,.6,.7,.04,1.0),...[-.45,-.22,0,.22,.45].map(x=>m('c','#ffffff',[x,0,1.12],[.07,.2,.07]))],J);A.J=J;
  const arm=x=>A.part([KR(c,0,-.2,.12,.26,.5,.28)],T,{p:[x,.9,.62]});A.aL=arm(-.72);A.aR=arm(.72);const leg=x=>A.part([KR(c,0,-.45,0,.5,1.0,.62),KR(k,0,-1.1,.16,.56,.3,.9)],A.b,{p:[x,1.25,-.1]});A.lL=leg(-.5);A.lR=leg(.5);
  A.cy=0;A.wk=1;A.idle=(t,dt)=>{A.cy+=dt*(3+A.wk*7);const q=Math.sin(A.cy)*A.wk;A.lL.rotation.x=q*.7;A.lR.rotation.x=-q*.7;A.aL.rotation.x=-.4+Math.sin(t*9)*.3;A.aR.rotation.x=-.4-Math.sin(t*9)*.3;J.rotation.x=.25+Math.abs(Math.sin(t*5))*.35;T.position.y=1.25+Math.abs(Math.cos(A.cy))*.12;H.rotation.x=-.08};A.mood('happy');return A}
const KIM=(L,P_,o={})=>{const g=bake(L),me=new THREE.InstancedMesh(g,toon(o),P_.length),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();P_.forEach(([x,y,z,s=1,r=0],i)=>{M.compose(v3(x,y,z),q.setFromEuler(e.set(0,r,0)),typeof s=='number'?v3(s,s,s):v3(...s));me.setMatrixAt(i,M)});me.frustumCulled=false;return me};

/* ---------- Câu hỏi dùng trong các trò khối ---------- */
/* môn cháu chọn ở Sân chơi, chỉ giữ trong ngày để hôm sau lại trộn đều các môn */
const monChon=()=>P.mgD===today()?P.mg||'':'';
const hocSub=()=>{const c=monChon();if(c=='m'||c=='e'||c=='v'||c=='s'&&P.sd&&sdDone().length)return c;const r=Math.random(),h=hocOf(P).slice(0,3);if(P.sd&&sdDone().length&&r<.25)return's';if(h.includes('tv')&&r<.4)return'v';if((h.includes('ta')||h.includes('ta7'))&&P.focus!='m'&&r>.55)return'e';return Engine.subject()};
const K_BAN=new Set(['v_sx','v_hieu']);
function kQ(n=3){let q;const mx=innerWidth<innerHeight?8:11;for(let i=0;i<30;i++){const s=hocSub();q=Engine.make({sub:s,shift:advShift()+.2,filter:x=>!ADV_BAN.has(x.id)&&!K_BAN.has(x.id)&&(x.sub!='s'||!!P.sd.t[x.id.slice(3)])});if(q&&optLen(q)<=(s=='s'?16:mx)&&strip(q.p).trim().length<110&&!q.vlong)break}
  const o=shuffle([q.a,...q.w.slice(0,n-1)]);return{q,o,k:o.indexOf(q.a)}}

/* ---------- Khung chung: thanh trên, thẻ câu hỏi, cần gạt, nhảy, nhãn nổi ---------- */
function kShell(id,o={}){
  P.playing=1;Engine.reset();Voice.stop();const a=UI.show(`<div class="kh ${o.cls||''}"><div class="klb"></div><div class="ktop"><button class="ib" data-q aria-label="Thoát">${UI.i.back}</button><div class="kbar"><i></i><span></span></div><div class="pill kco">${ic('coin')}<span>0</span></div></div><div class="kq off"></div><div class="kmsg"></div><div class="ajs"><i></i></div>${o.jump?'<button class="kjp" aria-label="Nhảy">NHẢY</button>':''}</div>`),root=$('.kh',a);
  const K={id,root,a,lab:$('.klb',a),card:$('.kq',a),L:[],co:0,ok:0,n:0,log:[],over:false,T:0,j:{x:0,y:0},jp:0,sw:null,k:{},wait:[]};
  K.coin=(n=1)=>{K.co+=n;$('.kco span',a).textContent=K.co};K.bar=(k,t)=>{$('.kbar i',a).style.width=clamp(k*100,0,100)+'%';if(t!=null&&K.bt!==t){K.bt=t;$('.kbar span',a).textContent=t}};
  K.msg=(t,c='',d=1300)=>{const e=document.createElement('div');e.className=c;e.innerHTML=t;const w=$('.kmsg',a);w.innerHTML='';w.append(e);setTimeout(()=>e.remove(),d)};
  K.label=(html,cls,f)=>{const e=document.createElement('div');e.className='kl '+cls+(!/<svg/.test(html)&&strip(html).trim().length>5?' ln':'');e.innerHTML=html;K.lab.append(e);const l={e,f};K.L.push(l);return l};K.unl=l=>{if(!l)return;l.e.remove();K.L=K.L.filter(x=>x!==l)};
  /* câu hỏi mới: hiện thẻ và đọc to cho bé nhỏ */
  K.ask=(n=3)=>{const z=kQ(n),q=z.q;K.cur=z;K.card.className='kq';const spk=q.auto||q.spk===1&&q.saye||(typeof q.spk=='string'?q.spk:'');K.card.innerHTML=`<div class="kqi">${q.vis?`<div class="kqv">${q.vis}</div>`:''}<div>${askH(q)}<div class="qp">${q.p}</div></div></div>${spk&&Voice.can(spk)&&!q.p.includes('data-say')?`<button class="spk" data-say="${esc(spk)}" aria-label="Nghe">${UI.i.spk}</button>`:q.say&&typeof q.say=='string'&&Voice.can(q.say,'vi')?`<button class="spk vi" data-l="vi" data-say="${esc(q.say)}" aria-label="Đọc câu hỏi">${UI.i.spk}</button>`:''}`;
    if(q.auto)Voice.say(q.auto,'en');else if(q.say&&typeof q.say=='string'&&(young()||q.sub=='v'||SK[q.sk].sub=='v'||P.m.th<2.6)&&Voice.can(q.say,'vi'))Voice.say(q.say,'vi');z.t=K.T;return z};
  K.ans=i=>{const z=K.cur;if(!z)return false;const g=i===z.k,q=z.q;K.cur=null;K.n++;if(g){K.ok++;Snd.play('ok',K.cb=(K.cb||0)+1)}else{K.cb=0;Snd.play('bad');q.given=strip(z.o[i]??'');K.log.push(q)}Engine.record(q.sk,q.d,g?1:0,0,{guess:1/z.o.length,q});if(q.word)Words.hit(q.word,g);
    K.card.className='kq '+(g?'ok':'no');K.card.innerHTML=`<div class="kqi"><div class="qp">${g?`<b>${pick(PRAISE)}</b> `:'Đáp án: '}${qFill(q)}</div></div>`;const c=K.card.firstChild;setTimeout(()=>{if(K.card.firstChild===c)K.hide()},g?1500:3200);if(q.saye)setTimeout(()=>!K.over&&Voice.say(q.saye,'en'),350);return g};
  K.hide=()=>{K.card.className='kq off';K.card.innerHTML=''};
  K.after=(t,f)=>K.wait.push([K.T+t,f]);
  /* điều khiển: kéo để đi, vuốt để đổi làn, chạm để nhảy; phím mũi tên và phím cách */
  const js=$('.ajs',a),jk=js.firstElementChild,sg={signal:UI.sig()},JR=50;let J=null;const jump=()=>{K.jp=K.T+.16;K.onJump?.()};K.jump=jump;
  root.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;e.preventDefault();if(J){jump();return}J={id:e.pointerId,x:e.clientX,y:e.clientY,ox:e.clientX,oy:e.clientY,t:performance.now(),mv:0}},sg);
  addEventListener('pointermove',e=>{if(!J||J.id!=e.pointerId)return;J.x=e.clientX;J.y=e.clientY;let dx=J.x-J.ox,dy=J.y-J.oy,l=Math.hypot(dx,dy);if(l>9)J.mv=1;if(o.swipe){if(!J.sw&&l>26){J.sw=1;K.onSwipe?.(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):dy<0?'u':'d')}else if(J.sw&&l>70){J.ox=J.x;J.oy=J.y;J.sw=0}return}
    if(!J.mv)return;if(l>JR){const k=(l-JR)/l;J.ox+=dx*k;J.oy+=dy*k;dx-=dx*k;dy-=dy*k}K.j.x=dx/JR;K.j.y=dy/JR;if(o.joy!==0){js.classList.add('on');js.style.transform=`translate(${J.ox}px,${J.oy}px)`;jk.style.transform=`translate(${dx}px,${dy}px)`}},sg);
  const up=e=>{if(!J||J.id!=e.pointerId)return;if(!J.mv&&!J.sw&&performance.now()-J.t<350)jump();J=null;K.j.x=K.j.y=0;js.classList.remove('on');js.style.transform=''};addEventListener('pointerup',up,sg);addEventListener('pointercancel',up,sg);root.addEventListener('touchmove',e=>e.preventDefault(),{passive:false,signal:UI.sig()});
  $('.kjp',a)?.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();jump()},sg);
  const KM={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};addEventListener('keydown',e=>{if(e.altKey||e.metaKey||$('#modal').classList.contains('on'))return;const k=KM[e.code];if(k){e.preventDefault();if(!K.k[k]){K.onSwipe?.(k)}K.k[k]=1}if(e.code=='Space'){e.preventDefault();if(!e.repeat)jump()}},sg);addEventListener('keyup',e=>{const k=KM[e.code];if(k)K.k[k]=0},sg);addEventListener('blur',()=>{K.k={};J=null;K.j.x=K.j.y=0},sg);
  K.dir=()=>{let x=K.j.x+(K.k.r?1:0)-(K.k.l?1:0),y=K.j.y+(K.k.d?1:0)-(K.k.u?1:0);const l=Math.hypot(x,y);if(l<.16)return[0,0];return l>1?[x/l,y/l]:[x,y]};
  $('[data-q]',a).onclick=async()=>{Snd.play('tap');K.pause=1;const r=await UI.modal(`<h2>Dừng chơi?</h2><p>Xu đã nhặt vẫn được giữ.</p><div class="row center"><button class="btn w sm" data-r="q">Thoát</button><button class="btn" data-r="">Chơi tiếp</button></div>`);K.pause=0;if(r=='q'){K.over=true;P.playing=0;addCoins(K.co);save();khoiPage()}};
  const V=v3(0,0,0);
  /* gắn vòng lặp vào cảnh 3D */
  K.loop=(S,f)=>{K.S=S;S.root=root;S.tick=dt=>{if(K.pause||$('#modal').classList.contains('on'))dt=0;K.T+=dt;for(const w of[...K.wait])if(K.T>=w[0]){K.wait.splice(K.wait.indexOf(w),1);w[1]()}f(dt,K.T);if(S.dead)return;S.sky.position.copy(S.cam.position);S.cam.updateMatrixWorld();const cb=K.card.classList.contains('off')?0:K.card.offsetTop+K.card.offsetHeight,W_=innerWidth,A=[];for(const l of K.L){const p=l.f();if(!p){l.e.style.visibility='hidden';continue}V.set(p[0],p[1],p[2]);const s=G3.project(V);if(s.z>1){l.e.style.visibility='hidden';continue}const k=p[3]||1;if(!l.h){l.h=l.e.offsetHeight;l.w=l.e.offsetWidth}A.push([l,s.x,Math.max(s.y,cb+l.h/2*k+4),k])}
    /* ba đáp án ở xa thì dãn ra cho khỏi che nhau, vẫn đúng thứ tự trái, giữa, phải */
    if(A.length==3&&!o.roi){const n=Math.max(...A.map(a=>a[0].w*a[3]))+5,m=A[1][1];if(A[1][1]-A[0][1]<n&&A[2][1]>A[0][1]){const c=clamp(m,n*1.5,W_-n*1.5);A[0][1]=c-n;A[1][1]=c;A[2][1]=c+n}}
    for(const[l,x,y,k]of A){l.e.style.visibility='visible';l.e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%) scale(${k})`}}};
  /* kết thúc: thưởng xu, kỷ lục, chơi lại */
  K.end=async(win,title,sc,unit,again)=>{if(K.over)return;K.over=true;Voice.stop();const b='k_'+id,old=P.best[b]||0,rec=sc>old;if(rec)P.best[b]=sc;const st=win?(K.n&&K.ok/K.n<.5?2:3):K.n&&K.ok/K.n>=.6?2:1,bon=6+K.ok*3+(win?12:0);const all=K.co+bon;P.coins+=all;Quests.hit('lv');dayLog().lv++;P.wins+=win?1:0;if(win&&st==3)P.shards+=1;save();Snd.play(win||rec?'win':'star');if(win||rec)UI.confetti(60);if(young()&&(win||rec))Voice.say(win?'Hoàn thành! Giỏi quá':'Kỷ lục mới!','vi');
    const rv=K.log.filter((q,i,l)=>l.findIndex(x=>x.p==q.p&&x.a==q.a)==i).slice(0,4);
    const r=await UI.modal(`<h2>${title}</h2><div class="stars3">${[1,2,3].map(s=>`<svg class="ic ${s<=st?'on':'off'}" style="animation-delay:${.15+s*.2}s" viewBox="0 0 32 32"><use href="#i-star"/></svg>`).join('')}</div><b class="big" style="font-size:44px">${sc} ${unit}</b><p>${rec?'Kỷ lục mới của bạn!':'Kỷ lục: '+old+' '+unit+'.'} ${K.n?`Đúng ${K.ok}/${K.n} câu.`:''}</p><div class="pill">${ic('coin')}<span>+${all}</span></div>${rv.length?`<h3>Xem lại để nhớ lâu</h3><div class="rev">${rv.map(q=>`<div><div>${q.p.replace(/<button.*?<\/button>/g,'')}</div>Đáp án: <b>${q.a}</b><br><small>${q.ex}</small></div>`).join('')}</div>`:''}<div class="row center"><button class="btn w sm" data-r="ok">Trò khác</button><button class="btn" data-r="again">Chơi lại</button></div>`,{close:0,cls:rv.length?'wide':''});
    await giveXp(10+K.ok*2);await openEggs();await checkBadges();await breakCheck();P.playing=0;r=='again'&&!capHit()?again():khoiPage()};
  return K}
/* đèn, sương và bầu trời cho thế giới khối */
const KTH=[{w:0,fog:[40,130],fc:'#c9ecff'},{w:7,fog:[34,120],fc:'#2a2f73'},{w:3,fog:[40,130]},{w:5,fog:[34,115],fc:'#5a2233'}];
const kScene=(t,o={})=>{const q=KTH[t%KTH.length],S=G3.set(newScene(q.w,{fov:o.fov||52,fog:o.fog||q.fog,fogc:q.fc,sun:v3(.45,.8,.4)}));S.fx=new FX(S.scene,380);S.th=q;return S};
const kLava=(S,y,c)=>{const g=new THREE.PlaneGeometry(260,420,1,1).rotateX(-1.5708),q=new THREE.Mesh(g,c=='lava'?new THREE.ShaderMaterial({vertexShader:SPR_V,fragmentShader:LAVA_F,uniforms:{uTime:U.time}}):seaMat([],[],c||{}));q.position.y=y;S.scene.add(q);return q};
const KCL=['#ff5a4a','#2f8fff','#ffc02e','#36c26a','#a45cff','#ff7fb0'];
const kLbl=(o,i,q)=>[`${o}`,`k${i} ${q.en?'en':''} ${/<svg/.test(o)?'pic':''}`];
const kPt=()=>innerWidth<innerHeight;
