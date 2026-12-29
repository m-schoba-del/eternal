'use strict';
// ===== Die letzten Monster und zwei Geheimnisse (ohne Grafik) =====
const NEU7=[[447,'Feuer','Kohli','Schlackenhund','Dreikopf'],[450,'Licht','Sternkrümel','Kometling','Sternenfresser'],[453,'Eis','Walli','Eisbart','Packeisbaron'],[456,'Natur','Knospling','Farnklaue','Urwaldsaurus'],[459,'Wasser','Paddel','Schnabeldoktor','Flussprofessor'],[462,'Natur','Summsel','Honigbiene','Bienenkönigin'],[465,'Blitz','Zwirbel','Zitteraal','Stromdrache'],[468,'Blitz','Bimmel','Glöckner','Donnerglocke'],[471,'Licht','Heliora','Heliora','Heliora'],[474,'Natur','Aeterna','Aeterna','Aeterna']];
for(const[k,el,...n]of NEU7)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
447:{r:'Beschützer',l:['Drei Augenpaare','Angriffe auf ein einzelnes Ziel richten bei deinem Team 12 % weniger an.',{einz:.12}],a:[
  {n:'Zuschnappen',t:'Schaden, oft Brand',x:'Schaden und 40 % Chance auf Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',94],['st','brand',2,.4]],u:['Chance 70 % statt 40 %',{o:[['dmg',94],['st','brand',2,.7]]}]},
  {n:'Wachposten',t:'Spott, Schild, Regeneration',x:'2 Züge Spott, ein Schild und 2 Züge Regeneration.',cd:4,tg:'self',o:[['st','spott',2,1,'s'],['shield',18,'s'],['st','regen',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Drei Bissen',t:'Drei zufällige Treffer',x:'Jeder Kopf schnappt zu. Drei zufällige Treffer mit je 50 % Chance auf Brand.',cd:4,tg:'rnd',n3:3,o:[['dmg',70],['st','brand',2,.5]],u:['Brand sicher',{o:[['dmg',70],['st','brand',2,1]]}]},
  {n:'Torwächter',t:'Schild für alle, Gegner geschwächt',x:'Knurrt alle Gegner an, 50 % Chance auf Schwäche. Das Team bekommt einen Schild.',cd:5,tg:'foes',o:[['dmg',32],['st','schwach',2,.5],['shield',10,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
450:{r:'Angreifer',l:['Sternschnuppe','Jeder vierte Zug einer Kreatur im Team gibt ihr Fokus.',{schn:1}],a:[
  {n:'Funkelstoß',t:'Schaden, oft voll',x:'Schaden. Trifft gegen Ziele mit vollem Leben sicher voll.',cd:0,tg:'foe',o:[['dmg',114,{voll:1}]],u:['Dazu Tempo +10',{o:[['dmg',114,{voll:1}],['tempo',10,'s']]}]},
  {n:'Kometenschweif',t:'Alle Gegner, selbst schneller',x:'Trifft alle Gegner und gibt sich 2 Züge Eile.',cd:4,tg:'foes',o:[['dmg',84],['st','eile',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Einschlag',t:'Sehr schwer, danach schutzlos',x:'Sehr schwerer Schaden, das Ziel ist 2 Züge schutzlos.',cd:4,tg:'foe',o:[['dmg',158],['st','schutzlos',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Lichthunger',t:'Frisst gute Effekte',x:'Stiehlt die guten Effekte des Ziels, Schaden und heilt sich um 10 %.',cd:4,tg:'foe',o:[['raub','t'],['dmg',112],['heal',10,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
453:{r:'Unterstützer',l:['Dickes Eis','Gute Effekte der Gegner halten einen Zug kürzer.',{kurz:1}],a:[
  {n:'Hauerhieb',t:'Schaden, manchmal Frost',x:'Schaden und 40 % Chance auf Frost für 2 Züge.',cd:0,tg:'foe',o:[['dmg',102],['st','frost',2,.4]],u:['Chance 70 % statt 40 %',{o:[['dmg',102],['st','frost',2,.7]]}]},
  {n:'Fischpaket',t:'Heilt einen, Tempo +40',x:'Heilt eine Kreatur um 12 % und gibt ihr Tempo +40.',cd:3,tg:'ally',o:[['heal',12,'t'],['tempo',40,'t']],u:['Dazu Fokus',{o:[['heal',12,'t'],['tempo',40,'t'],['st','fokus',2,1]]}]},
  {n:'Polarhymne',t:'Alle stark, kleiner Schild',x:'Das ganze Team ist 2 Züge stark und bekommt einen kleinen Schild.',cd:5,tg:'allies',o:[['st','stark',2,1,'a'],['shield',8,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Bauchklatscher',t:'Alle Gegner, Frost und langsam',x:'Trifft alle Gegner, 60 % Chance auf Frost, Tempo −8.',cd:4,tg:'foes',o:[['dmg',70],['st','frost',2,.6],['tempo',-8,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
456:{r:'Angreifer',l:['Urinstinkt','Mit jedem eigenen Zug richtet dein Team 3 % mehr an, bis zu 18 %.',{wut:.03}],a:[
  {n:'Krallenhieb',t:'Schaden, manchmal schutzlos',x:'Schaden und 30 % Chance auf schutzlos für 2 Züge.',cd:0,tg:'foe',o:[['dmg',110],['st','schutzlos',2,.3]],u:['Chance 50 % statt 30 %',{o:[['dmg',110],['st','schutzlos',2,.5]]}]},
  {n:'Hetzjagd',t:'Doppelt unter 40 %, noch ein Zug',x:'Schaden, doppelt unter 40 % Leben. Besiegt er das Ziel, ist er gleich noch einmal dran.',cd:4,tg:'foe',o:[['dmg',116,{ex:.4,again:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Urschrei',t:'Stark, Gegner langsamer',x:'2 Züge stark und Fokus. Alle Gegner verlieren 14 Tempo.',cd:4,tg:'foes',o:[['tempo',-14,'t'],['st','stark',2,1,'s'],['st','fokus',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Schwanzfeger',t:'Alle Gegner, bricht Schutz',x:'Entfernt gute Effekte und trifft alle Gegner.',cd:5,tg:'foes',o:[['strip','t'],['dmg',90]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
459:{r:'Heiler',l:['Erste Hilfe','Jede Heilung deines Teams entfernt mit 40 % Chance einen schlechten Effekt.',{hcl:.4}],a:[
  {n:'Schnabelstupser',t:'Schaden, kleine Heilung',x:'Schaden und heilt die schwächste Kreatur um 8 %.',cd:0,tg:'foe',o:[['dmg',88],['heal',8,'w']],u:['Heilt 12 % statt 8 %',{o:[['dmg',88],['heal',12,'w']]}]},
  {n:'Visite',t:'Heilt und reinigt alle',x:'Heilt alle um 12 % und entfernt je einen schlechten Effekt.',cd:4,tg:'allies',o:[['heal',12,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Bitterer Saft',t:'Heilt stark, macht stark',x:'Heilt eine Kreatur um 24 %, entfernt alle schlechten Effekte und macht sie 1 Zug stark.',cd:3,tg:'ally',o:[['clean',9,'t'],['heal',24,'t'],['st','stark',1,1]],u:['Stark 2 Züge',{o:[['clean',9,'t'],['heal',24,'t'],['st','stark',2,1]]}]},
  {n:'Giftsporn',t:'Gift und Schwäche',x:'Ja, er hat einen. Schaden, 3 Züge Gift und 2 Züge Schwäche.',cd:4,tg:'foe',o:[['dmg',96],['st','gift',3,1],['st','schwach',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
462:{r:'Heiler',l:['Volle Waben','Dein Team hat 6 % mehr Leben und heilt jeden Zug 1,5 %.',{hp:.06,reg:.015}],a:[
  {n:'Stachel',t:'Schaden, oft Gift',x:'Schaden, 50 % Chance auf Gift. Heilt die schwächste Kreatur um 5 %.',cd:0,tg:'foe',o:[['dmg',86],['st','gift',2,.5],['heal',5,'w']],u:['Vergiftet sicher',{o:[['dmg',86],['st','gift',2,1],['heal',5,'w']]}]},
  {n:'Honigregen',t:'Heilt alle über Zeit',x:'Heilt alle um 6 % und gibt 3 Züge Regeneration.',cd:4,tg:'allies',o:[['heal',6,'a'],['st','regen',3,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Gelée royale',t:'Heilt einen stark, Schild',x:'Heilt eine Kreatur um 22 %, dazu ein Schild und Tempo +20.',cd:3,tg:'ally',o:[['heal',22,'t'],['shield',12,'t'],['tempo',20,'t']],u:['Schild 20 % statt 12 %',{o:[['heal',22,'t'],['shield',20,'t'],['tempo',20,'t']]}]},
  {n:'Schwarm',t:'Fünf zufällige Stiche',x:'Der ganze Stock kommt. Fünf zufällige Treffer mit je 40 % Chance auf Gift.',cd:5,tg:'rnd',n3:5,o:[['dmg',40],['st','gift',2,.4]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
465:{r:'Heiler',l:['Herzschrittmacher','Heilungen deines Teams sind 12 % stärker, das Team beginnt mit Tempo +10.',{heal:.12,start:10}],a:[
  {n:'Kribbeln',t:'Schaden, treibt Schwächsten an',x:'Schaden. Heilt die schwächste Kreatur um 6 %.',cd:0,tg:'foe',o:[['dmg',92],['heal',6,'w']],u:['Dazu Tempo +10 für alle',{o:[['dmg',92],['heal',6,'w'],['tempo',10,'a']]}]},
  {n:'Schockwelle',t:'Heilt alle, Tempo +12',x:'Heilt alle um 10 % und gibt ihnen Tempo +12.',cd:4,tg:'allies',o:[['heal',10,'a'],['tempo',12,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Weg vom Tisch!',t:'Holt zurück oder heilt alle',x:'Belebt eine besiegte Kreatur mit 50 % Leben. Ist keine besiegt, heilt er alle.',cd:6,tg:'allies',o:[['revive',50]],u:['Abklingzeit 1 Zug kürzer',{cd:5}]},
  {n:'Starkstrom',t:'Alle Gegner, manchmal betäubt',x:'Trifft alle Gegner, 25 % Chance auf 1 Zug Betäubung.',cd:5,tg:'foes',o:[['dmg',66],['st','stun',1,.25]],u:['Chance 40 % statt 25 %',{o:[['dmg',66],['st','stun',1,.4]]}]}]},
468:{r:'Unterstützer',l:['Erster Gong','Dein Team beginnt jeden Kampf mit 2 Zügen Eile.',{stb:['eile',2]}],a:[
  {n:'Klöppel',t:'Schaden, senkt Tempo',x:'Schaden und Tempo −10.',cd:0,tg:'foe',o:[['dmg',102],['tempo',-10,'t']],u:['Tempo −18 statt −10',{o:[['dmg',102],['tempo',-18,'t']]}]},
  {n:'Alarm!',t:'Alle nach vorn',x:'Das ganze Team bekommt Tempo +28.',cd:4,tg:'allies',o:[['tempo',28,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Zwölfter Schlag',t:'Ein Freund: Pausen weg, stark',x:'Die Pausen einer Kreatur werden 3 Züge kürzer, sie ist 2 Züge stark.',cd:4,tg:'ally',o:[['cd',-3,'t'],['st','stark',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Donnerhall',t:'Alle Gegner geschwächt',x:'Trifft alle Gegner, 70 % Chance auf Schwäche für 2 Züge.',cd:5,tg:'foes',o:[['dmg',68],['st','schwach',2,.7]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
471:{r:'Unterstützer',leg:'sonne',geh:1,l:['Herz der Sonne','Alle sieben Züge geht die Sonne auf: Dein Team heilt 6 %, die Gegner verlieren 6 %.',{son:1}],a:[
  {n:'Sonnenstrahl',t:'Schaden, heilt den Schwächsten',x:'Schaden und heilt die schwächste Kreatur um 7 %.',cd:0,tg:'foe',o:[['dmg',114],['heal',7,'w']],u:['Dazu 50 % Chance auf Brand',{o:[['dmg',114],['heal',7,'w'],['st','brand',2,.5]]}]},
  {n:'Goldener Morgen',t:'Alle stark, gereinigt, schneller',x:'Entfernt je zwei schlechte Effekte, das Team ist 2 Züge stark und bekommt Tempo +12.',cd:5,tg:'allies',o:[['clean',2,'a'],['st','stark',2,1,'a'],['tempo',12,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Sonnenwende',t:'Pausen kürzer für alle',x:'Die Pausen aller Freunde werden 1 Zug kürzer, die Pausen aller Gegner 1 Zug länger.',cd:5,tg:'foes',o:[['cd',1,'t'],['cd',-1,'a'],['dmg',58]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Zenit',t:'Alle Gegner, Brand, heilt alle',x:'Trifft alle Gegner mit 2 Zügen Brand und heilt das Team um 9 %.',cd:5,tg:'foes',o:[['dmg',96],['st','brand',2,1],['heal',9,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
474:{r:'Angreifer',leg:'ur',geh:1,l:['Alle zusammen','Für jedes verschiedene Element im Team haben alle 5 % mehr Leben und richten 5 % mehr Schaden an.',{bunt:.05}],a:[
  {n:'Erster Schritt',t:'Schaden, immer im Vorteil',x:'Schaden. Aeterna ist gegen jedes Element im Vorteil.',cd:0,tg:'foe',o:[['dmg',104]],u:['Dazu Tempo +12',{o:[['dmg',104],['tempo',12,'s']]}]},
  {n:'Sieben Farben',t:'Sieben Treffer, bunte Effekte',x:'Sieben zufällige Treffer. Jeder kann Brand, Gift, Frost oder Nässe hinterlassen.',cd:5,tg:'rnd',n3:7,o:[['dmg',42],['st','brand',2,.2],['st','gift',2,.2],['st','frost',2,.2],['st','nass',2,.2]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Erinnerung',t:'Holt zurück oder heilt, reinigt',x:'Belebt eine besiegte Kreatur mit 50 % Leben oder heilt alle. Entfernt je zwei schlechte Effekte.',cd:6,tg:'allies',o:[['revive',50],['clean',2,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:5}]},
  {n:'Wie am ersten Tag',t:'Riesiger Schaden, noch ein Zug',x:'Riesiger Schaden. Besiegt Aeterna das Ziel, ist sie sofort wieder dran.',cd:5,tg:'foe',o:[['dmg',165,{again:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]}
});
KIDS.push(447,450,453,456,459,462,465,468);LEGK.push(471,474);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
const GEHEIM=[471,474];PR[471]=906;PR[474]=907;
LV[906]={n:'Die Prüfung der Sonne',d:'Über den Wolken steht ein Tempel, den niemand gebaut hat. Heliora schläft darin.',tip:'Alle sieben Züge brennt ihre Sonne auf dein Team. Heile kurz davor, nicht kurz danach.',w:[[Z6(162,54),Z6(420,54),Z6(450,54)],[Z6(471,55,{boss:2.7,batk:.98}),Z6(390,54),Z6(357,54)]],t:80,b:2,kap:0,leg:471,regel:'',o:60,r:{muenze:130000,erz:26000,wissen:1600}};
LV[907]={n:'Wo alles begann',d:'Eine kleine Lichtung. Drei vertraute Gesichter. Und dahinter jemand, der schon immer da war.',tip:'Drei Wellen: deine ersten Freunde, die alten Hüter, und dann Aeterna. Sie ist gegen jedes Element im Vorteil.',w:[[Z6(0,49),Z6(24,49),Z6(30,48)],[Z5(212,41),Z5(402,41),Z5(399,41)],[Z6(474,54,{boss:2.1,batk:.9}),Z6(51,51),Z6(63,51)]],t:100,b:2,kap:0,leg:474,regel:'',o:61,r:{muenze:200000,erz:40000,wissen:2500}};
PAARE.push([447,0,'Alter Hund, junger Fuchs','Er lässt ihn auf allen drei Köpfen schlafen.'],[453,354,'Eisbahn','Einer schiebt, einer rutscht.'],[456,327,'Verwandte?','Beide sind sich sicher. Niemand sonst.'],[459,309,'Praxis am Fluss','Eine Perle pro Behandlung.'],[462,396,'Honigbad','Eine Bienenkönigin, ein Nilpferd, sehr viel Honig.'],[465,378,'Hochspannung','Fass sie nie gleichzeitig an.'],[468,393,'Wer weckt die Basis?','Jeden Morgen ein Wettrennen.'],[450,408,'Himmel und Tiefe','Beide leuchten. Beide haben Hunger.']);
// ===== Feinschliff =====
{const o=(k,i,v)=>{KIT[k].a[i]={...KIT[k].a[i],...v}},U=n=>['Abklingzeit 1 Zug kürzer',{cd:n}];
o(24,1,{o:[['st','spott',2,1,'s'],['shield',13,'a']]});
o(306,1,{o:[['dmg',64],['st','nass',2,1],['tempo',28,'a']]});o(306,3,{x:'Die Pausen des Teams werden 1 Zug kürzer, dazu heilen alle um 15 %.',o:[['cd',-1,'a'],['heal',15,'a']]});
o(348,1,{o:[['dmg',134,{ex:.4}],['heal',12,'s']],x:'Schaden, doppelt unter 40 % Leben. Heilt sich um 12 %.'});o(348,3,{o:[['st','stark',2,1,'s'],['st','fokus',2,1,'s'],['tempo',50,'s']],x:'2 Züge stark, Fokus und Tempo +50.'});
o(336,3,{x:'Entfernt zwei schlechte Effekte, 3 Züge Konter, ein Schild und Tempo +25.',o:[['clean',2,'s'],['st','konter',3,1,'s'],['shield',26,'s'],['tempo',25,'s']],u:['Dazu 2 Züge Spott',{o:[['clean',2,'s'],['st','konter',3,1,'s'],['st','spott',2,1,'s'],['shield',26,'s'],['tempo',25,'s']]}]});
o(411,3,{o:[['clean',2,'a'],['shield',14,'a']]});o(396,3,{o:[['shield',17,'a'],['st','konter',1,1,'a']],u:['Konter 2 Züge',{o:[['shield',17,'a'],['st','konter',2,1,'a']]}]});
o(177,3,{x:'Schaden. Lässt jedes Gift am Ziel platzen für je 45 % mehr Schaden.',o:[['dmg',104,{burst:.45}]],u:['55 % je Gift statt 45 %',{o:[['dmg',104,{burst:.55}]]}]});
o(426,3,{o:[['strip','t'],['dmg',66],['cd',1,'t']]});
o(30,0,{o:[['dmg',84],['heal',8,'w']],u:['Heilt 12 % statt 8 %',{o:[['dmg',84],['heal',12,'w']]}]});o(366,0,{o:[['dmg',108]]});o(426,0,{o:[['dmg',120],['st','schwach',2,.35]],u:['Chance 60 % statt 35 %',{o:[['dmg',120],['st','schwach',2,.6]]}]})}
// Spitzen auf der Reise glätten: gemessen mit Teams ohne viel Feinarbeit. Der schwere Modus bleibt, wie er ist.
for(const[i,d]of Object.entries({11:2,12:2,13:4,16:3,18:5,19:4,23:2,27:6,29:1,37:1,49:2,51:2,52:3,53:3,55:1,57:1,58:3,59:5,61:5,62:1,64:3,66:3,67:6,68:6,69:3,72:2,73:1,75:2,78:1,79:2,80:6,82:6,83:5,84:6,87:4,88:5,89:8,91:6,92:6,93:3,95:2,96:5,97:1,99:6,100:6,101:2,103:6,104:5,105:2,106:4,107:5,108:6,109:6}))for(const w of LV[i].w)for(const c of w)c.l-=d;
for(const[i,d]of Object.entries({51:1,52:1,55:1,66:1,75:1,59:2,64:2,69:4,79:3,89:4,99:5,104:1,109:3}))for(const w of LV[i].w)for(const c of w){c.l-=d;if(c.boss)c.boss=Math.round(c.boss*(1-d*.025)*100)/100}
