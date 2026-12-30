'use strict';
// ===== Mara erklärt: geführter Start, erste Schritte, Neues zeigen, Übungsplatz =====
// S.tut: da = Einführung läuft, aus = Tipps ausgeschaltet, k = gezeigte Tipps, f = Merker, l = abgeholte Schritte, alt = von Hand eingeschaltet
const MARA=2,maraB=()=>{if(!FG['m'+MARA])Mensch(MARA);return figThumb('m'+MARA,{k:'x',size:512})},Lehr={s:null,q:[],ms:0,
 an(){return!!(S&&S.tut&&S.tut.da&&!S.tut.aus)},neu(){return!!(S&&S.tut&&S.tut.da&&!S.tut.alt)},
 hat(k){return S.tut&&S.tut.k[k]},merk(k){if(S.tut&&!S.tut.f[k]){S.tut.f[k]=1;save();if(G.ready)UI.hud()}},
 el(){let e=$('lehr');if(!e){e=document.createElement('div');e.id='lehr';e.className='hide';e.innerHTML='<i class="lri"></i><div class="lbl"><i class="bu kl"><img alt=""></i><div><b>Mara</b><p></p><div class="lkn"></div></div></div>';document.body.append(e)}return e},
 zeig(s){this.s=s;this.t0=performance.now();this.ms=0;this.roll=0;const e=this.el();e.querySelector('img').src=maraB();e.querySelector('p').innerHTML=s.t;e.querySelector('.lkn').innerHTML=`${s.w?B_(s.w===1?'Verstanden':s.w,'lehrw','y sm'):''}<button class="laus" data-a="${s.fuehr?'lehrx':'lehraus'}">${s.fuehr?'Führung beenden':'Keine Tipps mehr'}</button>`;AU.sfx('open');this.tick()},
 weg(){this.s=null;this.q=[];const e=$('lehr');if(e)e.classList.add('hide')},
 weiter(){const s=this.s;if(!s)return;if(s.k&&S.tut){S.tut.k[s.k]=1;save()}this.s=null;if(s.f)s.f();if(this.s)return;if(this.q.length)this.zeig(this.q.shift());else this.weg()},
 fuehr(L){this.weg();this.q=L.map(s=>({...s,fuehr:1}));this.zeig(this.q.shift())},
 ort(s){if(!s.z)return null;let z=typeof s.z==='function'?s.z():s.z;if(!z)return 0;if(Array.isArray(z))return z;if(typeof z==='string')z=[...document.querySelectorAll(z)].find(e=>e.offsetParent!==null||getComputedStyle(e).position==='fixed');if(!z)return 0;const r=z.getBoundingClientRect();if(!r.width)return 0;
  if(!this.roll){this.roll=1;const sc=z.closest('#sc');if(sc&&(r.bottom>innerHeight-20||r.top<sc.getBoundingClientRect().top)){z.scrollIntoView({block:'center'});return this.ort(s)}}return[r.left-6,r.top-6,r.width+12,r.height+12]},
 tick(){const s=this.s;if(!s)return;const e=this.el();if(s.ok&&s.ok()){this.weiter();return}if(s.kampf&&(!K.on||!K.res)){if(S.tut&&s.k){S.tut.k[s.k]=1;save()}this.weg();return}
  if(!s.kampf&&K.on||UI.mode!=='kampf'&&s.kampf){this.weg();return}const zu=!$('modal').classList.contains('hide')||Kino.on||$('fade').classList.contains('on')||$('kkarte').classList.contains('on')||!!$('ziel').innerHTML;
  const r=zu?null:this.ort(s);if(r===0){this.ms+=1;e.classList.add('hide');if(this.ms>150)this.weg();return}if(zu){e.classList.add('hide');return}this.ms=0;e.classList.remove('hide');const R_=e.firstChild,b=e.querySelector('.lbl'),H=innerHeight,h=b.offsetHeight;R_.style.display=r?'':'none';let y;
  if(r){R_.style.cssText=`transform:translate(${r[0]}px,${r[1]}px);width:${r[2]}px;height:${r[3]}px`;R_.classList.toggle('rund',!!r[4]);const u=r[1]+r[3]+14,o=r[1]-h-14;y=r[1]+r[3]/2<H*.5?(u+h<H-10?u:o):(o>54?o:u);y=clamp(y,54,H-h-12)}else y=H*(s.y||(s.kampf?.44:.6))-h/2;
  b.style.transform=`translate(-50%,${Math.round(y)}px)`}
};
{const st0=step;step=function(dt,real){st0(dt,real);Lehr.tick()}}
Object.assign(ACT,{
 lehrw(){Lehr.weiter()},lehrx(){Lehr.weg()},
 lehraus(){UI.modal(`<h2>Tipps ausschalten?</h2><p>Mara erklärt dann im Kampf nichts mehr. In den Einstellungen schaltest du die Tipps wieder an.</p><br><div class="row">${B_('Weiter erklären','ok','g')}${B_('Ausschalten','lehraus2','w g')}</div>`)},
 lehraus2(){UI.closeM();Lehr.weg();if(S.tut)S.tut.aus=1;save();if(UI.cur)UI.re();UI.hud()},
 lehran(){if(!S.tut)S.tut=tutNeu(S.wins?1:0);else{S.tut.aus=0;S.tut.k={};if(S.wins)S.tut.kz=S.wins}save();UI.toast('Mara erklärt dir die nächsten Kämpfe noch einmal.');UI.re();UI.hud()},
 allein(){UI.closeM();if(S.tut)S.tut.aus=1;save();ACT.lv(0)}
});
const tutNeu=alt=>({da:1,aus:0,alt:alt?1:0,k:{},f:{},l:{}});
// ---- Begrüßung und „Neu:“-Fenster ----
const NEUZ={},neuK=t=>Object.keys(NEUZ).find(k=>FREI[k]&&FREI[k][1]===t);
{const m0=UI.modal;UI.modal=function(h){
 if(h.startsWith('<h2>Eternal</h2>')){if(!S.tut&&!S.wins)S.tut=tutNeu();h=`<h2>Willkommen im Wald</h2><div class="lwi"><i class="bu"><img src="${maraB()}" alt=""></i><p>Ich bin <b>Mara</b> und trainiere hier die Monster. Diese drei wollen mit dir losziehen:</p></div><div class="grid tri">${S.team.map(k=>`<div class="t"><img class="p" src="${cThumb(k)}"><span class="n">${SP[k].name}</span><small>${KIT[k].r}</small></div>`).join('')}</div><p><small>Der Fuchs greift an, die Kröte schützt, die Qualle heilt. In den ersten Kämpfen zeige ich dir, wie alles geht.</small></p><br>${B_('Zum ersten Kampf','erst','f')}<div style="height:8px"></div>${B_('Ich kenne mich aus','allein','w f')}`}
 else{const m=/^<h2>Neu: ([^<]+)<\/h2>/.exec(h),k=m&&neuK(m[1]);if(k&&!h.includes('zeigneu')){const i=h.lastIndexOf('<button');h=h.slice(0,h.indexOf('<br>',h.indexOf('</p>'))>0?h.indexOf('<br>',h.indexOf('</p>')):i)+`<br>${B_('Zeig es mir','zeigneu:'+k,'y f')}<div style="height:8px"></div>${B_('Später','ok','w f')}`}}
 return m0.call(this,h)}}
