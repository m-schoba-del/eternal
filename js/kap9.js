'use strict';
// ===== Kapitel 8 bis 10 (ohne Grafik): Klang, Metall und Zeit =====
Object.assign(ELC,{Klang:0xff5fa8,Metall:0x8fa6b8,Zeit:0x25c2a0});
Object.assign(ELB,{Klang:['Zeit','Schatten'],Metall:['Klang','Eis'],Zeit:['Metall','Natur']});ELB.Feuer.push('Metall');ELB.Blitz.push('Metall');ELB.Wasser.push('Klang');ELB.Schatten.push('Zeit');ELB.Licht.push('Zeit');
Object.assign(ST,{hall:['Nachhall',0,'#e0408c','Der nächste Treffer richtet 30 % mehr Schaden an und löst Resonanz aus.'],rost:['Rost',0,'#b0703a','Erleidet 18 % mehr Schaden, neue Schilde halten nur halb so viel.']});BADS.push('hall','rost');
Object.assign(KOMB,{Resonanz:['Ein Treffer auf ein Ziel mit Nachhall','Mehr Schaden. Mit Klang schwingen auch die Nachbarn mit.'],Zeitraffer:['Zeit trifft ein Ziel mit Brand oder Gift','Der ganze Schaden daraus kommt sofort noch einmal.'],Schmelzguss:['Feuer trifft ein rostiges Ziel','Der Rost schmilzt, das Ziel ist danach schutzlos.']});
const NEU9=[[600,'Klang','Bimmelchen','Läutewicht','Dröhngong'],[603,'Klang','Flöterling','Orgelpfau','Symphonix'],[606,'Klang','Zirpsi','Geigengrille','Virtuosa'],[609,'Schatten','Flatterohr','Echoflügler','Hallfürst'],[612,'Klang','Cantara','Cantara','Cantara'],
[615,'Metall','Rolli','Rädertier','Panzerwalze'],[618,'Metall','Klickling','Uhrspinne','Weberon'],[621,'Blitz','Tüfti','Funkenaffe','Meister Tüftel'],[624,'Feuer','Kesselchen','Dampfnashorn','Lokomodon'],[627,'Metall','Aureon','Aureon','Aureon'],
[630,'Zeit','Rieselchen','Stundenschnecke','Äonenhaus'],[633,'Zeit','Ticki','Pendelkatze','Chronopard'],[636,'Natur','Knospel','Blütenhirsch','Vierzeit'],[639,'Zeit','Mottlein','Stundenfalter','Zeitenschwinge'],[642,'Zeit','Chronax','Chronax','Chronax']];
for(const[k,el,...n]of NEU9)n.forEach((name,st)=>SP[k+st]={id:k+st,name,el,st,fam:k});
{const d=(p,o)=>o?['dmg',p,o]:['dmg',p],s=(k,n=2,c=1,w)=>w?['st',k,n,c,w]:['st',k,n,c],h=(p,w)=>['heal',p,w],sh=(p,w)=>['shield',p,w],t=(v,w)=>['tempo',v,w],A=(n,t,x,cd,tg,o,ex={})=>({n,t,x,cd,tg,o,u:['Abklingzeit 1 Zug kürzer',{cd:cd-1}],...ex}),G=(n,t,x,o,ut,uo)=>({n,t,x,cd:0,tg:'foe',o,u:[ut,{o:uo}]});
Object.assign(KIT,{
600:{r:'Beschützer',l:['Weicher Klang','Schilde deines Teams sind 20 % stärker, alle haben 6 % mehr Leben.',{sh:.2,hp:.06}],a:[
 G('Glockenschlag','Schaden, oft Nachhall','Schaden und 55 % Chance auf Nachhall für 2 Züge.',[d(92),s('hall',2,.55)],'Nachhall immer',[d(92),s('hall')]),
 A('Schallwall','Spott, Schild für alle','Zieht 2 Züge alle Angriffe auf sich, das Team bekommt einen Schild.',4,'allies',[s('spott',2,1,'s'),sh(14,'a')]),
 A('Dröhnen','Alle Gegner, langsamer','Trifft alle Gegner und schiebt sie um 14 Tempo zurück.',4,'foes',[d(66),t(-14,'t')]),
 A('Letzter Gong','Schwer, betäubt oft','Schwerer Schaden, 50 % Chance auf Betäubung.',5,'foe',[d(126),s('stun',1,.5)])]},
603:{r:'Heiler',l:['Wiegenlied','Heilung deines Teams wirkt 16 % stärker.',{heal:.16}],a:[
 G('Pfeifton','Schaden, kleine Heilung','Schaden und heilt den Schwächsten um 8 %.',[d(86),h(8,'w')],'Heilt 12 % statt 8 %',[d(86),h(12,'w')]),
 A('Choral','Heilt alle, reinigt','Heilt alle um 13 % und entfernt je einen schlechten Effekt.',4,'allies',[h(13,'a'),['clean',1,'a']]),
 A('Solo','Heilt einen stark, schneller','Heilt eine Kreatur um 30 % und gibt ihr Tempo +25.',3,'ally',[h(30,'t'),t(25,'t')]),
 A('Zugabe','Holt Besiegte zurück','Holt eine besiegte Kreatur mit 40 % Leben zurück. Ist keine da, werden alle geheilt.',6,'allies',[['revive',40]])]},
606:{r:'Angreifer',l:['Taktgefühl','Dein Team trifft 9 % häufiger voll, Volltreffer richten 12 % mehr an.',{crit:.09,cdmg:.18}],a:[
 G('Bogenstrich','Schaden, schneller','Schaden und Tempo +10.',[d(108),t(10,'s')],'Tempo +18 statt +10',[d(108),t(18,'s')]),
 A('Hoher Ton','Voll gegen Nachhall','Starker Schaden. Trifft Ziele mit Nachhall sicher voll.',3,'foe',[d(126,{sure:['hall']})]),
 A('Triller','Vier zufällige Treffer','Vier schnelle Striche auf zufällige Gegner, je 35 % Chance auf Nachhall.',4,'rnd',[d(54),s('hall',2,.35)],{n3:4,u:['Fünf Treffer',{n3:5}]}),
 A('Finale','Alle Gegner, Nachhall','Trifft alle Gegner hart und lässt sie nachhallen.',5,'foes',[d(84),s('hall')])]},
609:{r:'Störer',l:['Echo im Dunkeln','Gegner nehmen 6 % weniger Heilung mit, dein Team beginnt mit Tempo +10.',{start:10,atk:.05}],a:[
 G('Schallbiss','Schaden, manchmal Schwäche','Schaden und 40 % Chance auf Schwäche.',[d(98),s('schwach',2,.4)],'Chance 65 % statt 40 %',[d(98),s('schwach',2,.65)]),
 A('Stiller Schrei','Verlängert Pausen','Schaden. Die Pausen des Ziels werden 1 Zug länger, dazu Nachhall.',4,'foe',[d(96),['cd',1,'t'],s('hall')]),
 A('Echowolke','Alle Gegner: Nachhall, langsam','Leichter Schaden an allen, Nachhall und Tempo −10.',4,'foes',[d(48),s('hall'),t(-10,'t')]),
 A('Kopfüber','Raubt gute Effekte','Schaden und stiehlt alle guten Effekte des Ziels.',4,'foe',[['raub'],d(104)])]},
612:{r:'Unterstützer',leg:'klang',l:['Lied der Tiefe','Nach jedem Zug mit Nachhall am Ziel heilt dein Team 2 %. Alle haben 6 % mehr Leben und treffen 6 % härter.',{hp:.06,atk:.06,reg:.02}],a:[
 G('Tiefer Ton','Schaden, Nachhall','Schaden und Nachhall für 2 Züge.',[d(112),s('hall')],'Dazu Tempo −10',[d(112),s('hall'),t(-10,'t')]),
 A('Gesang der Wale','Heilt alle, Eile','Heilt alle um 14 % und gibt dem Team 2 Züge Eile.',4,'allies',[h(14,'a'),s('eile',2,1,'a')]),
 A('Springflut aus Klang','Alle Gegner, gute Effekte weg','Entfernt gute Effekte und trifft alle Gegner hart.',5,'foes',[['strip','t'],d(100),s('hall')]),
 A('Weltenlied','Team stark, Pausen kürzer','Alle sind 2 Züge stark, ihre Pausen werden 1 Zug kürzer.',5,'allies',[s('stark',2,1,'a'),['cd',-1,'a']])]},
615:{r:'Beschützer',l:['Dicke Platten','Solange ein Teammitglied über der Hälfte seines Lebens ist, erleidet es 12 % weniger Schaden.',{dick:.12}],a:[
 G('Rammstoß','Schaden, eigener Schild','Schaden und ein Schild von 9 % des eigenen Lebens.',[d(92),sh(9,'s')],'Schild 14 % statt 9 %',[d(92),sh(14,'s')]),
 A('Einrollen','Spott, Konter, Schild','Zieht 2 Züge alle Angriffe auf sich, kontert und bekommt einen großen Schild.',4,'self',[s('spott',2,1,'s'),s('konter',2,1,'s'),sh(24,'s')]),
 A('Walze','Alle Gegner, Rost','Überrollt alle Gegner und lässt sie 2 Züge rosten.',4,'foes',[d(64),s('rost')]),
 A('Nietenregen','Schild wird zu Schaden','Schaden. Der eigene Schild zählt zu 80 % dazu.',4,'foe',[d(112,{shd:.8})])]},
618:{r:'Störer',l:['Feines Netz','Tempoverluste der Gegner sind 50 % größer, sie beginnen mit längeren Pausen.',{netz:1,cdp:1}],a:[
 G('Zangenbiss','Schaden, Rost','Schaden und 60 % Chance auf Rost.',[d(94),s('rost',2,.6)],'Rostet immer',[d(94),s('rost')]),
 A('Fadenfalle','Bremst stark, schutzlos','Schaden, Tempo −35, das Ziel ist 2 Züge schutzlos.',4,'foe',[d(92),t(-35,'t'),s('schutzlos')]),
 A('Räderwerk','Alle Gegner: Pausen länger','Leichter Schaden an allen, ihre Pausen werden 1 Zug länger.',5,'foes',[d(50),['cd',1,'t']]),
 A('Aufziehen','Team schneller, Fokus','Das Team bekommt Tempo +16, der stärkste Angreifer Fokus.',4,'allies',[t(16,'a'),s('fokus',2,1,'b')])]},
621:{r:'Unterstützer',l:['Gute Idee','Dein Team hat 10 % Chance, nach einer Attacke noch einmal dran zu sein, und trifft 4 % häufiger voll.',{wdh:.1,crit:.04}],a:[
 G('Schraubenwurf','Schaden, Tempo für einen Freund','Schaden, der stärkste Angreifer bekommt Tempo +10.',[d(94),t(10,'b')],'Tempo +18 statt +10',[d(94),t(18,'b')]),
 A('Überbrücken','Ein Freund: Pausen kürzer, stark','Die Pausen einer Kreatur werden 2 Züge kürzer, sie ist 2 Züge stark.',4,'ally',[['cd',-2,'t'],s('stark')]),
 A('Kurzer Funke','Drei zufällige Blitze','Drei Blitze auf zufällige Gegner. Springt auf nasse Gegner über.',4,'rnd',[d(62)],{n3:3,u:['Vier Blitze',{n3:4}]}),
 A('Notstrom','Schild und Eile für alle','Alle bekommen einen Schild und 2 Züge Eile.',5,'allies',[sh(11,'a'),s('eile',2,1,'a')])]},
624:{r:'Angreifer',l:['Unter Dampf','Mit jedem eigenen Zug richtet dein Team 3 % mehr an, bis zu 18 %. Dazu 5 % mehr Leben.',{wut:.03,hp:.05}],a:[
 G('Hornstoß','Schaden, oft Brand','Schaden und 45 % Chance auf Brand.',[d(108),s('brand',2,.45)],'Brand immer',[d(108),s('brand')]),
 A('Volldampf','Sehr schwer, Feuer schmilzt Rost','Sehr schwerer Schaden. Schmilzt Rost und macht dann schutzlos.',4,'foe',[d(152)]),
 A('Funkenflug aus dem Schlot','Alle Gegner, Brand','Trifft alle Gegner und setzt sie 2 Züge in Brand.',4,'foes',[d(70),s('brand')]),
 A('Pfiff!','Stark, Fokus, schneller','Wird 2 Züge stark, bekommt Fokus und Tempo +50.',4,'self',[s('stark',2,1,'s'),s('fokus',2,1,'s'),t(50,'s')])]},
627:{r:'Angreifer',leg:'gold',l:['Königliches Uhrwerk','Alle vier Züge bekommt jedes Teammitglied einen Schild. Dein Team trifft 7 % härter.',{uhrw:.13,atk:.07}],a:[
 G('Goldpranke','Schaden, eigener Schild','Schaden und ein Schild von 7 % des eigenen Lebens.',[d(124),sh(7,'s')],'Schild 12 % statt 7 %',[d(124),sh(12,'s')]),
 A('Zahnradsturm','Alle Gegner, Rost','Trifft alle Gegner und lässt sie 2 Züge rosten.',4,'foes',[d(98),s('rost')]),
 A('Richtschlag','Riesig gegen Geschwächte','Riesiger Schaden, 45 % mehr gegen Ziele mit schlechten Effekten.',4,'foe',[d(158,{bad:.45})]),
 A('Krönung','Schild, stark, Konter','Bekommt einen großen Schild, ist 2 Züge stark und kontert.',5,'self',[sh(26,'s'),s('stark',2,1,'s'),s('konter',2,1,'s')])]},
630:{r:'Heiler',l:['Alles zu seiner Zeit','Dein Team heilt jeden Zug 3 %.',{reg:.03}],a:[
 G('Sandkorn','Schaden, langsamer','Schaden und Tempo −10. Heilt den Schwächsten um 6 %.',[d(84),t(-10,'t'),h(6,'w')],'Heilt 10 % statt 6 %',[d(84),t(-10,'t'),h(10,'w')]),
 A('Zurückdrehen','Heilt einen, reinigt','Heilt eine Kreatur um 28 % und entfernt zwei schlechte Effekte.',3,'ally',[h(28,'t'),['clean',2,'t']]),
 A('Sanduhr wenden','Heilt alle, Regeneration','Heilt alle um 10 % und gibt 3 Züge Regeneration.',4,'allies',[h(10,'a'),s('regen',3,1,'a')]),
 A('Stehende Stunde','Alle Gegner sehr langsam','Leichter Schaden, alle Gegner verlieren 24 Tempo und frieren in der Zeit fest.',5,'foes',[d(44),t(-24,'t'),s('frost')])]},
633:{r:'Angreifer',l:['Neun Leben, acht Uhr','Dein Team ist 7 % schneller und trifft unter halbem Leben des Ziels 9 % härter.',{spd:.07,low:.09}],a:[
 G('Krallenschlag','Schaden, schneller','Schaden und Tempo +12.',[d(110),t(12,'s')],'Tempo +20 statt +12',[d(110),t(20,'s')]),
 A('Sekundensprung','Lässt Brand und Gift sofort wirken','Starker Schaden. Mit Brand oder Gift am Ziel folgt ein Zeitraffer.',3,'foe',[d(130)]),
 A('Pendelhieb','Zweimal hin, zweimal her','Vier zufällige Treffer, je 25 % Chance auf Schutzlos.',4,'rnd',[d(56),s('schutzlos',1,.25)],{n3:4,u:['Fünf Treffer',{n3:5}]}),
 A('Fünf vor zwölf','Doppelt unter 35 %, noch ein Zug','Schaden, doppelt unter 35 % Leben. Besiegt er das Ziel, ist er gleich noch einmal dran.',4,'foe',[d(120,{ex:.35,again:1})])]},
636:{r:'Unterstützer',l:['Vier Jahreszeiten','Für jedes Element im Team haben alle 5 % mehr Leben und richten so viel mehr Schaden an.',{bunt:.05}],a:[
 G('Geweihstoß','Schaden, Regeneration','Schaden und 2 Züge Regeneration für den Schwächsten.',[d(92),s('regen',2,1,'w')],'Dazu kleine Heilung',[d(92),s('regen',2,1,'w'),h(5,'w')]),
 A('Frühlingsruf','Heilt alle, Eile','Heilt alle um 9 % und gibt 2 Züge Eile.',4,'allies',[h(9,'a'),s('eile',2,1,'a')]),
 A('Herbststurm','Alle Gegner, Gift und Schwäche','Trifft alle Gegner, 2 Züge Gift und 50 % Chance auf Schwäche.',4,'foes',[d(62),s('gift',3),s('schwach',2,.5)]),
 A('Mittsommer','Team stark, Schild','Alle sind 2 Züge stark und bekommen einen Schild.',5,'allies',[s('stark',2,1,'a'),sh(10,'a')])]},
639:{r:'Störer',l:['Staub der Stunden','Gegner erleiden durch Brand und Gift 30 % mehr Schaden.',{pois:.3,burn:.3}],a:[
 G('Flügelstaub','Schaden, oft Gift','Schaden und 60 % Chance auf 3 Züge Gift.',[d(92),s('gift',3,.6)],'Vergiftet sicher',[d(92),s('gift',3)]),
 A('Verblühen','Schwäche, Heilsperre','Schaden, 2 Züge Schwäche und Heilsperre.',4,'foe',[d(94),s('schwach'),s('sperre')]),
 A('Staubwirbel','Alle Gegner: Gift, Rost','Leichter Schaden, alle Gegner bekommen 3 Züge Gift und rosten.',4,'foes',[d(40),s('gift',3),s('rost')]),
 A('Gestern','Pausen kürzer für alle','Die Pausen des Teams werden 1 Zug kürzer, dazu Tempo +12.',5,'allies',[['cd',-1,'a'],t(12,'a')])]},
642:{r:'Beschützer',leg:'zeit',l:['Älter als alles','Dein Team hat 14 % mehr Leben und widersteht 20 % aller schlechten Effekte.',{hp:.14,resl:.2}],a:[
 G('Jahrtausendtritt','Schaden, Schild für den Schwächsten','Schaden und ein Schild für das schwächste Teammitglied.',[d(110),sh(9,'w')],'Schild 14 % statt 9 %',[d(110),sh(14,'w')]),
 A('Garten im Panzer','Spott, Schild und Heilung','Zieht 2 Züge alle Angriffe auf sich, heilt alle um 8 % und gibt allen einen Schild.',4,'allies',[s('spott',2,1,'s'),h(8,'a'),sh(12,'a')]),
 A('Zeitbeben','Alle Gegner, sehr langsam','Trifft alle Gegner hart und wirft sie um 22 Tempo zurück.',5,'foes',[d(94),t(-22,'t')]),
 A('Noch einmal von vorn','Heilt alle stark, Pausen kürzer','Heilt alle um 20 %, reinigt sie, die Pausen werden 1 Zug kürzer.',6,'allies',[h(20,'a'),['clean',2,'a'],['cd',-1,'a']])]}
});
Object.assign(LE,{stimmgabel:A('Stimmgabel','Schaden, Nachhall','Schaden und sicherer Nachhall für 2 Züge.',3,'foe',[d(84),s('hall')],{w:['Klang','Licht','Eis','Schatten']}),
oelkanne:A('Ölkännchen','Ein Freund: schneller, Schild','Eine Kreatur bekommt Tempo +30 und einen kleinen Schild.',3,'ally',[t(30,'t'),sh(10,'t')],{w:['Metall','Blitz','Feuer','Wasser']}),
sandglas:A('Sandglas','Reinigt, Regeneration','Entfernt bei allen einen schlechten Effekt und gibt 2 Züge Regeneration.',4,'allies',[['clean',1,'a'],s('regen',2,1,'a')],{w:['Zeit','Natur','Licht','Wasser']})})}
KIT[609].l[1]='Dein Team beginnt mit Tempo +10 und trifft 5 % härter.';KIT[612].l[1]='Dein Team heilt jeden Zug 2 %, hat 6 % mehr Leben und trifft 6 % härter.';KIT[606].l[1]='Dein Team trifft 9 % häufiger voll, und Volltreffer richten mehr an.';KIT[627].l[1]='Jedes Teammitglied bekommt bei jedem vierten Zug einen Schild. Dein Team trifft 7 % härter.';
KIDS.push(600,603,606,609,615,618,621,624,630,633,636,639);LEGK.push(612,627,642);ALLE.length=0;ALLE.push(...KIDS,...LEGK);for(const k in LE)LE[k].le=k;
// ---- Regeln: Echo, Überdruck, Zeitsprung ----
const REG9={echo:6,druck:8,sprung:9};
{const P=Fight.prototype,{est:e0,dmg:d0,op:o0,next:n0}=P,feuT=(f,u,t)=>u.el==='Feuer'&&f.has(t,'rost');
P.est=function(u,t,p,o){let m=e0.call(this,u,t,p,o);if(this.has(t,'hall'))m*=1.3;if(this.has(t,'rost'))m*=u.el==='Feuer'?1.4:1.18;return m};
P.dmg=function(u,t,p,o={},ct){const ha=this.has(t,'hall'),ro=feuT(this,u,t),v0=t.hp+t.sh,w=this.w;const r=d0.call(this,u,t,p,o,ct),v=Math.max(0,v0-t.hp-t.sh);if(this.o.regel==='echo'&&!ct&&v>0){if(this.ecN!==this.n){this.ecN=this.n;this.ec=[]}this.ec.push([t,v])}
 if(ha&&this.w===w){this.weg(t,'hall');this.komb('Resonanz',t);if(u.el==='Klang')for(const q of this.al(t.side))if(q!==t)this.raw(q,Math.min(v*.25,q.max*(q.boss?.03:.12)),'hall')}
 if(ro&&!t.dead){this.weg(t,'rost');this.komb('Schmelzguss',t);this.add(u,t,'schutzlos',2,1)}
 if(u.el==='Zeit'&&!ct&&!t.dead&&this.w===w){const b=this.has(t,'brand'),g=this.has(t,'gift');if(b||g){this.komb('Zeitraffer',t);this.raw(t,t.max*(t.boss?.02:.055)*(b*1.3+g),b?'brand':'gift')}}return r};
P.op=function(u,A,T,x){if(x[0]!=='shield')return o0.call(this,u,A,T,x);const L=this.u.filter(q=>!q.dead&&this.has(q,'rost')).map(q=>[q,q.sh]);o0.call(this,u,A,T,x);for(const[q,a]of L)if(q.sh>a)q.sh=Math.max(a,Math.round(q.sh*.5))};
P.next=function(){const u=n0.call(this),r=this.o.regel,N=REG9[r];if(!N||this.over||this.n<2||(this.n-1)%N)return u;const L=this.u.filter(q=>!q.dead);
 if(r==='echo'){const E=(this.ec||[]).filter(([t])=>!t.dead&&this.u.includes(t));this.E('echo',{T:E.map(x=>x[0])});for(const[t,v]of E)if(!t.dead)this.raw(t,Math.min(v*.4,t.max*(t.boss?.03:.14)),'hall');for(const q of L)if(!q.dead&&q.el==='Klang')this.heal(q,q.max*(q.boss?.015:.05),1)}
 else if(r==='druck'){this.E('druck',{});for(const q of L){if(q.sh&&q.el!=='Metall'){q.sh=0;this.E('shield',{t:q,v:0})}for(let i=1;i<q.cd.length;i++)q.cd[i]=Math.max(0,q.cd[i]-1);if(q.el==='Metall'){q.sh=Math.max(q.sh,Math.round(q.max*(q.boss?.03:.09)));this.E('shield',{t:q,v:q.sh})}}}
 else{this.E('sprung',{});for(const q of L)if(q!==u)q.tm=clamp(100-q.tm,0,99)+(q.el==='Zeit'?12:0);for(const s of[0,1]){const z=this.al(s).reduce((a,q)=>!a||q.hp/q.max<a.hp/a.max?q:a,null);if(z)this.heal(z,z.max*(z.boss?.03:.13),1)}}
 this.check();return this.over||u&&u.dead?null:u}}
