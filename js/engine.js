'use strict';
// ===== Mathe =====
const M4={
  id:()=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),
  mul(a,b,o=new Float32Array(16)){for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
  persp(f,a,n,r){const t=1/Math.tan(f/2),d=1/(n-r);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(r+n)*d,-1,0,0,2*r*n*d,0])},
  ortho(s,n,f){return new Float32Array([1/s,0,0,0,0,1/s,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1])},
  look(e,t){let z=norm3([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=norm3(cross3([0,1,0],z)),y=cross3(z,x);
    return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot3(x,e),-dot3(y,e),-dot3(z,e),1])},
  // Position, Drehung um Y, Skalierung, optional Neigung X/Z
  trs(x,y,z,ry=0,sx=1,sy=sx,sz=sx,rx=0,rz=0){const m=eul(rx,ry,rz);return new Float32Array([m[0]*sx,m[1]*sx,m[2]*sx,0,m[3]*sy,m[4]*sy,m[5]*sy,0,m[6]*sz,m[7]*sz,m[8]*sz,0,x,y,z,1])},
  inv(m){const o=new Float32Array(16),a=m,b=[a[0]*a[5]-a[1]*a[4],a[0]*a[6]-a[2]*a[4],a[0]*a[7]-a[3]*a[4],a[1]*a[6]-a[2]*a[5],a[1]*a[7]-a[3]*a[5],a[2]*a[7]-a[3]*a[6],a[8]*a[13]-a[9]*a[12],a[8]*a[14]-a[10]*a[12],a[8]*a[15]-a[11]*a[12],a[9]*a[14]-a[10]*a[13],a[9]*a[15]-a[11]*a[13],a[10]*a[15]-a[11]*a[14]];
    const d=1/(b[0]*b[11]-b[1]*b[10]+b[2]*b[9]+b[3]*b[8]-b[4]*b[7]+b[5]*b[6]);
    o[0]=(a[5]*b[11]-a[6]*b[10]+a[7]*b[9])*d;o[1]=(a[2]*b[10]-a[1]*b[11]-a[3]*b[9])*d;o[2]=(a[13]*b[5]-a[14]*b[4]+a[15]*b[3])*d;o[3]=(a[10]*b[4]-a[9]*b[5]-a[11]*b[3])*d;
    o[4]=(a[6]*b[8]-a[4]*b[11]-a[7]*b[7])*d;o[5]=(a[0]*b[11]-a[2]*b[8]+a[3]*b[7])*d;o[6]=(a[14]*b[2]-a[12]*b[5]-a[15]*b[1])*d;o[7]=(a[8]*b[5]-a[10]*b[2]+a[11]*b[1])*d;
    o[8]=(a[4]*b[10]-a[5]*b[8]+a[7]*b[6])*d;o[9]=(a[1]*b[8]-a[0]*b[10]-a[3]*b[6])*d;o[10]=(a[12]*b[4]-a[13]*b[2]+a[15]*b[0])*d;o[11]=(a[9]*b[2]-a[8]*b[4]-a[11]*b[0])*d;
    o[12]=(a[5]*b[7]-a[4]*b[9]-a[6]*b[6])*d;o[13]=(a[0]*b[9]-a[1]*b[7]+a[2]*b[6])*d;o[14]=(a[13]*b[1]-a[12]*b[3]-a[14]*b[0])*d;o[15]=(a[8]*b[3]-a[9]*b[1]+a[10]*b[0])*d;return o},
  pt(m,p){const w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w,(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w,(m[2]*p[0]+m[6]*p[1]+m[10]*p[2]+m[14])/w]}
};
const dot3=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm3=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
function eul(x,y,z){const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);return[c*e,a*f+b*d*e,b*f-a*d*e,-c*f,a*e-b*d*f,b*e+a*d*f,d,-b*c,a*c]}
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t),hash=(x,y=0)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vnoise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j);return lerp(lerp(hash(i,j),hash(i+1,j),u),lerp(hash(i,j+1),hash(i+1,j+1),u),v)};
const hex=c=>[(c>>16&255)/255,(c>>8&255)/255,(c&255)/255],mix=(a,b,t)=>{const p=hex(a),q=hex(b);return(Math.round(lerp(p[0],q[0],t)*255)<<16)|(Math.round(lerp(p[1],q[1],t)*255)<<8)|Math.round(lerp(p[2],q[2],t)*255)},lite=(c,t)=>mix(c,0xffffff,t),dark=(c,t)=>mix(c,0x1a1030,t);

// ===== Geometrie-Baukasten =====
// Knochenarten für die Shader-Animation
const BN={LEGA:1,LEGB:2,WINGL:3,WINGR:4,TAIL:5,SWAY:7,SPINZ:8,SPINY:9,FLOAT:10,BLINK:11,FLAME:12,SPINX:13,TENT:14,PUMP:15,ARMA:16,ARMB:17};
const UNIT={};
(()=>{const sph=(a,b)=>{const v=[],i=[];for(let y=0;y<=b;y++)for(let x=0;x<=a;x++){const t=y/b*Math.PI,p=x/a*Math.PI*2;v.push([Math.sin(t)*Math.cos(p),Math.cos(t),Math.sin(t)*Math.sin(p)])}
  for(let y=0;y<b;y++)for(let x=0;x<a;x++){const k=y*(a+1)+x;if(y)i.push(k,k+1,k+a+1);if(y<b-1)i.push(k+1,k+a+2,k+a+1)}return{v,n:v,i}};
  UNIT.sph=sph(16,11);UNIT.mid=sph(11,8);UNIT.lo=sph(8,6);UNIT.ico=sph(5,3)})();
class Geo{
  constructor(){this.p=[];this.n=[];this.c=[];this.b=[];this.i=[];this.bone=[0,0,0,0];this.base=null;this.ao=0}
  on(t,x=0,y=0,z=0){this.bone=[t,x,y,z];return this}
  off(){this.bone=[0,0,0,0];return this}
  push(v,n,idx,col,em,T,S,R){const o=this.p.length/3,m=R?eul(R[0]||0,R[1]||0,R[2]||0):null,c=hex(col),[sx,sy,sz]=S;
    for(let k=0;k<v.length;k++){let x=v[k][0]*sx,y=v[k][1]*sy,z=v[k][2]*sz,a=n[k][0]/sx,b=n[k][1]/sy,d=n[k][2]/sz;
      if(m){[x,y,z]=[m[0]*x+m[3]*y+m[6]*z,m[1]*x+m[4]*y+m[7]*z,m[2]*x+m[5]*y+m[8]*z];[a,b,d]=[m[0]*a+m[3]*b+m[6]*d,m[1]*a+m[4]*b+m[7]*d,m[2]*a+m[5]*b+m[8]*d]}
      const l=Math.hypot(a,b,d)||1,Y=y+T[1],f=this.ao?1-this.ao*clamp(1-Y/.5)*.45:1;
      this.p.push(x+T[0],Y,z+T[2]);this.n.push(a/l,b/l,d/l);this.c.push(c[0]*f,c[1]*f,c[2]*f,em||0);this.b.push(...this.bone)}
    for(const q of idx)this.i.push(o+q);return this}
  sph(x,y,z,rx,ry,rz,col,R,em,u){const q=Math.max(rx,ry??rx,rz??rx),s=UNIT[u||(q<.1?'lo':q<.22?'mid':'sph')];return this.push(s.v,s.n,s.i,col,em,[x,y,z],[rx,ry??rx,rz??rx],R)}
  lo(x,y,z,rx,ry,rz,col,R,em){return this.sph(x,y,z,rx,ry,rz,col,R,em,'lo')}
  // Quader mit weichen Kanten
  box(x,y,z,w,h,d,col,R,em,bv){const H=[w/2,h/2,d/2],r=Math.min(bv??.05,H[0]*.8,H[1]*.8,H[2]*.8),v=[],n=[],i=[],id=(s,a)=>((s[0]>0?4:0)+(s[1]>0?2:0)+(s[2]>0?1:0))*3+a;
    for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1]){const s=[a,b,c];for(let f=0;f<3;f++){v.push(s.map((q,k)=>q*(H[k]-(k===f?0:r))));n.push([0,1,2].map(k=>k===f?s[k]:0))}}
    const tri=(p,q,t)=>{const A=v[p],B=v[q],C=v[t],N=cross3([B[0]-A[0],B[1]-A[1],B[2]-A[2]],[C[0]-A[0],C[1]-A[1],C[2]-A[2]]);dot3(N,[A[0]+B[0]+C[0],A[1]+B[1]+C[1],A[2]+B[2]+C[2]])>0?i.push(p,q,t):i.push(p,t,q)},quad=(p,q,t,u)=>{tri(p,q,t);tri(q,u,t)};
    for(let f=0;f<3;f++){const a=(f+1)%3,b=(f+2)%3;for(const s of[-1,1]){const k=(p,q)=>{const e=[0,0,0];e[f]=s;e[a]=p;e[b]=q;return id(e,f)};quad(k(-1,-1),k(1,-1),k(-1,1),k(1,1))}
      for(const p of[-1,1])for(const q of[-1,1]){const k=(t,g)=>{const e=[0,0,0];e[f]=t;e[a]=p;e[b]=q;return id(e,g)};quad(k(-1,a),k(1,a),k(-1,b),k(1,b))}}
    for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1]){const s=[a,b,c];tri(id(s,0),id(s,1),id(s,2))}
    return this.push(v,n,i,col,em,[x,y,z],[1,1,1],R)}
  // Kegelstumpf, y ist die Mitte
  cyl(x,y,z,r0,r1,h,col,R,em,seg=12){const v=[],n=[],i=[],k=(r0-r1)/h;for(let s=0;s<=seg;s++){const a=s/seg*Math.PI*2,c=Math.cos(a),d=Math.sin(a);v.push([c*r0,-h/2,d*r0],[c*r1,h/2,d*r1]);n.push([c,k,d],[c,k,d])}
    for(let s=0;s<seg;s++){const q=s*2;i.push(q,q+1,q+2,q+1,q+3,q+2)}
    for(const[t,r]of[[1,r1],[-1,r0]])if(r>.001){const o=v.length;v.push([0,t*h/2,0]);n.push([0,t,0]);for(let s=0;s<=seg;s++){const a=s/seg*Math.PI*2;v.push([Math.cos(a)*r,t*h/2,Math.sin(a)*r]);n.push([0,t,0])}for(let s=0;s<seg;s++)t>0?i.push(o,o+s+2,o+s+1):i.push(o,o+s+1,o+s+2)}
    return this.push(v,n,i,col,em,[x,y,z],[1,1,1],R)}
  cone(x,y,z,r,h,col,R,em,seg=8){return this.cyl(x,y,z,r,.0005,h,col,R,em,seg)}
  // Satteldach, First entlang X
  roof(x,y,z,w,h,d,col,trim,th=.09){const L=Math.hypot(d/2,h),a=Math.atan2(h,d/2);for(const s of[-1,1]){this.box(x,y+h/2,z+s*d/4,w,th,L+.06,col,[s*a,0,0],0,.03);const n=Math.max(2,Math.round(L/.2));for(let k=0;k<n;k++){const t=(k+.5)/n;this.box(x,y+h*(1-t)+th*.75,z+s*d/2*t,w+.02,.035,L/n*.55,lite(col,k%2?.07:.14),[s*a,0,0],0,.015)}}
    this.box(x,y+h+th*.5,z,w+.06,.09,.12,trim||dark(col,.25));return this.tri(x,y,z,w-.12,h,d-.16,trim||0xf0dfc0)}
  tri(x,y,z,w,h,d,col){const a=w/2,b=d/2,v=[],n=[],i=[];for(const s of[-1,1]){const o=v.length;v.push([s*a,0,-b],[s*a,0,b],[s*a,h,0]);n.push([s,0,0],[s,0,0],[s,0,0]);s>0?i.push(o,o+2,o+1):i.push(o,o+1,o+2)}return this.push(v,n,i,col,0,[x,y,z],[1,1,1])}
  torus(x,y,z,R0,r,col,R,em,a=18,b=7){const v=[],n=[],i=[];for(let p=0;p<=a;p++)for(let q=0;q<=b;q++){const s=p/a*Math.PI*2,t=q/b*Math.PI*2,c=Math.cos(t),d=Math.sin(t);v.push([(R0+r*c)*Math.cos(s),r*d,(R0+r*c)*Math.sin(s)]);n.push([c*Math.cos(s),d,c*Math.sin(s)])}for(let p=0;p<a;p++)for(let q=0;q<b;q++){const k=p*(b+1)+q;i.push(k,k+1,k+b+1,k+1,k+b+2,k+b+1)}return this.push(v,n,i,col,em,[x,y,z],[1,1,1],R)}
  add(g,x=0,y=0,z=0,s=1,ry=0){const o=this.p.length/3,c=Math.cos(ry),d=Math.sin(ry),f=(a,b,e,t)=>[(a*c+e*d)*t,b*t,(-a*d+e*c)*t];for(let k=0;k<g.p.length;k+=3){const q=f(g.p[k],g.p[k+1],g.p[k+2],s);this.p.push(q[0]+x,q[1]+y,q[2]+z);this.n.push(...f(g.n[k],g.n[k+1],g.n[k+2],1));const j=k/3*4,w=f(g.b[j+1],g.b[j+2],g.b[j+3],s);this.b.push(g.b[j],w[0]+x,w[1]+y,w[2]+z)}this.c.push(...g.c);for(const q of g.i)this.i.push(o+q);return this}
}