ACT.erst=()=>{UI.closeM();ACT.lv(0);if(Lehr.an())Lehr.fuehr([{t:'Vorher siehst du immer, <b>wer dich erwartet</b>. Die Leiste oben vergleicht eure Stärke. Los geht es!',z:'#sc [data-a="fight:0"],#sheet [data-a="fight:0"]'}])};
// ---- Neues einmal zeigen ----
const heim=f=>{UI.close();while(UI.mq.length)UI.closeM();const los=()=>{if(K.on)K.quit();UI.mode='hof';AU.mode='base';$('tags').innerHTML='';UI.hud();setTimeout(f,60)};if(K.on||UI.mode!=='hof')fade(los);else los()},
 krZ=(tab,t,z,w)=>()=>{const k=(w&&S.team.find(k=>w(S.k[k])))||S.team[0];UI.open('kr',k);const L=[{t:`Bei jeder Kreatur findest du unten diese Kachel. <b>Tippe sie an.</b>`,z:`#sc [data-a="tab:${tab}"]`,ok:()=>UI.tab===tab}];L.push({t,z,w:'Alles klar'});Lehr.fuehr(L)},
 siegelZ=(a,t,scr)=>()=>{if(a!=='open:titan'&&UI.mode==='hof'&&front()>4)UI.open('hub');Lehr.fuehr([{t,z:`#sc [data-a="${a}"],#hud [data-a="${a}"],#dock [data-a="${a}"]`,ok:()=>!!UI.cur&&UI.cur[0]!=='hub'&&(!scr||UI.cur[0]===scr)}])};
Object.assign(NEUZ,{
 talent:krZ('tal','Hier verteilst du die Punkte. Mit <b>Automatisch verteilen</b> suche ich passend zur Rolle aus. Umverteilen kostet nichts.','#sc [data-a^="tip:"],#sc [data-a^="tal:"]',c=>talP(c)>talU(c)),
 lehr:krZ('ab','Hier stehen alle Attacken. Diese <b>Lehrattacke</b> kann es lernen. Tippe sie an, bring sie bei und leg sie auf einen freien Platz.',()=>{const k=UI.cur&&UI.cur[1],q=Object.keys(LE).find(q=>S.le[q]&&kannL(+k,q));return q?`#sc [data-a="abw:${q}"]`:'#sc [data-a^="abw:"]'},c=>Object.keys(LE).some(q=>S.le[q]&&kannL(c.k,q))),
 amu:krZ('it','Hier legst du <b>Amulette</b> an. Zwei mit demselben Zeichen wirken zusammen noch stärker.','#sc [data-a^="open:amu"]'),
 stein:krZ('it','Hier setzt du <b>Attackensteine</b> ein. Jeder Stein gibt einer Attacke etwas dazu.','#sc [data-a^="open:stw"]'),
 relikt:krZ('it','Jede Kreatur trägt <b>ein Relikt</b>. Es verändert, wie sie kämpft.','#sc [data-a^="open:relw"]'),
 freund:krZ('fr','Hier kannst du sie <b>streicheln und füttern</b>. Gute Freunde kämpfen besser.','#sc [data-a]:not(.zur)'),
 heute:siegelZ('heute','Hier warten jeden Tag <b>drei kleine Aufgaben</b>. Tippe das Siegel an.','heute'),
 jagd:siegelZ('jagdS','Hier geht es zur <b>Bossjagd</b>. Du bestimmst selbst, wessen Splitter du bekommst.'),
 woche:siegelZ('woche','Hier startest du die Etappen vom <b>Wochenfest</b>.'),
 freunde:siegelZ('freunde','Hier tauschst du <b>Codes mit Freunden</b> und kämpfst gegen ihr Team.'),
 reise:siegelZ('reise','Hier schickst du drei freie Monster <b>auf Reisen</b>.'),
 saison:siegelZ('saison','Der Riss führt zur <b>Saison</b>. Tippe ihn an.'),
 titan:siegelZ('open:titan','Hier unten findest du die <b>Titanen</b>.','titan')});
