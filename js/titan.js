'use strict';
// ===== Titanen: Regeln, Daten, Materialien, Gegenstände (ohne Grafik) =====
const SELT=[{n:'Gewöhnlich',c:0x9fb0b2},{n:'Selten',c:0x62c84e},{n:'Ungewöhnlich',c:0x3f9bff},{n:'Episch',c:0xa862f5},{n:'Legendär',c:0xffc640},{n:'Ultimativ',c:0xff7a1a}];
const TKK=(r,l,a)=>({r,leg:'tit',l:[l[0],l[1],l[2]||{}],a:a.map(q=>({t:'',u:['',{}],...q}))});
// k: Kennung des Körpers, +1 und +2 sind zerstörbare Teile
const TIT=[
 {id:'berg',k:5000,n:'Gormak',tt:'Der wandernde Berg',el:'Natur',mat:'Bergkern',g:'fels',x:'Sein Rücken trägt einen ganzen Wald. Zerschlag seine Fäuste, dann verliert er den Halt.',tp:'Seine Fäuste geben ihm Schilde. Brich zuerst eine davon.',bm:{n:'Bergsturz',el:'natur',p:92,s:'schwach',sc:.7,r:.08,k:1},pn:['Linke Felsfaust','Rechte Felsfaust']},
 {id:'tief',k:5010,n:'Thalassor',tt:'Herr der Tiefsee',el:'Wasser',mat:'Abyssperle',g:'welle',x:'Er taucht nur auf, wenn der Mond das Meer hochzieht. Alles, was er berührt, wird nass.',tp:'Bleibt niemand nass, trifft er viel schwächer. Nimm jemanden mit, der reinigt.',bm:{n:'Große Flut',el:'wasser',p:92,s:'nass',sc:1,r:.08,k:2},pn:['Linke Klaue','Rechte Klaue']},
 {id:'glut',k:5020,n:'Ignavar',tt:'Das brennende Herz',el:'Feuer',mat:'Glutherz',g:'flamme',x:'In seiner Brust schlägt ein Vulkan. Je länger der Kampf dauert, desto heißer wird er.',tp:'Der Kampf ist ein Rennen. Viel Schaden schlägt viel Schutz.',bm:{n:'Kernschmelze',el:'feuer',p:96,s:'brand',sc:1,r:.08,k:3},pn:['Linker Schlackenarm','Rechter Schlackenarm']},
 {id:'eis',k:5030,n:'Kryoth',tt:'Der ewige Gletscher',el:'Eis',mat:'Ewigeis',g:'_flocke',x:'Er schläft hundert Jahre und wacht einen Tag. Heute ist dieser Tag.',tp:'Er bremst und betäubt. Schnelle Monster und Schutz vor Effekten helfen.',bm:{n:'Eiszeit',el:'eis',p:92,s:'frost',sc:1,r:.078,k:4},pn:['Linker Stoßzahn','Rechter Stoßzahn']},
 {id:'sturm',k:5040,n:'Voltharion',tt:'König der Gewitter',el:'Blitz',mat:'Sturmfeder',g:'blitz',x:'Wo seine Schwingen schlagen, bleibt kein Baum stehen. Er ist der schnellste der Titanen.',tp:'Seine Schwingen sind sehr schnell. Brich sie, dann wird er langsamer.',bm:{n:'Himmelsgericht',el:'blitz',p:96,s:'schutzlos',sc:.6,r:.078,k:5},pn:['Linke Schwinge','Rechte Schwinge']},
 {id:'nacht',k:5050,wb:1,n:'Nyxoria',tt:'Mutter der Nacht',el:'Schatten',mat:'Nachtseide',g:'mond',x:'Sie ist älter als die Sterne und hat jeden einzelnen davon gesehen, wie er erlosch.',tp:'Sie stiehlt gute Effekte und schwächt alle.',bm:{n:'Sternentod',el:'schatten',p:98,s:'schwach',sc:.7,weg:1,r:.02,k:6},pn:['Linke Nachthand','Rechte Nachthand']},
 {id:'sonne',k:5060,wb:1,n:'Solaryon',tt:'Der letzte Morgen',el:'Licht',mat:'Sonnensplitter',g:'sonne',x:'Er weckt die Welt jeden Tag. Doch einmal, so heißt es, weckt er sie zum letzten Mal.',tp:'Seine Flügel heilen ihn. Brich sie früh.',bm:{n:'Weltenbrand',el:'licht',p:98,s:'brand',sc:1,r:.02,k:7},pn:['Linker Sonnenflügel','Rechter Sonnenflügel']}];
