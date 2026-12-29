'use strict';
const RES_ALT={muenze:'Münzen',holz:'Holz',stein:'Stein',nahrung:'Nahrung',kraut:'Kräuter',erz:'Erz',bretter:'Bretter',ziegel:'Ziegel',eisen:'Eisen',teile:'Bauteile',futter:'Leckerli',kristall:'Kristalle'};
const RAWS=['holz','stein','nahrung','kraut','erz','bretter','ziegel','eisen','teile','futter'];
// ===== Gebäude: w,h = Grundfläche; out/in je Minute auf Stufe 1 =====
const BD={
hq:{n:'Zentrale',w:4,h:4,cat:'Siedlung',x:'Das Herz deiner Siedlung. Ihre Stufe bestimmt, was du bauen und wie weit du ausbauen kannst.',c:{holz:120,stein:120},t:20,max:()=>1},
haus:{n:'Wohnhaus',w:2,h:2,cat:'Siedlung',x:'Hier leben deine Bewohner. Ohne sie steht die Arbeit still.',c:{holz:45,stein:15},t:6,hq:1,max:l=>2+l},
lager:{n:'Lagerhaus',w:2,h:2,cat:'Siedlung',x:'Mehr Platz für alle Vorräte.',c:{holz:60,stein:40},t:10,hq:1,max:l=>1+(l>4)+(l>7)},
markt:{n:'Markt',w:3,h:2,cat:'Siedlung',x:'Verdient Münzen und tauscht Waren.',c:{holz:80,stein:50},t:15,hq:2,out:{muenze:7},ppl:2,max:l=>1+(l>5)},
holz:{n:'Holzfäller',w:3,h:2,cat:'Rohstoffe',x:'Liefert Holz.',c:{holz:25,stein:10},t:4,hq:1,out:{holz:14},el:'Natur',ppl:2,max:l=>2+(l>3)+(l>6)},
stein:{n:'Steinbruch',w:3,h:2,cat:'Rohstoffe',x:'Liefert Stein.',c:{holz:35,stein:5},t:5,hq:1,out:{stein:11},el:'Erde',ppl:2,max:l=>2+(l>3)+(l>6)},
farm:{n:'Bauernhof',w:3,h:3,cat:'Rohstoffe',x:'Baut Nahrung an.',c:{holz:35,stein:15},t:5,hq:1,out:{nahrung:16},el:'Wasser',ppl:2,max:l=>2+(l>3)+(l>6)},
garten:{n:'Kräutergarten',w:2,h:2,cat:'Rohstoffe',x:'Zieht Heilkräuter für Tränke und Kristalle.',c:{holz:50,stein:25},t:8,hq:1,out:{kraut:3},el:'Natur',ppl:1,max:l=>1+(l>3)+(l>6)},
mine:{n:'Erzmine',w:2,h:2,cat:'Rohstoffe',x:'Fördert Erz für die Schmelze.',c:{holz:120,stein:80,bretter:15},t:25,hq:3,out:{erz:8},el:'Schatten',ppl:3,max:l=>1+(l>5)},
kristall:{n:'Kristallbohrer',w:2,h:2,cat:'Rohstoffe',x:'Fördert langsam Kristalle.',c:{stein:200,bretter:60,ziegel:60},t:60,hq:4,out:{kristall:.25},el:'Kristall',ppl:3,max:l=>1+(l>7)},
saege:{n:'Sägewerk',w:3,h:2,cat:'Verarbeitung',x:'Macht aus Holz Bretter.',c:{holz:90,stein:50},t:15,hq:2,in:{holz:9},out:{bretter:5.5},el:'Luft',ppl:2,near:'holz',max:l=>1+(l>4)},
ziegel:{n:'Ziegelei',w:2,h:2,cat:'Verarbeitung',x:'Brennt Stein zu Ziegeln.',c:{holz:70,stein:80},t:15,hq:2,in:{stein:8},out:{ziegel:4},el:'Feuer',ppl:2,near:'stein',max:l=>1+(l>4)},
kueche:{n:'Backstube',w:2,h:2,cat:'Verarbeitung',x:'Backt Leckerli, mit denen du Kreaturen trainierst.',c:{holz:80,stein:60},t:12,hq:2,in:{nahrung:10},out:{futter:2.5},el:'Feuer',ppl:2,near:'farm',max:l=>1+(l>4)},
schmelze:{n:'Schmelze',w:2,h:2,cat:'Verarbeitung',x:'Schmilzt Erz zu Eisen.',c:{stein:200,bretter:40,ziegel:50},t:40,hq:4,in:{erz:7},out:{eisen:3},el:'Feuer',ppl:3,near:'mine',max:l=>1+(l>6)},
werk:{n:'Werkstatt',w:3,h:2,cat:'Verarbeitung',x:'Baut aus Eisen und Brettern Bauteile.',c:{bretter:120,ziegel:100,eisen:40},t:90,hq:5,in:{eisen:2.5,bretter:3},out:{teile:1.2},el:'Blitz',ppl:4,near:'schmelze',max:l=>1+(l>7)},
brut:{n:'Brutstation',w:3,h:2,cat:'Kreaturen',x:'Brütet gefundene Eier aus. Höhere Stufen schaffen mehr Plätze.',c:{holz:60,stein:40},t:10,hq:1,max:()=>1},
train:{n:'Trainingsplatz',w:3,h:3,cat:'Kreaturen',x:'Kreaturen sammeln hier Erfahrung, auch während du weg bist.',c:{holz:110,stein:70},t:15,hq:2,max:()=>1},
huette:{n:'Alchemistenhütte',w:2,h:2,cat:'Kreaturen',x:'Hier entstehen Tränke, Hilfsmittel und Fangkristalle.',c:{holz:60,stein:40},t:10,hq:1,max:()=>1},
schmiede:{n:'Schmiede',w:2,h:2,cat:'Kreaturen',x:'Stellt Ausrüstung für deine Kreaturen her.',c:{stein:150,bretter:40,ziegel:40},t:40,hq:3,max:()=>1},
schrein:{n:'Elementarschrein',w:2,h:2,cat:'Kreaturen',x:'Erhöht Fangchance und die Chance auf schillernde Kreaturen.',c:{ziegel:120,kristall:20},t:80,hq:5,max:()=>1},
labor:{n:'Forschungslabor',w:2,h:2,cat:'Forschung',x:'Hier erforschst du dauerhafte Verbesserungen.',c:{holz:120,bretter:20,ziegel:20},t:25,hq:3,max:()=>1},
hafen:{n:'Luftschiffhafen',w:3,h:3,cat:'Forschung',x:'Schickt Kreaturen auf Expedition.',c:{holz:150,bretter:30},t:25,hq:3,max:()=>1},
turm:{n:'Leuchtturm',w:2,h:2,cat:'Forschung',x:'Senkt die Kosten für neues Land.',c:{stein:150,ziegel:40},t:30,hq:3,max:()=>1},
// Straßen und Deko
weg:{n:'Pflasterweg',w:1,h:1,cat:'Deko',deco:1,paint:1,x:'Verbindet Gebäude mit der Zentrale: +15 % Produktion.',c:{stein:2},joy:0},
laterne:{n:'Laterne',w:1,h:1,cat:'Deko',deco:1,x:'Leuchtet nachts.',c:{holz:15,stein:10},joy:2},
beet:{n:'Blumenbeet',w:1,h:1,cat:'Deko',deco:1,x:'Bunte Blüten.',c:{holz:10,nahrung:20},joy:2},
baum:{n:'Schattenbaum',w:1,h:1,cat:'Deko',deco:1,x:'Ein schöner alter Baum.',c:{holz:20,nahrung:20},joy:2},
bank:{n:'Parkbank',w:1,h:1,cat:'Deko',deco:1,x:'Zum Ausruhen.',c:{holz:25},joy:3},
fahne:{n:'Banner',w:1,h:1,cat:'Deko',deco:1,x:'Zeigt deine Farben.',c:{muenze:60},joy:3},
teich:{n:'Teich',w:2,h:2,cat:'Deko',deco:1,x:'Seerosen und klares Wasser.',c:{stein:60,muenze:120},joy:7},
brunnen:{n:'Springbrunnen',w:2,h:2,cat:'Deko',deco:1,hq:3,x:'Der Treffpunkt der Siedlung.',c:{ziegel:40,muenze:250},joy:12},
statue:{n:'Kreaturenstatue',w:2,h:2,cat:'Deko',deco:1,hq:4,x:'Zeigt die erste Kreatur deines Teams.',c:{ziegel:80,muenze:600},joy:18}};
const bStage=l=>l>=15?3:l>=10?2:l>=5?1:0,STG=['Holzbau','Fachwerk','Steinbau','Kristalltechnik'];
// ===== Regionen =====
const REG=[
{n:'Smaragdwald',el:['Natur','Luft'],lv:[3,14],g:[0x6fb84a,0x8fce5a],path:0xd9b98a,cliff:0x9a7a55,sky:[0x9fdcf5,0xe6f7e0],props:['tree','tree2','bush','flower'],wx:'leaf',boss:['Bruno','Erde','Der Boden trägt mich. Trägt er auch dich?'],leg:'Sylvanor',tr:['Mia','Ben','Lea','Jonas'],story:['Du erwachst zwischen Ruinen. Der Wald hat die alte Stadt längst verschluckt.','Bruno gibt dir ein verrostetes Abzeichen: „Projekt Eternal, Außenposten 1“. Er weiß nicht, was es bedeutet.']},
{n:'Perlenküste',el:['Wasser','Luft'],lv:[14,24],g:[0xf0d99a,0xe4c67c],path:0xfff0cc,cliff:0xc9a26a,sky:[0x7fd4f5,0xfdf3d8],props:['palm','rock','shell','bush'],wx:'gull',boss:['Marina','Wasser','Die Flut kommt immer. Bist du bereit?'],leg:'Thalassar',tr:['Finn','Coralie','Hannes','Nele'],story:['An der Küste liegen Container mit demselben Zeichen wie auf Brunos Abzeichen.','In einem Container: leere Brutkammern. Hunderte. Jemand hat Kreaturen gezüchtet.']},
{n:'Glutwüste',el:['Feuer','Erde'],lv:[24,34],g:[0xe09a56,0xcb7f44],path:0xf3c98f,cliff:0xa8522f,sky:[0xf7b977,0xffe6c0],props:['cactus','mesa','rock','bone'],wx:'ember',boss:['Ignaz','Feuer','In dieser Hitze bleibt nur, was echt ist.'],leg:'Ignarok',tr:['Samir','Tara','Emil','Rosa'],story:['Der Sand gibt eine Funkstation frei. Ein Band läuft in Schleife.','„Die Erde stirbt. Eternal soll neues Leben schaffen, das jede Katastrophe übersteht.“']},
{n:'Versunkene Stadt',el:['Blitz','Erde'],lv:[34,45],g:[0x86a37e,0x9a9f92],path:0xb9bcc0,cliff:0x70757d,sky:[0xa9bccb,0xdfe6e4],props:['ruin','lamp','tree','car'],wx:'rain',boss:['Volta','Blitz','Hier fließt noch Strom. Durch mich.'],leg:'Voltarion',tr:['Kira','Oskar','Yuna','Pavel'],story:['Straßenbahnen voller Ranken. Hier lebten einmal Millionen.','Volta zeigt dir die letzte Aufnahme: Die Menschen gingen freiwillig. Wohin, sagt niemand.']},
{n:'Frostgipfel',el:['Eis','Wasser'],lv:[45,56],g:[0xeef6fb,0xd3e6f2],path:0xb9d3e4,cliff:0x7f9db5,sky:[0xb9dcf2,0xf4fbff],props:['pine','ice','rock','pine'],wx:'snow',boss:['Eira','Eis','Kälte lügt nicht.'],leg:'Glaziara',tr:['Lars','Svea','Mika','Runa'],story:['Unter dem Eis summt etwas. Es ist warm.','Kapseln, so weit das Licht reicht. Darin schlafen Menschen. Sie warten.']},
{n:'Düstermoor',el:['Schatten','Natur'],lv:[56,67],g:[0x5f6f58,0x4f5a5c],path:0x8d7f73,cliff:0x443f52,sky:[0x7a6f9c,0xb9a8bd],props:['dead','shroom','rock','shroom'],wx:'spore',boss:['Morwen','Schatten','Nicht alles, was wuchs, sollte wachsen.'],leg:'Noctaris',tr:['Ravn','Isolde','Tilo','Greta'],story:['Hier entsorgte das Projekt, was misslang. Es hat überlebt.','Morwen war Forscherin. „Sie wecken die Schläfer erst, wenn die Kreaturen uns nicht mehr brauchen.“']},
{n:'Kristallhöhen',el:['Kristall','Feuer'],lv:[67,79],g:[0xb9a6d8,0x9fc4d4],path:0xefe4fa,cliff:0x7a62a8,sky:[0xc4b0f0,0xffe4f4],props:['crystal','crystal','rock','pine'],wx:'spark',boss:['Prisma','Kristall','Jede Facette zeigt einen anderen Ausgang.'],leg:'Prismagor',tr:['Leander','Opal','Quentin','Saphira'],story:['Die Kristalle speichern Stimmen. Eine davon klingt wie deine.','Du warst Teil des Projekts. Du hast dich selbst als Letzten geweckt, um zu prüfen, ob die Welt bereit ist.']},
{n:'Himmelsruinen',el:['Licht','Blitz'],lv:[79,92],g:[0xe6dfae,0xc9dca0],path:0xfffaf0,cliff:0xcfc0a4,sky:[0x8fc6ff,0xfff3d0],props:['pillar','tree2','pillar','flower'],wx:'spark',boss:['Aurelia','Licht','Zeig mir, dass diese Welt euch beide verdient.'],leg:'Solanthe',tr:['Cassian','Livia','Theo','Vera'],story:['Über den Wolken steht die Schaltzentrale. Der Weckruf wartet auf ein Wort.','Du drückst den Knopf nicht. Noch nicht. Erst soll deine Siedlung groß genug sein, um alle aufzunehmen.']}];
const NODES=['wild','trainer','truhe','trainer','wild','rivale','trainer','dungeon','truhe','trainer','arena','legende'];
const NODEN={wild:'Hohes Gras',trainer:'Trainer',truhe:'Fundstück',rivale:'Rivale Kai',dungeon:'Alter Bunker',arena:'Arenaleiter',legende:'Legendäre Spur'};
// Lebensräume
REG.forEach(r=>r.fam=[]);FAM.forEach((f,i)=>{const s=SP[f[0]];if(s.leg||s.sea)return;const rs=REG.filter(r=>r.el.includes(s.el));rs[i%rs.length].fam.push(i)});
for(const[r,n]of[[0,'Wühligel'],[0,'Kieselkäfer'],[0,'Glühkäfer'],[0,'Tropfling'],[1,'Lehmling'],[1,'Glutfuchs'],[2,'Zackenechse'],[3,'Quarzling'],[3,'Schneeküken'],[4,'Windspatz'],[5,'Zunderigel'],[6,'Glimmkäfer'],[7,'Böendrache']]){const f=spByName(n).fam;if(!REG[r].fam.includes(f))REG[r].fam.push(f)}
// ===== Forschung =====
const TECH={
prod:['Bessere Werkzeuge','Alle Betriebe +8 %',5,8],lager:['Regalsysteme','Lagerplatz +15 %',5,6],bau:['Baukran','Bauzeit −10 %',5,8],auto:['Lieferdienst','Waren landen von selbst im Lager',1,40],
kampf:['Kampftaktik','Schaden +4 %',5,10],vital:['Naturheilkunde','Leben +4 %',5,10],xp:['Lernmethoden','Erfahrung +8 %',5,8],fang:['Bindetechnik','Fangchance +8 %',5,8],
brut:['Wärmelampen','Brutzeit −12 %',5,8],expe:['Navigation','Expeditionsbeute +12 %',5,8],idle:['Nachtschicht','Fortschritt offline +2 Stunden',4,15],deko:['Stadtplanung','Deko wirkt 10 % stärker',5,6]};
const techCost=(k,l)=>Math.round(TECH[k][3]*Math.pow(1.65,l));
const EXPED=[[5,'Kurzer Streifzug'],[30,'Erkundung'],[120,'Lange Reise'],[480,'Große Expedition']];
