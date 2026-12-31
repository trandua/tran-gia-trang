/* ===== LỚP 3D: Three.js + WebGL 2 + shader GLSL tự viết =====
   Một canvas duy nhất nằm dưới giao diện. Không có WebGL 2 thì trả về bản vẽ 2D (SVG). */
const G3={on:false,q:1,t:0,sc:null};
/* ---------- Shader ---------- */
const GL_NOISE=`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
vec2 h22(vec2 p){p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)));return fract(sin(p)*43758.5453);}
float voro(vec2 p,float t){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h22(i+g);o=.5+.32*sin(t+6.2831*o);float d=length(g+o-f);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}return d2-d1;}`;
/* Hình dạng bờ đảo: dùng chung cho JS (đặt vật) và GLSL (bọt sóng) */
const GL_ISLE=`
float isle(vec2 p,vec4 I,float s){vec2 q=(p-I.xy)/I.zw;float a=atan(q.y,q.x);float r=1.+.07*sin(3.*a+s)+.05*sin(5.*a+s*2.3)+.03*sin(9.*a+s*4.1);return length(q)/r;}`;
const isleD=(x,z,I,s)=>{const a=(x-I[0])/I[2],b=(z-I[1])/I[3],t=Math.atan2(b,a),r=1+.07*Math.sin(3*t+s)+.05*Math.sin(5*t+s*2.3)+.03*Math.sin(9*t+s*4.1);return Math.hypot(a,b)/r};
const U={time:{value:0},sun:{value:null},fogC:{value:null},fog:{value:new Float32Array([40,120])},amb:{value:null},rimC:{value:null},shT:{value:null},shM:{value:null},soft:{value:0},pl:{value:null}};
/* Bóng đổ thật: vẽ độ sâu nhìn từ mặt trời, rồi lấy mẫu làm mềm 9 điểm */
const GL_SH=`uniform sampler2D uShT;uniform mat4 uShM;uniform float uSoft;
float shad(vec3 p){if(uSoft<.5)return 1.;vec3 q=(uShM*vec4(p,1.)).xyz*.5+.5;if(q.x<.01||q.y<.01||q.x>.99||q.y>.99||q.z>1.)return 1.;float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec4 c=texture2D(uShT,q.xy+vec2(x,y)/900.);s+=step(q.z-.0035,dot(c.rgb,vec3(1.,1./255.,1./65025.)));}return s/9.;}`;
/* Tô bóng hoạt hình: 3 nấc sáng, viền sáng, bóng loáng, đung đưa theo gió, chớp trắng khi trúng đòn */
const TOON_V=`
uniform float uTime,uSway,uWob;attribute float gl,mt;attribute vec3 sn;attribute vec2 lu;varying vec3 vN,vP,vC,vO;varying float vG,vM;varying vec2 vL;
void main(){vec3 p=position,n=normal;vG=gl;vM=mt;vO=position;vL=lu;
#ifdef USE_COLOR
 vC=color;
#else
 vC=vec3(1.);
#endif
 if(uWob>0.){float w=sin(p.y*3.+uTime*2.4)*cos(p.x*2.6+uTime*1.7)*uWob;p+=sn*w;}
 vec4 w=vec4(p,1.);
#ifdef USE_INSTANCING
 w=instanceMatrix*w;n=mat3(instanceMatrix)*n;
#endif
 if(uSway>0.){vec4 b=modelMatrix*w;float k=max(p.y,0.);w.x+=sin(uTime*1.6+b.x*.9+b.z*.7)*uSway*k*k;}
 w=modelMatrix*w;vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);gl_Position=projectionMatrix*viewMatrix*w;}`;
