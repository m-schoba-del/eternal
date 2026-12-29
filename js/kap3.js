'use strict';
// ===== Glutberge, Turm und zwei Legendäre (ohne Grafik) =====
const NEU3=[[327,'Feuer','Funkling','Glutdrache','Vulkandrache'],[330,'Schatten','Rußkäfer','Obsidianschröter','Nachtpanzer'],[333,'Licht','Flaumfunke','Sonnenfalke','Morgenschwinge'],[336,'Blitz','Kieselmagnet','Erzwächter','Magnetkoloss'],[339,'Feuer','Magmali','Lavaschnecke','Kraterhaus'],[342,'Natur','Stachelbart','Kaktusritter','Wüstenkönig'],[345,'Eis','Eulchen','Frosteule','Winterweise'],[348,'Wasser','Quakling','Geysirfrosch','Thermenkönig'],[399,'Wasser','Nerivor','Nerivor','Nerivor'],[402,'Feuer','Magmor','Magmor','Magmor']];
for(const[k,el,...n]of NEU3)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
327:{r:'Angreifer',l:['Drachenfeuer','Angriffe auf alle richten bei deinem Team 14 % mehr an.',{flaeb:.14}],a:[
  {n:'Flammenkralle',t:'Schaden, manchmal Brand',x:'Schaden und 40 % Chance auf Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',104],['st','brand',2,.4]],u:['Chance 75 % statt 40 %',{o:[['dmg',104],['st','brand',2,.75]]}]},
  {n:'Feueratem',t:'Alle Gegner',x:'Ein Feuerstrahl fegt über alle Gegner, 50 % Chance auf Brand.',cd:4,tg:'foes',o:[['dmg',92],['st','brand',2,.5]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Sturzfeuer',t:'Volltreffer auf Schutzlose',x:'Schwerer Schaden aus der Luft. Sicherer Volltreffer gegen Schutzlose und Betäubte.',cd:3,tg:'foe',o:[['dmg',158,{sure:['schutzlos','stun']}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Drachenwut',t:'Selbst stark und schnell',x:'Gibt sich 3 Züge Stärke und Tempo +50.',cd:5,tg:'self',o:[['st','stark',3,1,'s'],['tempo',50,'s']],u:['Dazu Fokus',{o:[['st','stark',3,1,'s'],['st','fokus',2,1,'s'],['tempo',50,'s']]}]}]},