ACT.zeigneu=k=>heim(()=>{try{NEUZ[k]()}catch(e){console.warn('Zeigen',e)}});
// ---- Tipps im Kampf: i = ab welchem Kampf, w = passt es gerade? Liefert den Ort ---
const kS=j=>()=>`#kbt button[data-i="${j}"]`,kG=u=>()=>{if(!u||u.dead)return 0;const p=K.pos(u,.6);if(!p)return 0;const r=u.boss?84:54;return[p[0]-r,p[1]-r,r*2,r*2,1]},
 abI=(u,p)=>u.ab.findIndex((A,j)=>!u.cd[j]&&p(A)),hatO=(A,k)=>A.o.some(x=>x[0]===k),lebt=()=>K.f.al(1),frei1=()=>K.f.targets(K.au,K.au.ab[0]);
const TIPS=[
 {k:'an',i:0,w:u=>({t:`<b>${nm(u.c)}</b> ist dran. Tippe auf den leuchtenden Stein, um anzugreifen.`,z:kS(0)})},
 {k:'ziel',i:0,w:u=>{const b=frei1().find(q=>q!==K.tg);return b&&{t:'Du entscheidest, wen es trifft. <b>Tippe auf diesen Gegner</b>, dann ist er dein Ziel.',z:kG(b),ok:()=>K.tg===b,f(){Lehr.zeig({kampf:1,t:'Genau. Der rote Kreis zeigt dein Ziel. Jetzt <b>greif an</b>.',z:kS(0)})}}}},
 {k:'halt',i:0,w:u=>{const j=abI(u,A=>A.cd);return j>0&&{t:`Neugierig, was <b>${u.ab[j].n}</b> kann? <b>Halte den Stein gedrückt.</b> Dann siehst du vorher, was passiert.`,z:kS(j)}}},
 {k:'heil',i:0,w:u=>{const j=abI(u,A=>hatO(A,'heal')&&A.tg!=='foe'),v=K.f.al(0).reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a);return j>=0&&v.hp<v.max*.75&&{t:`${nm(v.c)} hat schon etwas abbekommen. <b>${u.ab[j].n}</b> heilt dein Team.`,z:kS(j)}}},
 {k:'elem',i:1,w:u=>{const b=frei1().find(q=>elF(u.el,q.el)>1);if(b&&K.tg===b){const o=frei1().find(q=>q!==b);if(o)K.tg=o;else return}return b&&{t:`${elI(u.el)} <b>${u.el}</b> schlägt ${elI(b.el)} <b>${b.el}</b>. Triffst du im Vorteil, richtest du 30 % mehr an. Wähle diesen Gegner.`,z:kG(b),ok:()=>K.tg===b,f(){Lehr.zeig({kampf:1,t:'Sehr gut. Die Zeichen für das Element stehen über jedem Lebensbalken.',z:kS(0)})}}}},
 {k:'komb',i:1,w:u=>{let b=null;const j=u.ab.findIndex((A,j)=>{if(u.cd[j])return false;const l=K.f.targets(u,A);b=A.tg==='foe'?l.find(q=>reif(K.f,u,A,[q])):null;return A.tg==='foe'?!!b:!!reif(K.f,u,A,l)});if(j<0)return;if(b)K.tg=b;return{t:`Dieser Stein <b>leuchtet golden</b>. ${hatO(u.ab[j],'dmg')&&u.ab[j].o.some(x=>x[2]&&x[2].det)?'Das Ziel brennt, und „'+u.ab[j].n+'“ sprengt den Brand für viel mehr Schaden.':'Seine Kombination ist gerade bereit und trifft viel härter.'}`,z:kS(j)}}},
 {k:'zust',i:1,w:u=>{const b=K.f.u.find(q=>!q.dead&&q.side&&q.st.length);return b&&{w:1,t:`Die kleinen Zeichen am Lebensbalken sind <b>Zustände</b>. Hier: <b>${ST[b.st[0].k][0]}</b>. ${ST[b.st[0].k][3]}`,z:()=>`#kb${b.id}`}}},
 {k:'folge',i:2,w:()=>({w:1,t:'Hier oben steht, <b>wer als Nächstes dran ist</b>. Links ist jetzt. Schnelle Monster kommen öfter an die Reihe.',z:'#kord'})},
 {k:'gefahr',i:2,w:()=>{const b=frei1().filter(q=>KIT[q.c.k].r==='Angreifer')[0];return b&&lebt().length>1&&(K.tg!==b||(K.tg=lebt().find(q=>q!==b)))&&{t:`<b>${nm(b.c)}</b> ist ein Angreifer und macht am meisten Schaden. Schalte ihn zuerst aus.`,z:kG(b),ok:()=>K.tg===b,f(){Lehr.zeig({kampf:1,t:'Gutes Auge. Jetzt drauf!',z:kS(0)})}}}},
 {k:'pause',i:2,w:u=>{const j=u.cd.findIndex(c=>c>0);return j>0&&{w:1,t:'Starke Steine brauchen danach eine <b>Pause</b>. Die Zahl zeigt, wie viele Züge noch fehlen.',z:kS(j)}}},
 {k:'spott',i:3,w:()=>{const b=lebt().find(q=>K.f.has(q,'spott'));return b&&lebt().length>1&&{w:1,t:`<b>${nm(b.c)}</b> hat <b>Spott</b>: Einzelne Angriffe müssen auf ihn gehen. Steine, die <b>alle</b> treffen, kommen an ihm vorbei.`,z:kG(b)}}},
 {k:'schild',i:3,w:u=>{const j=abI(u,A=>hatO(A,'shield')&&A.tg==='allies');return j>=0&&{t:`<b>${u.ab[j].n}</b> gibt allen einen Schild. Er fängt Schaden ab, bevor das Leben sinkt. Gut, wenn gleich viele Gegner dran sind.`,z:kS(j)}}},
 {k:'bund',i:3,w:u=>K.f.alleB(0)&&{t:'Alle Ultimates sind bereit! Du kannst sie zusammen als <b>Team-Attacke</b> auslösen. Tippe den Stern an.',z:'#kteam'}},
 {k:'lad',i:4,w:()=>{const b=lebt().find(q=>q.la);return b&&{t:`<b>${nm(b.c)}</b> holt zu einem Großangriff aus. Triff ihn hart genug, <b>bevor sein Balken voll ausbricht</b>, dann bricht er ab und ist schutzlos.`,z:kG(b),w:1}}}
];
const tippe=u=>{if(!K.on||S.set.auto||K.i===UEK)return;const L=LV[K.i];if(!L||L.team)return;const alt=S.tut.alt||S.tut.kz;if(!alt&&(K.i>7&&K.i<900||K.i>=900))return;const n=alt?99:K.i;for(const T of TIPS){if(T.i>n||S.tut.k[T.k])continue;let r=null;try{r=T.w(u)}catch(e){console.warn('Tipp',T.k,e)}if(r){Lehr.q=[];K.msg(`<img src="${cT(u.c)}"><b>${nm(u.c)}</b> ist dran`);Lehr.zeig({kampf:1,k:T.k,...r});return}}};
{const a0=K.ask;K.ask=function(u){const f=this.f;if(this.i===UEK&&f.over)return Promise.resolve(f.ai(u));const r=a0.call(this,u);if(this.i===UEK){S.fk=null;Ueb.frage(u)}else if(Lehr.an())tippe(u);return r};
const g0=K.go;K.go=function(c){const s=Lehr.s;if(s&&s.kampf){if(s.k&&S.tut)S.tut.k[s.k]=1;Lehr.weg()}return g0.call(this,c)};
const q0=K.quit;K.quit=function(){Lehr.weg();const e=$('uebz');if(e)e.remove();if(this.i===UEK&&Ueb.auto!==undefined){S.set.auto=Ueb.auto;Ueb.auto=undefined}return q0.call(this)}}
// ---- Keine Feste, solange der erste Kampf noch nicht geschafft ist ----
{const p0=Tr.plan;Tr.plan=function(){const p=p0.call(this);if(Lehr.neu()&&front()<2)p.t=FDAU+1;return p}}
// ===== Erste Schritte =====
const bauZ=k=>()=>{UI.open('geb',k);Lehr.fuehr([{t:`${BLD[k].x} <b>Bau es hier.</b>`,z:`#sc [data-a="bau:${k}"]`,ok:()=>S.b[k]||S.bt&&S.bt.k===k}])},lvZ=i=>()=>{ACT.lv(i);Lehr.fuehr([{t:'Hier geht es in den Kampf. Tausche dein Team vorher, wenn du magst.',z:`#sheet [data-a="fight:${i}"]`}])};
const SCHR=[
 {k:'sieg',n:'Gewinne deinen ersten Kampf',ok:()=>S.wins>0,r:{muenze:60},z:()=>lvZ(0)()},
 {k:'train',n:'Baue den Trainingsplatz',ab:1,ok:()=>S.b.train>0,r:{muenze:80},z:bauZ('train')},
 {k:'lager',n:'Baue die Schatzkammer',ab:1,ok:()=>S.b.lager>0,r:{muenze:80,erz:15},z:bauZ('lager')},
 {k:'ueben',n:'Schick ein Monster zum Training',ab:1,ok:()=>S.tut.f.ueben||S.train.length>0,r:{muenze:80},wart:()=>!S.b.train&&'Erst den Trainingsplatz bauen',z:()=>{UI.open('geb','train');Lehr.fuehr([{t:'Tippe ein Monster an, dann trainiert es. <b>Kämpfen darf es trotzdem.</b> Es sammelt Erfahrung, auch wenn du nicht spielst.',z:'#sc [data-a^="tr:"]',ok:()=>S.train.length}])}},
 {k:'staerk',n:'Verbessere ein Monster',ab:1,ok:()=>S.tut.f.staerk,r:{erz:30},z:()=>{UI.open('kr',S.team.find(k=>canUp(S.k[k]))??S.team[0]);Lehr.fuehr([{t:'<b>Alles verbessern</b> nutzt deine Rohstoffe so gut wie möglich. Darunter kannst du auch einzeln wählen.',z:'#sc [data-a^="alles:"],#sc [data-a^="tip:"]',ok:()=>S.tut.f.staerk}])}},
 {k:'team',n:'Ändere dein Team',ab:1,ok:()=>S.tut.f.team||S.team.some(k=>![0,24,30].includes(k)),r:{muenze:120},wart:()=>own().length<4&&'Fange erst ein viertes Monster',z:()=>{UI.open('team');Lehr.fuehr([{t:'Hier stellst du dein Team um. Gut ist meistens: <b>ein Angreifer, ein Beschützer, ein Heiler</b>.',z:'#sc [data-a="tbe:1"]',ok:()=>S.tut.f.tbe},{t:'Zieh oder tippe ein anderes Monster an, um es einzuwechseln.',w:'Alles klar',z:0,y:.27}])}},
 {k:'schmiede',n:'Baue die Schmiede',ab:2,ok:()=>S.b.schmiede>0,r:{erz:40},z:bauZ('schmiede')},
 {k:'fest',n:'Feiere bei einem Dorffest mit',ab:2,ok:()=>S.tut.f.fest,r:{muenze:150},z:()=>{if(Tr.F){heim(()=>Lehr.fuehr([{t:'Gerade läuft ein Fest! <b>Feiere mit.</b>',z:'#festk',ok:()=>S.tut.f.fest}]));return}UI.open('dorf');Lehr.fuehr([{t:'Feste beginnen alle paar Minuten von selbst. Du kannst auch gleich <b>selbst eins ausrufen</b>.',z:'#sc [data-a^="festan:"]',ok:()=>!UI.cur},{t:'Und jetzt <b>mitfeiern</b>! Dreimal am Tag gibt es dafür Geschenke.',z:'#festk',ok:()=>S.tut.f.fest}])}},
 {k:'buch',n:'Schau ins Monsterbuch',ab:2,ok:()=>S.tut.f.buch,r:{wissen:10},z:()=>{UI.close();Lehr.fuehr([{t:'Im <b>Monsterbuch</b> steht, welche Monster es gibt und wo du sie findest.',z:'#dock [data-a="open:buch"]',ok:()=>S.tut.f.buch}])}},
 {k:'uebung',n:'Schaffe eine Übung auf dem Übungsplatz',ab:2,ok:()=>Object.keys(S.ue||{}).length>0,r:{wissen:15},z:()=>{UI.open('ueb');Lehr.fuehr([{t:'Hier probierst du in Ruhe aus, wie Kämpfe funktionieren. <b>Verlieren kostet nichts.</b>',z:'#sc [data-a^="uebl:"]'}])}},
 {k:'labor',n:'Baue das Forschungslabor',ab:3,ok:()=>S.b.labor>0,r:{wissen:20,erz:30},z:bauZ('labor')},
 {k:'boss',n:'Besiege den Mooskoloss',ab:4,ok:()=>front()>4,r:{muenze:400,erz:80},z:()=>lvZ(Math.min(4,front()))()}];
