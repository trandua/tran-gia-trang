/* ===== GIAO DIỆN CHUNG ===== */
const UI={
  i:{spk:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.500v5h3.500L13 19V5L7.500 9.500Z" fill="currentColor"/><path d="M16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/></svg>',
     back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5L8 12l7 7"/></svg>',
     x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'},
  show(h){Voice.stop();this.ac?.abort();this.ac=new AbortController();const a=$('#app');a.onclick=null;a.innerHTML=h;return a},
  sig(){return this.ac.signal},
  toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(this._t);this._t=setTimeout(()=>e.classList.remove('on'),2300)},
  /* hộp thoại xếp hàng, không chồng nhau */
  _q:Promise.resolve(),
  modal(html,{cls='',close=1,on}={}){const run=()=>new Promise(res=>{const m=$('#modal');m.innerHTML=`<div class="box ${cls}" role="dialog" aria-modal="true" tabindex="-1">${close?`<button class="ib x" data-r="" aria-label="Đóng">${this.i.x}</button>`:''}${html}</div>`;m.classList.add('on');Snd.play('open');
      const done=v=>{document.removeEventListener('keydown',kd);m.classList.remove('on');m.innerHTML='';m.onclick=null;res(v)};this._done=done;
      const kd=e=>{if(e.key=='Escape'&&close){e.preventDefault();done('')}if(e.key=='Tab'){const f=$$('button,input,select,textarea',m).filter(x=>!x.disabled);if(!f.length)return;const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&(i<0||i==f.length-1)){e.preventDefault();f[0].focus()}}};document.addEventListener('keydown',kd);
      m.onclick=e=>{const b=e.target.closest('[data-r]');if(b){Snd.play('tap');done(b.dataset.r)}else if(e.target===m&&close)done('')};
      on&&on(m,done);($('[data-r="ok"],[data-r="1"]',m)||$('[data-r]:not(.x)',m)||(matchMedia('(pointer:coarse)').matches?null:$('input[type=text],input[type=number]',m))||$('.box',m)).focus({preventScroll:true})});const p=this._q.then(run);this._q=p.catch(()=>{});return p},
  /* đồng tiền bay vào ví */
  fly(icon,n,from,to,each){const fx=$('#fx'),a=from.getBoundingClientRect?.()||from,b=to.getBoundingClientRect();n=Math.min(n,12);for(let i=0;i<n;i++){const e=document.createElement('div');e.innerHTML=ic(icon);e.style.cssText=`left:${a.left+a.width/2-14}px;top:${a.top+a.height/2-14}px;font-size:22px`;fx.append(e);const dx=b.left+18-(a.left+a.width/2),dy=b.top+18-(a.top+a.height/2),k=RI(-90,90);e.animate([{transform:'none'},{transform:`translate(${k}px,${RI(-70,30)}px) scale(1.2)`,offset:.35},{transform:`translate(${dx}px,${dy}px) scale(.8)`}],{duration:750,delay:i*55,easing:'ease-in-out',fill:'both'}).onfinish=()=>{e.remove();Snd.play('coin');to.classList.remove('bump');void to.offsetWidth;to.classList.add('bump');each&&each(i,n)}}},
  count(el,a,b){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(a+(b-a)*k);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},
  confetti(n=70){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const fx=$('#fx'),C=['#ffc93c','#ef6f4c','#3fb35d','#2f8fd8','#ff9fb5'];for(let i=0;i<n;i++){const e=document.createElement('div');e.style.cssText=`left:${R(100)}%;top:-20px;width:${RI(8,14)}px;height:${RI(8,18)}px;background:${pick(C)};border-radius:${R(2)?'50%':'3px'}`;fx.append(e);e.animate([{transform:'none'},{transform:`translate(${RI(-120,120)}px,${innerHeight+60}px) rotate(${RI(300,1000)}deg)`}],{duration:RI(1500,3000),delay:R(400),easing:'cubic-bezier(.2,.6,.6,1)'}).onfinish=()=>e.remove()}},
  burst(el,color='#ffc93c',n=12){const b=el.getBoundingClientRect(),fx=$('#fx');for(let i=0;i<n;i++){const e=document.createElement('div'),a=i/n*6.28,r=RI(40,90);e.style.cssText=`left:${b.left+b.width/2}px;top:${b.top+b.height/2}px;width:12px;height:12px;border-radius:50%;background:${color}`;fx.append(e);e.animate([{transform:'scale(1)'},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(0)`}],{duration:480,easing:'ease-out'}).onfinish=()=>e.remove()}},
};
document.addEventListener('pointerdown',()=>Snd.wake(),true);
document.addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s){Voice.say(s.dataset.say,s.dataset.l||'en');Snd.play('tap')}});

const PRAISE=['Tuyệt!','Chuẩn luôn!','Giỏi quá!','Đúng rồi!','Xuất sắc!','Quá đỉnh!','Siêu ghê!'];
const TRY=['Gần đúng rồi, thử lại nhé!','Chưa đúng, nghĩ thêm chút nữa nào!','Không sao, thử cách khác nhé!'];
const young=()=>P.age<7;
/* Hỏi một câu. Trả về {score,ms}: 1 đúng ngay, .35 đúng lần hai, 0 sai. Trả null khi thoát */
function ask(root,q,o={}){
  return new Promise(res=>{
    const t0=performance.now();let tries=0,done=false,hinted=false;
    const canKey=q.num!=null&&!q.nokey&&!q.again&&!o.scaffold&&!young()&&P.m.th>1.8&&SK[q.sk].sub=='m'&&!o.nokeypad&&Engine.mastery(q.sk)>.5&&Math.random()<.55&&String(Math.abs(q.num)).length<7;
    const opts=shuffle([q.a,...q.w]);
    const len=Math.max(...opts.map(x=>strip(x).trim().length));
    const cols=q.row?'lg1':q.html&&!q.short?(opts.length==2?'':opts.length==3?'c3':''):opts.length==3&&len<9?'c3':(len>17||opts.length==3&&len>9)?'lg1':'';
    const saytxt=q.auto||q.spk===1&&q.saye||(typeof q.spk=='string'?q.spk:'');
    root.innerHTML=`<div class="q">${q.why?`<span class="why">Cùng ${q.why} nhé</span>`:''}${q.vis?`<div>${q.vis}</div>`:''}${askH(q)}<div class="qp">${q.p}</div>
      <div class="qtools">${saytxt&&Voice.can(saytxt)&&!q.p.includes('data-say')?`<button class="spk" data-say="${esc(saytxt)}" aria-label="Nghe tiếng Anh">${UI.i.spk}</button>`:''}${q.say&&typeof q.say=='string'&&Voice.can(q.say,'vi')?`<button class="spk" style="background:#2c9549;box-shadow:0 4px 0 #1c6a33" data-l="vi" data-say="${esc(q.say)}" aria-label="Đọc câu hỏi">${UI.i.spk}</button>`:''}${q.hint&&!o.nohint?`<button class="btn y sm" data-h>${ic('light-bulb')} Gợi ý</button>`:''}</div>
      <div class="hbox" style="width:100%"></div>
      ${canKey?`<div class="num" aria-live="polite">&nbsp;</div><div class="keys">${[1,2,3,4,5,6,7,8,9,0].map(k=>`<button class="tile" data-k="${k}">${k}</button>`).join('')}<button class="tile" data-k="${q.neg?'-':Number.isInteger(q.num)?'c':','}">${q.neg?'−':Number.isInteger(q.num)?'C':','}</button><button class="tile" data-k="<" aria-label="Xóa">⌫</button></div><button class="btn" data-go>Trả lời</button>`
      :`<div class="ch ${cols}">${opts.map((x,i)=>`<button class="tile ${q.en?'en':''} ${q.big?'bigc':''}" data-i="${i}">${x}</button>`).join('')}</div>`}</div>`;
    root.scrollTop=0;
    if(q.auto)setTimeout(()=>!done&&Voice.say(q.auto),350);else if(young()&&q.say)setTimeout(()=>!done&&Voice.say(q.say,'vi'),300);
    const hb=$('.hbox',root);
    const hint=()=>{hinted=true;if(q.hint)hb.innerHTML=`<div class="exp hint">${q.hint}</div>`};
    if(o.scaffold)hint();
    const fin=async(score)=>{done=true;if(score===1&&hinted)score=.75;document.removeEventListener('keydown',kd);const ms=performance.now()-t0,guess=canKey?0:1/opts.length;
      if(o.rec!==0)Engine.record(q.sk,q.d,score,ms,{guess,q,...(o.recOpt||{})}); if(q.word&&score!=.75)Words.hit(q.word,score===1);if(score==1&&q.again)P.miss=P.miss.filter(x=>x.q.key!==q.key);
      o.onDone&&o.onDone(score);if(score<.7&&o.log)o.log.push(q);
      if(score>=.7){if(q.saye)setTimeout(()=>Voice.say(q.saye),150);await sleep(o.fast||(q.saye&&Voice.can(q.saye)?1050:650));return res({score,ms})}
      hb.innerHTML='';const x=document.createElement('div');x.className='exp';x.innerHTML=`<div>${score?'Đúng rồi! ':`Đáp án: <b class="${q.en?'en':''}">${q.a}</b><br>`}${q.ex}</div><button class="btn sm" data-ok>Mình hiểu rồi</button>`;
      const w=$('.q',root);if(!w)return res({score,ms});$$('.ch,.keys,.num,.qtools,[data-go]',w).forEach(e=>e.style.display='none');w.append(x);if(q.saye)setTimeout(()=>Voice.say(q.saye),200);else if(young()&&q.num!=null)Voice.say('Đáp án là '+q.num,'vi');x.scrollIntoView({block:'nearest'});
      const ok=$('[data-ok]',x);ok.focus({preventScroll:true});ok.onclick=()=>{Snd.play('tap');res({score,ms})}};
    const wrong=g=>{tries++;if(tries==1)q.given=g;Snd.play('bad');if(tries==1&&(canKey||opts.length>2)){if(q.hint&&!hinted)hint();else hb.innerHTML=`<div class="exp hint">${pick(TRY)}</div>`;if(!q.hint&&young())Voice.say('Thử lại nhé','vi');return true}fin(0);return false};
    let buf='';
    const key=k=>{if(done)return;if(k=='<')buf=buf.slice(0,-1);else if(k=='c')buf='';else if(k=='-')buf=buf[0]=='-'?buf.slice(1):'-'+buf;else if(k==','){if(!buf.includes(','))buf+=buf?',':'0,'}else if(buf.length<9)buf+=k;Snd.play('tap');$('.num',root).textContent=buf.replace('-','−')||'\u00a0'};
    const go=()=>{if(done||!buf||buf=='-')return;const v=parseFloat(buf.replace(',','.'));if(Math.abs(v-q.num)<1e-6){Snd.play('ok',o.combo||0);$('.num',root).style.background='#bdf0c8';fin(tries?.35:1)}else{const e=$('.num',root);e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');const g=buf;buf='';if(wrong(g))e.innerHTML='&nbsp;'}};
    const choose=b=>{if(done||b.disabled)return;if(opts[+b.dataset.i]===q.a){b.classList.add('ok');Snd.play('ok',o.combo||0);UI.burst(b,'#3fb35d',8);$$('.tile',root).forEach(x=>x.disabled=true);fin(tries?.35:1)}else{b.classList.add('no');b.disabled=true;if(!wrong(opts[+b.dataset.i]))$$('.tile',root).forEach(x=>{x.disabled=true})}};
    root.onclick=e=>{const b=e.target.closest('button');if(!b||done)return;if('h'in b.dataset){Snd.play('tap');hint()}else if('go'in b.dataset)go();else if(b.dataset.k)key(b.dataset.k);else if(b.dataset.i)choose(b)};
    const kd=e=>{if(!root.isConnected){document.removeEventListener('keydown',kd);return}if($('#modal').classList.contains('on'))return;if(canKey){if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('<');else if(e.key=='-'&&q.neg)key('-');else if((e.key==','||e.key=='.')&&!Number.isInteger(q.num))key(',');else if(e.key=='Enter'){e.preventDefault();go()}}else{const b=$$('.ch .tile',root)[+e.key-1];if(b)choose(b)}};
    document.addEventListener('keydown',kd);
  });
}
/* Bí kíp: dạy trước khi hỏi. Gặp kỹ năng mới, hoặc sai hai câu liền cùng kỹ năng.
   Ba bước: xem ví dụ giải sẵn, tự làm có gợi ý mở sẵn, rồi tự làm */
function tipHTML(id,d,avoid){const s=SK[id];let ex;for(let i=0;i<30&&!ex;i++){ex=s.gen(clamp(d-.4,s.lo,s.hi));if(ex&&(ex.p.includes('data-say')||ex.key&&ex.key==avoid?.key||avoid&&(ex.p==avoid.p||strip(ex.ex)==strip(avoid.ex))))ex=null}
  return`<h3>${s.name}</h3><p>${s.tip}</p>${ex?`<div class="exp"><div><small>Ví dụ</small></div>${ex.vis||''}<div class="qp" style="font-size:19px">${ex.p}</div><div>Đáp án: <b class="${ex.en?'en':''}">${ex.a}</b></div><div style="font-weight:600">${ex.ex}</div></div>`:''}`}
async function teach(q,ctx){
  const s=SK[q.sk],t=P.taught[q.sk],h=P.sk[q.sk]?.h||[];if(!s.tip||ctx.place)return false;
  const fresh=!t&&P[s.sub].th<=s.hi,stuck=h.length>1&&!h.at(-1)&&!h.at(-2)&&Date.now()-(t||0)>6e5;
  if(!(fresh||stuck)||(ctx.taught||0)>=2)return false;if(young()&&!Voice.can(s.tip,'vi'))return false;
  P.taught[q.sk]=Date.now();ctx.taught=(ctx.taught||0)+1;save();if(young())setTimeout(()=>Voice.say(s.tip,'vi'),300);
  await UI.modal(`<div style="width:110px">${pet(P.team[0]||'tilua',2)}</div><h2>${stuck&&!fresh?'Xem lại bí kíp':'Bí kíp mới'}</h2>${tipHTML(q.sk,q.d,q)}<button class="btn" data-r="1">Thử ngay</button>`,{close:0});return true;
}