const TOON_F=`
uniform vec3 uSun,uFogC,uAmb,uRimC,uFlashC;uniform vec2 uFog;uniform float uTime,uFlash,uRim,uOp;varying vec3 vN,vP,vC,vO;varying float vG,vM;varying vec2 vL;${GL_NOISE}${GL_SH}
/* chất liệu: 1 vải, 2 gỗ, 3 lông mượt, 4 nan lá, 5 đá, 6 tóc, 7 chùm lá */
void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vP),B=vC;if(!gl_FrontFacing&&vG>-.5)N=-N;float G=max(vG,0.),M=floor(vM+.5),z0=length(cameraPosition-vP),near=smoothstep(26.,9.,z0),vel=0.,sss=1.;
 if(M==7.){vec2 q=vL;float r=length(q),a=atan(q.y,q.x);float k=.60+.34*abs(cos(a*2.5+vO.x*9.));k=mix(k,1.,smoothstep(.55,.2,r));if(r>k*.98)discard;B*=.80+.34*smoothstep(.1,.95,r)+.10*smoothstep(.05,.0,abs(fract((a+vO.x*3.6)/1.2566)-.5)*r);}
 else if(M==1.){vec3 a3=abs(N);vec2 q=(a3.z>a3.x&&a3.z>a3.y?vO.xy:a3.x>a3.y?vO.zy:vO.xz)*58.;float w=sin(q.x)*sin(q.y);B*=1.+w*.07*near;B*=.95+.10*vn(vO.xy*5.);G=0.;vel=.5;}
 else if(M==2.){vec2 q=vec2(atan(vO.z,vO.x)*1.3+vO.x*4.+vO.z*3.,vO.y);float n=vn(vec2(q.x*5.,q.y*.9+vn(q*2.)*.8)),g=vn(vec2(q.x*22.,q.y*1.6));B*=.80+.34*n;B*=1.-.20*smoothstep(.60,.80,g)*mix(.4,1.,near);G*=.2;}
 else if(M==3.){vec3 w=abs(N)+.05;w/=w.x+w.y+w.z;vec3 q=vO*vec3(44.,26.,44.);float n=vn(q.zy)*w.x+vn(q.xz)*w.y+vn(q.xy+7.)*w.z;B*=1.+(n-.5)*.16*near;B*=.95+.10*vn(vO.xy*2.6);G*=.35;vel=1.;}
 else if(M==4.){float r=length(vO.xz),a=atan(vO.z,vO.x);B*=.90+.14*smoothstep(.2,.5,abs(fract(r*17.)-.5))*near;B*=.94+.09*vn(vec2(a*26.,r*3.));G=0.;}
 else if(M==5.){vec2 q=vO.xz*2.6+vO.y*vec2(1.7,2.3);float n=fbm(q);vec3 sx=dFdx(vP),sy=dFdy(vP),r1=cross(sy,N),r2=cross(N,sx);float dt=dot(sx,r1);N=normalize(N-clamp(sign(dt)*(dFdx(n)*r1+dFdy(n)*r2)/max(abs(dt),1e-6),-1.,1.)*.15);B*=.72+.56*n;B=mix(B,B*vec3(.72,1.05,.55)+vec3(.02,.07,.0),smoothstep(.55,.95,vN.y+(n-.5)*.8)*.75);G=0.;sss=0.;}
 else if(M==6.){float a=atan(vO.x,vO.z+.1);float s=vn(vec2(a*15.,vO.y*1.4))*.6+vn(vec2(a*34.,vO.y*2.))*.4;B*=.80+.42*s;float y=abs(dot(normalize(cross(N,vec3(1.,0.,0.))),normalize(uSun+V)));B+=B*pow(max(0.,1.-abs(y-.12)*2.4),6.)*.35;G=0.;vel=.3;}
 float d=dot(N,uSun)*.5+.5;float r=smoothstep(.34,.42,d)*.55+smoothstep(.62,.7,d)*.45;
 vec3 c=mix(B*uAmb,B,r);
 {float sh=shad(vP+N*.05),nl=dot(N,uSun),l=smoothstep(-.45,1.,nl)*mix(.14,1.,sh);vec3 am=mix(vec3(.50,.52,.50),vec3(.68,.75,.88),N.y*.5+.5)*(uAmb/vec3(.6,.66,.8));c=B*(am+vec3(1.,.9,.72)*l*.60);
  if(M!=7.){c+=B*B*vec3(.34,.13,.07)*smoothstep(-.55,.05,nl)*smoothstep(.65,.05,nl)*sss*(.4+.6*sh);}r=l;}
 vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.),f=pow(1.-max(dot(N,V),0.),3.);
 if(G<.95){float g=min(G,1.);vec3 R=reflect(-V,N);c+=(pow(nh,mix(14.,70.,g))*(.05+.42*g)*(.3+.7*r))*vec3(1.,.97,.9)+mix(B*.4,vec3(.80,.9,1.),smoothstep(-.1,.7,R.y))*f*g*.35;}
 else{float sp=pow(nh,mix(18.,90.,min(G,1.)));c+=smoothstep(.4,.6,sp)*vec3(.55)*min(G,1.)+sp*.10*step(M,.5);}
 c+=mix(uRimC,B*1.5,vel*.7)*f*uRim*(.35+.65*r)*(M==7.?.25:1.);
 c=mix(c,vC*(1.1+.25*sin(uTime*3.+vP.y*2.)),clamp(G-1.,0.,1.));
 c=mix(c,uFlashC,uFlash);
 float z=length(cameraPosition-vP);c=mix(c,uFogC,smoothstep(uFog.x,uFog.y,z));
 gl_FragColor=vec4(c,uOp);}`;
