'use strict';
// ===== Sternenmonster: Fähigkeiten, Attacken und Ausgleich =====
const STERNK=.3,SMU={"702":1.13,"705":1.19,"708":1.24,"711":1.12,"714":1.24,"717":1.24,"720":0.8,"723":1.24,"726":0.91,"729":1.17,"732":1.05,"735":1.24,"738":1.14,"741":1.23,"744":1.24,"747":0.89,"750":1.24,"753":1.24,"756":1.24,"759":1.13}; // Sternenkraft: jeder dritte Angriff trifft härter
{const d=(p,o)=>o?['dmg',p,o]:['dmg',p],s=(k,n=2,c=1,w)=>w?['st',k,n,c,w]:['st',k,n,c],h=(p,w)=>['heal',p,w],sh=(p,w)=>['shield',p,w],t=(v,w)=>['tempo',v,w],
G=(n,t,x,o,ut,uo)=>({n,t,x,cd:0,tg:'foe',o,u:[ut,{o:uo}]}),A=(n,t,x,cd,tg,o,ex={})=>({n,t,x,cd,tg,o,u:['Abklingzeit 1 Zug kürzer',{cd:cd-1}],...ex}),K_=(r,l,a)=>({r,leg:'sternen',l,a});
Object.assign(KIT,{
702:K_('Angreifer',['Ereignishorizont der Nacht','Dein Team trifft 9 % häufiger voll. Besiegt jemand einen Gegner, bekommen alle Tempo +15.',{crit:.09,kot:15}],[
 G('Sternenriss','Schaden, schneller','Schaden und Tempo +12.',[d(122),t(12,'s')],'Tempo +20 statt +12',[d(122),t(20,'s')]),
 A('Unsichtbarer Sprung','Voll gegen Geschwächte','Schwerer Schaden. Trifft schutzlose oder geschwächte Ziele sicher voll.',3,'foe',[d(142,{sure:['schutzlos','schwach']}),s('schutzlos',2,.6)]),
 A('Sternbild des Jägers','Fünf zufällige Treffer','Fünf Sterne verbinden sich, jeder trifft einen zufälligen Gegner. 35 % Chance auf Schwäche.',4,'rnd',[d(62),s('schwach',2,.35)],{n3:5,u:['Sechs Treffer',{n3:6}]}),
 A('Milchstraßenjagd','Doppelt unter 35 %, noch ein Zug','Riesiger Schaden, doppelt unter 35 % Leben. Besiegt er das Ziel, ist er gleich noch einmal dran.',5,'foe',[d(150,{ex:.35,again:1})])]),
705:K_('Angreifer',['Tausend Facetten','Schilde deines Teams sind 22 % stärker, und es richtet 7 % mehr Schaden an.',{sh:.22,atk:.07}],[
 G('Splitterklaue','Schaden, eigener Schild','Schaden und ein Schild von 9 % des eigenen Lebens.',[d(116),sh(9,'s')],'Schild 14 % statt 9 %',[d(116),sh(14,'s')]),
 A('Kristallpanzer','Schild für alle, Konter','Das Team bekommt einen Schild, Prismarok kontert 2 Züge lang.',4,'allies',[sh(16,'a'),s('konter',2,1,'s')]),
 A('Prismenatem','Alle Gegner, oft Frost','Gebrochenes Licht trifft alle Gegner, 55 % Chance auf Frost.',4,'foes',[d(98),s('frost',2,.55)]),
 A('Lichtbrechung','Wirft den Schild als Strahl','Riesiger Schaden, dazu 70 % des eigenen Schilds. Der Schild ist danach weg.',5,'foe',[d(158,{shd:.7})])]),
708:K_('Heiler',['Nordlicht','Heilung deines Teams wirkt 18 % stärker, alle heilen jeden Zug 2 %.',{heal:.18,reg:.02}],[
 G('Lichtfeder','Schaden, kleine Heilung','Schaden und heilt den Schwächsten um 9 %.',[d(104),h(9,'w')],'Heilt 14 % statt 9 %',[d(104),h(14,'w')]),
 A('Polarschleier','Heilt alle, reinigt','Heilt alle um 16 % und entfernt je einen schlechten Effekt.',4,'allies',[h(16,'a'),['clean',1,'a']]),
 A('Farbenflug','Alle Gegner, heilt das Team','Trifft alle Gegner und heilt das Team um 7 %.',4,'foes',[d(88),h(7,'a')]),
 A('Wiedergeburt','Holt Besiegte zurück','Holt eine besiegte Kreatur mit 60 % Leben zurück. Ist keine da, werden alle geheilt.',6,'allies',[['revive',60],s('regen',2,1,'a')])]),
711:K_('Angreifer',['Hochsommer','Brand wirkt bei allen Gegnern 40 % stärker, dein Team trifft 7 % härter.',{burn:.4,atk:.07}],[
 G('Sonnenpranke','Schaden, oft Brand','Schaden und 65 % Chance auf Brand.',[d(118),s('brand',2,.65)],'Brand immer',[d(118),s('brand',2,1)]),
 A('Protuberanz','Sprengt Brand','Schwerer Schaden, 45 % mehr je Brand auf dem Ziel. Der Brand vergeht.',3,'foe',[d(132,{det:.45})]),
 A('Königsbrüllen','Team stark, Gegner schwach','Das Team ist 2 Züge stark, alle Gegner haben 60 % Chance auf Schwäche.',4,'foes',[d(40),s('schwach',2,.6),s('stark',2,1,'a')]),
 A('Zenit','Alle Gegner, viel Brand','Die Sonne steht über dem Kampfplatz. Schwerer Schaden an allen und 2 Züge Brand.',5,'foes',[d(118),s('brand',2,1)])]),
714:K_('Unterstützer',['Vollmond','Dein Team beginnt mit Tempo +22 und hat 6 % mehr Leben.',{start:22,hp:.06}],[
 G('Mondsplitter','Schaden, Freund schneller','Schaden, der stärkste Freund bekommt Tempo +12.',[d(106),t(12,'f')],'Tempo +20 statt +12',[d(106),t(20,'f')]),
 A('Zunehmender Mond','Alle stark und schnell','Das Team ist 2 Züge stark und bekommt Tempo +18.',4,'allies',[s('stark',2,1,'a'),t(18,'a')]),
 A('Mondbad','Heilt einen stark, Schild','Heilt eine Kreatur um 30 %, dazu ein Schild und Fokus.',3,'ally',[h(30,'t'),sh(14,'t'),s('fokus',2,1)]),
 A('Finsternis','Pausen kürzer, Eile','Der Mond schiebt sich vor die Sonne. Alle Pausen 1 Zug kürzer, 2 Züge Eile.',5,'allies',[['cd',-1,'a'],s('eile',2,1,'a')])]),
717:K_('Heiler',['Stilles Meer','Alle haben 9 % mehr Leben und nehmen 7 % weniger Flächenschaden.',{hp:.09,aoe:.07}],[
 G('Flossenschlag','Schaden, macht nass','Schaden und macht das Ziel 2 Züge nass.',[d(108),s('nass',2,1)],'Dazu heilt sie den Schwächsten um 7 %',[d(108),s('nass',2,1),h(7,'w')]),
 A('Sternenflut','Heilt alle, Regeneration','Heilt alle um 15 % und gibt 2 Züge Regeneration.',4,'allies',[h(15,'a'),s('regen',2,1,'a')]),
 A('Gezeitensog','Alle Gegner: nass, langsamer','Trifft alle Gegner, macht sie nass und nimmt 16 Tempo.',4,'foes',[d(86),s('nass',2,1),t(-16,'t')]),
 A('Tiefe ohne Boden','Großer Schild, reinigt ganz','Das Team bekommt einen großen Schild, alle schlechten Effekte verschwinden.',5,'allies',[sh(26,'a'),['clean',3,'a']])]),
720:K_('Störer',['Sog','Gegner erleiden 8 % mehr Schaden von deinem Team, ihre Pausen beginnen 1 Zug länger.',{atk:.08,cdp:1}],[
 G('Schattenbiss','Schaden, Tempo runter','Schaden und das Ziel verliert 14 Tempo.',[d(112),t(-14,'t')],'22 statt 14 Tempo',[d(112),t(-22,'t')]),
 A('Verschluckt','Raubt gute Effekte','Schaden und stiehlt alle guten Effekte des Ziels.',3,'foe',[['raub'],d(124)]),
 A('Akkretionsscheibe','Alle Gegner: schutzlos','Trifft alle Gegner, 65 % Chance auf schutzlos für 2 Züge.',4,'foes',[d(88),s('schutzlos',2,.65)]),
 A('Schwarzes Loch','Zieht alle hinein','Schwerer Schaden an allen, sie verlieren 24 Tempo und ihre Pausen werden 1 Zug länger.',6,'foes',[d(108),t(-24,'t'),['cd',1,'t']])]),
723:K_('Unterstützer',['Außerhalb der Zeit','Attacken mit Pause sind mit 20 % Chance fast sofort wieder bereit.',{merk:.2}],[
 G('Stundenhorn','Schaden, Tempo raub','Schaden, das Ziel verliert 10 Tempo, Chronoryx bekommt 10.',[d(108),t(-10,'t'),t(10,'s')],'Je 16 statt 10',[d(108),t(-16,'t'),t(16,'s')]),
 A('Vorspulen','Ein Freund ist fast sofort dran','Ein Freund bekommt Tempo +60 und Fokus.',3,'ally',[t(60,'t'),s('fokus',2,1)]),
 A('Rücklauf','Heilt alle, Pausen kürzer','Heilt alle um 11 %, ihre Pausen werden 1 Zug kürzer.',5,'allies',[h(11,'a'),['cd',-1,'a']]),
 A('Letzte Stunde','Alle Gegner, betäubt oft','Trifft alle Gegner, 45 % Chance auf Betäubung.',6,'foes',[d(94),s('stun',1,.45)])]),
726:K_('Angreifer',['Gewitterfront','Dein Team ist 12 % schneller und trifft 5 % häufiger voll.',{spd:.12,crit:.05}],[
 G('Funkenbiss','Schaden, macht oft nass','Schaden und 60 % Chance auf nass. Nasse Ziele schlägt Blitz über.',[d(116),s('nass',1,.6)],'Dazu Tempo +10',[d(116),s('nass',1,.6),t(10,'s')]),
 A('Himmelstrommeln','Team schneller, Eile','Das Team bekommt Tempo +20 und 2 Züge Eile.',4,'allies',[t(20,'a'),s('eile',2,1,'a')]),
 A('Kettenblitz','Sechs zufällige Blitze','Sechs Blitze auf zufällige Gegner.',4,'rnd',[d(58)],{n3:6,u:['Sieben Blitze',{n3:7}]}),
 A('Jahrhundertsturm','Alle Gegner, betäubt manchmal','Schwerer Schaden an allen, 35 % Chance auf Betäubung.',5,'foes',[d(116),s('stun',1,.35)])]),
729:K_('Beschützer',['Schwerkraft','Dein Team hat 10 % mehr Leben und erleidet durch einzelne Angriffe 8 % weniger Schaden.',{hp:.1,einz:.08}],[
 G('Bergtritt','Schaden, eigener Schild','Schaden und ein Schild von 11 % des eigenen Lebens.',[d(100),sh(11,'s')],'Schild 16 % statt 11 %',[d(100),sh(16,'s')]),
 A('Planetenschild','Spott, Schild für alle','Zieht 2 Züge alle Angriffe auf sich, das Team bekommt einen Schild.',4,'allies',[s('spott',2,1,'s'),sh(17,'a')]),
 A('Ringe','Alle Gegner, langsamer','Die Ringe kreisen über den Kampfplatz. Schaden an allen und Tempo −18.',4,'foes',[d(84),t(-18,'t')]),
 A('Neue Welt','Heilt alle, Regeneration','Heilt alle um 13 % und gibt 3 Züge Regeneration.',5,'allies',[h(13,'a'),s('regen',3,1,'a')])]),
732:K_('Angreifer',['Schweif','Dein Team hat 14 % Chance, nach einer Attacke gleich noch einmal dran zu sein.',{wdh:.14}],[
 G('Kometenkick','Schaden, viel schneller','Schaden und Tempo +18.',[d(110),t(18,'s')],'Tempo +26 statt +18',[d(110),t(26,'s')]),
 A('Lichtsprung','Mehr gegen volles Leben','Schwerer Schaden. Trifft Ziele mit vollem Leben sicher voll.',3,'foe',[d(132,{voll:1})]),
 A('Meteorschauer','Sieben zufällige Treffer','Sieben kleine Meteore auf zufällige Gegner, 25 % Chance auf Brand.',4,'rnd',[d(50),s('brand',2,.25)],{n3:7,u:['Acht Treffer',{n3:8}]}),
 A('Einschlag','Riesiger Schaden, sofort weiter','Riesiger Schaden. Danach bekommt Kometa Tempo +45.',5,'foe',[d(168),t(45,'s')])]),
735:K_('Unterstützer',['Drittes Auge','Dein Team trifft 8 % häufiger voll, Volltreffer richten 20 % mehr an.',{crit:.08,cdmg:.31}],[
 G('Durchschauen','Schaden, oft schutzlos','Schaden und 45 % Chance auf schutzlos.',[d(118),s('schutzlos',2,.45)],'Chance 70 % statt 45 %',[d(118),s('schutzlos',2,.7)]),
 A('Weissagung','Fokus für alle, reinigt','Das Team hat Fokus und trifft beim nächsten Angriff sicher voll. Entfernt je einen schlechten Effekt.',4,'allies',[s('fokus',2,1,'a'),['clean',1,'a']]),
 A('Blick der Ewigkeit','Verlängert Pausen','Schaden, die Pausen des Ziels werden 2 Züge länger, dazu Schwäche.',4,'foe',[d(140),['cd',2,'t'],s('schwach',2)]),
 A('Sternenkarte','Team stark, Regeneration','Das Team ist 2 Züge stark, heilt 12 % und regeneriert.',5,'allies',[s('stark',2,1,'a'),h(12,'a'),s('regen',2,1,'a')])]),
738:K_('Heiler',['Sechs Schwingen','Wer unter ein Drittel seines Lebens fällt, wird einmal um 20 % geheilt. Alle haben 5 % mehr Leben.',{rett:.2,hp:.05}],[
 G('Lichtlanze','Schaden, kleine Heilung','Schaden und heilt den Schwächsten um 10 %.',[d(98),h(10,'w')],'Heilt 15 % statt 10 %',[d(98),h(15,'w')]),
 A('Umarmung','Heilt einen sehr stark','Heilt eine Kreatur um 42 % und gibt ihr einen Schild.',3,'ally',[h(42,'t'),sh(12,'t')]),
 A('Morgengebet','Heilt alle, Schild','Heilt alle um 14 %, dazu ein kleiner Schild.',4,'allies',[h(14,'a'),sh(9,'a')]),
 A('Urteil des Lichts','Alle Gegner, gute Effekte weg','Entfernt gute Effekte und trifft alle Gegner hart. Heilt das Team um 6 %.',5,'foes',[['strip','t'],d(108),h(6,'a')])]),
741:K_('Beschützer',['Amboss der Sterne','Solange ein Teammitglied über der Hälfte seines Lebens ist, erleidet es 17 % weniger Schaden. Alle haben 7 % mehr Leben.',{dick:.17,hp:.07}],[
 G('Sternenhammer','Schaden, oft Rost','Schaden und 55 % Chance auf Rost.',[d(122),s('rost',2,.55)],'Rost immer',[d(122),s('rost',2,1)]),
 A('Geschlossene Rüstung','Spott, Konter, großer Schild','Zieht 2 Züge alle Angriffe auf sich, kontert und bekommt einen großen Schild.',4,'self',[s('spott',2,1,'s'),s('konter',2,1,'s'),sh(40,'s')]),
 A('Funkenregen','Alle Gegner: Rost und Brand','Trifft alle Gegner, je 55 % Chance auf Rost und Brand.',4,'foes',[d(102),s('rost',2,.55),s('brand',2,.55)]),
 A('Kernschmelze','Riesiger Schaden, Schild fürs Team','Öffnet den Kern: riesiger Schaden an einem Ziel, das Team bekommt einen Schild.',5,'foe',[d(178),sh(15,'a')])]),
744:K_('Störer',['Nebelmeer','Schlechte Effekte wirken mit 10 % höherer Chance nicht auf dein Team, und Gift wirkt 30 % stärker.',{resl:.12,pois:.3}],[
 G('Nesselstrahl','Schaden, oft Gift','Schaden und 75 % Chance auf Gift für 3 Züge.',[d(102),s('gift',3,.75)],'Vergiftet sicher',[d(102),s('gift',3,1)]),
 A('Farbspiel','Alle Gegner: Gift und nass','Leichter Schaden, alle Gegner sind 3 Züge vergiftet und 2 Züge nass.',4,'foes',[d(58),s('gift',3,1),s('nass',2,1)]),
 A('Betörung','Betäubt, dazu Heilsperre','Schaden, 70 % Chance auf Betäubung und 3 Züge Heilsperre.',4,'foe',[d(110),s('stun',1,.7),s('sperre',3)]),
 A('Nebelkollaps','Lässt Gift platzen','Riesiger Schaden. Jedes Gift am Ziel platzt für 40 % mehr Schaden.',4,'foe',[d(130,{burst:.4})])]),
747:K_('Angreifer',['Neun Leben','Fällt Kitsora als Anführer, steht er einmal mit 40 % Leben wieder auf. Das Team trifft 6 % härter.',{asche:.4,atk:.06}],[
 G('Fuchsfeuer','Schaden, oft Brand','Schaden und 60 % Chance auf Brand.',[d(116),s('brand',2,.6)],'Dazu Tempo +10',[d(116),s('brand',2,.6),t(10,'s')]),
 A('Trugbild','Schadet und schützt sich','Schwerer Schaden, Kitsora bekommt einen Schild und 2 Züge Konter.',3,'foe',[d(126),sh(14,'s'),s('konter',2,1,'s')]),
 A('Neun Flammen','Neun zufällige Treffer','Jeder Schweif wirft eine Flamme auf zufällige Gegner.',5,'rnd',[d(44),s('brand',1,.25)],{n3:9,u:['Zehn Treffer',{n3:10}]}),
 A('Fest der Lichter','Alle Gegner, Team schneller','Schwerer Schaden an allen, das Team bekommt Tempo +15.',5,'foes',[d(112),t(15,'a')])]),
750:K_('Heiler',['Harmonie','Heilung deines Teams entfernt mit 45 % Chance einen schlechten Effekt und wirkt 18 % stärker. Alle haben 7 % mehr Leben.',{hcl:.45,heal:.18,hp:.07}],[
 G('Saitenschlag','Schaden, Nachhall','Schaden und Nachhall für 2 Züge.',[d(118),s('hall',2,1)],'Dazu heilt sie den Schwächsten um 10 %',[d(118),s('hall',2,1),h(10,'w')]),
 A('Akkord','Heilt alle, Eile','Heilt alle um 19 % und gibt 2 Züge Eile.',4,'allies',[h(19,'a'),s('eile',2,1,'a')]),
 A('Duett','Heilt einen stark, stark','Heilt eine Kreatur um 38 %, sie ist 2 Züge stark und bekommt Tempo +20.',3,'ally',[h(38,'t'),s('stark',2,1),t(20,'t')]),
 A('Große Sinfonie','Alle Gegner nachhallend, heilt','Trifft alle Gegner, sie hallen nach. Heilt das Team um 11 %.',5,'foes',[d(122),s('hall',2,1),h(11,'a')])]),
753:K_('Beschützer',['Smaragdpanzer','Schilde deines Teams sind 20 % stärker, zu viel Heilung wird zu Schild.',{sh:.2,over:.6}],[
 G('Sternrolle','Schaden, eigener Schild','Schaden und ein Schild von 10 % des eigenen Lebens.',[d(102),sh(10,'s')],'Schild 15 % statt 10 %',[d(102),sh(15,'s')]),
 A('Unter die Flügel','Spott, heilt alle','Zieht 2 Züge alle Angriffe auf sich und heilt alle um 9 %.',4,'allies',[s('spott',2,1,'s'),h(9,'a')]),
 A('Smaragdbruch','Bricht den Schild auf','Schwerer Schaden, dazu 60 % des eigenen Schilds. Macht das Ziel schutzlos.',4,'foe',[d(112,{shd:.6}),s('schutzlos',2)]),
 A('Junger Stern','Alle Gegner, Schild fürs Team','Wirft den Stern in die Luft. Trifft alle Gegner, das Team bekommt einen Schild.',5,'foes',[d(100),sh(15,'a')])]),
756:K_('Störer',['Ebbe und Flut der Monde','Gegner richten 9 % weniger Schaden an.',{weak:.09}],[
 G('Mondzange','Schaden, oft Schwäche','Schaden und 50 % Chance auf Schwäche.',[d(106),s('schwach',2,.5)],'Chance 80 % statt 50 %',[d(106),s('schwach',2,.8)]),
 A('Klammergriff','Schaden, langsamer, schutzlos','Schwerer Schaden, Tempo −25 und schutzlos.',3,'foe',[d(120),t(-25,'t'),s('schutzlos',2,.8)]),
 A('Springflut','Alle Gegner: nass, gute Effekte weg','Entfernt gute Effekte, trifft alle Gegner und macht sie nass.',4,'foes',[['strip','t'],d(86),s('nass',2,1)]),
 A('Doppelmond','Beide Monde schlagen ein','Riesiger Schaden, 45 % mehr gegen Ziele mit schlechten Effekten.',5,'foe',[d(150,{bad:.45})])]),
759:K_('Angreifer',['Alle Farben','Je verschiedenem Element im Team richtet es 5 % mehr Schaden an. Alle haben 4 % mehr Leben.',{bunt:.05,hp:.04}],[
 G('Regenbogenklaue','Schaden, Nachhall','Schaden und 70 % Chance auf Nachhall.',[d(118),s('hall',2,.7)],'Nachhall immer',[d(118),s('hall',2,1)]),
 A('Himmelslied','Team stark, heilt','Das Team ist 2 Züge stark und heilt 10 %.',4,'allies',[s('stark',2,1,'a'),h(10,'a')]),
 A('Sieben Töne','Sieben zufällige Treffer','Jeder Ton trifft einen zufälligen Gegner, 30 % Chance auf Nachhall.',4,'rnd',[d(54),s('hall',2,.3)],{n3:7,u:['Acht Treffer',{n3:8}]}),
 A('Weltenklang','Alle Gegner, sehr schwer','Der Himmel klingt. Sehr schwerer Schaden an allen, der bei Nachhall noch steigt.',6,'foes',[d(134)])])
});
KIT[744].l[1]='Dein Team wehrt schlechte Effekte mit 12 % Chance ab, und Gift wirkt bei Gegnern 30 % stärker.';
ALLE.push(...STKI)}
{const s0=statsOf;statsOf=c=>{const s=s0(c);if(!istStern(c.k))return s;const q=SMU[Math.floor(c.k/3)*3]||1;return{...s,hp:Math.round(s.hp*1.05*q),atk:Math.round(s.atk*1.04*q),x:{...s.x,drit:(s.x.drit||0)+STERNK}}}}
// ===== Szenen =====
const SP_={ // Farben je Monster: Haupt, zweite, helle
702:[[.45,.35,1],[1,.35,.9],[.6,.95,1]],705:[[.6,.9,1],[.85,.65,1],[1,.8,.95]],708:[[.1,1,.7],[1,.3,.8],[.5,.8,1]],711:[[1,.7,.2],[1,.3,.05],[1,.95,.6]],714:[[.75,.8,1],[1,.8,.95],[1,.92,.65]],717:[[.2,.7,1],[.5,.35,1],[.6,1,1]],720:[[.65,.25,1],[1,.5,.12],[1,.85,.6]],723:[[1,.75,.25],[.15,.9,.75],[1,.95,.75]],726:[[1,.9,.3],[.3,.6,1],[.85,.97,1]],729:[[.3,1,.6],[.3,.6,1],[1,.9,.6]],732:[[.35,.7,1],[1,.9,.3],[1,.6,.9]],735:[[.3,1,.85],[.5,.35,1],[1,.85,.4]],738:[[1,.85,.45],[1,.65,.88],[1,.97,.85]],741:[[1,.6,.2],[1,.25,.05],[1,.9,.6]],744:[[1,.45,.88],[.4,.9,1],[.6,.4,1]],747:[[1,.5,.15],[1,.2,.6],[1,.85,.4]],750:[[1,.45,.75],[.65,.45,1],[1,.85,.5]],753:[[.25,1,.6],[1,.8,.3],[.7,1,.9]],756:[[.2,.9,1],[1,.5,.42],[.8,.7,1]],759:[[1,.4,.8],[.3,.85,1],[1,.85,.4]]},
REGB=[[1,.35,.4],[1,.65,.2],[1,.92,.3],[.35,.95,.5],[.3,.8,1],[.5,.45,1],[1,.4,.9]],
stM=(i=0)=>MC['stm'+i]||(MC['stm'+i]=(()=>{const F=new Fig('x',.05),c=[0xffe08a,0x8ae8ff,0xff8ae0,0xffffff][i];F.bone('g','root',[0,0,0]);zackS(F,'root',[0,0,0],.5,c,lite(c,.4),5);return R.mesh(geoOf(F))})()),
// Sternenring um den Angreifer, bevor es losgeht: daran erkennt man jedes Sternenmonster
auftaktS=(c,P)=>{const q=c.p;flat(2,q.x,q.z,1.9,1.1,P[0],P[2]);flat(0,q.x,q.z,2.3,.7,P[1],P[2]);for(let i=0;i<5;i++)FX.mesh(stM(i%4),.95,(u,t)=>{const a=i*1.257+t*4,r=1.25*(1-u*.35);return{m:M4.trs(q.x+Math.cos(a)*r,.3+u*1.7,q.z+Math.sin(a)*r*.8,t*5,.42*Math.sin(Math.min(1,u*1.3)*3.1)+.001)}});steig(q,P,14)},
sogS=(q,P,n=46,y=1.1,r=2.6,d=.6)=>{for(let i=0;i<n;i++)FX.at(i*.01,()=>{const a=rnd(3.14),b=rnd(1.4);FX.add({c:pick(P),k:i%3?13:10,s0:.08,s1:.3,a0:1,life:d,f:x=>{const u=x.t/x.life,k=1-u;x.x=q.x+Math.cos(a+u*3)*r*k;x.y=y+Math.sin(b)*r*.6*k;x.z=q.z+Math.sin(a+u*3)*r*.7*k}})})},
fallS=(q,P,o={})=>{const d=o.d||.34,a=[q.x+(o.dx??rnd(2.2)),5.2,q.z-1.6+rnd(.8)],e=[q.x+rnd(.2),.6,q.z],at=u=>V3.l(a,e,u*u);FX.mesh(o.m||stM(o.i??0),d,(u,t)=>{const p=at(u);for(let i=0;i<3;i++)FX.add({x:p[0]+rnd(.06),y:p[1]+rnd(.06),z:p[2],c:pick(P),k:13,s0:.36*(o.s||1),s1:.03,a0:.9,life:.34});return{m:M4.trs(p[0],p[1],p[2],t*14,.6*(o.s||1))}},{t:o.t||0});FX.ls.push({f:u=>at(u),c:P[0],a:2.4,d,q:-(o.t||0)})},
novaS=(p,P,s=1)=>{R.post.fl=[Math.min(1,P[2][0]+.2),Math.min(1,P[2][1]+.2),Math.min(1,P[2][2]+.2),.75];for(let k=0;k<4;k++)bill(0,p,(1.4+k*1.3)*s,.9,k%2?P[1]:P[0],P[2],{t:k*.06,gr:.1});for(let k=0;k<3;k++)flat(0,p[0],p[2],(2+k*1.1)*s,.9,P[k%2],P[2],{t:k*.09,gr:.15});puff(p,40,{r:.2,v:4.4*s,c:P,k:13,s:.4*s,s1:.02,l:.9,dr:1.6});FX.shake=Math.max(FX.shake,1.3*s);AU.sfx('crit')},
kuppS=(q,P,k=1)=>{schildF(q,P,1.4,1.15*k);for(let i=0;i<4;i++)FX.mesh(stM(i%4),1.3,(u,t)=>{const a=i*1.571+t*2.4;return{m:M4.trs(q.x+Math.cos(a)*1.05,.75+Math.sin(t*3+i)*.18,q.z+Math.sin(a)*.8,t*4,.32*Math.sin(Math.min(1,u*1.2)*3.1)+.001)}})},
teamS=(c,f)=>{let i=0;for(const u of Bild.u.values())if(u.f.side===c.u.side&&!u.f.dead)f({x:u.P[0],z:u.P[1]},i++)};
// Bauplan der Szenen
const SBAU={
 nah:(P,o={})=>async c=>{auftaktS(c,P);const h=lauf(c,pos_(c,o.p||0),{h:.5,arc:o.arc??.55,ds:.74}),q=c.q;fly(.5,()=>{const x=c.p.x+(c.b.x||0),z=c.p.z+(c.b.z||0);for(let i=0;i<3;i++)FX.add({x:x+rnd(.3),y:.7+(c.b.y||0)+rnd(.3),z:z+rnd(.2),c:pick(P),k:13,s0:.42,s1:.04,a0:.85,life:.42})});await warte(h);for(let k=0;k<3;k++)FXx('sichel',6,.34,()=>bbM(q.x+(k-1)*.26,.95,q.z+.5,1.35,.45,.8-k*.35),P[2],P[k%2],{t:k*.035});if(o.x)o.x(q,P);treff(q,P,{s:1.25,n:26});zackR(q,P,6)},
 fern:(P,o={})=>async c=>{const q=c.q;auftaktS(c,P);stand(c,pos_(c,1),1.5);await warte(.42);const a=maul(c);for(let k=0;k<3;k++)schuss(a,[q.x+rnd(.15),.8+rnd(.15),q.z],.3,k%2?[P[1],P[0],P[2]]:P,{t:k*.07,arc:.25+k*.3,s:.42});await warte(.34);if(o.x)o.x(q,P);treff(q,P,{s:1.25,n:26});zackR(q,P,6)},
 strahl:(P,o={})=>async c=>{const q=c.q;auftaktS(c,P);stand(c,pos_(c,1),2);AU.sfx('cry',c.id);Cam.dimTo=1;Cam.to=[q.x,0,q.z];const a=maul(c);sogS({x:a[0],z:a[2]},P,40,a[1],1.8,.5);await warte(.62);AU.sfx('crit');const e=[q.x,.85,q.z];for(let k=0;k<(o.n||3);k++)for(let i=0;i<4;i++)FXx('linie',8,.62,u=>lnM(V3.l(a,e,i/4),V3.l(a,e,(i+1)/4),(.42-.1*k)*Math.sin(Math.min(1,u*1.6)*3.1)),o.bunt?REGB[(k*2)%7]:P[k%3],P[2]);FX.ls.push({f:u=>V3.l(a,e,.5+.5*Math.sin(u*9)),c:P[0],a:4,d:.6,q:0});await warte(.14);if(o.x)o.x(q,P);novaS([q.x,.85,q.z+.1],P,.75);treff(q,P,{s:1.7,n:36});zackR(q,P,10)},
 eins:(P,o={})=>async c=>{const q=c.q;if(!c.last){auftaktS(c,P);stand(c,pos_(c,1),2.4);Cam.dimTo=.85;await warte(.4)}const i=c.nz=(c.nz||0)+1,Q=o.bunt?[REGB[i%7],REGB[(i+2)%7],[1,1,1]]:P;if(o.blitz){bolt([q.x+rnd(.8),5,q.z-.6],[q.x,.5,q.z],P[i%2],{d:.3,w:.24,n:9,j:.4});AU.sfx('move',{el:'Blitz'});await warte(.09)}else{fallS(q,Q,{d:.2,s:.8,i:i%4});await warte(.2)}treff(q,Q,{s:1,n:14});FX.shake=.45},
 alle:(P,o={})=>async c=>{const z=mitt(c.tg);auftaktS(c,P);stand(c,pos_(c,1),2.3);AU.sfx('cry',c.id);Cam.dimTo=1;for(let i=0;i<90;i++)FX.at(i*.008,()=>{const u=Math.random();FX.add({x:lerp(-4.6,4.6,u),y:3.3+Math.sin(u*6)*.6+rnd(.5),z:z-1+rnd(.6),vy:-.2,c:o.bunt?pick(REGB):pick(P),k:i%3?10:13,s0:rnd(.06,.24),s1:.04,a0:.95,life:1.1})});await warte(.62);for(let r=0;r<2;r++)for(const[i,q]of c.tg.entries())fallS(q,o.bunt?[REGB[(i+r*3)%7],REGB[(i+2)%7],[1,1,1]]:P,{t:i*.07+r*.12,s:1.15,i:(i+r)%4});await warte(.5);for(const q of c.tg){if(o.x)o.x(q,P);treff(q,P,{s:1.35,n:24});flat(2,q.x,q.z,1.7,1.1,P[0],P[2])}novaS([0,.6,z],P,.9)},
 welle:(P,o={})=>async c=>{const z=mitt(c.tg),p=c.p;auftaktS(c,P);stand(c,pos_(c,2),2);Cam.dimTo=.7;await warte(.5);AU.sfx('move',{el:o.el||'Licht'});for(let k=0;k<4;k++)FXx('welle',10,.95,u=>M4.trs(0,.02,lerp(p.z-c.s*-.3,z-c.s*-1.4,u),c.s>0?0:3.14,3.4,(1.5-.2*k)*Math.sin(u*3.14)+.1,1),P[k%2],P[2],{t:k*.09,a:.7});fly(.8,u=>{const Z=lerp(p.z,z,u);for(let i=0;i<7;i++)FX.add({x:rnd(3),y:rnd(.1,1.5),z:Z+rnd(.2),vy:rnd(.4,1.6),c:pick(P),k:i%2?13:10,s0:.22,s1:.03,a0:.95,life:.6})});await warte(.6);for(const q of c.tg){if(o.x)o.x(q,P);treff(q,P,{s:1.15,n:18})}FX.shake=.9},
 segen:(P,o={})=>async c=>{auftaktS(c,P);stand(c,pos_(c,o.p??1),1.9);AU.sfx(o.sh?'place':'heal');Cam.dimTo=.45;await warte(.42);teamS(c,(q,i)=>FX.at(i*.09,()=>{if(o.sh)kuppS(q,P);else{FXx('turm',5,1.1,u=>M4.trs(q.x,0,q.z,u*2,.72,2.7*smooth(clamp(u*4)),.72),P[0],P[2],{a:.7});steig(q,P,20)}flat(1,q.x,q.z,1.35,1.1,P[0],P[2]);licht(q.x,1.2,q.z+.6,P[0],1.8,.8);if(o.x)o.x(q,P)}));await warte(.75)},
 einer:(P,o={})=>async c=>{const q=c.q;auftaktS(c,P);stand(c,pos_(c,1),1.8);AU.sfx('heal');Cam.dimTo=.5;Cam.to=[q.x,0,q.z];await warte(.34);sogS(q,P,34,.9,1.8,.6);await warte(.4);kuppS(q,P,1);FXx('turm',4,1.1,u=>M4.trs(q.x,0,q.z,0,.8,4.5,.8),P[0],P[2]);steig(q,P,26);flat(1,q.x,q.z,1.6,1.2,P[0],P[2]);if(o.x)o.x(q,P);await warte(.3)}
},zackR=(q,P,n)=>{for(let i=0;i<n;i++){const a=i/n*6.283+rnd(.3);FX.mesh(stM(i%4),.6,(u,t)=>({m:M4.trs(q.x+Math.cos(a)*t*2.6,.9+1.8*t-4.4*t*t,q.z+Math.sin(a)*t*1.6,t*9,.42*(1-u)+.001)}))}};
// Große Einzelauftritte
const SGR={
 loch:P=>async c=>{const z=mitt(c.tg),O=[0,1.7,z-.3];auftaktS(c,P);stand(c,pos_(c,1),2.8);AU.sfx('cry',c.id);Cam.dimTo=1.2;await warte(.4);AU.sfx('ko');FX.mesh(orbM(),1.7,u=>({m:M4.trs(...O,0,.75*Math.sin(Math.min(1,u*1.25)*3.1)+.001),t:[0,0,0,1]}));for(let k=0;k<6;k++)bill(0,O,1.1+k*.28,1.5,P[k%3],P[2],{t:k*.05,ry:(1.1+k*.28)*.32,ro:.25});for(let i=0;i<130;i++)FX.at(i*.009,()=>{const a=rnd(3.14),r=rnd(2.6,4.4);FX.add({c:pick(P),k:i%2?13:10,s0:.3,s1:.03,a0:1,life:.8,f:x=>{const u=x.t/x.life,k=(1-u)**1.4;x.x=O[0]+Math.cos(a+u*6)*r*k;x.y=O[1]+Math.sin(a*3)*.5*k;x.z=O[2]+Math.sin(a+u*6)*r*.6*k}})});fly(1.1,()=>{FX.shake=.6});await warte(1.15);novaS(O,P,1.2);for(const q of c.tg)treff(q,P,{s:1.5,n:28})},
 sonne:P=>async c=>{const z=mitt(c.tg),O=[0,3.4,z-.6];auftaktS(c,P);stand(c,pos_(c,1),2.8);AU.sfx('cry',c.id);Cam.dimTo=.9;FX.mesh(orbM(),1.5,(u,t)=>({m:M4.trs(O[0],O[1]-smooth(clamp((u-.7)/.3))*2.2,O[2],t*2,.12+1.15*smooth(clamp(u*1.5))),t:[1,.7,.25,1]}));FX.ls.push({p:O,c:P[0],a:6,d:1.5,q:0});sogS({x:0,z:O[2]},P,90,O[1],3.4,.7);for(let k=0;k<5;k++)bill(17,O,1.8+k*.5,1.2,P[k%2],P[2],{t:.2+k*.08});await warte(1.32);AU.sfx('ko');novaS([0,.9,z],P,1.35);for(const q of c.tg){FXx('turm',4,.9,u=>M4.trs(q.x,0,q.z,u*2,1*(1-u*.4),4.5,1*(1-u*.4)),P[2],P[0]);treff(q,P,{s:1.6,n:30});puff([q.x,.3,q.z],16,{r:.4,v:.8,up:3,c:PLT.feuer,k:10,s:.6,s1:.05,l:.9})}},
 mond:P=>async c=>{const p=c.p,O=[p.x*.4,3.5,p.z];auftaktS(c,P);stand(c,pos_(c,1),2.4);AU.sfx('heal');Cam.dimTo=1.1;FX.mesh(orbM(),1.8,u=>({m:M4.trs(...O,0,.8*Math.sin(Math.min(1,u*1.15)*3.1)+.001),t:[1,.96,.85,1]}));for(let k=0;k<4;k++)bill(0,O,1.3+k*.4,1.5,P[k%3],P[2],{t:k*.1});await warte(.6);teamS(c,(q,i)=>FX.at(i*.1,()=>{FXx('linie',8,.8,u=>lnM(O,[q.x,.4,q.z],.35*Math.sin(u*3.1)),P[2],P[0]);flat(1,q.x,q.z,1.5,1.3,P[0],P[2]);steig(q,P,24);kuppS(q,P,.95)}));await warte(.9)},
 einschlag:(P,m)=>async c=>{const q=c.q;auftaktS(c,P);stand(c,pos_(c,1),2.4);AU.sfx('cry',c.id);Cam.dimTo=1;Cam.to=[q.x,0,q.z];const a=[q.x+2.6*c.s,6.2,q.z-3],e=[q.x,.5,q.z];await warte(.5);AU.sfx('throw');const at=u=>V3.l(a,e,u*u*u);FX.mesh(orbM(),.75,(u,t)=>{const p=at(u);for(let i=0;i<5;i++)FX.add({x:p[0]+rnd(.2),y:p[1]+rnd(.2),z:p[2]+rnd(.2),c:pick(P),k:i%2?10:13,s0:.75,s1:.05,a0:.95,life:.5});return{m:M4.trs(p[0],p[1],p[2],t*8,.5+.25*u),t:[...P[0],1]}});FX.ls.push({f:u=>at(u),c:P[0],a:5,d:.75,q:0});await warte(.72);AU.sfx('ko');novaS([q.x,.5,q.z],P,1.4);treff(q,P,{s:2.2,n:54});truemmer(q,stM(0),14,P,.6);flat(2,q.x,q.z,2.5,2,P[0],P[1])},
 uhr:P=>async c=>{const z=mitt(c.tg);auftaktS(c,P);stand(c,pos_(c,1),2.4);AU.sfx('cry',c.id);Cam.dimTo=1;uhr9({x:0,z},3.2,1.8,-20);sand9({x:0,z},60);for(let i=0;i<6;i++)FX.at(.15+i*.14,()=>AU.sfx('tap'));await warte(1.05);novaS([0,.5,z],P,1.1);for(const q of c.tg){treff(q,P,{s:1.4,n:24});uhr9(q,.9,.8,10)}},
 gewitter:P=>async c=>{const z=mitt(c.tg);auftaktS(c,P);stand(c,pos_(c,1),2.6);AU.sfx('cry',c.id);Cam.dimTo=1.2;for(let i=0;i<22;i++)FX.at(i*.015,()=>puff([lerp(-3.4,3.4,i/21),3.8+rnd(.3),z+rnd(.9)],1,{r:.2,v:.2,c:[[.14,.16,.4],[.25,.28,.55]],k:9,s:1.2,s1:1.9,l:2,a:.85}));await warte(.5);for(let n=0;n<12;n++){FX.at(n*.075,()=>{const x=lerp(-3,3,hash(n,4));bolt([x,4.2,z-.5],[x+rnd(.8),.1,z+rnd(.8)],P[n%2],{d:.24,w:.22,n:10,j:.5});AU.sfx('move',{el:'Blitz'});FX.shake=.6})}await warte(.85);for(const q of c.tg){for(let k=0;k<3;k++)bolt([q.x+rnd(1),4.4,q.z-.4],[q.x,.4,q.z],P[k%3],{d:.42,w:.3,n:10,j:.45});treff(q,P,{s:1.6,n:28})}novaS([0,.6,z],P,.9)},
 flut:P=>async c=>{const z=mitt(c.tg),p=c.p;auftaktS(c,P);stand(c,pos_(c,1),2.4);AU.sfx('cry',c.id);Cam.dimTo=.8;for(let k=0;k<6;k++)FXx('welle',10,1.1,u=>M4.trs(0,-.05,lerp(p.z,z+(z-p.z)*.25,u),c.s>0?0:3.14,3.8,(2.7-.25*k)*Math.sin(u*3.1)+.1,1.3),P[k%2],P[2],{t:.25+k*.08,a:.75});fly(1.2,u=>{const Z=lerp(p.z,z,u);for(let i=0;i<9;i++)FX.add({x:rnd(3.4),y:rnd(.2,2.4)*Math.sin(u*3.1),z:Z+rnd(.3),vy:rnd(.6,2),g:4,c:pick(P),k:i%3?1:13,s0:.15,s1:.04,a0:.95,life:.7});FX.shake=.4});await warte(.95);for(const q of c.tg){nassF(q,1.3);treff(q,P,{s:1.3,n:24})}},
 klang:P=>async c=>{const z=mitt(c.tg);auftaktS(c,P);stand(c,pos_(c,1),2.8);AU.sfx('cry',c.id);Cam.dimTo=1;for(let i=0;i<7;i++)FX.at(.1+i*.11,()=>{try{AU.sp('I:harfe:'+(61+3*(i%5)),{v:.5,r:Math.pow(2,([0,2,4,7,9,12,16][i]-3*(i%5))/12),h:.5})}catch(e){}for(const q of[c.p,{x:0,z}])flat(0,q.x,q.z,1.2+i*.5,.9,REGB[i],[1,1,1],{gr:.2});bill(0,[0,1.4,z],1+i*.45,.9,REGB[i],[1,1,1],{gr:.15})});nots9({x:0,z},10,2.4);await warte(1.05);novaS([0,.9,z],P,1.2);for(const[i,q]of c.tg.entries()){treff(q,[REGB[i*2%7],REGB[(i*2+3)%7],[1,1,1]],{s:1.6,n:30});nots9(q,3,1.4)}}
};
{const P=SP_,S=SBAU,G=SGR,ei=q=>FX.confetti&&0;
const blz=(q,p)=>{for(let k=0;k<2;k++)bolt([q.x+rnd(.8),2.6,q.z],[q.x,.4,q.z],p[k],{d:.3,w:.2,n:8,j:.35})},feu=(q,p)=>puff([q.x,.3,q.z],14,{r:.35,v:.7,up:2.4,c:p,k:10,s:.5,s1:.04,l:.7}),was=q=>nassF(q,1.1),kri=(q,p)=>puff([q.x,.9,q.z+.2],16,{r:.2,v:2.6,up:1.2,c:p,k:14,s:.2,s1:.04,l:.8,g:5}),uh=q=>uhr9(q,.8,.8,-12),no=q=>nots9(q,3,1.2),tr_=(q,p)=>puff([q.x,1,q.z],18,{r:.5,v:.5,c:[p[0],[.1,.02,.2]],k:9,s:.4,s1:.9,l:.8,a:.6});
Object.assign(REG_,{
702:[S.nah(P[702]),S.strahl(P[702],{x:tr_}),S.eins(P[702]),S.nah(P[702],{arc:1.4,x:(q,p)=>novaS([q.x,.8,q.z],p,.9)})],
705:[S.nah(P[705],{x:kri}),S.segen(P[705],{sh:1,x:kri}),S.alle(P[705],{bunt:1,x:kri}),S.strahl(P[705],{bunt:1,n:4,x:kri})],
708:[S.fern(P[708]),S.segen(P[708]),S.alle(P[708],{bunt:1}),S.einer(P[708],{x:(q,p)=>novaS([q.x,.9,q.z],p,.7)})],
711:[S.nah(P[711],{x:feu}),S.strahl(P[711],{x:feu}),S.welle(P[711],{el:'Feuer',x:feu}),G.sonne(P[711])],
714:[S.fern(P[714]),G.mond(P[714]),S.einer(P[714]),G.mond(P[714])],
717:[S.nah(P[717],{x:was}),S.segen(P[717],{x:q=>flat(10,q.x,q.z,1.4,1.2,P[717][0],P[717][2])}),G.flut(P[717]),S.segen(P[717],{sh:1})],
720:[S.nah(P[720],{x:tr_}),S.strahl(P[720],{x:tr_}),S.welle(P[720],{el:'Schatten',x:tr_}),G.loch(P[720])],
723:[S.nah(P[723],{x:uh}),S.einer(P[723],{x:uh}),S.segen(P[723],{x:uh}),G.uhr(P[723])],
726:[S.nah(P[726],{x:blz}),S.segen(P[726],{x:blz}),S.eins(P[726],{blitz:1}),G.gewitter(P[726])],
729:[S.nah(P[729],{arc:.9,x:(q,p)=>{FX.shake=1;flat(2,q.x,q.z,1.6,1,p[0],p[1])}}),S.segen(P[729],{sh:1}),S.welle(P[729],{el:'Natur'}),S.segen(P[729])],
732:[S.nah(P[732],{arc:1.1}),S.strahl(P[732]),S.eins(P[732]),G.einschlag(P[732])],
735:[S.fern(P[735]),S.segen(P[735],{x:uh}),S.strahl(P[735],{x:uh}),S.segen(P[735])],
738:[S.fern(P[738]),S.einer(P[738]),S.segen(P[738]),S.alle(P[738])],
741:[S.nah(P[741],{x:q=>funk9(q,26)}),S.segen(P[741],{sh:1,p:2}),S.alle(P[741],{x:(q,p)=>{funk9(q,16);feu(q,p)}}),S.strahl(P[741],{n:4,x:feu})],
744:[S.fern(P[744]),S.welle(P[744],{el:'Wasser',x:was}),S.strahl(P[744]),S.strahl(P[744],{bunt:1,x:(q,p)=>puff([q.x,.9,q.z],30,{r:.3,v:2.4,c:[p[0],[.6,1,.2]],k:9,s:.4,s1:.8,l:.8})})],
747:[S.nah(P[747],{x:feu}),S.nah(P[747],{arc:1.2,x:feu}),S.eins(P[747]),G.sonne(P[747])],
750:[S.fern(P[750],{x:no}),S.segen(P[750],{x:no}),S.einer(P[750],{x:no}),G.klang(P[750])],
753:[S.nah(P[753],{x:kri}),S.segen(P[753],{sh:1}),S.strahl(P[753],{x:kri}),G.sonne([[.4,1,.6],[1,.8,.3],[1,1,.8]])],
756:[S.nah(P[756],{x:was}),S.nah(P[756],{arc:.2,x:was}),G.flut(P[756]),G.einschlag(P[756])],
759:[S.nah(P[759],{x:no}),S.segen(P[759],{x:no}),S.eins(P[759],{bunt:1}),G.klang(P[759])]})}