330:{r:'Beschützer',l:['Schulter an Schulter','Der Anführer fängt 20 % des Schadens ab, der seine Freunde trifft.',{teil:.2}],a:[
  {n:'Hornstoß',t:'Schaden, senkt Tempo',x:'Schaden und senkt das Tempo des Ziels um 12.',cd:0,tg:'foe',o:[['dmg',98],['tempo',-12,'t']],u:['Tempo −20 statt −12',{o:[['dmg',98],['tempo',-20,'t']]}]},
  {n:'Obsidianpanzer',t:'Spott, Schild, Regeneration',x:'2 Züge Spott, ein Schild und 2 Züge Regeneration.',cd:3,tg:'self',o:[['st','spott',2,1,'s'],['shield',22,'s'],['st','regen',2,1,'s']],u:['Schild 30 % statt 22 %',{o:[['st','spott',2,1,'s'],['shield',30,'s'],['st','regen',2,1,'s']]}]},
  {n:'Umwerfen',t:'Bricht Schutz, betäubt oft',x:'Entfernt gute Effekte, macht Schaden und betäubt mit 45 % Chance.',cd:4,tg:'foe',o:[['strip','t'],['dmg',112],['st','stun',1,.45]],u:['Chance 70 % statt 45 %',{o:[['strip','t'],['dmg',112],['st','stun',1,.7]]}]},
  {n:'Schwarzer Schirm',t:'Schild und Reinigung für alle',x:'Alle bekommen einen Schild und verlieren einen schlechten Effekt.',cd:5,tg:'allies',o:[['shield',17,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
333:{r:'Heiler',l:['Aus der Asche','Der Anführer steht einmal pro Kampf mit 35 % Leben wieder auf.',{asche:.35}],a:[
  {n:'Sonnenfeder',t:'Schaden, kleine Heilung',x:'Schaden und heilt die schwächste Kreatur um 7 %.',cd:0,tg:'foe',o:[['dmg',96],['heal',7,'w']],u:['Heilt 11 % statt 7 %',{o:[['dmg',96],['heal',11,'w']]}]},
  {n:'Wärmestrahl',t:'Heilt alle, auch danach',x:'Heilt alle um 11 % und gibt 2 Züge Regeneration.',cd:4,tg:'allies',o:[['heal',11,'a'],['st','regen',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Morgenglut',t:'Heilt und stärkt eine Kreatur',x:'Heilt eine Kreatur um 24 % und macht sie 2 Züge stark.',cd:4,tg:'ally',o:[['heal',24,'t'],['st','stark',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Wiedergeburt',t:'Holt Besiegte zurück',x:'Belebt eine besiegte Kreatur mit 55 % Leben. Ist keine besiegt, heilt sie alle um 18 %.',cd:7,tg:'allies',o:[['revive',55]],u:['Abklingzeit 1 Zug kürzer',{cd:6}]}]},
336:{r:'Beschützer',l:['Kraftfeld','Das Team beginnt mit 12 % Schild.',{sst:.12}],a:[
  {n:'Eisenfaust',t:'Schaden, senkt Tempo',x:'Schaden und senkt das Tempo des Ziels um 14.',cd:0,tg:'foe',o:[['dmg',92],['tempo',-14,'t']],u:['Dazu 30 % Chance auf Schwäche',{o:[['dmg',92],['tempo',-14,'t'],['st','schwach',2,.3]]}]},
  {n:'Anziehung',t:'Zieht alle an sich',x:'Senkt das Tempo aller Gegner um 16. Er bekommt 2 Züge Spott und einen Schild.',cd:4,tg:'foes',o:[['dmg',38],['tempo',-16,'t'],['st','spott',2,1,'s'],['shield',16,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Umpolung',t:'Stiehlt gute Effekte',x:'Schaden. Alle guten Effekte des Ziels springen auf ihn über.',cd:4,tg:'foe',o:[['raub','t'],['dmg',124]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Blitzableiter',t:'Konter und Schild',x:'3 Züge Konter und ein Schild. Entfernt zwei schlechte Effekte.',cd:4,tg:'self',o:[['clean',2,'s'],['st','konter',3,1,'s'],['shield',22,'s']],u:['Dazu 2 Züge Spott',{o:[['clean',2,'s'],['st','konter',3,1,'s'],['st','spott',2,1,'s'],['shield',22,'s']]}]}]},
339:{r:'Störer',l:['Zähe Glut','Brand deines Teams hält einen Zug länger.',{brn2:1}],a:[
  {n:'Magmaspur',t:'Schaden und Brand',x:'Schaden und Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',78],['st','brand',2,1]],u:['Senkt dazu Tempo um 10',{o:[['dmg',78],['st','brand',2,1],['tempo',-10,'t']]}]},
  {n:'Glutpfütze',t:'Brand und Bremse für alle',x:'Alle Gegner stehen in Glut: Brand für 2 Züge und Tempo −14.',cd:4,tg:'foes',o:[['dmg',44],['st','brand',2,1],['tempo',-14,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Einschmelzen',t:'Stärker je Brand, keine Heilung',x:'Schaden, 35 % mehr je Brand am Ziel. Verhindert 2 Züge Heilung.',cd:3,tg:'foe',o:[['dmg',112,{per:['brand',.35]}],['st','sperre',2,1]],u:['45 % je Brand statt 35 %',{o:[['dmg',112,{per:['brand',.45]}],['st','sperre',2,1]]}]},
  {n:'Rückzug ins Haus',t:'Schild und Heilung für sich',x:'Bekommt einen Schild und 3 Züge Regeneration.',cd:4,tg:'self',o:[['shield',28,'s'],['st','regen',3,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
342:{r:'Unterstützer',l:['Scharfer Blick','Das Team trifft 10 % häufiger voll.',{crit:.1}],a:[
  {n:'Stachelwurf',t:'Schaden, oft Gift',x:'Schaden und 60 % Chance auf Gift für 2 Züge.',cd:0,tg:'foe',o:[['dmg',102],['st','gift',2,.6]],u:['Gift sicher',{o:[['dmg',102],['st','gift',2,1]]}]},
  {n:'Kaktusblüte',t:'Konter und Heilung für alle',x:'Das ganze Team bekommt 2 Züge Konter und heilt um 9 %.',cd:4,tg:'allies',o:[['st','konter',2,1,'a'],['heal',9,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Wassertank',t:'Heilt und treibt an',x:'Heilt eine Kreatur um 18 % und gibt ihr Tempo +50.',cd:3,tg:'ally',o:[['heal',18,'t'],['tempo',50,'t']],u:['Dazu Fokus',{o:[['heal',18,'t'],['tempo',50,'t'],['st','fokus',2,1]]}]},
  {n:'Sandsturm',t:'Schwächt alle',x:'Trifft alle Gegner, schwächt sie 2 Züge und senkt ihr Tempo um 10.',cd:5,tg:'foes',o:[['dmg',56],['st','schwach',2,1],['tempo',-10,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
345:{r:'Unterstützer',l:['Weiser Rat','Das Team wehrt 20 % der schlechten Effekte ab.',{resl:.2}],a:[
  {n:'Frostfeder',t:'Schaden, oft Frost',x:'Schaden und 50 % Chance auf Frost für 2 Züge.',cd:0,tg:'foe',o:[['dmg',102],['st','frost',2,.5]],u:['Chance 80 % statt 50 %',{o:[['dmg',102],['st','frost',2,.8]]}]},
  {n:'Weisheit',t:'Verkürzt Pausen einer Kreatur',x:'Die Pausen einer Kreatur werden 2 Züge kürzer, dazu Fokus und Tempo +30.',cd:4,tg:'ally',o:[['cd',-2,'t'],['st','fokus',2,1],['tempo',30,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Eisnebel',t:'Frost auf alle',x:'Trifft alle Gegner leicht und bremst sie für 2 Züge.',cd:4,tg:'foes',o:[['dmg',52],['st','frost',2,1]],u:['Senkt dazu Tempo um 12',{o:[['dmg',52],['st','frost',2,1],['tempo',-12,'t']]}]},
  {n:'Lautlose Schwingen',t:'Eile für alle',x:'Das ganze Team bekommt 2 Züge Eile und Tempo +15.',cd:5,tg:'allies',o:[['st','eile',2,1,'a'],['tempo',15,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
348:{r:'Angreifer',l:['Sprungkraft','Besiegt jemand einen Gegner, bekommt das ganze Team Tempo +14.',{kot:14}],a:[
  {n:'Zungenschlag',t:'Schaden, macht oft nass',x:'Schaden und 60 % Chance, das Ziel 2 Züge nass zu machen.',cd:0,tg:'foe',o:[['dmg',106],['st','nass',2,.6]],u:['Macht sicher nass',{o:[['dmg',106],['st','nass',2,1]]}]},
  {n:'Verschlucken',t:'Doppelt unter 40 % Leben',x:'Starker Schaden, doppelt gegen Ziele unter 40 % Leben. Heilt sich um 10 %.',cd:3,tg:'foe',o:[['dmg',126,{ex:.4}],['heal',10,'s']],u:['Schon unter 55 % Leben',{o:[['dmg',126,{ex:.55}],['heal',10,'s']]}]},
  {n:'Thermalsprung',t:'Alle Gegner, danach nass',x:'Springt auf alle Gegner. Heißes Wasser macht sie 2 Züge nass.',cd:4,tg:'foes',o:[['dmg',84],['st','nass',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Quakkonzert',t:'Tempo und Stärke für sich',x:'Gibt sich 2 Züge Stärke, Fokus und Tempo +35.',cd:4,tg:'self',o:[['st','stark',2,1,'s'],['st','fokus',2,1,'s'],['tempo',35,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
399:{r:'Unterstützer',leg:'meer',l:['Herz der Gezeiten','Bringt Ebbe und Flut in jeden Kampf. Bei Flut heilt dein Team jeden Zug 5 %.',{fh:.05}],a:[
  {n:'Flossenschlag',t:'Schaden, macht nass',x:'Schaden und macht das Ziel 2 Züge nass.',cd:0,tg:'foe',o:[['dmg',118],['st','nass',2,1]],u:['Senkt dazu Tempo um 12',{o:[['dmg',118],['st','nass',2,1],['tempo',-12,'t']]}]},
  {n:'Sternenregen',t:'Alle Gegner schutzlos',x:'Sterne fallen auf alle Gegner. Sie sind 2 Züge schutzlos.',cd:4,tg:'foes',o:[['dmg',74],['st','schutzlos',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Gesang der Tiefe',t:'Heilt und beschleunigt alle',x:'Heilt alle um 13 %, gibt 1 Zug Eile und verkürzt Pausen um 1 Zug.',cd:5,tg:'allies',o:[['heal',13,'a'],['st','eile',1,1,'a'],['cd',-1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Die große Welle',t:'Alle Gegner, bricht Stärkungen',x:'Eine riesige Welle trifft alle, entfernt gute Effekte und senkt das Tempo um 25.',cd:6,tg:'foes',o:[['strip','t'],['dmg',108],['tempo',-25,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]},
402:{r:'Angreifer',leg:'berg',l:['Herz der Berge','Je weniger Leben Magmor hat, desto stärker schlägt er zu, bis zu 50 %. Lava heilt sein Team.',{lavh:1}],a:[
  {n:'Hornrammer',t:'Schaden, oft Brand',x:'Schaden und 60 % Chance auf Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',108],['st','brand',2,.6]],u:['Brand sicher',{o:[['dmg',108],['st','brand',2,1]]}]},
  {n:'Erdspalt',t:'Schwerer Schlag, zersplittert Frost',x:'Schwerer Schaden. Frost zersplittert und trifft auch die Nachbarn.',cd:3,tg:'foe',o:[['dmg',158,{split:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Vulkanausbruch',t:'Alle Gegner, Brand',x:'Trifft alle Gegner und setzt sie 2 Züge in Brand.',cd:5,tg:'foes',o:[['dmg',94],['st','brand',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Glutbad',t:'Heilt sich, wird stark',x:'Heilt sich um 18 % und wird 3 Züge stark.',cd:5,tg:'self',o:[['heal',18,'s'],['st','stark',3,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]}
});
KIDS.push(327,330,333,336,339,342,345,348);LEGK.push(399,402);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
Object.assign(LE,{
heilquell:{n:'Heilquelle',t:'Regeneration für alle',x:'Das ganze Team heilt 2 Züge lang jeden Zug 8 %.',cd:5,tg:'allies',o:[['st','regen',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}],w:['Wasser','Licht','Natur']},
gegenwehr:{n:'Gegenwehr',t:'Konter für sich',x:'3 Züge Konter und ein kleiner Schild.',cd:4,tg:'self',o:[['st','konter',3,1,'s'],['shield',12,'s']],u:['Schild 20 % statt 12 %',{o:[['st','konter',3,1,'s'],['shield',20,'s']]}],w:['Natur','Feuer','Schatten','Blitz','Eis']},
stehlen:{n:'Langfinger',t:'Stiehlt gute Effekte',x:'Schaden. Gute Effekte des Ziels springen auf dich über.',cd:4,tg:'foe',o:[['raub','t'],['dmg',88]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Schatten','Blitz','Natur','Licht']},
nebel:{n:'Nebelwand',t:'Schwächt alle',x:'Alle Gegner sind 2 Züge geschwächt.',cd:5,tg:'foes',o:[['st','schwach',2,1],['tempo',-6,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}],w:['Wasser','Eis','Schatten','Feuer']},
hetzen:{n:'Hetzen',t:'Tempo für alle',x:'Das ganze Team bekommt Tempo +22.',cd:4,tg:'allies',o:[['tempo',22,'a']],u:['Tempo +30 statt +22',{o:[['tempo',30,'a']]}],w:['Blitz','Natur','Feuer','Licht','Wasser']},
sprengen:{n:'Zündfunke',t:'Sprengt Brand und Gift',x:'Schaden. Jeder Brand gibt 40 % mehr, jedes Gift 25 %.',cd:3,tg:'foe',o:[['dmg',84,{det:.4,burst:.25}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Feuer','Blitz','Licht','Schatten','Natur']},
bannen:{n:'Bannstrahl',t:'Heilsperre und schutzlos',x:'Schaden, dazu 2 Züge Heilsperre und schutzlos.',cd:4,tg:'foe',o:[['dmg',72],['st','sperre',2,1],['st','schutzlos',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Licht','Schatten','Eis','Feuer']},
opfer:{n:'Letzte Kraft',t:'Riesiger Schaden bei wenig Leben',x:'Starker Schaden, der eigene Schild kommt voll dazu.',cd:4,tg:'foe',o:[['dmg',118,{shd:1.4}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Wasser','Feuer','Schatten','Natur','Eis','Blitz']}});
LE.opfer.n='Schildwurf';LE.opfer.t='Schild wird zu Schaden';for(const k in LE)LE[k].le=k;
Object.assign(KOMB,{Umpolung:['Gute Effekte des Gegners stehlen','Sie wirken danach bei dir.']});delete KOMB.Umpolung;
// ===== Kapitel 3 =====
const K3=[
{n:'Tor aus Asche',d:'Der Boden bebt. Alle acht Züge bricht Lava aus.',tip:'Lava trifft beide Seiten. Feuer-Monster heilt sie.',w:[[Z(339,27),Z(18,26)],[Z(339,28),Z(327,27)]],t:34,o:20},
{n:'Schwelende Stege',d:'Langsame Schnecken, heiße Pfützen.',tip:'Brand stapelt sich. Reinige oder lösch das Feuer mit Tempo.',w:[[Z(339,28),Z(321,27)],[Z(339,28),Z(321,28),Z(24,27)]],c:339,t:38,le:'nebel',o:21},
{n:'Käferstollen',d:'Hörner aus Obsidian.',tip:'Der Anführer fängt Schaden für die anderen ab. Triff ihn zuerst.',w:[[Z(330,30),Z(42,30)],[Z(330,31),Z(168,30),Z(330,30)]],c:330,t:42,o:22},
{n:'Heiße Quellen',d:'Hier baden die Frösche.',tip:'Verschlucken ist unter 40 % Leben tödlich. Heile rechtzeitig.',w:[[Z(348,30),Z(306,30)],[Z(348,31),Z(321,31),Z(30,30)]],t:38,le:'heilquell',o:23,ei:1},
{n:'Ausbruch!',d:'Halte 16 eigene Züge durch, bis der Berg sich beruhigt.',tip:'Die Lava ist der eigentliche Gegner. Schilde und Heilung!',w:[[Z(327,31,{boss:4.6}),Z(339,28),Z(321,28)]],t:16,halt:16,b:1,le:'gegenwehr',o:24,sp:'Durchhalten'},
{n:'Drachenhorst',d:'Drei junge Drachen.',tip:'Mach dich nicht schutzlos. Sturzfeuer trifft dann immer voll.',w:[[Z(327,30),Z(327,29)],[Z(327,31),Z(303,30),Z(327,30)]],c:327,t:38,o:25},
{n:'Magnetschlucht',d:'Steine schweben, Metall singt.',tip:'Stärk dich nicht zu früh. Der Magnet stiehlt es dir.',w:[[Z(336,32),Z(63,32)],[Z(336,33),Z(72,32),Z(336,32)]],c:336,t:44,o:22,le:'stehlen'},
{n:'Hitzeprobe',d:'Kämpfe mit einem geliehenen Drachenteam.',tip:'Leg Brand, solange der Drache noch lädt. Dann spreng ihn.',w:[[Z(345,27),Z(84,27),Z(318,27)],[Z(318,28),Z(345,28),Z(30,28)]],t:28,team:[[327,34],[339,34],[333,35]],o:21,sp:'Festes Team',ei:1},
{n:'Aschewüste',d:'Heiß, trocken, stachelig.',tip:'Konter schmerzt. Greif mit wenigen starken Schlägen an.',w:[[Z(342,33),Z(177,33)],[Z(342,33),Z(315,33),Z(342,33)]],t:44,o:26},
{n:'Hauptmann Schlacke',d:'Zwischenboss. Ein Käfer, groß wie ein Haus.',tip:'Brich seinen Panzer, dann hält er nicht mehr viel aus.',w:[[Z(330,31),Z(339,31)],[Z(330,33,{boss:2.8}),Z(333,31),Z(336,31)]],t:56,b:1,o:24,le:'hetzen',ei:1},
{n:'Falkenfelsen',d:'Das Licht über dem Rauch.',tip:'Ihr Anführer steht einmal wieder auf. Heb dir einen Schlag auf.',w:[[Z(333,34),Z(303,34)],[Z(333,35),Z(162,34),Z(303,34)]],c:333,t:42,o:25},
{n:'Kühle Kammer',d:'Eis mitten im Berg.',tip:'Schwere Schläge zersplittern Frost. Das gilt auch für dich.',w:[[Z(345,33),Z(318,33)],[Z(345,34),Z(84,34),Z(318,33)]],t:40,o:27,le:'bannen'},
{n:'Vespers Lager',d:'Leere Glaskugeln, noch warm.',tip:'Drei Wellen, wenig Pause.',w:[[Z(312,32),Z(177,32)],[Z(168,33),Z(330,32)],[Z(312,33),Z(72,33),Z(168,33)]],t:58,o:26,ei:2},
{n:'Schmelztiegel',d:'Hier wird Stein zu Fluss.',tip:'Nasse Ziele machen Dampf. Dampf schwächt.',w:[[Z(339,33),Z(327,33)],[Z(321,34),Z(327,33),Z(339,33)]],t:42,o:23,le:'sprengen'},
{n:'Das Zahnradrätsel',d:'Besiege alle in höchstens 18 eigenen Zügen.',tip:'Sie schützen sich gegenseitig. Triff alle oder brich den Schutz.',w:[[Z(336,29),Z(330,29),Z(24,29)]],t:18,frist:18,b:1,o:22,sp:'Rätsel',le:'opfer'},
{n:'Rauchende Zinnen',d:'Alles, was fliegt.',tip:'Schnelle Gegner bremst man mit Frost.',w:[[Z(303,36),Z(333,35)],[Z(327,36),Z(303,36),Z(333,36)]],t:42,o:25},
{n:'Tiefer Schlund',d:'Dunkelheit und Glut.',tip:'Schatten und Licht treffen sich gegenseitig hart.',w:[[Z(330,36),Z(168,36)],[Z(312,37),Z(330,36),Z(168,36)]],t:46,o:27,ei:1},
{n:'Garde der Glut',d:'Sie bewachen die große Kugel.',tip:'Drei Wellen. Lösch den Brand, bevor er sich stapelt.',w:[[Z(18,34),Z(0,34)],[Z(336,35),Z(327,34)],[Z(327,35),Z(339,35),Z(333,35)]],t:62,o:24},
{n:'Vespers Trumpf',d:'Ihre stärksten Gefangenen.',tip:'Schalte zuerst die Heilerin aus.',w:[[Z(309,36),Z(315,36),Z(303,36)],[Z(336,37),Z(333,37),Z(348,37)]],t:58,o:21},
{n:'Pyrax im Kraterherz',d:'Der Vulkandrache in Vespers größter Kugel. Die Lava macht ihn stärker.',tip:'Spar starke Fähigkeiten für die zweite Hälfte. Und lass dich nicht schutzlos machen.',w:[[Z(339,34),Z(330,34),Z(321,34)],[Z(327,37,{boss:2.9,batk:1.08,...Q4}),Z(333,34),Z(339,35)]],t:68,b:2,o:24,ei:2}];

K3.forEach((L,j)=>{L.kap=3;L.regel='lava';const f=1.05**j;L.r=L.b===2?{muenze:21000,erz:4600,wissen:420}:{muenze:Math.round((3400+j*170)*f*(L.b?1.5:1)),erz:Math.round((640+j*36)*f*(L.b?1.5:1)),wissen:Math.round((52+j*3)*(L.b?1.6:1))}});
LV.push(...K3);NL=LV.length;KAP.push({n:'Glutberge',von:30,bis:49});
// ===== Prüfungen der Legendären (feste Nummern, damit neue Kapitel nichts verschieben) =====
const PR={212:900,399:901,402:902},PRR=E_=>E_;
LV[900]={n:'Die Prüfung des Waldes',d:'Sylvanor kämpft mit aller Kraft. Besiegte Freunde stehen bei ihm wieder auf.',tip:'Schalte seine Freunde zweimal aus oder nimm ihm die Heilung.',w:[[Z(42,27),Z(177,27),Z(51,27)],[E(212,30,{boss:3.3,batk:1.1,...Q4}),Z(162,28),Z(42,28)]],t:70,b:2,kap:0,leg:212,o:9,r:{muenze:4000,erz:900,wissen:120}};
LV[901]={n:'Die Prüfung der Gezeiten',d:'Nerivor ruft die Flut. Sie macht ihn und seine Freunde gesund.',tip:'Bei Ebbe zuschlagen. Blitze nutzen die Nässe, die er selbst bringt.',w:[[Z(306,33),Z(312,33),Z(309,33)],[E(399,36,{boss:4,batk:1.1,...Q4}),Z(300,34),Z(309,34)]],t:72,b:2,kap:0,leg:399,regel:'flut',o:19,r:{muenze:11000,erz:2400,wissen:240}};
LV[902]={n:'Die Prüfung der Berge',d:'Magmor wird mit jeder Wunde stärker.',tip:'Unter halbem Leben musst du schnell sein. Schwächen und Betäuben helfen.',w:[[Z(327,35),Z(339,35),Z(336,35)],[E(402,38,{boss:3.3,batk:1.05,...Q4}),Z(330,36),Z(333,36)]],t:72,b:2,kap:0,leg:402,regel:'lava',o:24,r:{muenze:16000,erz:3600,wissen:320}};
// ===== Turm: jedes Stockwerk entsteht aus seiner Nummer, für alle gleich =====
const TR=[['','Keine Besonderheit'],['flut','Ebbe und Flut wechseln sich ab'],['lava','Alle acht Züge bricht Lava aus'],['duerre','Heilung wirkt nur halb so stark'],['kraft','Alle richten 25 % mehr Schaden an']];
const saat=n=>{let a=n*7919+17;return()=>{a=(a*1103515245+12345)&0x7fffffff;return a/0x7fffffff}};
const turmLv=f=>Math.round(16+f*.38),TURMK=999;
const turmBau=f=>{const r=saat(f),l=turmLv(f),b=f%10===0,h=f%5===0,pool=KIDS.filter(k=>k<200||f>6&&(k<600||f>85)),pk=n=>{const o=[];while(o.length<n){const k=pool[r()*pool.length|0];if(!o.includes(k))o.push(k)}return o},rg=f<4?0:b?1+(f/10|0)%(TR.length-1):r()<.45?1+(r()*(TR.length-1)|0):0,G=q=>({g:{kralle:Math.min(5,1+(f/11|0)),panzer:Math.min(5,1+(f/11|0)),feder:Math.min(5,f/12|0)},a:Array(4).fill(Math.min(3,1+(f/25|0))),star:Math.min(5,f/16|0),t:{atk:Math.min(10,f>>3),hp:Math.min(10,f>>3)},...q}),K=pk(3),W=[];
  if(b){const bo=pool[(f/10*7)%pool.length|0];W.push(pk(2).map(k=>E(k,l-1,G())));W.push([E(bo,l+1,G({boss:2.4+f/140,batk:1.08,s:[1,2,3]})),...pk(4).filter(k=>k!==bo).slice(0,2).map(k=>E(k,l,G()))])}else if(h){W.push(pk(2).map(k=>E(k,l,G())),K.map(k=>E(k,l,G())))}else W.push(K.slice(0,f<3?2:3).map(k=>E(k,l,G())));
  const L={n:`Stockwerk ${f}`,d:b?'Ein Wächter versperrt die Treppe.':h?'Zwei Wellen.':'',tip:TR[rg][1]+'.',w:W,t:b?56:h?40:26,kap:0,turm:f,regel:TR[rg][0],b:b?1:0,o:28+(f/10|0)%2,r:{muenze:Math.round(260+f*70),erz:Math.round(50+f*13),wissen:Math.round(5+f*1.1)}};return L};
// Belohnungen, die man vorher sieht
const turmLohn=f=>f===20?['mon',345]:f===50?['mon',375]:f===45?['spur',405]:f===55?['spur',414]:f===60?['mon',411]:f===70?['mon',426]:f===75?['spur',444]:f===80?['mon',450]:f===85?['spur',471]:f===90?['mon',453]:f===15?['spur',399]:f===30?['spur',402]:f%10===0?['ei',2]:f%5===0?['amu',f>=60?3:2]:null;
const REGN={flut:'Flut',lava:'Lava',duerre:'Dürre',kraft:'Kraftfeld'};
