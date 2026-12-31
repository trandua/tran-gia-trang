/* ===== CỐT LÕI: tiện ích, lưu trữ, động cơ thích ứng ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const R=n=>Math.floor(Math.random()*n), RI=(a,b)=>a+R(b-a+1), pick=a=>a[R(a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const rng=(a,b)=>[...Array(Math.max(0,b-a+1))].map((_,i)=>a+i);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const NB='\u202f';
/* Số kiểu Việt Nam: 12 345,6 */
const N=x=>{x=Math.round(x*1e6)/1e6;let[s,f]=String(Math.abs(x)).split('.');if(s.length>4)s=s.replace(/\B(?=(\d{3})+$)/g,NB);return(x<0?'−':'')+s+(f?','+f:'')};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);

/* ---------- Lưu trữ ---------- */
const KEY='daolumi.v1';
const Store={
  db:{v:2,players:[],cur:null,set:{sfx:1,music:1,voice:1,brk:25}},ok:true,
  parse(t){const o=JSON.parse(t);if(!o||!Array.isArray(o.players))throw 0;return o},
  load(){let raw=null;try{raw=localStorage.getItem(KEY)}catch(e){this.ok=false}
    let o=null;if(raw){try{o=this.parse(raw)}catch(e){try{localStorage.setItem(KEY+'.hong',raw)}catch(_){}try{o=this.parse(localStorage.getItem(KEY+'.bak'))}catch(_){}}}
    if(o)this.db={...this.db,...o,set:{...this.db.set,...(o.set&&typeof o.set=='object'?o.set:{})}};
    const fx=L=>L.map(p=>{try{return fixPlayer(p)}catch(e){return null}}).filter(Boolean),had=this.db.players.length;this.db.players=fx(this.db.players);if(had&&!this.db.players.length)try{this.db.players=fx(this.parse(localStorage.getItem(KEY+'.bak')).players)}catch(_){}
    try{localStorage.setItem(KEY+'.t','1');localStorage.removeItem(KEY+'.t');if(this.db.players.length)localStorage.setItem(KEY+'.bak',JSON.stringify(this.db))}catch(e){this.ok=false}
    this.last=raw;return this},
  save(){if(this.off)return;clearTimeout(this._t);this._t=setTimeout(()=>this.flush(),250)},
  flush(){if(this.off)return;clearTimeout(this._t);try{const t=JSON.stringify(this.db);localStorage.setItem(KEY,t);this.ok=true}catch(e){if(this.ok&&typeof UI!='undefined')UI.toast('Máy này không lưu được tiến bộ. Hãy nhờ người lớn kiểm tra trình duyệt.');this.ok=false}},
};
let P=null; // người chơi hiện tại
function newPlayer(name,age){
  return fixPlayer({id:Date.now().toString(36)+R(1e4),name,age,created:today()});
}
const num=(x,d,a=-1e9,b=1e9)=>Number.isFinite(x)?clamp(x,a,b):d, obj=x=>x&&typeof x=='object'&&!Array.isArray(x)?x:{}, arr=x=>Array.isArray(x)?x:[];
function fixPlayer(p){
  if(!p||typeof p!='object')return null;
  const Y=new Date().getFullYear(),by=num(p.by,Y-num(+p.age,7,1,14),1990,2100)|0,age=clamp(Y-by,4,14),st=clamp(age-4,0,10);/* tuổi luôn tính từ năm sinh */
  const o={streak:0,lastDay:null,quests:null,...p,id:String(p.id||Date.now().toString(36)+R(1e5)),name:String(p.name||'Bạn nhỏ').slice(0,24),age,created:p.created||today()};
  o.m={th:num(p.m?.th,clamp(st-(age>11?1.9:age>6?1.2:.8),0,10),0,10.4),n:num(p.m?.n,0,0)};o.e={th:num(p.e?.th,clamp((st-1.4)*.55,0,8),0,10.4),n:num(p.e?.n,0,0)};
  for(const k of['sk','wd','stars','items','days','taught','seen','best','hats','badges','extra'])o[k]=obj(p[k]);
  for(const k of['room','retry','miss','log'])o[k]=arr(p[k]).filter(x=>x&&typeof x=='object'&&(!['retry','miss'].includes(k)||x.q&&Array.isArray(x.q.w)));
  for(const k in o.sk){const t=o.sk[k];if(!t||typeof t!='object'){delete o.sk[k];continue}t.o=num(t.o,0,-2,1.2);t.n=num(t.n,0,0);t.box=num(t.box,0,0,6);t.due=num(t.due,0);t.h=arr(t.h)}
  for(const k in o.wd)if(!o.wd[k]||typeof o.wd[k]!='object')delete o.wd[k];
  o.adv={st:0,...obj(p.adv)};o.adv.st=num(o.adv.st,0,0)|0;o.hero=num(p.hero,-1,-1,5)|0;o.coins=num(p.coins,60,0);o.shards=num(p.shards,0,0);o.eggs=num(p.eggs,0,0);o.tower=num(p.tower,0,0);o.wins=num(p.wins,0,0);o.placed=num(p.placed,0,0);o.streak=num(p.streak,0,0);o.cap=num(p.cap,0,0);
  if(Array.isArray(p.hoc))o.hoc=p.hoc.filter(x=>typeof x=='string').slice(0,8);else{const f=typeof FAM!='undefined'&&FAM.find(x=>x.n.toLowerCase()==o.name.trim().toLowerCase());if(f){o.hoc=[...f.hoc];if(o.g==null)o.g=f.g}else delete o.hoc}
  o.e7=p.e7&&typeof p.e7=='object'?{t:obj(p.e7.t)}:{t:{}};if(!['khoi','xinh'].includes(o.kieu))o.kieu=(o.g??[0,1,0,1,0,1][num(p.hero,-1,-1,5)|0]??1)===0?'khoi':'xinh';
  o.focus=['m','e'].includes(p.focus)?p.focus:'both';
  o.v={th:num(p.v?.th,TV_ST[clamp(age-4,0,10)],0,10.4),n:num(p.v?.n,0,0)};
  o.s={th:num(p.s?.th,5,0,10.4),n:num(p.s?.n,0,0)};if(p.sd)o.sd={t:obj(p.sd.t),q:obj(p.sd.q)};else delete o.sd;
  o.by=by;if(p.full)o.full=String(p.full).slice(0,30);
  const ids=new Set();o.pets=arr(p.pets).filter(x=>x&&PETS[x.s]&&!ids.has(x.s)&&ids.add(x.s)).map(x=>({...x,lv:num(x.lv,1,1,99),xp:num(x.xp,0,0)}));
  o.team=[...new Set(arr(p.team))].filter(i=>ids.has(i)).slice(0,3);if(!o.team.length&&o.pets.length)o.team=[o.pets[0].s];
  return o;
}
const save=()=>Store.save();
/* lớp đang học: vào lớp 1 năm tròn 6 tuổi, năm học mới tính từ tháng 8 */
const tuoi=p=>new Date().getFullYear()-p.by;
const namHoc=()=>{const d=new Date();return d.getFullYear()-(d.getMonth()<7?1:0)}, lopOf=p=>namHoc()-p.by-5, lopT=l=>l<1?'Mầm non':l>12?'Đã lớn':'Lớp '+l;