const schrF=s=>!!(S.tut.l[s.k]||s.ok()),schrDa=()=>Lehr.neu()&&!S.tut.fertig&&S.wins>0,schrO=()=>SCHR.filter(s=>!S.tut.l[s.k]&&s.ok()).length;
const HAKEN='<svg class="shk" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#6fd35a"/><path d="M9 17l5 5 10-11" fill="none" stroke="#11142f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
Scr.schritte=()=>{const n=SCHR.filter(s=>S.tut.l[s.k]).length;return{t:'Erste Schritte',full:1,h:`<div class="spr lsp"><i class="bu"><img src="${maraB()}" alt=""></i><span><b>Mara, Trainerin</b>${n===SCHR.length?'Du kannst jetzt alles, was man am Anfang wissen muss.':'Such dir aus, was du als Nächstes lernen willst. Ich zeige dir den Weg.'}</span></div><div class="bar go"><b style="width:${n/SCHR.length*100}%"></b></div><p><small>${n} von ${SCHR.length} geschafft. Wer alle schafft, bekommt ein Geschenk für das Dorf.</small></p>${SCHR.map((s,i)=>{const ab=S.tut.l[s.k],f=schrF(s),zu=(s.ab||0)>front(),w=!f&&!zu&&s.wart&&s.wart();return`<div class="c schr ${ab?'fertig':f?'da':zu?'zu':''}">${ab?HAKEN:`<i class="snr">${i+1}</i>`}<div class="g"><b>${s.n}</b>${ab?'':zu?`<br><small>Nach Kampf ${s.ab}</small>`:w?`<br><small>${w}</small>`:lootH(s.r)}</div>${ab||zu||w?'':f?B_('Abholen','schra:'+i,'y sm'):B_('Zeig es mir','schrz:'+i,'sm')}</div>`}).join('')}`}};
Object.assign(ACT,{
 schrz(i){const s=SCHR[+i];if(UI.mode!=='hof'&&!['sieg','boss'].includes(s.k))heim(()=>s.z());else{UI.close();s.z()}},
 schra(i){const s=SCHR[+i];if(S.tut.l[s.k]||!s.ok())return;S.tut.l[s.k]=1;gain(s.r);AU.sfx('coin');UI.toast(Object.entries(s.r).map(([k,v])=>`+${v} ${RES[k]}`).join(', '));
  if(SCHR.every(s=>S.tut.l[s.k])&&!S.tut.fertig){S.tut.fertig=1;const r={muenze:800,erz:150,wissen:40};gain(r);S.dorf.v.bogen=(S.dorf.v.bogen||0)+1;AU.sfx('evo');FX.confetti(0,2,4,160);UI.modal(`<h2>Alle Schritte geschafft!</h2><img class="big" src="${dekoB('bogen')}" alt=""><p>Mara schenkt dir einen <b>Rosenbogen</b>. Du findest ihn beim Umbau im Lager.</p>${lootH(r)}<p><small>Zum Üben kannst du jederzeit auf den Übungsplatz.</small></p>${B_('Danke, Mara!','ok','f y')}`)}
  UI.re();UI.hud();save()}});
