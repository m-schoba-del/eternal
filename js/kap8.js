'use strict';
// ===== Sternenwüste (ohne Grafik): Tag und Nacht wechseln im Kampf =====
const NEU8=[[480,'Licht','Krümelkäfer','Sonnenroller','Skarabax'],[483,'Feuer','Höckerchen','Wüstenschiff','Karawanenkönig'],[486,'Schatten','Löffelchen','Nachtfennek','Sternenfennek'],[489,'Blitz','Piksi','Funkenstachel','Donnerskorpion'],[492,'Wasser','Tröpfel','Brunnengeist','Dschinnfürst'],[495,'Natur','Buddel','Sandwühler','Dünenwurm'],[498,'Licht','Astralis','Astralis','Astralis']];
for(const[k,el,...n]of NEU8)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
480:{r:'Beschützer',l:['Goldene Kugel','Schilde deines Teams sind 18 % stärker, alle haben 5 % mehr Leben.',{sh:.18,hp:.05}],a:[
  {n:'Hornstoß',t:'Schaden, eigener Schild',x:'Schaden und ein Schild von 8 % des eigenen Lebens.',cd:0,tg:'foe',o:[['dmg',90],['shield',8,'s']],u:['Schild 13 % statt 8 %',{o:[['dmg',90],['shield',13,'s']]}]},
  {n:'Sonnenpanzer',t:'Spott, Schild für alle',x:'Zieht 2 Züge alle Angriffe auf sich, das Team bekommt einen Schild.',cd:4,tg:'allies',o:[['st','spott',2,1,'s'],['shield',13,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Kugelrollen',t:'Alle Gegner, oft schutzlos',x:'Rollt seine Sonnenkugel durch alle Gegner. 50 % Chance auf schutzlos für 2 Züge.',cd:4,tg:'foes',o:[['dmg',70],['st','schutzlos',2,.5]],u:['Chance 80 % statt 50 %',{o:[['dmg',70],['st','schutzlos',2,.8]]}]},
  {n:'Neuer Morgen',t:'Heilt alle, reinigt',x:'Heilt alle um 11 % und entfernt je einen schlechten Effekt.',cd:5,tg:'allies',o:[['heal',11,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
483:{r:'Heiler',l:['Langer Atem','Dein Team heilt jeden Zug 2 % und nimmt 6 % weniger Schaden durch Angriffe auf ein einzelnes Ziel.',{reg:.02,einz:.06}],a:[
  {n:'Glutspucke',t:'Schaden, oft Brand',x:'Schaden und 50 % Chance auf Brand. Heilt die schwächste Kreatur um 6 %.',cd:0,tg:'foe',o:[['dmg',88],['st','brand',2,.5],['heal',6,'w']],u:['Heilt 10 % statt 6 %',{o:[['dmg',88],['st','brand',2,.5],['heal',10,'w']]}]},
  {n:'Rast am Feuer',t:'Heilt alle, Regeneration',x:'Heilt alle um 11 % und gibt 2 Züge Regeneration.',cd:4,tg:'allies',o:[['heal',11,'a'],['st','regen',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Schwere Last',t:'Heilt einen stark, Schild',x:'Heilt eine Kreatur um 26 % und gibt ihr einen Schild.',cd:3,tg:'ally',o:[['heal',26,'t'],['shield',12,'t']],u:['Dazu Tempo +25',{o:[['heal',26,'t'],['shield',12,'t'],['tempo',25,'t']]}]},
  {n:'Karawane',t:'Alle stark und schneller',x:'Das ganze Team ist 2 Züge stark und bekommt Tempo +15.',cd:5,tg:'allies',o:[['st','stark',2,1,'a'],['tempo',15,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
486:{r:'Angreifer',l:['Hört alles','Dein Team trifft 7 % häufiger voll und beginnt mit Tempo +12.',{crit:.07,start:12}],a:[
  {n:'Schattenbiss',t:'Schaden, schneller',x:'Schaden und Tempo +12.',cd:0,tg:'foe',o:[['dmg',110],['tempo',12,'s']],u:['Tempo +20 statt +12',{o:[['dmg',110],['tempo',20,'s']]}]},
  {n:'Sternensprung',t:'Sicher voll gegen Geschwächte',x:'Starker Schaden. Trifft schutzlose oder geschwächte Ziele sicher voll.',cd:3,tg:'foe',o:[['dmg',128,{sure:['schutzlos','schwach']}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Sandsturm',t:'Alle Gegner, oft Schwäche',x:'Trifft alle Gegner, 50 % Chance auf Schwäche für 2 Züge.',cd:4,tg:'foes',o:[['dmg',72],['st','schwach',2,.5]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Mitternachtsjagd',t:'Doppelt unter 35 %, noch ein Zug',x:'Schaden, doppelt unter 35 % Leben. Besiegt er das Ziel, ist er gleich noch einmal dran.',cd:4,tg:'foe',o:[['dmg',122,{ex:.35,again:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
489:{r:'Störer',l:['Doppelter Stachel','Gift wirkt bei allen Gegnern 35 % stärker.',{pois:.35}],a:[
  {n:'Zwicken',t:'Schaden, oft Gift',x:'Schaden und 65 % Chance auf Gift für 3 Züge.',cd:0,tg:'foe',o:[['dmg',92],['st','gift',3,.65]],u:['Vergiftet sicher',{o:[['dmg',92],['st','gift',3,1]]}]},
  {n:'Blitzstachel',t:'Betäubt Vergiftete',x:'Schaden. Ist das Ziel vergiftet, wird es mit 65 % Chance 1 Zug betäubt.',cd:4,tg:'foe',o:[['if','gift',['st','stun',1,.65]],['dmg',112]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Giftregen',t:'Gift für alle, langsamer',x:'Alle Gegner bekommen 3 Züge Gift und verlieren 8 Tempo.',cd:4,tg:'foes',o:[['dmg',36],['st','gift',3,1],['tempo',-8,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Kurzschluss',t:'Lässt Gift platzen',x:'Schaden. Lässt jedes Gift am Ziel platzen für je 45 % mehr Schaden.',cd:4,tg:'foe',o:[['dmg',106,{burst:.45}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
492:{r:'Unterstützer',l:['Drei Wünsche','Dein Team hat 12 % Chance, nach einer Attacke gleich noch einmal dran zu sein.',{wdh:.12}],a:[
  {n:'Wasserfaust',t:'Schaden, macht nass',x:'Schaden und macht das Ziel 2 Züge nass.',cd:0,tg:'foe',o:[['dmg',98],['st','nass',2,1]],u:['Dazu Tempo −10',{o:[['dmg',98],['st','nass',2,1],['tempo',-10,'t']]}]},
  {n:'Erster Wunsch: Kraft',t:'Ein Freund: stark, Fokus, Tempo',x:'Eine Kreatur ist 2 Züge stark, hat Fokus und bekommt Tempo +35.',cd:3,tg:'ally',o:[['st','stark',2,1],['st','fokus',2,1],['tempo',35,'t']],u:['Dazu ein Schild',{o:[['st','stark',2,1],['st','fokus',2,1],['tempo',35,'t'],['shield',14,'t']]}]},
  {n:'Zweiter Wunsch: Zeit',t:'Pausen kürzer für alle',x:'Die Pausen des ganzen Teams werden 1 Zug kürzer, dazu Eile für 1 Zug.',cd:5,tg:'allies',o:[['cd',-1,'a'],['st','eile',1,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Dritter Wunsch: Flut',t:'Alle Gegner, gute Effekte weg',x:'Trifft alle Gegner, macht sie nass und entfernt ihre guten Effekte.',cd:5,tg:'foes',o:[['strip','t'],['dmg',76],['st','nass',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
495:{r:'Angreifer',l:['Aus der Tiefe','Mit jedem eigenen Zug richtet dein Team 2,5 % mehr an, bis zu 18 %. Dazu 4 % mehr Leben.',{wut:.025,hp:.04}],a:[
  {n:'Schnappen',t:'Schaden, manchmal schutzlos',x:'Schaden und 35 % Chance auf schutzlos für 2 Züge.',cd:0,tg:'foe',o:[['dmg',108],['st','schutzlos',2,.35]],u:['Chance 60 % statt 35 %',{o:[['dmg',108],['st','schutzlos',2,.6]]}]},
  {n:'Untergraben',t:'Taucht ab, sehr schwer',x:'Verschwindet im Sand und bricht unter dem Ziel hervor. Sehr schwerer Schaden, Tempo −20.',cd:4,tg:'foe',o:[['dmg',156],['tempo',-20,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Treibsand',t:'Alle Gegner, langsam',x:'Trifft alle Gegner, 60 % Chance auf Frost-artige Lähmung, Tempo −12.',cd:4,tg:'foes',o:[['dmg',74],['tempo',-12,'t'],['st','schwach',1,.6]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Verschlucken',t:'Frisst Leben',x:'Schwerer Schaden und heilt sich um 18 %.',cd:4,tg:'foe',o:[['dmg',132],['heal',18,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
498:{r:'Angreifer',leg:'stern',l:['Himmelszelt','Bringt Tag und Nacht in jeden Kampf. Dein Team trifft auch bei Nacht mit voller Kraft und heilt auch bei Tag voll. Alle haben 6 % mehr Leben.',{tgn:1,hp:.06}],a:[
  {n:'Sternenklaue',t:'Schaden, manchmal voll',x:'Schaden. Trifft gegen Ziele mit vollem Leben sicher voll.',cd:0,tg:'foe',o:[['dmg',124,{voll:1}]],u:['Dazu Tempo +10',{o:[['dmg',124,{voll:1}],['tempo',10,'s']]}]},
  {n:'Milchstraße',t:'Alle Gegner, Team schneller',x:'Trifft alle Gegner, das Team bekommt Tempo +14.',cd:4,tg:'foes',o:[['dmg',104],['tempo',14,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Sternbild',t:'Sechs zufällige Treffer',x:'Sechs Sterne fallen auf zufällige Gegner, je 30 % Chance auf schutzlos.',cd:4,tg:'rnd',n3:6,o:[['dmg',58],['st','schutzlos',1,.3]],u:['Sieben Treffer',{n3:7}]},
  {n:'Supernova',t:'Riesiger Schaden, trifft hart',x:'Riesiger Schaden, 40 % mehr gegen Ziele mit schlechten Effekten. Danach 1 Zug Fokus.',cd:5,tg:'foe',o:[['dmg',172,{bad:.4}],['st','fokus',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]}
});
KIT[495].a[2].x='Trifft alle Gegner, 60 % Chance auf Schwäche für 1 Zug, Tempo −12.';
KIDS.push(480,483,486,489,492,495);LEGK.push(498);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
Object.assign(LE,{
sandkorn:{n:'Sand in die Augen',t:'Schwäche, Tempo runter',x:'Schaden, 2 Züge Schwäche und Tempo −15.',cd:3,tg:'foe',o:[['dmg',70],['st','schwach',2,1],['tempo',-15,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Natur','Feuer','Schatten','Blitz']},
oase:{n:'Oase',t:'Heilt alle ein wenig, reinigt',x:'Heilt alle um 7 % und entfernt je einen schlechten Effekt.',cd:4,tg:'allies',o:[['heal',7,'a'],['clean',1,'a']],u:['Heilt 10 % statt 7 %',{o:[['heal',10,'a'],['clean',1,'a']]}],w:['Wasser','Natur','Licht','Eis']}});
for(const k in LE)LE[k].le=k;
// ---- Regel: acht Züge Tag, acht Züge Nacht ----
const TNZ=8,istTag=f=>!(((Math.max(1,f.n)-1)/TNZ|0)%2);
{const P=Fight.prototype,{est:e0,heal:h0,next:n0,wave:w0}=P,tg=f=>f.o.regel==='zeit',ld=u=>u.ld&&u.ld.tgn;
P.wave=function(){w0.call(this);if(!this.o.regel&&this.u.some(u=>!u.i&&u.ld.tgn))this.o.regel='zeit'};
P.est=function(u,t,p,o){const m=e0.call(this,u,t,p,o);return tg(this)?m*(istTag(this)?1.2:ld(u)?1:.85):m};
P.heal=function(t,v,...r){if(tg(this))v*=istTag(this)?(ld(t)?1:.7):1.3;return h0.call(this,t,v,...r)};
P.next=function(){const u=n0.call(this);if(tg(this)&&this.n>1&&(this.n-1)%TNZ===0)this.E('zeit',{tag:istTag(this)});return u}}
TR.push(['zeit','Tag und Nacht wechseln: bei Tag trifft alles härter, bei Nacht heilt alles besser']);REGN.zeit='Tag und Nacht';
// ---- Kapitel 7 ----
const r8=saat(808),Z7=(k,l,rr,o)=>{const c=Z6(k,l,o);if(rr>=0){c.tg={};const i=TIT[r8()*5|0].id;for(const s of rr>1?['w','r','t']:rr?['w','r']:['w'])c.tg[s]=tgNeu(i,s,rr,r8)}return c};
const TN='Alle acht Züge wechseln Tag und Nacht.';
const K7=[
{n:'Der erste Krater',d:'Hier ist letzte Nacht ein Stern eingeschlagen. '+TN,tip:'Bei Tag trifft alles härter, bei Nacht heilt alles besser. Hau tagsüber drauf, heile nachts.',w:[[Z7(480,54,0),Z7(402,54,-1)],[Z7(483,54,0),Z7(480,55,0)]],t:44,o:0},
{n:'Rollende Sonnen',d:'Tausend Käfer, tausend Kugeln. Alle rollen nach Osten.',tip:'Käfer schützen sich gegenseitig. Entferne gute Effekte.',w:[[Z7(480,55,0),Z7(318,54,0)],[Z7(480,55,1),Z7(450,55,0),Z7(480,55,0)]],c:480,t:46,o:1},
{n:'Karawanenrast',d:'Das Lagerfeuer brennt noch. Die Karawane auch.',tip:'Kamele heilen und machen stark. Heilsperre oder Wasser helfen.',w:[[Z7(483,55,0),Z7(321,55,0)],[Z7(483,56,1),Z7(486,55,0),Z7(429,55,0)]],c:483,t:50,o:2,le:'oase'},
{n:'Das alte Fernrohr',d:'Jemand hat hier jede Nacht denselben Stern gesucht.',tip:'Das Buch macht andere bereit. Zuerst schließen, dann der Rest.',w:[[Z7(426,55,0),Z7(162,55,0)],[Z7(492,55,0),Z7(420,55,0),Z7(426,56,1)]],t:50,o:3,ei:1},
{n:'Durst',d:'Halte 22 eigene Züge durch. Ohne Schatten.',tip:'Heile nachts, dann wirkt es fast doppelt so stark wie am Tag.',w:[[Z7(483,57,1,{boss:4.8}),Z7(480,55,0),Z7(489,55,0)]],t:22,halt:22,b:1,o:4,sp:'Durchhalten'},
{n:'Flüsterdünen',d:'Zwei Ohren schauen aus dem Sand. Dann viele.',tip:'Fenneks jagen Geschwächte. Reinige Schwäche schnell.',w:[[Z7(486,56,0),Z7(168,55,0)],[Z7(486,56,1),Z7(417,56,0),Z7(486,56,1)]],c:486,t:46,o:5,le:'sandkorn'},
{n:'Skorpionschlucht',d:'Schau, wo du hintrittst. Nein, da nicht. Da auch nicht.',tip:'Alles hier ist giftig. Nimm jemanden mit, der reinigt.',w:[[Z7(489,56,0),Z7(177,56,0)],[Z7(489,56,1),Z7(423,56,0),Z7(489,56,1)]],c:489,t:48,o:6,ei:1},
{n:'Drei Wünsche',d:'Der Dschinn leiht dir sein eigenes Team. Behandle es gut.',tip:'Erst stark machen, dann springen. Der Käfer hält alles aus.',w:[[Z(483,49),Z(480,48),Z(489,48)],[Z(495,50),Z(486,49),Z(492,49)]],t:48,team:[[486,60],[492,60],[480,60]],o:7,sp:'Festes Team'},
{n:'Der letzte Brunnen',d:'Das Wasser lacht, wenn man hineinschaut.',tip:'Dschinns dürfen oft zweimal. Betäube sie oder bremse sie.',w:[[Z7(492,56,0),Z7(396,56,0)],[Z7(492,57,1),Z7(435,56,1),Z7(492,56,1)]],c:492,t:50,o:7},
{n:'Skarabax der Ewige',d:'Zwischenboss. Er rollt die Sonne seit tausend Jahren. Heute ist sie ihm weggerollt.',tip:'Schilde über Schilde. Schalenbruch, Gift und Brand gehen durch.',w:[[Z7(480,56,1),Z7(471,54,-1)],[Z7(480,58,2,{boss:2.6,batk:1}),Z7(483,56,1),Z7(441,56,1)]],t:68,b:1,o:1,ei:2},
{n:'Die Rippen',d:'Etwas sehr Großes ist hier gestorben. Etwas noch Größeres hat es gefressen.',tip:'Der Wurm trifft sehr schwer und selten. Schilde vor seinem großen Angriff.',w:[[Z7(495,57,1),Z7(456,56,0)],[Z7(495,57,1),Z7(495,57,1)]],c:495,t:50,o:8},
{n:'Sternenschauer',d:'Sie fallen hier jede Nacht. Manche stehen wieder auf.',tip:'Schnelle Angreifer mit wenig Leben. Angriffe auf alle lohnen sich.',w:[[Z7(450,57,1),Z7(486,57,0)],[Z7(450,57,1),Z7(432,57,1),Z7(450,58,1)]],t:46,o:0,ei:1},
{n:'Fata Morgana',d:'Kennst du sie? Nein. Doch. Nein.',tip:'Spiegel werfen den ersten schlechten Effekt zurück. Beginne mit einem schwachen.',w:[[Z7(420,57,1),Z7(390,57,1)],[Z7(492,57,1),Z7(420,58,1),Z7(408,57,1)]],t:50,o:9},
{n:'Drei Nächte',d:'Drei Wellen, und jede Nacht ist länger als die davor.',tip:'Teil dir die Kräfte ein. Die dritte Welle ist die schwerste.',w:[[Z7(486,57,1),Z7(489,57,1)],[Z7(168,57,1),Z7(417,57,1)],[Z7(486,58,1),Z7(444,55,-1),Z7(489,58,1)]],t:72,o:5},
{n:'Das Rätsel der Uhr',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Am Tag machst du 40 % mehr Schaden als bei Nacht. Heb dir die großen Schläge auf.',w:[[Z7(480,49,0),Z7(483,48,0),Z7(492,48,0)]],t:20,frist:20,b:1,o:3,sp:'Rätsel'},
{n:'Sandsturm',d:'Man sieht nichts mehr. Sie schon.',tip:'Hier kommt alles zusammen: Gift, Schwäche, schnelle Zähne.',w:[[Z7(489,58,1),Z7(486,58,1)],[Z7(495,58,1),Z7(489,58,1),Z7(486,58,1)]],t:52,o:4,ei:1},
{n:'Hof der Karawanen',d:'Ein König, zwei Leibwächter, sehr viel Gepäck.',tip:'Solange der König heilt, fällt niemand. Fang bei ihm an.',w:[[Z7(480,58,1),Z7(318,58,1)],[Z7(483,59,2),Z7(480,58,1),Z7(447,58,1)]],t:58,o:2},
{n:'Die zerbrochene Sternwarte',d:'Drei Wellen bis zur Kuppel. Oben leuchtet etwas.',tip:'Heb dir den Teamangriff für die letzte Welle auf.',w:[[Z7(426,58,1),Z7(432,58,1)],[Z7(492,58,1),Z7(468,58,1)],[Z7(450,59,2),Z7(420,58,1),Z7(486,58,1)]],t:74,o:3},
{n:'Mutter und Morgen',d:'Zwei Schatten am Himmel, größer als die Wüste. Hier unten kämpfen ihre Boten.',tip:'Der eine Bote bringt Tag, der andere Nacht. Besiege zuerst den, der deinem Plan im Weg steht.',w:[[Z7(471,56,1,{boss:1.5,batk:.95}),Z7(444,56,1,{boss:1.5,batk:.95})],[Z7(486,58,2),Z7(480,58,2),Z7(492,58,1)]],t:70,b:1,o:9,ei:2},
{n:'Der Fall des Himmels',d:'Astralis hält die Sterne zusammen. Seit Tagen, ganz allein. Er kann nicht mehr.',tip:'Nachts trifft er weiter mit voller Kraft. Schilde in der Nacht, Angriff am Tag.',w:[[Z7(480,57,2),Z7(450,57,1),Z7(486,57,2)],[Z7(498,58,2,{boss:2.7,batk:.96}),Z7(492,57,1),Z7(483,57,1)]],t:86,b:2,o:0,ei:2}];
// Der Ort steht erst fest, wenn die Kampfplätze geladen sind
// Stärke der Gegner, gemessen mit gut ausgerüsteten Teams
const MU7=[1.05,.92,.85,.87,1.1,.74,.7,.89,.87,.73,.92,.74,.78,.67,.75,.77,.7,.67,.57,.54];
K7.forEach((L,j)=>{L.kap=7;L.regel='zeit';const o=L.o;Object.defineProperty(L,'o',{enumerable:true,configurable:true,get:()=>typeof WORT==='undefined'?0:WORT+o});const f=1.013**j;L.r=L.b===2?{muenze:320000,erz:62000,wissen:3200}:{muenze:Math.round((46000+j*1500)*f*(L.b?1.5:1)),erz:Math.round((8800+j*280)*f*(L.b?1.5:1)),wissen:Math.round((370+j*11)*(L.b?1.6:1))};LV[110+j]=L;for(const w of L.w)for(const c of w)c.mu=MU7[j]});
NL=130;KAP.push({n:'Sternenwüste',von:110,bis:129});PR[498]=908;
LV[908]={n:'Die Prüfung der Sterne',d:'Diesmal hält er nichts zurück.',tip:'Drei Wellen unter offenem Himmel. Tag und Nacht treffen nur dich, nicht ihn.',w:[[Z7(450,57,1),Z7(480,57,1),Z7(486,57,1)],[Z7(498,59,2,{boss:2.9,batk:.98}),Z7(492,58,1),Z7(420,58,1)]],t:86,b:2,kap:0,leg:498,regel:'zeit',get o(){return typeof WORT==='undefined'?0:WORT+9},r:{muenze:260000,erz:50000,wissen:2800}};
for(const w of LV[908].w)for(const c of w)c.mu=.66;
HART.push({von:57,bis:60});for(let i=110;i<130;i++)hartBau(i);
BOSSG.push({n:'Sternenregen',el:'licht',p:106,s:'schutzlos',sc:.6,r:.08});
PAARE.push([486,168,'Zwei im Dunkeln','Sie sehen sich nur nachts. Das reicht ihnen.'],[480,450,'Kugelfreunde','Er rollt. Sie sitzt oben drauf.'],[483,453,'Heiß und kalt','Sie streiten jeden Tag, ob das Fenster aufbleibt.'],[492,309,'Wasserspiele','Wer länger die Luft anhält. Keiner von beiden braucht welche.'],[489,465,'Hochspannung zwei','Bitte noch weniger anfassen.'],[495,177,'Ohne Beine','Sie finden Treppen überbewertet.']);
