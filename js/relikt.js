'use strict';
// ===== Relikte und Attackensteine: Regeln (ohne Grafik) =====
// Relikt: eins je Monster, ändert, wie es kämpft. v: Wert je Stufe 1 bis 3
const pz=v=>Math.round(v*100)+' %';
const RELIKT={
 horn:{n:'Donnerhorn',g:'blitz',c:0xf5b800,v:[.5,.7,.9],o:v=>({erstr:v}),x:v=>`Der erste Angriff im Kampf macht ${pz(v)} mehr Schaden.`,r:['Angreifer','Störer']},
 phoenix:{n:'Phönixfeder',g:'feder',c:0xff6b35,v:[.2,.3,.4],o:v=>({phx:v}),x:v=>`Statt besiegt zu werden, steht es einmal je Kampf mit ${pz(v)} Leben wieder auf.`,r:['Beschützer','Heiler','Angreifer','Unterstützer','Störer']},
 zwilling:{n:'Zwillingsspiegel',g:'mond',c:0x9fd0ff,v:[.2,.28,.36],o:v=>({dop:v}),x:v=>`Nach dem Grundangriff ist es mit ${pz(v)} Chance gleich noch einmal dran.`,r:['Unterstützer','Störer','Angreifer']},
 uhr:{n:'Jägeruhr',g:'uhr',c:0xc08a4a,v:[1,2,9],o:v=>({kocd:v}),x:v=>v>5?'Besiegt es einen Gegner, sind alle seine Attacken sofort wieder bereit.':`Besiegt es einen Gegner, werden alle Pausen um ${v} ${v>1?'Züge':'Zug'} kürzer.`,r:['Angreifer']},
 kelch:{n:'Perlenkelch',g:'perle',c:0xf27fae,v:[.5,.75,1],o:v=>({kelch:v}),x:v=>`Bekommt es mehr Heilung, als es braucht, werden ${pz(v)} davon zum Schild.`,r:['Beschützer']},
 krone:{n:'Giftkrone',g:'dornen',c:0x7a4bc4,v:[.25,.35,.45],o:v=>({dgift:v}),x:v=>`Wer es angreift, wird mit ${pz(v)} Chance für 3 Züge vergiftet.`,r:['Beschützer']},
 spiel:{n:'Windspiel',g:'note',c:0x4fae8a,v:[10,14,18],o:v=>({wsp:v}),x:v=>`Nach jeder Attacke mit Pause bekommt der langsamste Mitstreiter Tempo +${v}.`,r:['Heiler','Unterstützer','Störer','Beschützer']},
 laterne:{n:'Letzte Laterne',g:'flamme',c:0xff9a3a,v:[.35,.5,.65],o:v=>({lat:v}),x:v=>`Unter 40 % Leben macht es ${pz(v)} mehr Schaden.`,r:['Angreifer']},
 siegel:{n:'Bannsiegel',g:'auge',c:0x5ac8ff,v:[1,2,3],o:v=>({bann:v}),x:v=>`Die ersten ${v>1?v+' schlechten Effekte':'schlechten Effekte'} im Kampf prallen ab.`.replace('Die ersten schlechten Effekte im Kampf prallen','Der erste schlechte Effekt im Kampf prallt'),r:['Heiler','Beschützer','Unterstützer']},
 zahn:{n:'Riesenzahn',g:'giftzahn',c:0xe8dcc0,v:[.12,.17,.22],o:v=>({riese:v}),x:v=>`Macht gegen Bosse ${pz(v)} mehr Schaden.`,r:['Angreifer','Störer']},
 band:{n:'Seelenband',g:'herz',c:0xff5a7a,v:[.12,.17,.22],o:v=>({seel:v}),x:v=>`${pz(v)} seines Schadens heilen den schwächsten Mitstreiter.`,r:['Angreifer','Störer']},
 eis:{n:'Frostherz',g:'_flocke',c:0x9fe8ff,v:[2,3,4],o:v=>({frst:v}),x:v=>`Zu Beginn jeder Welle ist der schnellste Gegner ${v} Züge lang gebremst.`,r:['Störer','Unterstützer','Heiler']}
};
const relV=(id,l)=>RELIKT[id].v[Math.max(0,Math.min(2,(l||1)-1))],relX=(id,l)=>RELIKT[id].x(relV(id,l));
// Attackensteine: einer je Attacke, ändert, was sie bewirkt
const hatD=A=>A.o.some(x=>x[0]==='dmg'),flae_=A=>A.tg==='foes'||A.tg==='rnd',stZ=(k,n)=>({f:A=>hatD(A)&&!A.o.some(x=>x[0]==='st'&&x[1]===k),a(A){A.o.push(['st',k,n,flae_(A)?.25:.5])},x:A=>`Dazu ${flae_(A)?25:50} % Chance auf ${ST[k][0]}.`});
const STEINE={
 echo:{n:'Echostein',g:'_ring',c:0xb48aff,t:'Trifft einen zweiten Gegner mit 40 % des Schadens.',f:A=>A.tg==='foe'&&hatD(A),a(A){const d=A.o.find(x=>x[0]==='dmg');A.o.push(['echo',d[1]*.4])},x:()=>'Trifft dazu einen zweiten Gegner mit 40 %.'},
 glut:{n:'Glutstein',g:'flamme',c:0xff6b35,t:'Die Attacke legt oft Brand.',...stZ('brand',2)},
 gift:{n:'Giftstein',g:'giftzahn',c:0x7a4bc4,t:'Die Attacke vergiftet oft.',...stZ('gift',3)},
 frost:{n:'Froststein',g:'_flocke',c:0x6ad0ff,t:'Die Attacke bremst oft.',...stZ('frost',2)},
 flut:{n:'Flutstein',g:'tropfen',c:0x2f9bff,t:'Die Attacke macht oft nass.',...stZ('nass',2)},
 eil:{n:'Eilstein',g:'uhr',c:0xf5b800,t:'Die Pause ist 1 Zug kürzer.',f:A=>A.cd>=3,a(A){A.cd--},x:()=>'Pause 1 Zug kürzer.'},
 wucht:{n:'Wuchtstein',g:'schwert',c:0xd8492e,t:'Macht 16 % mehr Schaden.',f:hatD,a(A){A.o=A.o.map(x=>x[0]==='dmg'?[x[0],x[1]*1.16,...x.slice(2)]:x)},x:()=>'16 % mehr Schaden.'},
 segen:{n:'Segensstein',g:'plus',c:0x5cc45a,t:'Heilung und Schilde sind 20 % stärker.',f:A=>A.o.some(x=>x[0]==='heal'||x[0]==='shield'),a(A){A.o=A.o.map(x=>x[0]==='heal'||x[0]==='shield'?[x[0],Math.round(x[1]*1.2),...x.slice(2)]:x)},x:()=>'Heilung und Schilde 20 % stärker.'},
 bruch:{n:'Bruchstein',g:'krallen',c:0x9a7a5a,t:'Entfernt gute Effekte vom Ziel.',f:A=>A.cd>0&&hatD(A)&&!A.o.some(x=>x[0]==='strip'||x[0]==='raub')&&A.tg!=='rnd',a(A){A.o.unshift(['strip','t'])},x:()=>'Entfernt vorher gute Effekte.'},
 takt:{n:'Taktstein',g:'pfeile',c:0x4fd0a0,t:'Gibt danach Tempo +14.',f:A=>true,a(A){A.o.push(['tempo',14,'s'])},x:()=>'Danach Tempo +14.'}
};
const stPasst=(k,r,id)=>STEINE[id].f(atkOf(k,r));
{const a0=abOf;abOf=function(c,r,i=0){const A=a0(c,r,i),id=c.as&&c.as[r],Q=id&&STEINE[id];if(!Q||!Q.f(A))return A;const B={...A,o:[...A.o],stn:id};Q.a(B);B.x=`${A.x} ${Q.x(A)}`;return B}}
const mitRel=o=>c=>{const s=o(c);if(c.rl&&RELIKT[c.rl]){const q=RELIKT[c.rl].o(relV(c.rl,c.rs));s.x={...s.x};for(const k in q)s.x[k]=(s.x[k]||0)+q[k]}return s};
{const s0=statsOf;statsOf=mitRel(s0)}
{const p0=power;power=c=>{let q=1;if(c.rl)q+=.04+.015*((c.rs||1)-1);if(c.as)q+=.012*lad(c).filter(r=>c.as[r]).length;return q>1?Math.round(p0(c)*q):p0(c)}}
{const P=Fight.prototype,{est:e0,fell:f0,add:a0,dmg:d0,act:c0,heal:h0,wave:w0,op:o0,val:v0}=P;
 P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);const x=u.s.x;if(x.erstr&&!u.er)m*=1+x.erstr;if(x.lat&&u.hp<u.max*.4)m*=1+x.lat;if(x.riese&&t.boss)m*=1+x.riese;return m};
 P.fell=function(t,u){if(t.hp<=0&&!t.dead&&t.s.x.phx&&!t.phx){t.phx=1;t.hp=Math.round(t.max*t.s.x.phx);t.st=t.st.filter(s=>ST[s.k][1]);this.E('rel',{t,n:'Phönixfeder!'});return}return f0.call(this,t,u)};
 P.add=function(u,t,k,n,ch=1,still){if(!ST[k][1]&&t!==u&&u&&t.side!==u.side&&(t.s.x.bann||0)>(t.bn||0)){if(this.rnd()>ch)return;t.bn=(t.bn||0)+1;this.E('miss',{t});return}return a0.call(this,u,t,k,n,ch,still)};
 P.dmg=function(u,t,p,o,ct){const v=t.hp+t.sh;d0.call(this,u,t,p,o,ct);const x=u.s.x,w=Math.max(0,v-(t.dead?0:t.hp+t.sh));if(x.seel&&!u.dead&&w>0){const f=this.al(u.side).filter(q=>q!==u);if(f.length){const z=f.reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a);this.heal(z,w*x.seel,1)}}if(t.dead&&x.kocd&&!u.dead){let g=0;for(let i=1;i<u.cd.length;i++)if(u.cd[i]>1){u.cd[i]=Math.max(1,u.cd[i]-x.kocd);g=1}if(g)this.E('cd',{t:u,v:-1})}if(t.s.x.dgift&&!ct&&!t.dead&&!u.dead&&this.rnd()<t.s.x.dgift)this.add(t,u,'gift',3,1)};
 P.heal=function(t,v,q){const m=t.max-t.hp;h0.call(this,t,v,q);const k=t.s.x.kelch;if(k&&!t.dead&&v>m&&!this.has(t,'sperre')){const n=Math.round(Math.min(t.max*.25,(v-m)*k));if(n>t.sh&&n>t.max*.02){t.sh=n;this.E('shield',{t,v:n})}}};
 P.wave=function(){w0.call(this);for(const u of this.al(0))if(u.s.x.frst){const l=this.al(1).filter(t=>!t.ld.warm&&!this.has(t,'frost'));if(l.length)l.reduce((a,b)=>b.s.spd>a.s.spd?b:a).st.push({k:'frost',n:u.s.x.frst,f:0})}};
 P.op=function(u,A,T,x){if(x[0]==='echo'){const f=this.al(1-u.side).filter(q=>!T.includes(q));if(f.length&&!u.dead)this.dmg(u,f.reduce((a,b)=>b.hp<a.hp?b:a),x[1]*A.f,{},1);return}return o0.call(this,u,A,T,x)};
 P.val=function(u,A,T,x){if(x[0]==='echo'){const f=this.al(1-u.side).filter(q=>!T.includes(q));return f.length?Math.min(this.est(u,f[0],x[1]*A.f),f[0].hp):0}return v0.call(this,u,A,T,x)};
 P.act=function(u,i,t){if(i==='t')return this.wechsel(u,t);const x=u.s.x,e=x.ext;if(i===0&&x.dop)x.ext=(e||0)+x.dop;const A=u.ab[i],r=c0.call(this,u,i,t);if(i===0&&x.dop)x.ext=e;if(A&&A.cd&&x.wsp&&!u.dead&&!this.over){const f=this.al(u.side).filter(q=>q!==u);if(f.length){const z=f.reduce((a,b)=>b.tm<a.tm?b:a);z.tm=Math.min(100,z.tm+x.wsp);this.E('tempo',{t:z,v:x.wsp})}}return r};
 // Einwechseln: Das Monster, das dran ist, macht Platz. Zweimal je Kampf, es kostet den Zug
 P.ersetz=function(u,c){const n=this.mk(c,0,u.i);n.ld=u.ld;n.bu=u.bu;if(u.ld.hp){n.max=Math.round(n.max*(1+u.ld.hp));n.hp=n.max}if(n.s.x.ss)n.sh=Math.round(n.max*n.s.x.ss);this.u[this.u.indexOf(u)]=n;return n};
 P.wechsel=function(u,c){this.end(u);if(this.over)return this.over;const R=this.raus||(this.raus={});R[u.c.k]={h:u.hp/u.max,p:u.phx?1:0,b:u.bn||0,l:u.lz?1:0,d:u.bd?1:0};const n=this.ersetz(u,c),a=R[c.k];if(a){n.hp=Math.max(1,Math.round(n.max*a.h));n.sh=0;n.phx=a.p;n.bn=a.b;n.lz=a.l;n.bd=a.d}n.tm=60;for(let i=1;i<n.cd.length;i++)n.cd[i]=n.ab[i].cd?1:0;this.tn=(this.tn||0)+1;this.E('wechsel',{a:u,u:n});return this.over}
}
