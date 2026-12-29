'use strict';
// ===== Geformte Figuren: weiche Körper aus Abstandsfeldern, Skelett, Fell =====
// Materialien
const MT={haut:0,fell:1,schuppe:2,stein:3,gelee:4,geist:5,kristall:6,horn:7,blatt:8,auge:9,flamme:10,metall:11,leucht:12};
const V3={a:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],m:(a,k)=>[a[0]*k,a[1]*k,a[2]*k],l:(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]};
const vn3=(x,y,z)=>{const h=(i,j,k)=>{const s=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return s-Math.floor(s)},i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),u=smooth(x-i),v=smooth(y-j),w=smooth(z-k);return lerp(lerp(lerp(h(i,j,k),h(i+1,j,k),u),lerp(h(i,j+1,k),h(i+1,j+1,k),u),v),lerp(lerp(h(i,j,k+1),h(i+1,j,k+1),u),lerp(h(i,j+1,k+1),h(i+1,j+1,k+1),u),v),w)};
class Fig{
  constructor(rig,h=.03){this.rig=rig;this.h=h;this.B=[];this.ix={};this.P=[];this.mk=[];this.pt=null;this.hard=[];this.bone('root',null,[0,0,0]);this.fl=0;this.noise=0}
  bone(n,p,o,soft){this.ix[n]=this.B.length;this.B.push({n,p:p===null?-1:this.ix[p],o,soft});return this}
  b(n){const i=this.ix[n];if(i===undefined)throw Error('Knochen '+n);return i}
  _p(q){this.P.push(q);return this}
  // c: Farbe, o: {k Weichheit, r Drehung, f Fell-Länge, m Material, g Leuchten, neg aushöhlen}
  ell(b,c,r,col,o={}){const m=o.rot?eul(...o.rot):null;return this._p({t:0,b:[this.b(b),this.b(b)],c,r,m,col:hex(col),k:.07,f:0,mt:0,g:0,...o,R:Math.max(...r)})}
  cap(b,a,e,ra,rb,col,o={}){const q=Array.isArray(b)?b:[b,b],ba=V3.s(e,a);return this._p({t:1,b:[this.b(q[0]),this.b(q[1])],a,ba,l2:dot3(ba,ba)||1e-6,ra,rb,col:hex(col),k:.07,f:0,mt:0,g:0,...o,c:V3.l(a,e,.5),R:Math.hypot(...ba)/2+Math.max(ra,rb)})}
  // Schlauch durch mehrere Punkte mit je einem Knochen
  tube(bs,ps,rs,col,o={}){for(let i=0;i<ps.length-1;i++)this.cap([bs[i],bs[Math.min(i+1,bs.length-1)]],ps[i],ps[i+1],rs[i],rs[i+1],col,typeof o==='function'?o(i):o);return this}
  // Zeichnung: scharfe zweite und dritte Farbe. fn(p) > 0 heißt bemalt
  mark(col,fn){this.cB=hex(col);this.fB=fn;return this}
  spot(col,fn){this.cC=hex(col);this.fC=fn;return this}
  sd(q,x,y,z){if(q.t){let px=x-q.a[0],py=y-q.a[1],pz=z-q.a[2],b=q.ba,h=(px*b[0]+py*b[1]+pz*b[2])/q.l2;h=h<0?0:h>1?1:h;q.h=h;let dx=px-b[0]*h,dy=py-b[1]*h,dz=pz-b[2]*h;if(q.fz){dz/=q.fz;return(Math.sqrt(dx*dx+dy*dy+dz*dz)-(q.ra+(q.rb-q.ra)*h))*q.fz}return Math.sqrt(dx*dx+dy*dy+dz*dz)-(q.ra+(q.rb-q.ra)*h)}
    let px=x-q.c[0],py=y-q.c[1],pz=z-q.c[2];const m=q.m;if(m){const a=m[0]*px+m[1]*py+m[2]*pz,b=m[3]*px+m[4]*py+m[5]*pz,c=m[6]*px+m[7]*py+m[8]*pz;px=a;py=b;pz=c}const r=q.r,a=px/r[0],b=py/r[1],c=pz/r[2],k0=Math.sqrt(a*a+b*b+c*c),d=a/r[0],e=b/r[1],f=c/r[2],k1=Math.sqrt(d*d+e*e+f*f);q.h=0;return k1<1e-9?-Math.min(r[0],r[1],r[2]):k0*(k0-1)/k1}
  field(L,x,y,z){let d=9;for(const q of L){const e=this.sd(q,x,y,z);if(q.neg){const k=q.k,h=Math.max(k-Math.abs(d+e),0)/k;d=Math.max(d,-e)+h*h*k*.25}else{const k=q.k,h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}}return this.noise?d-this.noise(x,y,z):d}
  mesh(){const V=[],I=[],h=this.h,P=this.P;if(P.length){let lo=[9,9,9],hi=[-9,-9,-9];for(const q of P)if(!q.neg)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q.c[i]-q.R-.05);hi[i]=Math.max(hi[i],q.c[i]+q.R+.05)}
    const S=6,n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/(h*S))),bd=h*S*.87,idx=new Map(),val=new Map(),N=[n[0]*S+1,n[1]*S+1,n[2]*S+1],key=(i,j,k)=>(i*N[1]+j)*N[2]+k,blocks=[];
    for(let a=0;a<n[0];a++)for(let b=0;b<n[1];b++)for(let c=0;c<n[2];c++){const x=lo[0]+(a+.5)*h*S,y=lo[1]+(b+.5)*h*S,z=lo[2]+(c+.5)*h*S,L=[];let near=9;for(const q of P){const dx=x-q.c[0],dy=y-q.c[1],dz=z-q.c[2];if(Math.sqrt(dx*dx+dy*dy+dz*dz)>q.R+bd+.22)continue;const e=this.sd(q,x,y,z);if(e<bd*1.7+.14+q.k){L.push(q);if(!q.neg)near=Math.min(near,e)}}if(L.length&&near<bd*1.6+.08)blocks.push([a,b,c,L])}
    // Oberflächennetz
    for(const[a,b,c,L]of blocks){const g=new Float32Array((S+1)**3);let i=0,neg=0,pos=0;for(let x=0;x<=S;x++)for(let y=0;y<=S;y++)for(let z=0;z<=S;z++){const X=a*S+x,Y=b*S+y,Z=c*S+z,kk=key(X,Y,Z);let v=val.get(kk);if(v===undefined){v=this.field(L,lo[0]+X*h,lo[1]+Y*h,lo[2]+Z*h);val.set(kk,v)}g[i++]=v;v<0?neg++:pos++}if(!neg||!pos)continue;const at=(x,y,z)=>g[(x*(S+1)+y)*(S+1)+z];
      for(let x=0;x<S;x++)for(let y=0;y<S;y++)for(let z=0;z<S;z++){let s=0,cx=0,cy=0,cz=0;const E=(x0,y0,z0,x1,y1,z1)=>{const u=at(x+x0,y+y0,z+z0),v=at(x+x1,y+y1,z+z1);if(u<0!==v<0){const t=u/(u-v);cx+=x0+(x1-x0)*t;cy+=y0+(y1-y0)*t;cz+=z0+(z1-z0)*t;s++}};
        E(0,0,0,1,0,0);E(0,1,0,1,1,0);E(0,0,1,1,0,1);E(0,1,1,1,1,1);E(0,0,0,0,1,0);E(1,0,0,1,1,0);E(0,0,1,0,1,1);E(1,0,1,1,1,1);E(0,0,0,0,0,1);E(1,0,0,1,0,1);E(0,1,0,0,1,1);E(1,1,0,1,1,1);if(!s)continue;idx.set(key(a*S+x,b*S+y,c*S+z),V.length);V.push(this.vert(L,lo[0]+(a*S+x+cx/s)*h,lo[1]+(b*S+y+cy/s)*h,lo[2]+(c*S+z+cz/s)*h))}}
    for(const[a,b,c]of blocks)for(let x=0;x<S;x++)for(let y=0;y<S;y++)for(let z=0;z<S;z++){const X=a*S+x,Y=b*S+y,Z=c*S+z,v=val.get(key(X,Y,Z)),q=(dx,dy,dz,A)=>{const w=val.get(key(X+dx,Y+dy,Z+dz));if(w===undefined||v<0===w<0)return;const f=A.map(o=>idx.get(key(X+o[0],Y+o[1],Z+o[2])));if(f.some(i=>i===undefined))return;v<0?I.push(f[0],f[1],f[2],f[0],f[2],f[3]):I.push(f[0],f[2],f[1],f[0],f[3],f[2])};
      if(Y&&Z)q(1,0,0,[[0,0,0],[0,-1,0],[0,-1,-1],[0,0,-1]].reverse());if(X&&Z)q(0,1,0,[[0,0,0],[0,0,-1],[-1,0,-1],[-1,0,0]].reverse());if(X&&Y)q(0,0,1,[[0,0,0],[-1,0,0],[-1,-1,0],[0,-1,0]].reverse())}}
    for(const f of this.hard){const o=V.length;for(const v of f.V)V.push(v);for(const i of f.I)I.push(o+i)}return{V,I}}
  vert(L,x,y,z){const e=.012,f=(a,b,c)=>this.field(L,a,b,c),n=norm3([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]);let m=9;const D=[];for(const q of L){let d=this.sd(q,x,y,z);if(q.neg)d=Math.abs(d)-.004;D.push([q,d,q.h]);if(d<m)m=d}
    const c=[0,0,0],w={};let cs=0,fl=0,g=0,mt=0,mb=0;for(const[q,d,hh]of D){const e=d-m;if(e>.2)continue;const k=Math.exp(-e*(q.neg?90:this.cs||46))*(q.cw||1);if(k>mb){mb=k;mt=q.mt}for(let i=0;i<3;i++)c[i]+=(q.c2?lerp(q.col[i],q.c2[i],hh):q.col[i])*k;cs+=k;fl+=q.f*k;g+=q.g*k;if(!q.neg){const b=Math.exp(-e*20)*(q.bw||1);w[q.b[0]]=(w[q.b[0]]||0)+b*(1-hh);w[q.b[1]]=(w[q.b[1]]||0)+b*hh}}
    const p=[x,y,z];if(fl&&this.eC)for(const[q,rr]of this.eC){const d=Math.hypot(x-q[0],y-q[1],z-q[2]);fl*=smooth(clamp((d-rr*1.02)/(rr*.9)))}return{p,n,c:c.map(v=>v/cs),g:g/cs,f:fl/cs,mt,w,B:this.fB?this.fB(p,n):-1,C:this.fC?this.fC(p,n):-1}}
  _h(V,I){this.hard.push({V,I});return this}
  // Verjüngter, gebogener Körper: Horn, Kralle, Flamme, Blattader
  _cr(ps,rs,m){const n=ps.length;if(n<3||n>9)return[ps,rs];const P=[],Q=[],N=Math.max(m,n);for(let i=0;i<=N;i++){const u=i/N*(n-1),k=Math.min(n-2,Math.floor(u)),t=u-k,a=ps[Math.max(0,k-1)],b=ps[k],c=ps[k+1],d=ps[Math.min(n-1,k+2)],f=(a,b,c,d)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);P.push([0,1,2].map(j=>f(a[j],b[j],c[j],d[j])));Q.push(Math.max(.0015,f(rs[Math.max(0,k-1)],rs[k],rs[k+1],rs[Math.min(n-1,k+2)])))}return[P,Q]}
  horn(b,ps,rs,col,o={}){[ps,rs]=this._cr(ps,rs,7);const bs=Array.isArray(b)?b:[b],n=ps.length,sg=o.s||8,V=[],I=[],c1=hex(col),c2=hex(o.c2??col),tot=n-1;for(let i=0;i<n;i++){const d=norm3(V3.s(ps[Math.min(n-1,i+1)],ps[Math.max(0,i-1)]));let u=norm3(cross3(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0]));const v=cross3(d,u);for(let s=0;s<=sg;s++){const a=s/sg*6.2832,C=Math.cos(a),Sn=Math.sin(a)*(o.fl||1),r=rs[i],q=V3.a(V3.m(u,C),V3.m(v,Sn));V.push({p:V3.a(ps[i],V3.m(q,r)),n:norm3(V3.a(V3.m(u,C*(o.fl||1)),V3.a(V3.m(v,Math.sin(a)),V3.m(d,(rs[Math.max(0,i-1)]-rs[Math.min(n-1,i+1)])*1.2)))),c:V3.l(c1,c2,i/tot),g:o.g||0,f:0,mt:o.m??7,w:{[this.b(bs[Math.min(bs.length-1,Math.floor(i/n*bs.length))])]:1},B:o.m===10?i/tot:-1,C:-1})}}
    for(let i=0;i<n-1;i++)for(let s=0;s<sg;s++){const a=i*(sg+1)+s,c=a+sg+1;I.push(a,a+1,c,a+1,c+1,c)}return this._h(V,I)}
  // Bogen von a nach e, der sich um bg wölbt
  arc(b,a,e,bg,r0,r1,col,o={}){const n=o.n||6,ps=[],rs=[];for(let i=0;i<=n;i++){const t=i/n;ps.push(V3.a(V3.l(a,e,t),V3.m(bg,Math.sin(t*3.1416))));rs.push(lerp(r0,r1,Math.pow(t,o.pw||1)))}return this.horn(b,ps,rs,col,o)}
  // Kristall mit geraden Flächen
  gem(b,a,e,r,col,o={}){const s=o.s||6,d=V3.s(e,a),D=norm3(d),u=norm3(cross3(D,Math.abs(D[1])>.9?[1,0,0]:[0,1,0])),v=cross3(D,u),V=[],I=[],c1=hex(col),c2=hex(o.c2??lite(col,.5)),w={[this.b(b)]:1},R=(t,k)=>Array.from({length:s},(_,i)=>{const q=(i+(o.tw||0))/s*6.2832;return V3.a(V3.a(a,V3.m(d,t)),V3.a(V3.m(u,Math.cos(q)*r*k),V3.m(v,Math.sin(q)*r*k)))}),A=R(0,.72),M=R(o.mid||.62,1),T=e;const tri=(p,q,z,k)=>{let n=norm3(cross3(V3.s(q,p),V3.s(z,p)));const o2=V.length;for(const[x,t]of[[p,k[0]],[q,k[1]],[z,k[2]]])V.push({p:x,n,c:V3.l(c1,c2,t),g:o.g||0,f:0,mt:o.m??6,w,B:-1,C:-1});I.push(o2,o2+1,o2+2)};
    for(let i=0;i<s;i++){const j=(i+1)%s;tri(A[i],A[j],M[j],[0,0,.55]);tri(A[i],M[j],M[i],[0,.55,.55]);tri(M[i],M[j],T,[.55,.55,1])}return this._h(V,I)}
  // Flaches Blatt, Feder oder Blütenblatt: Mittellinie ps, halbe Breiten ws
  leaf(b,ps,ws,nr,col,o={}){[ps,ws]=this._cr(ps,ws,o.n||7);const bs=Array.isArray(b)?b:[b],n=ps.length,V=[],I=[],c1=hex(col),c2=hex(o.c2??col);for(const sd of[1,-1]){const of=V.length;for(let i=0;i<n;i++){const d=norm3(V3.s(ps[Math.min(n-1,i+1)],ps[Math.max(0,i-1)])),x=norm3(cross3(d,nr)),N=norm3(cross3(x,d));for(const s of[-1,0,1]){V.push({p:V3.a(V3.a(ps[i],V3.m(x,s*ws[i])),V3.m(N,(s?(o.cup||0)*ws[i]:0)+sd*.004)),n:norm3(V3.a(V3.m(N,sd),V3.m(x,-s*(o.cup||.3)*sd))),c:V3.l(c1,c2,i/(n-1)),g:o.g||0,f:0,mt:o.m??8,w:{[this.b(bs[Math.min(bs.length-1,Math.floor(i/n*bs.length))])]:1},B:o.m===10?i/(n-1):s*.5,C:-1})}}
      for(let i=0;i<n-1;i++)for(let s=0;s<2;s++){const a=of+i*3+s,c=a+3;sd>0?I.push(a,a+1,c,a+1,c+1,c):I.push(a,c,a+1,a+1,c,c+1)}}return this._h(V,I)}
  // Auge: gewölbte Scheibe, der Rest wird im Shader gemalt. lid = Lidfarbe
  eye(b,c,dir,rx,ry,iris,lid,o={}){(this.eC=this.eC||[]).push([c,Math.max(rx,ry)]);const s=c[0]<0?-1:1,D=norm3(dir),X=norm3(cross3([0,1,0],D)),Y=cross3(D,X),V=[],I=[],n=7,m=22,a=o.tilt||0,ci=hex(iris),cl=hex(lid),x0=o.bx??s,put=(u,v)=>{const r2=Math.min(1,u*u+v*v),z=Math.sqrt(1-r2),U=u*Math.cos(a*s)-v*Math.sin(a*s),W=u*Math.sin(a*s)+v*Math.cos(a*s);V.push({p:V3.a(c,V3.a(V3.a(V3.m(X,U*rx),V3.m(Y,W*ry)),V3.m(D,z*(o.d||.3)*Math.min(rx,ry)))),n:norm3(V3.a(V3.a(V3.m(X,U*.55),V3.m(Y,W*.55)),V3.m(D,.6+z))),c:ci,cb:cl,cc:hex(o.sc??0xffffff),g:s>0?1:0,f:o.slit||0,mt:9,w:{[this.b(b)]:1},B:u*x0,C:v})};put(0,0);for(let i=1;i<=n;i++)for(let j=0;j<m;j++)put(Math.cos(j/m*6.2832)*i/n,Math.sin(j/m*6.2832)*i/n);for(let j=0;j<m;j++)I.push(0,1+j,1+(j+1)%m);for(let i=0;i<n-1;i++)for(let j=0;j<m;j++){const p=1+i*m+j,q=1+i*m+(j+1)%m;I.push(p,p+m,q,q,p+m,q+m)}return this._h(V,I)}
  two(f){f(-1);f(1);return this}
  // GPU-Daten
  build(){const{V,I}=this.mesh(),gl=R.gl,n=V.length,ST=44,b=new ArrayBuffer(n*ST),f=new Float32Array(b),i8=new Int8Array(b),u8=new Uint8Array(b),cB=this.cB||[1,1,1],cC=this.cC||[0,0,0];let r=0,top=0,bot=9;
    V.forEach((v,k)=>{const o=k*ST;f.set(v.p,k*11);for(let j=0;j<3;j++)i8[o+12+j]=v.n[j]*127;u8[o+15]=v.mt;for(let j=0;j<3;j++){u8[o+16+j]=clamp(v.c[j])*255;u8[o+20+j]=clamp((v.cb||cB)[j])*255;u8[o+24+j]=clamp((v.cc||cC)[j])*255}u8[o+19]=clamp(v.g)*255;u8[o+23]=clamp(v.f)*255;const eye=v.mt===9||v.mt===10||v.mt===8||v.mt===16;i8[o+28]=clamp(eye?v.B:v.B*8,-1,1)*127;i8[o+29]=clamp(eye?v.C:v.C*8,-1,1)*127;
      const w=Object.entries(v.w).sort((a,b)=>b[1]-a[1]).slice(0,4),s=w.reduce((a,b)=>a+b[1],0)||1;w.forEach((q,j)=>{u8[o+32+j]=+q[0];u8[o+36+j]=Math.round(q[1]/s*255)});r=Math.max(r,Math.hypot(v.p[0],v.p[2]));top=Math.max(top,v.p[1]);bot=Math.min(bot,v.p[1])});
    for(let k=0;k<I.length;k+=3){const A=V[I[k]],B=V[I[k+1]],C=V[I[k+2]],u=cross3(V3.s(B.p,A.p),V3.s(C.p,A.p));if(dot3(u,[A.n[0]+B.n[0]+C.n[0],A.n[1]+B.n[1]+C.n[1],A.n[2]+B.n[2]+C.n[2]])<0){const t=I[k+1];I[k+1]=I[k+2];I[k+2]=t}}
    // Durchsichtiges ans Ende, damit es nur dort gezeichnet wird, wo es vorkommt
    const teile=X=>{const a=[],b=[];for(let k=0;k<X.length;k+=3){const m=V[X[k+2]].mt,z=m===4||m===5?b:a;z.push(X[k],X[k+1],X[k+2])}const n0=a.length;for(const q of b)a.push(q);return[a,n0]},[I0,nO]=teile(I);for(let k=0;k<I.length;k++)I[k]=I0[k];
    const vao=gl.createVertexArray(),vb=gl.createBuffer(),ib=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,b,gl.STATIC_DRAW);[[3,gl.FLOAT,false,0],[4,gl.BYTE,false,12],[4,gl.UNSIGNED_BYTE,true,16],[4,gl.UNSIGNED_BYTE,true,20],[4,gl.UNSIGNED_BYTE,true,24],[2,gl.BYTE,true,28],[4,gl.UNSIGNED_BYTE,false,32],[4,gl.UNSIGNED_BYTE,true,36]].forEach((a,k)=>{gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,a[0],a[1],a[2],ST,a[3])});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);const big=n>65535;gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(I):new Uint16Array(I),gl.STATIC_DRAW);
    // Vereinfachtes Netz für die Ferne: Punkte im selben Raster fallen zusammen
    const grob=(h,I)=>{const C=new Map(),K=new Array(n);for(let k=0;k<n;k++){const v=V[k],N=v.n,ax=Math.abs(N[0])>Math.abs(N[1])?(Math.abs(N[0])>Math.abs(N[2])?0:2):(Math.abs(N[1])>Math.abs(N[2])?1:2),key=v.mt===9?'e'+k:Math.floor(v.p[0]/h)+','+Math.floor(v.p[1]/h)+','+Math.floor(v.p[2]/h)+','+v.mt+','+ax+(N[ax]>0?'+':'-');let c=C.get(key);if(!c)C.set(key,c={s:[0,0,0],l:[]});c.l.push(k);for(let j=0;j<3;j++)c.s[j]+=v.p[j]}for(const c of C.values()){const m=c.l.length;let b=c.l[0],d=9;for(const k of c.l){const p=V[k].p,q=Math.hypot(p[0]-c.s[0]/m,p[1]-c.s[1]/m,p[2]-c.s[2]/m);if(q<d){d=q;b=k}}for(const k of c.l)K[k]=b}const J=[],seen=new Set();for(let k=0;k<I.length;k+=3){const a=K[I[k]],b=K[I[k+1]],c=K[I[k+2]];if(a===b||b===c||a===c)continue;const m=Math.min(a,b,c),q=m===a?a+','+b+','+c:m===b?b+','+c+','+a:c+','+a+','+b;if(seen.has(q))continue;seen.add(q);J.push(a,b,c)}if(J.length>I.length*.8)return null;const[J_,o]=teile(J),lo={ib:gl.createBuffer(),n:J_.length,o};gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,lo.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,big?new Uint32Array(J_):new Uint16Array(J_),gl.STATIC_DRAW);return lo},lo=grob(.05,I),lo2=grob(this.rig==='haus'?.075:.095,I)||lo;gl.bindVertexArray(null);
    return{vao,ib,lo,lo2,fla:V.some(v=>v.mt===10),o:nO,n:I.length,vn:n,big,B:this.B,ix:this.ix,rig:this.rig,r,top,bot,fl:this.fl,tr:this.P.some(q=>q.mt===4||q.mt===5),anc:this.anc||{}}}
}
// ===== Haltung: Drehung, Verschiebung, Größe je Knochen =====
class Pose{constructor(m){this.m=m;this.q=m.B.map(()=>[0,0,0,0,0,0,1,1,1]);this.d=new Float32Array(m.B.length*12);this.W=m.B.map(()=>new Float32Array(12));this.sp=m.B.map(()=>[0,0,0,0]);this.eye=[0,0,0,0];this.pv=null}
  zero(){for(const q of this.q){q.fill(0);q[6]=q[7]=q[8]=1}this.eye[1]=this.eye[2]=this.eye[3]=0}
  r(n,x=0,y=0,z=0){const i=this.m.ix[n];if(i===undefined)return this;const q=this.q[i];q[0]+=x;q[1]+=y;q[2]+=z;return this}
  t(n,x=0,y=0,z=0){const i=this.m.ix[n];if(i===undefined)return this;const q=this.q[i];q[3]+=x;q[4]+=y;q[5]+=z;return this}
  s(n,x,y=x,z=x){const i=this.m.ix[n];if(i===undefined)return this;const q=this.q[i];q[6]*=x;q[7]*=y;q[8]*=z;return this}
  // Schwingende Teile: Ohren, Schweife, Tentakel hängen der Bewegung nach
  spring(dt,vx,vz,vy){const B=this.m.B,D=Math.min(dt,.033);if(D<=0)return;for(let i=0;i<B.length;i++){const s=B[i].soft;if(!s)continue;const p=this.sp[i],pr=B[i].p>=0?this.q[B[i].p]:null,k=s.k||60,c=s.c||7,g=s.g||1;let ix=-vz*.16+vy*.1,iz=vx*.16;if(pr){const px=pr[0],pz=pr[2],py=pr[1];if(p.x!==undefined){ix-=(px-p.x)/D*.09;iz-=(pz-p.z)/D*.09+(py-p.y)/D*.05}p.x=px;p.z=pz;p.y=py}const tx=clamp(ix*g,-1,1),tz=clamp(iz*g,-1,1);p[2]+=((tx-p[0])*k-p[2]*c)*D;p[3]+=((tz-p[1])*k-p[3]*c)*D;p[0]+=p[2]*D;p[1]+=p[3]*D;this.q[i][0]+=p[0];this.q[i][2]+=p[1]}}
  calc(){const B=this.m.B,W=this.W;for(let i=0;i<B.length;i++){const b=B[i],q=this.q[i],e=eul(q[0],q[1],q[2]),o=b.o,w=W[i];for(let c=0;c<3;c++)for(let r=0;r<3;r++)e[c*3+r]*=q[6+c];const tx=o[0]+q[3]-(e[0]*o[0]+e[3]*o[1]+e[6]*o[2]),ty=o[1]+q[4]-(e[1]*o[0]+e[4]*o[1]+e[7]*o[2]),tz=o[2]+q[5]-(e[2]*o[0]+e[5]*o[1]+e[8]*o[2]);
      if(b.p<0){w.set([e[0],e[3],e[6],tx,e[1],e[4],e[7],ty,e[2],e[5],e[8],tz])}else{const p=W[b.p];for(let r=0;r<3;r++){const a=p[r*4],c=p[r*4+1],d=p[r*4+2],t=p[r*4+3];w[r*4]=a*e[0]+c*e[1]+d*e[2];w[r*4+1]=a*e[3]+c*e[4]+d*e[5];w[r*4+2]=a*e[6]+c*e[7]+d*e[8];w[r*4+3]=a*tx+c*ty+d*tz+t}}this.d.set(w,i*12)}return this.d}
  // Weltpunkt eines Knochens
  at(n,M,off){const i=this.m.ix[n]??0,o=this.m.B[i].o,w=this.W[i],x=o[0]+(off?off[0]:0),y=o[1]+(off?off[1]:0),z=o[2]+(off?off[2]:0);return M4.pt(M,[w[0]*x+w[1]*y+w[2]*z+w[3],w[4]*x+w[5]*y+w[6]*z+w[7],w[8]*x+w[9]*y+w[10]*z+w[11]])}}
