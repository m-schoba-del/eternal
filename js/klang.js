'use strict';
// ===== Klangwerkstatt: alle Instrumente, Schlagzeuge, Effekte und Rufe werden berechnet, nichts wird geladen =====
const KL=(()=>{
const TAU=Math.PI*2,SN=new Float32Array(4097);for(let i=0;i<4097;i++)SN[i]=Math.sin(i/4096*TAU);
const sn=p=>{p-=Math.floor(p);const x=p*4096,i=x|0;return SN[i]+(SN[i+1]-SN[i])*(x-i)};
let sd=1;const rn=()=>{sd=sd*16807%2147483647;return sd/1073741823.5-1},ru=()=>rn()*.5+.5,saat=n=>{sd=(Math.abs(n*7919|0)%2147483000)+11;for(let i=0;i<4;i++)rn()};
const mk=(d,sr)=>{const b=new Float32Array(d*sr|0);b.sr=sr;return b};
// Lautheit angleichen: lauteste 50 ms auf einen festen Wert, Spitzen begrenzen, Ende ausblenden
const fin=(b,ziel=.2,aus=.02)=>{const w=b.sr*.05|0;let m=1e-6,pk=1e-6;for(let i=0;i<b.length;i+=w){let s=0,n=Math.min(w,b.length-i);for(let j=0;j<n;j++){const v=b[i+j];s+=v*v;const a=v<0?-v:v;if(a>pk)pk=a}m=Math.max(m,Math.sqrt(s/w))}const g=Math.min(ziel/m,.95/pk),e=Math.min(b.length,aus*b.sr|0);for(let i=0;i<b.length;i++)b[i]*=g;for(let i=0;i<e;i++)b[b.length-1-i]*=i/e;return b};
const sat=(b,k)=>{const n=Math.tanh(k);for(let i=0;i<b.length;i++)b[i]=Math.tanh(b[i]*k)/n;return b};
const lp=(b,f)=>{const a=1-Math.exp(-TAU*f/b.sr);let y=0;for(let i=0;i<b.length;i++)b[i]=y+=a*(b[i]-y);return b};
const hp=(b,f)=>{const a=1-Math.exp(-TAU*f/b.sr);let y=0;for(let i=0;i<b.length;i++){y+=a*(b[i]-y);b[i]-=y}return b};
// Bausteine: Ton mit Gleiten, gefiltertes Rauschen, klingender Körper
const ton=(b,at,d,f0,f1,v,sh=0,an=.004,ab=4,vi=0)=>{const sr=b.sr,s=at*sr|0,n=Math.min(d*sr|0,b.length-s),r=Math.log(f1/f0)/(d*sr);let f=f0,p=0;const k=Math.exp(r);for(let i=0;i<n;i++){const t=i/sr;p+=f*(1+(vi?vi*sn(t*6):0))/sr;f*=k;let y=sn(p);if(sh===1)y=(y+sn(p*3)/9*-1+sn(p*5)/25)*1.05;else if(sh===2)y=(sn(p)+sn(p*2)/2+sn(p*3)/3+sn(p*4)/4+sn(p*5)/5)*.6;else if(sh===3)y=(sn(p)+sn(p*3)/3+sn(p*5)/5+sn(p*7)/7)*.75;b[s+i]+=y*v*Math.min(1,t/an)*Math.exp(-ab*t/d)*Math.min(1,(n-i)/(sr*.006))}return b};
const rau=(b,at,d,f0,f1,q,v,an=.002,ab=4,ty=1)=>{const sr=b.sr,s=at*sr|0,n=Math.min(d*sr|0,b.length-s);let l=0,m=0,f=f0;const k=Math.exp(Math.log(f1/f0)/(d*sr));for(let i=0;i<n;i++){const t=i/sr,F=Math.min(1.2,2*Math.sin(Math.PI*Math.min(f,sr*.17)/sr));f*=k;for(let o=0;o<2;o++){l+=F*m*.5;const h=rn()-l-q*m;m+=F*h*.5}const y=ty===1?m*q*1.6:ty===0?l:rn()-l;b[s+i]+=y*v*Math.min(1,t/an)*Math.exp(-ab*t/d)*Math.min(1,(n-i)/(sr*.006))}return b};
const koe=(b,at,f,P,v,an=.001)=>{const sr=b.sr,s=at*sr|0;for(const[r,a,d]of P){const w=f*r;if(w>sr*.45)continue;const n=Math.min(d*5*sr|0,b.length-s),k=Math.exp(-1/(d*sr));let e=a*v,p=0;for(let i=0;i<n;i++){p+=w/sr;b[s+i]+=sn(p)*e*(i<an*sr?i/(an*sr):1);e*=k}}return b};
// Wellentabelle aus Obertönen, oben sauber abgeschnitten
const tab=(f,sr,amp)=>{const N=1024,t=new Float32Array(N+1),mx=Math.min(40,Math.floor(sr*.45/f));for(let n=1;n<=mx;n++){const a=amp(n,n*f);if(!a)continue;const ph=n*n*.37;for(let i=0;i<=N;i++)t[i]+=a*sn(n*i/N+ph)}return t};
const tl=(t,p)=>{p-=Math.floor(p);const x=p*1024,i=x|0;return t[i]+(t[i+1]-t[i])*(x-i)};
// Gehaltene Stimme: Überblendung dunkel zu hell, mehrere leicht verstimmte Stimmen, Vibrato
const wel=(f,d,sr,o)=>{const b=mk(d,sr),A=tab(f,sr,o.du),B=tab(f,sr,o.he),V=o.st||[0],P=V.map(()=>ru()),G=V.map(c=>f*Math.pow(2,c/1200)/sr);let nz=0;for(let i=0;i<b.length;i++){const t=i/sr,vi=1+(o.vt||0)*Math.min(1,Math.max(0,(t-(o.vd||.25))*3))*sn(t*(o.vf||5.2))+(o.sc?o.sc*Math.exp(-t*30):0),h=o.hell(t),e=Math.min(1,t/o.an)*(o.hal===undefined?1:o.hal+(1-o.hal)*Math.exp(-t*(o.fa||3)));let y=0;for(let j=0;j<V.length;j++){P[j]+=G[j]*vi*(1+(o.zi||0)*sn(t*(3.1+j*.7)+j*.3));y+=tl(A,P[j])*(1-h)+tl(B,P[j])*h}if(o.lu){nz+=.35*(rn()-nz);y+=nz*o.lu*(1+2*Math.exp(-t*40))}b[i]=y*e}return fin(o.sa?sat(b,o.sa):b,.2,.05)};
// Gezupfte Saite (Karplus-Strong, sauber gestimmt)
const sai=(f,d,sr,hell,dae,ort=.18)=>{const b=mk(d,sr),T=sr/f,sm=.5*(1-hell),N=Math.floor(T-sm-.6),fr=T-sm-N,ap=(1-fr)/(1+fr),L=new Float32Array(N);let y=0;for(let i=0;i<N;i++){y+=(.25+.7*hell)*(rn()-y);L[i]=y}const c=Math.max(1,ort*N|0),K=L.slice();for(let i=0;i<N;i++)L[i]=K[i]-K[(i+N-c)%N];let m=0;for(const v of L)m+=v;m/=N;for(let i=0;i<N;i++)L[i]-=m;const g=Math.pow(.001,1/(f*dae));let j=0,x1=0,y1=0,z=0;for(let i=0;i<b.length;i++){const x=L[j];b[i]=x;const l=(x*(1-sm)+z*sm)*g;z=x;const q=ap*l+x1-ap*y1;x1=l;y1=q;L[j]=q;if(++j>=N)j=0}return b};
const form=(F)=>(n,f)=>F.reduce((s,[c,w,a])=>s+a*Math.exp(-(((f-c)/w)**2)),.02)/Math.pow(n,.55);
const R=32000,H=44100;
// ---- Instrumente: Frequenz -> Klang ----
const I={
  uku:f=>{const b=sai(f,1.3,R,.62,1.1,.22);koe(b,0,Math.min(420,f),[[1,.12,.05]],1);return fin(b)},
  gitarre:f=>fin(sai(f,2.2,R,.72,2.6,.15)),
  harfe:f=>fin(sai(f,2.6,R,.5,3,.42)),
  pizz:f=>{const b=sai(f,.7,R,.3,.38,.3);koe(b,0,f,[[1,.35,.09],[2,.12,.05]],1);return fin(b)},
  marimba:f=>{const b=mk(1.2,R),k=Math.sqrt(300/f);koe(b,0,f,[[1,1,.26*k],[3.93,.28,.07*k],[9.6,.1,.022]],1,.0012);rau(b,0,.02,1800,900,1,.12);return fin(b)},
  kalimba:f=>{const b=mk(1.3,R);koe(b,0,f,[[1,1,.34],[2.0,.1,.2],[5.42,.2,.05],[8.8,.08,.03]],1,.001);return fin(b)},
  steel:f=>{const b=mk(1.4,R);koe(b,0,f,[[1,.9,.3],[1.004,.3,.4],[2.003,.75,.22],[2.99,.32,.13],[4.02,.22,.09],[5.1,.1,.05]],1,.002);rau(b,0,.015,3000,2000,1,.15);return fin(b)},
  glocke:f=>{const b=mk(2,R);koe(b,0,f,[[1,1,.55],[2.76,.42,.24],[5.4,.2,.1],[8.9,.1,.05],[1.003,.4,.6]],1,.001);return fin(b)},
  celesta:f=>{const b=mk(1.6,R);koe(b,0,f,[[1,1,.42],[2,.18,.3],[4,.34,.12],[6.9,.1,.05]],1,.0015);return fin(b)},
  epiano:f=>{const b=mk(2.2,R);let p=0;for(let i=0;i<b.length;i++){const t=i/R;p+=f/R;b[i]=sn(p+.22*Math.exp(-t*3.2)*sn(p)+.05*Math.exp(-t*16)*sn(p*14))*Math.exp(-t*1.7)*Math.min(1,t/.002)}return fin(b)},
  pfeife:f=>wel(f,2.6,R,{du:n=>[0,1,.1,.05][n]||0,he:n=>[0,1,.22,.1,.04][n]||0,hell:t=>.5+.3*Math.exp(-t*8),an:.035,vt:.0065,vf:5.4,lu:.16,sc:-.02}),
  floete:f=>wel(f,2.6,R,{du:n=>[0,1,.42,.16,.06,.02][n]||0,he:n=>[0,1,.75,.42,.2,.12,.06][n]||0,hell:t=>.35+.5*Math.exp(-t*9),an:.045,vt:.005,lu:.3,sc:-.012}),
  geige:f=>wel(f,2.6,R,{du:n=>1/n/(1+n*.09),he:n=>1/Math.pow(n,.8)/(1+n*.05),hell:t=>.4+.35*Math.exp(-t*6),an:.05,vt:.006,vf:5.8,vd:.18,st:[0,4],lu:.05,sc:-.01}),
  akkordeon:f=>wel(f,2.6,R,{du:n=>n%2?1/n:.55/n,he:n=>1/Math.pow(n,.7)/(1+n*.06),hell:t=>.55,an:.03,st:[-7,0,8]}),
  streicher:f=>wel(f,3.2,R,{du:n=>1/n/(1+n*.16),he:n=>1/n/(1+n*.05),hell:t=>.35,an:.13,vt:.0035,vf:5,st:[-9,-3,5,10],zi:.0014,lu:.04}),
  chor:f=>wel(f,3.2,R,{du:form([[620,180,1],[1080,220,.55],[2600,500,.12]]),he:form([[760,200,1],[1180,240,.7],[2700,600,.22]]),hell:t=>.3,an:.16,vt:.005,vf:4.8,st:[-10,-2,6,12],zi:.002,lu:.05}),
  blech:f=>wel(f,2.6,R,{du:n=>1/Math.pow(n,1.7),he:n=>n<14?1/Math.pow(n,.62):.1/n,hell:t=>.22+.6*Math.exp(-Math.pow((t-.05)*7,2))+.12*Math.min(1,t),an:.028,vt:.004,vd:.35,st:[-5,4],sc:-.018}),
  lead:f=>wel(f,2.4,R,{du:n=>n%2?1/n:.35/n,he:n=>1/Math.pow(n,.9),hell:t=>.3+.6*Math.exp(-t*7),an:.006,vt:.006,vd:.2,vf:5.6,st:[-9,0,9],sa:1.3}),
  bass:f=>{const b=sai(f,1.6,R,.35,1.5,.2);let p=0;for(let i=0;i<b.length;i++){const t=i/R;p+=f/R;b[i]=b[i]*1.1+(sn(p)*.5+sn(p*2)*.32+sn(p*3)*.12)*Math.exp(-t*2.2)*Math.min(1,t/.004)}return fin(sat(b,1.6))},
  synbass:f=>wel(f,1.4,R,{du:n=>1/Math.pow(n,1.5),he:n=>1/Math.pow(n,.75),hell:t=>.12+.75*Math.exp(-t*11),an:.004,hal:.6,fa:3,st:[0,6],sa:1.8}),
  pauke:f=>{const b=mk(1.6,R);koe(b,0,f,[[1,1,.4],[1.5,.5,.25],[1.98,.35,.16],[2.44,.2,.1]],1,.002);rau(b,0,.05,400,150,1,.8);return fin(sat(b,1.3))}};
// ---- Schlagzeug ----
const tr=(f,k=1)=>{const b=mk(.5*k,H);ton(b,0,.45*k,f*1.7,f*.9,1,0,.002,5);rau(b,0,.05,f*8,f*4,1,.35);return fin(sat(b,1.4))};
const D={
  kick:()=>{const b=mk(.42,H);let p=0;for(let i=0;i<b.length;i++){const t=i/H;p+=(48+150*Math.exp(-t*32))/H;b[i]=sn(p)*Math.exp(-t*8)*1.1}rau(b,0,.012,3500,1800,1,.7);return fin(sat(b,1.9),.26)},
  snare:()=>{const b=mk(.32,H);ton(b,0,.14,230,170,.7,0,.001,5);rau(b,0,.3,3200,2400,.9,1.2,.001,6);rau(b,0,.05,6500,5000,.7,.8);return fin(sat(b,1.5))},
  besen:()=>{const b=mk(.22,H);rau(b,0,.2,4200,3200,.8,1,.012,4);return fin(b)},
  clap:()=>{const b=mk(.3,H);for(const a of[0,.011,.023])rau(b,a,.02,1500,1300,.6,1,.001,3);rau(b,.032,.22,1600,1200,.7,.9,.001,5);return fin(b)},
  hat:()=>{const b=mk(.07,H);rau(b,0,.065,9000,9000,1,1,.0008,5,2);return fin(hp(b,6500))},
  offen:()=>{const b=mk(.4,H);rau(b,0,.38,9000,9000,1,1,.001,4,2);return fin(hp(b,6000))},
  shaker:()=>{const b=mk(.1,H);rau(b,0,.09,6500,7500,.8,1,.03,2.5);return fin(b)},
  tamb:()=>{const b=mk(.25,H);for(const f of[5200,6900,8300,9700])koe(b,0,f,[[1,.25,.05]],1);rau(b,0,.12,8000,8000,.6,.7,.002,4);return fin(b)},
  schelle:()=>{const b=mk(.35,H);for(const f of[3900,4700,5600,6800,7900])koe(b,ru()*.01,f,[[1,.3,.07]],1);return fin(b)},
  rim:()=>{const b=mk(.09,H);koe(b,0,1700,[[1,1,.012],[.47,.8,.016]],1,.0004);rau(b,0,.01,4000,3000,1,.5);return fin(b)},
  holz:()=>{const b=mk(.14,H);koe(b,0,820,[[1,1,.022],[2.6,.3,.01]],1,.0005);return fin(b)},
  holz2:()=>{const b=mk(.14,H);koe(b,0,1180,[[1,1,.02],[2.6,.3,.01]],1,.0005);return fin(b)},
  tom1:()=>tr(150),tom2:()=>tr(108,1.2),tom3:()=>tr(78,1.4),conga:()=>{const b=mk(.3,H);koe(b,0,240,[[1,1,.07],[1.6,.3,.03]],1);rau(b,0,.02,1500,900,1,.5);return fin(b)},conga2:()=>{const b=mk(.25,H);koe(b,0,335,[[1,1,.05],[1.6,.3,.03]],1);rau(b,0,.02,2200,1500,1,.6);return fin(b)},
  taiko:()=>{const b=mk(1.1,H);ton(b,0,1,118,58,1.1,0,.002,5);ton(b,0,.3,210,120,.45,0,.002,5);rau(b,0,.09,900,250,.9,1.3);return fin(sat(b,1.8),.26)},
  becken:()=>{const b=mk(2.2,H);rau(b,0,2.1,8000,6000,1,1,.002,4,2);for(let i=0;i<9;i++)koe(b,0,3100+i*740+ru()*200,[[1,.06,.35]],1);return fin(hp(b,2600),.16)},
  anlauf:()=>{const b=mk(1.6,H);for(let i=0;i<b.length;i++){const t=i/b.length;b[i]=rn()*t*t*t}return fin(hp(b,3000),.14,.03)}};
// ---- Effekte ----
const gl=(b,at,F,v,dt=.05,P)=>F.forEach((f,i)=>koe(b,at+i*dt,f,P||[[1,1,.16],[2.76,.3,.07],[5.4,.12,.03]],v));
const X={
  tap:()=>{const b=mk(.12,H);koe(b,0,760,[[1,1,.02],[1.9,.35,.012]],1,.0006);ton(b,0,.05,500,900,.35);return fin(b,.13)},
  no:()=>{const b=mk(.3,H);for(const a of[0,.1]){koe(b,a,196,[[1,1,.04],[1.5,.5,.03],[2.7,.25,.02]],1);rau(b,a,.02,900,600,1,.4)}return fin(b,.16)},
  open:()=>{const b=mk(.3,H);rau(b,0,.16,900,3800,.8,.45,.04,2);koe(b,.05,620,[[1,.8,.03],[2,.3,.02]],1);koe(b,.09,930,[[1,.7,.05]],1);return fin(b,.14)},
  coin:()=>{const b=mk(.8,H);koe(b,0,1976,[[1,.7,.05],[2.4,.4,.03]],1);koe(b,.07,2637,[[1,1,.16],[2.42,.45,.08],[3.9,.2,.04]],1);return fin(b,.12)},
  collect:()=>{const b=mk(.4,H);ton(b,0,.09,520,1100,.7,0,.002,2);koe(b,.06,1568,[[1,.8,.07],[2.76,.3,.03]],1);rau(b,0,.05,3500,5000,.8,.2);return fin(b,.13)},
  place:()=>{const b=mk(.5,H);ton(b,0,.2,170,55,1.1,0,.002,4);rau(b,0,.09,700,250,.9,1);koe(b,.01,410,[[1,.5,.035],[2.3,.25,.02]],1);rau(b,.05,.3,1800,900,.8,.22,.01,4);return fin(sat(b,1.4),.24)},
  throw:()=>{const b=mk(.5,H);rau(b,0,.42,500,3200,.5,1,.12,3);ton(b,.02,.3,300,760,.18,0,.05,2);return fin(b,.17)},
  wob:()=>{const b=mk(.25,H);koe(b,0,310,[[1,1,.04],[2.4,.4,.02]],1);koe(b,.09,260,[[1,.6,.03]],1);return fin(b,.17)},
  switch:()=>{const b=mk(.4,H);rau(b,0,.24,1200,4200,.5,.7,.07,3);koe(b,.09,784,[[1,.7,.05],[2,.2,.03]],1);koe(b,.15,1175,[[1,.7,.08],[2,.2,.04]],1);return fin(b,.15)},
  hit:()=>{const b=mk(.4,H);ton(b,0,.2,210,52,1.2,0,.001,4);rau(b,0,.07,2600,700,.7,1.4,.001,4);rau(b,.005,.16,650,220,.8,1,.002,4);for(let i=0;i<4;i++)rau(b,.03+ru()*.09,.025,1200+ru()*2000,700,1,.45);return fin(sat(b,1.8),.27)},
  hits:()=>{const b=mk(.55,H);ton(b,0,.34,260,42,1.4,0,.001,4);rau(b,0,.09,4200,900,.7,1.6,.001,4);rau(b,.01,.26,900,200,.8,1.2,.002,4);koe(b,0,420,[[1,.35,.07],[2.3,.25,.05],[3.7,.2,.03]],1);for(let i=0;i<7;i++)rau(b,.03+ru()*.17,.03,1200+ru()*3000,700,1,.5);return fin(sat(b,2.2),.3)},
  crit:()=>{const b=mk(1.1,H);rau(b,0,.035,7000,3500,.7,1.8,.0005,3);ton(b,0,.8,190,34,1.6,0,.001,4);rau(b,.01,.45,1500,180,.7,1.5,.002,4);koe(b,.01,740,[[1,.4,.2],[2.41,.35,.14],[3.93,.25,.1],[5.6,.15,.06]],1);for(let i=0;i<10;i++)rau(b,.05+ru()*.35,.035,1500+ru()*3500,800,1,.45);return fin(sat(b,2.4),.32)},
  ko:()=>{const b=mk(1.4,H);ton(b,0,.6,620,90,.45,1,.01,2,.03);ton(b,.5,.7,120,32,1.6,0,.002,4);rau(b,.5,.5,800,120,.7,1.4,.003,4);for(let i=0;i<8;i++)rau(b,.52+ru()*.4,.03,900+ru()*1500,500,1,.35);return fin(sat(b,1.7),.27)},
  heal:()=>{const b=mk(1.6,H);gl(b,0,[523,659,784,1047,1319,1568],.5,.055,[[1,1,.3],[2,.25,.18],[4,.1,.06]]);rau(b,0,.9,3000,7500,.5,.1,.3,3);ton(b,.05,1.2,523,523,.16,0,.3,3,.004);ton(b,.05,1.2,784,784,.12,0,.35,3,.004);return fin(b,.17)},
  up:()=>{const b=mk(.9,H);ton(b,0,.4,280,880,.35,1,.03,1.6);gl(b,.1,[784,988,1175,1568],.45,.055);rau(b,0,.4,1200,6000,.5,.25,.18,2);return fin(b,.17)},
  down:()=>{const b=mk(.8,H);ton(b,0,.55,470,120,.6,2,.02,2,.03);ton(b,.03,.55,440,112,.5,2,.02,2,.03);rau(b,0,.5,2400,300,.6,.35,.03,3);return fin(lp(b,2600),.19)},
  // Teamangriff: Luft holen, zwei schnelle Schläge, ein kurzer Stoß. Und ein heller Doppelton, wenn der Kreis voll ist
  team:()=>{const b=mk(.62,H);rau(b,0,.11,700,5200,.5,.9,.09,1);for(const[a,v]of[[.09,.8],[.2,1.25]]){ton(b,a,.26,230,46,1.5*v,0,.001,4);rau(b,a,.05,5600,1500,.7,1.5*v,.0005,3);rau(b,a+.005,.13,900,220,.8,v,.002,4)}for(const f of[196,294,392])ton(b,.2,.3,f,f*.99,.34,2,.004,3.4);koe(b,.2,980,[[1,.3,.07],[2.4,.2,.05]],1);return fin(sat(b,2.1),.32,.08)},
  bereit:()=>{const b=mk(.42,H);koe(b,0,1175,[[1,.6,.05],[2,.25,.03]],1);koe(b,.075,1760,[[1,.8,.09],[2,.3,.05]],1);rau(b,0,.1,2500,7000,.5,.2,.05,2);return fin(b,.17)},
  win:()=>{const b=mk(1,H);const F=(at,m,d)=>{const s=I.blech(440*Math.pow(2,(m-69)/12)),o=at*H|0,n=Math.min(d*H|0,b.length-o);for(let i=0;i<n;i++){const x=i*R/H,j=x|0;b[o+i]+=(s[j]+(s[j+1]-s[j])*(x-j))*Math.min(1,(n-i)/2500)}};F(0,67,.12);F(.13,72,.12);F(.26,76,.7);F(.26,72,.7);F(.26,67,.7);return fin(b,.2)},
  hatch:()=>{const b=mk(1.5,H);for(const a of[0,.16,.28,.34]){rau(b,a,.05,2600,1300,.6,1);koe(b,a,900+a*900,[[1,.5,.012]],1)}gl(b,.42,[784,988,1175,1568,1976],.5,.05);rau(b,.4,.7,3500,8000,.5,.12,.2,3);return fin(b,.19)},
  // Elemente
  Feuer:()=>{const b=mk(1.5,H);rau(b,0,1.2,260,1500,.55,1.3,.16,2.6);rau(b,.18,1,120,70,.6,2,.05,3,0);ton(b,.15,.7,95,40,.9,0,.03,3);for(let i=0;i<34;i++)rau(b,.12+ru()*1.1,.012+ru()*.02,1500+ru()*4000,900,1,.35+ru()*.5);return fin(sat(b,1.8),.25,.15)},
  Wasser:()=>{const b=mk(1.5,H);rau(b,0,.7,500,2600,.6,1,.22,2);rau(b,.3,1,3200,500,.7,1.2,.02,4);ton(b,.28,.4,130,48,.8,0,.01,3);for(let i=0;i<18;i++){const f=280+ru()*900;ton(b,.1+ru()*1.1,.05+ru()*.06,f,f*(1.6+ru()),.3,0,.006,2)}return fin(b,.24,.15)},
  Blitz:()=>{const b=mk(1.6,H);for(let i=0;i<9;i++)rau(b,i*.035+ru()*.02,.03,7000,2500,.7,1.6*(1-i*.07),.0004,2);let p=0;const s=.02*H|0;for(let i=0;i<.5*H;i++){const t=i/H;p+=(105+40*sn(t*31))/H;if(sn(t*47+sn(t*13))>-.2)b[s+i]+=((p%1)*2-1)*.7*Math.exp(-t*5)}rau(b,.12,1.4,420,70,.6,2.2,.02,3.5,0);ton(b,.12,.7,85,36,1,0,.005,3);return fin(sat(b,2.2),.27,.2)},
  Eis:()=>{const b=mk(1.5,H);rau(b,0,.8,8000,3800,.5,.5,.12,3);for(let i=0;i<14;i++)koe(b,.03+i*.045+ru()*.03,1500+ru()*3200,[[1,.55,.09],[2.71,.3,.04],[4.6,.15,.02]],1);for(const a of[.5,.56,.66]){rau(b,a,.04,5000,2200,.6,1.2,.0005);koe(b,a,2300+ru()*900,[[1,.6,.05],[1.7,.4,.03]],1)}ton(b,.5,.4,150,55,.7,0,.002,4);return fin(b,.22,.15)},
  Licht:()=>{const b=mk(1.8,H);for(const[f,a]of[[523,0],[659,.05],[784,.1],[1047,.16],[1319,.22]]){ton(b,a,1.5-a,f,f,.28,1,.22,2.4,.005);ton(b,a,1.5-a,f*1.004,f*1.004,.22,1,.25,2.4,.005)}gl(b,.2,[1568,2093,2637,3136,4186],.35,.06);rau(b,0,1.1,2500,9000,.4,.22,.5,1.5);ton(b,.35,.5,140,60,.5,0,.01,3);return fin(b,.21,.2)},
  Schatten:()=>{const b=mk(1.7,H);for(const f of[98,103.5,146])ton(b,0,1.5,f*1.5,f*.45,.55,2,.35,2.2,.012);rau(b,0,.6,300,1800,.4,.9,.45,.6);rau(b,.5,1,1500,240,.5,.9,.01,3);ton(b,.52,.8,90,30,1.2,0,.004,3);for(let i=0;i<6;i++)rau(b,.6+ru()*.7,.09,2200+ru()*1400,1600,.25,.28,.03,2);return fin(sat(b,1.7),.25,.2)},
  Natur:()=>{const b=mk(1.4,H);for(let i=0;i<22;i++)rau(b,ru()*.85,.05+ru()*.06,2600+ru()*3200,1800,.6,.35+ru()*.35,.012,3);for(let i=0;i<5;i++)koe(b,.08+i*.1,300+ru()*380,[[1,.55,.03],[2.6,.25,.015]],1);const s=[392,494,587,784];s.forEach((f,i)=>{const q=I.kalimba(f),o=(.2+i*.09)*H|0;for(let j=0;j<.8*H&&o+j<b.length;j++)b[o+j]+=q[j*R/H|0]*.9});ton(b,.15,.35,150,60,.7,0,.01,3);return fin(b,.23,.15)},
  Klang:()=>{const b=mk(2,H);koe(b,0,196,[[1,.7,.9],[2.01,.5,.6],[2.76,.35,.4],[5.4,.2,.15]],1.1);for(const[f,a]of[[587,.08],[880,.2],[1175,.32],[1480,.44]])koe(b,a,f,[[1,.5,.35],[2,.25,.2],[3.01,.1,.1]],.8);ton(b,.0,.9,98,96,.6,0,.01,2);return fin(b,.23,.2)},
  Metall:()=>{const b=mk(1.6,H);for(let i=0;i<7;i++)rau(b,i*.055,.02,4200-i*200,2600,1,.9,.0004,2);for(const[a,f]of[[.42,310],[.5,472],[.86,250]]){koe(b,a,f,[[1,.6,.22],[1.52,.5,.16],[2.47,.4,.12],[3.9,.3,.07],[5.7,.2,.04]],1.1);rau(b,a,.05,5200,1800,.7,1.2,.0005)}ton(b,.42,.4,120,46,.9,0,.002,3);return fin(sat(b,1.4),.24,.15)},
  Zeit:()=>{const b=mk(1.8,H);for(let i=0;i<5;i++){const a=.05+i*.15;koe(b,a,i%2?1500:1950,[[1,.7,.018],[2.7,.4,.01]],1);rau(b,a,.012,5200,3000,1,.7,.0004)}rau(b,0,.95,900,5200,.4,.45,.85,.5);for(const f of[523,784,1047])ton(b,.1,.85,f*.5,f,.22,1,.7,.6,.004);gl(b,.95,[1047,1568,2093,2637],.4,.05);ton(b,.92,.5,110,52,.7,0,.004,3);return fin(b,.22,.18)},
  Wind:()=>{const b=mk(1.2,H);rau(b,0,1,600,2800,.35,1,.3,2);rau(b,.25,.7,1900,500,.4,.8,.05,3);return fin(b,.2,.15)}};
// ---- Umgebung ----
const lau=(b,n)=>{const L=b.length-n,o=new Float32Array(L);o.sr=b.sr;for(let i=0;i<L;i++)o[i]=b[i];for(let i=0;i<n;i++){const k=i/n;o[i]=b[i]*Math.sqrt(k)+b[L+i]*Math.sqrt(1-k)}return o};
const wnd=(f,q,tief,v)=>{const sr=16000,b=mk(9,sr);let l=0,m=0;for(let i=0;i<b.length;i++){const t=i/sr,w=.5+.5*sn(t*.125+.25*sn(t*.25)),F=2*Math.sin(Math.PI*f*(.6+w*.9)/sr);l+=F*m;m+=F*(rn()-l-q*m);b[i]=m*q*(1-tief+tief*w)}return lau(fin(b,v),sr)};
const U={
  wald:()=>wnd(700,.9,.5,.07),meer:()=>{const sr=16000,b=mk(9,sr);let y=0;for(let i=0;i<b.length;i++){const t=i/sr,w=Math.pow(.5+.5*sn(t/4),2.2);y+=(.08+.3*w)*(rn()-y);b[i]=y*(.15+w)}return lau(fin(b,.13),sr)},
  glut:()=>{const b=wnd(180,.6,.4,.12);for(let i=0;i<70;i++){const s=ru()*(b.length-300)|0,v=.1+ru()*.25;for(let j=0;j<120;j++)b[s+j]+=rn()*v*Math.exp(-j/18)}return b},
  frost:()=>wnd(1100,.22,.85,.08),sturm:()=>wnd(420,.3,.8,.13),wueste:()=>wnd(820,.28,.75,.075),schatten:()=>{const sr=16000,b=mk(9,sr);for(let i=0;i<b.length;i++){const t=i/sr;b[i]=(sn(t*110)+sn(t*110.875)*.8+sn(t*164.75)*.5+sn(t*233)*.2*(.5+.5*sn(t/4)))*.3}const w=wnd(350,.3,.8,.1);for(let i=0;i<b.length&&i<w.length;i++)b[i]+=w[i]*2.5;return lau(fin(b,.09),sr)}};
const E={
  vogel:n=>{saat(n*31+5);const b=mk(.9,R),f=2300+ru()*1700,k=2+ru()*4|0;let a=0;for(let i=0;i<k;i++){const d=.05+ru()*.09,q=f*(.85+ru()*.4);ton(b,a,d,q,q*(.75+ru()*.6),.8,0,.012,1.2);a+=d+.02+ru()*.06}return fin(b,.07)},
  moewe:n=>{saat(n*17+3);const b=mk(1.4,R);for(let i=0;i<3;i++)ton(b,i*.38,.32,1150+ru()*150,820,.6,2,.04,1.5,.012);return fin(b,.06)},
  tropf:n=>{saat(n*13+1);const b=mk(.5,R),f=1100+ru()*900;ton(b,0,.06,f*.8,f*1.5,.8,0,.003,2);koe(b,.04,f*1.5,[[1,.4,.08]],1);return fin(b,.07)},
  donner:n=>{saat(n*7+9);const b=mk(3,16000);for(let i=0;i<5;i++)rau(b,ru()*1,1.8,180,50,.6,1.6,.1,3,0);return fin(b,.12,.4)},
  klirr:n=>{saat(n*5+2);const b=mk(1,R);for(let i=0;i<4;i++)koe(b,i*.09*ru()+i*.04,2400+ru()*2200,[[1,.5,.12],[2.7,.2,.05]],1);return fin(b,.05)},
  knist:n=>{saat(n*3+4);const b=mk(.6,R);for(let i=0;i<7;i++)rau(b,ru()*.5,.02,1500+ru()*3000,900,1,.6);return fin(b,.08)}};
// ---- Rufe: jede Familie bekommt eine eigene Stimme, jede Entwicklung wird tiefer und größer ----
const ruf=(fam,st,el,leg)=>{saat(fam*101+17);const h=()=>ru(),gr=leg?1.15:[0,.5,1][st]||0,art=h()*5|0,f0=(leg?190:lerp(640,195,gr))*(.8+h()*.45),sil=art===0?1:art===1?2:art===4?3:1+h()*2|0,la=(.2+gr*.24+(leg?.2:0))*(sil===1?1.6:sil===2?1:.62),b=mk(la*sil+.35+.3*gr,R),F1=lerp(900,430,gr)*(.8+h()*.5),F2=F1*(1.9+h()*1.3),ra=gr*.55+(el==='Feuer'||el==='Schatten'?.25:0),k0=.85+h()*.3,k1=1.15+h()*.55,k2=.55+h()*.45,br=el==='Blitz'?78:el==='Wasser'?17:28+h()*22;
  const T=tab(f0,R,(n,f)=>(Math.exp(-(((f-F1)/(F1*.42))**2))+.6*Math.exp(-(((f-F2)/(F2*.3))**2))+.22*Math.exp(-(((f-3200)/900)**2))+.05)*(art===3&&n%2===0?.35:1)),T2=tab(f0,R,(n,f)=>Math.exp(-(((f-F1*1.7)/(F1*.6))**2))+.5*Math.exp(-(((f-F2*1.25)/(F2*.3))**2))+.05);let nz=0;
  for(let s=0;s<sil;s++){const o=s*(la+.03)*R|0,n=la*R*(s===sil-1?1.35:1)|0,e=art===2?-1:1,up=s%2?1.12:1;let p=0,q=0;for(let i=0;i<n&&o+i<b.length;i++){const t=i/n,ts=i/R,k=(t<.35?lerp(k0,k1,t/.35):lerp(k1,k2,Math.pow((t-.35)/.65,1.3)))**e*up,f=f0*k*(1+.012*sn(ts*(7+gr*3))+.03*ra*rn());p+=f/R;q+=f*.5/R;const au=Math.sin(Math.min(1,t*1.5)*Math.PI*.5)*Math.sin(Math.PI*Math.min(1,t+.12)),y=tl(T,p)*(1-au*.6)+tl(T2,p)*au*.8+(ra?tl(T,q)*ra*.8:0),am=1-(ra*.7+(el==='Blitz'||el==='Wasser'?.35:0))*(.5+.5*sn(ts*br));nz+=.5*(rn()-nz);b[o+i]+=(y*am+nz*(.12+ra*.45)*au)*Math.min(1,ts/.012)*Math.pow(1-t,.55)}}
  if(el==='Eis'||el==='Licht')gl(b,la*.4,[f0*4,f0*5,f0*6],el==='Eis'?.5:.35,.05);sat(b,1.2+ra*2.2);return fin(b,leg?.26:.2,.12)};
const hall=(c,d=1.9)=>{saat(77);const n=d*c.sampleRate|0,B=c.createBuffer(2,n,c.sampleRate);for(let k=0;k<2;k++){const x=B.getChannelData(k);let y=0;for(let i=0;i<n;i++){const t=i/n,a=.75*Math.pow(1-t,1.6)+.08;y+=a*(rn()-y);x[i]=y*Math.exp(-5.2*t)*(i<c.sampleRate*.012?0:1)}for(let j=0;j<9;j++){const i=(.013+ru()*.06)*c.sampleRate|0;x[i]+=(.5-.04*j)*(ru()<.5?-1:1)}let s=0;for(let i=0;i<n;i++)s+=x[i]*x[i];s=1/Math.sqrt(s);for(let i=0;i<n;i++)x[i]*=s}return B};
return{I,D,X,U,E,ruf,hall,saat}})();
