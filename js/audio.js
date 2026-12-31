/* ===== ÂM THANH + GIỌNG ĐỌC ===== */
const Snd={ctx:null,
  init(){if(this.ctx)return;try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();this.m=this.ctx.createGain();this.m.gain.value=.5;this.m.connect(this.ctx.destination);this.mg=this.ctx.createGain();this.mg.gain.value=.5;this.mg.connect(this.m)}catch(e){}},
  wake(){this.init();if(this.ctx?.state=='suspended')this.ctx.resume().catch(()=>{})},
  tone(f,t=0,d=.15,type='sine',v=.25,to,dst){if(!this.ctx)return;const c=this.ctx,s=c.currentTime+t,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,s);if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);g.gain.setValueAtTime(.0001,s);g.gain.exponentialRampToValueAtTime(v,s+.012);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(dst||this.m);o.start(s);o.stop(s+d+.03)},
  noise(t=0,d=.2,v=.2,f=1200){if(!this.ctx)return;const c=this.ctx,s=c.currentTime+t,b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const n=c.createBufferSource(),g=c.createGain(),q=c.createBiquadFilter();q.type='lowpass';q.frequency.value=f;n.buffer=b;g.gain.value=v;n.connect(q);q.connect(g);g.connect(this.m);n.start(s)},
  play(k,x=0){if(!Store.db.set.sfx||!this.ctx)return;const T=this.tone.bind(this);const p=1+Math.min(x,10)*.06;({
    tap:()=>T(520,0,.07,'triangle',.18,760),
    ok:()=>{T(660*p,0,.12,'triangle',.25);T(880*p,.08,.12,'triangle',.25);T(1320*p,.16,.22,'sine',.22)},
    bad:()=>{T(300,0,.16,'triangle',.16,240);T(240,.13,.2,'triangle',.14,200)},
    coin:()=>{T(1180,0,.06,'square',.06);T(1570,.05,.14,'square',.06)},
    hit:()=>{this.noise(0,.18,.4,900);T(180,0,.18,'sine',.35,60)},
    zap:()=>{T(900,0,.25,'sawtooth',.1,160);this.noise(.05,.2,.25,3000)},
    hurt:()=>{T(260,0,.2,'square',.08,120);this.noise(0,.12,.2,600)},
    heal:()=>[523,659,784,1046].forEach((f,i)=>T(f,i*.06,.2,'sine',.16)),
    pop:()=>T(400*p,0,.09,'sine',.3,900*p),
    jump:()=>T(260,0,.22,'sine',.25,720),
    win:()=>[523,659,784,1046,784,1046,1318].forEach((f,i)=>T(f,i*.11,.26,'triangle',.24)),
    star:()=>{T(988,0,.1,'triangle',.22);T(1480,.07,.3,'sine',.2)},
    super:()=>{T(200,0,.5,'sawtooth',.1,1200);[784,988,1175,1568].forEach((f,i)=>T(f,.4+i*.05,.3,'triangle',.2));this.noise(.42,.5,.35,2500)},
    hatch:()=>{for(let i=0;i<6;i++)this.noise(i*.16,.05,.3,2000);[523,659,784,1046,1318].forEach((f,i)=>T(f,1.05+i*.09,.4,'triangle',.24))},
    burp:()=>{T(150,0,.5,'sawtooth',.22,62);T(96,.05,.55,'square',.12,48);for(let i=0;i<7;i++)T(130-i*9,i*.065,.07,'sawtooth',.16,70);this.noise(.02,.45,.22,500)},
    open:()=>{T(420,0,.1,'triangle',.14);T(630,.06,.14,'triangle',.14)}}[k]||(()=>{}))()},
  /* nhạc nền tự sinh: hợp âm nhẹ + giai điệu ngũ cung, mỗi đảo một giọng */
  music(note=0,fast=0){this.stop();if(!Store.db.set.music||!this.ctx)return;const base=196*2**(note/12),pent=[0,2,4,7,9,12,14,16],ch=[[0,4,7],[9,12,16],[5,9,12],[7,11,14]];let b=0,last=3;const bt=fast?.27:.36;const step=()=>{if(document.hidden||!Store.db.set.music)return;const bar=ch[(b>>3)%4],f=s=>base*2**(s/12);if(b%8==0)bar.forEach(s=>this.tone(f(s),0,bt*7.5,'sine',.05,0,this.mg));if(b%4==0)this.tone(f(bar[0])/2,0,bt*2,'triangle',.13,0,this.mg);if(Math.random()<(b%2?.38:.72)){last=clamp(last+RI(-2,2),0,7);this.tone(f(pent[last])*2,0,bt*1.7,'triangle',.06,0,this.mg)}if(fast&&b%2)this.noise(0,.03,.035,7000);b++};this._m=setInterval(step,bt*1000);step()},
  stop(){clearInterval(this._m)},
};
/* Giọng thu sẵn (CLIPS) dùng trước; thiếu thì nhờ giọng của máy */
const Voice={en:null,vi:null,K:{},S:{},vs:'vi8',cham:0,src:[],
  /* chọn bộ giọng tiếng Việt; câu nào bộ đó chưa có thì mượn giọng khác */
  use(v,sl=0){this.vs=v=v||'vi8';this.cham=sl||0;const S=this.S;this.K.en=S.en;if(v=='may'&&this.vi)this.K.vi={};else{const A=['vi3','vi4','vi8'].filter(k=>S[k]&&k!=v);this.K.vi=A.length||S[v]?Object.assign({},...A.map(k=>S[k]),S[v]):undefined}},
  /* đọc chậm lại mà không làm trầm giọng: chồng các khung ngắn ở vị trí khớp sóng nhất */
  slow(b,r=1.2){const x=b.getChannelData(0),sr=b.sampleRate,F=sr*.04|0,H=F>>1,W=sr*.008|0,N=Math.floor(x.length*r),y=new Float32Array(N+F),w=new Float32Array(F);for(let i=0;i<F;i++)w[i]=.5-.5*Math.cos(2*Math.PI*i/F);let pv=0;for(let o=0;o+F<N;o+=H){let p=Math.round(o/r);if(o){const q=pv+H;let bs=0,bc=-1e9;for(let d=-W;d<=W;d+=2){const s=p+d;if(s<0||s+H>=x.length)continue;let c=0;for(let i=0;i<H;i+=4)c+=x[s+i]*x[q+i];if(c>bc){bc=c;bs=d}}p+=bs}if(p<0||p+F>=x.length)break;for(let i=0;i<F;i++)y[o+i]+=x[p+i]*w[i];pv=p}const z=Snd.ctx.createBuffer(1,N,sr);z.copyToChannel(y.subarray(0,N),0);return z},
  norm(t){return String(t).toLowerCase().replace(/[.,!?;:"“”()…]/g,' ').replace(/−/g,'-').replace(/\s+/g,' ').trim()},
  init(){if(!('speechSynthesis'in window))return;const f=()=>{const v=speechSynthesis.getVoices();const e=v.filter(x=>/^en/i.test(x.lang));this.en=e.find(x=>/natural|neural|premium|enhanced/i.test(x.name)&&/en.(US|GB)/i.test(x.lang))||e.find(x=>/Google US|Samantha|Aria|Jenny|Zira/i.test(x.name))||e.find(x=>/en.US/i.test(x.lang))||e[0]||null;this.vi=v.find(x=>/^vi/i.test(x.lang)&&/natural/i.test(x.name))||v.find(x=>/^vi/i.test(x.lang))||null};f();speechSynthesis.addEventListener?.('voiceschanged',f)},
  /* tách câu thành các đoạn đã thu, ưu tiên đoạn dài nhất */
  parts(t,l){const K=this.K[l];if(!K)return null;const n=this.norm(t);if(K[n])return[n];if(l=='vi'){const o=String(t).split(/[,.!?](?:\s+|$)/).map(x=>this.norm(x)).filter(Boolean);return o.length&&o.every(x=>K[x])?o:null}const w=n.split(' '),o=[];let i=0;while(i<w.length){let j=Math.min(w.length,i+24);for(;j>i;j--)if(K[w.slice(i,j).join(' ')])break;if(j==i)return null;o.push(w.slice(i,j).join(' '));i=j}if(l=='en'&&!/^(what is|zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|\w+ty)\b/.test(n))return null;return o.length<14?o:null},
  can(t,l='en'){return !!Store.db.set.voice&&(!!this.parts(t,l)||!!this[l])},
  canEN(){return !!Store.db.set.voice&&(!!this.K.en||!!this.en)},canVI(){return !!Store.db.set.voice&&(!!this.K.vi||!!this.vi)},
  say(t,lang='en',rate){this.stop();if(!t||!Store.db.set.voice)return;const p=this.parts(t,lang);if(p&&Snd.ctx)return this.clips(p,lang);const v=this[lang];if(!v)return;try{const u=new SpeechSynthesisUtterance(String(t).replace(/_+/g,' '));u.voice=v;u.lang=v.lang;u.rate=rate||(lang=='en'?(P&&P.e.th<3?.78:.9):.95);speechSynthesis.speak(u)}catch(e){}},
  buf:{},async load(k,l){const id=(l=='vi'?this.vs+this.cham:l)+k;if(this.buf[id])return this.buf[id];let z=this.K[l][k];let a;if(Array.isArray(z))a={buffer:await TGT.clip(z)};/* bản web: giọng đọc chia gói, cần tới đâu tải tới đó */else{const b=atob(z);a=new Uint8Array(b.length);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i)}let d=await Snd.ctx.decodeAudioData(a.buffer);if(l=='vi'&&this.cham)d=this.slow(d);this.buf[id]=d;const ks=Object.keys(this.buf);if(ks.length>50)delete this.buf[ks[0]];return d},
  async clips(p,l){const id=this.id=(this.id||0)+1;try{const B=await Promise.all(p.map(k=>this.load(k,l)));if(id!=this.id)return;let t=Snd.ctx.currentTime+.03;Snd.mg?.gain.setTargetAtTime(.16,t,.05);for(const b of B){const s=Snd.ctx.createBufferSource();s.buffer=b;s.connect(Snd.ctx.destination);s.start(t);this.src.push(s);t+=b.duration+(l=='vi'?.13:-.05)}clearTimeout(this.dk);this.dk=setTimeout(()=>Snd.mg?.gain.setTargetAtTime(.5,Snd.ctx.currentTime,.2),(t-Snd.ctx.currentTime)*1000)}catch(e){}},
  stop(){this.id=(this.id||0)+1;this.src.forEach(s=>{try{s.stop()}catch(e){}});this.src=[];Snd.mg?.gain.setTargetAtTime(.5,Snd.ctx.currentTime,.2);try{window.speechSynthesis?.cancel()}catch(e){}},
};