// Ab halbem Leben ändert sich der Kampf: [Name, Regel, Rat]
const TPH=[['Der Berg erwacht','Eine zerstörte Faust wächst mit 40 % Leben nach. Steht noch beides, hüllt er sich in Stein.','Heb dir einen starken Angriff für die neue Faust auf.'],
['Abgetaucht','Jeden zweiten Zug taucht er unter. Dann richtet dein Team am Körper nur ein Drittel an.','Greif die Klauen an oder heile, solange er taucht.'],
['Lavaflut','Bei jedem zweiten Zug von ihm steigt Lava auf und trifft alle. Dafür liegt sein Kern offen: 20 % mehr Schaden an ihm.','Jetzt alles auf den Körper.'],
['Eispanzer','Ein dicker Panzer aus Eis. Solange er hält, bremst Kryoth dein ganzes Team.','Feuer schmilzt ihn viel schneller. Bricht er, ist Kryoth schutzlos.'],
['Auge des Sturms','Voltharion markiert ein Monster. Bei seinem nächsten Zug schlägt dort ein Blitz ein.','Ein Schild auf dem markierten Monster leitet den Blitz ab.'],
['Mondfinsternis','Heilung wirkt nur halb, und bei jedem dritten Zug verschwinden alle guten Effekte.','Schilde helfen jetzt mehr als Heilung.'],
['Zenit','Mit jedem seiner Züge trifft er 6 % härter.','Bring es schnell zu Ende.']];
const titV=k=>TIT[Math.floor((k-5000)/10)],istT=k=>k>=5000&&k<5150;
{const D=(p,...r)=>['dmg',p,...r],s=(k,n,c=1,w)=>w?['st',k,n,c,w]:['st',k,n,c],A=(n,x,cd,tg,o,ex={})=>({n,x,cd,tg,o,...ex});
const K_={
5000:['Beschützer',['Fels in der Brandung','Titan',{dick:.1}],[A('Felsfaust','Schwerer Schlag auf ein Ziel.',0,'foe',[D(120)]),A('Erdbeben','Trifft alle und bremst sie.',4,'foes',[D(68),['tempo',-15,'t']]),A('Bergwall','Gibt sich und seinen Fäusten einen Schild.',5,'self',[['shield',8,'a'],s('stark',2,1,'s')])]],
5001:['Beschützer',['Faust','',{}],[A('Zermalmen','Schlag, macht oft schutzlos.',0,'foe',[D(88),s('schutzlos',1,.35)]),A('Steinschild','Schützt den Titanen.',4,'self',[['shield',10,'a']])]],
5002:['Angreifer',['Faust','',{}],[A('Zermalmen','Schlag auf ein Ziel.',0,'foe',[D(84)]),A('Steinschlag','Felsen treffen alle.',4,'foes',[D(52)])]],
5010:['Störer',['Tiefendruck','Titan',{vnl:.25}],[A('Wasserkanone','Schaden, macht nass.',0,'foe',[D(112),s('nass',2)]),A('Strudelschlund','Trifft alle und macht sie nass.',4,'foes',[D(60),s('nass',2),['tempo',-12,'t']]),A('Verschlingen','Riesiger Schaden, heilt ihn.',5,'foe',[D(165),['heal',4,'s']])]],
5011:['Angreifer',['Klaue','',{vnl:.25}],[A('Klauenhieb','Schaden an einem Ziel.',0,'foe',[D(84)]),A('Reißflut','Stark gegen nasse Ziele.',4,'foe',[D(118)])]],
5012:['Störer',['Klaue','',{vnl:.25}],[A('Klauenhieb','Schaden, macht manchmal nass.',0,'foe',[D(74),s('nass',2,.5)]),A('Tintenschwall','Trifft alle und schwächt sie.',5,'foes',[D(38),s('schwach',2,.6)])]],
5020:['Angreifer',['Steigende Hitze','Titan',{wut:.012}],[A('Magmafaust','Schaden und Brand.',0,'foe',[D(108),s('brand',2)]),A('Ascheregen','Trifft alle, legt Brand.',4,'foes',[D(62),s('brand',2,.7)]),A('Kernstoß','Sprengt Brand am Ziel.',5,'foe',[D(120,{det:.4})])]],
5021:['Angreifer',['Arm','',{}],[A('Schlackenhieb','Schaden an einem Ziel.',0,'foe',[D(84)]),A('Glutwelle','Trifft alle.',4,'foes',[D(48),s('brand',2,.5)])]],
5022:['Störer',['Arm','',{}],[A('Schlackenhieb','Schaden, oft Brand.',0,'foe',[D(72),s('brand',2,.6)]),A('Versengen','Macht schutzlos.',4,'foe',[D(80),s('schutzlos',2)])]],
5030:['Beschützer',['Tiefer Frost','Titan',{cold:.2}],[A('Gletscherhieb','Schaden und Frost.',0,'foe',[D(116),s('frost',2)]),A('Schneesturm','Trifft alle, bremst sie.',4,'foes',[D(60),s('frost',2,.7)]),A('Erstarren','Betäubt gebremste Ziele.',5,'foe',[['if','frost',s('stun',1)],D(130)])]],
5031:['Angreifer',['Stoßzahn','',{cold:.2}],[A('Aufspießen','Schaden an einem Ziel.',0,'foe',[D(90)]),A('Eissplitter','Trifft alle.',4,'foes',[D(48),s('frost',1,.5)])]],
5032:['Beschützer',['Stoßzahn','',{cold:.2}],[A('Aufspießen','Schaden an einem Ziel.',0,'foe',[D(80)]),A('Eispanzer','Schild für alle Teile.',4,'self',[['shield',9,'a']])]],
5040:['Angreifer',['Sturmtempo','Titan',{spd:.1}],[A('Blitzschnabel','Schaden an einem Ziel.',0,'foe',[D(112)]),A('Donnerwetter','Vier Blitze treffen zufällig.',4,'rnd',[D(66)],{n3:4}),A('Gewitterfront','Trifft alle und löscht gute Effekte.',5,'foes',[['strip','t'],D(66)])]],
5041:['Unterstützer',['Schwinge','',{spd:.1}],[A('Flügelschlag','Schaden, senkt Tempo.',0,'foe',[D(74),['tempo',-15,'t']]),A('Aufwind','Macht den Titanen schneller.',4,'self',[s('eile',2,1,'a'),['tempo',15,'a']])]],
5042:['Angreifer',['Schwinge','',{spd:.1}],[A('Flügelschlag','Schaden an einem Ziel.',0,'foe',[D(84)]),A('Kettenblitz','Drei zufällige Treffer.',4,'rnd',[D(50)],{n3:3})]],
5050:['Störer',['Ewige Nacht','Titan',{badl:.15}],[A('Seelengriff','Schaden, schwächt.',0,'foe',[D(116),s('schwach',2,.5)]),A('Finsternis','Trifft alle, löscht gute Effekte.',4,'foes',[['strip','t'],D(72)]),A('Traumfresser','Riesiger Schaden, verhindert Heilung.',5,'foe',[D(170),s('sperre',2)])]],
5051:['Störer',['Hand','',{badl:.15}],[A('Schattenhand','Schaden, oft Gift.',0,'foe',[D(80),s('gift',3,.6)]),A('Raubgriff','Stiehlt gute Effekte.',4,'foe',[['raub'],D(80)])]],
5052:['Angreifer',['Hand','',{badl:.15}],[A('Schattenhand','Schaden an einem Ziel.',0,'foe',[D(90)]),A('Albtraum','Trifft alle, macht manchmal schutzlos.',5,'foes',[D(46),s('schutzlos',1,.35)])]],
5060:['Angreifer',['Gleißen','Titan',{weak:.08}],[A('Sonnenlanze','Schaden an einem Ziel.',0,'foe',[D(122)]),A('Morgenrot','Trifft alle, legt Brand.',4,'foes',[D(70),s('brand',2,.7)]),A('Zenit','Stärkt sich und wird schneller.',5,'self',[s('stark',2,1,'a'),['tempo',40,'s']])]],
5061:['Heiler',['Flügel','',{}],[A('Lichtfeder','Schaden an einem Ziel.',0,'foe',[D(78)]),A('Heilendes Licht','Heilt den Titanen.',4,'self',[['heal',4,'a']])]],
5062:['Heiler',['Flügel','',{}],[A('Lichtfeder','Schaden, macht manchmal schutzlos.',0,'foe',[D(78),s('schutzlos',1,.3)]),A('Schildlicht','Schild für alle.',4,'self',[['shield',8,'a']])]]};
for(const k in K_){const[r,l,a]=K_[k],T=titV(+k);KIT[k]=TKK(r,l,a);SP[k]={id:+k,name:k%10?T.pn[k%10-1]:T.n,el:T.el,st:0,fam:+k}}}
// ---- Kampf bauen ----
const TIK=1300,RMX=30,titLv=g=>Math.round(g<11?19+g*4.2:61+(g-10)*1.15),TST={hf:[.8,1.35,1.5,1,1.45],hp:[1.6,1.75,1.9,2.05,2.2,2.35,2.5,2.65,2.8,3],at:[[1.54,1.86,2.71,3.25,3.25,3.36,3.46,3.89,4.1,4.27],[1.22,1.51,2.21,2.63,2.63,2.72,2.81,3.05,3.2,3.27],[.75,.99,1.6,1.87,1.9,1.93,2.05,2.3,2.44,2.5],[1.26,1.56,2.31,2.8,2.8,2.9,3.02,3.35,3.55,3.63],[.62,.78,1.3,1.5,1.55,1.6,1.75,1.95,2.1,2.2]]};
const titG=(k,l,o)=>{const g=Math.min(5,1+(l/11|0)),t=Math.min(10,Math.max(0,(l-8)/4|0));return E(k,l,{g:{kralle:g,panzer:g,feder:Math.max(0,g-2)},a:[2,2,2],star:Math.min(5,l/11|0),t:{atk:t,hp:t},...o})};
const titBau=(t,g)=>{const T=TIT[t],l=titLv(g),g_=Math.min(9,g-1),h=TST.hp[g_]*(TST.hf[t]||1)*(g>10?TI2.h(g)*(t===4?.8:1):1)*TIH[g_],a=(TST.at[t]||TST.at[0])[g_]*(g>10?TI2.a(g):1)*TIH[g_];return{n:`${T.n}, Rang ${g}`,d:T.x,tip:T.tp,w:[[titG(T.k,l,{boss:h*2.1,batk:a*.92}),titG(T.k+1,l,{mu:.8,ma:a,teil:1,s:[1]}),titG(T.k+2,l,{mu:.8,ma:a,teil:2,s:[1]})]],t:46,b:2,kap:0,o:typeof TORT==='undefined'?0:TORT+t,tit:g,tt:t,bm:{...T.bm,gr:2,p:T.bm.p*.85},r:{muenze:Math.round(l*l*l*.36),erz:Math.round(l*l*l*.07),wissen:l*2}}};
// Weltboss: Lebensvorrat bleibt zwischen den Anläufen erhalten
const WBZ=30,wbLv=n=>Math.min(64,50+n*2),wbBau=(t,n)=>{const T=TIT[t],l=wbLv(n),a=2*(1+.045*n),z=1+n*.16;return{n:`${T.n}, Stufe ${n}`,d:T.x,tip:T.tp,w:[[titG(T.k,l,{boss:30*z,batk:a}),titG(T.k+1,l,{mu:1.6,ma:a*.6,teil:1,s:[1]}),titG(T.k+2,l,{mu:1.6,ma:a*.6,teil:2,s:[1]})]],t:99,halt:WBZ,b:2,kap:0,o:typeof TORT==='undefined'?0:TORT+t,tit:n,tt:t,wb:1,bm:{...T.bm,gr:2,p:T.bm.p*.8,r:.0085/z*1.3},r:{muenze:Math.round(l*l*l*.4),erz:Math.round(l*l*l*.08),wissen:l*2}}};
// ---- Beute: Wahrscheinlichkeit je Seltenheit ----
const beuteP=(g,wb)=>{if(wb)return[.12,.24,.27,.22,.11,.04];g=Math.min(g,18);const u=Math.min(1.5,(g-1)/9),p5=g<7?0:.004+(g-7)*.004,p4=g<5?0:.012+(g-5)*.007,p3=g<3?0:.03+(g-3)*.011,p2=.05+u*.13,p1=.19+u*.09;return[1-p1-p2-p3-p4-p5,p1,p2,p3,p4,p5]};
const beuteW=(P,rnd=Math.random)=>{let r=rnd();for(let i=5;i>0;i--)if((r-=P[i])<0)return i;return 0};
// ---- Gegenstände: je Titan Waffe (w), Rüstung (r), Talisman (t) ----
const TSL={w:'Waffe',r:'Rüstung',t:'Talisman'},P_=v=>String(Math.round(v*1000)/10).replace('.',',')+' %';
const TGW={w:{atk:[4,7,11,16,22,30]},r:{hp:[5,9,14,20,27,36]},t:{spd:[1,1.5,2.5,4,5.5,7],crit:[1,2,3,5,7,9]}};
const TGD={
 berg:{w:{n:'Bergspalter',v:[0,.35,.5,.65,.85,1.1],o:v=>({drit:v}),x:v=>`Jeder dritte Angriff macht ${P_(v)} mehr Schaden.`},r:{n:'Felsenpanzer',v:[0,.07,.11,.16,.22,.3],o:v=>({ss:v}),x:v=>`Beginnt jeden Kampf mit einem Schild von ${P_(v)} des Lebens.`},t:{n:'Wurzelherz',v:[0,.012,.018,.026,.035,.045],o:v=>({reg:v}),x:v=>`Heilt jeden Zug ${P_(v)} Leben.`},s:['Unverrückbar',{aoe:.25},'25 % weniger Schaden durch Angriffe auf alle.']},
 tief:{w:{n:'Abyssdreizack',v:[0,.2,.3,.42,.56,.75],o:v=>({nassb:v}),x:v=>`Angriffe machen das Ziel mit ${P_(v)} Chance nass.`},r:{n:'Schuppenkleid',v:[0,.1,.16,.24,.33,.45],o:v=>({hin:v}),x:v=>`Erhaltene Heilung wirkt ${P_(v)} stärker.`},t:{n:'Gezeitenperle',v:[0,.07,.11,.16,.21,.28],o:v=>({cdf:v}),x:v=>`Eine benutzte Attacke ist mit ${P_(v)} Chance sofort wieder bereit.`},s:['Sog der Tiefe',{vnass:.35},'35 % mehr Schaden gegen nasse Ziele.']},
 glut:{w:{n:'Kernklinge',v:[0,.1,.16,.23,.31,.42],o:v=>({vbrand:v}),x:v=>`Macht ${P_(v)} mehr Schaden gegen brennende Ziele.`},r:{n:'Schlackenharnisch',v:[0,.07,.11,.16,.22,.3],o:v=>({thorn:v}),x:v=>`Wirft ${P_(v)} des Schadens zurück.`},t:{n:'Funkenauge',v:[0,.25,.4,.55,.75,1],o:v=>({critb:v}),x:v=>`Volltreffer legen mit ${P_(v)} Chance Brand.`},s:['Flächenbrand',{brn:2,bad:.12},'Brand hält 2 Züge länger, 12 % mehr Schaden gegen Ziele mit schlechtem Effekt.']},
 eis:{w:{n:'Gletscheraxt',v:[0,.12,.18,.26,.35,.46],o:v=>({vfrost:v}),x:v=>`Macht ${P_(v)} mehr Schaden gegen gebremste Ziele.`},r:{n:'Frostpanzer',v:[0,.12,.19,.28,.38,.5],o:v=>({eisp:v}),x:v=>`Wer es angreift, wird mit ${P_(v)} Chance gebremst.`},t:{n:'Ewigkristall',v:[0,.09,.14,.21,.29,.4],o:v=>({res:v}),x:v=>`Wehrt ${P_(v)} aller schlechten Effekte ab.`},s:['Eiserne Ruhe',{bann:3},'Die ersten drei schlechten Effekte im Kampf prallen ab.']},
 sturm:{w:{n:'Donnerlanze',v:[0,7,11,16,22,30],o:v=>({crtm:v}),x:v=>`Volltreffer geben Tempo +${v}.`},r:{n:'Federmantel',v:[0,.04,.06,.09,.12,.16],o:v=>({ausw:v}),x:v=>`Weicht ${P_(v)} aller Angriffe ganz aus.`},t:{n:'Sturmfeder',v:[0,12,20,30,42,60],o:v=>({st:v}),x:v=>`Beginnt jeden Kampf mit Tempo +${v}.`},s:['Gewitterlauf',{ext:.15},'15 % Chance auf einen Zusatzzug.']},
 nacht:{w:{n:'Sternensense',v:[0,.06,.09,.13,.18,.24],o:v=>({steal:v}),x:v=>`Heilt sich um ${P_(v)} des Schadens.`},r:{n:'Schattenrobe',v:[0,.12,.18,.25,.33,.42],o:v=>({halb:v}),x:v=>`Unter halbem Leben nimmt es ${P_(v)} weniger Schaden.`},t:{n:'Traumfänger',v:[0,.08,.12,.17,.23,.32],o:v=>({fluch:v}),x:v=>`Angriffe machen das Ziel mit ${P_(v)} Chance schutzlos.`},s:['Kind der Nacht',{phx:.4},'Steht einmal je Kampf mit 40 % Leben wieder auf.']},
 sonne:{w:{n:'Morgenstern',v:[0,.06,.1,.14,.19,.26],o:v=>({seel:v}),x:v=>`${P_(v)} des Schadens heilen den schwächsten Mitstreiter.`},r:{n:'Lichtharnisch',v:[0,.05,.075,.1,.13,.17],o:v=>({teams:v}),x:v=>`Das ganze Team beginnt mit einem Schild von ${P_(v)}.`},t:{n:'Sonnenrad',v:[0,.1,.16,.23,.31,.42],o:v=>({mutz:v}),x:v=>`Bekommt jeden Zug mit ${P_(v)} Chance Stärke.`},s:['Neuer Tag',{dop:.3},'Nach dem Grundangriff mit 30 % Chance gleich noch einmal dran.']}};
