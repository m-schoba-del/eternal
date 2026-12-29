'use strict';
// ===== Schattenreich (ohne Grafik) =====
const NEU6=[[417,'Schatten','Flatterling','Dämmerschwinge','Graf Nachtschwinge'],[420,'Licht','Dauni','Silberschwan','Spiegelkönigin'],[423,'Natur','Sporling','Schleierhut','Myzelkönig'],[426,'Schatten','Eselsohr','Flüsterbuch','Grimoran'],[429,'Feuer','Dochtling','Leuchterling','Wachskönig'],[432,'Eis','Klirrling','Eislibelle','Kristallkaiser'],[435,'Wasser','Ottilie','Flussotter','Strömungsmeister'],[438,'Blitz','Funkelhörnchen','Blitzhörnchen','Gewitterschweif'],[441,'Licht','Helmling','Lichtritter','Ehrenwächter'],[444,'Schatten','Noctaris','Noctaris','Noctaris']];
for(const[k,el,...n]of NEU6)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
417:{r:'Angreifer',l:['Blutmond','Dein Team heilt sich um 7 % des Schadens, den es anrichtet.',{vamp:.07}],a:[
  {n:'Nachtbiss',t:'Schaden, saugt Leben',x:'Schaden und heilt sich um 6 %.',cd:0,tg:'foe',o:[['dmg',108],['heal',6,'s']],u:['Heilt 10 % statt 6 %',{o:[['dmg',108],['heal',10,'s']]}]},
  {n:'Schallwelle',t:'Alle Gegner, Tempo runter',x:'Trifft alle Gegner und wirft sie um 10 Tempo zurück.',cd:4,tg:'foes',o:[['dmg',80],['tempo',-10,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Umhang der Nacht',t:'Regeneration und Fokus',x:'2 Züge Regeneration, Fokus und Tempo +30.',cd:4,tg:'self',o:[['st','regen',2,1,'s'],['st','fokus',2,1,'s'],['tempo',30,'s']],u:['Dazu 2 Züge stark',{o:[['st','regen',2,1,'s'],['st','fokus',2,1,'s'],['tempo',30,'s'],['st','stark',2,1,'s']]}]},
  {n:'Aderlass',t:'Schwer, Heilsperre',x:'Schwerer Schaden und 2 Züge Heilsperre. Heilt sich um 14 %.',cd:4,tg:'foe',o:[['dmg',146],['st','sperre',2,1],['heal',14,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
420:{r:'Unterstützer',l:['Spiegelglanz','Der erste schlechte Effekt auf jeder Kreatur deines Teams springt auf den Verursacher zurück.',{spieg:1}],a:[
  {n:'Flügelschlag',t:'Schaden, treibt Angreifer an',x:'Schaden. Der stärkste Angreifer im Team bekommt Tempo +16.',cd:0,tg:'foe',o:[['dmg',100],['tempo',16,'b']],u:['Tempo +24 statt +16',{o:[['dmg',100],['tempo',24,'b']]}]},
  {n:'Spiegelbild',t:'Ein Freund: stark und Konter',x:'Eine Kreatur ist 2 Züge stark und bekommt 2 Züge Konter.',cd:3,tg:'ally',o:[['st','stark',2,1],['st','konter',2,1],['shield',10,'t']],u:['Schild 18 % statt 10 %',{o:[['st','stark',2,1],['st','konter',2,1],['shield',18,'t']]}]},
  {n:'Schwanensee',t:'Eile und Reinigung für alle',x:'Das ganze Team hat 2 Züge Eile, je ein schlechter Effekt verschwindet.',cd:5,tg:'allies',o:[['st','eile',2,1,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Blendender Tanz',t:'Alle Gegner geschwächt',x:'Trifft alle Gegner, 75 % Chance auf Schwäche für 2 Züge.',cd:4,tg:'foes',o:[['dmg',62],['st','schwach',2,.75]],u:['Schwächt sicher',{o:[['dmg',62],['st','schwach',2,1]]}]}]},
423:{r:'Störer',l:['Weites Geflecht','Fällt ein vergifteter Gegner, springt sein Gift auf alle anderen Gegner über.',{myz:1}],a:[
  {n:'Hutstoß',t:'Schaden, oft Gift',x:'Schaden und 70 % Chance auf Gift für 3 Züge.',cd:0,tg:'foe',o:[['dmg',84],['st','gift',3,.7]],u:['Vergiftet sicher',{o:[['dmg',84],['st','gift',3,1]]}]},
  {n:'Schlafsporen',t:'Betäubt Vergiftete',x:'Trifft alle Gegner. Vergiftete werden mit 65 % Chance 1 Zug betäubt.',cd:5,tg:'foes',o:[['if','gift',['st','stun',1,.65]],['dmg',56]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Hexenring',t:'Gift für alle, heilt sich',x:'Alle Gegner bekommen 3 Züge Gift. Heilt sich um 12 %.',cd:4,tg:'foes',o:[['dmg',36],['st','gift',3,1],['heal',12,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Zersetzen',t:'Mehr Schaden je Gift',x:'Schaden, 30 % mehr je Gift am Ziel. Das Ziel ist 2 Züge schutzlos.',cd:4,tg:'foe',o:[['dmg',104,{per:['gift',.3]}],['st','schutzlos',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
426:{r:'Unterstützer',l:['Eselsohren','Fähigkeiten deines Teams haben 18 % Chance, sofort wieder bereit zu sein.',{merk:.18}],a:[
  {n:'Papierschnitt',t:'Schaden, Pause länger',x:'Schaden und 35 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',112],['st','schwach',2,.35]],u:['Chance 60 % statt 35 %',{o:[['dmg',112],['st','schwach',2,.6]]}]},
  {n:'Vorlesestunde',t:'Kürzere Pausen für alle',x:'Die Pausen des ganzen Teams werden 1 Zug kürzer, dazu Tempo +22.',cd:5,tg:'allies',o:[['cd',-1,'a'],['tempo',22,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Verbotenes Kapitel',t:'Ein Freund: stark, Fokus, Tempo',x:'Eine Kreatur ist 2 Züge stark, hat Fokus und bekommt Tempo +40.',cd:4,tg:'ally',o:[['st','stark',2,1],['st','fokus',2,1],['tempo',40,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Ausradieren',t:'Gute Effekte weg bei allen',x:'Entfernt die guten Effekte aller Gegner, ihre Pausen dauern 1 Zug länger.',cd:5,tg:'foes',o:[['strip','t'],['dmg',54],['cd',1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
429:{r:'Heiler',l:['Letztes Licht','Fällt jemand aus deinem Team, heilt der Rest sofort um 18 %.',{letz:.18}],a:[
  {n:'Wachsspritzer',t:'Schaden, kleine Heilung',x:'Schaden, 40 % Chance auf Brand. Heilt die schwächste Kreatur um 6 %.',cd:0,tg:'foe',o:[['dmg',84],['st','brand',2,.4],['heal',6,'w']],u:['Heilt 10 % statt 6 %',{o:[['dmg',84],['st','brand',2,.4],['heal',10,'w']]}]},
  {n:'Kerzenschein',t:'Heilt alle, Regeneration',x:'Heilt alle um 10 % und gibt 2 Züge Regeneration.',cd:4,tg:'allies',o:[['heal',10,'a'],['st','regen',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'An beiden Enden',t:'Heilt einen, macht ihn stark',x:'Heilt eine Kreatur um 20 % und macht sie 2 Züge stark.',cd:3,tg:'ally',o:[['heal',20,'t'],['st','stark',2,1]],u:['Heilt 28 % statt 20 %',{o:[['heal',28,'t'],['st','stark',2,1]]}]},
  {n:'Wachsguss',t:'Alle Gegner: Brand, langsam',x:'Heißes Wachs. Alle Gegner bekommen 2 Züge Brand und verlieren 10 Tempo.',cd:5,tg:'foes',o:[['dmg',46],['st','brand',2,1],['tempo',-10,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
432:{r:'Angreifer',l:['Tausend Facetten','Dein Team trifft 8 % häufiger voll, Volltreffer geben Tempo +8.',{crit:.08,crw:8}],a:[
  {n:'Flügelklinge',t:'Schaden, oft Frost',x:'Schaden und 40 % Chance auf Frost für 2 Züge.',cd:0,tg:'foe',o:[['dmg',106],['st','frost',2,.4]],u:['Chance 65 % statt 40 %',{o:[['dmg',106],['st','frost',2,.65]]}]},
  {n:'Kristallregen',t:'Fünf zufällige Treffer',x:'Fünf Splitter treffen zufällige Gegner, je 25 % Chance auf Frost.',cd:4,tg:'rnd',n3:5,o:[['dmg',48],['st','frost',2,.25]],u:['Je Splitter 45 % Chance',{o:[['dmg',48],['st','frost',2,.45]]}]},
  {n:'Sturzflug',t:'Sicher voll gegen Frost',x:'Starker Schaden. Trifft gegen Ziele mit Frost sicher voll, Tempo +25.',cd:3,tg:'foe',o:[['dmg',134,{sure:['frost']}],['tempo',25,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Prisma',t:'Zersplittert Frost bei allen',x:'Trifft alle Gegner. Frost zersplittert und trifft auch die Nachbarn.',cd:5,tg:'foes',o:[['dmg',76,{split:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
435:{r:'Angreifer',l:['Verspielte Strömung','Dein Team richtet an nassen Zielen 16 % mehr an.',{vnl:.16}],a:[
  {n:'Muschelschlag',t:'Schaden, macht nass',x:'Schaden und 50 % Chance, das Ziel 2 Züge nass zu machen.',cd:0,tg:'foe',o:[['dmg',118],['st','nass',2,.5]],u:['Macht sicher nass',{o:[['dmg',118],['st','nass',2,1]]}]},
  {n:'Wasserrutsche',t:'Alle Gegner nass, Tempo',x:'Rutscht durch alle Gegner hindurch. Alle sind 2 Züge nass, er bekommt Tempo +20.',cd:4,tg:'foes',o:[['dmg',78],['st','nass',2,1],['tempo',20,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Muschelknacker',t:'Hart gegen Nasse, bricht Schutz',x:'Entfernt gute Effekte. Starker Schaden, 40 % mehr gegen nasse Ziele.',cd:3,tg:'foe',o:[['strip','t'],['dmg',126,{per:['nass',.4]}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Pfote in Pfote',t:'Schild und Tempo für einen',x:'Eine Kreatur bekommt einen Schild, Regeneration und Tempo +25.',cd:4,tg:'ally',o:[['shield',18,'t'],['st','regen',2,1],['tempo',25,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
438:{r:'Störer',l:['Hellwach','Setzt ein Gegner eine Fähigkeit mit Pause ein, bekommt dein Team Tempo +5.',{lausch:5}],a:[
  {n:'Nusswurf',t:'Schaden, senkt Tempo',x:'Schaden und Tempo −12.',cd:0,tg:'foe',o:[['dmg',96],['tempo',-12,'t']],u:['Tempo −20 statt −12',{o:[['dmg',96],['tempo',-20,'t']]}]},
  {n:'Kugelblitz',t:'Oft betäubt',x:'Schaden und 60 % Chance, das Ziel 1 Zug zu betäuben.',cd:4,tg:'foe',o:[['dmg',112],['st','stun',1,.6]],u:['Chance 85 % statt 60 %',{o:[['dmg',112],['st','stun',1,.85]]}]},
  {n:'Wintervorrat',t:'Eile und Schild für sich',x:'2 Züge Eile, ein Schild und Tempo +30.',cd:4,tg:'self',o:[['st','eile',2,1,'s'],['shield',18,'s'],['tempo',30,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Knisterschweif',t:'Alle Gegner schutzlos',x:'Trifft alle Gegner, 60 % Chance auf schutzlos für 2 Züge.',cd:5,tg:'foes',o:[['dmg',70],['st','schutzlos',2,.6]],u:['Chance 90 % statt 60 %',{o:[['dmg',70],['st','schutzlos',2,.9]]}]}]},
441:{r:'Beschützer',l:['Ehrenwort','Wer im Team unter ein Drittel Leben fällt, nimmt 25 % weniger Schaden.',{ehre:.25}],a:[
  {n:'Schildhieb',t:'Schaden, eigener Schild',x:'Schaden und ein Schild von 8 % des eigenen Lebens.',cd:0,tg:'foe',o:[['dmg',88],['shield',8,'s']],u:['Schild 13 % statt 8 %',{o:[['dmg',88],['shield',13,'s']]}]},
  {n:'Schwur',t:'Spott, Schild für alle',x:'Zieht 2 Züge alle Angriffe auf sich, das Team bekommt einen Schild.',cd:4,tg:'allies',o:[['st','spott',2,1,'s'],['shield',13,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Richtspruch',t:'Schild wird zu Schaden',x:'Schaden, der eigene Schild kommt voll dazu. Schwächt 2 Züge.',cd:4,tg:'foe',o:[['dmg',104,{shd:1.2}],['st','schwach',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Standhaft',t:'Heilt und reinigt sich, Konter',x:'Heilt sich um 18 %, entfernt zwei schlechte Effekte, 2 Züge Konter.',cd:4,tg:'self',o:[['heal',18,'s'],['clean',2,'s'],['st','konter',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
444:{r:'Störer',leg:'nacht',l:['Herz der Nacht','Bringt das Vergessen in jeden Kampf, dein Team bleibt davon verschont. Gegen Ziele mit schlechten Effekten 14 % mehr Schaden.',{nah:1,badl:.14}],a:[
  {n:'Sternenfang',t:'Schaden, oft Schwäche',x:'Schaden und 50 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',112],['st','schwach',2,.5]],u:['Schwächt sicher',{o:[['dmg',112],['st','schwach',2,1]]}]},
  {n:'Namensraub',t:'Stiehlt Effekte, Pause länger',x:'Gute Effekte des Ziels gehören danach ihm. Schaden, Pausen des Ziels 2 Züge länger.',cd:4,tg:'foe',o:[['raub','t'],['dmg',136],['cd',2,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Sternlose Nacht',t:'Alle Gegner: schutzlos, langsam',x:'Trifft alle Gegner. Sie sind 2 Züge schutzlos und verlieren 12 Tempo.',cd:5,tg:'foes',o:[['dmg',72],['st','schutzlos',2,1],['tempo',-12,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Finsternis',t:'Riesig gegen Geschwächte',x:'Riesiger Schaden, 50 % mehr gegen Ziele mit schlechten Effekten. Tempo +25.',cd:5,tg:'foe',o:[['dmg',168,{bad:.5}],['tempo',25,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]}
});
KIDS.push(417,420,423,426,429,432,435,438,441);LEGK.push(444);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
Object.assign(LE,{
wunde:{n:'Offene Wunde',t:'Gift und Heilsperre',x:'Schaden, 3 Züge Gift und 2 Züge Heilsperre.',cd:3,tg:'foe',o:[['dmg',72],['st','gift',3,1],['st','sperre',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Schatten','Natur','Feuer','Eis']},
lichtmauer:{n:'Lichtmauer',t:'Kleiner Schild für alle, reinigt',x:'Das Team bekommt einen kleinen Schild, je ein schlechter Effekt verschwindet.',cd:5,tg:'allies',o:[['shield',9,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}],w:['Licht','Wasser','Natur','Blitz']},
gnade:{n:'Gnadenstoß',t:'Doppelt unter 35 % Leben',x:'Schaden, doppelt gegen Ziele unter 35 % Leben.',cd:3,tg:'foe',o:[['dmg',92,{ex:.35}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Schatten','Feuer','Eis','Wasser','Blitz']},
zeitdieb:{n:'Zeitdieb',t:'Stiehlt Tempo',x:'Schaden. Das Ziel verliert 22 Tempo, die Kreatur selbst bekommt 25.',cd:4,tg:'foe',o:[['dmg',66],['tempo',-22,'t'],['tempo',25,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Schatten','Blitz','Eis','Licht','Natur']},
troest:{n:'Trost',t:'Heilt den Schwächsten',x:'Heilt eine Kreatur um 16 % und gibt ihr Tempo +15.',cd:3,tg:'ally',o:[['heal',16,'t'],['tempo',15,'t']],u:['Heilt 22 % statt 16 %',{o:[['heal',22,'t'],['tempo',15,'t']]}],w:['Feuer','Licht','Wasser','Natur','Schatten']}});
for(const k in LE)LE[k].le=k;
// ===== Kapitel 6 =====
const Z6=(k,l,o)=>Z(k,l,{g:{kralle:5,panzer:5,feder:5},a:[3,3,3,3],s:[1,2,3],star:5,t:{atk:10,hp:10,spd:10,w:l>54?{atk5:1,hp5:2,spd5:1}:{}},am:[{s:'nacht',q:3,m:['atk',l>54?8:7],z:[]},{s:'fels',q:3,m:['hp',l>54?8:7],z:[]}],...o});
const VG='Alle neun Züge kommt das Vergessen.';
const K6=[
{n:'Das Tor ohne Namen',d:'Dahinter weiß niemand mehr, wie er heißt. '+VG,tip:'Das Vergessen löscht gute Effekte und verlängert Pausen. Stärke dein Team gleich danach, nicht davor.',w:[[Z6(417,50),Z6(168,50)],[Z6(177,50),Z6(417,51)]],t:42,o:50},
{n:'Flatterkeller',d:'Tausend Flügel. Kein einziges Fenster.',tip:'Fledermäuse heilen sich beim Beißen. Heilsperre oder Schwäche hilft.',w:[[Z6(417,51),Z6(312,50)],[Z6(417,51),Z6(345,51),Z6(417,51)]],c:417,t:44,o:51},
{n:'Sporental',d:'Atme nicht zu tief ein.',tip:'Vergiftete schlafen ein. Reinige Gift, bevor die Schlafsporen kommen.',w:[[Z6(423,51),Z6(42,51)],[Z6(423,52),Z6(177,51),Z6(423,51)]],c:423,t:48,o:52,le:'wunde'},
{n:'Stille Bibliothek',d:'Pssst.',tip:'Das Buch macht andere stark. Schließ es zuerst.',w:[[Z6(426,51),Z6(168,51)],[Z6(426,52),Z6(384,52),Z6(408,51)]],t:48,o:53,ei:1},
{n:'Uhr ohne Zeiger',d:'Halte 22 eigene Züge durch.',tip:'Die Rüstung ist leer, aber sie schlägt zu. Schilde und Heilung.',w:[[Z6(441,53,{boss:4.6}),Z6(411,51),Z6(357,51)]],t:22,halt:22,b:1,o:54,sp:'Durchhalten',le:'lichtmauer'},
{n:'Spiegelsee',d:'Dein Spiegelbild blinzelt zuerst.',tip:'Der erste schlechte Effekt springt auf dich zurück. Beginne mit einem schwachen.',w:[[Z6(420,52),Z6(162,51)],[Z6(420,52),Z6(390,52),Z6(420,52)]],c:420,t:48,o:55},
{n:'Kristallgrotte',d:'Es klirrt, bevor du sie siehst.',tip:'Libellen sind sehr schnell und halten wenig aus.',w:[[Z6(432,52),Z6(84,52)],[Z6(432,53),Z6(360,52),Z6(432,52)]],c:432,t:46,o:56,le:'zeitdieb',ei:1},
{n:'Vergessene Helden',d:'Kämpfe mit einem Team, an das sich niemand erinnert.',tip:'Erst Frost verteilen, dann das Prisma. Das Buch macht die Libelle bereit.',w:[[Z(435,46),Z(396,46),Z(381,46)],[Z(429,47),Z(384,46),Z(378,46)]],t:48,team:[[432,58],[426,58],[420,58]],o:54,sp:'Festes Team'},
{n:'Unterstrom',d:'Unter dem Schattenreich fließt ein Fluss. Darin lacht jemand.',tip:'Otter schlagen hart gegen Nasse. Bleib trocken.',w:[[Z6(435,52),Z6(396,52)],[Z6(435,53),Z6(378,53),Z6(435,53)]],c:435,t:48,o:57},
{n:'Graf Nachtschwinge',d:'Zwischenboss. Er lädt zum Abendessen ein.',tip:'Er heilt sich mit jedem Treffer. Mit Heilsperre wird er sehr höflich.',w:[[Z6(417,52),Z6(426,52)],[Z6(417,55,{boss:2.6,batk:1}),Z6(420,53),Z6(408,53)]],t:66,b:1,o:51,ei:2},
{n:'Maskengarten',d:'Jede Blume trägt ein Gesicht. Keins davon ist echt.',tip:'Viele schlechte Effekte. Licht und Reinigung.',w:[[Z6(387,53),Z6(423,53)],[Z6(363,53),Z6(387,54),Z6(423,53)]],t:52,o:52,le:'gnade'},
{n:'Funkelndes Nest',d:'Es knistert im hohlen Baum.',tip:'Hörnchen werden schneller, wenn du Fähigkeiten einsetzt.',w:[[Z6(438,53),Z6(63,53)],[Z6(438,54),Z6(303,53),Z6(438,53)]],c:438,t:48,o:58,ei:1},
{n:'Halle der Rüstungen',d:'Alle leer. Alle wach.',tip:'Schilde über Schilde. Schalenbruch und gute Effekte entfernen.',w:[[Z6(441,54),Z6(330,53)],[Z6(441,54),Z6(429,54),Z6(441,54)]],c:441,t:56,o:54},
{n:'Dreifacher Schatten',d:'Drei Wellen. Jede kennt die vorige nicht mehr.',tip:'Heb dir eine Heilung für die dritte Welle auf.',w:[[Z6(168,53),Z6(417,53)],[Z6(408,54),Z6(384,54)],[Z6(177,54),Z6(426,54),Z6(417,54)]],t:68,o:50,le:'troest'},
{n:'Das letzte Rätsel',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Ein Ziel nach dem anderen, und die großen Schläge direkt nach dem Vergessen.',w:[[Z6(441,46),Z6(420,46),Z6(429,45)]],t:20,frist:20,b:1,o:55,sp:'Rätsel'},
{n:'Kerzenkapelle',d:'Jemand hält hier das Licht am Brennen.',tip:'Kerzen heilen und machen stark. Nasse Monster haben es leichter.',w:[[Z6(429,54),Z6(333,54)],[Z6(429,55),Z6(339,54),Z6(420,55)]],t:54,o:59,ei:1},
{n:'Echo der Reise',d:'Alle, die dich je aufgehalten haben.',tip:'Mooskoloss, Kapitän, Mammut. Du kennst sie. Du bist nur stärker geworden.',w:[[Z6(42,54),Z6(300,54),Z6(327,54)],[Z6(351,55),Z6(384,55),Z6(360,55)]],t:60,o:58},
{n:'Die letzte Garde',d:'Drei Wellen vor dem Thron.',tip:'Hier zählt Ausdauer. Freunde auf Stufe 5 geben nicht auf.',w:[[Z6(432,54),Z6(438,54)],[Z6(441,55),Z6(435,55)],[Z6(417,56),Z6(426,55),Z6(423,55)]],t:72,o:54},
{n:'Zerbrochene Kugeln',d:'Tausend Kugeln, tausend Namen. Vesper hebt den Hammer.',tip:'Die Befreiten sind verwirrt. Besiege sie sanft, aber schnell.',w:[[Z6(330,55),Z6(309,55),Z6(327,55)],[Z6(405,53),Z6(375,54),Z6(390,54)]],t:64,o:59,ei:2},
{n:'Der Namenlose',d:'Er hat jeden Namen genommen, den er finden konnte. Weil er seinen eigenen verloren hat.',tip:'Er stiehlt gute Effekte und trifft Geschwächte hart. Reinigen, Schilde, Geduld.',w:[[Z6(417,54),Z6(441,53),Z6(426,53)],[Z6(444,55,{boss:2.5,batk:.96,nm:'Der Namenlose'}),Z6(423,53),Z6(408,53)]],t:82,b:2,o:50,ei:2}];
K6.forEach((L,j)=>{L.kap=6;L.regel='nacht';const f=1.015**j;L.r=L.b===2?{muenze:190000,erz:36000,wissen:2000}:{muenze:Math.round((29000+j*900)*f*(L.b?1.5:1)),erz:Math.round((5600+j*170)*f*(L.b?1.5:1)),wissen:Math.round((230+j*7)*(L.b?1.6:1))};LV[90+j]=L});
NL=110;KAP.push({n:'Schattenreich',von:90,bis:109});PR[444]=905;
LV[905]={n:'Die Prüfung der Nacht',d:'Er weiß seinen Namen wieder. Jetzt will er wissen, ob du deinen verdienst.',tip:'Sein Team wird nie vom Vergessen getroffen, deins schon. Kurze Stärkungen, viel Reinigung.',w:[[Z6(168,54),Z6(417,54),Z6(408,54)],[Z6(444,55,{boss:2.5,batk:.98}),Z6(420,54),Z6(426,54)]],t:82,b:2,kap:0,leg:444,regel:'nacht',o:50,r:{muenze:110000,erz:22000,wissen:1400}};
TR.push(['nacht','Alle neun Züge kommt das Vergessen und löscht gute Effekte']);REGN.nacht='Vergessen';
HART.push({von:51,bis:57});for(let i=90;i<110;i++)hartBau(i);LV[HX+97].w.flat().forEach(c=>c.l-=5);
PAARE.push([417,345,'Nachtschicht','Eine fliegt leise, die andere noch leiser.'],[435,318,'Muschelfreunde','Sie teilen jede Muschel. Fast jede.'],[438,51,'Wer war zuerst da?','Beide behaupten, der hohle Baum gehöre ihnen.'],[426,357,'Gutenachtgeschichte','Der Falter liest gern mit. Er landet nur immer auf der Seite.'],[441,330,'Alte Schule','Sie grüßen sich jeden Morgen. Feierlich.'],[429,369,'Vorsichtige Freunde','Sie sitzen immer drei Meter auseinander.'],[420,390,'Mondscheinball','Wenn beide tanzen, schaut die ganze Basis zu.']);
// ===== Bossjagd: jeden Tag ein anderer Gegner, zehn Grade =====
const BOSSK=998,JAGD=[
{k:393,nm:'Goldkamm der Große',x:'Er weckt sein Team immer wieder auf.',re:'lava',b:[327,429],o:28},
{k:396,nm:'Der alte Schluckauf',x:'Bei Flut wird er richtig munter.',re:'flut',b:[381,435],o:14},
{k:351,nm:'Bergdonner',f:.8,x:'Schneesturm und dickes Fell.',re:'sturm',b:[369,84],o:39},
{k:366,nm:'Wolkenschreck',x:'Der Wind dreht, die Funken fliegen.',re:'wind',b:[303,438],o:48},
{k:423,nm:'Großmutter Morchel',x:'Alles, was sie anfasst, wird giftig.',re:'',ex:'gift',b:[42,342],o:52},
{k:384,nm:'Der Rote Haken',x:'Er stiehlt, was du stärkst.',re:'wind',b:[417,378],o:42},
{k:441,nm:'Die leere Krone',x:'Schilde über Schilde, und dann das Vergessen.',re:'nacht',b:[420,162],o:54}];
const jagdLv=g=>Math.round(21+g*3.7),jagdBau=(d,g)=>{const J=JAGD[d],l=jagdLv(g),mk=g>7?Z6:g>5?Z5:Z4,L={n:J.nm,d:J.x,tip:'Drei Siege am Tag bringen Beute. Verlorene Kämpfe kosten nichts.',w:[[mk(J.b[0],l-1),mk(J.k,l+1,{boss:(2.6+g*.05)*(J.f||1),batk:1.06*(J.f?.9:1),nm:J.nm}),mk(J.b[1],l-1)].sort((a,b)=>(b.boss||0)-(a.boss||0))],t:46+g,b:1,kap:0,regel:J.re,ex:J.ex,o:J.o,jagd:g,jt:d,r:{muenze:Math.round(l*l*l*.42),erz:Math.round(l*l*l*.08),wissen:l*3}};return L};
LV[BOSSK]=jagdBau(0,1);
