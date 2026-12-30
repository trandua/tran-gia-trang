/* ===== HÀN KHỐI: nhiều khối cầu, khối thuôn được hòa thành một bề mặt liền =====
   Mỗi đỉnh lưới được kéo về mặt "hợp mềm" của trường khoảng cách, nên chỗ nối cong mượt, không còn vết cắt.
   cap: khối thuôn từ a tới b; dsc: mảng màu dán sát bề mặt (bụng, má, đốm). */
const cap=(c,a,b,r1,r2=r1,gl=0,fl=1)=>({k:'cp',c,a,b,r1,r2,gl,fl});
const dsc=(c,p,s,r=[0,0,0],gl=0,h=.014,o={})=>({k:'ds',c,p,s,r,gl,h,...o});
const mi=L=>[...L,...L.map(a=>({...a,...(a.p?{p:[-a.p[0],a.p[1],a.p[2]]}:{}),...(a.r?{r:[a.r[0],-a.r[1],-a.r[2]]}:{}),...(a.a?{a:[-a.a[0],a.a[1],a.a[2]],b:[-a.b[0],a.b[1],a.b[2]]}:{})}))];
const mtl=(L,t)=>L.map(a=>({...a,mt:a.mt??t}));
const FUS=new Map(),FQ=()=>DET*(LOD<1?.54:.88);
function fuse(k,P,D=[],o={}){
  const key=JSON.stringify([k,P,D,o,DET,LOD]);if(FUS.has(key))return FUS.get(key);
  const Q=P.map(a=>{const c=col3(a.c),z={c:[c.r,c.g,c.b],gl:a.gl||0};if(a.k=='cp'){const u=v3(...a.b).sub(v3(...a.a)),l=u.length()||1e-4;u.divideScalar(l);let w=v3(0,0,1);w.addScaledVector(u,-w.dot(u));if(w.lengthSq()<.01){w=v3(1,0,0);w.addScaledVector(u,-w.dot(u))}w.normalize();const v=new THREE.Vector3().crossVectors(u,w);return{...z,t:1,a:a.a,l,r1:a.r1,r2:a.r2,f:a.fl,R:[v.x,v.y,v.z,u.x,u.y,u.z,w.x,w.y,w.z]}}
    const M=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...a.r)).elements;return{...z,t:0,a:a.p,s:a.s,R:[M[0],M[1],M[2],M[4],M[5],M[6],M[8],M[9],M[10]]}});
  const n=Q.length,ds=new Float64Array(n),gx=new Float64Array(n),gy=new Float64Array(n),gz=new Float64Array(n),F={d:0,x:0,y:0,z:0};
  const field=(x,y,z)=>{let mn=1e9;for(let i=0;i<n;i++){const q=Q[i],R_=q.R,X=x-q.a[0],Y=y-q.a[1],Z=z-q.a[2];let a=X*R_[0]+Y*R_[1]+Z*R_[2],b=X*R_[3]+Y*R_[4]+Z*R_[5],c=X*R_[6]+Y*R_[7]+Z*R_[8],d;
      if(q.t){const t=b<0?0:b>q.l?1:b/q.l;b-=t*q.l;const f=q.f,cc=c/f,L=Math.sqrt(a*a+b*b+cc*cc)||1e-6;d=L-(q.r1+(q.r2-q.r1)*t);a/=L;b/=L;c=cc/f/L;const g=Math.sqrt(a*a+b*b+c*c)||1;d/=g;a/=g;b/=g;c/=g}
      else{const s=q.s;a/=s[0];b/=s[1];c/=s[2];const k0=Math.sqrt(a*a+b*b+c*c)||1e-6;a/=s[0];b/=s[1];c/=s[2];const k1=Math.sqrt(a*a+b*b+c*c)||1e-6;d=k0*(k0-1)/k1;a/=k1;b/=k1;c/=k1}
      ds[i]=d;gx[i]=a*R_[0]+b*R_[3]+c*R_[6];gy[i]=a*R_[1]+b*R_[4]+c*R_[7];gz[i]=a*R_[2]+b*R_[5]+c*R_[8];if(d<mn)mn=d}
    let S=0,A=0,B=0,C=0;for(let i=0;i<n;i++){const w=Math.exp((mn-ds[i])/k);if(w<1e-4)continue;S+=w;A+=w*gx[i];B+=w*gy[i];C+=w*gz[i]}
    F.d=mn-k*Math.log(S);F.x=A/S;F.y=B/S;F.z=C/S;F.mn=mn;return F};
  const P_=[],N_=[],C_=[],G_=[],I_=[],kc=o.kc||.02,lo=o.cut0??-1e9,hi=o.cut1??1e9;
  const pull=(v,it=6)=>{for(let j=0;j<it;j++){field(v[0],v[1],v[2]);const g=Math.max(.55,Math.hypot(F.x,F.y,F.z)),s=F.d/g/g;if(Math.abs(F.d)<4e-4)break;v[0]-=F.x*s;v[1]-=F.y*s;v[2]-=F.z*s}field(v[0],v[1],v[2]);const l=Math.hypot(F.x,F.y,F.z)||1;return[F.x/l,F.y/l,F.z/l]};
  const AO=(v,N,h=.17)=>{field(v[0]+N[0]*h,v[1]+N[1]*h,v[2]+N[2]*h);return .60+.40*clamp(F.d/h,0,1)};
  P.forEach((a,pi)=>{const q=Q[pi];let g;const v=[];let ix;
    if(a.k=='cp'){const R1=Math.max(a.r1,a.r2),m_=Math.max(6,Math.round((8+R1*26)*FQ())),cp=R1<.09?2:R1<.2||LOD<1?3:4,md=Math.max(2,Math.min(7,Math.round(q.l/R1*1.5*FQ()))),ring=[];for(let j=0;j<=cp;j++){const t=-Math.PI/2*(1-j/cp);ring.push([Math.cos(t)*a.r1,Math.sin(t)*a.r1])}for(let j=1;j<md;j++){const t=j/md;ring.push([a.r1+(a.r2-a.r1)*t,t*q.l])}for(let j=0;j<=cp;j++){const t=Math.PI/2*j/cp;ring.push([Math.cos(t)*a.r2,q.l+Math.sin(t)*a.r2])}
      ix=[];const R_=q.R;ring.forEach(([r,y],j)=>{for(let i=0;i<=m_;i++){const t=i/m_*6.28319,A=Math.cos(t)*r,C=Math.sin(t)*r*a.fl;v.push([a.a[0]+A*R_[0]+y*R_[3]+C*R_[6],a.a[1]+A*R_[1]+y*R_[4]+C*R_[7],a.a[2]+A*R_[2]+y*R_[5]+C*R_[8]]);if(j&&i){const z=j*(m_+1)+i,w=z-m_-1;ix.push(w-1,z-1,w,w,z-1,z)}}})}
    else{g=rawGeo('s',Math.max(Math.max(...a.s)>.7?20:Math.max(...a.s)>.3?14:7,Math.round((8+Math.max(...a.s)*22)*FQ())));const p=g.attributes.position,R_=q.R;for(let i=0;i<p.count;i++){const A=p.getX(i)*a.s[0],B=p.getY(i)*a.s[1],C=p.getZ(i)*a.s[2];v.push([a.p[0]+A*R_[0]+B*R_[3]+C*R_[6],a.p[1]+A*R_[1]+B*R_[4]+C*R_[7],a.p[2]+A*R_[2]+B*R_[5]+C*R_[8]])}ix=g.index.array}
    const b0=P_.length/3,keep=new Uint8Array(v.length),mp=new Int32Array(v.length).fill(-1);v.forEach((w,i)=>{field(w[0],w[1],w[2]);keep[i]=F.d>-k*2.6-.012?1:0});
    for(let t=0;t<ix.length;t+=3){const T=[ix[t],ix[t+1],ix[t+2]];if(!T.some(i=>keep[i]))continue;for(const i of T){if(mp[i]<0){mp[i]=P_.length/3;const w=v[i],N=pull(w);let S=0,r=0,gg=0,b=0,gl=0;for(let j=0;j<n;j++){const e=Math.exp((F.mn-ds[j])/kc);if(e<1e-3)continue;const c=Q[j].c;S+=e;r+=e*c[0];gg+=e*c[1];b+=e*c[2];gl+=e*Q[j].gl}let ao=AO(w,N);if(w[1]<lo){w[1]=lo;ao=.6}if(w[1]>hi)w[1]=hi;P_.push(...w);N_.push(...N);C_.push(r/S*ao,gg/S*ao,b/S*(ao*.92+.08));G_.push(gl/S)}I_.push(mp[i])}}});
  /* mảng màu dán sát bề mặt */
  for(const a of D){const c=col3(a.c),M=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...a.r,a.yx?'YXZ':'XYZ')).elements,ns=Math.max(10,Math.round((12+Math.max(...a.s)*28)*Math.min(1,FQ()*1.15))),nr=Math.max(2,Math.round((2+Math.max(...a.s)*5)*FQ())),b0=P_.length/3;
    const put=(u,w,rh)=>{let t=a.far||1.1;const X=a.p[0]+M[0]*u+M[4]*w,Y=a.p[1]+M[1]*u+M[5]*w,Z=a.p[2]+M[2]*u+M[6]*w,p=[0,0,0];for(let j=0;j<26;j++){p[0]=X+M[8]*t;p[1]=Y+M[9]*t;p[2]=Z+M[10]*t;field(...p);if(F.d<.003)break;t-=F.d*.9}const N=pull(p,3),e=(a.h+(LOD<1?.012:.003))*(1-Math.pow(rh,6)*.95),ao=AO(p,N);for(let j=0;j<3;j++)p[j]+=N[j]*e;P_.push(...p);const tl=Math.pow(rh,6)*.35,tx=(M[0]*u+M[4]*w)/a.s[0],ty=(M[1]*u+M[5]*w)/a.s[1];const nx=N[0]+tx*tl,ny=N[1]+ty*tl,l=Math.hypot(nx,ny,N[2]);N_.push(nx/l,ny/l,N[2]/l);C_.push(c.r*ao,c.g*ao,c.b*(ao*.92+.08));G_.push(a.gl||0)};
    put(0,0,0);for(let j=1;j<=nr;j++)for(let i=0;i<ns;i++){const t=i/ns*6.28319,f=a.pen?.86/Math.cos(((t+.31416)%1.25664)-.62832)*1:1,rh=j/nr;put(Math.cos(t+1.5708)*a.s[0]*rh*f,Math.sin(t+1.5708)*a.s[1]*rh*f,rh)}
    for(let i=0;i<ns;i++)I_.push(b0,b0+1+i,b0+1+(i+1)%ns);for(let j=1;j<nr;j++)for(let i=0;i<ns;i++){const p=b0+1+(j-1)*ns+i,q=b0+1+(j-1)*ns+(i+1)%ns;I_.push(p,p+ns,q,q,p+ns,q+ns)}}
  const out={k:'F',mt:o.mt,P:new Float32Array(P_),N:new Float32Array(N_),C:new Float32Array(C_),L:new Float32Array(G_),I:new Uint32Array(I_)};if(FUS.size>140)FUS.delete(FUS.keys().next().value);FUS.set(key,out);return out}