const kf=(q,...k)=>{if(q<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(q<=k[i][0]){const a=k[i-1],b=k[i],t=(q-a[0])/(b[0]-a[0]||1);return lerp(a[1],b[1],b[2]?t*t*(b[2]===2?t:1):smooth(t))}return k[k.length-1][1]};
// ===== Shader für Figuren =====
const FSH={vs:`layout(location=0) in vec3 aP;layout(location=1) in vec4 aN;layout(location=2) in vec4 aA;layout(location=3) in vec4 aB;layout(location=4) in vec4 aC;layout(location=5) in vec2 aM;layout(location=6) in vec4 aI;layout(location=7) in vec4 aW;
uniform mat4 uM;uniform vec4 uB[96];uniform vec4 uS;uniform vec4 uE;
out vec3 vW;out vec3 vN;out vec3 vL;out vec3 vR;out vec4 vA;out vec4 vB;out vec4 vC;out vec2 vM;out vec4 vS;flat out float vK;out float vH;
void main(){vec4 a=vec4(0),b=a,c=a;for(int i=0;i<4;i++){int k=int(aI[i]+.5)*3;float w=aW[i];a+=uB[k]*w;b+=uB[k+1]*w;c+=uB[k+2]*w;}
vec3 n0=normalize(aN.xyz),p0=aP;float h=0.;
#ifndef DEPTH
if(uS.x>0.){h=(float(gl_InstanceID)+1.)/uS.x;float l=aB.a*uS.y;p0+=n0*l*h+vec3(sin(uT.x*1.7+aP.y*5.)*.012,-l*.55*h,0)*h;}
#endif
if(aN.w>9.5&&aN.w<10.5){float q=aM.x*aM.x,t=uT.x*6.;p0+=vec3(sin(t+aP.y*9.+aP.x*7.),sin(t*1.7+aP.x*11.)*.8,cos(t*.8+aP.y*8.+aP.z*5.))*.055*q;}
vec4 P=vec4(p0,1);vec3 p=vec3(dot(a,P),dot(b,P),dot(c,P)),n=vec3(dot(a.xyz,n0),dot(b.xyz,n0),dot(c.xyz,n0));
vec4 W=uM*vec4(p,1);vW=W.xyz;vN=mat3(uM)*n;vL=aP;vR=n0;vA=aA;vB=aB;vC=aC;vM=aM;vK=aN.w;vH=h;vS=uSVP*W;
#ifdef DEPTH
gl_Position=uSVP*W;
#else
gl_Position=uVP*W;
#endif
}`,
dfs:`in vec3 vL;uniform vec4 uF;float h3(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);}void main(){if(uF.w>.01&&h3(floor(vL*26.))<uF.w)discard;}`,
fs:`in vec3 vW;in vec3 vN;in vec3 vL;in vec3 vR;in vec4 vA;in vec4 vB;in vec4 vC;in vec2 vM;in vec4 vS;flat in float vK;in float vH;uniform sampler2DShadow sh;uniform vec4 uS;uniform vec4 uE;uniform vec4 uF;uniform vec4 uTi;uniform vec4 uGl;out vec4 o;
uniform sampler2D nz;
vec4 h4(vec3 p){ivec3 i=ivec3(floor(p));return texelFetch(nz,ivec2(i.x+37*i.z,i.y+239*i.z)&255,0);}
float h3(vec3 p){return h4(p).b;}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 g=textureLod(nz,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/256.,0.).yx;return mix(g.x,g.y,f.z);}
vec2 vor(vec3 p){vec3 i=floor(p),f=fract(p);float a=9.,b=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 g=vec3(x,y,z),r=g+h4(i+g).rba*.75+.12-f;float d=dot(r,r);if(d<a){b=a;a=d;}else if(d<b)b=d;}return sqrt(vec2(a,b));}
vec3 tone(vec3 c){c=max(c,0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
uniform vec4 uHu;vec3 hu(vec3 c){if(uHu.z<.5)return c;float a=uHu.x,k=cos(a),s=sin(a),l=dot(c,vec3(.299,.587,.114)),mx=max(c.r,max(c.g,c.b)),sa=(mx-min(c.r,min(c.g,c.b)))/(mx+.02);vec3 u=vec3(.57735);vec3 q=c*k+cross(u,c)*s+u*dot(u,c)*(1.-k);q=max(mix(vec3(dot(q,vec3(.299,.587,.114))),q,uHu.y),0.);q*=clamp((l+.04)/(dot(q,vec3(.299,.587,.114))+.04),.6,1.5);vec3 t=.72+.5*cos(a+vec3(0.,4.19,2.09));return q*mix(t,vec3(1.),smoothstep(.05,.45,sa));}
vec3 bump(vec3 N,float h,float k){vec3 x=dFdx(vW),y=dFdy(vW);float a=dFdx(h),b=dFdy(h);vec3 r1=cross(y,N),r2=cross(N,x);float d=dot(x,r1);return normalize(abs(d)*N-sign(d)*k*(a*r1+b*r2));}
void main(){int K=int(vK+.5);bool tr=K==4||K==5;
vec3 N=normalize(vN),V=normalize(uEye.xyz-vW),L=uSun.xyz;float T=uT.x,gl=vA.a,al=1.,sp=.12,ro=26.,wr=.45,sss=.25,glow=0.;vec3 C=hu(li(vA.rgb));float nf=n3(vL*17.);
float ds=0.;
#ifndef OPAK
if(uF.w>.01){float q=n3(vL*9.)*.65+n3(vL*27.)*.35;ds=uF.w*1.15;if(q<ds-.06)discard;ds=smoothstep(ds+.05,ds-.04,q);}
#endif
if(K==9){vec2 e=vM;float s=gl>.5?1.:-1.;vec2 w=vec2(e.x*s,e.y);float r=length(e);vec3 ir=C,sk=hu(li(vB.rgb)),sc=hu(li(vC.rgb));vec2 pc=w-uE.zw-vec2(-s*.1,0);float ri=length(pc*vec2(1.,.94));
 vec3 c=sc*mix(.72,1.,smoothstep(.75,-.2,e.y));float I=smoothstep(.86,.81,ri);vec3 ic=ir*mix(.5,1.75,smoothstep(.45,-.6,pc.y))*(.82+.36*n3(vec3(atan(pc.y,pc.x)*5.,ri*3.,1.)));ic=mix(ic,ir*.22,smoothstep(.62,.84,ri));c=mix(c,ic,I);
 float pu=length(pc*vec2(mix(1.,3.4,vB.a),mix(1.,.72,vB.a)));c=mix(c,vec3(.012,.01,.02),smoothstep(.46,.42,pu));
 vec2 h1=w-uE.zw*.5-vec2(-.24,.34),h2=w-uE.zw*.5-vec2(.26,-.32);c=mix(c,vec3(1.35),smoothstep(.235,.2,length(h1*vec2(1.,.85))));c=mix(c,vec3(1.1),smoothstep(.12,.09,length(h2))*.85);
 float lid=mix(1.02,-1.15,uE.x)-uE.y*(.6-e.x)*.6;float lo=-1.2+max(uE.x-.3,0.)*.5-min(uE.y,0.)*.35;float cl=smoothstep(lid-.04,lid+.02,e.y);c=mix(c,vec3(.02),smoothstep(lid-.17,lid-.1,e.y)*(1.-cl)*.9);c=mix(c,sk*.92,max(cl,smoothstep(lo+.03,lo-.03,e.y)));c=mix(c,vec3(.018,.012,.02),smoothstep(.9,.96,r-max(e.y,0.)*.07)*(1.-cl*.6));
 C=c;sp=.5*(1.-cl);ro=120.;}
else{float ed=(nf-.5)*(K==1?.5:.14);if(K!=10&&K!=8&&K<13){C=mix(C,hu(li(vB.rgb)),smoothstep(-.10,.10,vM.x+ed));C=mix(C,hu(li(vC.rgb)),smoothstep(-.09,.09,vM.y+ed*.7));}
if(K==0){C*=.93+.14*nf;sp=.16;}
if(K==1){float st=n3(vL*vec3(46.,20.,46.));C*=.84+.32*st;N=bump(N,st,.011);sp=.05;ro=12.;wr=.6;sss=.4;

#ifndef OPAK
 if(uS.x>0.){if(vB.a<.035)discard;vec3 q=vL*82.+(vec3(n3(vL*31.),n3(vL*31.+9.),n3(vL*31.+21.))-.5)*2.6;vec3 c=floor(q),f=fract(q)-.5+(vec3(h3(c+3.),h3(c+5.),h3(c+8.))-.5)*.45;f-=vR*dot(f,vR);float r=h3(c),cl=n3(vL*13.),d=length(f);if(d>.62*(1.-vH*.9)||vH>.3+r*.42+cl*.42)discard;C*=.62+.6*vH+.22*(r-.5)+.2*(cl-.5);}else
#endif
 if(vB.a>.02)C*=mix(1.,.7,smoothstep(.02,.2,vB.a));}
if(K==2){vec2 v=vor(vL*15.);float e=smoothstep(.02,.2,v.y-v.x);C*=mix(.55,1.08,e)*(.9+.2*h3(floor(vL*15.)));N=bump(N,e*.7+(1.-v.x)*.3,.016);sp=.42;ro=44.;}
if(K==3){float a=n3(vL*6.),b=n3(vL*23.);vec2 v=vor(vL*4.6);float cr=smoothstep(.0,.075,v.y-v.x);C*=(.72+.4*a+.18*b)*mix(.42,1.,cr);N=bump(N,a*1.6+b*.5+cr*.6,.03);C=mix(C,li(vec3(.42,.62,.24))*(.7+.6*b),smoothstep(.52,.78,vR.y*.75+a*.5)*uGl.a);if(uGl.a<.01&&gl<.01)gl=(1.-cr)*.0;sp=.06;ro=10.;}
if(K==6){sp=1.1;ro=70.;float f=pow(1.-max(dot(N,V),0.),2.);C=mix(C*.75,C*1.5+.15,f);C+=C*pow(max(dot(refract(-V,N,.7),-L),0.),4.)*1.2;gl=max(gl,.16);}
if(K==7){float g=n3(vec3(vL.xy*9.,vL.z*9.)*vec3(1,4,1));C*=.82+.3*g;sp=.55;ro=52.;}
if(K==8&&vM.x<-.98){vec2 v=vor(vL*8.);float g=n3(vL*3.);C*=.5+.5*g+.5*smoothstep(.55,.05,v.x);N=bump(N,1.-v.x,.05);wr=.7;sss=.5;}
else if(K==8){float r=abs(vM.x*2.);C*=mix(1.18,.86,r);C*=mix(1.,.72,smoothstep(.09,.0,r));C*=.86+.28*n3(vL*20.);wr=.75;sss=.8;sp=.2;}
if(K==11){sp=.95;ro=60.;C*=.8+.3*n3(vL*vec3(4,60,4));}
if(K==12){gl=1.;}
if(K==13){float g=n3(vL*vec3(26.,3.2,26.)+n3(vL*3.)*2.),k=n3(vL*vec3(70.,9.,70.));C*=.62+.5*g+.2*k;N=bump(N,g*.8+k*.3,.012);sp=.1;ro=18.;}
if(K==14){C*=.6+.34*n3(vL*9.)+.16*n3(vL*31.);sp=.22;ro=24.;}
if(K==15){float a=n3(vL*5.),b=n3(vL*22.);C*=.86+.16*a+.1*b;C=mix(C,C*vec3(.72,.66,.55),smoothstep(.45,.0,vL.y+a*.25)*.55);N=bump(N,b,.006);sp=.04;ro=8.;}
if(K==17){float a=sin(vL.x*210.)*sin(vL.y*210.);C*=.9+.07*a+.16*n3(vL*8.);wr=.7;sp=.05;}}
if(K==16){vec2 e=vM;float bar=max(smoothstep(.09,.05,abs(e.x)),smoothstep(.09,.05,abs(e.y+.05)));float fl=.85+.15*n3(vec3(vL.xy*3.,T*.7));C=mix(C*mix(.75,1.35,smoothstep(1.2,.0,length(e-vec2(0,-.3))))*fl,li(vec3(.42,.26,.15)),bar);gl=mix(.8,.0,bar);}
float d=dot(N,L),s=1.;if(uT.z>.5){vec3 q=vS.xyz/vS.w*.5+.5;q.z-=.0024+(uS.x>0.?.0025:0.);if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&q.z<1.){s=0.;for(int i=0;i<5;i++){vec2 e=i==0?vec2(0):vec2(i<3?1.:-1.,i%2==0?1.:-1.);s+=texture(sh,vec3(q.xy+e*.0009,q.z));}s/=5.;}}
float df=smoothstep(-wr,1.,d);float lt=df*mix(1.,s,smoothstep(-.25,.3,d));float ao=mix(.62,1.,smoothstep(-.9,.5,N.y+.25))*mix(.75,1.,smoothstep(.0,.45,vL.y));
vec3 amb=mix(uGnd.rgb*1.25,uSky.rgb*1.05,N.y*.5+.5)*ao;vec3 sun=uSunC.rgb;
vec3 r=C*(amb+sun*lt)+C*vec3(1.,.42,.3)*sss*sun*smoothstep(.0,.35,df)*(1.-smoothstep(.35,.75,df))*.55;
vec3 H=normalize(L+V);float nh=max(dot(N,H),0.);r+=sun*pow(nh,ro)*sp*(.35+.65*s);
float fr=pow(1.-max(dot(N,V),0.),2.6);float up=.4+.6*smoothstep(-.4,.7,N.y);r+=fr*up*(uSky.rgb*.62+sun*.35*s)*(.35+C)*(K==9?.2:1.);
// Lichtblitz der Attacken
{vec3 q=uPL.xyz-vW;float D=length(q);r+=uPC.rgb*(C*.9+.12)*max(dot(N,q/D)*.75+.35,0.)*uPC.a/(1.+D*D*.55);}
// Umgebungsspiegelung: Metall, Kristall, Horn und nasse Augen zeigen Himmel, Horizont und Boden
if(K==7||K==11||K==6||K==9||K==2){vec3 Q=reflect(-V,N);float hz=smoothstep(-.12,.1,Q.y),wk=n3(Q*3.1+vec3(uT.x*.03));vec3 E=mix(uGnd.rgb*(.9+.5*wk),mix(uFog.rgb*1.15,uSky.rgb*1.8,smoothstep(.05,.75,Q.y))+sun*.35*smoothstep(.5,.8,wk),hz);E+=sun*pow(max(dot(Q,L),0.),60.)*2.;float me=K==7?.62:K==6?.5:K==11?.3:K==9?.16:.13,fm=pow(1.-max(dot(N,V),0.),3.);r=mix(r,E*(K==7?mix(C*1.9,vec3(1),.25):vec3(1)),clamp(me*(.55+fm),0.,.85)*(K==9?1.-uE.x:1.));}
if(K==4){float f=pow(1.-max(dot(N,V),0.),1.7);float cz=n3(vL*7.+vec3(0,T*.35,0));r=C*(amb*1.1+sun*.55*(.55+.45*s))+C*pow(max(dot(V,-L)*.5+.5,0.),2.)*sun*.7;r+=(C*1.15+.1)*f*.85;r+=C*C*smoothstep(.55,.8,cz)*.8;r+=sun*(pow(nh,90.)*1.1+smoothstep(.93,.95,nh)*.35);al=mix(.8,.98,f);gl*=1.;glow=f*.22;}
if(K==5){float f=pow(1.-max(dot(N,V),0.),1.5);float w=n3(vec3(vL.xz*6.,vL.y*4.-T*.9));r=C*(amb+sun*.5*lt)*(.72+.5*w);r+=mix(C,vec3(1),.35)*f*1.05;al=mix(.8,1.,f)*smoothstep(-.02,.22,vL.y+.12*w);glow=f*.35;}
if(K==10){float y=vM.x;float w=n3(vec3(vL.x*13.,vL.y*9.-T*4.2,vL.z*13.));
#ifndef OPAK
if(w+.12<y*y*1.02-.12)discard;
#endif
vec3 hot=mix(vec3(2.6,2.2,1.2),hu(li(vA.rgb))*2.9,smoothstep(.0,.55,y+w*.35-.1));r=mix(hot,hu(li(vA.rgb))*vec3(1.4,.5,.45),smoothstep(.55,1.05,y+w*.2));glow=.85;}
if(gl>.01&&K!=9){float pu=.8+.2*sin(T*2.6+vL.y*4.);if(K==16)r=mix(r,C*1.7,gl);else r=mix(r,hu(li(vA.rgb))*(K==12?1.35+fr*1.6:K==6?1.35:2.2)*pu+(K==12?fr*.35:0.),gl*.92);glow=max(glow,gl*pu*.9);}
r=mix(r,li(uTi.rgb)*(dot(r,vec3(.35,.5,.15))*1.5+.12),uTi.a);
if(K!=9)r+=uGl.rgb*(fr*.8+.03);glow=max(glow,clamp(dot(uGl.rgb,vec3(.3))*fr,0.,.5));
if(ds>0.){r=mix(r,vec3(2.4,1.9,1.),ds);glow=max(glow,ds);}
if(uHu.z>.5){float q=h3(floor(vL*38.)+floor(T*1.7+vL.y*3.));r+=vec3(1.2,1.1,.85)*step(.9935,q)*(.6+.5*fr);}
r=mix(r,vec3(2.),uF.y);glow=max(glow,uF.y*.7);
float f=1.-exp(-max(distance(vW,uEye.xyz)-uFog.w,0.)*uEye.w);r=mix(r,uFog.rgb,f*uT.z);
o=vec4(tone(r)*al,uF.z>.5?al:glow);
#ifdef BLENDP
o=vec4(tone(r),al);
#endif
}`};
// ===== Laufende Figur mit Haltung und Zustand =====
const FG={},figM=id=>FG[id]||(FG[id]=WESEN(id).build());
class Wes{constructor(id){this.id=id;this.m=figM(id);this.p=new Pose(this.m);this.t=Math.random()*9;this.bl=2+Math.random()*3;this.lk=[0,0];this.lt=0;this.M=M4.id();this.act=null;this.mood=0;this.px=null;this.vx=this.vy=this.vz=0;this.dis=0;this.glow=[0,0,0]}
  // Bewegung starten: name aus dem Rig oder eigene Funktion f(q,Pose,wes)
  play(f,d,o={}){this.act={f:typeof f==='string'?(q,P,w)=>RIGS[this.m.rig].pose(f,q,P,w):f,d,t:0,...o}}
  step(dt,M,o={}){this.t+=dt;const P=this.p,w=o.w||0,rg=RIGS[this.m.rig];P.zero();if(!o.still)rg.idle(this.t,P,this,1-w*.7);if(w>.02)rg.walk(this.t*(o.sp||1),P,w,this);
    if(o.stun){P.r('head',.35+Math.sin(this.t*2)*.08,Math.sin(this.t*2.4)*.25,Math.sin(this.t*3.1)*.2)}
    if(this.act){const a=this.act;a.t+=dt;const q=Math.min(1,a.t/a.d);a.f(q,P,this);if(q>=1&&!a.keep)this.act=null}
    this.bl-=dt;if(this.bl<-.13)this.bl=1.6+Math.random()*3.6;const bk=this.bl<0?Math.sin(clamp(-this.bl/.13)*3.14):0;P.eye[0]=Math.max(bk,o.stun?.55:0,P.eye[0]>0&&P.ez?P.ez:0,this.shut||0);this.lt-=dt;if(this.lt<0){this.lt=.8+Math.random()*2.4;this.lk=[(Math.random()-.5)*.36,(Math.random()-.5)*.2]}P.lx=lerp(P.lx||0,this.lk[0],Math.min(1,dt*14));P.ly=lerp(P.ly||0,this.lk[1],Math.min(1,dt*14));P.eye[1]=(P.eye[1]||0)+(o.mood??this.mood);P.eye[2]=P.lx;P.eye[3]=P.ly;
    const x=M[12],y=M[13],z=M[14];if(this.px&&dt>0){const ax=(x-this.px[0])/dt,ay=(y-this.px[1])/dt,az=(z-this.px[2])/dt,k=1/(Math.hypot(M[0],M[2])||1),c=M[0]*k,s=M[2]*k;const lx=ax*c+az*s,lz=-ax*s+az*c;this.vx=lerp(this.vx,clamp(lx,-9,9),.3);this.vz=lerp(this.vz,clamp(lz,-9,9),.3);this.vy=lerp(this.vy,clamp(ay,-9,9),.3)}this.px=[x,y,z];P.spring(dt,this.vx,this.vz,this.vy);P.calc();this.M=M}
  draw(o={}){R.figs.push({m:this.m,M:this.M,d:this.p.d,e:[...this.p.eye],fl:o.fl||0,ti:o.ti||[0,0,0,0],gl:o.gl||[0,0,0],fur:o.fur??1,dis:o.dis||0,hu:o.hu??this.hu})}
  at(n,off){return this.p.at(n,this.M,off)}}

// Bilder für Menüs: ganze Figur mit Fell
const figThumb=(id,o={})=>{const k='f'+id+(o.k||'');if(R.th[k])return R.th[k];const w=new Wes(id);w.t=1.35;w.bl=9;w.lk=[0,0];w.lt=9;w.step(.0001,M4.id(),{});const m=w.m,hh=(m.top-m.bot)/2;return R.thumb(k,{top:m.top,r:m.r},{size:256,ry:.42,h:m.bot+hh,R:Math.max(m.r*.9,hh*1.16)*(id>311&&id<315?1.14:id>302&&id<306?.66:id>299&&id<303?1.12:1),fig(r){const f={m,hu:o.hu,M:M4.id(),d:w.p.d,e:[0,.0,.05,0],fl:0,ti:[0,0,0,0],gl:[0,0,0],dis:0};r.goF(f,'fig',0);if(m.fl)r.goF(f,'fig',0,14);if(m.tr){r.gl.enable(r.gl.BLEND);r.gl.blendFuncSeparate(r.gl.SRC_ALPHA,r.gl.ONE_MINUS_SRC_ALPHA,r.gl.ONE,r.gl.ONE_MINUS_SRC_ALPHA);r.goF(f,'figb',1);r.gl.disable(r.gl.BLEND)}},...o})};