/* ---------- Động cơ thích ứng ----------
   Mô hình Elo/IRT: mỗi môn có năng lực th (0 = 4 tuổi, 10 = lớp 9), mỗi kỹ năng có độ lệch riêng o.
   Tại độ khó d = năng lực, xác suất đúng dự kiến khoảng 80%, vùng vừa sức, vừa thử thách. */
const SK={};           // id -> {id,sub,name,lo,hi,gen,tip,...}
/* câu hướng dẫn cho thẻ chỉ có mỗi từ hoặc câu, và tách dòng hỏi khỏi phần kể chuyện */
const ASK={wpic:'Chọn hình đúng với từ này.',talk:'Chọn câu đáp lại đúng.',cloze:'Chọn từ đúng để điền vào chỗ trống.',trans:'Câu này tiếng Anh nói thế nào?',plur:'Chọn từ đúng để điền vào chỗ trống.',seq:'Số nào tiếp theo?',sys:'Giải hệ phương trình, tìm x.',eq:'Tìm x.'};
const TELL=new Set(['money','word1','share','word2','divrem','pct','speed','tri','area','ratio','probab','cal','angle','func']);
const askH=q=>q.ask?`<div class="ask">${q.ask}</div>`:'';
const defSkill=(sub,id,name,lo,hi,g,tip,o={})=>{
  /* mọi câu hỏi đều được lọc: không trùng lựa chọn, luôn có ít nhất một lựa chọn sai */
  const gen=d=>{const q=g(d);if(!q)return null;q.w=[...new Set(q.w)].filter(x=>x!==q.a&&x!=null&&x!=='');if(!q.w.length)return null;q.v=2;if(!q.ask)q.ask=id=='gcd'?(/^ƯC/.test(q.p)?'Tìm ước chung lớn nhất.':'Tìm bội chung nhỏ nhất.'):ASK[id]||(id.startsWith('g_')?ASK.cloze:'');if(TELL.has(id))q.p=q.p.replace(/^([\s\S]*\.)\s+([^.]*\?)$/,(_,t,z)=>(t.length>44?t.replace(/\.\s+(?=[A-ZĐÔ])/g,'.<br>'):t)+'<br><span class="qq">'+z+'</span>');return q};
  SK[id]={id,sub,name,lo,hi,gen,tip,...o}};
