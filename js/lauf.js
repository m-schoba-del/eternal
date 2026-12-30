'use strict';
// ===== Kartenlauf: zehn Kämpfe, nach jedem eine Karte, jeder Lauf anders =====
// S.kl = {f:höchste freie Schwierigkeit, t:[Team], k:{Karte:1}, n:geschaffte Läufe, b:Rekord, tg/tn:Läufe heute, l:laufender Lauf}
const KLK=1320,KLL=50,KLN=10,KLS=['Gewöhnlich','Selten','Episch'],KLF=['#8fb4ff','#b98aff','#ffc64a'];
// [Name, Text, Seltenheit, Zeichen, Wirkung, frei ab so vielen gesammelten Karten]
const KAR={
kraft:['Starke Pranken','Dein Team macht 10 % mehr Schaden.',0,'krallen',{atk:1.1}],
zaeh:['Dickes Fell','Dein Team hat 14 % mehr Leben.',0,'tatze',{hp:1.14}],
wind:['Rückenwind','Dein Team ist 8 % schneller.',0,'pfeile',{ld:{spd:.08}}],
adler:['Adlerauge','8 % mehr Volltreffer.',0,'stern',{ld:{crit:.08}}],
tau:['Morgentau','Zu Beginn jeder Welle bekommt jedes Monster einen Schild von 12 %.',0,'tropfen',{sh:.12}],
quelle:['Frische Quelle','Jedes Monster heilt in jedem Zug 3 %.',0,'plus',{ld:{reg:.03}}],
jagd:['Jagdfieber','Fällt ein Gegner, bekommt dein Team Tempo +18.',0,'pfeile',{ld:{kot:18}}],
stimme:['Klare Stimme','Echos wirken 40 % stärker.',0,'_spirale',{ecb:1.4}],
hand:['Ruhige Hand','Grundangriffe machen 30 % mehr Schaden.',0,'krallen',{gr:1.3}],
flaeche:['Weite Kreise','Attacken auf alle Gegner machen 18 % mehr Schaden.',0,'_ring',{ld:{flaeb:.18}}],
heil:['Heilende Hände','Heilung wirkt 25 % stärker.',0,'herz',{ld:{heal:.25}}],
kopf:['Klarer Kopf','Dein Team wehrt jeden vierten schlechten Effekt ab.',0,'schild',{ld:{resl:.25}}],
atem:['Atempause','Nach jedem Kampf heilt dein Team 10 % mehr.',0,'herz',{nh:.1}],
funk:['Funkenflug','Brand springt auf einen zweiten Gegner über.',1,'flamme',{sp:'brand'}],
voll:['Volle Ladung','Ultimates laden 50 % schneller, Grundangriffe sind 20 % schwächer.',1,'blitz',{ulf:1.5,gr:.8}],
boden:['Doppelter Boden','Dein Item geht zweimal pro Welle.',1,'plus',{itx:2}],
wucht:['Wucht','Volltreffer machen deutlich mehr Schaden.',1,'schwert',{ld:{cdmg:.35}}],
durst:['Durst','Dein Team heilt sich um 9 % des Schadens, den es macht.',1,'tropfen',{ld:{vamp:.09}}],
glas:['Glaskanone','40 % mehr Schaden, aber 25 % weniger Leben.',2,'schwert',{atk:1.4,hp:.75}],
nach:['Nachhall','Jedes Echo wirkt zweimal.',2,'_spirale',{ec2:1}],
dorn:['Dornenkleid','Wer dein Team trifft, bekommt 18 % davon zurück.',0,'blatt',{ld:{thorn:.18}}],
schwel:['Schwelbrand','Brand dauert einen Zug länger.',0,'flamme',{ld:{brn2:1}}],
klinge:['Eisige Klinge','25 % mehr Schaden gegen Gegner mit Frost.',0,'fels',{ld:{cold:.25}}],
raserei:['Raserei','Mit jedem eigenen Zug macht ein Monster 3 % mehr Schaden, höchstens 18 %.',0,'krallen',{ld:{wut:.03}}],
wille:['Letzter Wille','Fällt ein Monster, heilt es die anderen um 20 %.',0,'herz',{ld:{letz:.2}}],
tasche:['Tiefe Taschen','Heil- und Schild-Items wirken 70 % stärker.',0,'plus',{its:1.7}],
bunt:['Bunte Truppe','Jedes andere Element im Team bringt 5 % mehr Schaden.',0,'stern',{bunt:.05}],
rausch:['Siegesrausch','Fällt ein Gegner, ist dein Team zwei Züge lang stark.',1,'flamme',{ld:{kos:2}}],
lot:['Echolot','Jedes aufgenommene Echo lädt die Ultimate um 12 % weiter.',1,'_spirale',{ecu:12}],
frueh:['Frühstart','Ultimates starten in jedem Kampf mit 35 %.',1,'blitz',{ul0:35}],
finale:['Großes Finale','Jede Ultimate heilt dein Team um 12 %.',1,'krone',{uh:.12}],
wolke:['Giftwolke','Gift springt auf einen zweiten Gegner über.',1,'tropfen',{sp:'gift'}],
meister:['Meisterschaft','Starke Attacken machen 16 % mehr Schaden.',1,'stern',{st:1.16}],
riese:['Riesentöter','25 % mehr Schaden gegen Bosse.',1,'schwert',{bo:1.25}],
fels:['Unerschütterlich','Über der Hälfte des Lebens nimmt dein Team 15 % weniger Schaden.',1,'fels',{ld:{dick:.15}}],
muede:['Müde Gegner','Alle Gegner machen 12 % weniger Schaden.',1,'mond',{ga:.88}],
luft:['Zweite Luft','Jedes Monster überlebt einmal pro Kampf einen tödlichen Treffer.',2,'schwinge',{zl:1}],
noch:['Noch einmal!','12 % Chance, dass ein Monster gleich noch einmal dran ist.',2,'pfeile',{ld:{wdh:.12}}],
glut:['Nachglühen','Nach einer Ultimate bleiben 35 % Ladung.',2,'sonne',{ur:35}],
herz:['Titanenkraft','20 % mehr Leben und 12 % mehr Schaden.',2,'krone',{hp:1.2,atk:1.12}]};
const KAL=Object.keys(KAR),KL0=20;
const Kl={an:null,
 s(){const q=S.kl||(S.kl={f:1,k:{},n:0,b:0});q.f=q.f||1;q.k=q.k||{};KAL.slice(0,KL0).forEach(k=>q.k[k]=1);return q},
 zahl(){return KAL.filter(k=>this.s().k[k]).length},
 // Alle Monster sind gleich weit: gleiches Level, gleiche Ausrüstung. Nur die gewählten Attacken zählen
 mk(k){const c=S.k[k]||{},K_=KIT[k],leg=K_.leg,le={},s=(c.s||[1,2]).slice(0,2);for(const x of[1,2,3])if(s.length<2&&!s.includes(x)&&K_.a[x])s.push(x);for(const x of s)if(typeof x==='string')le[x]=2;return{k:+k,l:KLL,star:leg?5:3,g:{kralle:3,panzer:3,feder:3},p:{},t:{atk:10,hp:10,spd:10,w:{}},a:[2,2,2,2,2],s,le,am:[null,null],fr:0,mu:Math.sqrt(typeof DUMU!=='undefined'&&DUMU[k]||1),nm:c.nm,fa:c.fa,rl:null}},
 // Wirkung aller Karten zusammenrechnen
 wirk(L){const X={ld:{},atk:1,hp:1,gr:1,st:1,bo:1,ga:1,ecb:1,ulf:1,its:1,itx:1,nh:0,ecu:0,ul0:0,uh:0,ur:0,sh:0,bunt:0,sp:[]};for(const k of L.c){const w=KAR[k]&&KAR[k][4];if(!w)continue;for(const q in w){if(q==='ld')for(const z in w.ld)X.ld[z]=(X.ld[z]||0)+w.ld[z];else if(q==='sp')X.sp.push(w.sp);else if(['atk','hp','gr','st','bo','ga','ecb','ulf','its'].includes(q))X[q]*=w[q];else if(q==='itx')X.itx=Math.max(X.itx,w.itx);else X[q]=(X[q]||0)+w[q]}}if(L.bon){if(L.bon.ul)X.ul0+=L.bon.ul;if(L.bon.ga)X.ga*=L.bon.ga}return X},
 // Der Weg: 14 Reihen, zehn davon Kämpfe
 weg(r){const T='kkekkBekkekkeG'.split('');let n=0;return T.map((t,i)=>{if(t==='G'||t==='B'){n++;return[{t,n}]}if(t==='e')return r()<.5?[{t:'r'},{t:'u',e:r()*KLE.length|0}]:[{t:'u',e:r()*KLE.length|0},{t:'r'}];n++;const q=[{t:'k',n},{t:'s',n}];if(i>2&&r()<.35)q.push({t:'k',n});return i===0?[{t:'k',n}]:r()<.5?q:q.reverse()}).map((q,i)=>q.map((x,j)=>({...x,sd:Math.floor(r()*1e6)})))},
 bau(d,x){const r=saat(x.sd+7),b=x.t==='B'?1:x.t==='G'?2:0,sw=x.t==='s',pool=KIDS.filter(k=>!KIT[k].leg),LP=[212,399,402,405,414,444,471,474,498],pk=()=>pool[r()*pool.length|0],n=x.n,m=KLB[0]*(1+(n-1)*KLB[1])*(1+(d-1)*KLB[2])*(sw?1.13:1),E_=(k,o={})=>({...Z(k,KLL),g:{kralle:2,panzer:2,feder:2},a:[1,1,1,1],star:2,mu:m,...o}),L1=[],w1=b===2||sw&&n>3||n>7?[E_(pk(),{mu:m*.8}),E_(pk(),{mu:m*.8})]:null;if(w1)L1.push(w1);
  L1.push(b?[E_(b===2?LP[r()*LP.length|0]:pk(),{boss:b===2?3.4:2.7,batk:b===2?1.14:1.08}),E_(pk(),{mu:m*.72}),...(b===2?[E_(pk(),{mu:m*.72})]:[])]:n===1?[E_(pk()),E_(pk())]:[E_(pk()),E_(pk()),E_(pk())]);const O=[9,28,14,24,34,44,54,60,95,103,92,106];return{n:b===2?'Der Herr des Weges':b?'Der Wächter':sw?'Harter Kampf':`Kampf ${n}`,d:'',tip:'Achte auf die Echos und heb dir eine Ultimate für den Boss auf.',w:L1,t:60,b,kap:0,o:O[(x.sd+n)%O.length],r:{},kl:1,team:{map:()=>S.kl.l.t.map(k=>Kl.mk(k)),length:3},kn:x,...(b?{bm:(k=>({...BOSSG[k],k,gr:b}))({Natur:1,Wasser:2,Feuer:3,Eis:4,Blitz:5,Licht:5,Schatten:6}[elOf(L1.at(-1)[0].k)]||1+x.sd%6)}:{})}},
 los(d,t){const q=this.s(),sd=Math.random()*1e9|0;q.t=[...t];q.l={d,t:[...t],hp:t.map(()=>1),c:[],i:0,w:this.weg(saat(sd)),sd,p:[],g:0,z:Date.now(),wahl:null};save()},
 // Drei Karten ziehen, je nach Beute bessere
 zieh(g=0,L=S.kl.l){const f=KAL.filter(k=>this.s().k[k]&&!L.c.includes(k)),o=[];while(o.length<3&&o.length<f.length){const w=k=>o.includes(k)?0:[g?.55:1,g?1.25:.55,g?.7:.16][KAR[k][2]]*(g>1&&!KAR[k][2]?0:1),s=f.reduce((a,k)=>a+w(k),0);if(s<=0){const r=f.filter(k=>!o.includes(k));o.push(r[Math.random()*r.length|0]);continue}let r=Math.random()*s;for(const k of f){r-=w(k);if(r<=0&&w(k)){o.push(k);break}}}return o},
 heil(v){const L=S.kl.l;L.hp=L.hp.map(h=>Math.min(1,h+v))},
 beute(L,win){const q=this.s(),T=TAG();if(q.tg!==T){q.tg=T;q.tn=0}q.tn++;const f=q.tn>3?.3:1,n=Math.round((L.g*1.6+(L.sw||0)*1.5+(win?10:0))*(1+(L.d-1)*.12)*f),o={},g=clamp(guM(Math.max(12,topL()))+.1+(L.d-1)*.09,0,4.7);for(let i=0;i<n;i++){const x=MTK[Math.random()*8|0]+guW(g);o[x]=(o[x]||0)+1}mzS();mzPlus(o);const l=topL(),mu=Math.round(l*l*l*.02*L.g*f);S.res.muenze=(S.res.muenze||0)+mu;return{o,mu,f}},
 neu(n){const q=this.s(),z=KAL.filter(k=>!q.k[k]),r=[];while(n-->0&&z.length){const k=z.splice(Math.random()*Math.min(4,z.length)|0,1)[0];q.k[k]=1;r.push(k)}return r}};
