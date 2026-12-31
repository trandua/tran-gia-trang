/* ===== NÚT QUAY LẠI CỦA MÁY =====
   Nút back của điện thoại, vuốt mép màn hình, nút back của trình duyệt: lùi đúng một bước trong game, không văng ra ngoài.
   Trình duyệt chỉ giữ các mục lịch sử được thêm sau khi người chơi chạm màn hình, nên mỗi lần chạm thì nạp lại cho đủ N mục đệm. */
const Back={N:12,d:0,t:0,
  init(){const s=history.state;this.d=s&&s.tgt||0;if(!s||s.tgt==null)history.replaceState({tgt:0},'',location.href);
    for(const e of['pointerup','touchend','click','keydown'])addEventListener(e,v=>v.isTrusted&&!v.altKey&&this.arm(),{capture:true,passive:true});
    addEventListener('popstate',e=>{const n=e.state&&e.state.tgt;if(n==null){history.replaceState({tgt:this.d=0},'',location.href);return}const lui=n<this.d;this.d=n;if(lui)this.go()})},
  arm(){if(this.out){if(Date.now()-this.out<400)return;this.out=0}while(this.d<this.N)history.pushState({tgt:++this.d},'')},
  /* bấm hai lần mới rời bài đang làm, để vuốt nhầm mép không mất bài */
  hai(k,t){const n=Date.now();if(this.k===k&&n-this.t<3000){this.k=null;return true}this.k=k;this.t=n;UI.toast(t);return false},
  go(){Snd.wake?.();const m=$('#modal');if(m.classList.contains('on'))return this.dlg(m);
    const a=$('#app'),c=s=>{const b=$(s,a);if(b){b.click();return true}};
    if($('.title',a)||$('.boot',a))return this.thoat();
    if(c('[data-quit]')||c('.top [data-x="out"]'))return;
    const q=$('[data-q]',a);if(q){if(!this.menu(a)&&!this.hai(q,'Bấm quay lại lần nữa để thoát nhé'))return;return q.click()}
    if(c('[data-c="animal"].w'))return;
    const n=$('.nav',a);if(n){const g=G3.on?'home':'map',o=$('.nav .on',a);Snd.play('tap');if(o&&o.dataset.nav==g&&!(G3.on&&$('.m3,.map',a))){Snd.stop();return title()}return G3.on?home():map()}},
  /* những màn tự hỏi trước khi thoát, hoặc chỉ là danh sách chọn bài: lùi luôn */
  menu:a=>!!$('.adv,.kh,.mam,.sdl,.vpk,.hal,.gpk,.chg',a)||!$('.sdq,.gh,.game',a),
  dlg(m){const b=['','h','ok'].map(v=>$(`[data-r="${v}"]`,m)).find(Boolean)||($$('[data-r]',m).length==1?$('[data-r]',m):$('[data-ok]:not(.dis)',m));if(b&&!b.classList.contains('dis'))return b.click();
    const x=$('.box',m);if(x){Snd.play('bad');x.animate([{transform:'none'},{transform:'translateX(-9px)'},{transform:'translateX(9px)'},{transform:'none'}],{duration:220})}},
  /* ở màn hình đầu: báo một câu rồi về mục gốc, lần back sau trình duyệt tự rời trang */
  thoat(){Store.flush();UI.toast('Bấm quay lại lần nữa để thoát game');const d=this.d;this.out=Date.now();this.d=0;if(d>0)history.go(-d)}};
