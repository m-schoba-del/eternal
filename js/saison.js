'use strict';
// ===== Saisonen (ohne Grafik): Kalyx, drei Fronten, Male, Gegenstücke von der Anderen Seite =====
// ---- Gegenstücke: dieselben Monster, wie sie drüben geworden sind ----
const FLF=[
[510,0,'Eis',['Reiffuchs','Frostläufer','Scherbenwolf'],['Reifbiss','Zerspringen','Glasfrost'],{brand:'frost'},{1:['Stark gegen Frost','Starker Schaden, 60 % mehr gegen Ziele mit Frost.',[['dmg',130,{per:['frost',.6]}]]]},{n:'Scherbenjagd',t:'Zersplittert Frost, schneller',x:'Schwerer Schaden. Frost zersplittert und trifft die Nachbarn. Tempo +20.',cd:4,tg:'foe',o:[['dmg',146,{split:1}],['tempo',20,'s']]}],
[513,24,'Feuer',['Glutkröte','Kohlenpanzer','Vulkaninsel'],['Schlackenstoß','Aschewall','Kraterbrecher'],{},{},{n:'Glutwall',t:'Schild und Konter für alle',x:'Das ganze Team bekommt einen Schild und 1 Zug Konter.',cd:5,tg:'allies',o:[['shield',14,'a'],['st','konter',1,1,'a']]}],
[516,30,'Schatten',['Nachtquallinchen','Schattenschirm','Finstermond'],['Schattenperle','Dunkle Flut','Mondfinster'],{},{},{n:'Schwarzer Mond',t:'Heilsperre für alle Gegner',x:'Trifft alle Gegner, sie können 2 Züge nicht geheilt werden. Dein Team heilt sich um 9 %.',cd:5,tg:'foes',o:[['dmg',50],['st','sperre',2,1],['heal',9,'a']]}],
[519,51,'Blitz',['Britzelhase','Funkenhase','Gewitterhase'],['Blitzkick','Windhose','Funkenpracht'],{},{},{n:'Zeitsprung',t:'Pausen kürzer, alle schneller',x:'Die Pausen des ganzen Teams werden 1 Zug kürzer, dazu Tempo +18.',cd:5,tg:'allies',o:[['cd',-1,'a'],['tempo',18,'a']]}],
[522,63,'Schatten',['Mitternachtspfote','Schattenmähne','Nachtlöwe'],['Schattenkralle','Nachtschlag','Dreifacher Schatten'],{},{},{n:'Mähne der Nacht',t:'Alle Gegner, oft Schwäche',x:'Trifft alle Gegner, 60 % Chance auf Schwäche für 2 Züge.',cd:5,tg:'foes',o:[['dmg',86],['st','schwach',2,.6]]}],
[525,42,'Eis',['Reifling','Frostborke','Winterriese'],['Eiswurzel','Raureifhaut','Frostgriff'],{},{},{n:'Winterschlag',t:'Betäubt Gebremste, Schild',x:'Schwerer Schaden. Ein gebremstes Ziel wird 1 Zug betäubt. Dazu ein eigener Schild.',cd:4,tg:'foe',o:[['if','frost',['st','stun',1,.8]],['dmg',138],['shield',14,'s']]}],
[528,168,'Licht',['Morgenkatze','Lichtpfote','Tagjäger'],['Lichtbiss','Aufblitzen','Helle Jagd'],{},{},{n:'Blendender Sprung',t:'Erst schutzlos, dann hart',x:'Das Ziel wird 1 Zug schutzlos, dann folgt ein schwerer Treffer.',cd:4,tg:'foe',o:[['st','schutzlos',1,1],['dmg',132]]}],
[531,162,'Schatten',['Irrlichtchen','Dämmergeist','Dunkelwächter'],['Dunkelstrahl','Schattenflügel','Rückruf'],{},{},{n:'Stilles Geleit',t:'Heilt und schützt einen',x:'Heilt eine Kreatur um 24 %, entfernt zwei schlechte Effekte und gibt ihr einen Schild.',cd:4,tg:'ally',o:[['clean',2,'t'],['heal',24,'t'],['shield',18,'t']]}],
[534,318,'Feuer',['Glutrobbe','Schlackenrobbe','Lavawalross'],['Glutball','Glutbrecher','Funkenrutsche'],{frost:'brand'},{1:['Sprengt Brand','Schwerer Schaden. Sprengt jeden Brand am Ziel für je 40 % mehr Schaden.',[['dmg',140,{det:.4}]]]},{n:'Lavarutsche',t:'Alle Gegner, oft Brand',x:'Trifft alle Gegner, 80 % Chance auf Brand. Er selbst wird 1 Zug stark.',cd:5,tg:'foes',o:[['dmg',74],['st','brand',2,.8],['st','stark',1,1,'s']]}],
[537,327,'Wasser',['Quellfunke','Brandungsdrache','Tiefseedrache'],['Wasserkralle','Flutatem','Sturztauchen'],{brand:'nass'},{1:['Alle Gegner, oft nass','Ein Wasserstrahl fegt über alle Gegner, 60 % Chance auf Nässe für 2 Züge.',[['dmg',98],['st','nass',2,.6]]]},{n:'Sturzflut',t:'Alle nass, dann Schaden',x:'Macht alle Gegner nass und trifft sie hart.',cd:5,tg:'foes',o:[['st','nass',2,1],['dmg',112]]}],
[540,390,'Natur',['Blattfohlen','Waldross','Wurzelpegasus'],['Dornhorn','Blätterlicht','Wurzelbrücke'],{},{},{n:'Wurzelsegen',t:'Heilt alle, Regeneration',x:'Heilt alle um 13 % und gibt 2 Züge Regeneration.',cd:5,tg:'allies',o:[['heal',13,'a'],['st','regen',2,1,'a']]}],
[543,432,'Blitz',['Surrling','Stromflügler','Blitzkaiser'],['Stromklinge','Funkenregen','Sturzblitz'],{frost:'nass'},{},{n:'Gewitterprisma',t:'Fünf Blitze',x:'Fünf Blitze treffen zufällige Gegner, jeder kann nasse Ziele überspringen.',cd:4,tg:'rnd',n3:5,o:[['dmg',56]]}]];
const FLW={brand:'Brand',frost:'Frost',nass:'Nässe'},FLB={};
const flBau=FLL=>{const um=(o,M)=>o.map(x=>{x=x.map(v=>v&&typeof v==='object'&&!Array.isArray(v)?{...v}:v);if(x[0]==='st'||x[0]==='if')x[1]=M[x[1]]||x[1];const g=x.find(v=>v&&v.sure);if(g)g.sure=g.sure.map(k=>M[k]||k);return x}),tx=(s,M)=>{for(const k in M)s=s.split(FLW[k]).join(FLW[M[k]]);return s};
for(const[k,b,el,N,A,M,X,neu]of FLL){N.forEach((n,st)=>SP[k+st]={id:k+st,name:n,el,st,fam:k});const B=KIT[b];FLB[k]=b;
 KIT[k]={r:B.r,l:B.l,flm:b,geh:1,a:[...B.a.slice(0,3).map((a,i)=>{const z=X[i],o=z?z[2]:um(a.o,M),u={...a.u[1]};if(z)u.cd!==undefined||(u.cd=a.cd-1),delete u.o;else if(u.o)u.o=um(u.o,M);const U=z?'Abklingzeit 1 Zug kürzer':tx(a.u[0],M);return{...a,n:A[i],t:z?z[0]:tx(a.t,M),x:z?z[1]:tx(a.x,M),o,u:[U,u]}}),{...neu,u:['Abklingzeit 1 Zug kürzer',{cd:neu.cd-1}]}]};ALLE.push(k)}};flBau(FLF);