// ===== Renderer =====
const SH={
common:`#version 300 es
precision highp float;precision highp int;precision highp sampler2DShadow;precision highp sampler2D;
layout(std140) uniform U{mat4 uVP;mat4 uSVP;vec4 uSun;vec4 uSunC;vec4 uSky;vec4 uGnd;vec4 uFog;vec4 uEye;vec4 uT;vec4 uPL;vec4 uPC;vec4 uRf;vec4 uRs;};
`,
vs:`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 aB;
layout(location=4) in vec4 m0;layout(location=5) in vec4 m1;layout(location=6) in vec4 m2;layout(location=7) in vec4 m3;layout(location=8) in vec4 iA;layout(location=9) in vec4 iT;
out vec3 vW;out vec3 vN;out vec4 vC;out vec4 vS;flat out vec4 vT;flat out float vF;out vec3 vL;
vec3 rx(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}
vec3 ry(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);}
vec3 rz(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
void main(){vec3 p=aP,n=aN;float T=uT.x,h=iA.x,w=iA.y;float PO=iA.w>2.5?floor((iA.w-1.)*.5+.001):0.,pq=PO>.5?iA.w-1.-2.*PO:0.,pe=sin(pq*3.14159);int k=int(aB.x+.5);vec3 q=p-aB.yzw;
if(k==1||k==2){float a=sin(T*10.+h+(k==1?0.:3.14159))*.6*w;if(PO>2.5&&PO<4.5&&aB.w>.1)a-=pe*1.15;p=aB.yzw+rx(q,a);n=rx(n,a);}
else if(k==16||k==17){float a=sin(T*10.+h+(k==17?0.:3.14159))*.6*w+sin(T*1.9+h+aB.y*4.)*.05;if(PO>2.5&&PO<4.5)a-=pe*2.4;if(PO>7.5&&PO<8.5)a-=pe*2.6+sin(T*14.+aB.y*9.)*.35*pe;if(PO>.5&&PO<2.5)a-=pe*1.6;if(PO>11.5&&k==17)a-=pq<.45?-1.*pq/.45:mix(-1.,2.5,smoothstep(.45,.62,pq))*(1.-smoothstep(.75,1.,pq));p=aB.yzw+rx(q,a);n=rx(n,a);}
else if(k==3||k==4){float s=k==3?-1.:1.;float a=s*(sin(T*(4.+w*9.)+h)*(.22+.35*w)+.05);if(PO>2.5&&PO<5.5)a+=s*pe*(PO>4.5?sin(T*24.)*.9:.75);if(PO>7.5&&PO<8.5)a+=s*sin(T*20.)*.6*pe;p=aB.yzw+rz(q,a);n=rz(n,a);}
else if(k==5){float a=(sin(T*2.6+h)*.3+(PO>1.5&&PO<2.5?sin(pq*12.6)*1.1:PO>7.5&&PO<8.5?sin(T*17.)*.6*pe:0.))*clamp(length(q)*2.,.2,1.);p=aB.yzw+ry(q,a);n=ry(n,a);}
else if(k==7){vec4 b=mat4(m0,m1,m2,m3)*vec4(0,0,0,1);float s=sin(T*1.4+b.x*.7+b.z*.5)+.4*sin(T*3.1+b.x+aP.x*2.);p.x+=s*.028*q.y*q.y;p.z+=s*.016*q.y*q.y;}
else if(k==8){float a=T*1.3*w;p=aB.yzw+rz(q,a);n=rz(n,a);}
else if(k==9){float a=T*1.2*w;p=aB.yzw+ry(q,a);n=ry(n,a);}
else if(k==10){p.y+=sin(T*2.+h+aB.x)*.06;}
else if(k==11){float b=fract(T*.23+h*.37);float s=b>.965?.08:1.;p.y=aB.z+q.y*s;}
else if(k==12){float s=1.+.16*sin(T*11.+h+aB.y*20.)+.09*sin(T*17.+aB.w*30.);p.y=aB.z+q.y*s;p.x+=sin(T*8.+q.y*9.+h)*.05*q.y;}
else if(k==13){float a=T*7.*w;p=aB.yzw+rx(q,a);n=rx(n,a);}
else if(k==14){p.x+=sin(T*2.4+q.y*5.+h+aB.y*8.)*.09*-q.y;p.z+=cos(T*2.1+q.y*4.+h+aB.w*8.)*.07*-q.y;}
else if(k==15){p.y+=abs(sin(T*3.*w))*.25*w;}
if(iA.w>.5){float br=sin(T*2.3+h)*.022;p.y*=1.+br;p.xz*=1.-br*.5;
if(PO>.5){float H=smoothstep(.1,1.05,p.y),a=0.,tw=0.,sd=0.,sy=1.;int P=int(PO+.5);
if(P==1)a=pq<.35?-.55*sin(pq/.35*1.5708):mix(-.55,.8,smoothstep(.35,.52,pq))*(1.-smoothstep(.62,1.,pq));
else if(P==2){tw=pq<.3?-1.1*pq/.3:mix(-1.1,1.4,smoothstep(.3,.55,pq))*(1.-smoothstep(.65,1.,pq));a=.25*pe;}
else if(P==3){a=pq<.5?-.75*sin(pq/.5*1.5708):mix(-.75,.55,smoothstep(.5,.62,pq))*(1.-smoothstep(.72,1.,pq));sy=1.+.1*pe;}
else if(P==4){a=pq<.45?-.4*pq/.45:mix(-.4,.35,smoothstep(.45,.55,pq))*(1.-smoothstep(.65,1.,pq));sy=pq>.5?1.-.3*sin((pq-.5)*6.283):1.+.1*pe;}
else if(P==5)a=-.3*pe;
else if(P==6){a=-.6*(1.-pq)*(1.-pq);sd=sin(pq*22.)*.35*(1.-pq);tw=.5*(1.-pq)*sin(h*7.);}
else if(P==7){sy=1.-.24*smoothstep(0.,.2,pq)*(1.-smoothstep(.85,1.,pq));a=.22*pe;}
else if(P==8){sd=sin(T*11.)*.24*pe;sy=1.+sin(T*22.)*.05*pe;a=-.2*pe;}
else if(P==9)tw=sin(pq*6.283)*.75*(1.-.2*pq);
else if(P==10){a=.5*pq;sy=1.-.06*pq;}
else if(P==11){sd=sin(pq*31.4)*.2*pe;tw=sin(pq*25.)*.25*pe;}
vec3 c=vec3(0,.18,0);p.y*=sy;p=ry(p,tw*H);n=ry(n,tw*H);p=c+rx(p-c,a*H);n=rx(n,a*H);p=c+rz(p-c,sd*H);n=rz(n,sd*H);}}
vec4 W=mat4(m0,m1,m2,m3)*vec4(p,1);vW=W.xyz;vL=aP;
mat3 M=mat3(m0.xyz/dot(m0.xyz,m0.xyz),m1.xyz/dot(m1.xyz,m1.xyz),m2.xyz/dot(m2.xyz,m2.xyz));vN=M*n;
vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);vT=iT;vF=iA.z;vS=uSVP*W;
#ifdef DEPTH
gl_Position=uSVP*W;
#else
gl_Position=uVP*W;
#endif
}`,
fs:`in vec3 vW;in vec3 vN;in vec4 vC;in vec4 vS;flat in vec4 vT;flat in float vF;in vec3 vL;uniform sampler2DShadow sh;uniform sampler2D rf;out vec4 o;
uniform sampler2D nz;
float h2(vec2 p){ivec2 i=ivec2(floor(p))&255;return texelFetch(nz,i,0).b;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(nz,(i+f+.5)/256.,0.).r;}
vec3 tone(vec3 c){c=max(c,0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
vec3 bump(vec3 N,float h,float k){vec3 x=dFdx(vW),y=dFdy(vW);float a=dFdx(h),b=dFdy(h);vec3 r1=cross(y,N),r2=cross(N,x);float d=dot(x,r1);return normalize(abs(d)*N-sign(d)*k*(a*r1+b*r2));}
void main(){
#ifdef MIRR
#ifdef GROUND
if(vW.y<uRf.x+.3)discard;
#else
if(vW.y<uRf.x-.02)discard;
#endif
#endif
vec3 N=normalize(vN),L=uSun.xyz,V=normalize(uEye.xyz-vW);vec3 C=vC.rgb;float fern=distance(vW,uEye.xyz),na=1.-smoothstep(20.,58.,fern);
#ifdef GROUND
float nass=0.;
#ifdef WEGE
// Straßen: vC.r Abstand zum Rand, vC.g Richtung, vC.a Belag
{vec2 p=vW.xz;float D=vC.r-.5,ty=floor(vC.a*10.+.5),w=max(length(fwidth(p))*.7,.004),a=ns(p*.8),b=ns(p*3.3),g=ns(p*21.),h=0.,k=0.;vec3 K=vec3(.42,.39,.34);
if(ty<1.5||ty>9.5)D+=(b-.5)*.13+(ns(p*8.)-.5)*.05;else D+=.02;if(D>0.)discard;
if(ty<1.5){vec2 q=p*4.3,i=floor(q),f=fract(q)-.5;float z=step(.7,h2(i+3.))*smoothstep(.26,.26-w*5.,length(f-(vec2(h2(i),h2(i+5.))-.5)*.45));C=mix(vec3(.44,.27,.12),vec3(.62,.42,.21),a*.6+b*.5)*(.86+.28*g);C=mix(C,vec3(.55,.48,.38)*(.75+.5*h2(i+17.)),z*.85);C*=mix(1.,.66,smoothstep(-.16,-.0,D));h=z*.6+g*.4;}
else if(ty<2.5){vec2 q=p*3.4,i=floor(q),f=fract(q),id=i;float m=9.,n=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),r=o+vec2(h2(i+o),h2(i+o+vec2(9.,4.)))*.7+.15-f;float d=dot(r,r);if(d<m){n=m;m=d;id=i+o;}else if(d<n)n=d;}float e=sqrt(n)-sqrt(m),s=smoothstep(.05,.05+w*4.+.1,e);C=mix(vec3(.40,.36,.30),vec3(.60,.54,.44),h2(id+21.))*(.88+.24*b);if(h2(id+40.)>.8)C*=vec3(1.02,.86,.74);C=mix(vec3(.20,.19,.10),C,s);h=min(e*1.8,.8);k=1.;}
else if(ty<3.5){vec2 q=vC.g>.5?p.yx:p;float y=q.x*4.2,i=floor(y),f=abs(fract(y)-.5)*2.,s=smoothstep(1.-.09,1.-.09-w*8.,f),z=ns(vec2(q.x*30.,q.y*3.+i*9.));C=mix(vec3(.30,.155,.065),vec3(.50,.29,.13),h2(vec2(i,7.)))*(.74+.5*z);C=mix(vec3(.07,.045,.03),C,s);h=s*.7+z*.25;float r=smoothstep(-.13-w,-.13,D);C=mix(C,vec3(.23,.12,.05)*(.8+.4*b),r);h=mix(h,1.,r);if(abs(D+.13)<.018+w*.3)C*=.45;float ng=length(vec2(fract(y)-.5,(D+.2)*4.2));C=mix(C,vec3(.10,.09,.09),smoothstep(.13,.13-w*4.,ng));}
else if(ty<4.5){vec2 q=p*vec2(1.35,1.9);float r=floor(q.y);q.x+=h2(vec2(r,3.))*.9;vec2 i=floor(q),f=abs(fract(q)-.5)*2.;float e=min((1.-f.x)/1.35,(1.-f.y)/1.9),s=smoothstep(.03,.03+w*1.4,e-.02*b);C=mix(vec3(.46,.47,.48),vec3(.70,.68,.62),h2(i+31.))*(.84+.2*b+.14*g);C=mix(vec3(.16,.24,.07),C,s);h=min(e*6.,.8)+g*.12;k=1.;K=vec3(.55,.54,.52);}
else if(ty<5.5){vec2 q=p*2.6,i=floor(q),f=fract(q);bool u=mod(i.x+i.y,2.)<.5;vec2 r=u?f:f.yx;float z=floor(r.y*2.);r.y=fract(r.y*2.);vec2 f2=abs(r-.5)*2.;float e=min(1.-f2.x,(1.-f2.y)*.5),s=smoothstep(.06,.06+w*4.,e);C=mix(vec3(.46,.13,.06),vec3(.68,.27,.13),h2(i*2.+z+(u?0.:50.)))*(.84+.3*b);C=mix(vec3(.40,.33,.25),C,s);h=min(e*3.,.8);k=1.;K=vec3(.60,.50,.38);}
else{vec2 q=p*1.5,i=floor(q),f=fract(q)-.5;float e=.5-max(abs(f.x),abs(f.y)),s=smoothstep(.03,.03+w*2.,e);C=mix(vec3(.045,.05,.11),vec3(.085,.10,.20),h2(i+11.))*(.85+.3*b);float an=atan(f.y,f.x),l=length(f),st=mix(.13,.33,pow(abs(cos(an*2.)),3.)),S=smoothstep(st,st-w*2.5,l)*step(.45,h2(i+2.));vec3 G=vec3(.95,.62,.16);C=mix(G*.8,C,s);C=mix(C,G*1.15,S);C+=G*(S+1.-s)*uT.y*.9;h=min(e*5.,.7)+S*.3;k=1.;K=vec3(.80,.55,.18);}
if(k>.5){float r=smoothstep(-.11-w,-.11,D);C=mix(C,K*(.84+.3*b),r);h=mix(h,1.,r);if(abs(D+.11)<.014+w*.35)C*=.5;}
C*=mix(1.,.62,smoothstep(-.035-w,0.,D));N=bump(N,h,.03*(1.-smoothstep(.02,.07,w)));}
#else
float a=ns(vW.xz*.55),b=ns(vW.xz*3.1),c=ns(vW.xz*vec2(16.,9.)+b*3.);C*=.86+.2*a+.12*b;
{float gr=smoothstep(.0,.07,C.g-max(C.r,C.b)),he=smoothstep(.45,.75,min(C.r,min(C.g,C.b))),fe=ns(vW.xz*27.+a*5.);
vec2 z=vW.xz*vec2(34.,8.5)+vec2(b*6.,a*4.);float ha=ns(z)*.6+ns(z*vec2(1.9,1.7)+7.)*.4;
float kz=0.,ks=1.;{vec2 p=vW.xz*5.2,i=floor(p),f=fract(p)-.5,q=(vec2(h2(i),h2(i+5.))-.5)*.5;float w=.12+.24*h2(i+11.);kz=step(.62,h2(i+3.))*smoothstep(w,w*.72,length((f-q)*vec2(1.,1.25)));ks=.7+.6*h2(i+17.);}
if(uRf.w>.01&&uRs.z>1.5)kz=0.;float hg=mix(fe*.5+b*.5+kz*.45*(1.-he),ha*1.25,gr);
C=mix(C,C*mix(vec3(.62,.72,.5),vec3(1.34,1.26,1.02),smoothstep(.25,.8,ha)),gr*na*.85);
C=mix(C,C*vec3(1.16,1.02,.72),gr*smoothstep(.55,.85,ns(vW.xz*.21+3.))*.6);
C=mix(C,mix(C,vec3(dot(C,vec3(.36))),.55)*ks*1.18,kz*(1.-gr)*(1.-he)*na*.8);C*=mix(1.,.86+.28*fe,(1.-gr)*na);
N=bump(N,hg,(gr>.5?.05:.035)*na*(1.-he*.55));
if(he>.0){float gl=step(.985,h2(floor(vW.xz*46.)))*pow(max(dot(N,normalize(L+V)),0.),6.);C+=gl*he*na*.9;}}
#endif
if(uRf.w>.01&&N.y>.6&&vN.y>.93&&uRf.z<.5){float m=ns(vW.xz*vec2(.62,.85)+7.)*.62+ns(vW.xz*2.1+2.)*.38;nass=uRs.z<1.5?smoothstep(.6,.625,m):uRs.z<2.5?.62+.38*smoothstep(.35,.6,m):.8;nass*=uRf.w*smoothstep(.55,.2,abs(vW.y-uRf.x));if(uRs.z<1.5)C*=mix(1.,.74,uRf.w)*(1.-.5*smoothstep(.52,.6,m));N=normalize(mix(N,vec3(0,1,0),nass*.94));}
#endif
#ifndef GROUND
{float a=ns(vL.xy*9.+vL.z*7.),b=ns(vL.zy*23.+vL.x*19.);C*=.86+.18*a+.12*b;}
#endif
C=mix(C,vT.rgb,vT.a);
float d=dot(N,L),s=1.;
if(uT.z>.5&&d>-.1){vec3 q=vS.xyz/vS.w*.5+.5;q.z-=.0016+.002*(1.-clamp(d,0.,1.));if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){s=0.;for(int i=0;i<5;i++){vec2 e=i==0?vec2(0):vec2(i<3?1.:-1.,i%2==0?1.:-1.);s+=texture(sh,vec3(q.xy+e*.00068,q.z));}s/=5.;}}
{float w=smoothstep(.42,.72,ns(vW.xz*.05+uT.x*vec2(.022,.013))*.66+ns(vW.xz*.13+uT.x*vec2(.03,.01))*.34);s*=1.-.5*w*uRs.w;}
float df=smoothstep(-.12,.95,d);
vec3 amb=mix(uGnd.rgb,uSky.rgb,N.y*.5+.5);
float ao=mix(.7,1.,smoothstep(-.8,.4,N.y));vec3 r=C*(amb*ao*1.08+uSunC.rgb*df*s)+C*vec3(1.,.5,.3)*uSunC.rgb*smoothstep(0.,.3,df)*(1.-smoothstep(.3,.7,df))*.16;{vec3 q=uPL.xyz-vW;float D=length(q);r+=uPC.rgb*(C*.95+.06)*max(dot(N,q/D)*.7+.4,0.)*uPC.a/(1.+D*D*.5);}
float rim=pow(1.-max(dot(N,V),0.),3.);
#ifndef GROUND
r+=rim*(uSky.rgb*.35+uSunC.rgb*.16*s)*(.35+C);
vec3 H=normalize(L+V);r+=uSunC.rgb*pow(max(dot(N,H),0.),38.)*.13*s;
#endif
float e=vC.a;
#ifndef GROUND
if(e>.75)r=mix(r,C*1.5,.85);else if(e>.3)r=mix(r,vec3(1.9,1.15,.42),uT.y*.95);
#endif
r=mix(r,vec3(1.7),vF);
float f=1.-exp(-max(distance(vW,uEye.xyz)-uFog.w,0.)*uEye.w);r=mix(r,uFog.rgb,f*uT.z);

vec3 R=tone(r);
#ifdef GROUND
e=0.;
if(nass>.01&&uRf.y>.5){vec2 k=vec2(ns(vW.xz*7.+uT.x*.4),ns(vW.xz*7.-uT.x*.35+9.))-.5;if(uRs.z<1.5){for(float i=0.;i<2.;i++){vec2 p=vW.xz*(1.7+i*.8)+i*3.3,c=floor(p),f=fract(p)-.5;float t=fract(uT.x*1.1+h2(c+i)),l=length(f-(vec2(h2(c+2.),h2(c+4.))-.5)*.5);k+=normalize(f+.001)*sin((l-t*.5)*60.)*smoothstep(.06,.0,abs(l-t*.42))*(1.-t)*1.6;}}
vec4 q=texture(rf,gl_FragCoord.xy*uRs.xy+k*(uRs.z<1.5?.012:uRs.z<2.5?.02:.006));float wk=smoothstep(.45,.75,ns(vW.xz*.55+k*1.5+uT.x*.05));vec3 hi=tone((uSky.rgb*mix(.55,1.2,wk)+uFog.rgb*.1*wk)*vec3(.72,.95,1.25));vec3 g=mix(hi,q.rgb,q.a);float fr=pow(1.-max(dot(vec3(0,1,0),V),0.),3.);R=mix(R,g,nass*(uRs.z<1.5?.95:uRs.z<2.5?.66:.55)*(.75+.25*smoothstep(0.,.5,fr)));vec3 S=reflect(-V,normalize(vec3(k.x*.4,1.,k.y*.4)));R+=uSunC.rgb*pow(max(dot(S,L),0.),90.)*nass*s*.7;}
#endif
o=vec4(R,uT.w>.5||uRf.z>.5?1.:max(vF*.6,e>.75?.75:e>.3?uT.y*.8:0.));}`,
waterF:`in vec3 vW;in vec3 vN;in vec4 vC;in vec4 vS;flat in vec4 vT;flat in float vF;in vec3 vL;uniform sampler2D rf;out vec4 o;
uniform sampler2D nz;
float h2(vec2 p){ivec2 i=ivec2(floor(p))&255;return texelFetch(nz,i,0).b;}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(nz,(i+f+.5)/256.,0.).r;}
vec3 tone(vec3 c){c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
void main(){float T=uT.x,D=vC.a;vec2 p=vW.xz;float a=ns(p*.9+T*.25),b=ns(p*2.1-T*.35+a);float w=a*.6+b*.4;
vec3 deep=vC.rgb,sh=mix(deep,vec3(.25,.85,.8),.62);vec3 c=mix(sh,deep,smoothstep(.0,.75,D));
c*=(uSky.rgb*.75+uSunC.rgb*.5);c+=uSunC.rgb*smoothstep(.73,.8,w)*.5;
float fo=sin(D*26.-T*1.7+a*4.);float f=smoothstep(.55,.9,fo)*(1.-smoothstep(.0,.3,D))+1.-smoothstep(.02,.07,D+a*.03);c=mix(c,uSky.rgb*.8+uSunC.rgb*.5,clamp(f,0.,1.)*.85);
float g=1.-exp(-max(distance(vW,uEye.xyz)-uFog.w,0.)*uEye.w);if(vC.r>vC.b*1.5){float q=ns(p*.75+vec2(T*.05,T*.13)),s=ns(p*2.1-vec2(T*.09,0.)+q*2.2),m=q*.55+s*.45;vec3 L=mix(vec3(1.5,.3,.02),vec3(.16,.05,.04),smoothstep(.42,.62,m));L+=vec3(1.1,.75,.16)*smoothstep(.4,.2,m);L=mix(L,vec3(1.7,.62,.08),smoothstep(.16,.0,D)*.8);o=vec4(tone(mix(L,uFog.rgb,g*.7)),1.);return;}vec2 e=vec2(.13,0.),pw=p*1.7+vec2(T*.32,-T*.21),pv=p*4.3+vec2(-T*.5,T*.42);vec2 k=vec2(ns(pw+e.xy)-ns(pw-e.xy)+.5*(ns(pv+e.xy)-ns(pv-e.xy)),ns(pw+e.yx)-ns(pw-e.yx)+.5*(ns(pv+e.yx)-ns(pv-e.yx)));
vec3 V=normalize(uEye.xyz-vW),N=normalize(vec3(-k.x*.75,1.,-k.y*.75));float fr=pow(1.-max(dot(N,V),0.),2.6),ti=smoothstep(.02,.3,D);
vec3 hi=mix(uFog.rgb*.5,uSky.rgb*1.5,.7)+uSunC.rgb*.22*smoothstep(.5,.8,ns(p*.12+k*.6+T*.02));vec3 O=tone(c);vec3 sp=tone(hi);if(uRf.y>.5){vec4 q=texture(rf,gl_FragCoord.xy*uRs.xy+k*.035);sp=mix(sp,q.rgb,q.a);}
O=mix(O,sp,clamp(.5+fr*1.1,0.,.9)*ti*(1.-clamp(f,0.,1.)*.7));float gz=max(dot(reflect(-V,N),uSun.xyz),0.);O+=uSunC.rgb*(pow(gz,170.)*1.5+pow(gz,24.)*.12)*ti;
vec3 F=tone(uFog.rgb);o=vec4(mix(O,F,g),mix(.72,.97,smoothstep(0.,.4,D)));}`,
pvs:`layout(location=0) in vec2 aQ;layout(location=1) in vec4 aPos;layout(location=2) in vec4 aCol;layout(location=3) in vec4 aX;uniform vec3 R,Up;out vec2 q;out vec4 c;flat out float k;flat out vec2 w;
void main(){float s=sin(aX.x),d=cos(aX.x);vec2 e=vec2(d*aQ.x-s*aQ.y,s*aQ.x+d*aQ.y)*aPos.w*vec2(1,aX.y);q=aQ;c=aCol;k=aX.z;w=vec2(aX.w,aX.x);gl_Position=uVP*vec4(aPos.xyz+R*e.x+Up*e.y,1);}`,
pfs:`in vec2 q;in vec4 c;flat in float k;flat in vec2 w;out vec4 o;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){float d=length(q),a;vec3 C=c.rgb;int t=int((k>9.5?k-10.:k)+.5);
if(t==0)a=smoothstep(1.,.0,d);else if(t==1)a=smoothstep(1.,.86,d);else if(t==2)a=smoothstep(1.,.9,d)*smoothstep(.62,.78,d);
else if(t==3){vec2 z=abs(q);a=smoothstep(.13,.0,z.x*z.y*3.2)*smoothstep(1.,.3,d);}
else if(t==4)a=smoothstep(1.,.85,abs(q.x)*1.7+abs(q.y));
else if(t==5){float y=q.y*.5+.5;a=smoothstep(.0,.2,(1.-y)*.9+.05-abs(q.x+sin(y*5.)*.12*y));}
else if(t==7){float y=q.y*.5+.5;float W=sin(y*3.14159)*.62*(1.-.25*y)-max(y-.86,0.)*3.*(.12-abs(q.x));a=smoothstep(.05,-.05,abs(q.x)-W);C*=.72+.5*y+.25*smoothstep(.06,.0,abs(q.x));}
else if(t==8){float g=atan(q.y,q.x),m=mod(g+.5236,1.0472)-.5236,x=d*cos(m),y=abs(d*sin(m));a=smoothstep(.075,.02,y)*step(x,.96);for(float i=1.;i<4.;i++)a=max(a,smoothstep(.06,.015,abs(y-(x-i*.24)*.9))*step(i*.24,x)*step(x,i*.24+.2));}
else if(t==9){float n=ns(q*2.3+w.y*7.+vec2(0,-w.x*1.6))*.62+ns(q*5.1-w.y*3.)*.38;a=smoothstep(1.,.15,d+(n-.5)*.9)*smoothstep(w.x*1.05-.25,w.x*1.05+.12,n+.12);C*=.55+.95*n;}
else {float x=q.x+(fract(q.y*1.5)-.5)*.7*sign(q.y+.1);a=smoothstep(.3,.12,abs(x));}
a*=c.a;if(a<.004)discard;o=vec4(C*a,k>9.5?a*.8:a);}`,
// Attacken-Flächen: Ringe, Runen, Risse, Strahlen, Sicheln, Wirbel
xvs:`layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec2 aU;uniform mat4 uM;out vec2 u;out vec3 vN;out vec3 vW;void main(){u=aU;vec4 W=uM*vec4(aP,1);vW=W.xyz;vN=mat3(uM)*aN;gl_Position=uVP*W;}`,
xfs:`in vec2 u;in vec3 vN;in vec3 vW;uniform vec4 X,A,B;out vec4 o;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.55+ns(p*2.1+3.)*.3+ns(p*4.3+7.)*.15;}
vec2 vo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),r=g+vec2(h2(i+g),h2(i+g+9.))*.8+.1-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
void main(){int t=int(X.x+.5);float p=X.y,T=uT.x,s=X.z,al=X.w,a=0.,add=.4;vec2 q=u*2.-1.;float r=length(q),g=atan(q.y,q.x);vec3 C=A.rgb;float env=smoothstep(0.,.12,p)*(1.-smoothstep(.7,1.,p));
if(t==0){float R=p*.94,w=mix(.32,.05,p),n=fb(vec2(g*3.,s))*.08;float b=smoothstep(R+.03,R,r+n)*smoothstep(R-w,R,r+n);a=b*(1.-p)*1.6;C=mix(B.rgb,vec3(1.3),smoothstep(R-w*.3,R,r+n));}
else if(t==1){float k=smoothstep(0.,.35,p),R=r/max(k,.01),G=g+T*.9;a=smoothstep(.02,.0,abs(R-.94)-.012)+smoothstep(.015,.0,abs(R-.74)-.006)+smoothstep(.012,.0,abs(R-.42)-.006);float m=mod(G*12./6.2832,1.);a+=step(.76,R)*step(R,.92)*smoothstep(.5,.3,abs(m-.5)*2.)*step(.35,h2(vec2(floor(G*12./6.2832),s)))*step(.4,ns(vec2(m*9.+floor(G*2.),R*40.)));float n=floor(3.+s*3.);for(float i=0.;i<2.;i++){float H=g-T*.7+i*3.14159/n,Q=cos(mod(H,6.2832/n)-3.14159/n)*R;a+=smoothstep(.014,.0,abs(Q-.74*cos(3.14159/n))-.004)*step(R,.75);}a+=.14*smoothstep(1.,.2,R);a*=(1.-smoothstep(.75,1.,p));C=mix(A.rgb,B.rgb,R);}
else if(t==2){vec2 v=vo(q*4.2+s*9.);float e=v.y-v.x,k=smoothstep(0.,.25,p)*1.05,n=fb(q*3.+s);float w=mix(.16,.02,r);a=smoothstep(w,.0,e)*smoothstep(k,k-.25,r+n*.2);float hot=1.-smoothstep(.25,.95,p);C=mix(vec3(.05,.03,.04),A.rgb*1.6,hot);add=hot;a*=1.-smoothstep(.85,1.,p);}
else if(t==3){float n=fb(q*3.5+s*5.),k=smoothstep(0.,.18,p);a=smoothstep(k,k-.35,r+n*.45)*(1.-smoothstep(.7,1.,p))*.8;C=mix(A.rgb,B.rgb,smoothstep(.35,.7,n));add=0.;}
else if(t==4){vec3 V=normalize(uEye.xyz-vW);float f=pow(abs(dot(normalize(vN),V)),1.4),n=fb(vec2(u.x*6.,u.y*5.-T*9.+s));a=f*f*(.4+.75*n)*env*smoothstep(0.,.04,u.y)*smoothstep(1.,.93,u.y);C=mix(A.rgb,vec3(1.5),smoothstep(.55,1.,f*(.7+n*.6)));}
else if(t==5){vec3 V=normalize(uEye.xyz-vW);float f=smoothstep(0.,.75,abs(dot(normalize(vN),V))),n=fb(vec2(u.x*9.,u.y*3.2-T*3.4+s)),h=u.y;a=f*smoothstep(h*.95,h*.95+.28,n+.32*(1.-h))*env*.95*smoothstep(0.,.1,h);C=mix(B.rgb,A.rgb,smoothstep(.1,.8,h));C=mix(C,vec3(1.6,1.45,1.1),smoothstep(.72,.95,n+.25*(1.-h)));}
else if(t==6){float hd=p*1.5,x=u.x,k=smoothstep(hd-.75,hd,x)*step(x,hd);float n=ns(vec2(x*9.,u.y*3.+s));float w=sin(clamp(x,0.,1.)*3.14159);float y=abs(u.y-.5)*2.;a=k*smoothstep(w,w*.15,y+n*.25)*(1.-smoothstep(.75,1.,p))*1.7;C=mix(A.rgb,vec3(1.6),smoothstep(.5,.0,y)*k);}
else if(t==7){vec3 V=normalize(uEye.xyz-vW);float f=pow(1.-abs(dot(normalize(vN),V)),2.);vec2 h=vec2(u.x*22.,u.y*12.);h.x+=mod(floor(h.y),2.)*.5;vec2 z=abs(fract(h)-.5);float e=smoothstep(.38,.47,max(z.x,z.y));float sw=smoothstep(.12,.0,abs(u.y-fract(p*1.6)));a=(f*.95+e*.05+e*sw*.5)*env;C=mix(A.rgb,vec3(1.2),f*.5+sw*.3);}
else if(t==8){float y=abs(u.x-.5)*2.;a=(smoothstep(.42,.12,y)*1.2+smoothstep(1.,.0,y)*.45)*al;C=mix(A.rgb,vec3(1.7),smoothstep(.45,.05,y));a*=step(.12,fract(T*23.+s))*.35+.75;}
else if(t==9){float n=fb(vec2(u.x*5.+u.y*3.-T*1.9,u.y*6.-T*1.1+s)),l=smoothstep(.35,.8,sin((u.x*3.+u.y*2.2-T*1.6)*6.2832)*.5+.5);vec3 V=normalize(uEye.xyz-vW);float f=1.-pow(abs(dot(normalize(vN),V)),2.)*.55;a=(n*.7+l*.55)*f*env*smoothstep(0.,.12,u.y)*smoothstep(1.,.75,u.y);C=mix(A.rgb,B.rgb,l);add=.55;}
else if(t==10){float n=fb(vec2(u.x*7.+s,u.y*4.-T*2.2)),e=u.y;float fo=smoothstep(.68,.92,e+n*.28);a=smoothstep(0.,.1,u.x)*smoothstep(1.,.9,u.x)*mix(.72,1.,fo)*env*step(e+n*.12,1.02);C=mix(mix(B.rgb,A.rgb,e+n*.25),vec3(1.25),fo);add=.12;}
else if(t==11){float m=mod(g+s,1.0472)-.5236,x=r*cos(m),y=abs(r*sin(m)),k=smoothstep(0.,.4,p);float z=smoothstep(.05,.0,y);for(float i=1.;i<6.;i++)z=max(z,smoothstep(.035,.0,abs(y-(x-i*.16)*.8))*step(i*.16,x)*step(x,i*.16+.24));a=(z*.9+.38*smoothstep(1.,.3,r+fb(q*4.)*.4))*smoothstep(k,k-.12,r)*(1.-smoothstep(.75,1.,p));C=mix(B.rgb,A.rgb,z);add=.45;}
else if(t==12){float sw=fb(vec2(g*1.6+r*5.-T*2.6,r*4.+T*.6+s)),k=sin(p*3.14159);float R=r/max(k,.01);float c=smoothstep(.62,.5,R),e=smoothstep(1.,.62,R)*smoothstep(.5,.66,R);a=max(c*.94,e*(.45+sw));C=mix(A.rgb*1.4*sw,vec3(.02,.0,.05),c);add=1.-c;}
else if(t==13){float y=ns(vec2(g*7.+s,T*.35))*ns(vec2(g*15.-s,T*.6+4.));a=smoothstep(1.,.0,r)*(y*2.6+.25*smoothstep(.5,.0,r))*env;}
else if(t==14){for(float i=-1.;i<2.;i++){float x=q.x+q.y*.32+i*.42+sin(q.y*2.)*.08,w=.13*(1.-q.y*q.y)*(1.-abs(i)*.2),k=smoothstep(1.-p*3.4+i*.18,1.-p*3.4+.25+i*.18,q.y);a+=smoothstep(w,w*.25,abs(x))*k;C=mix(C,vec3(1.7),smoothstep(w*.55,.0,abs(x))*k);}a*=1.-smoothstep(.45,1.,p);}
else if(t==16){float n=floor(5.+s*3.),k=smoothstep(0.,.45,p),R=r/max(k,.01);for(float l=0.;l<3.;l++){float G=g+T*.35*(l==1.?-1.:1.)+l*.6,pe=abs(cos(G*n*.5)),e=mix(.32,.98,pow(pe,.55))*(1.-l*.27);a=max(a,smoothstep(.05,.0,abs(R-e)-.008)+smoothstep(e,e-.4,R)*.24);}a*=1.-smoothstep(.72,1.,p);C=mix(B.rgb,A.rgb,R);}
else if(t==17){vec3 V=normalize(uEye.xyz-vW);float f=pow(1.-abs(dot(normalize(vN),V)),1.5),n=abs(fb(vec2(u.x*8.,u.y*5.)+vec2(floor(T*18.)*1.7,s))-.5);a=(smoothstep(.045,.0,n)*1.4+f*.35)*env;C=mix(A.rgb,vec3(1.5),smoothstep(.02,.0,n));}
a=clamp(a*(t==8?1.:al),0.,1.6);if(a<.004)discard;C=min(C,vec3(1.25));o=vec4(C*min(a,1.1),clamp(a,0.,1.)*(1.-add*.92));}`,
qvs:`layout(location=0) in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0,1);}`,
bfs:`in vec2 u;uniform sampler2D t;uniform vec4 D;out vec4 o;void main(){if(D.z>.5){vec4 c=vec4(0);for(int i=0;i<4;i++){vec4 q=texture(t,u+vec2(i%2==0?-1.:1.,i<2?-1.:1.)*D.xy);float l=max(q.r,max(q.g,q.b));c+=vec4(q.rgb*clamp(q.a*1.1+smoothstep(.93,1.05,l)*.25,0.,1.),1);}o=c*.25;return;}
vec3 c=texture(t,u).rgb*.227;float w[4]=float[4](.194,.121,.054,.016);for(int i=0;i<4;i++){vec2 d=D.xy*(float(i)*1.6+1.4);c+=(texture(t,u+d).rgb+texture(t,u-d).rgb)*w[i];}o=vec4(c,1);}`,
cfs:`in vec2 u;uniform sampler2D t,b1,b2;uniform vec4 G,H;out vec4 o;void main(){vec2 c=u-.5;float r=dot(c,c);vec2 d=c*G.x;vec3 x=vec3(texture(t,u-d).r,texture(t,u).g,texture(t,u+d).b);if(G.y>.001){vec3 s=x;for(float i=1.;i<7.;i++)s+=texture(t,u-c*G.y*i*.16).rgb;x=s/7.;}
x+=(texture(b1,u).rgb*.34+texture(b2,u).rgb*.42)*(1.-.45*x);x=mix(x,1.-.3*exp(-(x-.7)/.3),step(.7,x));x=clamp(x,0.,1.);float l=dot(x,vec3(.3,.59,.11));x=mix(vec3(l),x,1.18);x=mix(x,x*x*(3.-2.*x),.24);x*=1.-r*.52*(1.+G.z);x=mix(x,H.rgb,H.a);o=vec4(x,1);}`
};
class Renderer{
  constructor(cv){this.cv=cv;const gl=this.gl=cv.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance'});if(!gl)throw Error('WebGL2 fehlt');
    const prog=(v,f,d='')=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,SH.common+d+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));{const q=gl.getUniformBlockIndex(p,'U');if(q<1e6)gl.uniformBlockBinding(p,q,0)}return p};
    this.P={main:prog(SH.vs,SH.fs),main_m:prog(SH.vs,SH.fs,'#define MIRR\n'),ground_m:prog(SH.vs,SH.fs,'#define GROUND\n#define MIRR\n'),figo:prog(FSH.vs,FSH.fs,'#define OPAK\n'),ground:prog(SH.vs,SH.fs,'#define GROUND\n'),wege:prog(SH.vs,SH.fs,'#define GROUND\n#define WEGE\n'),depth:prog(SH.vs,'void main(){}','#define DEPTH\n'),water:prog(SH.vs,SH.waterF),part:prog(SH.pvs,SH.pfs),fx:prog(SH.xvs,SH.xfs),blur:prog(SH.qvs,SH.bfs),comp:prog(SH.qvs,SH.cfs),fig:prog(FSH.vs,FSH.fs),figb:prog(FSH.vs,FSH.fs,'#define BLENDP\n'),figd:prog(FSH.vs,FSH.dfs,'#define DEPTH\n')};for(const k of['main','ground','wege','main_m','ground_m','water','fig','figo','figb']){gl.useProgram(this.P[k]);for(const[n,u]of[['rf',1],['nz',5]]){const l=gl.getUniformLocation(this.P[k],n);if(l)gl.uniform1i(l,u)}}this.rausch();this.L={};for(const k of['fx','blur','comp','fig','figo','figb','figd']){const p=this.P[k],l=this.L[k]={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(p,i),m=u.name.replace('[0]','');l[m]=gl.getUniformLocation(p,u.name)}}this.figs=[];this.fxl=[];this.pl=null;this.post={ch:0,bl:0,vg:0,fl:[1,1,1,0]};
    this.uR=gl.getUniformLocation(this.P.part,'R');this.uUp=gl.getUniformLocation(this.P.part,'Up');
    this.ubo=gl.createBuffer();gl.bindBufferBase(gl.UNIFORM_BUFFER,0,this.ubo);this.ud=new Float32Array(76);gl.bufferData(gl.UNIFORM_BUFFER,304,gl.DYNAMIC_DRAW);
    const S=this.SS=2048;this.st=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.st);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,S,S,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);
    for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE],[gl.TEXTURE_COMPARE_FUNC,gl.LEQUAL]])gl.texParameteri(gl.TEXTURE_2D,a,b);
    this.sf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.st,0);gl.drawBuffers([gl.NONE]);
    this.sc_=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.sc_);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,S,S,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const a of[gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,a,gl.NEAREST);this.sf_=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf_);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,this.sc_,0);gl.drawBuffers([gl.NONE]);this.sk='';
    this.dyn=new Map();this.time=0;this.shadows=true;
    // Partikel
    this.pv=gl.createVertexArray();gl.bindVertexArray(this.pv);const q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    this.pb=gl.createBuffer();this.pd=new Float32Array(12*2600);gl.bindBuffer(gl.ARRAY_BUFFER,this.pb);gl.bufferData(gl.ARRAY_BUFFER,this.pd.byteLength,gl.DYNAMIC_DRAW);for(let k=0;k<3;k++){gl.enableVertexAttribArray(1+k);gl.vertexAttribPointer(1+k,4,gl.FLOAT,false,48,k*16);gl.vertexAttribDivisor(1+k,1)}gl.bindVertexArray(null);
    this.th={}}
  // Rauschen aus einer Tabelle statt gerechnet: gleicher Eindruck, ein Bruchteil der Arbeit
  rausch(){const gl=this.gl,N=256,d=new Uint8Array(N*N*4);let q=12345;const z=()=>(q=q*16807%2147483647)&255;for(let i=0;i<N*N;i++){d[i*4]=z();d[i*4+2]=z();d[i*4+3]=z()}for(let y=0;y<N;y++)for(let x=0;x<N;x++)d[(y*N+x)*4+1]=d[(((y-239)&255)*N+((x-37)&255))*4];const t=this.nz=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,d);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.REPEAT]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.activeTexture(gl.TEXTURE0)}
  // Nur zeichnen, was im Bild liegt (mit Rand für Schatten und Spiegelbild)
  kull(b,V){const S_=b.src,n=S_.length/24,m=b.m,rm=m.r*1.2+3.2;let c=0,h=0;const L=b.idx||(b.idx=new Uint16Array(n));for(let k=0;k<n;k++){const o=k*24,x=S_[o+12],y=S_[o+13]+1,z=S_[o+14],w=V[3]*x+V[7]*y+V[11]*z+V[15];if(w<-rm)continue;const a=V[0]*x+V[4]*y+V[8]*z+V[12],e=V[1]*x+V[5]*y+V[9]*z+V[13];if(Math.abs(a)>w+rm*V[16]||Math.abs(e)>w+rm*V[17])continue;L[c++]=k;h=(h*31+k)|0}if(b.kh===h&&b.n===c)return;b.kh=h;b.n=c;if(!c)return;const D=b.tmp||(b.tmp=new Float32Array(S_.length));for(let k=0;k<c;k++){const o=L[k]*24;for(let j=0;j<24;j++)D[k*24+j]=S_[o+j]}const gl=this.gl;gl.bindBuffer(gl.ARRAY_BUFFER,b.ib);gl.bufferData(gl.ARRAY_BUFFER,D.subarray(0,c*24),gl.DYNAMIC_DRAW)}
  // Geo -> GPU
  mesh(g,kind='main'){const P=g.p,N=g.n,I=g.i;for(let k=0;k<I.length;k+=3){const a=I[k]*3,b=I[k+1]*3,c=I[k+2]*3,u=cross3([P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]],[P[c]-P[a],P[c+1]-P[a+1],P[c+2]-P[a+2]]);if(dot3(u,[N[a]+N[b]+N[c],N[a+1]+N[b+1]+N[c+1],N[a+2]+N[b+2]+N[c+2]])<0){const t=I[k+1];I[k+1]=I[k+2];I[k+2]=t}}
    const gl=this.gl,n=g.p.length/3,b=new ArrayBuffer(n*36),f=new Float32Array(b),i8=new Int8Array(b),u8=new Uint8Array(b);let r=0,top=0;
    for(let k=0;k<n;k++){f.set([g.p[k*3],g.p[k*3+1],g.p[k*3+2]],k*9);for(let j=0;j<3;j++)i8[k*36+12+j]=g.n[k*3+j]*127;for(let j=0;j<4;j++)u8[k*36+16+j]=clamp(g.c[k*4+j])*255;f.set(g.b.slice(k*4,k*4+4),k*9+5);r=Math.max(r,Math.abs(g.p[k*3]),Math.abs(g.p[k*3+2]));top=Math.max(top,g.p[k*3+1])}
    const m={n:g.i.length,kind,r,top,vb:gl.createBuffer(),ib:gl.createBuffer(),big:n>65535};gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.big?new Uint32Array(g.i):new Uint16Array(g.i),gl.STATIC_DRAW);return m}
  batch(m,list){const gl=this.gl,b={m,n:0,vao:gl.createVertexArray(),ib:gl.createBuffer(),cap:0};gl.bindVertexArray(b.vao);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);
    [[3,gl.FLOAT,false,0],[3,gl.BYTE,true,12],[4,gl.UNSIGNED_BYTE,true,16],[4,gl.FLOAT,false,20]].forEach((a,k)=>{gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,a[0],a[1],a[2],36,a[3])});
    gl.bindBuffer(gl.ARRAY_BUFFER,b.ib);for(let k=0;k<6;k++){gl.enableVertexAttribArray(4+k);gl.vertexAttribPointer(4+k,4,gl.FLOAT,false,96,k*16);gl.vertexAttribDivisor(4+k,1)}gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.bindVertexArray(null);if(list)this.fill(b,list);return b}
  fill(b,list){const gl=this.gl,d=new Float32Array(list.length*24);list.forEach((q,k)=>{d.set(q.m,k*24);d.set(q.a||[0,0,0,0],k*24+16);d.set(q.t||[0,0,0,0],k*24+20)});gl.bindBuffer(gl.ARRAY_BUFFER,b.ib);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);b.n=list.length}
  free(b){this.gl.deleteBuffer(b.ib);this.gl.deleteVertexArray(b.vao)}
  draw(m,mat,a,t){let d=this.dyn.get(m);if(!d){d=this.batch(m);d.a=new Float32Array(24*8);d.c=0;this.dyn.set(m,d)}if((d.c+1)*24>d.a.length){const x=new Float32Array(d.a.length*2);x.set(d.a);d.a=x}const o=d.c++*24;d.a.set(mat,o);if(a)d.a.set(a,o+16);else d.a.fill(0,o+16,o+20);if(t)d.a.set(t,o+20);else d.a.fill(0,o+20,o+24)}
  size(dpr){const w=Math.round(innerWidth*dpr),h=Math.round(innerHeight*dpr);if(this.cv.width!==w||this.cv.height!==h){this.cv.width=w;this.cv.height=h}this.asp=w/h}
  setU(cam,env,sh){const u=this.ud;u.set(cam.vp,0);u.set(cam.svp||M4.id(),16);u.set(env.sun,32);u.set(env.sunC,36);u.set(env.sky,40);u.set(env.gnd,44);u.set(env.fog,48);u[51]=env.fogStart;u.set(cam.eye,52);u[55]=env.fogD;u[56]=this.time;u[57]=env.night;u[58]=sh;u[59]=this.thb?1:0;const P=this.pl;if(P&&!this.thb){u.set(P.p,60);u.set(P.c,64);u[67]=P.a}else u[67]=0;const F=env.rf||{},an=this.spAn&&!this.thb&&F.y!==undefined?1:0;u[68]=F.y??-99;u[69]=an;u[70]=this.mir?1:0;u[71]=this.thb||!an?0:F.nass||0;u[72]=1/this.cv.width;u[73]=1/this.cv.height;u[74]=F.art||1;u[75]=this.thb?0:F.wo||0;const gl=this.gl;gl.bindBuffer(gl.UNIFORM_BUFFER,this.ubo);gl.bufferSubData(gl.UNIFORM_BUFFER,0,u)}
  render(cam,env,stat,parts){const gl=this.gl;let all=stat.filter(b=>b.n||b.src);const fest=new Set(stat);for(const[m,d]of this.dyn)if(d.c){gl.bindBuffer(gl.ARRAY_BUFFER,d.ib);gl.bufferData(gl.ARRAY_BUFFER,d.a.subarray(0,d.c*24),gl.DYNAMIC_DRAW);d.n=d.c;d.c=0;all.push(d)}
    for(const f of this.figs){const M=f.M,k=Math.hypot(M[4],M[5],M[6]),d=Math.hypot(M[12]-cam.eye[0],M[13]-cam.eye[1],M[14]-cam.eye[2]);const px=k*f.m.top*this.cv.height/(d*.468)/Math.max(1,G.dpr||1);const pu=k*this.cv.height/(d*.468);f.lo=pu<(G.lod?200:92);f.lo2=pu<(G.lod?64:46)||f.m.rig==='haus'&&pu<(G.lod?110:80);if(f.fur>3)f.fur=Math.max(4,Math.min(f.fur,Math.round(f.fur*Math.min(1,.35+px/420))))}
    // Schatten
    {const V=cam.vp,W=new Float32Array(18);W.set(V);W[16]=Math.hypot(V[0],V[4],V[8]);W[17]=Math.hypot(V[1],V[5],V[9]);for(const b of stat)if(b.src)this.kull(b,W);all=all.filter(b=>b.n)}
    const s=(cam.shadow||16)*1.16,gi=s*.14,t=[Math.round(cam.tgt[0]/gi)*gi,Math.round(cam.tgt[1]/gi)*gi,Math.round(cam.tgt[2]/gi)*gi],e=[t[0]+env.sun[0]*50,t[1]+env.sun[1]*50,t[2]+env.sun[2]*50];cam.svp=M4.mul(M4.ortho(s,1,110),M4.look(e,t));this.setU(cam,env,1);
    gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);
    if(this.shadows){const D=(t_,l)=>{gl.useProgram(this.P.depth);for(const b of l)if(b.m.kind==='main'&&!b.m.ns)this.go(b)},ort=[s,...t,...env.sun].map(x=>x.toFixed(2)).join()+'|'+stat.map(b=>b.kh===undefined?b.n:b.kh).join();gl.viewport(0,0,this.SS,this.SS);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1.5,3);
      // Unbewegtes wirft seinen Schatten in eine eigene Tafel, die nur bei Bedarf neu entsteht
      if(this.sk!==ort){this.sk=ort;gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf_);gl.clear(gl.DEPTH_BUFFER_BIT);D(0,all.filter(b=>fest.has(b)))}
      if(this.spar&&this.sk===this.sk2&&(this.sn=(this.sn||0)+1)%this.spar)gl.disable(gl.POLYGON_OFFSET_FILL);else{this.sk2=this.sk;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,this.sf_);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.sf);gl.blitFramebuffer(0,0,this.SS,this.SS,0,0,this.SS,this.SS,gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,this.sf);D(1,all.filter(b=>!fest.has(b)));for(const f of this.figs)if(this.sieht(f,cam.svp))this.goF(f,'figd',0);gl.disable(gl.POLYGON_OFFSET_FILL)}}
    this.figs=this.figs.filter(f=>this.sieht(f,cam.vp));
    this.teilLad(parts);const FX_=this.fxl;if(this.spAn&&env.rf&&env.rf.y!==undefined&&(env.rf.nass>.01||all.some(b=>b.m.kind==='water'&&this.wsicht(b.m,cam.vp)))){const wh=this.wh=(this.wh||0)+1;if((this.spar?wh%3===1:wh%2)||!this.Q||cam.schnitt!==this.lsc||this.Q.k!==this.cv.width)this.spiegel(cam,env,all);this.lsc=cam.schnitt;if(this.Q)this.Q.k=this.cv.width}else if(this.ud[69]){this.ud[69]=0;this.ud[71]=0;gl.bindBuffer(gl.UNIFORM_BUFFER,this.ubo);gl.bufferSubData(gl.UNIFORM_BUFFER,0,this.ud)}
    this.targets();gl.bindFramebuffer(gl.FRAMEBUFFER,this.F.ms);gl.viewport(0,0,this.cv.width,this.cv.height);const f=env.clear;gl.clearColor(f[0],f[1],f[2],0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    if(this.Q){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.Q.t)}gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.st);
    for(const k of['main','ground','wege']){gl.useProgram(this.P[k]);for(const b of all)if(b.m.kind===k)this.go(b)}for(const f of this.figs)this.goF(f,'fig',0);for(const f of this.figs)if(f.m.fl&&f.fur>0)this.goF(f,'fig',0,f.fur);
    gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);gl.useProgram(this.P.water);for(const b of all)if(b.m.kind==='water')this.go(b);for(const f of this.figs)if(f.m.tr)this.goF(f,'figb',1);this.figs=[];
    this.fxl=FX_;this.goX();this.teil(cam,this.np);
    this.finish();gl.bindVertexArray(null)}
  teilLad(parts){const gl=this.gl;this.np=0;if(parts&&parts.length){const n=Math.min(2600,parts.length),d=this.pd;for(let k=0;k<n;k++){const p=parts[k],o=k*12;d[o]=p.x;d[o+1]=p.y;d[o+2]=p.z;d[o+3]=p.s;d[o+4]=p.r;d[o+5]=p.g;d[o+6]=p.b;d[o+7]=p.a;d[o+8]=p.rot||0;d[o+9]=p.asp||1;d[o+10]=p.k||0;d[o+11]=p.u||0}
      gl.bindBuffer(gl.ARRAY_BUFFER,this.pb);gl.bufferSubData(gl.ARRAY_BUFFER,0,d.subarray(0,n*12));this.np=n}}
  teil(cam,n){if(!n)return;const gl=this.gl;gl.useProgram(this.P.part);const v=cam.v;gl.uniform3f(this.uR,v[0],v[4],v[8]);gl.uniform3f(this.uUp,v[1],v[5],v[9]);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.bindVertexArray(this.pv);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n);gl.depthMask(true)}
  wsicht(m,V){if(!m.bb)return true;const[a,b,c,d,y]=m.bb;let l=0,r=0,o=0,u=0,h=0;for(let i=0;i<4;i++){const x=i&1?b:a,z=i&2?d:c,w=V[3]*x+V[7]*y+V[11]*z+V[15],p=V[0]*x+V[4]*y+V[8]*z+V[12],q=V[1]*x+V[5]*y+V[9]*z+V[13];if(p<-w)l++;if(p>w)r++;if(q<-w)u++;if(q>w)o++;if(w<0)h++}return!(l>3||r>3||o>3||u>3||h>3)}
  // Spiegelbild: die ganze Szene noch einmal, an der Wasser- oder Bodenebene gekippt
  spiegel(cam,env,all){const gl=this.gl,y=env.rf.y,h=G.lod?3:2,w=Math.max(2,this.cv.width/h|0),H=Math.max(2,this.cv.height/h|0);let Q=this.Q;if(!Q||Q.w!==w||Q.h!==H){if(Q){gl.deleteTexture(Q.t);gl.deleteRenderbuffer(Q.r);gl.deleteFramebuffer(Q.f)}Q=this.Q={w,h:H,t:gl.createTexture(),r:gl.createRenderbuffer(),f:gl.createFramebuffer()};gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,Q.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.bindRenderbuffer(gl.RENDERBUFFER,Q.r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,H);gl.bindFramebuffer(gl.FRAMEBUFFER,Q.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,Q.t,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,Q.r)}
    const M=M4.id();M[5]=-1;M[13]=2*y;const c={...cam,vp:M4.mul(cam.vp,M),eye:[cam.eye[0],2*y-cam.eye[1],cam.eye[2]]};this.mir=1;this.setU(c,env,this.shadows?1:0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.st);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,null);gl.activeTexture(gl.TEXTURE0);gl.bindFramebuffer(gl.FRAMEBUFFER,Q.f);gl.viewport(0,0,w,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);gl.disable(gl.BLEND);
    for(const k of['main','ground']){gl.useProgram(this.P[k+'_m']);for(const b of all)if(b.m.kind===k&&!b.m.ns)this.go(b)}if(env.rf.nass>.01||this.figs.length<30)for(const f of this.figs)this.goF(f,'fig',0);gl.cullFace(gl.BACK);gl.enable(gl.BLEND);if(this.fxl.length&&!G.lod)this.goX();if(!G.lod)this.teil(cam,this.np);gl.depthMask(true);gl.disable(gl.BLEND);gl.enable(gl.CULL_FACE);this.mir=0;this.setU(cam,env,this.shadows?1:0)}
  // Zwischenbilder für Glühen und Farbstimmung
  targets(){const gl=this.gl,w=this.cv.width,h=this.cv.height;if(this.F&&this.F.w===w&&this.F.h===h&&this.F.s_===this.F_ms)return;const o=this.F;if(o){for(const t of o.t)gl.deleteTexture(t);for(const r of o.r)gl.deleteRenderbuffer(r);for(const f of o.f)gl.deleteFramebuffer(f)}const F=this.F={w,h,s_:this.F_ms,t:[],r:[],f:[]},fb=()=>{const f=gl.createFramebuffer();F.f.push(f);gl.bindFramebuffer(gl.FRAMEBUFFER,f);return f},rb=(fm,at)=>{const r=gl.createRenderbuffer();F.r.push(r);gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,this.F_ms??Math.min(4,gl.getParameter(gl.MAX_SAMPLES)),fm,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,at,gl.RENDERBUFFER,r)},tx=(W,H)=>{const f=fb(),t=gl.createTexture();F.t.push(t);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{f,t,W,H}};
    F.ms=fb();rb(gl.RGBA8,gl.COLOR_ATTACHMENT0);rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT);F.s=tx(w,h);const a=Math.max(1,w>>2),b=Math.max(1,h>>2);F.a=[tx(a,b),tx(a,b)];F.b=[tx(Math.max(1,a>>2),Math.max(1,b>>2)),tx(Math.max(1,a>>2),Math.max(1,b>>2))]}
  quad(){const gl=this.gl;if(!this.qv){this.qv=gl.createVertexArray();gl.bindVertexArray(this.qv);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}gl.bindVertexArray(this.qv);gl.drawArrays(gl.TRIANGLES,0,3)}
  finish(){const gl=this.gl,F=this.F,P=this.post;gl.bindFramebuffer(gl.READ_FRAMEBUFFER,F.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,F.s.f);gl.blitFramebuffer(0,0,F.w,F.h,0,0,F.w,F.h,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.activeTexture(gl.TEXTURE0);const B=(s,d,x,y,m)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,d.W,d.H);gl.bindTexture(gl.TEXTURE_2D,s.t);gl.uniform4f(this.L.blur.D,x,y,m||0,0);this.quad()};gl.useProgram(this.P.blur);B(F.s,F.a[0],1/F.w,1/F.h,1);B(F.a[0],F.a[1],1/F.a[0].W,0);B(F.a[1],F.a[0],0,1/F.a[0].H);B(F.a[0],F.b[0],1/F.b[0].W*.5,0);B(F.b[0],F.b[1],1/F.b[0].W,0);B(F.b[1],F.b[0],0,1/F.b[0].H);
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,F.w,F.h);gl.useProgram(this.P.comp);const L=this.L.comp;[F.s,F.a[0],F.b[0]].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x.t)});gl.uniform1i(L.t,0);gl.uniform1i(L.b1,1);gl.uniform1i(L.b2,2);gl.uniform4f(L.G,P.ch,P.bl,P.vg,0);gl.uniform4f(L.H,...P.fl);this.quad();gl.activeTexture(gl.TEXTURE0);gl.enable(gl.DEPTH_TEST)}
  sieht(f,V){const M=f.M,k=Math.max(Math.hypot(M[0],M[1],M[2]),Math.hypot(M[4],M[5],M[6])),h=f.m.top/2*k,r=Math.hypot(f.m.r*k,h)+.35,x=M[12],y=M[13]+h,z=M[14],w=V[3]*x+V[7]*y+V[11]*z+V[15];for(let i=0;i<2;i++){const c=V[i]*x+V[i+4]*y+V[i+8]*z+V[i+12],n=Math.hypot(V[i],V[i+4],V[i+8]);if(Math.abs(c)>w+r*(n+1))return false}return w>-r}
  goF(f,k,ps,fur=0){const gl=this.gl;if(k==='fig'&&!fur&&f.dis<.01&&!f.m.fla)k='figo';const L=this.L[k];gl.useProgram(this.P[k]);gl.uniformMatrix4fv(L.uM,false,f.M);gl.uniform4fv(L.uB,f.d);if(L.uS)gl.uniform4f(L.uS,fur,f.m.fl||0,0,0);if(L.uE)gl.uniform4f(L.uE,...f.e);if(L.uF)gl.uniform4f(L.uF,ps?1:0,f.fl,this.thb||this.mir?1:0,f.dis);if(L.uTi)gl.uniform4f(L.uTi,...f.ti);if(L.uHu){const h=f.hu;gl.uniform4f(L.uHu,h||0,1.12,h?1:0,0)}if(L.uGl)gl.uniform4f(L.uGl,...f.gl,f.m.rig==='golem'?1:0);gl.bindVertexArray(f.m.vao);const T=f.m.big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,LO=f.lo2||(k==='figd'||this.mir)&&f.lo?f.m.lo2:(f.lo||k==='figd'||this.mir)?f.m.lo:null,A_=LO?LO:f.m,ges=A_.n,cnt=k==='figd'?ges:ps?ges-A_.o:A_.o,von=ps?A_.o*(f.m.big?4:2):0;if(!cnt)return;gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,LO?LO.ib:f.m.ib);if(ps){gl.disable(gl.BLEND);gl.colorMask(false,false,false,false);gl.drawElements(gl.TRIANGLES,cnt,T,von);gl.colorMask(true,true,true,true);gl.enable(gl.BLEND);gl.depthFunc(gl.LEQUAL);gl.drawElements(gl.TRIANGLES,cnt,T,von);gl.depthFunc(gl.LESS)}else if(fur)gl.drawElementsInstanced(gl.TRIANGLES,cnt,T,von,fur);else gl.drawElements(gl.TRIANGLES,cnt,T,von)}
  // Flächeneffekte
  xgeo(k){this.xg=this.xg||{};if(this.xg[k])return this.xg[k];const v=[],i=[],add=(p,n,u)=>v.push(...p,...n,...u),grid=(a,b,f)=>{const o=v.length/8;for(let y=0;y<=b;y++)for(let x=0;x<=a;x++)add(...f(x/a,y/b));for(let y=0;y<b;y++)for(let x=0;x<a;x++){const q=o+y*(a+1)+x;i.push(q,q+1,q+a+1,q+1,q+a+2,q+a+1)}};
    ({flat(){grid(1,1,(x,y)=>[[x*2-1,0,y*2-1],[0,1,0],[x,y]])},bild(){grid(1,1,(x,y)=>[[x*2-1,y*2-1,0],[0,0,1],[x,y]])},rohr(){grid(24,6,(x,y)=>{const a=x*6.2832;return[[Math.cos(a),Math.sin(a),y],[Math.cos(a),Math.sin(a),0],[x,y]]})},turm(){grid(28,8,(x,y)=>{const a=x*6.2832;return[[Math.cos(a),y,Math.sin(a)],[Math.cos(a),0,Math.sin(a)],[x,y]]})},kugel(){grid(28,16,(x,y)=>{const a=x*6.2832,b=y*Math.PI,p=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)];return[p,p,[x,y]]})},trichter(){grid(30,14,(x,y)=>{const a=x*6.2832,r=.22+.78*Math.pow(y,1.4);return[[Math.cos(a)*r,y,Math.sin(a)*r],[Math.cos(a),-.4,Math.sin(a)],[x,y]]})},sichel(){grid(30,4,(x,y)=>{const a=(x-.5)*3.9,r=.55+.45*y;return[[Math.sin(a)*r,Math.cos(a)*r,0],[0,0,1],[x,y]]})},welle(){grid(24,10,(x,y)=>{const a=y*2.3,q=(x-.5)*2;return[[q,Math.sin(a)*(1-.35*q*q),-.5*Math.cos(a)+.9*Math.pow(y,3)-.25*q*q],[0,Math.sin(a),Math.cos(a)],[x,y]]})},linie(){grid(1,1,(x,y)=>[[x-.5,0,y],[0,1,0],[x,y]])}})[k]();
    const gl=this.gl,vao=gl.createVertexArray();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);[[3,0],[3,12],[2,24]].forEach((a,j)=>{gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,a[0],gl.FLOAT,false,32,a[1])});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);gl.bindVertexArray(null);return this.xg[k]={vao,n:i.length}}
  goX(){const gl=this.gl,L=this.L.fx;if(!this.fxl.length)return;gl.useProgram(this.P.fx);gl.blendFuncSeparate(gl.ONE,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE);gl.depthMask(false);gl.disable(gl.CULL_FACE);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-2,-6);for(const x of this.fxl){const g=this.xgeo(x.g);gl.uniformMatrix4fv(L.uM,false,x.M);gl.uniform4f(L.X,x.t,x.p,x.s||0,x.a??1);gl.uniform4f(L.A,...x.c,1);gl.uniform4f(L.B,...(x.c2||x.c),1);gl.bindVertexArray(g.vao);gl.drawElements(gl.TRIANGLES,g.n,gl.UNSIGNED_SHORT,0)}gl.disable(gl.POLYGON_OFFSET_FILL);gl.depthMask(true);gl.enable(gl.CULL_FACE);this.fxl=[]}
  go(b){const gl=this.gl;gl.bindVertexArray(b.vao);gl.drawElementsInstanced(gl.TRIANGLES,b.m.n,b.m.big?gl.UNSIGNED_INT:gl.UNSIGNED_SHORT,0,b.n)}
  // Bild eines Modells für Menüs
  thumb(key,m,o={}){if(this.th[key])return this.th[key];const gl=this.gl,S=o.size||176;if(this.tS&&this.tS!==S){this.tz=this.tz||{};this.tz[this.tS]=[this.tf,this.tr];const q=this.tz[S];this.tf=q?q[0]:null;this.tr=q?q[1]:null}this.tS=S;if(!this.tf){this.tf=gl.createFramebuffer();this.tr=gl.createFramebuffer();const c=gl.createRenderbuffer(),d=gl.createRenderbuffer(),r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,c);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,gl.RGBA8,S,S);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,4,gl.DEPTH_COMPONENT24,S,S);gl.bindFramebuffer(gl.FRAMEBUFFER,this.tf);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,c);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorage(gl.RENDERBUFFER,gl.RGBA8,S,S);gl.bindFramebuffer(gl.FRAMEBUFFER,this.tr);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,r)}
    const h=o.h??m.top/2,R=o.R||Math.max(m.r*(o.iso?1.25:1.02),h*1.08)*(o.zoom||1),an=o.ry??.5,el=o.iso?.6:.16,D=R/Math.tan(.2)*1.04,eye=[Math.sin(an)*Math.cos(el)*D,h+Math.sin(el)*D,Math.cos(an)*Math.cos(el)*D],v=M4.look(eye,[0,h,0]),cam={eye,vp:M4.mul(M4.persp(.4,1,D-R*3,D+R*3),v)};
    const sun=norm3([.25+Math.sin(an)*.4,.75,.55]);this.thb=1;this.setU(cam,{sun:[...sun,0],sunC:[1.2,1.1,.96,0],sky:[.55,.6,.72,0],gnd:[.36,.31,.33,0],fog:[0,0,0,0],fogStart:1e4,fogD:0,night:0},0);
    const b=o.fig?null:this.batch(m,[{m:M4.id(),a:[0,0,0,0],t:o.tint}]);gl.bindFramebuffer(gl.FRAMEBUFFER,this.tf);gl.viewport(0,0,S,S);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.st);if(b){gl.useProgram(this.P[m.kind==='wege'?'wege':'main']);this.go(b);gl.bindVertexArray(null);this.free(b)}else{o.fig(this);gl.bindVertexArray(null)}
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER,this.tf);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,this.tr);gl.blitFramebuffer(0,0,S,S,0,0,S,S,gl.COLOR_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,this.tr);const px=new Uint8Array(S*S*4);gl.readPixels(0,0,S,S,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    const c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S);for(let y=0;y<S;y++)im.data.set(px.subarray((S-1-y)*S*4,(S-y)*S*4),y*S*4);for(let k=0;k<im.data.length;k+=4){const a=im.data[k+3];if(a&&a<255)for(let j=0;j<3;j++)im.data[k+j]=Math.min(255,im.data[k+j]*255/a)}x.putImageData(im,0,0);this.thb=0;return this.th[key]=c.toDataURL()}
}
function makeCam(t,dist,yaw,pitch,asp,fov=.5){const e=[t[0]+Math.sin(yaw)*Math.cos(pitch)*dist,t[1]+Math.sin(pitch)*dist,t[2]+Math.cos(yaw)*Math.cos(pitch)*dist],v=M4.look(e,t),p=M4.persp(fov,asp,Math.max(.3,dist*.1),dist*4+90),vp=M4.mul(p,v);return{eye:e,tgt:t,v,vp,pm:p,shadow:dist*.52+3}}
function rayGround(cam,x,y,h=0){const inv=M4.inv(cam.vp),a=M4.pt(inv,[x,y,-1]),b=M4.pt(inv,[x,y,1]),t=(h-a[1])/(b[1]-a[1]);return[a[0]+(b[0]-a[0])*t,a[2]+(b[2]-a[2])*t]}
