/* ---------- 1. Đấu linh thú ---------- */
/* Cân bằng: sức địch theo chặng, sức mình theo cấp linh thú, nên nuôi lên cấp là thấy mạnh hơn */
const BAL={exp:lvl=>1+(lvl-1)*.8,my:lv=>20+1.1*lv,hp:(e,boss,y)=>Math.round((20+1.1*e)*(boss?9.5:y?4.4:5.4)),hit:(e,y,t,b)=>(y?10:15)*(1+.034*e)*[1,1,1.8,2.8][t]*(b?1.25:1),mx:x=>58+x.lv*5+stageOf(x)*8};
const SUP={fire:['Biển lửa','thiêu đốt thêm 2 lượt'],water:['Sóng thần','hồi máu cả đội'],leaf:['Rừng gai','dựng khiên lá'],bolt:['Sấm sét','làm địch choáng']};
const BOSSRULE=[['leaf','Hồi sức mỗi khi nghỉ'],['leaf','Ra đòn mạnh thường xuyên'],['water','Khiên mực: cần chuỗi 2 câu đúng để phá'],['fire','Cứ 4 lượt lại dựng tường cát'],['water','Giáp băng: chỉ sợ Đòn mạnh và tuyệt chiêu'],['fire','Nổi giận khi còn nửa máu'],['bolt','Không bao giờ nghỉ'],['bolt','Trả lời sai sẽ bị hút năng lượng']];
GAMES.battle.run=ctx=>new Promise(async res=>{
  const yg=P.age<7,team=P.team.map(id=>{const x=P.pets.find(y=>y.s===id),mx=BAL.mx(x);return{...x,hp:mx,mx,el:PETS[id].el}});let act=0;
  const lvl=ctx.level||1,xl=BAL.exp(lvl),rule=ctx.boss?ctx.world%8:-1,fEl=rule>=0?BOSSRULE[rule][0]:pick(Object.keys(EL));
  const mx=BAL.hp(xl,ctx.boss,yg);let hp=mx,energy=0,combo=0,n=0,ok=0,guard=0,lshield=0,revived=false,turn=0,over=false,burn=0,stun=0,wall=rule==2?1:0,noGain=0;
  const seed=ctx.boss?ctx.world%8:ctx.seed??R(30),name=ctx.boss?BOSS[ctx.world%8]:FNAMES[seed%5];
  const INT={atk:['crossed-swords','Sắp đánh',1],heavy:['collision','Đòn mạnh!',2.2],rest:['sleeping-face','Đang nghỉ',0]};let intent='atk';
  ctx.root.innerHTML=`<div class="game"><div class="stage">${scene(ctx.world)}<div class="hp b"><span class="row" style="gap:5px;flex-wrap:nowrap">${ic(EL[fEl].ic)}<span>${name}</span></span><div class="barw c"><i data-fh style="width:100%"></i></div><div class="intent" data-int></div></div>${rule>=0?`<button class="rule" data-rule>${ic('warning')} <span>${BOSSRULE[rule][1]}</span></button>`:''}
    <div class="fig en_ ${ctx.boss?'big':''} dropin" data-foe>${G3.on?'':foe(seed,ctx.boss)}</div><div class="fig me" data-fig></div><div class="hp a"><span data-mn></span><div class="barw"><i data-mh></i></div></div><div class="teamr" data-team></div></div><div class="panel" style="--w:${WORLDS[ctx.world%8].near}"></div></div>${topbar()}`;
  const r=ctx.root,panel=$('.panel',r),st=$('.stage',r);let B3=G3.on?G3.battle(st,st,ctx.world,seed,ctx.boss):null;B3?.drop();if(B3)G3.off2=()=>{B3=null;$$('.fig',st).forEach(e=>e.style.cssText='');draw();foeArt()};const foeArt=o=>{if(B3)B3.foe(o?.clean?'clean':o?.mood);else $('[data-foe]',r).innerHTML=foe(seed,ctx.boss,o)};quitter(ctx,()=>{over=true;res(null)});
  const cur=()=>team[act],vib=ms=>{try{Store.db.set.sfx&&navigator.vibrate?.(ms)}catch(e){}};
  const draw=mood=>{const c=cur();if(B3){B3.pet(c,mood);B3.shield(guard||lshield,lshield?'#7fe07a':'#5cc3ff');B3.wall(wall)}else $('[data-fig]',r).innerHTML=petOf(c,mood);$('[data-mn]',r).innerHTML=`${ic(EL[c.el].ic)} ${PETS[c.s].n} <small>cấp ${c.lv}</small>`;$('[data-mh]',r).style.width=c.hp/c.mx*100+'%';
    $('[data-team]',r).innerHTML=team.length>1?team.map((t,i)=>`<button data-tm="${i}" class="${i==act?'on':''} ${t.hp<=0?'ko':''}" aria-label="${PETS[t.s].n}">${petOf(t)}<i style="width:${t.hp/t.mx*100}%"></i></button>`).join(''):''};
  const showInt=()=>{const I=INT[intent],e=$('[data-int]',r);if(!e)return;B3?.wall(wall);e.innerHTML=stun?`${ic('sparkles')} Choáng`:`${ic(I[0])} ${I[1]}${wall?' '+ic('shield'):''}`;e.classList.toggle('hot',intent=='heavy'&&!stun)};
  const adv=el=>EL[el].beats==fEl?1.5:EL[fEl].beats==el?.7:1;
  let choosing=false,swapped=false;
  $('[data-team]',r).onclick=e=>{const b=e.target.closest('[data-tm]');if(!b||over)return;const i=+b.dataset.tm;if(team[i].hp<=0||i==act)return;if(!choosing)return UI.toast('Đổi linh thú khi đang chọn chiêu nhé!');if(swapped)return UI.toast('Mỗi lượt đổi được một lần');swapped=true;G_.noswap=0;act=i;Snd.play('pop');draw();const a=adv(cur().el);UI.toast(a>1?`${PETS[cur().s].n} khắc chế! Sát thương tăng 50%`:a<1?`${PETS[cur().s].n} bị khắc chế, cẩn thận!`:`${PETS[cur().s].n} vào trận!`)};
  const pop=(who,t,c='')=>{const d=document.createElement('div');d.className='dmg '+c;d.textContent=t;const b=$(who,r).getBoundingClientRect(),s=st.getBoundingClientRect();d.style.cssText=`position:absolute;left:${clamp(b.left-s.left+b.width*.3,6,s.width-110)}px;top:${b.top-s.top+b.height*.32}px`;st.append(d);setTimeout(()=>d.remove(),1000)};
  const anim=(sel,c,ms=460)=>{if(B3)return B3.anim(sel=='.stage'?'stage':sel=='[data-fig]'?'me':'foe',c);const e=$(sel,r);if(!e)return;e.classList.remove(c);void e.offsetWidth;e.classList.add(c);setTimeout(()=>e.classList.remove(c),ms)};
  /* đạn nguyên tố bay từ mình sang địch */
  const shoot=async(el,bigger)=>{if(B3){await Promise.race([B3.shoot(el,bigger),sleep(900)]);return}const a=$('[data-fig]',r).getBoundingClientRect(),b=$('[data-foe]',r).getBoundingClientRect(),e=document.createElement('div');e.innerHTML=ic(EL[el].ic);e.style.cssText=`left:${a.left+a.width*.7}px;top:${a.top+a.height*.4}px;font-size:${bigger?46:30}px`;$('#fx').append(e);const x=b.left+b.width*.4-a.left-a.width*.7,y=b.top+b.height*.45-a.top-a.height*.4;await Promise.race([sleep(320),e.animate([{transform:'scale(.4)'},{transform:`translate(${x*.5}px,${y*.5-60}px) scale(1.2) rotate(180deg)`},{transform:`translate(${x}px,${y}px) scale(1) rotate(360deg)`}],{duration:260,easing:'ease-in'}).finished.catch(()=>{})]);e.remove()};
  const setHp=()=>{const e=$('[data-fh]',r);if(e){e.style.width=hp/mx*100+'%';setProg(r,1-hp/mx)}};
  const hitFoe=async(d,o={})=>{d=Math.max(1,Math.round(d));anim('[data-fig]','lunge');await sleep(130);if(over)return;await shoot(cur().el,o.sup||o.big);if(over)return;Snd.play(o.sup?'zap':'hit');vib(o.sup||o.big?40:15);if(o.sup||o.big)anim('.stage','quake',420);anim('[data-foe]','hurt');foeArt({mood:'hurt'});UI.burst($('[data-foe]',r),EL[cur().el].c,o.sup?26:14);hp=Math.max(0,hp-d);pop('[data-foe]',d,o.sup?'y':'');setHp();await sleep(430);if(hp>0&&!over)foeArt()};
  const next=()=>{turn++;swapped=false;intent=rule==1?(turn%2?'heavy':'atk'):rule==6?(turn%3==2?'heavy':'atk'):turn%3==2?'heavy':pick(['atk','atk','rest']);if(rule==3&&turn%4==3){wall=1;UI.toast('Tường cát dựng lên! Đòn kế tiếp bị chặn một nửa.')}showInt()};
  const foeTurn=async good=>{
    if(burn>0){burn--;const d=Math.round(BAL.my(cur().lv)*.35);hp=Math.max(0,hp-d);pop('[data-foe]',d,'y');setHp();await sleep(350);if(over||hp<=0)return}
    if(stun){stun=0;pop('[data-foe]','Choáng!','y');await sleep(350);return next()}
    if(intent=='rest'){guard=0;if(rule==0&&hp<mx){hp=Math.min(mx,hp+Math.round(mx*.06));pop('[data-foe]','+ Hồi sức','g');setHp();await sleep(350)}return next()}
    const I=INT[intent];let d=Math.round(BAL.hit(xl,yg,team.length,ctx.boss)*I[2]*(rule==5&&hp<mx/2?1.3:1)*(good?.62:1)/(adv(cur().el)>1?1.15:1)),ref=0;
    if(guard){ref=intent=='heavy'?1:.35;d=0}else if(lshield){d=0;lshield=0}guard=0;
    anim('[data-foe]','lungeL');await sleep(230);if(over)return;if(d){Snd.play('hurt');vib(intent=='heavy'?60:20);anim('[data-fig]','hurt');if(intent=='heavy')anim('.stage','quake',420);draw('hurt')}else Snd.play('pop');const c=cur();c.hp=Math.max(0,c.hp-d);pop('[data-fig]',d?'-'+d:'Chặn được!',d?'':'g');$('[data-mh]',r).style.width=c.hp/c.mx*100+'%';await sleep(460);if(over)return;
    if(ref==1)G_.refl=1;if(ref){const x=Math.round(BAL.my(c.lv)*ref);hp=Math.max(0,hp-x);pop('[data-foe]',(ref==1?'Phản đòn ':'')+x,'y');Snd.play('hit');setHp();await sleep(380);if(over||hp<=0)return}
    if(c.hp<=0){const i=team.findIndex(t=>t.hp>0);if(i>=0){act=i;UI.toast(PETS[cur().s].n+' vào thay!')}}draw();next()};
  const superHit=async()=>{const c=cur(),el=c.el,bs=BAL.my(c.lv)*adv(el);energy=0;wall=0;combo++;if(++G_.sc>=(ctx.tower&&P.tower>30?2:1))G_.sup=1;Snd.play('super');const f=document.createElement('div');f.className='flash '+el;st.append(f);setTimeout(()=>f.remove(),700);if(B3)B3.sup(el);else for(let i=0;i<14;i++){const e=document.createElement('div');e.className='rainfx';e.innerHTML=ic(EL[el].ic);e.style.cssText=`left:${R(100)}%;animation-delay:${R(400)}ms;font-size:${RI(20,40)}px`;st.append(e);setTimeout(()=>e.remove(),1300)}draw('joy');await sleep(B3?800:420);if(over)return;
    await hitFoe(bs*({fire:1.7,water:1.5,leaf:1.6,bolt:1.7}[el]),{sup:1});if(over)return;if(el=='fire')burn=2;if(el=='bolt')stun=1;if(el=='leaf'){lshield=1;B3?.shield(1,'#7fe07a')}if(el=='water'){team.forEach(t=>{if(t.hp>0)t.hp=Math.min(t.mx,t.hp+t.mx*.35)});pop('[data-fig]','+ Hồi sức','g');draw()}showInt()};
  {const b=$('[data-rule]',r);if(b)b.onclick=()=>{Snd.play('tap');Voice.say(BOSSRULE[rule][1],'vi');UI.toast(BOSSRULE[rule][1])}}
  const hd=ctx.boss||ctx.tower,GL=[['refl','Phản đòn 1 lần'],['str',`Chuỗi ${hd?5:3} câu đúng`],['sup',`Tung ${ctx.tower&&P.tower>30?2:1} tuyệt chiêu`]];if(team.length>1&&adv(team[0].el)<1)GL.push(['noswap','Thắng không đổi linh thú']);const GOAL=yg?null:pick(GL),G_={refl:0,str:0,noswap:1,sup:0,sc:0};const goalChip=()=>GOAL?`<span class="gchip ${GOAL[0]!='noswap'&&G_[GOAL[0]]?'on':''}">${GOAL[0]!='noswap'&&G_[GOAL[0]]?'✓':'☆'} ${GOAL[1]} +15 xu</span>`:'';
  draw();showInt();setTimeout(()=>$('[data-foe]',r)?.classList.remove('dropin'),700);let first=true;
  if(ctx.boss){Snd.play('super');anim('.stage','quake',500);const b=document.createElement('div');b.className='banner';b.innerHTML=`<b>${name}</b><span>${BOSSRULE[rule][1]}</span>`;st.append(b);if(yg)Voice.say('Trùm xuất hiện rồi. '+BOSSRULE[rule][1],'vi');await sleep(2300);b.remove();if(over)return}
  while(!over&&hp>0){
    if(team.every(t=>t.hp<=0)){
      const left=Math.ceil(hp/mx*100);
      if(revived||n>3&&ok/n<.5){over=true;return res({ok,n,lost:1,left,name})}
      revived=true;ctx.shift=(ctx.shift||0)-.4;await UI.modal(`<div style="width:150px">${petOf(team[0],'hurt')}</div><h2>Cổ vũ đội mình!</h2><p>${name} chỉ còn ${left}% sức. Cả đội đứng dậy lần nữa nào!</p><button class="btn" data-r="1">Cố lên!</button>`,{close:0});if(over)return;team.forEach(t=>t.hp=Math.round(t.mx*.55));act=0;Snd.play('heal');draw();continue}
    panel.classList.remove('wait');
    if(energy>=4){choosing=true;
      const g=await new Promise(z=>{const E=cur().el;panel.innerHTML=`<div class="q"><h2>Năng lượng đầy!</h2><div class="en5">${'<i class="f"></i>'.repeat(4)}</div><button class="btn y" data-s style="font-size:26px;padding:16px 34px 12px">${ic(EL[E].ic)} ${SUP[E][0]}</button><p>Tuyệt chiêu hệ ${EL[E].n}: ${SUP[E][1]}</p>${team.filter(t=>t.hp>0).length>1&&!swapped?'<small>Chạm linh thú khác để đổi tuyệt chiêu</small>':''}</div>`;const id=act,w=setInterval(()=>{if(over||!panel.isConnected)return clearInterval(w);if(act!=id){clearInterval(w);z(0)}},120);$('[data-s]',panel).onclick=()=>{clearInterval(w);z(1)};$('[data-s]',panel).focus({preventScroll:true})});choosing=false;
      if(over)return;if(!g)continue;panel.classList.add('wait');await superHit();if(over)return;continue}
    const s1=gsub(ctx)||(turn%2?'m':'e'),s2=ctx.sub||(P.focus=='both'?(R(2)?'m':'e'):gsub(ctx)),s3=ctx.sub||(P.focus=='both'?(s1=='m'?'e':'m'):gsub(ctx));
    let C=[{m:'atk',t:'Đánh',i:'crossed-swords',k:'#2374b5',x:'Vừa sức',s:s1,sh:0},{m:'pow',t:'Đòn mạnh',i:'fire',k:'#c84f2c',x:'Khó, đau gấp đôi',s:s2,sh:.8},{m:'def',t:'Khiên',i:'shield',k:'#2c9549',x:intent=='heavy'?'Phản lại đòn mạnh!':'Câu dễ, chặn và hồi máu',s:s3,sh:-.9}];if(yg)C=[C[0],C[2]];
    choosing=true;const c=await new Promise(z=>{panel.innerHTML=`<div class="acts ${yg?'two':''}">${first||intent=='heavy'?`<h3 style="grid-column:1/-1;text-align:center">${intent=='heavy'?'Coi chừng đòn mạnh! Dùng khiên nhé?':'Chọn một chiêu'}</h3>`:''}${C.map((c,i)=>`<button class="act ${c.m=='def'&&intent=='heavy'?'glow':''}" style="--k:${c.k}" data-a="${i}">${ic(c.i)}<b>${c.t}</b>${yg?ic(c.s=='m'?'abacus':'open-book','mini'):`<span class="sj">${c.s=='m'?'Toán':'Tiếng Anh'}</span><small>${c.x}</small>`}</button>`).join('')}<div style="grid-column:1/-1" class="row center"><small>Năng lượng</small><div class="en5">${[0,1,2,3].map(i=>`<i class="${i<energy?'f':''}"></i>`).join('')}</div>${goalChip()}</div></div>`;if(yg&&(first||intent=='heavy'))Voice.say(intent=='heavy'?'Coi chừng đòn mạnh! Dùng khiên nhé':'Chọn một chiêu','vi');$('.acts',panel).onclick=e=>{const b=e.target.closest('[data-a]');if(b){Snd.play('tap');z(C[b.dataset.a])}}});choosing=false;
    if(over)return;const mode=c.m;let q=Engine.make({sub:c.s,shift:c.sh+(ctx.shift||0)});if(!q)q=Engine.makeFor(c.s=='m'?'cmp':'picw');
    first=false;const sc=await teach(q,ctx);if(over)return;
    const a=await ask(panel,q,{combo,log:ctx.log,scaffold:sc,nohint:ctx.nohint});if(over)return;panel.classList.add('wait');n++;
    const good=a.score>=.7;
    if(a.score>0){if(good){ok++;combo++;if(noGain)noGain=0;else energy=Math.min(4,energy+1)}else combo=0;
      if(combo>=3){const c=document.createElement('div');c.className='combo';c.textContent=`Chuỗi ${combo}!`;st.append(c);setTimeout(()=>c.remove(),1100)}
      if(rule==2&&wall&&combo>=2){wall=0;UI.toast('Khiên mực đã vỡ!');showInt()}
      if(combo>=(hd?5:3))G_.str=1;const half=good?1:.5,bs=BAL.my(cur().lv)*adv(cur().el)*(1+Math.min(combo,6)*.06)*half*(.94+Math.random()*.12)*(wall?.5:1);if(wall&&rule==3){wall=0;showInt()}
      if(mode=='def'){guard=1;B3?.shield(1,'#5cc3ff');const c=cur();c.hp=Math.min(c.mx,c.hp+Math.round(c.mx*.28*half));Snd.play('heal');pop('[data-fig]','+ Hồi sức','g');draw('joy');await sleep(450);if(over)return;if(intent=='rest'||stun)await hitFoe(bs*.6)}
      else await hitFoe(bs*(mode=='pow'?1.8:rule==4?.72:1),{big:mode=='pow'})}
    else{combo=0;if(mode=='pow')noGain=1;if(rule==7&&energy){energy--;UI.toast('Bị hút mất 1 năng lượng!')}}
    if(over)return;if(hp>0)await foeTurn(good);
  }
  if(over)return;over=true;$('[data-quit]',r).style.visibility='hidden';
  foeArt({clean:1});Snd.play('win');draw('joy');$('.hp.b',r).style.display='none';panel.classList.remove('wait');
  panel.innerHTML=`<div class="q"><h2>Sương tan rồi!</h2><p style="text-align:center">${name} đã nhớ ra mình là ai${ctx.boss&&!ctx.tower?' và sẽ về ở Vườn của bạn':''}.</p></div>`;UI.burst($('[data-foe]',r),'#ffe45c',30);if(yg)Voice.say('Sương tan rồi','vi');await sleep(1700);res({ok,n,bonus:GOAL&&G_[GOAL[0]]?GOAL[1]:0});
});