// Merker setzen, wenn etwas zum ersten Mal passiert
for(const[a,k]of[['alles','staerk'],['tip','staerk'],['lvup','staerk'],['ab','staerk'],['gr','staerk'],['tal','staerk'],['tr','ueben'],['tbe','tbe']])if(ACT[a]){const f0=ACT[a];ACT[a]=function(...x){const v=JSON.stringify([S.res,S.train]),r=f0.apply(this,x);if(a==='tbe'&&+x[0]||a==='tal'||v!==JSON.stringify([S.res,S.train]))Lehr.merk(k);return r}}
{const f0=ACT.festhin;ACT.festhin=function(){const l=Tr.F&&festS().l.length,r=f0.apply(this,arguments);if(Tr.F&&festS().l.length>l||Tr.F&&Tr.F.k==='rennen')Lehr.merk('fest');return r}
const o0=UI.open;UI.open=function(n,...a){const r=o0.call(this,n,...a);if(n==='buch')Lehr.merk('buch');return r}
const h0=UI.hud;UI.hud=function(){h0.call(this);if(!G.ready||!S)return;let e=$('ersp');const an=schrDa()&&this.mode!=='kampf';if(!an){if(e)e.classList.add('hide');return}if(!e){e=document.createElement('button');e.id='ersp';e.dataset.a='open:schritte';$('hud').append(e)}e.classList.remove('hide');if(S.team.some(k=>![0,24,30].includes(k)))S.tut.f.team=1;const n=SCHR.filter(s=>S.tut.l[s.k]).length,o=schrO(),h=`<i class="bu kl"><img src="${maraB()}" alt=""></i><span><b>Erste Schritte</b><small>${o?`${o} ${o>1?'Belohnungen':'Belohnung'} abholen`:`${n} von ${SCHR.length}`}</small></span>${o?`<i class="dot">${o}</i>`:''}`;if(e._h!==h)e.innerHTML=e._h=h;e.classList.toggle('tief',this.mode==='hof'&&front()>=4);e.classList.toggle('krt',this.mode==='karte'&&front()>=4);
 if(Lehr.an()&&!S.tut.k.schr&&!this.cur&&!this.mq.length&&!K.on&&!Kino.on&&!Lehr.s)Lehr.zeig({k:'schr',t:'Das war stark! Hier stehen deine <b>ersten Schritte</b>. Bei jedem zeige ich dir den Weg, und es gibt etwas dafür.',z:'#ersp',ok:()=>!!UI.cur})}}
