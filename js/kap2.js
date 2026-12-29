'use strict';
// ===== Perlenküste: neue Kreaturen, Lehrattacken, Kämpfe (ohne Grafik) =====
const NEU=[[300,'Wasser','Zwickling','Scherenkrabbe','Riffkönig'],[303,'Blitz','Böling','Sturmsegler','Gewitterschwinge'],[306,'Wasser','Plitsch','Wellenotter','Stromfürst'],[309,'Licht','Perlchen','Perlenross','Perlendrache'],[312,'Schatten','Tintling','Tintenkrake','Abgrundkrake'],[315,'Natur','Pieksel','Dornkugler','Riffbombe'],[318,'Eis','Robbling','Frostrobbe','Eiswalross'],[321,'Feuer','Dampfmolch','Geysirechse','Vulkanwaran'],[324,'Natur','Kokolino','Palmaffe','Kokoskönig']];
for(const[k,el,...n]of NEU)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
for(const i of[1213,1214])SP[i]={...SP[212],id:i};
Object.assign(KIT,{
300:{r:'Beschützer',l:['Harte Schale','Angriffe auf alle richten bei deinem Team 15 % weniger an.',{aoe:.15}],a:[
  {n:'Zangenkniff',t:'Schaden, schwächt manchmal',x:'Schaden und 35 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',102],['st','schwach',2,.35]],u:['Chance 65 % statt 35 %',{o:[['dmg',102],['st','schwach',2,.65]]}]},
  {n:'Krustenpanzer',t:'Spott und großer Schild',x:'Zieht 2 Züge alle Angriffe auf sich und bekommt einen großen Schild.',cd:3,tg:'self',o:[['st','spott',2,1,'s'],['shield',28,'s']],u:['Schild 38 % statt 28 %',{o:[['st','spott',2,1,'s'],['shield',38,'s']]}]},
  {n:'Schalenbruch',t:'Schild wird zu Schaden',x:'Schaden. Der eigene Schild zerspringt und kommt als Schaden dazu.',cd:3,tg:'foe',o:[['dmg',118,{shd:1.2}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Seitenlauf',t:'Schild und Tempo für alle',x:'Alle bekommen einen kleinen Schild und Tempo +18.',cd:4,tg:'allies',o:[['shield',15,'a'],['tempo',18,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
303:{r:'Angreifer',l:['Aufwind','Das Team beginnt mit Tempo +18.',{start:18}],a:[
  {n:'Sturzflug',t:'Stark gegen Nasse',x:'Schaden, 30 % mehr gegen nasse Ziele. Der Blitz springt auf alle Nassen über.',cd:0,tg:'foe',o:[['dmg',102,{per:['nass',.3]}]],u:['50 % statt 30 %',{o:[['dmg',102,{per:['nass',.5]}]]}]},
  {n:'Funkenfedern',t:'3 zufällige Treffer',x:'Drei Federn treffen zufällige Gegner und senken ihr Tempo um 8.',cd:3,tg:'rnd',n3:3,o:[['dmg',74],['tempo',-8,'t']],u:['4 Federn statt 3',{n3:4}]},
  {n:'Gewitterfront',t:'Trifft alle Gegner',x:'Blitze treffen alle Gegner.',cd:5,tg:'foes',o:[['dmg',92]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Auge des Sturms',t:'Eile und Fokus für sich',x:'Gibt sich 3 Züge Eile, Fokus und Tempo +55.',cd:4,tg:'self',o:[['st','eile',3,1,'s'],['st','fokus',2,1,'s'],['tempo',55,'s']],u:['Dazu Stärke',{o:[['st','eile',3,1,'s'],['st','fokus',2,1,'s'],['st','stark',2,1,'s'],['tempo',55,'s']]}]}]},
306:{r:'Unterstützer',l:['Nasse Pfoten','Gegner beginnen nass. Nass hält einen Zug länger.',{nst:1}],a:[
  {n:'Wasserklatscher',t:'Schaden, macht nass',x:'Schaden und macht das Ziel 2 Züge nass.',cd:0,tg:'foe',o:[['dmg',102],['st','nass',2,1]],u:['Senkt dazu Tempo um 10',{o:[['dmg',102],['st','nass',2,1],['tempo',-10,'t']]}]},
  {n:'Regentanz',t:'Alle nass, Team schneller',x:'Macht alle Gegner 2 Züge nass. Dein Team bekommt Tempo +24.',cd:4,tg:'foes',o:[['dmg',58],['st','nass',2,1],['tempo',24,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Wellenritt',t:'Treibt eine Kreatur an',x:'Eine Kreatur bekommt Tempo +75 und 2 Züge Stärke.',cd:4,tg:'ally',o:[['tempo',75,'t'],['st','stark',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Flussgeist',t:'Verkürzt Pausen im Team',x:'Alle Pausen im Team werden 1 Zug kürzer, dazu heilt es alle um 12 %.',cd:4,tg:'allies',o:[['cd',-1,'a'],['heal',12,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
309:{r:'Heiler',l:['Perlmutt','Heilung über das volle Leben hinaus wird zu einem Schild.',{over:.7}],a:[
  {n:'Perlenschuss',t:'Schaden, kleiner Schild',x:'Schaden. Die schwächste Kreatur bekommt einen kleinen Schild.',cd:0,tg:'foe',o:[['dmg',92],['shield',8,'w']],u:['Heilt sie dazu um 5 %',{o:[['dmg',92],['shield',8,'w'],['heal',5,'w']]}]},
  {n:'Perlenregen',t:'Heilt und schützt alle',x:'Heilt alle um 12 % und gibt jedem einen kleinen Schild.',cd:4,tg:'allies',o:[['heal',12,'a'],['shield',9,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Schimmerhülle',t:'Reinigt und schützt eine Kreatur',x:'Entfernt alle schlechten Effekte, dazu ein Schild und 3 Züge Regeneration.',cd:3,tg:'ally',o:[['clean',9,'t'],['shield',22,'t'],['st','regen',3,1]],u:['Dazu Tempo +20',{o:[['clean',9,'t'],['shield',22,'t'],['st','regen',3,1],['tempo',20,'t']]}]},
  {n:'Gezeitenlied',t:'Alle heilen über Zeit',x:'Das ganze Team bekommt 3 Züge Regeneration und 1 Zug Eile.',cd:6,tg:'allies',o:[['st','regen',3,1,'a'],['st','eile',1,1,'a']],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]},
312:{r:'Störer',l:['Trübes Wasser','Gegner richten 8 % weniger Schaden an.',{weak:.08}],a:[
  {n:'Tentakelhieb',t:'Schaden, schwächt oft',x:'Schaden und 50 % Chance auf Schwäche für 2 Züge.',cd:0,tg:'foe',o:[['dmg',100],['st','schwach',2,.5]],u:['Chance 90 % statt 50 %',{o:[['dmg',100],['st','schwach',2,.9]]}]},
  {n:'Tintenwolke',t:'Macht alle schutzlos',x:'Trifft alle Gegner leicht. Sie sind 2 Züge schutzlos.',cd:4,tg:'foes',o:[['dmg',52],['st','schutzlos',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Umklammern',t:'Hält fest, betäubt oft',x:'Schaden, senkt Tempo um 30 und betäubt mit 55 % Chance für einen Zug.',cd:4,tg:'foe',o:[['dmg',118],['tempo',-30,'t'],['st','stun',1,.55]],u:['Chance 80 % statt 55 %',{o:[['dmg',118],['tempo',-30,'t'],['st','stun',1,.8]]}]},
  {n:'Raubgriff',t:'Nimmt Stärkungen, wird stark',x:'Entfernt gute Effekte des Ziels, macht Schaden und gibt sich 2 Züge Stärke.',cd:4,tg:'foe',o:[['strip','t'],['dmg',122],['st','stark',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
315:{r:'Beschützer',l:['Stachelkleid','Dein Team wirft 10 % des Schadens zurück.',{thorn:.1}],a:[
  {n:'Stachelstoß',t:'Schaden und Gift',x:'Schaden und Gift für 3 Züge.',cd:0,tg:'foe',o:[['dmg',72],['st','gift',3,1]],u:['Gift hält 4 Züge',{o:[['dmg',72],['st','gift',4,1]]}]},
  {n:'Aufblasen',t:'Spott, Konter, Schild',x:'2 Züge Spott und Konter, dazu ein Schild.',cd:4,tg:'self',o:[['st','spott',2,1,'s'],['st','konter',2,1,'s'],['shield',20,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Stachelplatzer',t:'Alle Gegner, Gift',x:'Stacheln treffen alle Gegner und vergiften sie für 3 Züge.',cd:4,tg:'foes',o:[['dmg',62],['st','gift',3,1]],u:['Legt Gift doppelt',{o:[['dmg',62],['st','gift',3,1],['st','gift',3,1]]}]},
  {n:'Giftbad',t:'Dreifaches Gift',x:'Leichter Schaden und dreifaches Gift für 3 Züge.',cd:4,tg:'foe',o:[['dmg',45],['st','gift',3,1],['st','gift',3,1],['st','gift',3,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]}]},
318:{r:'Angreifer',l:['Dickes Fell','Das Team hat 8 % mehr Leben und wehrt manchmal Effekte ab.',{hp:.08}],a:[
  {n:'Schneeball',t:'Schaden, oft Frost',x:'Schaden und 50 % Chance auf Frost für 2 Züge.',cd:0,tg:'foe',o:[['dmg',98],['st','frost',2,.5]],u:['Chance 85 % statt 50 %',{o:[['dmg',98],['st','frost',2,.85]]}]},
  {n:'Eisbrecher',t:'Zersplittert Frost',x:'Schwerer Schaden. Frost zersplittert, richtet 40 % mehr an und trifft die Nachbarn.',cd:3,tg:'foe',o:[['dmg',152,{split:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:2}]},
  {n:'Rutschpartie',t:'Alle Gegner langsamer',x:'Rutscht durch alle Gegner und senkt ihr Tempo um 15.',cd:4,tg:'foes',o:[['dmg',76],['tempo',-15,'t']],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Polarnacht',t:'Frost auf alle, selbst stark',x:'Alle Gegner bekommen 2 Züge Frost. Er selbst wird stark.',cd:5,tg:'foes',o:[['st','frost',2,1],['dmg',45],['st','stark',2,1,'s']],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
321:{r:'Unterstützer',l:['Hitzeschub','Das Team richtet 10 % mehr Schaden an.',{atk:.1}],a:[
  {n:'Dampfstrahl',t:'Schaden, macht oft schutzlos',x:'Schaden und 40 % Chance, das Ziel 2 Züge schutzlos zu machen.',cd:0,tg:'foe',o:[['dmg',105],['st','schutzlos',2,.4]],u:['Chance 70 % statt 40 %',{o:[['dmg',105],['st','schutzlos',2,.7]]}]},
  {n:'Überhitzen',t:'Stärke und Tempo',x:'Eine Kreatur wird 2 Züge stark und bekommt Tempo +35.',cd:3,tg:'ally',o:[['st','stark',2,1],['tempo',35,'t']],u:['Dazu Fokus',{o:[['st','stark',2,1],['st','fokus',2,1],['tempo',35,'t']]}]},
  {n:'Geysir',t:'Alle Gegner, danach nass',x:'Heißes Wasser trifft alle Gegner. Sie sind danach 2 Züge nass.',cd:4,tg:'foes',o:[['dmg',90],['st','nass',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}]},
  {n:'Kesselknall',t:'Sprengt Brand bei allen',x:'Trifft alle Gegner und sprengt jeden Brand für je 35 % mehr Schaden.',cd:5,tg:'foes',o:[['dmg',104,{det:.35}]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]}]},
324:{r:'Störer',l:['Nur Unfug','Die starken Fähigkeiten der Gegner sind am Anfang noch nicht bereit.',{cdp:1}],a:[
  {n:'Kokoswurf',t:'Schaden, senkt Tempo',x:'Schaden und senkt das Tempo des Ziels um 14.',cd:0,tg:'foe',o:[['dmg',92],['tempo',-14,'t']],u:['Dazu 25 % Chance auf Betäubung',{o:[['dmg',92],['tempo',-14,'t'],['st','stun',1,.25]]}]},
  {n:'Schabernack',t:'Verlängert Pausen',x:'Schaden. Die starken Fähigkeiten des Ziels brauchen 2 Züge länger.',cd:3,tg:'foe',o:[['dmg',96],['cd',2,'t']],u:['3 Züge statt 2',{o:[['dmg',96],['cd',3,'t']]}]},
  {n:'Bananenschalen',t:'Alle rutschen aus',x:'Senkt das Tempo aller Gegner um 22, mit 25 % Chance betäubt.',cd:5,tg:'foes',o:[['dmg',48],['tempo',-22,'t'],['st','stun',1,.25]],u:['Abklingzeit 1 Zug kürzer',{cd:4}]},
  {n:'Zugabe!',t:'Eine Kreatur ist sofort dran',x:'Eine andere Kreatur ist sofort dran und bekommt Fokus.',cd:6,tg:'ally',o:[['tempo',100,'t'],['st','fokus',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:5}]}]}
});
KIDS.push(...NEU.map(q=>q[0]));const LEGK=[212],ALLE=[...KIDS,...LEGK];
// ===== Lehrattacken: el = Elemente, die sie lernen können (oder Rollen) =====
const LE={
guss:{n:'Wasserguss',t:'Macht alle nass',x:'Leichter Schaden an allen Gegnern, sie sind 2 Züge nass.',cd:4,tg:'foes',o:[['dmg',55],['st','nass',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Wasser','Eis','Natur','Licht']},
funken:{n:'Funkenflug',t:'Doppelter Brand',x:'Leichter Schaden und zweifacher Brand für 2 Züge.',cd:3,tg:'foe',o:[['dmg',50],['st','brand',2,1],['st','brand',2,1]],u:['Brand hält 3 Züge',{o:[['dmg',50],['st','brand',3,1],['st','brand',3,1]]}],w:['Feuer','Licht','Schatten','Blitz']},
boe:{n:'Windstoß',t:'Tempo stehlen',x:'Schaden, senkt das Tempo des Ziels um 25 und gibt sich selbst 25.',cd:3,tg:'foe',o:[['dmg',72],['tempo',-25,'t'],['tempo',25,'s']],u:['30 statt 25',{o:[['dmg',72],['tempo',-30,'t'],['tempo',30,'s']]}],w:['Blitz','Natur','Licht','Eis','Schatten']},
huelle:{n:'Schutzhülle',t:'Schild für eine Kreatur',x:'Eine Kreatur bekommt einen Schild.',cd:3,tg:'ally',o:[['shield',24,'t']],u:['Schild 32 % statt 24 %',{o:[['shield',32,'t']]}],w:['Wasser','Natur','Licht','Eis','Feuer','Blitz','Schatten']},
mut:{n:'Ermutigen',t:'Stärke für eine Kreatur',x:'Eine Kreatur wird 2 Züge stark.',cd:3,tg:'ally',o:[['st','stark',2,1]],u:['Dazu Tempo +20',{o:[['st','stark',2,1],['tempo',20,'t']]}],w:['Feuer','Natur','Licht','Wasser']},
dunst:{n:'Giftdunst',t:'Gift auf alle',x:'Alle Gegner werden für 3 Züge vergiftet.',cd:4,tg:'foes',o:[['dmg',28],['st','gift',3,1]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Natur','Schatten','Wasser']},
spitzen:{n:'Eisspitzen',t:'Schaden und Frost',x:'Schaden und Frost für 2 Züge.',cd:3,tg:'foe',o:[['dmg',85],['st','frost',2,1]],u:['Abklingzeit 1 Zug kürzer',{cd:2}],w:['Eis','Wasser','Schatten','Licht']},
laeutern:{n:'Läutern',t:'Reinigt und heilt',x:'Entfernt zwei schlechte Effekte einer Kreatur und heilt sie um 14 %.',cd:3,tg:'ally',o:[['clean',2,'t'],['heal',14,'t']],u:['Heilt 20 % statt 14 %',{o:[['clean',2,'t'],['heal',20,'t']]}],w:['Licht','Wasser','Natur','Eis']},
reizen:{n:'Reizen',t:'Spott und Schild',x:'Zieht 1 Zug alle Angriffe auf sich und bekommt einen Schild.',cd:4,tg:'self',o:[['st','spott',1,1,'s'],['shield',16,'s']],u:['Spott hält 2 Züge',{o:[['st','spott',2,1,'s'],['shield',16,'s']]}],w:['Natur','Wasser','Feuer','Eis','Blitz']},
wucht:{n:'Wuchtschlag',t:'Zersplittert Frost',x:'Schwerer Schaden. Frost zersplittert und trifft auch die Nachbarn.',cd:4,tg:'foe',o:[['dmg',138,{split:1}]],u:['Abklingzeit 1 Zug kürzer',{cd:3}],w:['Natur','Eis','Feuer','Blitz','Wasser']},
saugen:{n:'Lebensraub',t:'Schaden, heilt sich',x:'Schaden und heilt sich um 14 %.',cd:3,tg:'foe',o:[['dmg',95],['heal',14,'s']],u:['Heilt 20 % statt 14 %',{o:[['dmg',95],['heal',20,'s']]}],w:['Schatten','Natur','Feuer','Blitz']},
sammeln:{n:'Kraft sammeln',t:'Fokus und Tempo für sich',x:'Gibt sich Fokus und Tempo +45.',cd:4,tg:'self',o:[['st','fokus',2,1,'s'],['tempo',45,'s']],u:['Tempo +60 statt +45',{o:[['st','fokus',2,1,'s'],['tempo',60,'s']]}],w:['Blitz','Feuer','Schatten','Eis','Licht']}};
for(const k in LE)LE[k].le=k;
const kannL=(k,id)=>!KIT[k].leg&&LE[id].w.includes(elOf(k));
// ===== Kombinationen =====
const KOMB={'Überschlag':['Blitz trifft ein nasses Ziel','Der Blitz springt auf alle nassen Gegner über.'],Zersplittern:['Schwerer Schlag auf ein Ziel mit Frost','Mehr Schaden, die Splitter treffen auch die Nachbarn.'],Brandsprengung:['Eine Attacke, die Brand sprengt','Jeder Brand gibt mehr Schaden.'],Giftausbruch:['Eine Attacke, die Gift platzen lässt','Jedes Gift gibt mehr Schaden.'],Schildbruch:['Der eigene Schild zerspringt','Der Schild wird zu Schaden.'],Dampf:['Feuer trifft ein nasses Ziel','Das Ziel wird geschwächt.',1],Schockfrost:['Frost trifft ein nasses Ziel','Das Ziel verliert sofort Tempo.',1],Verpuffung:['Feuer trifft dreifaches Gift','Das Gift explodiert und trifft auch die Nachbarn.',1]};
// Welche Kombination eine Attacke gerade auslösen würde
const reif=(f,u,A,T)=>{const d=A.o.find(x=>x[0]==='dmg');if(!d){return''}const o=d[2]||{};for(const t of T){if(f.has(t,'hall'))return'Resonanz';if(u.el==='Feuer'&&f.has(t,'rost'))return'Schmelzguss';if(u.el==='Zeit'&&(f.has(t,'brand')||f.has(t,'gift')))return'Zeitraffer';if(u.el==='Blitz'&&f.has(t,'nass'))return'Überschlag';if(o.split&&f.has(t,'frost'))return'Zersplittern';if(o.det&&f.has(t,'brand'))return'Brandsprengung';if(o.burst&&f.has(t,'gift'))return'Giftausbruch';if(o.per&&f.has(t,o.per[0])>1)return'Mehr Schaden';if(o.sure&&o.sure.some(k=>f.has(t,k)))return'Volltreffer';if(o.ex&&t.hp<t.max*o.ex)return'Doppelt'}if(o.shd&&u.sh)return'Schildbruch';for(const x of A.o)if(x[0]==='if'&&T.some(t=>f.has(t,x[1])))return'Betäubung';return''};
// Was im Team zusammenpasst: [Vorbereiter, Attacke, Auslöser, Attacke, Wirkung]
const passt=T=>{const L=[],G={brand:[],nass:[],frost:[],gift:[],schild:[]};for(const c of T)for(const r of lad(c)){const A=atkOf(c.k,r);for(const x of A.o){if(x[0]==='st'&&G[x[1]]&&x[4]!=='s')G[x[1]].push([c,A]);if(x[0]==='shield')G.schild.push([c,A,x[2]])}}
  for(const c of T)for(const r of lad(c)){const A=atkOf(c.k,r),d=A.o.find(x=>x[0]==='dmg'),o=d&&d[2]||{},want=[];if(d&&elOf(c.k)==='Blitz')want.push(['nass','Überschlag']);if(o.split)want.push(['frost','Zersplittern']);if(o.det)want.push(['brand','Brandsprengung']);if(o.burst||o.per&&o.per[0]==='gift')want.push(['gift','Giftausbruch']);if(o.sure)for(const k of o.sure)if(G[k])want.push([k,'Volltreffer']);if(A.o.some(x=>x[0]==='if'))want.push(['frost','Betäubung']);
    for(const[k,n]of want){const g=G[k].find(g=>g[0]!==c)||G[k].find(g=>g[1]!==A);if(g&&!L.some(q=>q[4]===n&&q[2]===c))L.push([g[0],g[1],c,A,n])}if(o.shd){const g=G.schild.find(g=>g[0]===c||g[2]==='a'||g[2]==='t');if(g)L.push([g[0],g[1],c,A,'Schildbruch'])}}return L};
// ===== Kapitel =====
const Q4={s:[1,2,3],a:[2,2,2,2]},Z=(k,l,o)=>{const q=Math.max(0,l-15),g=Math.min(4,2+(q/4.5|0)),t=Math.min(2,1+(q/6|0));return E(k,l,{g:{kralle:g,panzer:g,feder:Math.min(4,1+(q/4|0))},a:[t,t,t,1],star:Math.min(1,q/7|0),t:{atk:q>>1,hp:q>>1},...o})};
const K2=[
{n:'Ankunft am Strand',d:'Kleine Krabben verteidigen ihren Sand.',tip:'Bei Flut werden alle nass. Dann springen Blitze über.',w:[[Z(300,16),Z(51,15)],[Z(300,17),Z(306,16)]],c:300,t:30,le:'guss',o:10},
{n:'Plantschbucht',d:'Der Otter macht dein Team nass.',tip:'Nass allein tut nichts. Erst ein Blitz macht es gefährlich.',w:[[Z(306,17),Z(300,17)],[Z(306,17),Z(63,17),Z(30,16)]],c:306,t:34,o:12},
{n:'Palmenhain',d:'Aus den Palmen fliegen Kokosnüsse.',tip:'Der Affe verlängert deine Pausen. Heb dir nichts zu lange auf.',w:[[Z(324,18),Z(51,17)],[Z(324,18),Z(177,17),Z(42,18)]],t:34,ei:1,le:'boe',o:11},
{n:'Möwenklippe',d:'Schnelle Segler im Gewitterwind.',tip:'Reinige Nässe, bevor der Blitz einschlägt.',w:[[Z(303,18),Z(306,17)],[Z(303,18),Z(306,17),Z(303,17)]],c:303,t:32,o:13},
{n:'Der Strandwächter',d:'Halte 14 eigene Züge durch. Er ist zu stark, um ihn zu besiegen.',tip:'Hier zählt nur, dass jemand übrig bleibt. Beschützer und Heiler!',w:[[Z(300,23,{boss:4.2}),Z(300,18),Z(312,18)]],t:14,halt:14,b:1,le:'reizen',o:10,sp:'Durchhalten'},
{n:'Gezeitenbecken',d:'Zwischen den Becken lauert Tinte.',tip:'Schutzlos? Dann schütze dich mit Schilden, bis es vorbei ist.',w:[[Z(312,20),Z(300,20)],[Z(312,21),Z(315,21),Z(306,21)]],t:36,le:'wucht',o:12},
{n:'Tintengrotte',d:'Dunkel, eng und voller Arme.',tip:'Der Krake nimmt dir Stärkungen weg. Setz sie erst danach ein.',w:[[Z(312,21),Z(168,21)],[Z(312,22),Z(162,21),Z(168,22)]],c:312,t:38,o:14},
{n:'Seltsame Freunde',d:'Hier kämpfst du mit einem fremden Team.',tip:'Erst nass machen, dann der Blitz. So trifft er alle.',w:[[Z(300,19),Z(24,19),Z(312,19)],[Z(24,20),Z(300,20),Z(306,19)]],t:26,team:[[306,21],[303,21],[162,21]],le:'funken',o:11,sp:'Festes Team'},
{n:'Stachelriff',d:'Wer zuschlägt, sticht sich.',tip:'Gegen Stacheln hilft Gift oder Brand statt vieler kleiner Schläge.',w:[[Z(315,22),Z(300,22)],[Z(315,23),Z(309,22),Z(315,22)]],c:315,t:40,o:12},
{n:'Kapitän Rostschere',d:'Zwischenboss. Sein Schild wird zu Schaden.',tip:'Brich seinen Schild, bevor er ihn auf dich wirft.',w:[[Z(306,21),Z(315,21)],[Z(300,23,{boss:2.7}),Z(309,21),Z(303,21)]],t:50,b:1,le:'mut',o:15,ei:1},
{n:'Das alte Wrack',d:'Vespers Glaskugeln liegen überall.',tip:'Betäubung lässt sich mit Abwehr am Gefieder verhindern.',w:[[Z(312,22),Z(72,22)],[Z(168,22),Z(312,22),Z(84,22)]],t:38,o:15,le:'dunst'},
{n:'Kalte Strömung',d:'Eis treibt in die Bucht.',tip:'Frost auf nassen Zielen bremst sofort.',w:[[Z(318,22),Z(306,22)],[Z(318,23),Z(84,22),Z(30,22)]],c:318,t:36,o:16},
{n:'Perlengarten',d:'Hier schläft das Perlchen.',tip:'Heilung wird bei ihm zu Schild. Verhindere sie mit Heilsperre.',w:[[Z(309,24),Z(315,24)],[Z(309,25),Z(24,24),Z(318,25)]],t:42,ei:2,o:17},
{n:'Dampfende Felsen',d:'Heiße Quellen am Meer.',tip:'Feuer trocknet Nasse und schwächt sie dabei.',w:[[Z(321,24),Z(18,24)],[Z(321,25),Z(0,25),Z(306,24)]],c:321,t:38,o:18},
{n:'Schachzug der Muscheln',d:'Besiege alle in höchstens 16 eigenen Zügen.',tip:'Keine Zeit für Schilde. Such die richtige Kombination.',w:[[Z(300,21),Z(315,21),Z(309,21)]],t:16,frist:16,le:'saugen',o:17,sp:'Rätsel',b:1},
{n:'Leuchtturm bei Nacht',d:'Das Licht lockt die Schatten an.',tip:'Licht und Schatten treffen sich gegenseitig hart.',w:[[Z(162,25),Z(168,25)],[Z(303,26),Z(162,25),Z(168,26)]],t:40,o:19},
{n:'Sturmflut',d:'Das Wasser steigt.',tip:'Bei Flut sind Wasser-Monster schneller, Feuer langsamer.',w:[[Z(306,25),Z(303,25)],[Z(306,25),Z(303,25),Z(300,25)]],t:38,le:'sammeln',o:13},
{n:'Vespers Sammlung',d:'Sie lässt ihre gefangenen Monster kämpfen.',tip:'Drei Wellen. Spare Kraft und Leben.',w:[[Z(18,25),Z(51,25)],[Z(84,25),Z(63,25),Z(42,25)],[Z(177,26),Z(168,26),Z(162,26)]],t:56,o:15,ei:1},
{n:'Vor dem Perlenthron',d:'Die Garde des Meeres.',tip:'Die Garde schützt sich gegenseitig. Triff alle zugleich.',w:[[Z(300,26),Z(309,26),Z(315,26)],[Z(318,27),Z(309,26),Z(300,26)]],t:52,o:17},
{n:'Morgana der Tiefe',d:'Die große Abgrundkrake. Bei Flut wird sie schneller.',tip:'Heb dir starke Fähigkeiten für die Ebbe auf. Unter halbem Leben wird sie wütend.',w:[[Z(312,26),Z(306,26),Z(309,26)],[Z(312,29,{boss:3.1,batk:1.12,fl:1,...Q4}),Z(309,27),Z(315,27)]],t:64,b:2,o:14,ei:2}];
K2.forEach((L,j)=>{L.kap=2;L.regel='flut';const f=1.055**j;L.r=L.b===2?{muenze:9000,erz:2000,wissen:220}:{muenze:Math.round((1150+j*70)*f*(L.b?1.6:1)),erz:Math.round((230+j*16)*f*(L.b?1.6:1)),wissen:Math.round((22+j*2)*(L.b?1.7:1))}});
LV.forEach(L=>L.kap=1);LV[3].le='huelle';LV[6].le='spitzen';LV[8].le='laeutern';LV.push(...K2);let NL=LV.length;
const KAP=[null,{n:'Smaragdwald',von:0,bis:9},{n:'Perlenküste',von:10,bis:29}];