const Engine={
  run:{wrong:0,right:0,boost:0,recent:[],q:0},
  reset(){if(P){P.retry=(P.retry||[]).filter(x=>x.q.v);P.miss=(P.miss||[]).filter(x=>x.q.v)}this.run={wrong:0,right:0,boost:0,recent:this.run.recent.slice(-3),q:0}},
  st(id){return P.sk[id]||(P.sk[id]={o:0,n:0,c:0,box:0,due:0,last:0,h:[]})},
  ability(id){const s=SK[id];return P[s.sub].th+(P.sk[id]?.o||0)},
  prob(id,d,c=.25){const x=1.25*(this.ability(id)-d)+1.1;return c+(1-c)/(1+Math.exp(-x))},
  /* chọn kỹ năng + độ khó */
  choose({sub,filter,shift=0,noRev}={}){
    sub=sub||this.subject(); const now=Date.now(), th=P[sub].th; this.run.q++;
    // khoảng 1/5 số câu dành cho kỹ năng đã học đến hạn ôn
    if(!noRev&&this.run.q>2&&Math.random()<.2){const D=Object.values(SK).filter(s=>s.sub===sub&&!s.hidden&&(!filter||filter(s))&&P.sk[s.id]?.n>=3&&P.sk[s.id].due<now&&!this.run.recent.slice(-4).includes(s.id)&&s.lo<=this.ability(s.id)+.3);
      if(D.length){D.sort((x,y)=>P.sk[x.id].due-P.sk[y.id].due);const s=pick(D.slice(0,4));this.run.recent.push(s.id);return{sk:s,d:clamp(this.ability(s.id)-.3,s.lo,s.hi),why:'ôn lại'}}}
    const c=[];
    for(const s of Object.values(SK)){
      if(s.sub!==sub||s.hidden||(filter&&!filter(s))||(s.voice&&!Voice.canEN()))continue;
      const a=this.ability(s.id)+shift+this.run.boost, st=P.sk[s.id];
      if(s.lo>a+.35)continue;
      const over=a-s.hi; let w;
      if(over>2.6)continue;
      if(over>0.2){w=.35/(1+over*2); if(st&&st.due<now)w*=2.2}
      else{w=1; if(!st||!st.n)w=1.5; else if(st.n<6)w=1.4; if(st&&st.o<-.4)w*=1.5; if(st&&st.due<now&&st.n)w*=1.3}
      const k=this.run.recent.lastIndexOf(s.id); if(k>=0)w*=[.05,.2,.5][this.run.recent.length-1-k]??.8;
      w*=s.w||1;
      c.push([w,s,clamp(a-.55+(Math.random()-.5)*.5,s.lo,s.hi)]);
    }
    if(!c.length){ // luôn có đường lui: kỹ năng gần nhất
      const l=Object.values(SK).filter(s=>s.sub===sub&&!s.hidden&&(!filter||filter(s))&&!(s.voice&&!Voice.canEN())).sort((a,b)=>Math.abs((a.lo+a.hi)/2-th)-Math.abs((b.lo+b.hi)/2-th));
      const s=l[0];return s?{sk:s,d:clamp(th+shift,s.lo,s.hi)}:null}
    let t=c.reduce((x,y)=>x+y[0],0)*Math.random(); let r=c[0]; for(const x of c){t-=x[0];if(t<=0){r=x;break}}
    this.run.recent.push(r[1].id); if(this.run.recent.length>8)this.run.recent.shift();
    return{sk:r[1],d:r[2]};
  },
  subject(){const f=P.focus; const r=Math.random(); this._alt=!this._alt; if(f==='m')return r<.8?'m':'e'; if(f==='e')return r<.8?'e':'m'; return this._alt?'m':'e'},
  make(opt={}){
    // chính câu vừa sai quay lại sau vài lượt
    P.retry.forEach(r=>r.wait--);const f=opt.filter,ri=P.retry.findIndex(r=>r.q&&SK[r.id]&&!(SK[r.id].voice&&!Voice.canEN())&&(!opt.sub||SK[r.id].sub===opt.sub)&&r.wait<=0&&(!f||f(SK[r.id])));
    if(ri>=0&&!opt.noRev){const r=P.retry.splice(ri,1)[0];return{...r.q,sk:r.id,d:r.d,why:'ôn lại',again:1}}
    for(let i=0;i<40;i++){const c=this.choose(opt); if(!c)return null; const q=c.sk.gen(c.d); if(!q)continue;
      q.sk=c.sk.id;q.d=c.d;q.why=c.why; q.key=q.key||c.sk.id+strip(q.p)+q.a;
      if(this._keys.includes(q.key)&&i<25)continue; this._keys.push(q.key); if(this._keys.length>40)this._keys.shift();
      return q}
    return null;
  },
  _keys:[],
  makeFor(id,d){const s=SK[id];const q=s.gen(clamp(d??this.ability(id),s.lo,s.hi));q.sk=id;q.d=d;return q},
  /* cập nhật sau mỗi câu trả lời. score: 1 đúng ngay, 0.35 đúng ở lần hai, 0 sai */
  record(id,d,score,ms=0,opt={}){
    const s=SK[id]; if(!s)return; const st=this.st(id), subj=P[s.sub], c=opt.guess??.25, p=this.prob(id,d,c);
    let r=score; const S_=score>=.7; if(score===1&&ms>0&&ms<900&&p<.6)r=.7; // bấm bừa trúng: tính nhẹ
    if(opt.place){ // dò nhanh trình độ: bước lớn đến khi đổi chiều lần đầu, sau đó dùng Elo
      const g=P.pl||(P.pl={}),z=g[s.sub]||(g[s.sub]={s:1.3,dir:0,rev:0}),dir=S_?1:-1;if(z.dir&&dir!==z.dir){z.rev++;z.s=Math.max(.35,z.s*.55)}z.dir=dir;z.n=(z.n||0)+1;z.k=(z.k||0)+(S_?1:0);z.f=S_?0:(z.f||0)+1;
      if(z.rev<3&&opt.place==2){const b=z.b??(z.b=.75);if(z.rev)z.b=Math.max(.3,.75-z.rev*.18);subj.th=clamp(S_?Math.max(subj.th,Math.min(subj.th+z.b*(score==1?1:.6),d+2.1)):subj.th-z.b*1.35,0,10.4);subj.n++}
      else if(z.rev<3){subj.th=clamp(subj.th+(S_?z.s*(ms&&ms<900?.4:.8):-z.s*(z.f>2?2.4:1.35)),0,10.4);subj.n++;st.n++;if(S_)st.c++;st.h.push(S_?1:0);save();return}}
    const e=r-p, k=subj.n<14?.95:subj.n<40?.5:.26;
    // câu ôn quá dễ không kéo năng lực lên; sai câu dễ thì có hạ
    subj.th=clamp(subj.th+k*e*(opt.w||1),0,10.4); st.o=clamp(st.o+.3*e,-2,1.2); subj.n++;
    st.n++; if(S_)st.c++; st.last=Date.now(); st.h.push(S_?1:0); if(st.h.length>12)st.h.shift();
    if(score===1){st.box=Math.min(6,st.box+1)}else if(!S_)st.box=Math.max(0,st.box-2);
    st.due=Date.now()+[.003,.02,1,2,5,10,21][st.box]*864e5;
    if(!S_&&opt.q){const{p,a,w,ex,vis,html,en,short,long,hint,num:nm,neg,big,saye,spk,auto,say,word,key}=opt.q,q={v:2,ask:opt.q.ask,row:opt.q.row,p,a,w,ex,vis,html,en,short,long,hint,num:nm,neg,big,saye,spk,auto,say,word,key,nokey:1};
      if(!opt.noRetry&&P.retry.length<6)P.retry.push({id,d,wait:3+R(3),q});
      if(!P.miss.some(x=>x.q.key===key))P.miss.push({id,d,q,due:Date.now()+16*36e5});if(P.miss.length>30)P.miss.shift();
      const lx=P.log.find(x=>x.p==(q.p||'').replace(/<button.*?<\/button>/g,'')&&x.a==a);if(lx){lx.c=(lx.c||1)+1;lx.t=Date.now()}else P.log.push({t:Date.now(),s:s.sub,k:id,p:(q.p||'').replace(/<button.*?<\/button>/g,''),a,g:opt.q.given??''});if(P.log.length>20)P.log.shift()}
    // chống nản, chống chán trong lượt chơi
    if(S_){this.run.right++;this.run.wrong=0;if(this.run.boost<0)this.run.boost=Math.min(0,this.run.boost+.25);if(this.run.right>=6){this.run.boost=Math.min(.5,this.run.boost+.15)}}
    else{this.run.wrong++;this.run.right=0;this.run.boost=Math.min(0,this.run.boost);if(this.run.wrong>=2)this.run.boost=Math.max(-1.5,this.run.boost-.6)}
    const D=dayLog(); D.q++; D[s.sub]=(D[s.sub]||0)+1;if(s.sub=='s'&&opt.q)sdMark(opt.q,S_); if(S_){D.ok++;D[s.sub+'k']=(D[s.sub+'k']||0)+1} Quests.hit('q'+s.sub,S_); save();
  },
  mastery(id){const st=P.sk[id],s=SK[id];if(!st||!st.n)return P[s.sub].th>s.hi+1?.9:0;const a=this.ability(id);const lv=clamp((a-s.lo+.3)/(s.hi-s.lo+.3),0,1);const acc=st.h.reduce((x,y)=>x+y,0)/st.h.length;return clamp(lv*.6+acc*.4,0,1)*Math.min(1,.4+st.n*.1)},
};
const strip=h=>String(h).replace(/<[^>]+>/g,' ');
function dayLog(){const t=today();return P.days[t]||(P.days[t]={q:0,ok:0,m:0,e:0,min:0,lv:0})}
/* Từ vựng: lặp lại ngắt quãng (hộp Leitner) */
const Words={
  st(w){return P.wd[w]||(P.wd[w]={b:0,due:0,n:0})},
  hit(w,ok){const s=this.st(w);s.n++;const was=s.b;s.b=ok?Math.min(6,s.b+1):Math.max(0,s.b-2);s.due=Date.now()+[.002,.01,.5,2,5,12,30][s.b]*864e5;if(was<3&&s.b>=3&&!s.got){s.got=1;P.newCards=(P.newCards||0)+1}save()},
  pick(list,d){list=list.filter(x=>x);const now=Date.now();let best=null,bw=-1;for(const x of shuffle(list).slice(0,60)){const s=P.wd[x.w];let w=1-Math.min(.9,Math.abs(x.lv-(d*.75))*.35);if(s){if(s.due<now)w+=.9;else w-=.5}w+=Math.random()*.6;if(w>bw){bw=w;best=x}}return best},
  got(){return Object.values(P.wd).filter(x=>x.got).length},
};