// ===== Übungsplatz =====
const UEK=1390,uE=(k,l,mu=3,atk=.45)=>E(k,l,{mu,ma:atk/mu});
const UEB=[
 {n:'Elemente',d:'Jedes Element ist gegen andere stark.',z:'Triff im Vorteil',m:4,g:'flamme',team:[[0,12],[24,12],[63,12]],w:[uE(18,12),uE(51,12),uE(30,12)],o:0,
  ev:e=>e.k==='dmg'&&!e.u.side&&e.e>1,hi:u=>{const b=frei1().find(q=>elF(u.el,q.el)>1);return b&&K.tg!==b&&{t:`${elI(u.el)} <b>${u.el}</b> ist stark gegen ${elI(b.el)} <b>${b.el}</b>.`,z:kG(b),ok:()=>K.tg===b}}},
 {n:'Tempo',d:'Wer schneller ist, kommt öfter dran.',z:'Raube Gegnern Tempo',m:4,g:'_wind',team:[[72,12],[42,12],[30,12]],w:[uE(63,12),uE(168,12)],o:5,
  ev:e=>e.k==='tempo'&&e.t.side&&e.v<0,hi:u=>{const j=abI(u,A=>A.o.some(x=>x[0]==='tempo'&&x[1]<0));return j>=0&&{t:'Dieser Stein schiebt Gegner nach hinten. <b>Halte ihn</b> und schau dabei auf die Reihe oben.',z:kS(j)}}},
 {n:'Brand sprengen',d:'Einer legt Brand, der andere sprengt ihn.',z:'Sprenge Brand',m:2,g:'funke',team:[[0,12],[18,12],[24,12]],w:[uE(51,12,4),uE(42,12,4)],o:1,
  ev:e=>e.k==='det',hi:u=>{const d=u.ab.findIndex(A=>A.o.some(x=>x[2]&&x[2].det)),b=lebt().find(q=>K.f.has(q,'brand'));if(d>=0&&!u.cd[d]&&b&&K.f.targets(u,u.ab[0]).includes(b)){K.tg=b;return{t:'Das Ziel brennt. Jetzt <b>sprengen</b>!',z:kS(d)}}const j=abI(u,A=>A.o.some(x=>x[0]==='st'&&x[1]==='brand'));return!b&&j>=0&&{t:'Lege zuerst <b>Brand</b>.',z:kS(j)}}},
 {n:'Nass und Blitz',d:'Blitze springen auf alle nassen Gegner über.',z:'Löse Überschlag aus',m:2,g:'blitz',team:[[63,12],[306,12],[24,12]],w:[uE(300,12,4),uE(18,12,4),uE(51,12,4)],o:14,
  ev:e=>e.k==='komb'&&e.n==='Überschlag',hi:u=>{const b=frei1().find(q=>K.f.has(q,'nass'));if(u.el==='Blitz'){if(!b)return;K.tg=b;return{t:'Dein Ziel ist <b>nass</b>. Jetzt der <b>Blitz</b>!',z:kS(0)}};const j=abI(u,A=>A.o.some(x=>x[0]==='st'&&x[1]==='nass'));return j>=0&&{t:'Dieser Stein macht Gegner <b>nass</b>.',z:kS(j)}}},
 {n:'Schilde',d:'Ein Schild fängt Schaden ab, bevor das Leben sinkt.',z:'Fange Treffer mit Schilden ab',m:4,g:'schild',team:[[24,12],[162,12],[0,12]],w:[uE(63,12,4,.8),uE(168,12,4,.8),uE(0,12,4,.8)],o:3,
  ev:e=>e.k==='dmg'&&!e.t.side&&e.b>0,hi:u=>{const j=abI(u,A=>hatO(A,'shield')&&A.cd)>=0?abI(u,A=>hatO(A,'shield')&&A.cd):abI(u,A=>hatO(A,'shield'));return j>=0&&{t:'Mit diesem Stein gibst du einen <b>Schild</b>.',z:kS(j)}}},
 {n:'Reinigen',d:'Gift frisst Leben. Mancher Heiler wäscht es weg.',z:'Entferne schlechte Effekte',m:3,g:'tropfen',team:[[30,12],[24,12],[162,12]],w:[uE(177,12,4),uE(18,12,4)],o:8,
  ev:e=>e.k==='clean'&&!e.t.side&&e.s!=='gut',hi:u=>{const s=K.f.al(0).some(q=>q.st.some(x=>!ST[x.k][1])),j=abI(u,A=>hatO(A,'clean'));return s&&j>=0&&{t:'Dein Team hat <b>schlechte Effekte</b>. Dieser Stein nimmt sie weg.',z:kS(j)}}},
 {n:'Großangriff brechen',d:'Bosse holen aus, bevor sie hart zuschlagen.',z:'Brich den Großangriff',m:1,g:'krone',team:[[0,15],[63,15],[24,15]],w:[E(42,14,{boss:3.2,batk:.55})],o:4,bm:1,
  ev:e=>e.k==='brech',hi:()=>{const b=lebt().find(q=>q.la);return b?{t:'Er lädt auf! Jetzt mit den <b>stärksten Steinen</b> auf ihn, bis der Balken leer ist.',z:kG(b)}:{t:'Spar dir starke Steine auf. <b>Gleich holt er aus.</b>',z:kS(0)}}},
 {n:'Team-Attacke',d:'Sind alle drei Ultimates bereit, schlägt das ganze Team zusammen zu.',z:'Mach eine Team-Attacke',m:1,g:'schwert',team:[[0,32],[63,32],[24,32]],w:[uE(42,30,5),uE(51,30,5)],o:2,ul:100,
  ev:e=>e.k==='team',hi:u=>K.f.alleB(0)&&{t:'Alle drei Punkte leuchten: Jedes Monster hat seine Ultimate bereit. <b>Tippe den Stern an!</b>',z:'#kteam'}},
 {n:'Ultimate',d:'Die stärkste Attacke jedes Monsters. Sie lädt sich im Kampf auf.',z:'Löse Ultimates aus',m:2,g:'krone',team:[[0,32],[63,32],[24,32]],w:[uE(42,30,5),uE(51,30,5),uE(18,30,4)],o:4,ul:72,
  ev:e=>e.k==='ult',hi:u=>u.ul>=100?{t:'Der goldene Ring ist voll. <b>Zeit für die Ultimate!</b>',z:kS(u.uz)}:{t:'Der goldene Ring zeigt, wie weit die <b>Ultimate</b> geladen ist. Er füllt sich beim Angreifen, beim Einstecken und durch Echos.',z:kS(u.uz)}},
 {n:'Echo',d:'Starke Attacken hinterlassen ihr Element. Das nächste Monster nimmt es auf.',z:'Nimm Echos auf',m:3,g:'_spirale',team:[[0,14],[24,14],[30,14]],w:[uE(42,13,5),uE(51,13,5)],o:3,
  ev:e=>e.k==='ecn',hi:u=>{const E=K.f.ecs&&K.f.ecs[0];if(E&&E.i!==u.i)return{t:`Hier wartet ein <b>${E.el}-Echo</b>. Was es bewirkt, hängt von der Rolle ab. Jede Attacke von <b>${nm(u.c)}</b> nimmt es mit.`,z:'#kech'};const j=abI(u,A=>A.cd&&!A.ult);return!E&&j>=0&&{t:'Ein Stein mit <b>Pause</b> hinterlässt ein Echo für das nächste Monster.',z:kS(j)}}},
 {n:'Items',d:'Ein kleines Item für den Kampf, einmal pro Welle. Es kostet keinen Zug.',z:'Benutze dein Item',m:2,g:'tropfen',team:[[0,12],[24,12],[63,12]],w:[uE(51,12,2.4),uE(18,12,2.4)],w2:[uE(42,12,3)],o:1,itz:'wetz',
  ev:e=>e.k==='item',hi:u=>K.f.itn>0&&{t:'Das ist dein <b>Item</b>. Tippe es an und dann ein Monster. Der Zug geht danach ganz normal weiter.',z:'#kitem'}}];
