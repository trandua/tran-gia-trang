/* ===== Tải tài nguyên, bộ nhớ đệm và cập nhật (chỉ dùng cho bản web) ===== */
let TGT_VOICE;
const TGT={
  /* hình và mục lục giọng đọc tải song song với mã; game bắt đầu khi hình đã có */
  ready:(async()=>{
    if(location.protocol=='file:')throw document.querySelector('.boot').innerHTML='Hãy mở trò chơi qua đường link trên mạng nhé.';
    const L=document.documentElement.dataset,get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u+' '+r.status);return r});
    TGT_VOICE=get(L.voice).then(r=>r.json());TGT_VOICE.catch(()=>0);
    document.getElementById('icons').innerHTML=(await (await get(L.icons)).text()).replace(/^<svg[^>]*>|<\/svg>\s*$/g,'');
  })(),
  /* mục lục: mỗi gói gồm danh sách câu và độ dài từng đoạn mp3 */
  async voice(){const M=await TGT_VOICE;for(const l in M){const K={};M[l].forEach(p=>{let o=0;p.k.split('|').forEach((k,i)=>{K[k]=[p.f+'?h='+p.h,o,p.n[i]];o+=p.n[i]})});Voice.S[l]=K}this.PK=Object.entries(M).flatMap(([l,G])=>G.map(p=>[p.f+'?h='+p.h,p.n.reduce((a,b)=>a+b,0),l]));Voice.use(P?P.vo:Store.db.set.vo||'vi8',P?.cham)},
  /* chỉ tính tiếng Anh và giọng đang dùng */
  get packs(){return this.PK&&this.PK.filter(p=>p[2]=='en'||Store.db.players.some(q=>(q.vo||'vi8')==p[2]))},
  pk:{},clip([u,o,n]){const P_=this.pk;P_[u]=P_[u]||fetch(u).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).catch(e=>{delete P_[u];throw e});return P_[u].then(b=>b.slice(o,o+n))},
  /* tải trọn giọng đọc để chơi không cần mạng */
  async have(){const c=await caches.open('tran-gia-trang'),S=new Set((await c.keys()).map(r=>r.url));return this.packs.filter(([u])=>S.has(new URL(u,location.href).href))},
  can(){return !!(navigator.serviceWorker&&navigator.serviceWorker.controller&&this.packs)},
  async all(cb){const H=new Set((await this.have()).map(p=>p[0])),L=this.packs.filter(p=>!H.has(p[0]));let i=0,n=H.size,er=0;const run=async()=>{while(i<L.length&&!er){const[u]=L[i++];try{const r=await fetch(u);if(!r.ok)throw 0;await r.arrayBuffer();cb(++n,this.packs.length)}catch(e){er=1}}};await Promise.all([run(),run(),run()]);return !er},
  /* bản mới tải ngầm; chỉ đổi khi người chơi chưa chạm vào màn hình, không cắt ngang lúc đang chơi */
  sw(){const N=navigator.serviceWorker;if(!N||location.protocol!='https:'&&location.hostname!='localhost')return;let used=0,flip=0;for(const e of['pointerdown','keydown'])addEventListener(e,()=>used=1,{once:true,capture:true});
    N.addEventListener('controllerchange',()=>{if(flip){flip=0;location.reload()}});
    N.register('sw.js',{updateViaCache:'none'}).then(g=>{const go=w=>{if(w&&N.controller&&!used){flip=1;w.postMessage('skip')}};go(g.waiting);g.addEventListener('updatefound',()=>{const w=g.installing;w.addEventListener('statechange',()=>{if(w.state=='installed')go(w)})});let t=Date.now();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-t>36e5){t=Date.now();g.update().catch(()=>0)}})}).catch(()=>0);
    navigator.storage?.persist?.().catch(()=>0)}
};