// ---- Kalyx, wenn er besiegt ist: klein, neugierig, auf deiner Seite ----
['Kalyx','Kalyx','Kalyx'].forEach((n,st)=>SP[546+st]={id:546+st,name:n,el:'Natur',st,fam:546});
KIT[546]={r:'Störer',leg:'kalyx',geh:1,sai:1,l:['Lernt dich kennen','Trifft ein Element dein Team, wirkt dasselbe Element beim nächsten Treffer 30 % schwächer. Alle haben 5 % mehr Leben.',{anp:.3,hp:.05}],a:[
 {n:'Glasranke',t:'Schaden, oft schutzlos',x:'Schaden und 40 % Chance auf schutzlos für 2 Züge.',cd:0,tg:'foe',o:[['dmg',112],['st','schutzlos',2,.4]],u:['Chance 65 % statt 40 %',{o:[['dmg',112],['st','schutzlos',2,.65]]}]},
 {n:'Splitterblüte',t:'Alle Gegner, gute Effekte weg',x:'Trifft alle Gegner und entfernt ihre guten Effekte.',cd:4,tg:'foes',o:[['strip','t'],['dmg',88]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
 {n:'Spiegelbild',t:'Schild für alle, ein Freund wird stark',x:'Das Team bekommt einen Schild, der stärkste Mitstreiter wird 2 Züge stark und bekommt Fokus.',cd:5,tg:'allies',o:[['shield',13,'a'],['st','stark',2,1,'b'],['st','fokus',2,1,'b']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
 {n:'Tausend Scherben',t:'Sieben zufällige Treffer',x:'Sieben Scherben treffen zufällige Gegner. Mehr Schaden gegen Schutzlose.',cd:5,tg:'rnd',n3:7,o:[['dmg',50,{per:['schutzlos',.35]}]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]};ALLE.push(546);
// ---- Der Boss: vier Gestalten, gebaut wie Titanen ----
const SAT0=TIT.length;
TIT.push(
{id:'sa1',k:5070,sa:1,n:'Kalyx, die Knospe',tt:'Etwas schläft im Glas',el:'Natur',mat:'Splitter',g:'blatt',x:'Eine Knospe, hoch wie ein Haus. Sie atmet.',tp:'Sie schützt sich mit Schilden. Gift und Brand gehen hindurch.',bm:{n:'Wurzelglas',el:'natur',p:92,s:'schwach',sc:.7,r:.02,k:8},pn:['Linke Ranke','Rechte Ranke']},
{id:'sa2',k:5080,sa:1,n:'Kalyx, die Blüte',tt:'Jetzt sieht sie dich',el:'Licht',mat:'Splitter',g:'sonne',x:'Sie hat sich geöffnet. In der Mitte ist ein Gesicht. Es übt noch, wie man lächelt.',tp:'Sie blendet und stiehlt Tempo. Schnelle Monster und Reinigung helfen.',bm:{n:'Erster Blick',el:'licht',p:95,s:'schutzlos',sc:.7,r:.02,k:8},pn:['Linker Blütenarm','Rechter Blütenarm']},
{id:'sa3',k:5090,sa:1,n:'Kalyx, der Schwarm',tt:'Tausend Scherben, ein Gedanke',el:'Blitz',mat:'Splitter',g:'blitz',x:'Du hast sie zerbrochen. Leider mag sie das.',tp:'Der Schwarm verteilt sich. Angriffe auf alle treffen ihn später viel besser.',bm:{n:'Scherbensturm',el:'blitz',p:96,s:'frost',sc:.8,r:.02,k:8},pn:['Linker Scherbenflügel','Rechter Scherbenflügel']},
{id:'sa4',k:5100,sa:1,n:'Kalyx, das Spiegelbild',tt:'So hättest du sein können',el:'Schatten',mat:'Splitter',g:'mond',x:'Sie hat gelernt, wie du kämpfst. Jetzt zeigt sie es dir.',tp:'Sie merkt sich jedes Element sofort. Wechsle ab.',bm:{n:'Alles auf einmal',el:'schatten',p:100,s:'schwach',sc:.8,weg:1,r:.02,k:8},pn:['Linke Spiegelhand','Rechte Spiegelhand']});
TPH.push(['Die Knospe platzt auf','Bei jedem zweiten Zug von ihr regnet es Scherben auf dein ganzes Team.','Heilung für alle ist jetzt wichtiger als ein Schild.'],
['Volle Blüte','Wer sie angreift, bekommt ein Zehntel des Schadens zurück.','Heile deine Angreifer oder lass Gift und Brand für dich arbeiten.'],
['Zersplittert','Einzelne Ziele trifft man kaum: 40 % weniger Schaden. Angriffe auf alle richten 45 % mehr an.','Hol deine Monster, die alle Gegner treffen.'],
['Sie lernt','Jeder Treffer macht sie gegen dieses Element härter, bis zu 48 %. Ein anderes Element setzt es zurück.','Greif abwechselnd mit verschiedenen Elementen an.']);
{const D=(p,...r)=>['dmg',p,...r],s=(k,n,c=1,w)=>w?['st',k,n,c,w]:['st',k,n,c],A=(n,x,cd,tg,o,ex={})=>({n,x,cd,tg,o,...ex}),K_={
5070:['Beschützer',['Glasschale','Titan',{dick:.1}],[A('Rankenhieb','Schwerer Schlag auf ein Ziel.',0,'foe',[D(116)]),A('Wurzelbeben','Trifft alle und bremst sie.',4,'foes',[D(64),['tempo',-15,'t']]),A('Verpuppen','Schild für sich und die Ranken.',5,'self',[['shield',2,'a'],s('stark',2,1,'s')])]],
5071:['Störer',['Ranke','',{}],[A('Peitschen','Schaden, manchmal Gift.',0,'foe',[D(80),s('gift',3,.5)]),A('Umschlingen','Senkt Tempo stark.',4,'foe',[D(84),['tempo',-35,'t']])]],
5072:['Angreifer',['Ranke','',{}],[A('Peitschen','Schaden an einem Ziel.',0,'foe',[D(84)]),A('Dornenregen','Trifft alle.',4,'foes',[D(48)])]],
5080:['Unterstützer',['Offener Kelch','Titan',{badl:.12}],[A('Lichtblick','Schaden, oft schutzlos.',0,'foe',[D(112),s('schutzlos',1,.4)]),A('Blütenstaub','Trifft alle und schwächt sie.',4,'foes',[D(62),s('schwach',2,.6)]),A('Erstes Lied','Riesiger Schaden an einem Ziel.',5,'foe',[D(166)])]],
5081:['Störer',['Arm','',{}],[A('Pollenschlag','Schaden, senkt Tempo.',0,'foe',[D(76),['tempo',-12,'t']]),A('Duft','Nimmt allen gute Effekte.',5,'foes',[['strip','t'],D(40)])]],
5082:['Angreifer',['Arm','',{}],[A('Pollenschlag','Schaden an einem Ziel.',0,'foe',[D(86)]),A('Blütenwirbel','Drei zufällige Treffer.',4,'rnd',[D(50)],{n3:3})]],
5090:['Angreifer',['Schwarmsinn','Titan',{spd:.1}],[A('Scherbenstoß','Schaden an einem Ziel.',0,'foe',[D(110)]),A('Hagel','Fünf Scherben treffen zufällig.',4,'rnd',[D(58)],{n3:5}),A('Klirren','Trifft alle, manchmal Frost.',5,'foes',[D(70),s('frost',2,.5)])]],
5091:['Störer',['Flügel','',{spd:.1}],[A('Schnitt','Schaden, manchmal Frost.',0,'foe',[D(76),s('frost',2,.4)]),A('Zerkratzen','Trifft alle.',4,'foes',[D(48)])]],
5092:['Angreifer',['Flügel','',{spd:.1}],[A('Schnitt','Schaden an einem Ziel.',0,'foe',[D(86)]),A('Glaslanze','Schwerer Treffer.',4,'foe',[D(124)])]],
5100:['Angreifer',['Dein Spiegelbild','Titan',{wut:.012}],[A('Dein eigener Schlag','Schaden an einem Ziel.',0,'foe',[D(118)]),A('Verkehrte Welt','Nimmt gute Effekte, trifft alle.',4,'foes',[['strip','t'],D(74)]),A('Was hättest du getan?','Riesiger Schaden, verhindert Heilung.',5,'foe',[D(174),s('sperre',2)])]],
5101:['Störer',['Hand','',{}],[A('Griff durchs Glas','Schaden, manchmal schwach.',0,'foe',[D(82),s('schwach',2,.4)]),A('Entreißen','Stiehlt gute Effekte.',4,'foe',[['raub'],D(82)])]],
5102:['Angreifer',['Hand','',{}],[A('Griff durchs Glas','Schaden an einem Ziel.',0,'foe',[D(90)]),A('Scherbenkreis','Trifft alle.',4,'foes',[D(54)])]]};
for(const k in K_){const[r,l,a]=K_[k],T=titV(+k);KIT[k]=TKK(r,l,a);SP[k]={id:+k,name:k%10?T.pn[k%10-1]:T.n,el:T.el,st:0,fam:+k}}}
// ---- Kämpfe bauen ----
const SAH=1302,SAG=1303,SAN=1304,SATAG=28,SAZ=28,SAV=3,SAMU=[1,1.1,1.2,1.32];
const saAdd=(n,l,r)=>1+(r-1)*.22;
// Lebensvorrat je Gestalt, Angriffsstärke; r = Runde
const saiBau=(g,l,r)=>{const t=SAT0+g,T=TIT[t],q=saAdd(g,l,r),h=SAHP[g]*q,a=SAAT[g]*(1+(r-1)*.1);return{n:T.n,d:T.x,tip:T.tp,w:[[titG(T.k,l,{boss:h,batk:a}),titG(T.k+1,l,{mu:1.5,ma:a*.55,teil:1,s:[1]}),titG(T.k+2,l,{mu:1.5,ma:a*.55,teil:2,s:[1]})]],t:99,halt:SAZ,b:2,kap:0,o:typeof SORT==='undefined'?0:SORT+g,tit:r,tt:t,sa:1,bm:{...T.bm,gr:2,p:T.bm.p*.78},r:{muenze:Math.round(l*l*l*.34),erz:Math.round(l*l*l*.07),wissen:l*2}}};
const SAHP=[29,41,40,43],SAAT=[1.5,1.52,1.5,1.55];
const saNeb=(a,l,r,g,tag)=>{const z=saat(tag*31+a*7+g*3+11),pool=[...FLF.map(f=>f[0])],W=[],mu=(a?SAMN:SAMT)*(1+(r-1)*.08)*(1+g*.035);for(let w=0;w<2;w++){const o=[];while(o.length<(w?3:2)){const k=pool[z()*pool.length|0];if(o.some(c=>c.k===k)||W.some(q=>q.some(c=>c.k===k)&&pool.length>6&&z()<.7))continue;o.push(titG(k,Math.max(1,l+(w?0:-1)),{mu,s:l>=30?[1,2,3]:[1,2]}))}W.push(o)}
 if(a)W[1][0]=titG(W[1][0].k,l+1,{boss:1.55,batk:mu,s:l>=30?[1,2,3]:[1,2]});const r_=l*l*l;return{n:a?'Das Nest':'Das Tor',d:a?'Hier wachsen ihre Ranken. Zerstörst du das Nest, steht Kalyx heute allein da.':'Solange du das Tor hältst, kommt nur ein Teil ihrer Kraft herüber.',tip:a?'Ein großer Wächter passt auf das Nest auf. Brich seine Schilde.':'Zwei Wellen. Es sind Monster, wie du sie kennst, nur drüben aufgewachsen.',w:W,t:46,b:0,kap:0,o:typeof SORT==='undefined'?0:SORT+4+a,sa:2+a,r:{muenze:Math.round(r_*.3),erz:Math.round(r_*.06),wissen:l*2}}};
const SAMT=.9,SAMN=.8;
// ---- Anpassung: gegen die Elemente, die du oft benutzt, wird sie härter ----
const ANPS=.14,ANPM=4;
// ---- Male: ein Zeichen, eine neue Regel, ein Haken ----
const MALQ=['Blass','Hell','Rein'],pz_=v=>String(Math.round(v*1000)/10).replace('.',',')+' %';
const MALE={
doppel:{n:'Doppelgänger',g:'spirale7',c:0x7affe0,v:[.5,.7,.9],x:v=>`Die erste Attacke mit Pause trifft gleich noch einmal mit ${pz_(v)} der Kraft.`,h:'Dafür dauert ihre Pause 2 Züge länger.'},
zeit:{n:'Geliehene Zeit',g:'uhr6',c:0xffd86a,v:[1,2,3],x:v=>`Überlebt einmal je Kampf einen tödlichen Treffer.`,h:'Fällt danach aber sicher.',z:v=>`Bleibt noch ${v} ${v>1?'eigene Züge':'eigenen Zug'}.`},
spiegel:{n:'Spiegelherz',g:'herz',c:0xff6ad0,v:[.9,1.2,1.6],x:v=>`Jede Heilung wird zu Schaden am schwächsten Gegner, ${Math.round(v*100)} % davon.`,h:'Es selbst wird nicht mehr geheilt.'},
glas:{n:'Glashaut',g:'_flocke',c:0xa8e8ff,v:[.18,.26,.35],x:v=>`Richtet ${pz_(v)} mehr Schaden an.`,h:'Nimmt selbst 20 % mehr Schaden.'},
hall:{n:'Nachhall',g:'welle',c:0x8a9aff,v:[.22,.3,.4],x:v=>`Jeder Treffer hallt nach: ${pz_(v)} des Schadens kommen, sobald das Ziel dran ist.`,h:'Der erste Treffer ist 10 % schwächer.'},
hunger:{n:'Hunger',g:'biss',c:0xff5a5a,v:[.3,.42,.55],x:v=>`Besiegt es einen Gegner, heilt es sich um ${pz_(v)} und bekommt Tempo +35.`,h:'Verliert jeden Zug 3 % Leben.'},
stille:{n:'Stille',g:'mond',c:0x9a86c8,v:[1,1,1],x:()=>'Schlechte Effekte prallen immer ab.',h:'Gute Effekte leider auch.',z:(v,r)=>`Dazu ${[4,8,12][r]} % mehr Leben.`},
wurzel:{n:'Verwurzelt',g:'_wurzel',c:0x6ad06a,v:[.16,.22,.3],x:v=>`Nimmt ${pz_(v)} weniger Schaden.`,h:'Ist 15 % langsamer.'},
rausch:{n:'Rausch',g:'flamme',c:0xffa03a,v:[.045,.06,.08],x:v=>`Wird mit jedem eigenen Zug ${pz_(v)} stärker, bis zu sechsmal.`,h:'Nimmt dabei jedes Mal 3 % mehr Schaden.'},
tausch:{n:'Tauschherz',g:'schild',c:0x6ab0ff,v:[.5,.62,.75],x:v=>`Beginnt jeden Kampf mit einem Schild von ${pz_(v)} des Lebens.`,h:'Startet dafür mit nur 65 % Leben.'}};
const malV=m=>MALE[m.id].v[m.r],malX=m=>{const M=MALE[m.id];return M.x(malV(m))+(M.z?' '+M.z(malV(m),m.r):'')};
{const s0=statsOf;statsOf=c=>{const s=s0(c),m=c.mal;if(!m||!MALE[m.id])return s;const x={...s.x};x['m_'+m.id]=malV(m);const o={...s,x};if(m.id==='wurzel')o.spd=Math.round(s.spd*8.5)/10;if(m.id==='stille')o.hp=Math.round(s.hp*[1.04,1.08,1.12][m.r]);return o};
const p0=power;power=c=>c.mal?Math.round(p0(c)*(1.03+.02*c.mal.r)):p0(c)}
{const P=Fight.prototype,{est:e0,dmg:d0,heal:h0,add:a0,fell:f0,next:n0,end:z0,act:c0,wave:w0,raw:r0}=P,B=f=>f.o.sa===1&&f.u.find(q=>q.side&&q.boss&&!q.dead),ix=b=>((b.c.k-5000)/10|0)-7;
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);const x=u.s.x,y=t.s.x;if(x.m_glas)m*=1+x.m_glas;if(y.m_glas)m*=1.2;if(x.m_hall)m*=.9;if(y.m_wurzel)m*=1-y.m_wurzel;if(x.m_rausch)m*=1+x.m_rausch*(u.ra||0);if(y.m_rausch)m*=1+.03*(t.ra||0);if(t.ld.anp&&t.le===u.el)m*=1-t.ld.anp;
 const S=this.o.sa===1&&this.o.san;if(S&&t.side){m*=1-ANPS*Math.min(ANPM,S[u.el]||0);if(this.tp&&t.boss){const i=ix(t);if(i===2)m*=this.flae?1.45:.6;if(i===3&&this.sle===u.el)m*=1-.12*Math.min(4,this.sln||0)}}return m};
P.dmg=function(u,t,p,o,ct){const n=this.ev.length;d0.call(this,u,t,p,o,ct);const e=this.ev.slice(n).find(e=>e.k==='dmg'&&e.t===t);if(!e)return;const x=u.s.x;if(!t.side)for(const q of this.al(0))q.le=u.el;else for(const q of this.al(1))q.le=u.el;
 if(x.m_hall&&!ct&&!t.dead)t.nh={v:Math.round((t.nh?t.nh.v:0)+e.v*x.m_hall)};if(x.m_hunger&&t.dead&&!u.dead){h0.call(this,u,u.max*x.m_hunger,1);u.tm=Math.min(100,u.tm+35)}
 if(this.o.sa===1&&t.side){(this.sae=this.sae||{})[u.el]=(this.sae[u.el]||0)+e.v;if(this.tp&&t.boss&&!t.dead){const i=ix(t);if(i===1&&!ct&&!u.dead)this.raw(u,Math.min(e.v*.1,u.max*.14),'dorn');if(i===3){if(this.sle===u.el)this.sln=Math.min(4,(this.sln||0)+1);else{this.sle=u.el;this.sln=0}if(this.sln)this.E('lernt',{t,el:u.el,n:this.sln})}}}};
P.heal=function(t,v,q,u){if(t.s.x.m_spiegel&&!t.dead){const f=this.al(1-t.side);if(f.length){const z=f.reduce((a,b)=>b.hp/b.max<a.hp/a.max?b:a);this.raw(z,Math.min(v*t.s.x.m_spiegel,t.max*.4),'komb');this.check()}return}return h0.call(this,t,v,q,u)};
P.add=function(u,t,k,n,ch,st){if(t.s.x.m_stille&&!t.boss){if(u!==t&&!ST[k][1])this.E('miss',{t});return}return a0.call(this,u,t,k,n,ch,st)};
P.raw=function(t,v,s){if(this.o.sa===1&&t.boss)v=Math.min(v,t.s.hp/(t.c.boss||1)*.12);return r0.call(this,t,v,s)};
P.fell=function(t,u){if(!t.dead&&t.hp<=0&&t.s.x.m_zeit){if(!t.mzu){t.mzu=1;t.mz=t.s.x.m_zeit+1;t.hp=1;this.E('borgt',{t,n:t.s.x.m_zeit});return}if(t.mz>0){t.hp=1;return}}return f0.call(this,t,u)};
P.next=function(){const u=n0.call(this);if(!u||this.over)return this.over?null:u;if(u.nh){const v=u.nh.v;u.nh=null;this.raw(u,v,'komb');this.check();if(this.over||u.dead)return null}if(u.s.x.m_hunger)u.hp=Math.max(1,u.hp-Math.round(u.max*.03));if(u.s.x.m_rausch)u.ra=Math.min(6,(u.ra||0)+1);
 if(this.tp&&this.o.sa===1&&u.boss&&ix(u)===0&&++this.tpn%2===0){this.E('scherb',{t:u});for(const q of this.al(0))this.raw(q,q.max*.07,'komb');this.check();if(this.over)return null}return u};
P.end=function(u){if(u.mz>0&&!u.dead&&--u.mz===0){u.hp=0;f0.call(this,u,null)}return z0.call(this,u)};
P.act=function(u,i,t){const A=u.ab[i],q=u.s.x.m_doppel;if(q&&!u.mdu&&A&&A.cd&&i!==9&&A.tg!=='allies'&&A.tg!=='ally'&&A.tg!=='self'&&A.o.some(x=>x[0]==='dmg')&&!u.la){u.mdu=1;const r=c0.call(this,u,i,t);if(!this.over&&!u.dead){this.E('doppel',{t:u});const p=A.o.find(x=>x[0]==='dmg')[1]*A.f*q,T=A.tg==='foe'?[t]:this.al(1-u.side);for(const z of T)if(z&&!z.dead)this.dmg(u,z,p,{},1);u.cd[i]+=2;this.check()}return this.over||r}return c0.call(this,u,i,t)};
P.wave=function(){w0.call(this);if(!this.w)for(const u of this.al(0))if(u.s.x.m_tausch){u.hp=Math.round(u.max*.65);u.sh=Math.max(u.sh,Math.round(u.max*u.s.x.m_tausch))}}}
// ---- Belohnungen der Saisonleiste ----
const SLP=80,SLEI=[['sp',40],['mal',0],['kri',10],['sand',3],['gut',1],['sp',60],['deko','glasbaum'],['mal',1],['staub',250],['gut',1],['sp',80],['ei',2],['kri',25],['deko','schwebe'],['gut',1],['mal',1],['sand',5],['sp',120],['mal',2],['ende',1]];
const FLKO=150,MALK=[60,160],MALX=[15,40,100];