const Ueb={i:0,z:0,hn:0,auto:undefined,
 los(i){const U=UEB[i];this.i=i;this.z=0;this.hn={};this.akt=null;if(this.auto===undefined)this.auto=S.set.auto;S.set.auto=0;LV[UEK]={n:'Übung: '+U.n,d:U.d,tip:U.d,w:[U.w.map(c=>({...c})),...(U.w2?[U.w2.map(c=>({...c}))]:[])],t:99,team:U.team,r:{},o:U.o,...(U.bm?{bm:{...BOSSG[1],k:1,gr:1}}:{})};K.start(UEK);const f=K.f;if(U.ul){for(const u of f.u)if(!u.side)u.ul=U.ul;f.sync();K.bund()}if(U.itz){f.o.itz=U.itz;f.itn=1}if(U.bm){const b=f.u.find(u=>u.boss);if(b)b.lc=3}this.stand()},
 stand(){const U=UEB[this.i];let e=$('uebz');if(!e){e=document.createElement('div');e.id='uebz';$('bat').append(e)}e.innerHTML=`<b>${U.z}</b><span>${Array.from({length:U.m},(_,i)=>`<i class="${i<this.z?'on':''}"></i>`).join('')}</span>`},
 zaehl(ev){const U=UEB[this.i],a=this.z;for(const e of ev)if(U.ev(e))this.z=Math.min(U.m,this.z+1);return this.z>a},
 frage(u){const U=UEB[this.i],n=U.hi(u);if(!n)return;const id=u.id+n.t;if((this.hn[id]||0)>2)return;this.hn[id]=(this.hn[id]||0)+1;Lehr.q=[];Lehr.zeig({kampf:1,...n});const x=$('lehr').querySelector('.laus');if(x)x.remove()},
 ende(win){const U=UEB[this.i],ok=this.z>=U.m,neu=ok&&!(S.ue||{})[this.i],r={muenze:100,wissen:12};S.fk=null;K.btn(null);$('tags').innerHTML='';Lehr.weg();if(neu){(S.ue=S.ue||{})[this.i]=1;gain(r)}const alle=neu&&Object.keys(S.ue).length===UEB.length;if(alle)S.staub+=100;save();AU.mode=ok?'sieg':'still';AU.sfx(ok?'caught':'lose');if(ok){for(const u of K.f.al(0)){const b=Bild.g(u);if(b){Bild.rest(b);b.w.play('jubel',2.2)}}FX.confetti(0,2,1.5,90)}
  const nx=UEB.findIndex((_,j)=>j!==this.i&&!(S.ue||{})[j]);$('kerg').innerHTML=`<div class="erg"><h2>${ok?'Geschafft!':'Fast!'}</h2><p>${ok?U.d:`Das Ziel war: ${U.z} (${this.z} von ${U.m}). Versuch es gleich noch einmal, es kostet nichts.`}</p>${neu?lootH(r):''}${alle?`<div class="fund"><i>${stars([1],38)}</i><b>Alle Übungen geschafft: +100 Sternenstaub</b></div>`:''}<div class="row">${B_('Zum Übungsplatz','uebz','w g')}${ok&&nx>=0?B_('Nächste Übung','uebl:'+nx,'g'):B_('Noch einmal','uebl:'+this.i,'g')}</div></div>`}};
{const p0=K.play;K.play=async function(ev){if(this.i!==UEK||!this.on)return p0.call(this,ev);const f=this.f,n=Ueb.zaehl(ev);await p0.call(this,ev);if(this.f!==f)return;if(n){Ueb.stand();AU.sfx('level');const e=$('uebz');if(e)e.animate([{transform:'translateX(-50%) scale(1.14)'},{transform:'translateX(-50%) scale(1)'}],360)}if(Ueb.z>=UEB[Ueb.i].m&&!f.over)f.over='win'};
const f0=K.finish;K.finish=function(w){if(this.i===UEK){Ueb.ende(w);return Promise.resolve()}return f0.call(this,w)}}
Scr.ueb=()=>{const D=S.ue||{},n=Object.keys(D).length;return{t:'Übungsplatz',full:1,h:`<p class="tipz">Kurze Übungen mit geliehenen Monstern. Verlieren kostet nichts, und du kannst jede so oft machen, wie du willst. Beim ersten Mal gibt es eine kleine Belohnung.</p><p><small>${n} von ${UEB.length} geschafft${n<UEB.length?'. Für alle zusammen gibt es 100 Sternenstaub':''}.</small></p>${UEB.map((U,i)=>`<button class="c row uebk" data-a="uebl:${i}"><svg viewBox="-30 -30 60 60">${symb(U.g,'#fff')}</svg><div class="g"><b>${U.n}</b><small>${U.d}</small><small class="uzi">Ziel: ${U.z}${U.m>1?`, ${U.m}-mal`:''}</small></div>${D[i]?HAKEN:'<span class="grt">Start</span>'}</button>`).join('')}${B_('Alles nachlesen','open:hilfe','w f')}`}};
Object.assign(ACT,{uebl(i){fade(()=>{if(K.on)K.quit();UI.close();Ueb.los(+i)})},uebz(){fade(()=>{K.quit();UI.mode='hof';AU.mode='base';UI.hud();UI.open('ueb')})}});
{const r0=ACT.raus;ACT.raus=function(){if(K.i===UEK&&K.on){UI.closeM();ACT.uebz();return}return r0.apply(this,arguments)}
const g0=Scr.geb;Scr.geb=k=>{const r=g0(k);if(k==='train')r.h+=`<h3>Selbst üben</h3><button class="b y f" data-a="open:ueb">Zum Übungsplatz</button>`;return r};
const h0=Scr.hilfe;Scr.hilfe=()=>{const r=h0();r.h=B_('Lieber ausprobieren: Übungsplatz','open:ueb','y f')+'<div style="height:10px"></div>'+r.h;return r};
const m0=Scr.mehr;Scr.mehr=()=>{const r=m0(),a='<button class="b u f" data-a="open:hilfe"',an=Lehr.an();r.h=r.h.replace(a,`<div class="c"><div class="kv" style="align-items:center"><b>Maras Tipps im Kampf</b>${B_(an?'Aus':'An',an?'lehraus2':'lehran',an?'w sm':'y sm')}</div><p><small>${an?'Mara erklärt dir gerade, was neu ist.':'Schalte sie an, wenn du die Erklärungen noch einmal sehen willst.'}</small></p>${B_('Übungsplatz','open:ueb','w f')}</div>`+a);return r}}

// Die Texte nennen jetzt die Kacheln, die es wirklich gibt
FREI.talent[2]=FREI.talent[2].replace('unter „Aufbau“','unter „Talente“');FREI.lehr[2]=FREI.lehr[2].replace('„Fähigkeiten“','„Attacken“');FREI.amu[2]=FREI.amu[2].replace('unter „Aufbau“','unter „Items“');
