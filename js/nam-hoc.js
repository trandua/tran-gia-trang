/* ===== NĂM SINH, LỚP VÀ TÀI LIỆU THEO LỚP ===== */
/* môn cho từng lớp; sang năm học mới (tháng 8) game tự lấy dòng của lớp mới. Thêm môn cho lớp nào thì sửa dòng đó */
const KHUNG={m:['mam'],0:['tv','toan1','ta','ve','nhac'],1:['tv','ta','toan1','nhac','ve'],2:['tv','ta','nhac','ve'],3:['tv','ta','nhac','ve'],4:['ta','tv','nhac','ve'],5:['ta','tv','nhac','ve'],6:['ta','nhac','ve'],7:['ta7','ta','nhac','ve'],8:['ta','ta7','nhac','ve'],9:['ta','ta7','nhac','ve']};
/* môn chỉ hợp với một khoảng lớp */
const MLOP={mam:[-9,0],toan1:[0,1],tv:[0,5],ta7:[7,9]};
/* phần có bài soạn theo sách của đúng lớp đó; còn lại game tự chỉnh theo sức */
const COBAI={tv:[1,2],toan1:[1],ta7:[7],sd:[7]};
const lopK=p=>clamp(lopOf(p),0,9),mamNon=p=>tuoi(p)<4,khung=p=>mamNon(p)?KHUNG.m:KHUNG[lopK(p)];
const monHop=(k,p)=>k=='mam'?mamNon(p):!mamNon(p)&&(!MLOP[k]||lopK(p)>=MLOP[k][0]&&lopK(p)<=MLOP[k][1]);
/* phần còn thiếu bài theo sách của lớp hiện tại */
const thieuBai=p=>{const l=lopOf(p),o=[];if(l<1)return o;if(l>2&&l<6)o.push('Tiếng Việt lớp '+l);if(l!=7&&l>2)o.push('tiếng Anh theo sách lớp '+l);if(p.sd&&l!=7)o.push('Lịch sử, Địa lí lớp '+l);return o};
/* chạy mỗi lần vào chơi: cập nhật tuổi; nếu vừa lên lớp thì nâng mức khởi điểm và báo cho bé */
function lenLop(p){const l=lopOf(p),cu=p.lop;p.age=clamp(tuoi(p),4,14);p.lop=l;if(p.capC&&!mamNon(p)){p.cap=45;p.capC=0}if(cu==null||l<=cu)return'';const st=clamp(l+1,0,10);p.v.th=Math.max(p.v.th,TV_ST[st]-.8);p.m.th=Math.max(p.m.th,clamp(st-2.2,0,10));p.e.th=Math.max(p.e.th,clamp((st-2.6)*.5,0,8));save();return l<1?'':`Chúc mừng ${p.name} lên ${lopT(l).toLowerCase()}!`}
/* ---------- Cấu hình gia đình đã mã hóa ---------- */
const Nha={d:null,K:'daolumi.khoa',
  key(){try{return localStorage.getItem(this.K)||''}catch(e){return''}},
  async mo(k){const u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),e=u(CFG_ENC),q=await crypto.subtle.importKey('raw',u(k),'AES-GCM',false,['decrypt']);return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:e.slice(0,12)},q,e.slice(12))))},
  /* nhận mã từ link #khoa=... hoặc từ ô nhập; trả về true nếu mở được */
  async nhap(t){const k=(/([\w-]{43})\s*$/.exec(String(t||'').trim())||[])[1];if(!k)return false;try{this.d=await this.mo(k)}catch(e){return false}try{localStorage.setItem(this.K,k)}catch(e){}this.ap();return true},
  async load(){const h=/#khoa=([\w-]{43})/.exec(location.hash);if(h){const ok=await this.nhap(h[1]);history.replaceState(null,'',location.pathname+location.search);UI.toast(ok?'Đã nhận mã gia đình. Từ giờ máy này tự biết tuổi và lớp của các cháu.':'Mã gia đình không đúng, hãy xin lại link.');return ok}const k=this.key();if(!k||!globalThis.crypto?.subtle)return false;try{this.d=await this.mo(k)}catch(e){return false}this.ap();return true},
  nm:s=>String(s||'').trim().toLowerCase(),
  tim(n){return this.d?.be.find(x=>[x.n,...(x.tn||[])].some(y=>this.nm(y)==this.nm(n)))},
  /* áp năm sinh và môn học vào hồ sơ đang có, giữ nguyên tiến bộ; mục phụ huynh đã tự chỉnh thì không ghi đè */
  ap(){let ch=0;const L=Store.db.players;for(const p of L){const c=this.tim(p.name)||p.full&&this.tim(p.full);if(!c)continue;if(this.nm(p.name)!=this.nm(c.n)&&!L.some(q=>q!==p&&this.nm(q.name)==this.nm(c.n))){p.full=p.full||p.name;p.name=c.n;ch=1}if(!p.byM&&(p.by!=c.by||p.needAge)){p.by=c.by;p.age=clamp(tuoi(p),4,14);delete p.needAge;p.lop=undefined;ch=1}if(p.g==null&&c.g!=null)p.g=c.g;if(p.hero<0&&c.h!=null)p.hero=c.h;if(!p.hocM&&c.mon)p.hoc=[...c.mon];if(c.sd&&!p.sd&&!p.sd0)p.sd={t:{},q:{}};if(c.cap&&!p.capC&&mamNon(p)){p.cap=c.cap;p.capC=1;ch=1}}if(ch||L.length)Store.flush()}};
