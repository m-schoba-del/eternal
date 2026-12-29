'use strict';
// ===== Neue Grafik: Schatten in Ecken und unter Körpern, Filmfarben, geformtes Fell, feinere Flächen =====
const GLZ={an:1,neu:1};try{if(localStorage.getItem('pe2_grafik')==='alt')GLZ.an=GLZ.neu=0}catch(e){}
if(GLZ.neu){const E=(o,k,a,b,n)=>{const s=o[k];if(!(a instanceof RegExp?a.test(s):s.includes(a)))console.error('Glanz '+(n||String(a).slice(0,40)));o[k]=s.replace(a,b)};
// --- Licht: Sonne kräftiger, Umgebung zurückhaltender, damit Formen plastisch werden
E(FSH,'fs','vec3 sun=uSunC.rgb;',m=>'amb*=mix(.74,1.,uT.w);vec3 sun=uSunC.rgb*mix(vec3(1.26,1.2,1.12),vec3(1.),uT.w);');
E(SH,'fs','vec3 amb=mix(uGnd.rgb,uSky.rgb,N.y*.5+.5);','vec3 amb=mix(uGnd.rgb,uSky.rgb,N.y*.5+.5)*mix(.8,1.,uT.w);vec3 sunC=uSunC.rgb*mix(vec3(1.2,1.13,1.04),vec3(1.),uT.w);');
E(SH,'fs','+uSunC.rgb*df*s)','+sunC*df*s)');
// --- Fell: überlappende Büschel statt Flaum
E(FSH,'fs','void main(){int K=','float bus(vec3 p,out float al,out float rn,out vec3 of){of=vec3(0);vec3 i=floor(p),f=fract(p);float a=9.,b=9.;al=0.;rn=0.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z);vec4 h=h4(i+g);vec3 r=g+h.rba*.8+.1-f;float d=dot(r.xy,r.xy)*1.15+r.z*r.z*.55;if(d<a){b=a;a=d;al=-r.z;rn=h.b;of=-r;}else if(d<b)b=d;}return sqrt(b)-sqrt(a);}\nvoid main(){int K=');
E(FSH,'fs','float st=n3(vL*vec3(46.,20.,46.));C*=.84+.32*st;N=bump(N,st,.011);',`vec3 fr_=normalize(vec3(sign(vL.x)*.12,-.62,-.78)),sx=normalize(cross(fr_,vec3(1,0,0))),sy=cross(fr_,sx);vec3 q=vec3(dot(vL,sx),dot(vL,sy),dot(vL,fr_));
 vec3 of;float al,rn,wd=fwidth(q.x)+fwidth(q.y)+fwidth(q.z),na=1.-smoothstep(.012,.042,wd);if(na>.02){q.xy+=(n3(vL*7.)-.5)*.035;float e=bus(q*vec3(17.,17.,6.2),al,rn,of),st=n3(q*vec3(120.,120.,13.)),kn=smoothstep(-.05,.34,e),fl_=smoothstep(.02,.09,vB.a);float t=clamp(al*.8+.5,0.,1.);
 C*=mix(1.,mix(.62,1.,kn)*mix(.74,1.26,t)*(.86+.28*rn),na*mix(.35,1.,fl_));C*=1.+(st-.5)*.42*na;vec3 go=sx*of.x+sy*of.y+fr_*of.z*.35,no_=normalize(vR);go-=no_*dot(go,no_);vec3 dl_=dFdx(vL),dw_=dFdx(vW);dl_-=no_*dot(dl_,no_);dw_-=N*dot(dw_,N);vec3 To_=normalize(dl_+1e-7),Tw_=normalize(dw_+1e-7);N=normalize(N+(Tw_*dot(go,To_)+cross(N,Tw_)*dot(go,cross(no_,To_)))*1.35*na*mix(.4,1.,fl_));}else C*=.9;`);
E(FSH,'fs','if(vB.a>.02)C*=mix(1.,.7,smoothstep(.02,.2,vB.a));',';');
// --- Haut: feine Poren und weiche Farbwolken
E(FSH,'fs','if(K==0){C*=.93+.14*nf;sp=.16;}','if(K==0){float g=n3(vL*5.),p=n3(vL*64.);C*=(.80+.34*g)*(.95+.10*p);N=bump(N,p*.5+nf*.6,.006);sp=.30;ro=34.;wr=.32;}');
E(FSH,'fs','if(K==11){sp=.95;','if(K==11){C*=.82+.3*n3(vL*7.);sp=.95;');
// --- Boden, Laub und Fels
E(SH,'fs','vec3 bump(','float lau(vec3 p,float g){float a=ns(p.xz*7.+p.y*9.),b=ns(p.xy*13.+p.zx*4.),c=ns(p.zy*23.+p.x*15.);return mix(b*.6+c*.4,a*.4+smoothstep(.2,.8,b)*.45+c*.15,g);}\nvec3 bump(');
E(SH,'fs','(gr>.5?.05:.035)','(gr>.5?.028:.026)');
E(FSH,'fs','N=bump(N,a*1.6+b*.5+cr*.6,.03);','N=bump(N,a*1.6+b*.4+cr*.4,.018);');
E(SH,'fs','C=mix(C,vT.rgb,vT.a);\nfloat d=dot(N,L)',`#ifdef GROUND
{float g=smoothstep(.0,.08,C.g-max(C.r,C.b)),m=ns(vW.xz*.17+11.),m2=m;C=mix(C,C*mix(vec3(.62,.74,.66),vec3(1.12,1.02,.80),m)*(.82+.3*m2),g);C=mix(vec3(dot(C,vec3(.3,.59,.11))),C,mix(1.,.94,g));C*=mix(.93,1.08,g);float ye=smoothstep(.12,.42,min(C.r,C.g)-C.b)*(1.-g);C=mix(C,mix(vec3(dot(C,vec3(.3,.59,.11))),C,.62)*vec3(1.,.95,1.),ye);}
#else
{float g=smoothstep(.015,.08,C.g-max(C.r,C.b)),k=(1.-smoothstep(.010,.034,length(fwidth(vL))))*(1.-uRf.z);if(k>.02){vec3 px=dFdx(vL),py=dFdy(vL),wx=dFdx(vW),wy=dFdy(vW);float h=lau(vL,g),hx=lau(vL+px,g)-h,hy=lau(vL+py,g)-h;{vec3 r1=cross(wy,N),r2=cross(N,wx);float d=dot(wx,r1);N=normalize(abs(d)*N-sign(d)*mix(.010,.034,g)*k*(hx*r1+hy*r2));}C*=mix(1.,mix(.66,1.22,h),k*mix(.45,.9,g));}C=mix(C,mix(vec3(dot(C,vec3(.3,.59,.11))),C,.82)*vec3(1.05,.98,.9),g);}
#endif
C=mix(C,vT.rgb,vT.a);
float d=dot(N,L)`);
// --- Endbild: Eckenschatten dazu, Kontrast und Farbstimmung wie im Film
E(SH,'cfs','uniform sampler2D t,b1,b2;','uniform sampler2D t,b1,b2,ao;uniform vec3 A;');
E(SH,'cfs','x+=(texture(b1,u)','{vec4 q=texture(t,u);if(A.x>.5){float a=texture(ao,clamp(u+A.yz,0.,1.)).r;x*=mix(vec3(1),mix(vec3(.10,.09,.16),vec3(1),a),1.-q.a);}}x+=(texture(b1,u)');
E(SH,'cfs','x=mix(vec3(l),x,1.18);x=mix(x,x*x*(3.-2.*x),.24);x*=1.-r*.52*(1.+G.z);',`float gn=max(0.,min(x.g-x.b,x.g-x.r*.72));x-=vec3(.02,.13,-.05)*gn;x=mix(vec3(l),x,1.10);x=mix(x,x*x*(3.-2.*x),.46);x+=mix(vec3(-.012,.004,.030),vec3(.022,.008,-.022),smoothstep(.1,.8,l))*(1.-abs(l*2.-1.)*.4);x=clamp(x,0.,1.);x*=1.-r*.62*(1.+G.z);`);
const Q=`in vec2 u;uniform sampler2D d;uniform vec4 P,S;out vec4 o;float Z(vec2 v){float z=texture(d,v).r*2.-1.;return P.x/(z+P.y);}
void main(){vec2 u_=u+S.xy*.5;float z=Z(u_);if(z>S.w){o=vec4(1);return;}vec2 c=(u_*2.-1.);vec3 p=vec3(c*P.zw,1.)*z;vec3 a=vec3((c+vec2(2.*S.x,0))*P.zw,1.)*Z(u_+vec2(S.x,0))-p,a2=p-vec3((c-vec2(2.*S.x,0))*P.zw,1.)*Z(u_-vec2(S.x,0)),b=vec3((c+vec2(0,2.*S.y))*P.zw,1.)*Z(u_+vec2(0,S.y))-p,b2=p-vec3((c-vec2(0,2.*S.y))*P.zw,1.)*Z(u_-vec2(0,S.y));if(abs(a2.z)<abs(a.z))a=a2;if(abs(b2.z)<abs(b.z))b=b2;vec3 n=normalize(cross(b,a));if(n.z>0.)n=-n;
vec2 g=mod(floor(gl_FragCoord.xy),4.);float f=fract(52.98*fract(dot(g,vec2(.0671,.00584)))+g.x*.25+g.y*.0625),s=0.;for(int i=0;i<10;i++){float k=(float(i)+f+.3)/10.,w=float(i)*2.4+f*6.283,R=S.z*(.12+k*k);vec2 v=u_+vec2(cos(w),sin(w))*R/(z*P.zw)*.5;vec3 q=vec3((v*2.-1.)*P.zw,1.)*Z(v)-p;float l=length(q);s+=max(dot(q/l,n)-.16,0.)*smoothstep(S.z*1.6,S.z*.3,l);}
float a_=clamp(1.-s*.20,0.,1.);float zq=z/S.w*255.;o=vec4(a_*a_,floor(zq)/255.,fract(zq),1);}`,
W=`in vec2 u;uniform sampler2D d;uniform vec4 P;out vec4 o;void main(){vec3 c=texelFetch(d,ivec2(gl_FragCoord.xy),0).rgb;float cz=c.g+c.b/255.,s=0.,w=0.;for(int y=0;y<4;y++)for(int x=0;x<4;x++){vec3 q=texelFetch(d,ivec2(gl_FragCoord.xy)+ivec2(x-2,y-2),0).rgb;float k=exp(-abs(q.g+q.b/255.-cz)*160.);s+=q.r*k;w+=k;}o=vec4(s/max(w,.001),c.g,0,1);}`;
const RP=Renderer.prototype,t0=RP.targets,f0=RP.finish,r0=RP.render;
RP.render=function(cam,...a){this.kam=cam;return r0.call(this,cam,...a)};
RP.targets=function(){const F0=this.F;t0.call(this);if(this.F===F0||!GLZ.an)return;const gl=this.gl,F=this.F,T=(w,h,i,f,ty,fi)=>{const t=gl.createTexture();F.t.push(t);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,i,w,h,0,f,ty,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,fi],[gl.TEXTURE_MAG_FILTER,fi],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);const b=gl.createFramebuffer();F.f.push(b);gl.bindFramebuffer(gl.FRAMEBUFFER,b);return{t,f:b,W:w,H:h}};
 F.d=T(F.w,F.h,gl.DEPTH_COMPONENT24,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,gl.NEAREST);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,F.d.t,0);gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){GLZ.an=0;return}
 F.o=[0,1].map(()=>{const q=T(Math.max(1,F.w>>1),Math.max(1,F.h>>1),gl.RGBA8,gl.RGBA,gl.UNSIGNED_BYTE,gl.LINEAR);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,q.t,0);return q})};