// Stärke der Gegner: Grundwert, Anstieg je Kampf, Anstieg je Schwierigkeit
const KLB=[.62,.05,.085];
// Überraschungen: [Name, Text, Zeichen, [Knopf, Wirkung], …]
const KLE=[
['Alte Truhe','Sie klemmt, und aus dem Schloss knistert es.','_ring',['Aufbrechen',L=>Math.random()<.65?{w:1}:(L.hp=L.hp.map(h=>Math.max(.1,h-.18)),{t:'Eine Falle! Dein Team verliert 18 % Leben.'})],['Vorsichtig sein',L=>(Kl.heil(.1),{t:'Ihr geht weiter und ruht kurz. Alle heilen 10 %.'})]],
['Der Kartenhändler','„Eine richtig gute Karte. Kostet nur etwas Kraft.“','stern',['25 % Leben geben',L=>(L.hp=L.hp.map(h=>Math.max(.08,h-.25)),{w:2})],['Ablehnen',()=>({t:'Er zuckt mit den Schultern und verschwindet im Nebel.'})]],
['Der stille Brunnen','Das Wasser leuchtet von ganz unten.','tropfen',['Trinken',L=>(Kl.heil(.3),{t:'Alle heilen 30 %.'})],['Kraft schöpfen',L=>(L.bon={ul:60},{t:'Im nächsten Kampf starten eure Ultimates 60 % weiter.'})]],
['Der Zauberspiegel','Er zeigt eine deiner Karten, nur schöner.','mond',['Karte eintauschen',L=>{if(!L.c.length)return{w:0};const i=Math.random()*L.c.length|0,a=L.c[i];L.c.splice(i,1);return{w:2,x:`${KAR[a][0]} ist weg. Dafür:`}}],['Nicht hineinsehen',L=>(Kl.heil(.08),{t:'Lieber nicht. Alle heilen 8 %.'})]],
['Ein verirrtes Junges','Es sucht seine Familie. Die Spur führt an den Gegnern vorbei.','tatze',['Nach Hause bringen',L=>(L.bon={ga:.75},{t:'Seine Familie hilft euch. Im nächsten Kampf machen die Gegner 25 % weniger Schaden.'})],['Weiterziehen',L=>({w:0})]],
['Sternschnuppe','Sie ist ganz in der Nähe eingeschlagen.','funke',['Hinlaufen',L=>(L.sw=(L.sw||0)+2,L.hp=L.hp.map(h=>Math.max(.1,h-.06)),{t:'Heiß, aber wertvoll! Die Beute am Ende wird größer.'})],['Etwas wünschen',L=>({w:Math.random()<.4?1:0})]]];
// ===== Regeln im Kampf =====
{const P=Fight.prototype,{mk:m0,lead:l0,dmg:d0,est:e0,add:a0,echo:c0,act:t0,wave:w0,raw:r0,item:i0}=P;
P.mk=function(c,side,i){if(Kl.an&&!this.o.kl){const X=this.o.kl=Kl.an;this.o.ecb=X.ecb;this.o.ulf=X.ulf;this.o.ul0=Math.min(100,X.ul0);this.o.itx=X.itx}const X=this.o.kl,u=m0.call(this,c,side,i);if(X&&!side&&X.hp!==1)u.max=u.hp=Math.round(u.max*X.hp);return u};
P.lead=function(s){l0.call(this,s);const X=this.o.kl;if(!X||s)return;const t=this.u.filter(u=>!u.side);for(const u of t){const n={...u.ld};for(const k in X.ld)n[k]=(typeof n[k]==='number'?n[k]:0)+X.ld[k];u.ld=n}};
P.wave=function(){w0.call(this);const X=this.o.kl;if(X&&X.sh)for(const u of this.al(0))u.sh=Math.max(u.sh,Math.round(u.max*X.sh))};
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);const X=this.o.kl;if(!X)return m;if(u.side)return m*X.ga;m*=X.atk*(this.klA===0?X.gr:this.klA===1?X.st:1)*(t.boss?X.bo:1);if(X.bunt)m*=1+X.bunt*(new Set(this.u.filter(q=>!q.side).map(q=>q.el)).size-1);return m};
P.act=function(u,i,t){const X=this.o.kl;if(!X||u.side)return t0.call(this,u,i,t);const A=u.ab[i];this.klA=i===0?0:A&&A.cd&&!A.ult?1:2;const r=t0.call(this,u,i,t);this.klA=2;if(A&&A.ult&&!u.dead){if(X.ur)u.ul=Math.max(u.ul,X.ur);if(X.uh&&!this.over)for(const q of this.al(0))this.heal(q,q.max*X.uh)}return r};
P.echo=function(u,t,Q){const X=this.o.kl;c0.call(this,u,t,Q);if(!X||u.side)return;if(X.ec2&&!this.over)c0.call(this,u,t,Q);if(X.ecu)this.lade(u,X.ecu/.62)};
P.add=function(u,t,k,n,ch,st){const X=this.o.kl,z=t.st.length,r=a0.call(this,u,t,k,n,ch,st);if(X&&!this.klS&&u&&!u.side&&t.side&&X.sp.includes(k)&&t.st.length>z){const q=this.al(1).filter(x=>x!==t);if(q.length){this.klS=1;a0.call(this,u,q[this.rnd()*q.length|0],k,n,1);this.klS=0}}return r};
P.fell_=0;const f0=P.fell;P.fell=function(t,u){const X=this.o.kl;if(X&&X.zl&&!t.side&&t.hp<=0&&!t.dead&&!t.zlu){t.zlu=1;t.hp=Math.max(1,Math.round(t.max*.12));this.E('band',{t});return}return f0.call(this,t,u)};
P.item=function(k,t,u){const X=this.o.kl;if(!X||X.its===1)return i0.call(this,k,t,u);const h=this.heal;this.heal=(q,v,...r)=>h.call(this,q,v*X.its,...r);const r=i0.call(this,k,t,u);delete this.heal;if(k==='holz'&&t){t.sh=Math.max(t.sh,Math.round(t.max*.12*X.its))}return r}}
const klBau=()=>{const L=S.kl&&S.kl.l;if(L&&L.k)LV[KLK]=Kl.bau(L.d,L.k);return!!(L&&L.k)};
{const s0=K.start;K.start=function(i,a){if(i!==KLK)return s0.call(this,i,a);const L=S.kl&&S.kl.l;if(!klBau())return;Kl.an=Kl.wirk(L);try{s0.call(this,i,a)}finally{Kl.an=null}if(!a){this.f.u.forEach(u=>{if(!u.side){u.hp=Math.max(1,Math.round(u.max*L.hp[u.i]))}})}for(const u of this.f.u)this.bar(u);this.bund();this.itb()};
const l0=loadSave;loadSave=async function(){const r=await l0();if(S.fk&&S.fk.i===KLK&&!klBau())S.fk=null;return r};
const f0=K.finish;K.finish=async function(win){if(this.i!==KLK)return f0.call(this,win);S.fk=null;const f=this.f,L=S.kl.l,x=L.k;this.btn(null);$('tags').innerHTML='';AU.mode=win?'sieg':'still';if(!win)AU.sfx('lose');
 for(const u of f.u)if(!u.side)L.hp[u.i]=u.dead?0:u.hp/u.max;L.bon=null;L.k=null;
 if(win){for(const u of f.al(0)){const b=Bild.g(u);if(b){Bild.rest(b);b.w.play('jubel',2.2)}}FX.confetti(0,2,1.5,90);L.g++;if(x.t==='s')L.sw=(L.sw||0)+1;L.p.push(x.j||0);L.i++;const X=Kl.wirk(L);L.hp=L.hp.map(h=>h<=0?.25:Math.min(1,h+.1+X.nh));if(x.t!=='G'){L.wahl=Kl.zieh(x.t==='B'?2:x.t==='s'?1:0);save();$('kerg').innerHTML=`<div class="erg"><h2>Sieg!</h2><p>${L.g} von ${KLN} Kämpfen geschafft.</p>${klTeam(L)}<div style="height:10px"></div>${B_('Karte aussuchen','klz','g f')}</div>`;return}}
 klEnde(win)};
const q0=ACT.raus;ACT.raus=function(){if(K.i===KLK&&K.on&&S.kl.l){const L=S.kl.l;L.hp=L.hp.map(h=>Math.max(.1,h-.1));L.k=null;S.fk=null;UI.closeM();save();ACT.klz();return}return q0.call(this)}}
const klEnde=win=>{const q=Kl.s(),L=q.l,B=Kl.beute(L,win),neu=Kl.neu(win?2:L.g>=5?1:0),erst=win&&L.d===q.f&&q.f<10||win&&L.d===10&&!q.x;let di=0;q.b=Math.max(q.b,win?KLN:L.g);if(win){q.n++;if(L.d===10)q.x=1;if(L.d===q.f&&q.f<10)q.f++;di=erst?diaG(4+Math.ceil(L.d/2),'',99):q.dd!==TAG()?diaG(2,'',99):0;q.dd=TAG();FX.confetti(0,2.4,0,140)}pfP(4+L.g*2+(win?16:0));q.l=null;save();const dH=L.d;
 $('kerg').innerHTML=`<div class="erg"><h2>${win?'Kartenlauf geschafft!':'Der Lauf ist zu Ende'}</h2><p>${win?`Schwierigkeit ${dH} bezwungen.${erst&&dH<10?` <b>Schwierigkeit ${dH+1} ist frei.</b>`:''}`:`${L.g} von ${KLN} Kämpfen gewonnen. Die Beute behältst du.`}</p>${Object.keys(B.o).length?mzH(B.o):''}${B.mu?`<p>+${nf(B.mu)} Münzen</p>`:''}${di?`<div class="fund"><i>${DIAI(38)}</i><b>+${di} Diamanten</b></div>`:''}${neu.length?`<p><b>Neue Karten für deine Läufe</b></p><div class="kln">${neu.map(k=>karH(k)).join('')}</div>`:''}${B.f<1?'<p><small>Ab dem vierten Lauf am Tag gibt es weniger Beute.</small></p>':''}<div class="row">${B_('Zur Basis','klh','w g')}${B_('Neuer Lauf','klz','g')}</div></div>`};
