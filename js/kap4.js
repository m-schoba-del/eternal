'use strict';
// ===== Frostgipfel und schwerer Modus (ohne Grafik) =====
const NEU4=[[351,'Eis','Wuschling','Eismammut','Lawinenkoloss'],[354,'Wasser','Watschel','Rutschkapitän','Kaiserfrack'],[357,'Licht','Flimmerraupe','Laternenmotte','Polarlichtfalter'],[360,'Schatten','Fadenfuß','Frostweberin','Netzherrscherin'],[363,'Natur','Zapfling','Tannenwicht','Tannengreis'],[366,'Blitz','Knisterlamm','Funkenwidder','Donnerhorn'],[369,'Eis','Flöckchen','Schneekerl','Frostbaron'],[372,'Feuer','Glimmerpanda','Laternenpanda','Glutmeister'],[375,'Licht','Tapsbär','Schimmerbär','Nordlichtbär'],[405,'Eis','Nivalis','Nivalis','Nivalis']];
for(const[k,el,...n]of NEU4)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
Object.assign(KIT,{
351:{r:'Beschützer',l:['Dickes Fell','Dein Team kann keinen Frost bekommen.',{warm:1}],a:[
  {n:'Rüsselschlag',t:'Schaden, oft Frost',x:'Schaden und 45 % Chance auf Frost für 2 Züge.',cd:0,tg:'foe',o:[['dmg',92],['st','frost',2,.45]],u:['Chance 75 % statt 45 %',{o:[['dmg',92],['st','frost',2,.75]]}]},
  {n:'Schneewall',t:'Spott und Schild für alle',x:'2 Züge Spott. Das ganze Team bekommt einen Schild.',cd:4,tg:'allies',o:[['st','spott',2,1,'s'],['shield',14,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Stampede',t:'Alle Gegner, senkt Tempo',x:'Trifft alle Gegner und wirft sie um 14 Tempo zurück.',cd:4,tg:'foes',o:[['dmg',66],['tempo',-14,'t']],u:['Tempo −22 statt −14',{o:[['dmg',66],['tempo',-22,'t']]}]},
  {n:'Eiszeit',t:'Schwerer Schlag, bricht Frost',x:'Schwerer Schaden. Frost zersplittert und trifft auch die Nachbarn. Dazu ein Schild.',cd:5,tg:'foe',o:[['dmg',142,{split:1}],['shield',18,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
354:{r:'Angreifer',l:['Rutschbahn','Jeder Grundangriff gibt dem Angreifer Tempo +14.',{gleit:14}],a:[
  {n:'Bauchrutscher',t:'Schaden, macht oft nass',x:'Schaden und 50 % Chance, das Ziel 2 Züge nass zu machen.',cd:0,tg:'foe',o:[['dmg',118],['st','nass',2,.5]],u:['Chance 85 % statt 50 %',{o:[['dmg',118],['st','nass',2,.85]]}]},
  {n:'Eiszapfenwurf',t:'Doppelt gegen Frost',x:'Starker Schaden, 60 % mehr gegen Ziele mit Frost.',cd:3,tg:'foe',o:[['dmg',150,{per:['frost',.6]}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Kolonne',t:'Drei Treffer, sehr schnell',x:'Drei Pinguine rutschen in zufällige Gegner. Danach Tempo +25.',cd:4,tg:'rnd',n3:3,o:[['dmg',84],['tempo',9,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Großer Auftritt',t:'Stark und zielsicher',x:'Gibt sich 3 Züge Stärke, Fokus und Tempo +35.',cd:5,tg:'self',o:[['st','stark',3,1,'s'],['st','fokus',2,1,'s'],['tempo',35,'s']],u:['Tempo +65 statt +35',{o:[['st','stark',3,1,'s'],['st','fokus',2,1,'s'],['tempo',65,'s']]}]}]},
357:{r:'Unterstützer',l:['Warmes Licht','Dein Team beginnt mit 3 Zügen Regeneration.',{stb:['regen',3]}],a:[
  {n:'Leuchtstaub',t:'Schaden, macht oft schutzlos',x:'Schaden und 40 % Chance auf schutzlos für 2 Züge.',cd:0,tg:'foe',o:[['dmg',104],['st','schutzlos',2,.4]],u:['Chance 65 % statt 40 %',{o:[['dmg',104],['st','schutzlos',2,.65]]}]},
  {n:'Laternentanz',t:'Reinigt und beschleunigt alle',x:'Entfernt je einen schlechten Effekt und gibt dem Team Tempo +22 und 5 % Heilung.',cd:4,tg:'allies',o:[['clean',1,'a'],['tempo',22,'a'],['heal',5,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Polarlicht',t:'Macht einen stark',x:'Eine Kreatur wird 3 Züge stark, trifft das nächste Mal sicher voll und bekommt Tempo +12.',cd:4,tg:'ally',o:[['st','stark',3,1],['st','fokus',2,1],['tempo',12,'t']],u:['Tempo +35 statt +12',{o:[['st','stark',3,1],['st','fokus',2,1],['tempo',35,'t']]}]},
  {n:'Blendstaub',t:'Schwächt alle Gegner',x:'Leichter Schaden an allen, sie sind 2 Züge geschwächt.',cd:5,tg:'foes',o:[['dmg',48],['st','schwach',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
360:{r:'Störer',l:['Klebrige Fäden','Wenn dein Team Tempo senkt, wirkt das um die Hälfte stärker.',{netz:1}],a:[
  {n:'Netzbiss',t:'Schaden, senkt Tempo',x:'Schaden und Tempo −14.',cd:0,tg:'foe',o:[['dmg',104],['tempo',-14,'t']],u:['Dazu 40 % Chance auf Gift',{o:[['dmg',104],['tempo',-14,'t'],['st','gift',3,.4]]}]},
  {n:'Einspinnen',t:'Betäubt oft',x:'Schaden und 60 % Chance auf Betäubung für 1 Zug.',cd:4,tg:'foe',o:[['dmg',112],['st','stun',1,.6]],u:['Chance 80 % statt 60 %',{o:[['dmg',112],['st','stun',1,.8]]}]},
  {n:'Giftregen',t:'Gift auf alle',x:'Leichter Schaden an allen Gegnern, doppeltes Gift für 2 Züge.',cd:4,tg:'foes',o:[['dmg',58],['st','gift',2,1],['st','gift',2,1]],u:['Gift hält 3 Züge',{o:[['dmg',58],['st','gift',3,1],['st','gift',3,1]]}]},
  {n:'Fangnetz',t:'Pausen länger, Tempo runter',x:'Leichter Schaden. Alle Gegner verlieren 18 Tempo, ihre Pausen dauern 1 Zug länger.',cd:5,tg:'foes',o:[['dmg',44],['tempo',-18,'t'],['cd',1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
363:{r:'Störer',l:['Tiefer Winterschlaf','Alle Gegner beginnen 2 Züge geschwächt.',{nstk:['schwach',2]}],a:[
  {n:'Zapfenwurf',t:'Schaden, oft Gift',x:'Schaden und 60 % Chance auf Gift für 3 Züge.',cd:0,tg:'foe',o:[['dmg',94],['st','gift',3,.6]],u:['Gift sicher',{o:[['dmg',94],['st','gift',3,1]]}]},
  {n:'Harzfalle',t:'Schutzlos und langsam',x:'Schaden. Das Ziel ist 2 Züge schutzlos und verliert 20 Tempo.',cd:3,tg:'foe',o:[['dmg',88],['st','schutzlos',2,1],['tempo',-20,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Wurzelgeflecht',t:'Bricht Schutz bei allen',x:'Trifft alle Gegner, entfernt gute Effekte und verhindert 1 Zug Heilung.',cd:4,tg:'foes',o:[['strip','t'],['dmg',62],['st','sperre',1,1]],u:['Heilsperre 2 Züge',{o:[['strip','t'],['dmg',62],['st','sperre',2,1]]}]},
  {n:'Alter Wald',t:'Heilt sich, schüttelt ab',x:'Heilt sich um 22 %, entfernt zwei schlechte Effekte, 2 Züge Konter.',cd:4,tg:'self',o:[['heal',22,'s'],['clean',2,'s'],['st','konter',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
366:{r:'Angreifer',l:['Mit Anlauf','Der erste Angriff jeder Kreatur im Team richtet 50 % mehr an.',{erst:.5}],a:[
  {n:'Hornfunken',t:'Schaden, stark gegen Nasse',x:'Schaden. Nasse Ziele lösen Überschlag aus.',cd:0,tg:'foe',o:[['dmg',112]],u:['Dazu Tempo +8 für sich',{o:[['dmg',112],['tempo',8,'s']]}]},
  {n:'Rammstoß',t:'Bricht Schutz, harter Treffer',x:'Entfernt gute Effekte des Ziels und trifft hart.',cd:3,tg:'foe',o:[['strip','t'],['dmg',146]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Aufgeladenes Vlies',t:'Konter und Stärke',x:'2 Züge Konter, 2 Züge stark und Tempo +30.',cd:4,tg:'self',o:[['st','konter',2,1,'s'],['st','stark',2,1,'s'],['tempo',30,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Gipfelgewitter',t:'Alle Gegner, Blitz',x:'Blitze schlagen in alle Gegner ein.',cd:4,tg:'foes',o:[['dmg',90]],u:['Senkt dazu Tempo um 10',{o:[['dmg',90],['tempo',-10,'t']]}]}]},
369:{r:'Heiler',l:['Kühler Kopf','Fällt ein Freund zum ersten Mal unter ein Drittel Leben, heilt er sich um 22 %.',{rett:.22}],a:[
  {n:'Schneeballwurf',t:'Schaden, heilt den Schwächsten',x:'Schaden und heilt die schwächste Kreatur um 6 %.',cd:0,tg:'foe',o:[['dmg',94],['heal',6,'w']],u:['Heilt 10 % statt 6 %',{o:[['dmg',94],['heal',10,'w']]}]},
  {n:'Schneedecke',t:'Heilt alle, kleiner Schild',x:'Heilt alle um 13 % und gibt einen kleinen Schild.',cd:4,tg:'allies',o:[['heal',13,'a'],['shield',9,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Zusammenflicken',t:'Große Heilung für einen',x:'Heilt eine Kreatur um 30 % und entfernt zwei schlechte Effekte.',cd:3,tg:'ally',o:[['heal',30,'t'],['clean',2,'t']],u:['Heilt 38 % statt 30 %',{o:[['heal',38,'t'],['clean',2,'t']]}]},
  {n:'Schneegestöber',t:'Frost auf alle Gegner',x:'Leichter Schaden und 2 Züge Frost auf alle Gegner.',cd:5,tg:'foes',o:[['dmg',46],['st','frost',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
372:{r:'Unterstützer',l:['Immer in Bewegung','Jeder Zug deines Teams hat 12 % Chance auf einen Extrazug.',{wdh:.12}],a:[
  {n:'Glutpfote',t:'Schaden, manchmal Brand',x:'Schaden und 45 % Chance auf Brand für 2 Züge.',cd:0,tg:'foe',o:[['dmg',100],['st','brand',2,.45]],u:['Chance 75 % statt 45 %',{o:[['dmg',100],['st','brand',2,.75]]}]},
  {n:'Laternenruf',t:'Einer ist sofort dran',x:'Eine Kreatur bekommt Tempo +70, ihre Pausen werden 1 Zug kürzer.',cd:4,tg:'ally',o:[['tempo',70,'t'],['cd',-1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Teestunde',t:'Wärmt und reinigt alle',x:'Heilt alle um 8 % und entfernt je zwei schlechte Effekte.',cd:4,tg:'allies',o:[['heal',8,'a'],['clean',2,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Feuerwerk',t:'Alle Gegner, Team stark',x:'Trifft alle Gegner leicht. Das ganze Team ist 2 Züge stark.',cd:6,tg:'foes',o:[['dmg',44],['st','stark',2,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]},
375:{r:'Beschützer',l:['Breiter Rücken','Wer im Team mehr als halbes Leben hat, nimmt 14 % weniger Schaden.',{dick:.14}],a:[
  {n:'Tatzenhieb',t:'Schaden, schwächt oft',x:'Schaden und 45 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',94],['st','schwach',2,.45]],u:['Chance 75 % statt 45 %',{o:[['dmg',94],['st','schwach',2,.75]]}]},
  {n:'Nordlichtmantel',t:'Spott, Schild, Konter',x:'2 Züge Spott und Konter, dazu ein Schild.',cd:4,tg:'self',o:[['st','spott',2,1,'s'],['st','konter',2,1,'s'],['shield',22,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Bärenumarmung',t:'Betäubt oft, heilt sich',x:'Schaden, 50 % Chance auf Betäubung, heilt sich um 12 %.',cd:4,tg:'foe',o:[['dmg',108],['st','stun',1,.5],['heal',12,'s']],u:['Chance 75 % statt 50 %',{o:[['dmg',108],['st','stun',1,.75],['heal',12,'s']]}]},
  {n:'Winterruhe',t:'Schützt einen Freund',x:'Eine Kreatur bekommt einen großen Schild und 3 Züge Regeneration.',cd:4,tg:'ally',o:[['shield',28,'t'],['st','regen',3,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
405:{r:'Störer',leg:'eis',l:['Herz des Winters','Bringt den Schneesturm in jeden Kampf. Dein Team friert nicht und richtet an Gegnern mit Frost 20 % mehr an.',{sth:1,warm:1,cold:.2}],a:[
  {n:'Eisatem',t:'Schaden, sicher Frost',x:'Schaden und 2 Züge Frost.',cd:0,tg:'foe',o:[['dmg',104],['st','frost',2,1]],u:['Senkt dazu Tempo um 10',{o:[['dmg',104],['st','frost',2,1],['tempo',-10,'t']]}]},
  {n:'Gefrorene Zeit',t:'Dreht die Zeit des Gegners zurück',x:'Alle Gegner verlieren 24 Tempo, ihre Pausen dauern 1 Zug länger.',cd:4,tg:'foes',o:[['dmg',42],['tempo',-24,'t'],['cd',1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Tausend Splitter',t:'Zersplittert Frost bei allen',x:'Trifft alle Gegner. Frost zersplittert und trifft die Nachbarn mit.',cd:5,tg:'foes',o:[['dmg',88,{split:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Ewiger Winter',t:'Frost und Betäubung für alle',x:'Schaden an allen. Wer schon Frost hat, wird 1 Zug betäubt, alle anderen bekommen Frost.',cd:7,tg:'foes',o:[['dmg',64],['if','frost',['st','stun',1,1]],['st','frost',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:6}]}]}
});
KIDS.push(351,354,357,360,363,366,369,372,375);LEGK.push(405);ALLE.length=0;ALLE.push(...KIDS,...LEGK);
Object.assign(LE,{
eiswand:{n:'Eiswand',t:'Kleiner Schild für alle',x:'Das ganze Team bekommt einen Schild.',cd:4,tg:'allies',o:[['shield',13,'a']],u:['Schild 18 % statt 13 %',{o:[['shield',18,'a']]}],w:['Eis','Wasser','Licht']},
frostbiss:{n:'Frostbiss',t:'Betäubt Ziele mit Frost',x:'Schaden. Hat das Ziel Frost, wird es 1 Zug betäubt, sonst bekommt es Frost.',cd:3,tg:'foe',o:[['dmg',78],['if','frost',['st','stun',1,.8]],['st','frost',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Eis','Schatten','Wasser']},
glueh:{n:'Aufwärmen',t:'Heilt und reinigt einen',x:'Heilt eine Kreatur um 14 % und entfernt zwei schlechte Effekte.',cd:3,tg:'ally',o:[['heal',14,'t'],['clean',2,'t']],u:['Heilt 20 % statt 14 %',{o:[['heal',20,'t'],['clean',2,'t']]}],w:['Feuer','Licht','Natur']},
wirbel:{n:'Dreifachschlag',t:'Drei zufällige Treffer',x:'Trifft dreimal zufällige Gegner.',cd:3,tg:'rnd',n3:3,o:[['dmg',54]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Blitz','Feuer','Natur','Schatten','Wasser']},
drohen:{n:'Drohgebärde',t:'Schwächt und bremst',x:'Das Ziel ist 2 Züge geschwächt und verliert 26 Tempo.',cd:3,tg:'foe',o:[['st','schwach',2,1],['tempo',-26,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Feuer','Schatten','Eis','Natur','Blitz']},
ansporn:{n:'Ansporn',t:'Tempo und kürzere Pausen',x:'Eine Kreatur bekommt Tempo +32, ihre Pausen werden 1 Zug kürzer.',cd:4,tg:'ally',o:[['tempo',32,'t'],['cd',-1,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Licht','Blitz','Natur','Feuer']},
ausruhen:{n:'Durchatmen',t:'Heilt sich und erholt sich',x:'Heilt sich um 16 % und bekommt 2 Züge Regeneration.',cd:4,tg:'self',o:[['heal',16,'s'],['st','regen',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Wasser','Eis','Natur','Licht','Schatten']},
finte:{n:'Finte',t:'Sicherer Volltreffer danach',x:'Leichter Schaden. Danach trifft der nächste Angriff sicher voll.',cd:3,tg:'foe',o:[['dmg',70],['st','fokus',3,1,'s']],u:['Dazu Tempo +20',{o:[['dmg',70],['st','fokus',3,1,'s'],['tempo',20,'s']]}],w:['Blitz','Schatten','Licht','Wasser','Eis']}});
for(const k in LE)LE[k].le=k;
// ===== Kapitel 4 =====
const STU='Alle zehn Züge kommt ein Schneesturm.';
const Z4=(k,l,o)=>{const p=l-34;return Z(k,l+1,{g:{kralle:5,panzer:5,feder:5},a:[2,2,2,2],s:[1,2,3],star:p>5?3:2,t:{atk:10,hp:10,spd:Math.max(0,p-2)},am:p>2?[{s:'herz',q:1,m:['atk',4],z:[]},{s:'fels',q:1,m:['hp',4],z:[]}]:[],...o})};
const K4=[
{n:'Der Aufstieg',d:'Es schneit. '+STU,tip:'Der Sturm bringt Frost. Wer dann schon Frost hat, friert ein. Reinige rechtzeitig.',w:[[Z4(369,34),Z4(84,34)],[Z4(354,35),Z4(369,34)]],t:36,o:30},
{n:'Pinguinrutsche',d:'Sie sind klein, schnell und sehr entschlossen.',tip:'Frost bremst sie. Aber gegen Frost sind sie auch am stärksten.',w:[[Z4(354,35),Z4(318,35)],[Z4(354,36),Z4(354,35),Z4(369,35)]],c:354,t:38,o:31,le:'eiswand'},
{n:'Knisternde Weide',d:'Wolle, die Funken schlägt.',tip:'Werde nicht nass. Der Widder wartet nur darauf.',w:[[Z4(366,36),Z4(303,35)],[Z4(366,36),Z4(306,36),Z4(63,36)]],c:366,t:40,o:32},
{n:'Alte Hängebrücke',d:'Unten Nebel, oben Wind.',tip:'Wer Brand hat, friert nicht. Der Sturm löscht dann nur das Feuer.',w:[[Z4(345,35),Z4(303,35)],[Z4(345,36),Z4(369,35),Z4(354,35)]],t:40,o:33,le:'glueh',ei:1},
{n:'Lawine!',d:'Halte 18 eigene Züge durch.',tip:'Das Mammut trifft hart. Schwäche und Schilde bringen dich durch.',w:[[Z4(351,38,{boss:5}),Z4(369,36),Z4(84,36)]],t:18,halt:18,b:1,o:34,sp:'Durchhalten',le:'eiswand'},
{n:'Spinnenspalte',d:'Fäden glitzern im blauen Licht.',tip:'Spinnen nehmen dir das Tempo. Reinigen hilft nicht, Schnelligkeit schon.',w:[[Z4(360,37),Z4(168,36)],[Z4(360,37),Z4(177,37),Z4(360,37)]],c:360,t:42,o:35,le:'frostbiss'},
{n:'Laternenpfad',d:'Jemand hat hier Lichter aufgehängt.',tip:'Der Panda gibt anderen Extrazüge. Schalte ihn früh aus.',w:[[Z4(372,37),Z4(162,37)],[Z4(372,38),Z4(357,37),Z4(366,37)]],t:42,o:36,ei:2},
{n:'Kalter Spiegel',d:'Kämpfe mit einem geliehenen Winterteam.',tip:'Erst Frost, dann der Eiszapfenwurf. Der Schneemann hält euch am Leben.',w:[[Z(351,35),Z(345,35),Z(360,35)],[Z(84,36),Z(369,35),Z(318,36)]],t:44,team:[[354,45],[84,45],[369,45]],o:31,sp:'Festes Team',le:'wirbel'},
{n:'Mammutfriedhof',d:'Hier zieht die Herde vorbei.',tip:'Ihr Schild deckt alle. Schildbrecher oder Gift lohnen sich.',w:[[Z4(351,38),Z4(330,37)],[Z4(351,38),Z4(369,38),Z4(351,38)]],c:351,t:50,o:34},
{n:'Die Eisjägerin',d:'Zwischenboss. Eine Spinne, die noch nie jemanden losgelassen hat.',tip:'Sie betäubt gern. Verteil den Schaden nicht, bring sie schnell zu Fall.',w:[[Z4(360,38),Z4(345,38)],[Z4(360,40,{boss:2.9,batk:1.1}),Z4(369,38),Z4(168,38)]],t:58,b:1,o:35,le:'drohen',ei:1},
{n:'Der wandernde Wald',d:'Diese Tannen standen gestern noch woanders.',tip:'Gift und Schwäche. Ein Heiler, der reinigt, ist Gold wert.',w:[[Z4(363,38),Z4(42,38)],[Z4(363,39),Z4(51,38),Z4(363,39)]],c:363,t:48,o:32},
{n:'Gefrorener Wasserfall',d:'Das Eis singt, wenn der Wind kommt.',tip:'Schwere Schläge zersplittern Frost, auch bei dir.',w:[[Z4(318,39),Z4(354,38)],[Z4(351,39),Z4(354,39),Z4(306,39)]],t:46,o:37,le:'ansporn'},
{n:'Schneemannparade',d:'Sie sehen freundlich aus. Sie sind viele.',tip:'Drei Heiler. Verhindere Heilung oder schlag schnell zu.',w:[[Z4(369,38),Z4(369,38)],[Z4(369,39),Z4(372,39),Z4(369,39)]],c:369,t:50,o:33},
{n:'Vespers Hütte',d:'Im Kamin brennt noch Feuer. An der Wand hängt ein altes Halsband.',tip:'Drei Wellen ohne Pause.',w:[[Z4(366,39),Z4(315,38)],[Z4(312,39),Z4(360,39)],[Z4(336,40),Z4(309,39),Z4(327,39)]],t:60,o:36,ei:2},
{n:'Das Eisrätsel',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Drei harte Panzer. Frost und ein schwerer Schlag öffnen sie alle.',w:[[Z4(351,33),Z4(24,33),Z4(330,33)]],t:20,frist:20,b:1,o:37,sp:'Rätsel',le:'finte'},
{n:'Nordlichtgrat',d:'Der Himmel tanzt grün und violett.',tip:'Bären halten viel aus, solange sie gesund sind. Bleib auf einem Ziel.',w:[[Z4(357,40),Z4(333,39)],[Z4(375,40),Z4(357,40),Z4(162,40)]],t:50,o:38},
{n:'Sturmwacht',d:'Oben am Pass schläft niemand.',tip:'Blitz und Wasser zusammen. Schalte einen der beiden zuerst aus.',w:[[Z4(366,40),Z4(348,40)],[Z4(366,41),Z4(306,40),Z4(303,41)]],t:46,o:33,le:'ausruhen',ei:1},
{n:'Garde des Winters',d:'Drei Wellen bis zum Thron.',tip:'Heb dir deine stärkste Fähigkeit für die letzte Welle auf.',w:[[Z4(84,39),Z4(345,38)],[Z4(375,39),Z4(354,39)],[Z4(351,40),Z4(360,39),Z4(369,40)]],t:66,o:39},
{n:'Der Schatten im Schnee',d:'Vesper ist nicht allein. Jemand steht hinter ihr.',tip:'Schatten und Licht treffen einander hart.',w:[[Z4(168,42),Z4(177,41),Z4(168,42)],[Z4(312,43),Z4(360,42),Z4(330,42)]],t:58,o:38},
{n:'Boros vom Gipfel',d:'Der König der Mammuts. Etwas Dunkles hält ihn wach.',tip:'Sein Rudel bekommt keinen Frost. Gift, Brand und Schwäche wirken aber.',w:[[Z4(369,42),Z4(375,42),Z4(363,42)],[Z4(351,45,{boss:3,batk:1.1}),Z4(357,42),Z4(369,43)]],t:72,b:2,o:39,ei:2}];
K4.forEach((L,j)=>{L.kap=4;L.regel='sturm';const f=1.03**j;L.r=L.b===2?{muenze:62000,erz:12500,wissen:900}:{muenze:Math.round((8600+j*430)*f*(L.b?1.5:1)),erz:Math.round((1650+j*85)*f*(L.b?1.5:1)),wissen:Math.round((100+j*4)*(L.b?1.6:1))};LV[50+j]=L});
NL=70;KAP.push({n:'Frostgipfel',von:50,bis:69});PR[405]=903;
LV[903]={n:'Die Prüfung des Winters',d:'Nivalis kreist über dem Gipfel. Der Schneesturm gehorcht ihr.',tip:'Bleib vor jedem Sturm frei von Frost. Feuer und Brand sind deine Freunde.',w:[[Z4(84,38),Z4(351,38),Z4(345,38)],[Z4(405,40,{boss:2.6,batk:.98}),Z4(369,38),Z4(354,38)]],t:76,b:2,kap:0,leg:405,regel:'sturm',o:39,r:{muenze:42000,erz:9000,wissen:700}};
// Turm: Sonderregel Schneesturm und neue Belohnungen
TR.push(['sturm','Alle zehn Züge kommt ein Schneesturm']);REGN.sturm='Schneesturm';
// ===== Schwerer Modus: jedes Kapitel noch einmal, mit Erschwernis =====
const HX=2000,ERS={schnell:['Eilig','Alle Gegner sind 12 % schneller.'],zaeh:['Zäh','Alle Gegner haben 25 % mehr Leben.'],panzer:['Gepanzert','Alle Gegner beginnen mit einem Schild von 25 %.'],rache:['Rache','Fällt ein Gegner, werden die anderen 2 Züge stark.'],gift:['Faule Luft','Dein Team beginnt mit Gift.']};
const pool4=KIDS.filter(k=>k<200);
const HART=[null,{von:36,bis:39},{von:38,bis:42},{von:41,bis:44},{von:43,bis:47}];
const hartBau=i=>{const L=LV[i],K_=KAP[L.kap||1],n=i<10?1:L.kap,k=n===1?{von:0,bis:9}:K_,j=i-k.von,N=k.bis-k.von,H=HART[n],ziel=Math.round(lerp(H.von,H.bis,j/N)),mx=Math.max(...L.w.flat().map(c=>c.l)),r0=saat(i+500),um=c=>{const l=Math.max(30,ziel-Math.min(3,mx-c.l)+(c.boss?1:0)),b=c.boss?{boss:c.boss>4?4.4:Math.max(2.5,c.boss),batk:1.08}:{};return L.team?Z(c.k,l):(n>4?Z5:Z4)(c.k,L.frist?l-4:l,b)},W=L.w.map((w,a)=>{const o=w.map(um);if(n===1&&o.length<3)o.push(Z4(pool4[(r0()*pool4.length)|0],ziel-2));return o}),e=L.frist||L.team?'rache':Object.keys(ERS)[(i*3+n)%5],alle=L.w.flat().map(c=>c.k).filter(k=>!KIT[k].leg&&k!==345),hs=L.c||alle[(r0()*alle.length)|0],q=(j/N+n)*.5;
  LV[HX+i]={n:L.n,d:'',tip:`${ERS[e][0]}: ${ERS[e][1]}`,w:W,t:Math.round((L.halt||L.frist||L.t*1.25+(n===1?10:0))),halt:L.halt,frist:L.frist?L.frist+8:0,team:L.team?L.team.map(([k])=>[k,ziel+9]):undefined,regel:L.regel||'',ex:e,b:L.b,o:L.o??i,kap:0,hart:n,von:i,hs,r:L.b===2?{muenze:Math.round(24000*(.8+q)),erz:Math.round(4800*(.8+q)),wissen:500}:{muenze:Math.round(4200*(.8+q)*(L.b?1.5:1)),erz:Math.round(850*(.8+q)*(L.b?1.5:1)),wissen:Math.round(60*(.8+q)*(L.b?1.5:1))}}}
for(let i=0;i<NL;i++)hartBau(i);