RP.finish=function(){const gl=this.gl,F=this.F,c=this.kam,an=GLZ.an&&F.d&&!G.lod&&c&&c.pm;
 if(!this.gp){const mk=fs=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,SH.qvs],[gl.FRAGMENT_SHADER,fs]]){const x=gl.createShader(t);gl.shaderSource(x,SH.common+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));gl.attachShader(p,x)}gl.linkProgram(p);const l={p};for(const k of['d','P','S'])l[k]=gl.getUniformLocation(p,k);return l};this.gp=[mk(Q),mk(W)];gl.useProgram(this.P.comp);gl.uniform1i(this.L.comp.ao,3)}
 let sx=0,sy=0,neu=1;if(an){const V=c.vp,O=this.av,t=c.tgt,pr=(M,i)=>(M[i]*t[0]+M[i+4]*t[1]+M[i+8]*t[2]+M[i+12])/(M[3]*t[0]+M[7]*t[1]+M[11]*t[2]+M[15]);if(O&&O.F===F&&!O.z&&c.schnitt===O.s){sx=(pr(O.V,0)-pr(V,0))*.5;sy=(pr(O.V,1)-pr(V,1))*.5;if(Math.abs(sx)+Math.abs(sy)<.03){neu=0;O.z=1}else sx=sy=0}if(neu)this.av={V:Float32Array.from(V),F,z:0,s:c.schnitt};else{gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,F.o[1].t);gl.activeTexture(gl.TEXTURE0)}}
 if(an&&neu){const p=c.pm;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,F.d.f);gl.blitFramebuffer(0,0,F.w,F.h,0,0,F.w,F.h,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.activeTexture(gl.TEXTURE0);
  const[a,b]=this.gp,[x,y]=F.o;gl.viewport(0,0,x.W,x.H);gl.bindFramebuffer(gl.FRAMEBUFFER,x.f);gl.useProgram(a.p);gl.bindTexture(gl.TEXTURE_2D,F.d.t);gl.uniform4f(a.P,p[14],p[10],1/p[0],1/p[5]);gl.uniform4f(a.S,1/F.w,1/F.h,.42,60);this.quad();gl.bindFramebuffer(gl.FRAMEBUFFER,y.f);gl.useProgram(b.p);gl.bindTexture(gl.TEXTURE_2D,x.t);gl.uniform4f(b.P,1/x.W,1/x.H,0,0);this.quad();gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,y.t);gl.activeTexture(gl.TEXTURE0)}
 gl.useProgram(this.P.comp);gl.uniform3f(this.L.comp.A,an?1:0,sx,sy);return f0.call(this)};
// Der alte Flaum entfällt, das spart dem Handy viele Zeichenschichten
const g0=RP.goF;RP.goF=function(f,k,ps,fur=0){if(fur&&GLZ.an)return;return g0.call(this,f,k,ps,fur)}}