// ===== Seite =====
const karH=(k,a)=>{const c=KAR[k];return`<${a?`button data-a="${a}"`:'div'} class="kar s${c[2]}" style="--c:${KLF[c[2]]}"><i>${gi(c[3],a?46:30,'#fff')}</i><b>${c[0]}</b><small>${c[1]}</small><em>${KLS[c[2]]}</em></${a?'button':'div'}>`},
klTeam=L=>`<div class="klt">${L.t.map((k,i)=>`<div style="--e:${css(ELC[elOf(k)])}"><img src="${cT({...(S.k[k]||{}),k,l:KLL})}" alt=""><span><b style="width:${Math.round(L.hp[i]*100)}%;background:${L.hp[i]<.3?'#f0a020':'#4fd08a'}"></b></span><small>${Math.round(L.hp[i]*100)} %</small></div>`).join('')}</div>`,
KLT={k:['schwert','Kampf','#5f9bff'],s:['krallen','Harter Kampf, bessere Karten','#ff6a5a'],r:['plus','Rastplatz','#4fd08a'],u:['stern','Überraschung','#c08aff'],B:['fels','Der Wächter','#ff9a3a'],G:['krone','Der Herr des Weges','#ffc64a']};
const klKarte=L=>{const H=58,n=L.w.length,W=300,X=(q,j)=>W/2+(j-(q.length-1)/2)*86+Math.sin(L.sd%97+q[0].sd)*9,Y=i=>(n-1-i)*H+36;let s='',k='';for(let i=0;i<n;i++)L.w[i].forEach((x,j)=>{const x0=X(L.w[i],j),y=Y(i),da=i===L.i,weg=i<L.i&&L.p[i]===j;if(i<n-1)L.w[i+1].forEach((z,m)=>{const x1=X(L.w[i+1],m),g=weg&&(L.p[i+1]===m||i+1===L.i);s+=`<path d="M${x0} ${y}C${x0} ${y-30} ${x1} ${Y(i+1)+30} ${x1} ${Y(i+1)}" class="l ${g?'g':''}"/>`});const T=KLT[x.t],r=x.t==='G'?25:x.t==='B'?22:18;k+=`<g transform="translate(${x0} ${y})" class="${da?'da':weg?'weg':i<L.i?'zu':'vor'}" ${da?`data-a="klw:${j}" role="button" aria-label="${T[1]}"`:''}><circle r="${r+5}" class="h"/><circle r="${r}" fill="${T[2]}"/><svg x="${-r*.62}" y="${-r*.62}" width="${r*1.24}" height="${r*1.24}" viewBox="0 0 40 40">${gi(T[0],40,'#fff')}</svg></g>`});return`<svg class="klk" viewBox="0 0 ${W} ${n*H+20}">${s}${k}</svg>`};
Scr.klauf=()=>{const q=Kl.s(),L=q.l;let h='';
 if(!L){const d=UI.kd=clamp(UI.kd||q.f,1,q.f),T=(UI.kt||q.t||S.team).filter(k=>S.k[k]).slice(0,3);UI.kt=T;const P=own().filter(c=>KIT[c.k]&&!T.includes(c.k)).sort((a,b)=>b.l-a.l);
  h=`<div class="klo"><b>${q.n?`${q.n} ${q.n>1?'Läufe':'Lauf'} geschafft`:'Zehn Kämpfe, jeder Lauf anders'}</b><p>Nach jedem Kampf suchst du dir eine von drei Karten aus. Sie gelten nur für diesen Lauf. Verletzungen bleiben. Alle Monster kämpfen auf Level ${KLL}, auch kleine können also mit.</p></div>
  <h3>Schwierigkeit</h3><div class="kls">${Array.from({length:10},(_,i)=>`<button class="${i+1===d?'on':''}" ${i+1>q.f?'disabled':''} data-a="kld:${i+1}">${i+1}</button>`).join('')}</div>
  <h3>Dein Team</h3><div class="klt gr">${[0,1,2].map(i=>{const k=T[i];return k===undefined?'<div class="leer"><i>+</i></div>':`<button data-a="klm:${k}" style="--e:${css(ELC[elOf(k)])}"><img src="${cT({...S.k[k],l:KLL})}" alt=""><b>${nm(S.k[k])}</b><small>${elI(elOf(k))} ${KIT[k].r}</small></button>`}).join('')}</div>
  ${itReihe()}<div class="row stk">${B_('Karten ansehen','klka','w')}${B_('Loslaufen','kll','y g gross',T.length<3)}</div>
  <h3>Tippe an, wer mitkommt</h3><div class="dup klp">${P.map(c=>`<button data-a="klm:${c.k}" style="--e:${css(ELC[elOf(c.k)])}"><img ${spaet(spOf({...c,l:KLL}))} alt="">${elI(elOf(c.k))}<span>${nm(c)}</span></button>`).join('')}</div>`}
 else if(L.erg){const e=L.erg;h=`${klTeam(L)}<div class="c kle"><b>${e}</b></div><div class="row stk">${B_('Weiter','kly','y g gross')}</div>`}
 else if(L.wahl){h=`${klTeam(L)}<h3 class="mit">${L.wx||'Such dir eine Karte aus'}</h3><div class="kln gr">${L.wahl.map((k,i)=>karH(k,'klc:'+i)).join('')}</div><div class="row">${B_('Keine Karte, dafür 15 % heilen','klc:-1','w f')}</div>`}
 else if(L.ev!==undefined){const e=L.ev==='r'?['Rastplatz','Ein Feuer, weiches Moos, und niemand will kämpfen.','plus',['Ausruhen: alle heilen 40 %'],['Üben: eine Karte aussuchen']]:KLE[L.ev];h=`${klTeam(L)}<div class="c kle"><i>${gi(e[2],64,'#ffd98a')}</i><h2>${e[0]}</h2><p>${e[1]}</p></div>${B_(e[3][0],'klv:0','g f')}<div style="height:9px"></div>${B_(e[4][0],'klv:1','w f')}`}
 else{const R_=L.w[L.i],pr=R_.filter(x=>x.n).length;h=`${klTeam(L)}<div class="klc">${L.c.length?L.c.map(k=>`<button data-a="kli:${k}" style="--c:${KLF[KAR[k][2]]}" aria-label="${KAR[k][0]}">${gi(KAR[k][3],22,'#fff')}</button>`).join(''):'<small>Noch keine Karten. Nach dem ersten Kampf geht es los.</small>'}</div>
  <div class="klr">${R_.map((x,j)=>{const T=KLT[x.t],B=x.n?Kl.bau(L.d,x).w.at(-1):null;return`<button data-a="klw:${j}" style="--c:${T[2]}"><i>${gi(T[0],30,'#fff')}</i><span><b>${x.t==='k'?`Kampf ${x.n}`:T[1]}</b>${B?`<em>${B.map(c=>`<img ${spaet(spOf(c))} alt="">`).join('')}</em>`:`<small>${x.t==='r'?'Heilen oder üben':'Alles ist möglich'}</small>`}</span></button>`}).join('')}</div>
  <div class="klm_">${klKarte(L)}</div>${itReihe()}<div class="row">${B_('Lauf beenden','klx','w f')}</div>`}
 return{t:L?`Kartenlauf, Stufe ${L.d}`:'Kartenlauf',full:1,h}};