/* tự hàn các khối cầu, chóp cùng màu trong một danh sách */
const c2c=a=>{const e=new THREE.Euler(...a.r),u=v3(0,a.s[1],0).applyEuler(e),r=Math.max(a.s[0],a.s[2]);return cap(a.c,a.p,[a.p[0]+u.x*.9,a.p[1]+u.y*.9,a.p[2]+u.z*.9],r*.92,r*.16,a.gl,Math.max(.4,a.s[2]/r))};
const auto=(L,k=.05,cs,o={},D=[])=>{const M=new Map(),R_=[];for(const a of L){if((a.k=='s'||a.k=='c'&&Math.max(...a.r.map(Math.abs))<2)&&(cs?cs.includes(a.c):(a.gl||0)<=.95)&&(a.gl||0)<1.05&&!(o.nw&&a.c=='#ffffff')){const q=M.get(a.c)||[];q.push(a);M.set(a.c,q)}else R_.push(a)}for(const[,q]of M)if(q.length<2&&!cs)R_.push(...q);else R_.unshift(fuse(k,q.map(a=>a.k=='c'?c2c(a):a),D,o));return R_};

/* tàu dừa: gân giữa cong, hai bên là các lá chét gập nhẹ */
function fronds(cx,cy,n,len,ca,cb){const P=[],N=[],C=[],L=[],I=[],A=col3(ca),B=col3(cb),K=LOD<1?9:14,up=v3(0,1,0);for(let f=0;f<n;f++){const a=f/n*6.283+(f%2)*.18,l=len*(.88+.2*((f*7)%3)/2),dir=v3(Math.cos(a),0,Math.sin(a)),sd=v3(-dir.z,0,dir.x),at=t=>v3(cx+dir.x*l*t,cy+.42*Math.sin(t*2.1)-1.15*t*t,dir.z*l*t);
    for(let j=0;j<K;j++){const t=.06+j/K*.92,p=at(t),q=at(Math.min(1,t+.8/K)),w=.66*Math.sin(Math.PI*Math.min(1,.16+t*.80));for(const s of[-1,1]){const b=P.length/3,o=p.clone().addScaledVector(sd,s*w).addScaledVector(dir,w*.45);o.y-=w*.5;const m_=p.clone().lerp(o,.45).addScaledVector(dir,-.045);m_.y+=.03;const m2=p.clone().lerp(o,.5).addScaledVector(dir,.075);m2.y+=.03;const nn=v3(sd.x*s*.35,1,sd.z*s*.35).normalize();[[p,.75],[m_,.9],[m2,1],[o,1.12],[q,.8]].forEach(([v,k])=>{const c=A.clone().lerp(B,clamp(t*.6+(j%2)*.2+(f%3)*.12,0,1));P.push(v.x,v.y,v.z);N.push(nn.x,nn.y,nn.z);C.push(c.r*k,c.g*k,c.b*k);L.push(-1)});I.push(b,b+1,b+2,b+1,b+3,b+2,b,b+2,b+4)}}
  }return{k:'F',P:new Float32Array(P),N:new Float32Array(N),C:new Float32Array(C),L:new Float32Array(L),I:new Uint32Array(I)}}