TR.push(['echo','Alle sechs Züge hallt der letzte Angriff noch einmal nach'],['druck','Alle acht Züge platzen Schilde, und die Pausen werden kürzer'],['sprung','Alle neun Züge springt die Zeit und dreht die Reihenfolge um']);Object.assign(REGN,{echo:'Echo',druck:'Überdruck',sprung:'Zeitsprung'});
// ---- Kämpfe ----
const EC='Alle sechs Züge hallt der letzte Angriff nach.',DR='Alle acht Züge platzen Schilde.',ZS='Alle neun Züge dreht ein Zeitsprung die Reihenfolge um.',Z8=(k,l,rr=1,o)=>Z7(k,l,rr,o);
const K8=[
{n:'Das Loch im Sand',d:'Hier ist der letzte Stern durchgeschlagen. Von unten kommt Musik. '+EC,tip:'Das Echo trifft noch einmal mit 40 %. Heb dir große Schläge für kurz vorher auf.',w:[[600,609],[606,600]]},
{n:'Tropfsteinorgel',d:'Jeder Tropfen ein Ton. Jeder Ton ein Bimmelchen.',tip:'Nachhall am Ziel? Dann trifft der nächste Schlag 30 % härter.',w:[[600,603],[600,609,600]],c:600},
{n:'Flatternde Schatten',d:'Sie sehen dich nicht. Sie hören dich.',tip:'Hallfürsten verlängern deine Pausen. Schalte sie zuerst aus.',w:[[609,486],[609,606,609]],c:609},
{n:'Pfauenhalle',d:'Sieben Pfeifen, ein Rad, sehr viel Lautstärke.',tip:'Orgelpfauen heilen alle. Heilsperre bringt sie zum Schweigen.',w:[[603,600],[603,606,600]],c:603,le:'stimmgabel'},
{n:'Der längste Ton',d:'Halte 22 eigene Züge durch, bis er verklungen ist.',tip:'Schilde und Heilung. Und bleib ruhig.',w:[[[600,{boss:4.6}],603,609]],halt:22,b:1,sp:'Durchhalten'},
{n:'Grillenkonzert',d:'Jemand spielt Geige. Mit den eigenen Beinen.',tip:'Virtuosas treffen Ziele mit Nachhall sicher voll. Reinige rechtzeitig.',w:[[606,606],[606,603,606]],c:606},
{n:'Stiller See',d:'Hier darf man nur flüstern.',tip:'Wasser dämpft Klang. Nimm ein Wasser-Monster mit.',w:[[312,609],[315,603,312]],ei:1},
{n:'Kanon zu dritt',d:'Drei Wellen, dieselbe Melodie, jedes Mal lauter.',tip:'Teil dir die Kräfte ein.',w:[[600,606],[603,609],[606,606,603]]},
{n:'Generalprobe',d:'Dieses Orchester leiht dir seine besten Leute.',tip:'Erst Nachhall legen, dann der hohe Ton.',w:[[486,489,480],[492,495,486]],team:[606,603,600],sp:'Festes Team'},
{n:'Dröhngong der Alte',d:'Zwischenboss. Wenn er schlägt, wackeln die Wände. Und die Knie.',tip:'Er schützt sich mit Schilden. Schalenbruch und Gift gehen durch.',w:[[600,606],[[600,{boss:2.6,batk:1}],603,609]],b:1,ei:2},
{n:'Kristallchor',d:'Hundert Kristalle. Alle singen. Einer falsch.',tip:'Angriffe auf alle lohnen sich, aber das Echo trifft auch dich.',w:[[603,603],[600,603,606]]},
{n:'Fledermausballett',d:'Kopfüber, im Dreivierteltakt.',tip:'Sie stehlen gute Effekte. Mach dich erst stark, wenn sie weg sind.',w:[[609,609],[609,417,609]],ei:1},
{n:'Der verstimmte Gang',d:'Hier klingt alles ein bisschen krank.',tip:'Gift und Schwäche. Ein Heiler, der reinigt, hilft sehr.',w:[[177,609],[423,606,609]]},
{n:'Taktwechsel',d:'Erst langsam. Dann sehr schnell.',tip:'Bremse die zweite Welle, bevor sie loslegt.',w:[[600,480],[606,486,606]]},
{n:'Das Metronom',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Resonanz bringt den meisten Schaden. Nutze jeden Nachhall.',w:[[600,606,603]],frist:20,b:1,sp:'Rätsel'},
{n:'Flüstergalerie',d:'Was du hier sagst, hört jemand am anderen Ende.',tip:'Drei Störer. Beschützer mit Spott halten sie auf.',w:[[609,420],[609,606,489]],ei:1},
{n:'Duett der Virtuosen',d:'Zwei Geigen, ein Streit.',tip:'Beide zugleich schwächen, dann ausschalten.',w:[[606,603],[606,606,600]]},
{n:'Die große Treppe',d:'Drei Wellen nach unten. Dort unten atmet etwas.',tip:'Heb dir den Teamangriff für die letzte Welle auf.',w:[[600,609],[603,606],[606,600,603]]},
{n:'Vor dem Vorhang',d:'Das ganze Orchester stellt sich dir in den Weg.',tip:'Zuerst der Heiler, dann der Rest.',w:[[600,603,609],[[606,{boss:1.5,batk:.95}],[600,{boss:1.5,batk:.95}]]],b:1,ei:2},
{n:'Cantara, die singende Tiefe',d:'Sie hat das Lied der Welt gesungen, seit es die Welt gibt. Jetzt singt sie es rückwärts.',tip:'Ihr Lied entfernt deine guten Effekte. Greif kurz vor dem Echo an.',w:[[600,609,603],[[612,{boss:2.7,batk:.96}],606,600]],b:2,ei:2}];
const K9=[
{n:'Der Aufzug',d:'Ganz unten, unter der Höhle, geht Licht an. Und dann ein Rad nach dem anderen. '+DR,tip:'Beim Überdruck platzen alle Schilde, und die Pausen werden kürzer.',w:[[615,618],[618,615]]},
{n:'Räderwiese',d:'Es sieht aus wie Gras. Es dreht sich.',tip:'Rädertiere kontern, wenn sie sich einrollen. Dann lieber andere Ziele.',w:[[615,600],[615,618,615]],c:615},
{n:'Spinnerei',d:'Hier wird der Faden gemacht, an dem alles hängt.',tip:'Weberons bremsen dich stark. Eile und Tempo helfen.',w:[[618,621],[618,615,618]],c:618},
{n:'Werkstatt mit Affe',d:'Er hat den Schraubenschlüssel. Und keine Ahnung.',tip:'Meister Tüftel verkürzt die Pausen der anderen. Er zuerst.',w:[[621,615],[621,618,621]],c:621,le:'oelkanne'},
{n:'Nachtschicht',d:'Halte 22 eigene Züge durch, bis die Sirene geht.',tip:'Schilde platzen alle acht Züge. Verlass dich lieber auf Heilung.',w:[[[615,{boss:4.6}],618,621]],halt:22,b:1,sp:'Durchhalten'},
{n:'Das Kesselhaus',d:'Es zischt, es pfeift, es galoppiert.',tip:'Lokomodons brennen heiß. Wasser löscht, Rost kann schmelzen.',w:[[624,615],[624,621,624]],c:624},
{n:'Ampelkreuzung',d:'Rot. Rot. Immer noch rot. Los!',tip:'Alle drei sind schnell. Betäube den Schnellsten.',w:[[621,63],[618,465,621]],ei:1},
{n:'Fließband',d:'Drei Wellen, frisch verpackt.',tip:'Sie werden immer besser. Spar dir etwas auf.',w:[[615,618],[621,624],[624,618,615]]},
{n:'Probefahrt',d:'Diese drei hat noch nie jemand gefahren. Viel Glück.',tip:'Erst rosten lassen, dann mit Volldampf hinein.',w:[[600,606,603],[609,606,600]],team:[624,618,621],sp:'Festes Team'},
{n:'Lokomodon, der Frühzug',d:'Zwischenboss. Er hält an keiner Station.',tip:'Er wird jeden Zug stärker. Lass dir nicht zu viel Zeit.',w:[[615,621],[[624,{boss:2.6,batk:1}],618,615]],b:1,ei:2},
{n:'Fundbüro',d:'Ein Regenschirm, drei Hüte und jemand mit acht Beinen.',tip:'Bunt gemischt. Schau dir vorher an, wer wartet.',w:[[618,447],[393,618,621]]},
{n:'Hochofen',d:'So heiß, dass sogar der Boden glüht.',tip:'Viel Brand. Nimm Wasser oder jemanden, der reinigt.',w:[[624,327],[624,330,624]],ei:1},
{n:'Der Rost frisst sich durch',d:'Etwas knabbert an der Stadt.',tip:'Rost halbiert neue Schilde. Heile stattdessen.',w:[[618,489],[615,618,423]]},
{n:'Uhrenturm, Innenseite',d:'Alles hier tickt. Du auch.',tip:'Weberons machen Pausen länger. Grundangriffe brauchen keine.',w:[[618,618],[621,618,615]]},
{n:'Feierabend in zwanzig',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Direkt nach dem Überdruck sind Schilde weg und deine starken Steine früher bereit.',w:[[615,624,618]],frist:20,b:1,sp:'Rätsel'},
{n:'Hafen der Luftschiffe',d:'Eins davon fliegt sogar.',tip:'Schnelle Gegner in der zweiten Welle.',w:[[621,372],[621,381,624]],ei:1},
{n:'Zwei Meister, ein Plan',d:'Der Plan ist leider verkehrt herum.',tip:'Lass sie nicht zusammenarbeiten. Betäube einen.',w:[[621,615],[621,621,618]]},
{n:'Die lange Leiter',d:'Drei Wellen bis zur Spitze.',tip:'Oben wartet der Schwerste.',w:[[615,618],[624,621],[615,624,618]]},
{n:'Die Palastwache',d:'Zwei Riesen aus Messing. Frisch poliert.',tip:'Rost, Feuer und Blitz sind stark gegen Metall.',w:[[618,615,621],[[615,{boss:1.5,batk:.95}],[624,{boss:1.5,batk:.95}]]],b:1,ei:2},
{n:'Aureon, das goldene Herz',d:'Er hat die Stadt am Laufen gehalten, ganz ohne Pause. Tausend Jahre lang. Jetzt kann er nicht mehr stehen bleiben.',tip:'Alle vier Züge baut er einen Schild. Schlag gleich nach dem Überdruck zu.',w:[[615,618,621],[[627,{boss:2.7,batk:.96}],624,618]],b:2,ei:2}];
const K10=[
{n:'Die Tür hinter der Uhr',d:'Dahinter ist es Frühling. Und Herbst. Und beides zugleich. '+ZS,tip:'Nach dem Zeitsprung sind die Langsamsten zuerst dran.',w:[[630,633],[636,630]]},
{n:'Schneckenrennen',d:'Es läuft seit elf Jahren. Es ist sehr knapp.',tip:'Stundenschnecken heilen viel. Heilsperre oder schneller sein.',w:[[630,636],[630,633,630]],c:630},
{n:'Pendelwald',d:'Zwischen den Bäumen schwingt etwas hin und her. Es hat Krallen.',tip:'Chronoparden jagen Angeschlagene. Halte alle über einem Drittel.',w:[[633,486],[633,639,633]],c:633},
{n:'Lichtung der vier Winde',d:'Vier Hirsche, vier Jahreszeiten, ein Schnupfen.',tip:'Vierzeit macht alle stark. Schwäche hebt das auf.',w:[[636,630],[636,633,636]],c:636,le:'sandglas'},
{n:'Bis die Rose blüht',d:'Halte 22 eigene Züge durch.',tip:'Regeneration ist hier Gold wert.',w:[[[636,{boss:4.6}],630,639]],halt:22,b:1,sp:'Durchhalten'},
{n:'Staub von gestern',d:'Wer ihn einatmet, vergisst, was er morgen wollte.',tip:'Viel Gift. Zeit-Monster lassen es sofort wirken.',w:[[639,177],[639,630,639]],c:639},
{n:'Der Teich, der rückwärts fließt',d:'Der Frosch springt aus dem Wasser und ist trocken.',tip:'Nach dem Zeitsprung ändert sich alles. Schau oft nach oben.',w:[[348,630],[492,639,396]],ei:1},
{n:'Drei Kindheiten',d:'Drei Wellen: gestern, heute, morgen.',tip:'Morgen ist am schwersten.',w:[[630,639],[633,636],[633,639,630]]},
{n:'Geliehene Zeit',d:'Diese drei schenken dir einen Nachmittag.',tip:'Erst Gift verteilen, dann springt der Chronopard.',w:[[624,618,615],[621,624,618]],team:[633,639,630],sp:'Festes Team'},
{n:'Chronopard, der Zwölfschlag',d:'Zwischenboss. Er war schon hier, bevor du losgegangen bist.',tip:'Sehr schnell. Bremse ihn, wo du kannst.',w:[[633,639],[[633,{boss:2.6,batk:1}],630,636]],b:1,ei:2},
{n:'Mottenlicht',d:'Sie fliegen immer dahin, wo es gleich hell wird.',tip:'Schwach, aber lästig. Trefft alle auf einmal.',w:[[639,450],[639,639,162]]},
{n:'Irrgarten der Minuten',d:'Links. Nein, das war vorhin.',tip:'Störer überall. Nimm jemanden mit, der reinigt.',w:[[639,618],[633,609,639]],ei:1},
{n:'Das alte Klassenzimmer',d:'Professor Linus sagt, er kennt diese Bank.',tip:'Heiler in beiden Wellen.',w:[[630,603],[630,636,426]]},
{n:'Winter im Juli',d:'Er kommt jeden Juli. Keiner hat sich daran gewöhnt.',tip:'Frost bremst. Feuer hilft gegen Eis, aber nicht gegen Zeit.',w:[[84,639],[354,633,372]]},
{n:'Zwanzig Atemzüge',d:'Besiege alle in höchstens 20 eigenen Zügen.',tip:'Licht und Schatten sind stark gegen Zeit.',w:[[633,630,636]],frist:20,b:1,sp:'Rätsel'},
{n:'Hain der Uhren',d:'An jedem Ast eine. Keine geht gleich.',tip:'Zwei Angreifer. Ein Beschützer mit Spott rettet dich.',w:[[633,636],[633,633,639]],ei:1},
{n:'Familienfoto',d:'Alle sind darauf. Auch die, die noch gar nicht geboren sind.',tip:'Gemischt und stark. Schau dir vorher alle an.',w:[[606,618],[624,609,636]]},
{n:'Die drei Tore',d:'Klang, Metall, Zeit. Jedes Tor hat einen Wächter.',tip:'Jede Welle ein anderes Element.',w:[[606,600],[624,615],[633,630,639]]},
{n:'Die letzte Stunde',d:'Zwei Zeiger, die sich nie treffen sollten.',tip:'Besiege zuerst den, der heilt.',w:[[639,636,630],[[633,{boss:1.5,batk:.95}],[630,{boss:1.5,batk:.95}]]],b:1,ei:2},
{n:'Chronax, der Anfang',d:'Auf ihrem Rücken wächst der erste Garten der Welt. Sie ist so müde, dass sie noch einmal von vorn anfangen will. Mit allem.',tip:'Sie hält sehr viel aus und heilt alle. Heilsperre, Gift und Geduld.',w:[[639,633,636],[[642,{boss:2.7,batk:.96}],630,633]],b:2,ei:2}];
// Gemessene Stärke der Gegner, damit gut ausgerüstete Teams etwa zwei von drei Kämpfen gewinnen
const MU9={8:[1.23,0.96,1.07,0.82,1.38,0.8,0.82,0.82,0.91,0.79,0.82,1.06,0.93,0.9,0.56,0.98,0.88,0.75,0.78,0.67],p8:0.66,9:[1.35,0.93,0.98,0.93,0.86,0.91,0.78,0.9,0.7,0.67,0.89,0.73,0.89,0.91,0.56,0.79,0.9,0.82,0.86,0.7],p9:0.6,10:[1.12,0.98,0.88,0.91,0.82,0.7,0.95,0.75,0.81,0.58,0.79,0.93,0.84,0.78,0.6,0.89,0.82,0.73,0.7,0.67],p10:0.6};
const BM9={8:{n:'Weltenlied rückwärts',el:'klang',p:108,s:'hall',sc:1,r:.08,k:11,kp:8},9:{n:'Goldener Hammer',el:'metall',p:110,s:'rost',sc:1,r:.08,k:12,kp:9},10:{n:'Noch einmal von vorn',el:'zeit',p:108,s:'schwach',sc:.7,weg:1,r:.08,k:13,kp:10}},REG_K={8:'echo',9:'druck',10:'sprung'},ORT9={8:0,9:6,10:12};
[K8,K9,K10].forEach((K_,q)=>{const n=8+q,von=130+q*20;K_.forEach((L,j)=>{const l=lerp(60.6+q*4,64+q*4,j/19),wn=L.w.length;L.w=L.w.map((w,a)=>w.map((c,i)=>{const[k,o]=Array.isArray(c)?c:[c],lv=Math.round(l-(a<wn-1?1:0)-(o&&o.boss>4?0:0)+(o?1:0)-(L.frist?4:0));return L.team?Z(k,Math.round(l-6)):Z8(k,lv,o&&o.boss?2:j>9||a?1:0,o)}));if(L.team)L.team=L.team.map(k=>[k,Math.round(l+3)]);L.kap=n;L.regel=REG_K[n];L.t=L.halt||L.frist||(L.b===2?86:wn>2?74:L.b?68:50);const nr=j%6;Object.defineProperty(L,'o',{enumerable:true,configurable:true,get:()=>typeof ORT_9==='undefined'?0:ORT_9+ORT9[n]+nr});if(L.b)L.bm={...BM9[n],gr:L.b===2?2:1};
 const f=1.013**j*1.32**(q+1);L.r=L.b===2?{muenze:Math.round(320000*1.35**(q+1)),erz:Math.round(62000*1.3**(q+1)),wissen:3200+q*600+500}:{muenze:Math.round((46000+j*1500)*f*(L.b?1.5:1)),erz:Math.round((8800+j*280)*f*(L.b?1.5:1)),wissen:Math.round((420+q*60+j*11)*(L.b?1.6:1))};LV[von+j]=L;const mu=MU9[n][j]||.7;for(const w of L.w)for(const c of w)c.mu=mu})});
NL=190;KAP.push({n:'Klingende Tiefe',von:130,bis:149},{n:'Zahnradstadt',von:150,bis:169},{n:'Garten der Zeit',von:170,bis:189});PR[612]=909;PR[627]=910;PR[642]=911;
for(const[i,n,leg,nm_,d,w,w2]of[[909,8,612,'Die Prüfung des Liedes','Diesmal singt sie nicht für die Welt. Nur für dich.',[600,603,606],[609,606]],[910,9,627,'Die Prüfung des Goldes','Er hat sich frisch aufgezogen.',[615,618,621],[624,618]],[911,10,642,'Die Prüfung der Zeit','Sie lässt sich Zeit. Du solltest das nicht.',[630,636,639],[633,630]]]){const l=61+(n-7)*4;LV[i]={n:nm_,d,tip:'Zwei Wellen, und die zweite gibt alles.',w:[w.map(k=>Z8(k,l-1,1)),[Z8(leg,l+1,2,{boss:2.9,batk:.98}),...w2.map(k=>Z8(k,l,1))]],t:86,b:2,kap:0,leg,regel:REG_K[n],bm:{...BM9[n],gr:2},get o(){return typeof ORT_9==='undefined'?0:ORT_9+ORT9[n]+5},r:{muenze:300000+n*20000,erz:58000,wissen:3200}};for(const q of LV[i].w)for(const c of q)c.mu=MU9['p'+n]||.62}
HART.push({von:61,bis:64},{von:65,bis:68},{von:69,bis:72});for(let i=130;i<190;i++){hartBau(i);if(LV[i].bm)LV[HX+i].bm=LV[i].bm;for(const w of LV[HX+i].w)for(const c of w)c.mu=(c.mu||1)*.82}

PAARE.push([600,3*8,'Alles mit der Ruhe','Einer schlägt zweimal am Tag. Der andere wartet darauf.'],[606,366,'Sommerabend','Einer spielt, die andere schwebt dazu.'],[609,417,'Kopfüber, kopfunter','Sie haben sich noch nie richtig herum gesehen.'],[618,489,'Vielbeiner','Zusammen haben sie sechzehn Beine und kein Paar Schuhe.'],[621,465,'Kabelsalat','Es gibt nichts, was sie nicht reparieren. Danach ist es kaputt.'],[624,483,'Lange Strecke','Einer mit Dampf, einer mit Wasser. Beide kommen an.'],[630,303+15,'Eile mit Weile','Er rutscht, sie kriecht. Sie treffen sich in der Mitte.'],[633,0,'Wer hat an der Uhr gedreht','Der Fuchs war es nicht. Sagt der Fuchs.'],[636,212,'Zwei Geweihe','Der eine hat dem anderen das Blühen beigebracht.']);