const klHof=()=>{UI.mode='hof';AU.mode='base';UI.cur=null;UI.hud()};
Object.assign(ACT,{klauf(){UI.kt=null;UI.kd=0;UI.open('klauf')},kld(d){UI.kd=+d;UI.re()},
 klm(k){k=+k;const T=UI.kt;if(T.includes(k))T.splice(T.indexOf(k),1);else if(T.length>2){UI.toast('Dein Team ist voll. Tippe oben ein Monster an, um es herauszunehmen.');return}else{const n=[...T,k];if(n.filter(q=>KIT[q].leg&&!istStern(q)).length>1||n.filter(istStern).length>1){UI.toast(istStern(k)?'Nur ein Sternenmonster pro Team.':'Nur ein legendäres Monster pro Team.');AU.sfx('no');return}T.push(k)}UI.re()},
 kll(){if((UI.kt||[]).length<3)return;Kl.los(UI.kd||1,UI.kt);AU.sfx('switch');UI.re(1)},
 klka(){const q=Kl.s();UI.modal(`<h2>Karten</h2><p>${Kl.zahl()} von ${KAL.length} gefunden. Neue bekommst du am Ende eines Laufs.</p><div class="kln al">${KAL.map(k=>q.k[k]?karH(k):'<div class="kar unb"><i>?</i></div>').join('')}</div>${B_('Weiter','ok','f')}`)},
 kli(k){UI.modal(`<div class="kln gr" style="grid-template-columns:1fr">${karH(k)}</div>${B_('Weiter','ok','f')}`)},
 klw(j){const L=S.kl.l;if(!L||L.wahl||L.ev!==undefined||L.erg)return;const x=L.w[L.i][+j];if(!x)return;if(x.n){L.k={...x,j:+j};save();fade(()=>{UI.close();K.start(KLK)});return}L.p.push(+j);L.i++;L.ev=x.t==='r'?'r':x.e;AU.sfx('tap');save();UI.re(1)},
 klv(a){const L=S.kl.l,e=L.ev;if(e===undefined)return;delete L.ev;let r;if(e==='r')r=+a?{w:0}:(Kl.heil(.4),AU.sfx('heal'),{t:'Gut geschlafen. Alle heilen 40 %.'});else r=KLE[e][3+ +a][1](L);if(r.t)L.erg=r.t;else{L.wahl=Kl.zieh(r.w);L.wx=r.x||''}save();UI.re(1)},
 kly(){delete S.kl.l.erg;save();UI.re(1)},
 klc(i){const L=S.kl.l;if(!L||!L.wahl)return;i=+i;if(i<0)Kl.heil(.15);else{L.c.push(L.wahl[i]);AU.sfx('caught')}L.wahl=null;L.wx='';save();UI.re(1)},
 klx(){UI.modal(`<h2>Lauf beenden?</h2><p>Du bekommst die Beute für ${S.kl.l.g} gewonnene Kämpfe. Danach ist dieser Lauf vorbei.</p><br><div class="row">${B_('Weiterlaufen','ok','g')}${B_('Beenden','klx2','r g')}</div>`)},
 klx2(){UI.closeM();const q=Kl.s(),L=q.l;if(!L)return;if(L.g){const B=Kl.beute(L,0),neu=Kl.neu(L.g>=5?1:0);UI.modal(`<h2>Deine Beute</h2>${Object.keys(B.o).length?mzH(B.o):''}<p>+${nf(B.mu)} Münzen</p>${neu.length?`<div class="kln">${neu.map(k=>karH(k)).join('')}</div>`:''}${B_('Weiter','ok','f')}`);q.b=Math.max(q.b,L.g)}q.l=null;save();UI.re(1)},
 klz(){fade(()=>{if(K.on)K.quit();klHof();UI.open('klauf')})},klh(){fade(()=>{if(K.on)K.quit();klHof()})}});