const TUL={w:[{riese:.2},'20 % mehr Schaden gegen Bosse und Titanen.'],r:[{laz:.25},'Heilt einmal je Kampf 25 %, wenn das Leben unter 30 % fällt.'],t:[{kotm:30},'Besiegt es einen Gegner, bekommt es Tempo +30.']},TS2={atk:6,hp:6};
const tgD=o=>TGD[o.i][o.s],tgX=o=>tgD(o).x(tgD(o).v[o.r]),TZN=[0,1,1,2,2,3];
const tgZ=(r,z,rnd=Math.random)=>{const k=Object.keys(AMW);while(z.length<TZN[r]){const q=k[rnd()*k.length|0];if(z.some(x=>x[0]===q))continue;const[,a,b]=AMW[q];z.push([q,Math.round((a+(b-a)*rnd())*(.5+r*.16)*5)/10*1.6])}return z.map(x=>[x[0],Math.round(x[1]*10)/10])};
const tgNeu=(i,s,r,rnd=Math.random)=>({i,s,r,q:Math.round(92+rnd()*16),z:tgZ(r,[],rnd)});
const tgH=o=>Object.entries(TGW[o.s]).map(([k,v])=>[k,Math.round(v[o.r]*o.q/10)/10]);
const tgSet=c=>{const n={};for(const s of['w','r','t']){const o=c.tg&&c.tg[s];if(o)n[o.i]=(n[o.i]||0)+1}return n};
// Werte und Fähigkeiten der Gegenstände einrechnen
{const s0=statsOf;statsOf=c=>{const s=s0(c);if(!c.tg)return s;const p={atk:0,hp:0,def:0,spd:0,crit:0},x={...s.x},add=o=>{for(const k in o)x[k]=(x[k]||0)+o[k]};for(const sl of['w','r','t']){const o=c.tg[sl];if(!o)continue;for(const[k,v]of[...tgH(o),...o.z])p[k]+=v;if(o.r)add(tgD(o).o(tgD(o).v[o.r]));if(o.r===5)add(TUL[sl][0])}const n=tgSet(c);for(const i in n){if(n[i]>1){p.atk+=TS2.atk;p.hp+=TS2.hp}if(n[i]>2)add(TGD[i].s[1])}if(x.phx>.6)x.phx=.6;return{hp:Math.round(s.hp*(1+p.hp/100)),atk:Math.round(s.atk*(1+p.atk/100)),def:Math.round(s.def*(1+p.def/100)),spd:Math.round(s.spd*(1+p.spd/100)*10)/10,crit:s.crit+p.crit/100,x}}}
{const p0=power;power=c=>{if(!c.tg)return p0(c);let q=1;for(const s of['w','r','t'])if(c.tg[s])q+=.012*c.tg[s].r;return Math.round(p0(c)*q)}}
// ---- Neue Regeln im Kampf ----
{const P=Fight.prototype,{est:e0,dmg:d0,fell:f0,act:a0,wave:w0,raw:r0,next:n0}=P;
 P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);const x=u.s.x;if(x.drit&&((u.dz||0)%3)===2)m*=1+x.drit;if(x.vbrand&&this.has(t,'brand'))m*=1+x.vbrand;if(x.vfrost&&(this.has(t,'frost')||this.has(t,'stun')))m*=1+x.vfrost;if(t.s.x.halb&&t.hp<t.max*.5)m*=1-t.s.x.halb;return m};
 P.dmg=function(u,t,p,o,ct){if(t.s.x.ausw&&!u.dead&&this.rnd()<t.s.x.ausw){this.E('miss',{t});this.hitA=1;return}const n=this.ev.length;d0.call(this,u,t,p,o,ct);if(ct||t.side===u.side)return;const x=u.s.x;if(!t.dead){if(x.nassb&&this.rnd()<x.nassb)this.add(u,t,'nass',2,1);if(x.fluch&&this.rnd()<x.fluch)this.add(u,t,'schutzlos',1,1);if(x.critb){const e=this.ev.slice(n).find(e=>e.k==='dmg');if(e&&e.cr&&this.rnd()<x.critb)this.add(u,t,'brand',2,1)}if(t.s.x.eisp&&!u.dead&&this.rnd()<t.s.x.eisp)this.add(t,u,'frost',2,1)}};
 P.act=function(u,i,t){const x=u.s.x,A=u.ab[i],r=a0.call(this,u,i,t);if(A&&i!=='t'&&A.o.some(q=>q[0]==='dmg'))u.dz=(u.dz||0)+1;if(A&&A.cd&&x.cdf&&u.cd[i]>0&&this.rnd()<x.cdf){u.cd[i]=0;this.E('cd',{t:u,v:-1})}return r};
 P.next=function(){const u=n0.call(this);if(u&&u.s.x.mutz&&this.rnd()<u.s.x.mutz)this.add(u,u,'stark',1,1);return u};
 P.wave=function(){w0.call(this);if(!this.w){const v=Math.max(0,...this.al(0).map(u=>u.s.x.teams||0));if(v)for(const u of this.al(0))u.sh=Math.max(u.sh,Math.round(u.max*v))}};
 // Prozentschaden kann den riesigen Lebensvorrat eines Weltbosses nicht einfach wegbrennen
 P.raw=function(t,v,s){if(this.o.wb&&t.boss)v=Math.min(v,t.s.hp/(t.c.boss||1)*.12);return r0.call(this,t,v,s)};
 // Ein Teil bricht: Der Titan wankt. Fällt der Körper, fällt alles
 P.fell=function(t,u){const v=t.dead;f0.call(this,t,u);if(v||!t.dead)return;if(t.c.teil){(this.tb=this.tb||[]).push(t.c.teil);const b=this.u.find(q=>q.side===t.side&&q.boss&&!q.dead);this.E('teil',{t,b});if(b){b.tm=0;b.la=null;b.lc=0;b.st=b.st.filter(s=>s.k!=='schutzlos');b.st.push({k:'schutzlos',n:2,f:b===this.cur?1:0});if(!this.o.wb&&!this.o.sa)this.raw(b,b.max*.06,'komb');this.mehr(20)}}else if(t.boss&&istT(t.c.k))for(const q of this.u)if(q.side===t.side&&!q.dead){q.dead=true;q.st=[];q.sh=0;q.hp=0;this.E('ko',{t:q})}};
}
// ---- Phasen der Titanen ----
{const P=Fight.prototype,{est:e0,dmg:d0,heal:h0,end:n0,next:x0}=P,TB=f=>f.o.tit&&f.u.find(q=>q.side&&q.boss&&!q.dead&&istT(q.c.k)),ix=b=>(b.c.k-5000)/10|0;
P.end=function(u){n0.call(this,u);if(this.over||this.tp||!this.o.tit)return;const b=TB(this);if(!b||b.hp>b.max*.5)return;const i=ix(b);this.tp=1;this.tpn=0;this.E('tph',{t:b,n:i});
 if(i===0){const q=this.u.find(q=>q.c.teil&&q.dead);if(q){q.dead=false;q.hp=Math.round(q.max*.4);q.st=[];q.sh=0;q.tm=0;this.tb=(this.tb||[]).filter(n=>n!==q.c.teil);this.E('wachs',{t:q})}else for(const q of this.al(1)){q.sh=Math.max(q.sh,Math.round(q.boss?b.max*.05:q.max*.3));this.E('shield',{t:q,v:q.sh})}}
 if(i===1){b.tau=1;this.E('tauch',{t:b,an:1});for(const q of this.al(0))this.add(b,q,'nass',2,1)}
 if(i===2)b.glu=1;
 if(i===3){b.pz=1;b.sh=Math.round(this.o.wb?b.s.hp*.1:b.max*.1);this.E('shield',{t:b,v:b.sh})}
 if(i===4)this.malen(b);if(i===6)b.zen=0};
P.malen=function(b){const l=this.al(0);if(!l.length)return;const q=l[this.rnd()*l.length|0];this.mal=q.id;this.E('mal',{t:q,b})};
P.next=function(){const u=x0.call(this);if(!u||!this.tp||this.over||!u.boss||!u.side||!istT(u.c.k))return u;const i=ix(u),n=++this.tpn;
 if(i===1){u.tau=n%2?0:1;this.E('tauch',{t:u,an:u.tau})}
 if(i===2&&n%2===0){this.E('lavat',{t:u});for(const q of this.al(0))this.raw(q,q.max*.07,'brand');this.check()}
 if(i===3&&u.pz&&u.sh>0)for(const q of this.al(0)){q.tm=Math.max(0,q.tm-7);this.E('tempo',{t:q,v:-7})}
 if(i===4){const q=this.u.find(q=>q.id===this.mal&&!q.dead);if(q){const ab=q.sh>0;this.E('malh',{t:q,ab});if(ab)q.sh=0;else this.raw(q,q.max*.18,'komb');this.check()}if(!this.over)this.malen(u)}
 if(i===5&&n%3===0){this.E('finst',{t:u});for(const q of this.al(0)){const v=q.st.length;q.st=q.st.filter(s=>!ST[s.k][1]);if(q.st.length<v)this.E('clean',{t:q,s:'gut'})}}
 if(i===6&&u.zen<8){u.zen++;this.E('hitze',{t:u,n:u.zen})}
 return this.over?null:u};
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);if(t.tau)m*=.34;if(t.glu)m*=1.2;if(t.pz&&t.sh>0&&u.el==='Feuer')m*=1.6;if(u.zen)m*=1+.06*u.zen;return m};
P.dmg=function(u,t,p,o,ct){d0.call(this,u,t,p,o,ct);if(t.pz&&t.sh<=0&&!t.dead){t.pz=0;t.tm=0;t.la=null;t.st=t.st.filter(s=>s.k!=='schutzlos');t.st.push({k:'schutzlos',n:2,f:t===this.cur?1:0});this.E('panzb',{t})}};
P.heal=function(t,v,...r){if(this.tp&&!t.side){const b=TB(this);if(b&&ix(b)===5)v*=.5}return h0.call(this,t,v,...r)}}