const OUT_V=`attribute vec3 sn;uniform float uW,uTime,uWob;varying vec3 vP;void main(){vec3 p=position;if(uWob>0.){p+=sn*sin(p.y*3.+uTime*2.4)*cos(p.x*2.6+uTime*1.7)*uWob;}vec4 w=modelMatrix*vec4(p+sn*uW,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const OUT_F=`uniform vec3 uC,uFogC;uniform vec2 uFog;varying vec3 vP;void main(){float z=length(cameraPosition-vP);gl_FragColor=vec4(mix(uC,uFogC,smoothstep(uFog.x,uFog.y,z)),1.);}`;
const SKY_V=`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*50.,1.);gl_Position=p.xyww;}`;
const SKY_F=`uniform vec3 uTop,uBot,uSun;uniform float uTime,uDark,uCl;varying vec3 vD;${GL_NOISE}
void main(){vec3 d=normalize(vD);float h=clamp(d.y,0.,1.);vec3 c=mix(uBot,uTop,smoothstep(-.02,.55,h));
 float s=max(dot(d,uSun),0.);c+=mix(vec3(1.,.93,.7),vec3(.6,.7,1.),uDark)*(smoothstep(.9965,.998,s)*.9+pow(s,60.)*.25+pow(s,8.)*.12);
 if(uDark>.5){vec2 g=d.xz/(abs(d.y)+.25)*26.;vec2 i=floor(g);float r=h21(i);float st=smoothstep(.09,.0,length(fract(g)-.5))*step(.86,r)*(.5+.5*sin(uTime*2.+r*60.));c+=st;
  float n=fbm(d.xz/(d.y+.4)*2.2+uTime*.01);c+=vec3(.35,.2,.6)*smoothstep(.5,.85,n)*.6+vec3(.1,.35,.5)*smoothstep(.55,.9,fbm(d.xy*3.+4.))*.5;}
 else if(d.y>.0){vec2 p=d.xz/(d.y+.18)*1.15;float n=fbm(p+uTime*.012);float k=smoothstep(.52,.6,n)*smoothstep(.0,.16,d.y)*uCl;float l=smoothstep(.5,.72,fbm(p+uTime*.012+vec2(.09,.14)));c=mix(c,mix(vec3(1.),uBot*.9+.05,l*.55),k*.92);}
 gl_FragColor=vec4(c,1.);}`;
const SEA_V=`uniform float uTime;varying vec3 vP;varying float vH;
void main(){vec4 w=modelMatrix*vec4(position,1.);float a=sin(w.x*.45+uTime*1.1)*.10+sin(w.z*.62-uTime*.9+w.x*.2)*.09+sin((w.x+w.z)*1.3+uTime*1.8)*.035;w.y+=a;vH=a;vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const SEA_F=`uniform float uTime;uniform vec4 uI[4];uniform float uS[4];uniform vec3 uDeep,uShal,uFogC,uSun;uniform vec2 uFog;varying vec3 vP;varying float vH;${GL_NOISE}${GL_ISLE}
void main(){vec2 p=vP.xz;float d=9.;for(int i=0;i<4;i++)d=min(d,isle(p,uI[i],uS[i]));
 vec3 N=normalize(vec3(-cos(p.x*.45+uTime*1.1)*.05-.05*cos((p.x+p.y)*1.3+uTime*1.8),1.,-cos(p.y*.62-uTime*.9+p.x*.2)*.06));
 vec3 V=normalize(cameraPosition-vP);float sh=smoothstep(1.75,1.0,d);
 vec3 c=mix(uDeep,uShal,sh*.85+vH*.6);
 float v=voro(p*.55+vec2(uTime*.07,0.),uTime*.8);float ca=smoothstep(.07,.0,v);c+=ca*mix(vec3(.05,.10,.11),vec3(.22,.28,.25),sh);
 float wob=vn(p*1.1+uTime*.25)*.10;float ring=sin((d+wob)*34.-uTime*1.8);float foam=smoothstep(.72,.9,ring)*smoothstep(1.34,1.05,d)*.75+smoothstep(1.075,1.045,d+wob*.45);c=mix(c,vec3(.96,1.,.98),clamp(foam,0.,1.)*.88);
 float fr=pow(1.-max(dot(N,V),0.),4.);c=mix(c,uFogC,fr*.45);
 vec3 H=normalize(uSun+V);float g=pow(max(dot(N,H),0.),160.);c+=g*.7+step(.985,vn(p*3.1+uTime*.5))*step(.4,sin(uTime*2.+p.x*9.))*.22;
 float z=length(cameraPosition-vP);c=mix(c,uFogC,smoothstep(uFog.x,uFog.y,z));gl_FragColor=vec4(c,1.);}`;
const LAND_F=`uniform vec3 uSand,uLand,uEdge,uFogC,uSun,uAmb;uniform vec2 uFog;uniform float uTime,uLava,uSnow;varying vec3 vP,vN;varying float vH,vY;${GL_NOISE}
void main(){vec3 N=normalize(vN);float n=fbm(vP.xz*1.3),b=vn(vP.xz*6.);vec3 c=mix(uSand,uLand,smoothstep(.62,.8,vH+n*.35-.1));
 c=mix(c,uLand*1.12,smoothstep(.55,.6,fbm(vP.xz*.55+3.))*step(.8,vH)*.32);c*=.96+.08*step(.62,b);
 c=mix(c,uEdge,smoothstep(.78,.55,N.y));c=mix(c,uSand*.72,smoothstep(.12,-.1,vY));
 if(uSnow>.5)c+=step(.93,h21(floor(vP.xz*9.)))*.12*(.5+.5*sin(uTime*3.+vP.x*20.));
 if(uLava>.5){float v=voro(vP.xz*.5,uTime*.25+2.);float l=smoothstep(.10,.02,v)*step(.85,vH);c=mix(c,mix(vec3(1.,.32,.08),vec3(1.,.85,.3),.5+.5*sin(uTime*2.+vP.x*2.+vP.z)),l*.9);}
 float d=dot(N,uSun)*.5+.5;float r=smoothstep(.4,.5,d)*.6+smoothstep(.66,.78,d)*.4;c=mix(c*uAmb,c,r);
 float z=length(cameraPosition-vP);c=mix(c,uFogC,smoothstep(uFog.x,uFog.y,z));gl_FragColor=vec4(c,1.);}`;
const LAND_V=`attribute float ht;varying vec3 vP,vN;varying float vH,vY;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vH=ht;vY=position.y;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;
const LAVA_F=`uniform float uTime;varying vec3 vP;varying vec2 vU;${GL_NOISE}void main(){float n=fbm(vP.xz*1.6+vec2(uTime*.2,-uTime*.35)+fbm(vP.xy*2.+uTime*.2));vec3 c=mix(vec3(.75,.1,.03),vec3(1.,.5,.1),smoothstep(.3,.6,n));c=mix(c,vec3(1.,.95,.55),smoothstep(.62,.8,n));gl_FragColor=vec4(c,1.);}`;
const HOLE_F=`uniform float uTime;varying vec2 vU;${GL_NOISE}void main(){vec2 p=vU*2.-1.;float r=length(p),a=atan(p.y,p.x);float s=fbm(vec2(a*1.6+log(r+.05)*3.5+uTime*1.2,r*5.-uTime*.8));float k=smoothstep(1.,.62,r)*smoothstep(.30,.42,r);vec3 c=mix(vec3(1.,.42,.12),vec3(1.,.9,.6),smoothstep(.45,.75,s));c=mix(c,vec3(.55,.3,1.),smoothstep(.6,1.,r));gl_FragColor=vec4(c*k*(.5+s),k*smoothstep(.25,.6,s));}`;
const SPR_V=`varying vec2 vU;varying vec3 vP;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`;
const BLOB_F=`varying vec2 vU;uniform float uOp;void main(){float d=length(vU*2.-1.);gl_FragColor=vec4(.03,.12,.16,smoothstep(1.,.35,d)*uOp);}`;
const BEAM_F=`varying vec2 vU;uniform float uTime;void main(){float e=smoothstep(0.,.45,vU.y)*smoothstep(1.,.55,vU.y);gl_FragColor=vec4(1.,.95,.62,e*pow(1.-vU.x,1.3)*.5);}`;
/* Hạt hiệu ứng: hình dạng theo nguyên tố, vẽ hoàn toàn trong shader */
const FX_V=`attribute vec3 vel;attribute vec4 dat;uniform float uTime,uPx;varying float vL,vK;varying vec3 vC;varying float vR;void main(){float a=(uTime-dat.x)/dat.y;vL=a;vK=dat.w;vC=color;vR=dat.x*37.;float t=uTime-dat.x;vec3 p=position+vel*t;p.y+=(dat.w==1.?1.2:-3.4)*t*t*.5*(dat.w==3.?.25:1.);if(dat.w==2.)p.x+=sin(t*7.+vR)*.25;vec4 m=viewMatrix*vec4(p,1.);gl_Position=(a<0.||a>1.)?vec4(2.,2.,2.,1.):projectionMatrix*m;gl_PointSize=dat.z*uPx/-m.z*(dat.w==1.?1.-a*.6:1.);}`;
const FX_F=`varying float vL,vK,vR;varying vec3 vC;uniform float uTime;${GL_NOISE}void main(){vec2 p=gl_PointCoord*2.-1.;float a=0.;vec3 c=vC;float s=sin(vR+vL*5.),k=cos(vR+vL*5.);
 if(vK==1.){float n=vn(p*2.5+vec2(vR,-uTime*4.));float d=length(p*vec2(1.,.8)+vec2(0.,.15))+n*.5;a=smoothstep(.95,.55,d);c=mix(vec3(1.,.95,.55),mix(vec3(1.,.45,.08),vec3(.8,.12,.05),vL),smoothstep(.2,.8,d));}
 else if(vK==2.){p=mat2(k,-s,s,k)*p;float d=abs(p.y)-(1.-p.x*p.x)*.45;a=smoothstep(.06,.0,d)*step(abs(p.x),.98);c*=.85+.3*step(0.,p.y);c=mix(c,c*.6,smoothstep(.06,.0,abs(p.y)));}
 else if(vK==3.){float d=length(p);a=smoothstep(1.,.86,d);c=mix(c,vec3(1.),smoothstep(.55,.95,d)*.6+smoothstep(.28,.18,length(p-vec2(-.35,-.35))));a*=.92;}
 else if(vK==4.){float y=p.y,x=p.x-(abs(fract(y*1.3+vR)-.5)-.25)*1.3;a=smoothstep(.22,.05,abs(x))*smoothstep(1.,.7,abs(y));c=mix(vec3(1.),c,smoothstep(.0,.2,abs(x)));}
 else{p=mat2(k,-s,s,k)*p;float d=abs(p.x)+abs(p.y);float st=max(0.,1.-abs(p.x)*abs(p.y)*14.-d*.75);a=smoothstep(.1,.5,st);c=mix(c,vec3(1.),smoothstep(.55,.0,d));}
 if(a<.02)discard;gl_FragColor=vec4(c,a*smoothstep(1.,.75,vL));}`;
const BUB_V=`attribute vec4 bp;attribute float bs;uniform vec2 uRes;varying vec2 vU;varying float vS;void main(){vU=uv*2.-1.;vS=bs;vec2 c=bp.xy+position.xy*bp.z*2.;gl_Position=vec4(c.x/uRes.x*2.-1.,1.-c.y/uRes.y*2.,0.,bp.w>0.?1.:0.);}`;
const BUB_F=`varying vec2 vU;varying float vS;uniform float uTime;${GL_NOISE}void main(){float a=atan(vU.y,vU.x);float r=length(vU)*(1.06+.018*sin(a*3.+uTime*2.5+vS)+.012*sin(a*5.-uTime*3.));if(r>1.)discard;float z=sqrt(1.-r*r);vec3 N=vec3(vU,z);float f=pow(1.-z,1.7);float b=f*2.2+vn(vU*2.2+vec2(uTime*.35,vS))*1.1+vU.y*.6+uTime*.12;vec3 ir=.55+.45*cos(6.2831*(b+vec3(0.,.33,.67)));vec3 c=mix(vec3(.90,.98,1.),ir,.28+f*.5);float al=.60+f*.4;float sp=smoothstep(.93,.97,dot(N,normalize(vec3(-.45,.55,.72))))+.55*smoothstep(.96,.985,dot(N,normalize(vec3(.5,-.55,.68))));c+=sp;al=max(al,sp);c=mix(c,vec3(1.),smoothstep(.93,.985,r)*.75);gl_FragColor=vec4(c,al*smoothstep(1.,.985,r));}`;
const SHD_F=`varying vec3 vP,vN;uniform float uTime,uOp;uniform vec3 uC;void main(){vec3 V=normalize(cameraPosition-vP);float f=pow(1.-abs(dot(normalize(vN),V)),2.);vec2 h=vP.xy*3.2;h.x+=step(1.,mod(floor(h.y*1.15),2.))*.5;vec2 g=abs(fract(h)-.5);float e=smoothstep(.40,.47,max(g.x,g.y));float w=.5+.5*sin(vP.y*4.-uTime*6.);gl_FragColor=vec4(uC+f*.5,(f*.9+e*.35*w)*uOp);}`;
const SHD_V=`varying vec3 vP,vN;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}`;

/* ---------- Dựng khối bằng mã ---------- */
const col3=h=>new THREE.Color(h);
const RAW={};let LOD=1;const seg=n=>Math.max(8,Math.round(n*LOD));
const rawGeo=(k,x)=>{if(k=='s')x=seg(x||22);const id=k+(typeof x=='object'?JSON.stringify(x)+(x.tp?x.tp.toString():''):x||'');if(RAW[id])return RAW[id];let g;const T=THREE;
  if(k=='s')g=new T.SphereGeometry(1,x||22,(x||22)*.7|0);else if(k=='h')g=new T.SphereGeometry(1,20,10,0,6.2832,0,Math.PI/2);
  else if(k=='c')g=new T.ConeGeometry(1,1,x||16,1).translate(0,.5,0);else if(k=='y')g=new T.CylinderGeometry(x??1,1,1,18,1).translate(0,.5,0);
  else if(k=='b')g=new T.BoxGeometry(1,1,1);else if(k=='rb')g=roundBox();else if(k=='t')g=new T.TorusGeometry(1,x||.25,8,22);else if(k=='ta')g=new T.TorusGeometry(1,x||.2,8,18,Math.PI);
  else if(k=='i')g=new T.IcosahedronGeometry(1,x||0);else if(k=='p')g=new T.CylinderGeometry(1,1,1,x||6).translate(0,.5,0);else if(k=='py')g=new T.ConeGeometry(1,1,4,1).rotateY(Math.PI/4).translate(0,.5,0);
  else if(k=='x'){const sh=new T.Shape();x.p.forEach((q,i)=>i?(q.length==4?sh.quadraticCurveTo(...q):sh.lineTo(...q)):sh.moveTo(...q));sh.closePath();g=new T.ExtrudeGeometry(sh,{depth:x.d??.08,bevelEnabled:true,bevelThickness:x.b??.04,bevelSize:x.b??.04,bevelSegments:2,curveSegments:8});g.translate(0,0,-(x.d??.08)/2)}
  else if(k=='u'){g=new T.TubeGeometry(new T.CatmullRomCurve3(x.p.map(q=>new T.Vector3(...q))),x.n||24,x.r,8,false);if(x.tp){const P_=g.attributes.position,n=(x.n||24)+1,cv=new T.CatmullRomCurve3(x.p.map(q=>new T.Vector3(...q)));for(let i=0;i<n;i++){const c=cv.getPointAt(i/(n-1)),s=x.tp(i/(n-1));for(let j=0;j<9;j++){const q=i*9+j;P_.setXYZ(q,c.x+(P_.getX(q)-c.x)*s,c.y+(P_.getY(q)-c.y)*s,c.z+(P_.getZ(q)-c.z)*s)}}g.computeVertexNormals()}}
  else if(k=='l'){let ar=0;x.forEach((q,i)=>{const n=x[(i+1)%x.length];ar+=q[0]*n[1]-n[0]*q[1]});const pp=(ar<0?[...x].reverse():x).map(q=>new T.Vector2(...q));g=new T.LatheGeometry(pp,28)}
  for(const n of Object.keys(g.attributes))if(!['position','normal'].includes(n))g.deleteAttribute(n);return RAW[id]=g};
function roundBox(){const g=new THREE.BoxGeometry(1,1,1,5,5,5),p=g.attributes.position,n=g.attributes.normal,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const c=v.clone().clampScalar(-.36,.36),d=v.clone().sub(c).normalize();v.copy(c).addScaledVector(d,.14);p.setXYZ(i,v.x,v.y,v.z);n.setXYZ(i,d.x,d.y,d.z)}return g}
/* m(loại, màu, [vị trí], [tỉ lệ], [xoay], độ bóng (0..1, 2 = tự sáng), tham số) */
const m=(k,c,p=[0,0,0],s=1,r=[0,0,0],gl=0,x)=>({k,c,p,s:typeof s=='number'?[s,s,s]:s,r,gl,x});
const mir=L=>[...L,...L.map(a=>({...a,p:[-a.p[0],a.p[1],a.p[2]],r:[a.r[0],-a.r[1],-a.r[2]],fx:!a.fx}))];
let DET=1;/* hệ số chi tiết: linh thú nhỏ đi theo dùng ít mặt hơn */
const segOf=a=>{if(a.k!='s')return a.x;const R_=Math.max(...a.s);return Math.round(Math.max(7,Math.min(a.x||22,(9+R_*23)*DET)))};
function bake(L){let n=0,ni=0;const G=L.map(a=>{if(a.k=='F'){n+=a.L.length;ni+=a.I.length;return a}const g=rawGeo(a.k,segOf(a)),c=g.attributes.position.count;n+=c;ni+=g.index?g.index.count:c;return g});const P_=new Float32Array(n*3),N_=new Float32Array(n*3),C_=new Float32Array(n*3),L_=new Float32Array(n),SN=new Float32Array(n*3),MT=new Float32Array(n),I_=n>65535?new Uint32Array(ni):new Uint16Array(ni);let o=0,q_=0;const M4=new THREE.Matrix4(),N3=new THREE.Matrix3(),v=new THREE.Vector3(),e=new THREE.Euler(),q=new THREE.Quaternion();
  L.forEach((a,i)=>{const g=G[i];if(a.k=='F'){P_.set(a.P,o*3);N_.set(a.N,o*3);SN.set(a.N,o*3);C_.set(a.C,o*3);L_.set(a.L,o);MT.fill(a.mt||0,o,o+a.L.length);for(let t=0;t<a.I.length;t++)I_[q_++]=o+a.I[t];o+=a.L.length;return}const p=g.attributes.position,nr=g.attributes.normal,c=col3(a.c),b0=o;M4.compose(new THREE.Vector3(...a.p),q.setFromEuler(e.set(...a.r)),new THREE.Vector3(a.fx?-a.s[0]:a.s[0],a.s[1],a.s[2]));N3.getNormalMatrix(M4);const neg=M4.determinant()<0;
    for(let t=0;t<p.count;t++){v.fromBufferAttribute(p,t).applyMatrix4(M4);P_[o*3]=v.x;P_[o*3+1]=v.y;P_[o*3+2]=v.z;v.fromBufferAttribute(nr,t).applyMatrix3(N3).normalize();N_[o*3]=v.x;N_[o*3+1]=v.y;N_[o*3+2]=v.z;const ao=(a.gl||0)>1.05?1:.86+.14*clamp(v.y*.9+.75,0,1);C_[o*3]=c.r*ao;C_[o*3+1]=c.g*ao;C_[o*3+2]=c.b*(ao*.92+.08);L_[o]=a.gl||0;MT[o]=a.mt||0;o++}
    const ix=g.index,m=ix?ix.count:p.count;for(let t=0;t<m;t+=3){const A=ix?ix.getX(t):t,B=ix?ix.getX(t+1):t+1,D=ix?ix.getX(t+2):t+2;I_[q_++]=b0+A;I_[q_++]=b0+(neg?D:B);I_[q_++]=b0+(neg?B:D)}
    /* pháp tuyến trơn cho nét viền: gộp các đỉnh trùng vị trí để viền không bị rách */
    if(a.k=='s'||a.k=='t'||a.k=='u'&&!a.x.tp)SN.set(N_.subarray(b0*3,o*3),b0*3);else{const mp=new Map(),E=[];for(let t=b0;t<o;t++){const k=Math.round(P_[t*3]*500)*73856093^Math.round(P_[t*3+1]*500)*19349663^Math.round(P_[t*3+2]*500)*83492791;let z=mp.get(k);if(!z)mp.set(k,z=[0,0,0]);z[0]+=N_[t*3];z[1]+=N_[t*3+1];z[2]+=N_[t*3+2];E.push(z)}for(let t=b0;t<o;t++){const z=E[t-b0],l=Math.hypot(z[0],z[1],z[2])||1;SN[t*3]=z[0]/l;SN[t*3+1]=z[1]/l;SN[t*3+2]=z[2]/l}}});
  const g=new THREE.BufferGeometry(),A=(n,a,k)=>g.setAttribute(n,new THREE.BufferAttribute(a,k));A('position',P_,3);A('normal',N_,3);A('color',C_,3);A('gl',L_,1);A('mt',MT,1);A('sn',SN,3);g.setIndex(new THREE.BufferAttribute(I_,1));return g}
const toon=(o={})=>new THREE.ShaderMaterial({vertexShader:TOON_V,fragmentShader:TOON_F,vertexColors:true,side:o.dbl?THREE.DoubleSide:THREE.FrontSide,transparent:!!o.tr,uniforms:{uTime:U.time,uSun:U.sun,uFogC:U.fogC,uFog:U.fog,uAmb:U.amb,uRimC:U.rimC,uShT:U.shT,uShM:U.shM,uSoft:U.soft,uSway:{value:o.sway||0},uWob:{value:o.wob||0},uFlash:o.fl||{value:0},uFlashC:{value:col3(o.fc||'#ffffff')},uRim:{value:o.rim??.55},uOp:{value:o.op??1}}});
const outl=(c,w=.025,wob=0)=>new THREE.ShaderMaterial({vertexShader:OUT_V,fragmentShader:OUT_F,side:THREE.BackSide,uniforms:{uW:{value:w},uC:{value:col3(c)},uFogC:U.fogC,uFog:U.fog,uTime:U.time,uWob:{value:wob}}});
const sprM=(f,o={})=>new THREE.ShaderMaterial({vertexShader:SPR_V,fragmentShader:f,transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:o.add?THREE.AdditiveBlending:THREE.NormalBlending,uniforms:{uTime:U.time,uOp:{value:o.op??.35}}});
let _toonS,_toonW,_blobM;
const solid=(L,mat)=>new THREE.Mesh(bake(L),mat||(_toonS||(_toonS=toon())));
const blob=(r=1)=>{const b=new THREE.Mesh(new THREE.PlaneGeometry(r*2,r*2),_blobM||(_blobM=sprM(BLOB_F,{op:.5})));b.rotation.x=-Math.PI/2;b.renderOrder=1;return b};

/* ---------- Khởi động, vòng lặp ---------- */
G3.init=function(){
  try{if(typeof THREE=='undefined'||Store.db.set.g2d||/[?#&]2d/.test(location.href))return false;const c=document.createElement('canvas');c.id='gl';const gl=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return false;
    THREE.ColorManagement.enabled=false;const r=this.r=new THREE.WebGLRenderer({canvas:c,context:gl,antialias:true});r.outputColorSpace=THREE.LinearSRGBColorSpace;r.setClearColor('#0e6172');r.autoClear=false;document.body.prepend(c);this.c=c;
    U.shM.value=new THREE.Matrix4();U.sun.value=new THREE.Vector3(.45,.75,.5).normalize();U.fogC.value=col3('#bfe9f5');U.amb.value=new THREE.Vector3(.56,.62,.78);U.rimC.value=col3('#fff3d0');
    const tch=matchMedia('(pointer:coarse)').matches;this.dpr=Math.min(devicePixelRatio||1,tch?1.5:2);LOD=tch?.8:1;this.fit();addEventListener('resize',()=>this.fit());
    /* mất ngữ cảnh đồ họa (máy đổi ứng dụng, thiếu bộ nhớ): màn chơi vẫn chạy, chờ phục hồi */
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.lost=true;const S=Store.db.set,d=today();S.gl=S.gl?.d==d?{d,n:S.gl.n+1}:{d,n:1};if(S.gl.n>=3)S.g2d=1;Store.save();clearTimeout(this.lt);this.lt=setTimeout(()=>{if(!this.lost)return;this.giveUp()},6000)});
    c.addEventListener('webglcontextrestored',()=>{clearTimeout(this.lt);this.lost=false;this.fit()});
    this.on=true;document.body.classList.add('g3');this.cl=performance.now();requestAnimationFrame(t=>this.loop(t));return true}catch(e){console.warn('3D tắt:',e);this.on=false;document.body.classList.remove('g3');return false}};
/* 3D không trở lại: vẽ tiếp màn đang chơi bằng hình 2D, không làm mất lượt */
G3.giveUp=function(){this.on=false;const z=this.sc;this.sc=null;try{z?.bail?.();z?.off?.()}catch(e){}document.body.classList.remove('g3');const tz=$('#toast');tz.classList.add('low');setTimeout(()=>tz.classList.remove('low'),2700);UI.toast('Đồ họa 3D tạm nghỉ, game chuyển sang 2D');$$('.s3').forEach(e=>e.outerHTML=scene(+e.dataset.w||0));const h=this.off2;this.off2=null;if($('.game')){h&&h()}else if($('.adv'))home();else if($('.home'))map();else if($('.title'))title();else if($('.m3'))map();else if($('.garden'))garden()};
G3.fit=function(){this.w=innerWidth;this.h=innerHeight;this.r.setPixelRatio(this.dpr);this.r.setSize(this.w,this.h,false);this.vr=null};
/* vùng vẽ: đúng khung sân khấu trong giao diện */
G3.rect=function(){const e=this.sc?.el;if(!e||!e.isConnected)return[0,0,this.w,this.h];if(!this.vr||this.vk!==e||(this.fr&15)==0){const b=e.getBoundingClientRect();this.vr=[b.left,b.top,b.width,b.height];this.vk=e}return this.vr};
G3.set=function(s){if(this.sc)this.free(this.sc);this.sc=s||null;this.vr=null;return s};
G3.free=function(s){s.dead=true;s.scene.traverse(o=>{if(o.geometry&&!o.geometry.keep)o.geometry.dispose();if(o.isInstancedMesh)o.dispose();const M=o.material;if(M&&M!==_toonS&&M!==_blobM&&!Object.values(OUTC).includes(M))M.dispose()});s.off?.()};
/* bỏ hẳn một vật khỏi cảnh và trả lại bộ nhớ GPU */
G3.drop=function(o,keep){if(!o)return;o.parent?.remove(o);const sh=Object.values(OUTC);o.traverse(q=>{if(q.geometry&&!q.geometry.keep)q.geometry.dispose();if(q.isInstancedMesh)q.dispose();const M=q.material;if(M&&M!==_toonS&&M!==_blobM&&!sh.includes(M)&&!M.keep)M.dispose()})};
G3.loop=function(t){requestAnimationFrame(t=>this.loop(t));if(!this.on||document.hidden||this.lost)return;const raw=Math.max(0,t-this.cl)||0,dt=Math.min(.05,raw/1000);this.cl=t;this.fr=(this.fr||0)+1;
  if(this.sc&&this.sc.root&&!this.sc.root.isConnected)this.set(null);
  this.t+=dt;U.time.value=this.t%3600;this.tune(raw);const s=this.sc;if(this.slow&&this.fr%2)return;if(s){try{s.tick?.(this.slow?dt*2:dt,this.t)}catch(e){if(!s.er){s.er=1;console.error(e)}}if(this.sc!==s)return;const[x,y,w,h]=this.rect();if(w<2||h<2)return;this.r.setScissorTest(false);this.r.setViewport(0,0,this.w,this.h);this.r.clear();this.r.setViewport(x,this.h-y-h,w,h);this.r.setScissor(x,this.h-y-h,w,h);this.r.setScissorTest(true);if(s.cam.aspect!==w/h){s.cam.aspect=w/h;s.size?.(w,h);s.cam.updateProjectionMatrix()}s.pre?.();U.px&&(U.px.value=h*this.dpr);this.r.render(s.scene,s.cam);if(s.post){this.r.setScissorTest(false);this.r.setViewport(0,0,this.w,this.h);s.post(this.r)}}
  this.thumbs()};
/* tự giảm độ nét khi máy yếu */
G3.tune=function(ms){if(ms>400)return;this.av=(this.av||16)*.95+ms*.05;if(this.fr%50)return;if(this.av>25&&this.sc?.low&&(this.sc.lw||0)<2){this.sc.low();this.av=20;return}if(this.av>27&&this.dpr>.75){this.dpr=Math.max(.7,this.dpr*.82);this.fit();this.av=20}else if(this.av<17.5&&this.dpr<Math.min(devicePixelRatio||1,2)&&!this.cut){this.dpr=Math.min(devicePixelRatio||1,2,this.dpr*1.12);this.fit()}if(this.av>27)this.cut=1;if(this.av>25&&this.sc?.low&&(this.sc.lw||0)<3)this.sc.low()};
G3.project=function(v,out){if(!this.sc)return Object.assign(out||{},{x:0,y:0,z:0});const[x,y,w,h]=this.rect();const p=this._p||(this._p=new THREE.Vector3());p.copy(v).project(this.sc.cam);out=out||{};out.x=x+(p.x*.5+.5)*w;out.y=y+(.5-p.y*.5)*h;out.z=p.z;return out};
/* ---------- Ảnh thu nhỏ của mô hình 3D cho các thẻ và cửa sổ ---------- */
const TH={};G3.tq=[];
/* vẽ lên canvas thay vì <img src="data:...">: bộ chặn quảng cáo của vài trình duyệt nhận nhầm chuỗi mã ảnh rồi ẩn cả nút */
G3.thumb=function(key,cls,label=''){return`<canvas class="${cls}" data-th="${key}" width="256" height="270" ${label?`role="img" aria-label="${label}"`:'aria-hidden="true"'}></canvas>`};
G3.thumbs=function(){const L=[...document.querySelectorAll('canvas[data-th]')].filter(i=>!i._d);if(!L.length)return;const t0=performance.now(),dr=i=>{i._d=1;i.getContext('2d').drawImage(TH[i.dataset.th],0,0)};for(const i of L)if(TH[i.dataset.th])dr(i);if(this.fr&3)return;for(const i of L){if(i._d)continue;const k=i.dataset.th;if(!TH[k]){if(performance.now()-t0>14)return;TH[k]=this.shot(k)}dr(i)}};
G3.shot=function(key){const[k,a,b,c,d,e]=key.split(':');if(!this.tr){this.tr=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});this.tr.outputColorSpace=THREE.LinearSRGBColorSpace;this.tr.setSize(256,270,false);this.tr.setClearColor(0,0);this.tr.domElement.addEventListener('webglcontextlost',()=>{this.tr=null})}
  const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,256/270,.1,60);let o;const fg=U.fog.value,sf=U.soft.value,am=U.amb.value;U.soft.value=0;U.amb.value=new THREE.Vector3(.58,.64,.80);U.fog.value=new Float32Array([500,900]);
  if(k=='p'){o=pet3(a,+b,{hat:d||'',shiny:e=='1'});o.mood(c||'happy');o.tick(0,.6);o.g.rotation.y=-.38;cam.position.set(0,2.2,(d||+b>1?10.2:9));cam.lookAt(0,d||+b>1?1.85:1.6,0)}
  else if(k=='f'){o=foe3(+a,b=='1');o.mood(c||'');if(c=='clean')o.clean();o.tick(0,.6);o.g.rotation.y=b=='1'?0:-.2;cam.position.set(0,2.1,b=='1'?11.4:9.4);cam.lookAt(0,b=='1'?2:1.55,0)}
  else if(k=='k'){o=hero3(+a);o.tick(0,.6);o.mood('joy');noOut(o.g);o.g.rotation.y=-.3;cam.position.set(0,1.7,6.6);cam.lookAt(0,1.3,0)}
  else if(k=='q'){o=kman(a);o.tick(0,.6);o.mood('joy');o.aL.rotation.set(-.5,0,-.25);o.aR.rotation.set(-2.7,0,.35);noOut(o.g);o.g.rotation.y=-.35;cam.position.set(0,1.6,6.4);cam.lookAt(0,1.12,0)}
  else if(k=='x'){o=kcar(a);o.tick(0,.6);noOut(o.g);o.g.rotation.y=2.55;cam.position.set(0,2.5,6.6);cam.lookAt(0,.5,0)}
  else if(k=='g'){o=kCover(a);cam.position.set(0,2.2,8.4);cam.lookAt(0,1.45,0)}
  else if(k=='e'){o={g:egg3(a,b=='1')};cam.position.set(0,1.6,6.2);cam.lookAt(0,1.12,0)}
  else if(k=='d'){o={g:decor3(a)};const bg=['castle','ferris-wheel','carousel-horse','roller-coaster','hut'].includes(a)?1.38:1;cam.position.set(2.2*bg,3*bg,7.4*bg);cam.lookAt(0,bg>1?1.5:1.05,0)}
  sc.add(o.g);this.tr.render(sc,cam);U.fog.value=fg;U.soft.value=sf;U.amb.value=am;const u=document.createElement('canvas');u.width=this.tr.domElement.width;u.height=this.tr.domElement.height;u.getContext('2d').drawImage(this.tr.domElement,0,0);sc.traverse(x=>{if(x.geometry&&!x.geometry.keep)x.geometry.dispose()});return u};