FREI.klauf=[12,'Kartenlauf','Zehn Kämpfe hintereinander, nach jedem eine Karte. Zu finden in der Basis unter Abenteuer.'];
{const h0=hubL;hubL=()=>{const L=h0();if(front()>=12&&own().length>2){const q=Kl.s(),j=L.findIndex(x=>x.k==='riss'),o={k:'klauf',n:'Kartenlauf',x:q.l?`Kampf ${Math.min(KLN,q.l.g+1)} von ${KLN}`:`Schwierigkeit ${q.f}`,g:'krone',c:'#ffb84a',z:q.l||!q.n?1:0};L.splice(j<0?Math.min(2,L.length):j,0,o)}return L}}

// ===== Lektionen und Hinweise =====
Object.assign(LEK,{
 klauf:{n:'Der Kartenlauf',g:'krone',x:'Zehn Kämpfe, jeder Lauf anders',da:()=>front()>=12&&own().length>2,z:()=>{UI.kt=null;UI.open('klauf')},l:()=>S.kl&&S.kl.l?[{t:'Du bist mitten in einem Lauf. Oben siehst du, <b>wie es deinem Team geht</b>. Verletzungen bleiben bis zum Ende.',z:'#sc .klt',w:1},{t:'Hier entscheidest du, <b>wohin es weitergeht</b>. Harte Kämpfe bringen bessere Karten.',z:'#sc .klr',w:'Alles klar'}]:[{t:'Im <b>Kartenlauf</b> machst du zehn Kämpfe hintereinander. Nach jedem suchst du dir <b>eine von drei Karten</b> aus.',z:'#sc .klo',w:1},{t:'Alle Monster kämpfen hier auf <b>demselben Level</b>. Du kannst also auch welche mitnehmen, die noch klein sind.',z:'#sc .klt',w:1},{t:'Schaffst du einen Lauf, wird die <b>nächste Schwierigkeit</b> frei. Zehn gibt es.',z:'#sc .kls',w:1},{t:'Du kannst jederzeit aufhören und <b>später weitermachen</b>. Der Lauf bleibt gespeichert.',w:'Los geht es'}]},
 itm:{n:'Items für den Kampf',g:'tropfen',x:'Eins mitnehmen, einmal pro Welle benutzen',da:()=>front()>=3,z:()=>UI.open('lv',Math.min(front(),NL-1)),l:()=>[{t:'Vor jedem Kampf nimmst du <b>ein Item</b> mit. Es wird nicht verbraucht.',z:'#sheet .itwz',w:1},{t:'Im Kampf kannst du es <b>einmal pro Welle</b> benutzen, ohne dass es einen Zug kostet. Neue Items findest du auf deiner Reise.',z:'#sheet .itwl',w:'Verstanden'}]}});
{const hin=(k,t,z)=>{if(S.seen[k])return 0;S.seen[k]=1;Lehr.q=[];Lehr.zeig({kampf:1,w:1,t,z});return 1},a0=K.ask;K.ask=function(u){const r=a0.call(this,u),f=this.f;if(this.i===UEK||f.o.du||S.set.auto||!Lehr.an()||Lehr.s||S.wins<2)return r;const E=f.ecs&&f.ecs[0];try{
 u.uz&&u.ul>=100&&hin('t_ult',`Die <b>Ultimate</b> von ${nm(u.c)} ist bereit! Sie ist die stärkste Attacke und lädt sich danach neu auf.`,`#kbt button[data-i="${u.uz}"]`)||
 f.alleB(0)&&hin('t_team','Alle Ultimates sind bereit. Du kannst sie einzeln nutzen oder <b>alle zusammen als Team-Attacke</b>.','#kteam')||
 E&&E.i!==u.i&&hin('t_echo',`Starke Attacken hinterlassen ein <b>Echo</b> ihres Elements. Egal, was ${nm(u.c)} jetzt macht: Das hier kommt dazu.`,'#kech')||
 itW()&&f.itn>0&&f.turns>2&&$('kitem')&&!$('kitem').classList.contains('hide')&&hin('t_item','Dein <b>Item</b>: einmal pro Welle, und es kostet keinen Zug.','#kitem')||
 u.uz&&u.ul<100&&hin('t_ulad','Der vierte Stein ist jetzt die <b>Ultimate</b>. Der goldene Ring zeigt, wie weit sie geladen ist. Deine bisherige vierte Attacke kannst du beim Monster auf Platz 2 oder 3 legen.',`#kbt button[data-i="${u.uz}"]`)}catch(e){console.warn('Hinweis',e)}return r}}
