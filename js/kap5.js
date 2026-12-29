'use strict';
// ===== Sturminseln (ohne Grafik) =====
const NEU5=[[378,'Blitz','Rochel','Strömrochen','Gewittermanta'],[381,'Wasser','Haiko','Riffjäger','Sturmhai'],[384,'Schatten','Krächzi','Raubrabe','Käpt’n Schwarzfeder'],[387,'Natur','Farbling','Buntschwanz','Regenbogenkönig'],[390,'Licht','Sternfohlen','Mondhorn','Sternenpegasus'],[393,'Feuer','Gockelchen','Glutgockel','Sonnenhahn'],[396,'Wasser','Plumps','Badekönig','Mangrovenkoloss'],[408,'Schatten','Funzel','Laternenfisch','Tiefenleuchte'],[411,'Blitz','Blechling','Dampfwächter','Sturmkoloss'],[414,'Blitz','Zephyros','Zephyros','Zephyros']];
for(const[k,el,...n]of NEU5)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
378:{r:'Störer',l:['Unter Spannung','Deine Blitz-Angriffe gegen nasse Ziele senken auch deren Tempo um 12.',{span:12}],a:[
  {n:'Schwanzpeitsche',t:'Schaden, stark gegen Nasse',x:'Schaden und 40 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',100],['st','schwach',2,.4]],u:['Chance 65 % statt 40 %',{o:[['dmg',100],['st','schwach',2,.65]]}]},
  {n:'Stromnetz',t:'Alle Gegner, oft betäubt',x:'Trifft alle Gegner. Nasse Ziele werden 1 Zug betäubt.',cd:5,tg:'foes',o:[['if','nass',['st','stun',1,.75]],['dmg',72]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Gischt',t:'Macht alle nass',x:'Leichter Schaden, alle Gegner sind 2 Züge nass und verlieren 8 Tempo.',cd:3,tg:'foes',o:[['dmg',44],['st','nass',2,1],['tempo',-8,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Kurzschluss',t:'Pausen länger, Schutz weg',x:'Schaden. Entfernt gute Effekte, die Pausen des Ziels dauern 2 Züge länger.',cd:4,tg:'foe',o:[['strip','t'],['dmg',110],['cd',2,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
381:{r:'Angreifer',l:['Blutspur','Gegen Ziele unter halbem Leben richtet dein Team 18 % mehr an.',{low:.18}],a:[
  {n:'Haibiss',t:'Schaden, heilt sich',x:'Schaden und heilt sich um 5 %.',cd:0,tg:'foe',o:[['dmg',110],['heal',5,'s']],u:['Heilt 9 % statt 5 %',{o:[['dmg',110],['heal',9,'s']]}]},
  {n:'Aus der Tiefe',t:'Schwerer Treffer, macht nass',x:'Taucht unter und schießt hoch. Schwerer Schaden, das Ziel ist 2 Züge nass.',cd:3,tg:'foe',o:[['dmg',152],['st','nass',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Fressrausch',t:'Tötet Angeschlagene, noch ein Zug',x:'Doppelter Schaden unter 35 % Leben. Besiegt er das Ziel, ist er gleich noch einmal dran.',cd:4,tg:'foe',o:[['dmg',112,{ex:.35,again:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Flutwelle',t:'Alle Gegner, macht nass',x:'Trifft alle Gegner und macht sie 2 Züge nass.',cd:4,tg:'foes',o:[['dmg',84],['st','nass',2,1]],u:['Dazu Tempo +20 für sich',{o:[['dmg',84],['st','nass',2,1],['tempo',20,'s']]}]}]},
384:{r:'Angreifer',l:['Piratenehre','Besiegt dein Team einen Gegner, werden alle 2 Züge stark.',{kos:2}],a:[
  {n:'Schnabelhieb',t:'Schaden, oft voll',x:'Schaden. Trifft gegen Geschwächte sicher voll.',cd:0,tg:'foe',o:[['dmg',114,{sure:['schwach']}]],u:['Auch gegen Schutzlose sicher voll',{o:[['dmg',114,{sure:['schwach','schutzlos']}]]}]},
  {n:'Beutezug',t:'Stiehlt gute Effekte',x:'Schaden. Gute Effekte des Ziels gehören danach ihm, dazu Tempo +20.',cd:3,tg:'foe',o:[['raub','t'],['dmg',118],['tempo',20,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Federhagel',t:'Fünf zufällige Treffer',x:'Fünf Federn treffen zufällige Gegner.',cd:4,tg:'rnd',n3:5,o:[['dmg',50]],u:['Je Feder 25 % Chance auf Gift',{o:[['dmg',50],['st','gift',2,.25]]}]},
  {n:'Enterhaken',t:'Schutzlos und nach vorn',x:'Das Ziel ist 2 Züge schutzlos. Er selbst bekommt Fokus und Tempo +35.',cd:4,tg:'foe',o:[['dmg',60],['st','schutzlos',2,1],['st','fokus',2,1,'s'],['tempo',35,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
387:{r:'Störer',l:['Farbenspiel','Verpasst ihr einem Gegner einen schlechten Effekt, bekommt der Verursacher Tempo +6.',{farb:6}],a:[
  {n:'Zungenpeitsche',t:'Schaden, zufälliger Effekt',x:'Schaden und je 35 % Chance auf Gift, Schwäche oder schutzlos.',cd:0,tg:'foe',o:[['dmg',90],['st','gift',2,.35],['st','schwach',2,.35],['st','schutzlos',2,.35]],u:['Je 50 % statt 35 %',{o:[['dmg',90],['st','gift',2,.5],['st','schwach',2,.5],['st','schutzlos',2,.5]]}]},
  {n:'Farbwechsel',t:'Unsichtbar und stark',x:'Entfernt eigene schlechte Effekte, 2 Züge stark, Fokus und Tempo +25.',cd:4,tg:'self',o:[['clean',3,'s'],['st','stark',2,1,'s'],['st','fokus',2,1,'s'],['tempo',25,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Regenbogenstaub',t:'Gift und Schwäche für alle',x:'Alle Gegner bekommen 2 Züge Gift und Schwäche.',cd:5,tg:'foes',o:[['dmg',36],['st','gift',2,1],['st','schwach',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Böser Blick',t:'Mehr Schaden je schlechtem Effekt',x:'Starker Schaden, 60 % mehr gegen Ziele mit schlechten Effekten. Verlängert ihre Pausen um 1 Zug.',cd:3,tg:'foe',o:[['dmg',116,{bad:.6}],['cd',1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}]}]},
390:{r:'Heiler',l:['Sternenglanz','Heilungen deines Teams sind 20 % stärker.',{heal:.2}],a:[
  {n:'Hornschimmer',t:'Schaden, kleine Heilung',x:'Schaden und heilt die schwächste Kreatur um 7 %.',cd:0,tg:'foe',o:[['dmg',94],['heal',7,'w']],u:['Heilt 11 % statt 7 %',{o:[['dmg',94],['heal',11,'w']]}]},
  {n:'Mondlicht',t:'Heilt und reinigt alle',x:'Heilt alle um 11 % und entfernt je einen schlechten Effekt.',cd:4,tg:'allies',o:[['heal',11,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Sternenbrücke',t:'Holt zurück oder heilt alle',x:'Belebt eine besiegte Kreatur mit 45 % Leben. Ist keine besiegt, heilt sie alle.',cd:6,tg:'allies',o:[['revive',45]],u:['Abklingzeit 1 Zug kürzer',{cd:5}]},
  {n:'Rückenwind',t:'Heilt einen und treibt ihn an',x:'Heilt eine Kreatur um 22 % und gibt ihr Tempo +35.',cd:3,tg:'ally',o:[['heal',22,'t'],['tempo',35,'t']],u:['Dazu 2 Züge Regeneration',{o:[['heal',22,'t'],['tempo',35,'t'],['st','regen',2,1]]}]}]},
393:{r:'Unterstützer',l:['Weckruf','Dein Team beginnt jeden Kampf mit Tempo +18.',{start:18}],a:[
  {n:'Glutsporn',t:'Schaden, oft Brand',x:'Schaden und 50 % Chance auf Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',102],['st','brand',2,.5]],u:['Chance 80 % statt 50 %',{o:[['dmg',102],['st','brand',2,.8]]}]},
  {n:'Kikeriki!',t:'Weckt alle, Tempo und Stärke',x:'Das ganze Team ist 2 Züge stark und bekommt Tempo +18.',cd:5,tg:'allies',o:[['st','stark',2,1,'a'],['tempo',18,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Morgenappell',t:'Kürzere Pausen für alle',x:'Die Pausen des ganzen Teams werden 1 Zug kürzer, je ein schlechter Effekt verschwindet.',cd:5,tg:'allies',o:[['cd',-1,'a'],['clean',1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Federglut',t:'Alle Gegner, Brand',x:'Brennende Federn treffen alle Gegner, 60 % Chance auf Brand für 2 Züge.',cd:4,tg:'foes',o:[['dmg',74],['st','brand',2,.6]],u:['Brand sicher',{o:[['dmg',74],['st','brand',2,1]]}]}]},
396:{r:'Beschützer',l:['Dicke Haut','Schilde deines Teams sind 30 % stärker.',{sh:.3}],a:[
  {n:'Kopfstoß',t:'Schaden, macht nass',x:'Schaden und 50 % Chance, das Ziel 2 Züge nass zu machen.',cd:0,tg:'foe',o:[['dmg',94],['st','nass',2,.5]],u:['Macht sicher nass',{o:[['dmg',94],['st','nass',2,1]]}]},
  {n:'Schlammbad',t:'Spott, Schild, Heilung',x:'2 Züge Spott, ein Schild und 10 % Heilung.',cd:3,tg:'self',o:[['st','spott',2,1,'s'],['shield',20,'s'],['heal',10,'s']],u:['Schild 28 % statt 20 %',{o:[['st','spott',2,1,'s'],['shield',28,'s'],['heal',10,'s']]}]},
  {n:'Wasserbombe',t:'Alle Gegner nass und langsam',x:'Platscht mitten hinein. Alle Gegner sind 2 Züge nass und verlieren 12 Tempo.',cd:4,tg:'foes',o:[['dmg',66],['st','nass',2,1],['tempo',-12,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Mangrovenschutz',t:'Schild und Konter für alle',x:'Das ganze Team bekommt einen Schild und 1 Zug Konter.',cd:5,tg:'allies',o:[['shield',14,'a'],['st','konter',1,1,'a']],u:['Konter 2 Züge',{o:[['shield',14,'a'],['st','konter',2,1,'a']]}]}]},
408:{r:'Heiler',l:['Licht in der Tiefe','Heilt dein Team jemanden, bekommt der Geheilte Tempo +5.',{hsp:5}],a:[
  {n:'Lichtköder',t:'Schaden, saugt Leben',x:'Schaden und heilt die schwächste Kreatur um 8 %.',cd:0,tg:'foe',o:[['dmg',90],['heal',8,'w']],u:['Dazu 40 % Chance auf Schwäche',{o:[['dmg',90],['heal',8,'w'],['st','schwach',2,.4]]}]},
  {n:'Tiefenruhe',t:'Heilt alle über Zeit',x:'Heilt alle um 7 % und gibt 3 Züge Regeneration.',cd:4,tg:'allies',o:[['heal',7,'a'],['st','regen',3,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Lebenslaterne',t:'Heilt einen stark, Schild',x:'Heilt eine Kreatur um 26 % und gibt ihr einen Schild.',cd:3,tg:'ally',o:[['heal',26,'t'],['shield',12,'t']],u:['Heilt 34 % statt 26 %',{o:[['heal',34,'t'],['shield',12,'t']]}]},
  {n:'Verschlingen',t:'Heilsperre, heilt das Team',x:'Schaden und 2 Züge Heilsperre. Das ganze Team heilt um 8 %.',cd:4,tg:'foe',o:[['dmg',108],['st','sperre',2,1],['heal',8,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
411:{r:'Beschützer',l:['Uhrwerk','Jeder vierte Zug einer Kreatur im Team gibt ihr einen Schild von 12 %.',{uhrw:.12}],a:[
  {n:'Kolbenschlag',t:'Schaden, senkt Tempo',x:'Schaden und Tempo −14.',cd:0,tg:'foe',o:[['dmg',94],['tempo',-14,'t']],u:['Tempo −22 statt −14',{o:[['dmg',94],['tempo',-22,'t']]}]},
  {n:'Dampfpanzer',t:'Spott, Schild, Konter',x:'2 Züge Spott, 2 Züge Konter und ein Schild.',cd:4,tg:'self',o:[['st','spott',2,1,'s'],['st','konter',2,1,'s'],['shield',20,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Entladung',t:'Schild wird zu Schaden',x:'Schaden, der eigene Schild kommt voll dazu.',cd:4,tg:'foe',o:[['dmg',122,{shd:1.3}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Ölwechsel',t:'Reinigt und schützt alle',x:'Entfernt je zwei schlechte Effekte und gibt dem Team einen kleinen Schild.',cd:4,tg:'allies',o:[['clean',2,'a'],['shield',10,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
414:{r:'Angreifer',leg:'sturm',l:['Herz des Sturms','Bringt den Wind in jeden Kampf, und er weht immer für dein Team. Volltreffer geben Tempo +10.',{wih:1,crw:10}],a:[
  {n:'Blitzfeder',t:'Schaden, oft Schwäche',x:'Schaden und 40 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',110],['st','schwach',2,.4]],u:['Dazu Tempo +10',{o:[['dmg',110],['st','schwach',2,.4],['tempo',10,'s']]}]},
  {n:'Donnerschwinge',t:'Alle Gegner, wirft zurück',x:'Trifft alle Gegner und wirft sie um 12 Tempo zurück.',cd:4,tg:'foes',o:[['dmg',92],['tempo',-12,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Auge des Orkans',t:'Fokus, Stärke, Tempo',x:'2 Züge stark, Fokus und Tempo +55.',cd:5,tg:'self',o:[['st','stark',2,1,'s'],['st','fokus',3,1,'s'],['tempo',55,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Himmelszorn',t:'Sieben Blitze',x:'Sieben Blitze schlagen in zufällige Gegner ein.',cd:6,tg:'rnd',n3:7,o:[['dmg',62]],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]}
});
KIDS.push(378,381,384,387,390,393,396,408,411);LEGK.push(414);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
Object.assign(LE,{
aufwind:{n:'Aufwind',t:'Eile für alle',x:'Das ganze Team hat 2 Züge Eile.',cd:5,tg:'allies',o:[['st','eile',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:4}],w:['Blitz','Licht','Schatten','Natur']},
sog:{n:'Strudelsog',t:'Zieht alle zurück',x:'Alle Gegner verlieren 20 Tempo.',cd:4,tg:'foes',o:[['dmg',34],['tempo',-20,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Wasser','Schatten','Eis','Blitz']},
kette:{n:'Kettenschlag',t:'Mehr Schaden gegen Nasse',x:'Schaden, 45 % mehr gegen nasse Ziele.',cd:3,tg:'foe',o:[['dmg',98,{per:['nass',.45]}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Blitz','Wasser','Eis','Feuer']},
schutzwort:{n:'Schutzwort',t:'Großer Schild für einen',x:'Eine Kreatur bekommt einen großen Schild.',cd:3,tg:'ally',o:[['shield',22,'t']],u:['Schild 30 % statt 22 %',{o:[['shield',30,'t']]}],w:['Licht','Natur','Wasser','Eis','Schatten']},
rache2:{n:'Vergeltung',t:'Stärker bei schlechten Effekten',x:'Schaden, 45 % mehr gegen Ziele mit schlechten Effekten.',cd:3,tg:'foe',o:[['dmg',94,{bad:.45}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Feuer','Schatten','Natur','Licht']},
stille:{n:'Stille',t:'Gute Effekte weg, Pause länger',x:'Entfernt gute Effekte des Ziels, seine Pausen dauern 1 Zug länger.',cd:3,tg:'foe',o:[['strip','t'],['dmg',58],['cd',1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Schatten','Eis','Licht','Wasser']},
wachsen:{n:'Kraftschub',t:'Stark und Regeneration',x:'2 Züge stark und 2 Züge Regeneration.',cd:4,tg:'self',o:[['st','stark',2,1,'s'],['st','regen',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Natur','Feuer','Blitz','Wasser']},
glutregen:{n:'Glutregen',t:'Brand auf alle',x:'Leichter Schaden und 2 Züge Brand für alle Gegner.',cd:5,tg:'foes',o:[['dmg',36],['st','brand',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}],w:['Feuer','Licht','Schatten']}});
for(const k in LE)LE[k].le=k;
// ===== Kapitel 5 =====
const Z5=(k,l,o)=>{const p=l-43;return Z(k,l,{g:{kralle:5,panzer:5,feder:5},a:[3,3,3,3],s:[1,2,3],star:p>4?5:4,t:{atk:10,hp:10,spd:Math.min(10,8+p>>1)},am:[{s:'herz',q:2,m:['atk',p>3?6:5],z:[]},{s:'fels',q:2,m:['hp',p>3?6:5],z:[]}],...o})};
const WI='Alle acht Züge dreht der Wind.';
const K5=[
{n:'Hafen im Nebel',d:'Hier legt kein Schiff mehr ab. '+WI,tip:'Wer Rückenwind hat, ist schneller. Beim Drehen trifft ein Blitz den Gesündesten.',w:[[Z5(381,42),Z5(303,42)],[Z5(396,43),Z5(381,42)]],t:38,o:40},
{n:'Knurrende Klippen',d:'Flossen im Wasser. Viele Flossen.',tip:'Haie werden gefährlich, wenn du angeschlagen bist. Heile früh.',w:[[Z5(381,43),Z5(306,42)],[Z5(381,43),Z5(348,43),Z5(381,43)]],c:381,t:42,o:41,le:'kette'},
{n:'Rabenmast',d:'Von oben beobachtet dich jemand mit Hut.',tip:'Raben stehlen, was du stärkst. Lass sie erst zum Zug kommen, dann stärke.',w:[[Z5(384,43),Z5(168,43)],[Z5(384,44),Z5(303,43),Z5(384,43)]],c:384,t:42,o:42},
{n:'Bunter Hain',d:'Hier ist nichts so, wie es aussieht.',tip:'Schlechte Effekte sammeln sich. Reiniger sind hier Gold wert.',w:[[Z5(387,43),Z5(363,43)],[Z5(387,44),Z5(342,43),Z5(324,44)]],c:387,t:44,o:43,le:'rache2',ei:1},
{n:'Im Auge des Sturms',d:'Halte 20 eigene Züge durch.',tip:'Der Koloss aus Blech wird nicht müde. Schilde, Heilung, Schwäche.',w:[[Z5(411,45,{boss:4.6}),Z5(378,43),Z5(366,43)]],t:20,halt:20,b:1,o:44,sp:'Durchhalten',le:'schutzwort'},
{n:'Stachelrochenbucht',d:'Das Wasser kribbelt.',tip:'Werde nicht nass, oder trockne schnell. Sonst betäubt dich das Stromnetz.',w:[[Z5(378,44),Z5(300,43)],[Z5(378,45),Z5(309,44),Z5(378,44)]],c:378,t:44,o:45,le:'sog'},
{n:'Mangrovenlabyrinth',d:'Zwischen den Wurzeln schnauft etwas Großes.',tip:'Schild auf Schild. Gute Effekte entfernen hilft.',w:[[Z5(396,44),Z5(315,44)],[Z5(396,45),Z5(24,44),Z5(387,44)]],c:396,t:50,o:43,ei:1},
{n:'Fremde Flagge',d:'Kämpfe mit einer geliehenen Mannschaft.',tip:'Erst nass machen, dann das Stromnetz. Der Rabe räumt auf.',w:[[Z(396,41),Z(354,41),Z(375,41)],[Z(330,42),Z(381,41),Z(369,41)]],t:46,team:[[378,50],[384,50],[390,50]],o:41,sp:'Festes Team',le:'aufwind'},
{n:'Laternen der Tiefe',d:'Nachts kommen sie nach oben.',tip:'Zwei Heiler. Heilsperre oder ein schneller Schlag.',w:[[Z5(408,45),Z5(312,44)],[Z5(408,45),Z5(360,45),Z5(408,45)]],c:408,t:48,o:46},
{n:'Der rostige Wächter',d:'Zwischenboss. Er zieht sich selbst wieder auf.',tip:'Er baut Schilde auf und wirft sie dir an den Kopf. Brich sie vorher.',w:[[Z5(336,45),Z5(378,45)],[Z5(411,47,{boss:2.8,batk:1.08}),Z5(390,45),Z5(408,45)]],t:62,b:1,o:44,le:'stille',ei:1},
{n:'Zerbrochene Brücke',d:'Der Wind heult durch die Bretter.',tip:'Schnelle Teams haben es hier leichter.',w:[[Z5(366,45),Z5(354,45)],[Z5(303,46),Z5(366,46),Z5(384,45)]],t:44,o:47},
{n:'Hühnerinsel',d:'Ja, wirklich.',tip:'Der Hahn weckt alle auf. Bring ihn zuerst zum Schweigen.',w:[[Z5(393,45),Z5(333,45)],[Z5(393,46),Z5(327,46),Z5(372,46)]],t:46,o:48,le:'glutregen',ei:2},
{n:'Koralle und Knochen',d:'Ein altes Riff, ein altes Grab.',tip:'Gift und Schatten. Licht hilft.',w:[[Z5(177,46),Z5(315,45)],[Z5(177,47),Z5(408,46),Z5(312,46)]],t:50,o:46},
{n:'Gesichtslose Mannschaft',d:'Sie tragen Kugeln, in denen nichts mehr ist.',tip:'Drei Wellen. Teil dir die starken Fähigkeiten ein.',w:[[Z5(384,46),Z5(168,46)],[Z5(360,46),Z5(330,46)],[Z5(384,47),Z5(408,46),Z5(168,47)]],t:64,o:42,ei:1},
{n:'Das Windrätsel',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Nutze den Rückenwind. Spar die großen Schläge dafür auf.',w:[[Z5(390,42),Z5(396,42),Z5(411,42)]],t:20,frist:20,b:1,o:47,sp:'Rätsel',le:'wachsen'},
{n:'Einhornlichtung',d:'Mitten im Sturm ein stiller Ort.',tip:'Einhörner holen Besiegte zurück. Schalte sie zuerst aus.',w:[[Z5(390,46),Z5(357,46)],[Z5(390,47),Z5(162,47),Z5(51,47)]],c:390,t:50,o:49},
{n:'Wellenreiter',d:'Alles, was schwimmt, greift an.',tip:'Blitze lieben nasse Ziele.',w:[[Z5(381,47),Z5(306,47)],[Z5(381,48),Z5(354,47),Z5(396,47)]],t:48,o:45},
{n:'Garde des Sturms',d:'Drei Wellen bis zum Leuchtfeuer.',tip:'Achte auf den Wind, bevor du die letzte Welle auslöst.',w:[[Z5(378,46),Z5(366,46)],[Z5(411,47),Z5(303,46)],[Z5(378,48),Z5(381,47),Z5(393,47)]],t:68,o:48},
{n:'Der Namenlose',d:'Er hat kein Gesicht. Aber er kennt deinen Namen.',tip:'Seine Diener schwächen und stehlen. Reinige oft.',w:[[Z5(360,47),Z5(330,47),Z5(312,47)],[Z5(384,48),Z5(408,48),Z5(177,48)]],t:60,o:42},
{n:'Räuberkapitän Schwarzfeder',d:'Der Namenlose hat ihm Gold versprochen. Viel Gold.',tip:'Er stiehlt jede Stärkung. Schwächen, bremsen, dann zuschlagen.',w:[[Z5(381,48),Z5(378,47),Z5(396,47)],[Z5(384,50,{boss:3.2,batk:1.1}),Z5(408,48),Z5(393,48)]],t:74,b:2,o:42,ei:2}];
K5.forEach((L,j)=>{L.kap=5;L.regel='wind';const f=1.02**j;L.r=L.b===2?{muenze:98000,erz:20000,wissen:1200}:{muenze:Math.round((16500+j*560)*f*(L.b?1.5:1)),erz:Math.round((3300+j*115)*f*(L.b?1.5:1)),wissen:Math.round((150+j*5)*(L.b?1.6:1))};LV[70+j]=L});
NL=90;KAP.push({n:'Sturminseln',von:70,bis:89});PR[414]=904;
LV[904]={n:'Die Prüfung des Himmels',d:'Zephyros reitet auf dem Gewitter. Der Wind gehört ihm.',tip:'Er hat immer Rückenwind. Bremse ihn, halte dein Team trocken und bleib geduldig.',w:[[Z5(303,43),Z5(378,43),Z5(366,43)],[Z5(414,45,{boss:2.6,batk:1}),Z5(390,43),Z5(378,43)]],t:78,b:2,kap:0,leg:414,regel:'wind',o:49,r:{muenze:60000,erz:13000,wissen:900}};
TR.push(['wind','Alle acht Züge dreht der Wind und ein Blitz schlägt ein']);REGN.wind='Wind';
HART.push({von:46,bis:51});for(let i=70;i<90;i++)hartBau(i);
// ===== Freundschaft: Stufen und Paare, die sich mögen =====
const FRS=[0,15,45,100,190,320],frL=c=>{let l=0;const p=c&&c.fr||0;while(l<5&&p>=FRS[l+1])l++;return l};
const PAARE=[[0,24,'Alte Weggefährten','Sie waren von Anfang an dabei. Der Fuchs wärmt, die Kröte schirmt.'],[51,324,'Klee und Kokosnuss','Der Hase zeigt dem Affen seine besten Verstecke. Der isst sie auf.'],[63,366,'Funkenbrüder','Wenn sie sich reiben, geht in der Basis das Licht an.'],[30,312,'Acht Arme, acht Fäden','Sie tanzen nachts im Teich und glauben, niemand sieht es.'],[42,336,'Stein auf Stein','Sie reden selten. Aber wenn, dann stundenlang.'],[84,354,'Rutschpartie','Einer baut die Bahn, der andere testet sie.'],[162,168,'Licht und Schatten','Sie streiten, wer den Schlaf besser bewacht.'],[318,381,'Frieden am Riff','Eigentlich frisst der Hai Robben. Eigentlich.'],[327,393,'Drachenschule','Der Hahn bringt dem Drachen das Krähen bei. Es klappt nicht.'],[345,357,'Nachteulen','Beide lesen gern. Eine braucht dafür das Licht der anderen.'],[369,372,'Tee mit Schnee','Der Panda kocht Tee, der Schneemann kühlt ihn ab.'],[390,51,'Wiesenrennen','Das Fohlen gewinnt immer. Der Hase behauptet das Gegenteil.'],[408,357,'Zwei Laternen','Sie haben sich beim Suchen gefunden.'],[384,300,'Seeräuber','Der Rabe hat den Plan, die Krabbe hat die Zange.'],[351,375,'Winterriesen','Wenn sie kuscheln, bebt der Trainingsplatz.']];
const paare=T=>PAARE.filter(([a,b])=>T.some(c=>c.k===a)&&T.some(c=>c.k===b)&&frL(T.find(c=>c.k===a))>=3&&frL(T.find(c=>c.k===b))>=3);
