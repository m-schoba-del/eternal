'use strict';
// ===== Saison 2 (ohne Grafik): Somnara, das Traummeer, Müdigkeit und Traumkraft =====
const TRF=[
[549,18,'Wasser',['Tauigel','Nebelstachel','Monsunigel'],['Regenstacheln','Wolkenbruch','Schwüle'],{brand:'nass'},{1:['Alle nass, Tempo runter','Trifft alle Gegner, macht sie 2 Züge nass und wirft sie um 12 Tempo zurück.',[['dmg',74],['st','nass',2,1],['tempo',-12,'t']]]},{n:'Kissenschlacht',t:'Vier Treffer, oft Schwäche',x:'Vier Stacheln treffen zufällige Gegner, jeder mit 40 % Chance auf Schwäche.',cd:3,tg:'rnd',n3:4,o:[['dmg',82],['st','schwach',2,.4]]}],
[552,72,'Natur',['Moosfünkchen','Wiesengeist','Waldtraumgeist'],['Pusteblume','Tiefschlaf','Stille Lichtung'],{},{},{n:'Blütenstaub',t:'Alle Gegner, viel Gift',x:'Trifft alle Gegner und vergiftet sie zweifach für 3 Züge.',cd:4,tg:'foes',o:[['dmg',48],['st','gift',3,1],['st','gift',3,1]]}],
[555,309,'Eis',['Schneeperlchen','Eisperlenross','Winterperlendrache'],['Schneeperle','Flockenregen','Eishülle'],{},{},{n:'Schneekugel',t:'Schild für alle, Gegner Frost',x:'Das Team bekommt einen Schild, alle Gegner werden leicht getroffen und gebremst.',cd:5,tg:'foes',o:[['dmg',46],['st','frost',2,1],['shield',12,'a']]}],
[558,333,'Schatten',['Dämmerflaum','Abendfalke','Abendschwinge'],['Dämmerfeder','Abendwärme','Sternenmut'],{},{},{n:'Gute Nacht',t:'Heilt alle, Gegner schwach',x:'Heilt alle um 12 % und schwächt alle Gegner für 2 Züge.',cd:5,tg:'foes',o:[['dmg',40],['st','schwach',2,.8],['heal',12,'a']]}],
[561,357,'Feuer',['Glühräupchen','Kerzenmotte','Glutfalter'],['Glutstaub','Kerzentanz','Feuerschein'],{},{},{n:'Tausend Kerzen',t:'Brand auf alle, Freund stark',x:'Trifft alle Gegner, setzt sie 2 Züge in Brand. Der stärkste Mitstreiter wird stark.',cd:5,tg:'foes',o:[['dmg',62],['st','brand',2,1],['st','stark',2,1,'b']]}],
[564,375,'Schatten',['Schlummerbär','Traumbär','Mondbär'],['Mondtatze','Nachtdecke','Schwere Umarmung'],{},{},{n:'Winterschlaf',t:'Heilt sich stark, Schild',x:'Heilt sich um 26 %, entfernt schlechte Effekte und bekommt einen Schild und 1 Zug Spott.',cd:4,tg:'self',o:[['heal',26,'s'],['clean',3,'s'],['shield',18,'s'],['st','spott',1,1,'s']]}],
[567,378,'Eis',['Flockling','Schneerochen','Polarmanta'],['Eispeitsche','Frostnetz','Schneetreiben'],{},{},{n:'Kaltfront',t:'Alle Gegner, oft Frost',x:'Trifft alle Gegner und bremst sie mit 70 % Chance für 2 Züge.',cd:5,tg:'foes',o:[['dmg',62],['st','frost',2,.7]]}],
[570,381,'Blitz',['Funkenhai','Voltjäger','Donnerhai'],['Funkenbiss','Aus der Wolke','Jagdfieber'],{},{},{n:'Wolkenriss',t:'Hart gegen Nasse',x:'Sehr schwerer Schaden. Nasse Ziele trifft er sicher voll.',cd:4,tg:'foe',o:[['dmg',162,{sure:['nass']}]]}],
[573,417,'Licht',['Tagflatterling','Morgenflügel','Graf Tagtraum'],['Lichtkuss','Glockenklang','Mantel des Tages'],{},{},{n:'Festmahl im Traum',t:'Schwer, heilt das Team',x:'Schwerer Schaden. Das ganze Team heilt sich um 9 %.',cd:4,tg:'foe',o:[['dmg',142],['heal',9,'a']]}],
[576,426,'Feuer',['Glutöhrchen','Kaminbuch','Märchenflamme'],['Funkenseite','Märchenstunde','Heldenkapitel'],{},{},{n:'Und wenn sie nicht …',t:'Ein Freund handelt sofort',x:'Eine Kreatur bekommt vollen Schwung: Tempo +100, 2 Züge Stärke, kürzere Pausen und einen Schild.',cd:5,tg:'ally',o:[['tempo',100,'t'],['st','stark',2,1],['cd',-1,'t'],['shield',18,'t']]}],
[579,450,'Natur',['Samenkrümel','Pollenkomet','Gartenstern'],['Samenstoß','Blütenschweif','Wurzelschlag'],{},{},{n:'Sternengarten',t:'Alle Gegner, heilt sich',x:'Trifft alle Gegner hart und gibt sich 3 Züge Regeneration.',cd:5,tg:'foes',o:[['dmg',98],['st','regen',3,1,'s']]}],
[582,456,'Wasser',['Pfützling','Quellklaue','Flutsaurus'],['Nasse Klaue','Stromjagd','Brandungsruf'],{},{},{n:'Mondflut',t:'Macht nass, dann sehr hart',x:'Das Ziel wird 2 Züge nass und schutzlos, dann folgt ein schwerer Treffer.',cd:4,tg:'foe',o:[['st','nass',2,1],['st','schutzlos',1,1],['dmg',134]]}]];
flBau(TRF);
// ---- Somnara, wenn sie aufgewacht ist: klein, flauschig, immer etwas müde ----
['Somnara','Somnara','Somnara'].forEach((n,st)=>SP[585+st]={id:585+st,name:n,el:'Licht',st,fam:585});
KIT[585]={r:'Unterstützer',leg:'somnara',geh:1,sai:2,l:['Süße Träume','Das Team wehrt 20 % aller schlechten Effekte ab und heilt 15 % stärker.',{resl:.2,heal:.15}],a:[
 {n:'Flügelstaub',t:'Schaden, Freund schneller',x:'Schaden. Der stärkste Mitstreiter bekommt Tempo +18.',cd:0,tg:'foe',o:[['dmg',100],['tempo',18,'b']],u:['Tempo +26 statt +18',{o:[['dmg',100],['tempo',26,'b']]}]},
 {n:'Wiegenlied',t:'Alle Gegner müde: langsam, schwach',x:'Trifft alle Gegner leicht, wirft sie um 22 Tempo zurück, 60 % Chance auf Schwäche.',cd:4,tg:'foes',o:[['dmg',52],['tempo',-22,'t'],['st','schwach',2,.6]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
 {n:'Seidendecke',t:'Schild und Heilung für alle',x:'Heilt alle um 9 % und gibt jedem einen Schild.',cd:5,tg:'allies',o:[['heal',9,'a'],['shield',13,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
 {n:'Schönster Traum',t:'Alle stark, Fokus, schneller',x:'Das ganze Team wird 2 Züge stark, trifft das nächste Mal sicher voll und bekommt Tempo +15.',cd:6,tg:'allies',o:[['st','stark',2,1,'a'],['st','fokus',2,1,'a'],['tempo',15,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]};ALLE.push(585);
// ---- Der Boss ----
const TRT0=TIT.length;
TIT.push(
{id:'sb1',k:5110,sa:1,sn:2,n:'Somnara, die Spinnerin',tt:'Sie spinnt aus Mondlicht',el:'Feuer',mat:'Traumstaub',g:'laterne',x:'Eine Raupe, lang wie ein Dorf. Aus jedem Gähnen macht sie einen Faden.',tp:'Sie legt Brand. Reinigung hilft, und wer einen Schild trägt, schläft ruhiger.',bm:{n:'Seidenregen',el:'feuer',p:92,s:'brand',sc:.7,r:.02,k:9},pn:['Linker Fangarm','Rechter Fangarm']},
{id:'sb2',k:5120,sa:1,sn:2,n:'Somnara, die Wiege',tt:'Pssst',el:'Wasser',mat:'Traumstaub',g:'mond',x:'Ein Kokon, der am Mond hängt. Er schaukelt. Wer hinsieht, muss gähnen.',tp:'Hier werden alle schneller müde. Plane, wer wann schlafen darf.',bm:{n:'Großes Gähnen',el:'wasser',p:94,s:'schwach',sc:.8,r:.02,k:9},pn:['Linker Haltefaden','Rechter Haltefaden']},
{id:'sb3',k:5130,sa:1,sn:2,n:'Somnara, der Falter',tt:'Der ganze Himmel ist ihr Flügel',el:'Eis',mat:'Traumstaub',g:'falter',x:'Auf ihren Flügeln leuchten zwei Monde. Sie sehen dich an.',tp:'Ausgeschlafene Monster sind hier am stärksten.',bm:{n:'Mondstaub',el:'eis',p:96,s:'frost',sc:.8,r:.02,k:9},pn:['Linker Flügel','Rechter Flügel']},
{id:'sb4',k:5140,sa:1,sn:2,n:'Somnara, der Alptraum',tt:'Sie kann selbst nicht aufwachen',el:'Schatten',mat:'Traumstaub',g:'schleier',x:'Zerfetzte Flügel, zu viele Augen. Tief drinnen weint jemand.',tp:'Schlaf ist gefährlich, aber die Traumkraft ist doppelt so stark.',bm:{n:'Kein Erwachen',el:'schatten',p:100,s:'schutzlos',sc:.8,weg:1,r:.02,k:9},pn:['Linker Schattenflügel','Rechter Schattenflügel']});
TPH.push(['Sie spinnt dich ein','Bei jedem zweiten Zug wickelt sie dein stärkstes waches Monster ein. Es schläft sofort, bekommt aber einen Schild aus Seide.','Die Seide schützt den Traum. Danach schlägt dein Monster doppelt zu.'],
['Schlaf, Kindlein','Alle werden doppelt so schnell müde, und ihr Kokon bekommt mit jedem Zug einen Schild.','Heb dir die Traumkraft auf, um den Kokon zu brechen.'],
['Mondstaub','Wer drei oder mehr Müdigkeit hat, richtet 35 % weniger Schaden an. Ausgeschlafene richten 25 % mehr an.','Lass deine Angreifer früh schlafen, dann sind sie frisch.'],
['Kein Erwachen','Wer schläft, verliert 10 % Leben statt sich zu heilen. Dafür ist die Traumkraft doppelt so stark.','Ein Träumer mit Schild und viel Leben entscheidet den Kampf.']);
{const D=(p,...r)=>['dmg',p,...r],s=(k,n,c=1,w)=>w?['st',k,n,c,w]:['st',k,n,c],A=(n,x,cd,tg,o,ex={})=>({n,x,cd,tg,o,...ex}),K_={
5110:['Unterstützer',['Dicker Pelz','Titan',{dick:.1}],[A('Fadenschlag','Schaden, manchmal Brand.',0,'foe',[D(112),s('brand',2,.5)]),A('Glühende Seide','Trifft alle, oft Brand.',4,'foes',[D(60),s('brand',2,.6)]),A('Satt und zufrieden','Schild für sich und die Arme.',5,'self',[['shield',2,'a'],s('stark',2,1,'s')])]],
5111:['Störer',['Fangarm','',{}],[A('Greifen','Schaden, senkt Tempo.',0,'foe',[D(78),['tempo',-12,'t']]),A('Festkleben','Senkt Tempo stark.',4,'foe',[D(82),['tempo',-35,'t']])]],
5112:['Angreifer',['Fangarm','',{}],[A('Greifen','Schaden an einem Ziel.',0,'foe',[D(84)]),A('Garnknäuel','Trifft alle.',4,'foes',[D(48)])]],
5120:['Beschützer',['Schaukeln','Titan',{badl:.12}],[A('Wiegenstoß','Schwerer Schlag.',0,'foe',[D(114)]),A('Schlaflied','Trifft alle, senkt Tempo.',4,'foes',[D(62),['tempo',-15,'t']]),A('Umdrehen','Riesiger Schaden an einem Ziel.',5,'foe',[D(168)])]],
5121:['Störer',['Faden','',{}],[A('Zupfen','Schaden, manchmal nass.',0,'foe',[D(76),s('nass',2,.5)]),A('Leiser Ton','Nimmt allen gute Effekte.',5,'foes',[['strip','t'],D(40)])]],
5122:['Angreifer',['Faden','',{}],[A('Peitschen','Schaden an einem Ziel.',0,'foe',[D(86)]),A('Verwickeln','Drei zufällige Treffer.',4,'rnd',[D(50)],{n3:3})]],
5130:['Angreifer',['Lautlos','Titan',{spd:.1}],[A('Flügelschlag','Schaden an einem Ziel.',0,'foe',[D(112)]),A('Sternenstaub','Trifft alle, oft Frost.',4,'foes',[D(68),s('frost',2,.6)]),A('Zwei Monde','Fünf zufällige Treffer.',5,'rnd',[D(58)],{n3:5})]],
5131:['Störer',['Flügel','',{spd:.1}],[A('Windstoß','Schaden, senkt Tempo.',0,'foe',[D(78),['tempo',-10,'t']]),A('Kalter Hauch','Trifft alle, manchmal Frost.',4,'foes',[D(46),s('frost',2,.4)])]],
5132:['Angreifer',['Flügel','',{spd:.1}],[A('Windschnitt','Schaden an einem Ziel.',0,'foe',[D(88)]),A('Mondsichel','Schwerer Treffer.',4,'foe',[D(126)])]],
5140:['Angreifer',['Endlose Nacht','Titan',{wut:.012}],[A('Schwarzer Traum','Schaden, manchmal schutzlos.',0,'foe',[D(116),s('schutzlos',1,.4)]),A('Tausend Augen','Trifft alle, schwächt.',4,'foes',[D(74),s('schwach',2,.6)]),A('Fallen','Riesiger Schaden, verhindert Heilung.',5,'foe',[D(176),s('sperre',2)])]],
5141:['Störer',['Schattenflügel','',{}],[A('Kratzen','Schaden, manchmal Gift.',0,'foe',[D(82),s('gift',3,.5)]),A('Wegwischen','Stiehlt gute Effekte.',4,'foe',[['raub'],D(82)])]],
5142:['Angreifer',['Schattenflügel','',{}],[A('Kratzen','Schaden an einem Ziel.',0,'foe',[D(90)]),A('Finsterer Wirbel','Trifft alle.',4,'foes',[D(54)])]]};
for(const k in K_){const[r,l,a]=K_[k],T=titV(+k);KIT[k]=TKK(r,l,a);SP[k]={id:+k,name:k%10?T.pn[k%10-1]:T.n,el:T.el,st:0,fam:+k}}}
// ---- Traum des Tages: jeden Tag gilt überall im Traummeer eine andere Regel ----
const TDT=[
['Federtraum','schwinge','Angriffe auf alle treffen 25 % härter.','Pack Monster ein, die alle Gegner treffen.'],
['Schneckentraum','spirale7','Die Langsamen sind zuerst dran.','Heute glänzen deine schweren Beschützer.'],
['Honigtraum','tropfen','Heilung und Schilde wirken 35 % stärker.','Ein guter Heiler ist heute Gold wert.'],
['Fiebertraum','flamme','Brand und Gift wirken doppelt so stark.','Bring Störer mit, die Brand oder Gift legen.'],
['Riesentraum','fels','Beschützer schlagen 60 % härter zu.','Stell heute ruhig zwei Beschützer auf.'],
['Sternentraum','stern','Alle treffen 20 % häufiger voll.','Angreifer mit starken Volltreffern lohnen sich.'],
['Klarer Traum','auge','Normale Attacken machen nicht müde.','Heute schläft nur ein, wer viel zaubert.']];
// ---- Müdigkeit: 5 Punkte, dann schläft eine Kreatur ein. Wer in Ruhe ausschläft, schlägt danach doppelt zu ----
const MUEM=5,TRKR=1,SLH=.12;
{const P=Fight.prototype,{est:e0,dmg:d0,heal:h0,op:o0,next:n0,act:a0,raw:r0,spd:s0}=P,M=f=>f.o.sn===2,pi=f=>{if(!f.tp)return-1;const b=f.u.find(q=>q.side&&q.boss&&!q.dead);return b?((b.c.k-5000)/10|0)-11:-1};
P.spd=function(u){const v=s0.call(this,u);return this.o.tr===1?Math.max(45,205-v):v};
P.muede=function(u,n){if(u.side||u.dead||u.slp)return;u.mue=Math.min(MUEM,(u.mue||0)+n);if(u.mue>=MUEM){u.slp=1;this.E('schlaf',{t:u})}else this.E('mued',{t:u})};
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);if(!M(this))return m;const T=this.o.tr;if(u.trk)m*=1+TRKR*u.trk;if(T===0&&this.flae)m*=1.25;if(T===4&&KIT[u.c.k].r==='Beschützer')m*=1.6;if(!u.side&&pi(this)===2)m*=(u.mue||0)>=3?.65:1.25;return m};
P.dmg=function(u,t,p,o,ct){const m=M(this),sc=t.sh>0,cr=u.s.crit;if(m&&this.o.tr===5)u.s.crit+=.2;d0.call(this,u,t,p,o,ct);u.s.crit=cr;if(m&&t.slp&&!sc&&!t.dead&&u.side!==t.side){t.slp=0;t.mue=2;this.E('geplatzt',{t})}};
P.heal=function(t,v,q,u){return h0.call(this,t,M(this)&&this.o.tr===2?v*1.35:v,q,u)};
P.op=function(u,A,T,x){if(M(this)&&this.o.tr===2&&x[0]==='shield')x=['shield',x[1]*1.35,x[2]];return o0.call(this,u,A,T,x)};
P.raw=function(t,v,s){return r0.call(this,t,M(this)&&this.o.tr===3&&(s==='brand'||s==='gift')?v*2:v,s)};
P.next=function(){const u=n0.call(this);if(!u||!M(this)||this.over)return this.over?null:u;const i=pi(this);
 if(u.slp){u.slp=0;u.mue=0;u.trk=i===3?2:1;if(i===3)this.raw(u,Math.min(u.hp-1,u.max*.1),'komb');else this.heal(u,u.max*SLH,1);this.E('traum',{t:u,b:i===3});this.end(u);return null}
 if(u.boss&&u.side&&this.o.sa===1){if(i===0&&this.tpn%2===0){const l=this.al(0).filter(q=>!q.slp);if(l.length){const q=l.reduce((a,b)=>b.s.atk>a.s.atk?b:a);q.mue=MUEM;q.slp=1;q.sh=Math.max(q.sh,Math.round(q.max*.2));this.E('seide',{t:q,b:u})}}
  if(i===1){const v=Math.round(u.s.hp/(u.c.boss||1)*.13);u.sh=Math.max(u.sh,v);this.E('shield',{t:u,v})}}
 return u};
P.act=function(u,i,t){if(!M(this)||u.side)return a0.call(this,u,i,t);const A=u.ab[i],k=u.trk,d=i===9||A&&A.o.some(x=>x[0]==='dmg'),r=a0.call(this,u,i,t);if(k&&d){u.trk=0;this.E('mued',{t:u})}if(!this.over&&!u.dead){const n=(A&&A.cd||i===9?2:this.o.tr===6?0:1)*(pi(this)===1?2:1);if(n)this.muede(u,n)}return r}}
// ---- Kämpfe bauen ----
const TRHP=[35,38,47,48],TRAT=[1.4,1.36,1.26,1.28],TRMT=.86,TRMN=.8;
const saiBau2=(g,l,r,d=0)=>{const t=TRT0+g,T=TIT[t],q=saAdd(g,l,r),h=TRHP[g]*q,a=TRAT[g]*(1+(r-1)*.1);return{n:T.n,d:T.x,tip:T.tp,w:[[titG(T.k,l,{boss:h,batk:a}),titG(T.k+1,l,{mu:1.5,ma:a*.55,teil:1,s:[1]}),titG(T.k+2,l,{mu:1.5,ma:a*.55,teil:2,s:[1]})]],t:99,halt:SAZ,b:2,kap:0,o:typeof SORT2==='undefined'?0:SORT2+g,tit:r,tt:t,sa:1,sn:2,tr:d,bm:{...T.bm,gr:2,p:T.bm.p*.78},r:{muenze:Math.round(l*l*l*.34),erz:Math.round(l*l*l*.07),wissen:l*2}}};
// Das Nachtlicht: drei kleine Wellen. Der Albdrücker: ein einzelner Riese mit zwei Helfern
const saNeb2=(a,l,r,g,tag,d=0)=>{const z=saat(tag*37+a*5+g*3+17),pool=TRF.map(f=>f[0]),W=[],mu=(a?TRMN:TRMT)*(1+(r-1)*.08)*(1+g*.035),nimm=n=>{const o=[];while(o.length<n){const k=pool[z()*pool.length|0];if(!o.includes(k)&&!W.some(q=>q.some(c=>c.k===k)))o.push(k)}return o},s=l>=30?[1,2,3]:[1,2];
 if(a){const o=nimm(3);W.push([titG(o[0],l+1,{boss:3.1,batk:mu*1.28,s}),titG(o[1],Math.max(1,l-1),{mu:mu*.72,s}),titG(o[2],Math.max(1,l-1),{mu:mu*.72,s})])}else for(let w=0;w<3;w++)W.push(nimm(2).map(k=>titG(k,Math.max(1,l-(w<2?1:0)),{mu:mu*(w<2?.86:1),s})));
 const r_=l*l*l;return{n:a?'Der Albdrücker':'Das Nachtlicht',d:a?'Er sitzt auf der Brust der Schläfer und lässt keinen aufwachen.':'Solange es brennt, traut sich nur ein Teil ihrer Kraft herüber.',tip:a?'Ein einzelner Riese mit zwei Helfern. Nimm ihm die Helfer weg.':'Drei kurze Wellen. Achte darauf, wer müde wird.',w:W,t:50,b:0,kap:0,o:typeof SORT2==='undefined'?0:SORT2+4+a,sa:2+a,sn:2,tr:d,r:{muenze:Math.round(r_*.3),erz:Math.round(r_*.06),wissen:l*2}}};
// ---- Neue Male aus dem Traummeer ----
Object.assign(MALE,{
schlummer:{sn:2,n:'Langschläfer',g:'mond',c:0x9ab0ff,v:[.28,.38,.5],x:v=>`Macht den ganzen Kampf ${pz_(v)} mehr Schaden.`,h:'Verschläft dafür den Start und ist als Letztes dran.'},
mondtakt:{sn:2,n:'Mondtakt',g:'uhr',c:0xfff0b0,v:[.55,.75,1],x:v=>`Jeder dritte eigene Zug trifft ${pz_(v)} härter.`,h:'Die beiden Züge davor treffen 10 % schwächer.'},
kissen:{sn:2,n:'Wolkenkissen',g:'wolke',c:0xe8f0ff,v:[3,4,6],x:v=>`Die ersten ${v} Treffer in jedem Kampf richten nur halben Schaden an.`,h:'Hat dafür 7 % weniger Leben.'},
nachtl:{sn:2,n:'Nachtlicht',g:'laterne',c:0xffc060,v:[.018,.026,.036],x:v=>`Heilt mit jedem eigenen Zug das ganze Team um ${pz_(v)}.`,h:'Richtet selbst 15 % weniger Schaden an.'},
alb:{sn:2,n:'Albdruck',g:'schleier',c:0x8a5ac8,v:[16,22,30],x:v=>`Wer es trifft, verliert ${v} Tempo.`,h:'Nimmt selbst 5 % mehr Schaden.'},
wunsch:{sn:2,n:'Sternenwunsch',g:'komet',c:0xffe07a,v:[.2,.28,.38],x:v=>`Fällt ein Freund, steht er einmal je Kampf mit ${pz_(v)} Leben wieder auf.`,h:'Der Wunsch kostet den Träger die Hälfte seines Lebens.'},
wiegen:{sn:2,n:'Wiegenlied',g:'note',c:0xb0a0ff,v:[16,22,30],x:v=>`Nach jeder starken Attacke verliert der schnellste Gegner ${v} Tempo.`,h:'Ist selbst 6 % langsamer.'},
seide:{sn:2,n:'Mondseide',g:'netz',c:0xd8c8ff,v:[.4,.6,.85],x:v=>`Schilde auf ihm sind ${pz_(v)} größer.`,h:'Heilung wirkt bei ihm 40 % schwächer.'}});
{const s0=statsOf;statsOf=c=>{const s=s0(c),m=c.mal;if(!m||!MALE[m.id]||MALE[m.id].sn!==2)return s;const o={...s,x:{...s.x}};if(m.id==='kissen')o.hp=Math.round(s.hp*.93);if(m.id==='wiegen')o.spd=Math.round(s.spd*9.4)/10;if(m.id==='seide')o.x.shp=(o.x.shp||0)+malV(m);return o}}
{const P=Fight.prototype,{est:e0,dmg:d0,heal:h0,next:n0,act:a0,wave:w0,fell:f0}=P;
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);const x=u.s.x,y=t.s.x;if(x.m_schlummer)m*=1+x.m_schlummer;if(x.m_mondtakt)m*=(u.za||0)%3===0?1+x.m_mondtakt:.9;if(x.m_nachtl)m*=.85;if(y.m_alb)m*=1.05;if(y.m_kissen&&(t.ktr||0)<y.m_kissen)m*=.5;return m};
P.dmg=function(u,t,p,o,ct){d0.call(this,u,t,p,o,ct);if(u.side===t.side)return;if(t.s.x.m_kissen)t.ktr=(t.ktr||0)+1;if(t.s.x.m_alb&&!u.dead&&!ct){const v=t.s.x.m_alb*(u.boss?.4:1);u.tm=Math.max(0,u.tm-v);u.albv=(u.albv||0)+v}};
P.heal=function(t,v,q,u){return h0.call(this,t,t.s.x.m_seide?v*.6:v,q,u)};
P.next=function(){const u=n0.call(this);if(!u||this.over)return this.over?null:u;if(u.s.x.m_nachtl)for(const q of this.al(u.side))if(q.hp<q.max)this.heal(q,q.max*(q.boss?.3:1)*u.s.x.m_nachtl,1);this.check();return this.over?null:u};
P.act=function(u,i,t){const A=u.ab[i],r=a0.call(this,u,i,t);if(!this.over&&!u.dead&&u.s.x.m_wiegen&&A&&A.cd){const f=this.al(1-u.side);if(f.length){const q=f.reduce((a,b)=>b.tm>a.tm?b:a),v=-u.s.x.m_wiegen*(q.boss?.4:1);q.tm=Math.max(0,q.tm+v);this.E('tempo',{t:q,v})}}return r};
P.wave=function(){w0.call(this);if(!this.w)for(const u of this.al(0))if(u.s.x.m_schlummer)u.tm=-45};
P.fell=function(t,u){if(!t.dead&&t.hp<=0&&!t.boss){const w=this.u.find(q=>q!==t&&q.side===t.side&&!q.dead&&q.hp>0&&q.s.x.m_wunsch&&!q.wdone);if(w){w.wdone=1;t.hp=Math.round(t.max*w.s.x.m_wunsch);t.st=[];w.hp=Math.max(1,Math.round(w.hp*.5));this.E('wunsch',{t,w});return}}return f0.call(this,t,u)}}
// ---- Belohnungen der zweiten Leiste ----
const SLEI2=[['sp',40],['mal',0],['sand',3],['kri',10],['gut',1],['sp',60],['deko','laternb'],['mal',1],['staub',300],['gut',1],['ei',2],['sp',90],['deko','mondsch'],['kri',30],['gut',1],['mal',1],['sand',6],['sp',130],['mal',2],['ende',1]];