// ---- Einmalige Neuigkeit ----
{const h0=UI.hud;UI.hud=function(){h0.call(this);if(!G.ready||!S||S.seen.umb2||K.on||Kino.on||this.mq.length||this.cur||this.mode!=='hof'||S.aufN)return;if(S.wins<2){return}S.seen.umb2=1;save();setTimeout(()=>{if(K.on||Kino.on||this.cur||this.mq.length){S.seen.umb2=0;return}UI.modal(`<div class="gup"><h2>Kämpfe mit Ultimates</h2>${[['krone','Eine Ultimate für jedes Monster','Ab Level 30 der vierte Stein. Sind alle drei bereit, geht die Team-Attacke.'],['_spirale','Echos','Starke Attacken lassen ihr Element zurück. Das nächste Monster macht etwas daraus.'],['tropfen','Zehn kleine Items','Eins mitnehmen, einmal pro Welle benutzen.'],['stern','Kartenlauf',front()>=12?'Zehn Kämpfe, nach jedem eine neue Karte. In der Basis unter Abenteuer.':'Der neue Modus öffnet sich nach Kampf 12.']].map(([g,a,b])=>`<div class="c row">${gi(g,34,'#ffd25e')}<div class="g"><b>${a}</b><br><small>${b}</small></div></div>`).join('')}<p><small>Deine bisherige vierte Attacke ist nicht weg. Du kannst sie beim Monster auf Platz 2 oder 3 legen.</small></p>${B_('Auf dem Übungsplatz ausprobieren','umbue','f y')}<div style="height:8px"></div>${B_('Weiter','ok','f w')}</div>`)},900)}}
ACT.umbue=()=>{UI.closeM();UI.open('ueb')};
