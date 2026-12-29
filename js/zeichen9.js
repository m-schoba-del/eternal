'use strict';
// ===== Zeichen, Spuren, Verstecke und Geschichte der Kapitel 8 bis 10 =====
Object.assign(GL,{glocke9:'M0-21A4 4 0 0 1 4-17C11-14 13-7 13 2L17 12H-17L-13 2C-13-7-11-14-4-17A4 4 0 0 1 0-21ZM-5 14H5A5 5 0 0 1-5 14Z',orgel9:'M-20 18V-4H-14V18ZM-11.500 18V-12H-5.500V18ZM-3 18V-20H3V18ZM5.500 18V-12H11.500V18ZM14 18V-4H20V18Z',geige9:'M-2-22H2V-10C8-10 10-6 8-2 6 1 7 3 9 6 13 13 8 20 0 20S-13 13-9 6C-7 3-6 1-8-2-10-6-8-10-2-10ZM-5 4V12H-3V4ZM3 4V12H5V4Z',gabel9:'M-10-20H-5V-4A5 5 0 0 0 5-4V-20H10V-4A10 10 0 0 1 3 5V20H-3V5A10 10 0 0 1-10-4Z',schall9:'M-20-6H-12L-2-16V16L-12 6H-20ZM4-8A10 10 0 0 1 4 8L1 5A6 6 0 0 0 1-5ZM9-15A19 19 0 0 1 9 15L6 12A14 14 0 0 0 6-12Z',schl9:'M-18 14L2-6C-1-14 6-22 14-20L8-13 13-8 20-14C22-6 14 1 6-2L-14 18A3 3 0 0 1-18 14Z',lok9:'M-20 8V-12H-6V-3H4V-15H10V-3C18-3 20 3 20 8ZM-17 10A5 5 0 0 0-7 10ZM-2 10A5 5 0 0 0 8 10ZM11 10A4 4 0 0 0 19 10Z',pend9:'M-2-21H2V3A9 9 0 1 1-2 3Z',kanne9:'M-14-4H4L8 2 20-12 22-9 9 10V18H-14ZM-10-12H0V-6H-10Z',kette9:'M-20-20H-16L20 16V20H16L-20-16ZM16-20H20V-16L-16 20H-20V16ZM-2-22H2V22H-2ZM-22-2H22V2H-22Z',pfau9:'M0 20C-6 14-4 6-2 2L-18-8-14-13-6-5-8-18-2-20 0-6 2-20 8-18 6-5 14-13 18-8 2 2C4 6 6 14 0 20Z'});
Object.assign(SIC,{hall:'<path d="M9 3l11-2v14a3.500 3.500 0 1 1-2-3.200V5.600L11 7v10a3.500 3.500 0 1 1-2-3.200z"/>',rost:'<path d="M12 2l3 3 4 0 0 4 3 3-3 3 0 4-4 0-3 3-3-3-4 0 0-4-3-3 3-3 0-4 4 0zM8 9l2 3-1 3 3 1 1-3 3-1-2-3-3 1z"/>'});
Object.assign(AG,{
600:[[['glocke9',0,0,1]],[['schild',0,0,1.05],['glocke9',0,-1,.5,0,1]],[['schall9',0,-2,.95]],[['glocke9',0,-3,.9],['_bebend',0,14,.7,0,1]]],
603:[[['pfau9',-3,2,.85],['note',10,-9,.5,0,1]],[['orgel9',0,2,.9],['plus',11,-13,.45,0,1]],[['note',-2,0,1],['pfeile',11,-11,.4,0,1]],[['herz',0,2,1.05],['note',0,1,.45,0,1]]],
606:[[['geige9',0,0,1]],[['note',0,0,.7],['_ring',0,0,1.15,0,1]],[['note',-10,3,.55],['note',9,3,.55],['note',0,-8,.6,0,1]],[['geige9',-5,2,.9],['stern',10,-10,.5,0,1]]],
609:[[['fleder',0,0,1]],[['schall9',-1,0,.8],['uhr',12,-12,.4,0,1]],[['fleder',0,-5,.75],['_wind',0,10,.7,0,1]],[['fleder',0,3,.8,3.1416],['stern',0,-13,.45,0,1]]],
612:[[['wal',0,0,1]],[['wal',0,5,.8],['note',0,-11,.5,0,1]],[['welle',0,6,.95],['note',0,-8,.6,0,1]],[['_ring',0,0,1.15],['wal',0,0,.6,0,1]]],
615:[[['zahnrad',0,0,1]],[['schild',0,0,1.05],['zahnrad',0,-1,.5,0,1]],[['zahnrad',-7,3,.7],['_bebend',5,13,.65,0,1]],[['pfeile',0,-4,.8],['schild',0,11,.45,0,1]]],
618:[[['zange',0,0,1]],[['kette9',0,0,1]],[['zahnrad',-7,5,.65],['uhr',8,-7,.6,0,1]],[['schl9',-3,2,.9],['pfeile',11,-11,.4,0,1]]],
621:[[['schl9',0,0,1]],[['blitz',0,2,.95],['pfeile',12,-11,.4,0,1]],[['blitz',-9,2,.55],['blitz',9,2,.55],['blitz',0,-5,.65,0,1]],[['schild',0,0,1.05],['blitz',0,-1,.55,0,1]]],
624:[[['horn',0,0,1]],[['lok9',0,2,.95],['flamme',0,-13,.4,0,1]],[['flamme',-8,4,.6],['flamme',9,2,.5],['flamme',0,-7,.6,0,1]],[['lok9',0,5,.75],['pfeile',0,-13,.45,0,1]]],
627:[[['tatze',0,0,1]],[['zahnrad',-7,5,.65],['zahnrad',8,-6,.55],['tatze',2,1,.4,0,1]],[['zahnrad',0,-2,1.05],['krallen',0,-1,.5,0,1]],[['krone',0,0,1.05]]],
630:[[['sanduhr',0,0,1]],[['uhr',0,0,.9],['herz',11,-11,.4,0,1]],[['sanduhr',0,0,.85],['plus',12,-12,.45,0,1]],[['_ring',0,0,1.15],['uhr',0,0,.65,0,1]]],
633:[[['krallen',0,0,1]],[['krallen',-4,3,.8],['uhr',10,-9,.5,0,1]],[['pend9',0,0,1]],[['uhr',0,0,1],['stern',12,-12,.45,0,1]]],
636:[[['einhorn',0,0,1]],[['blatt',-2,2,.9],['pfeile',12,-11,.4,0,1]],[['_wind',0,2,1],['blatt',4,-8,.45,0,1]],[['sonne',0,0,1],['schild',0,0,.4,0,1]]],
639:[[['falter',0,0,1]],[['falter',0,-3,.8],['tropfen',0,12,.45,0,1]],[['_wind',0,3,.95],['falter',0,-8,.45,0,1]],[['uhr',0,0,.9],['falter',0,0,.4,0,1]]],
642:[[['_bebend',0,8,1],['sanduhr',0,-7,.55,0,1]],[['schild',0,0,1.05],['blatt',0,0,.5,0,1]],[['uhr',0,-3,.8],['_bebend',0,13,.75,0,1]],[['_ring',0,0,1.15],['sanduhr',0,0,.6,0,1]]]});
Object.assign(LG,{stimmgabel:[['gabel9',0,0,1]],oelkanne:[['kanne9',0,1,1]],sandglas:[['sanduhr',0,0,.95],['plus',12,-12,.45,0,1]]});
// ---- Spuren der drei neuen Legendären ----
SPX[612]={ort:'Drei Klang-Monster auf Level 62',ok:['Klang',62],l:[['Die letzte Strophe','Klingende Tiefe, Kampf 20: mit drei Sternen gewinnen',()=>starsOf(149)===3],['Mit offenen Ohren','In einem Versteck in der Klingenden Tiefe',()=>S.vst.x1],['Nur Musik','Klingende Tiefe, Kampf 6: nur mit Klang-Monstern gewinnen',(i,T)=>i===135&&nur(T,'Klang')],['Ganz leise','Klingende Tiefe, Kampf 14: ohne Angreifer gewinnen',(i,T)=>i===143&&keinR(T,'Angreifer')],['Von ganz oben gehört','Im Turm Stockwerk 100 schaffen',()=>S.turm>=100]]};
SPX[627]={ort:'Zwei Metall-Monster auf Level 66',ok:['Metall',66],okf:()=>own().filter(c=>elOf(c.k)==='Metall'&&c.l>=66&&!KIT[c.k].leg).length>=2,l:[['Goldstaub am Ärmel','Zahnradstadt, Kampf 20: mit drei Sternen gewinnen',()=>starsOf(169)===3],['Hinter dem Tresor','In einem Versteck in der Zahnradstadt',()=>S.vst.x3],['Zug gegen Zug','Zahnradstadt, Kampf 10: mit Kesselchen im Team gewinnen',(i,T)=>i===159&&T.some(k=>+k===624)],['Von Hand','Zahnradstadt, Kampf 13: ohne Beschützer gewinnen',(i,T)=>i===162&&keinR(T,'Beschützer')],['Viel herumgekommen','25 Expeditionen zurückgebracht',()=>((S.ex&&S.ex.n)||0)>=25]]};
SPX[642]={ort:'Drei Zeit-Monster auf Level 70',ok:['Zeit',70],l:[['Ein Moment Ruhe','Garten der Zeit, Kampf 20: mit drei Sternen gewinnen',()=>starsOf(189)===3],['Unter den Ranken','In einem Versteck im Garten der Zeit',()=>S.vst.x5],['Ohne Eile','Garten der Zeit, Kampf 14: ohne Heiler gewinnen',(i,T)=>i===183&&keinR(T,'Heiler')],['Alle Jahreszeiten','Garten der Zeit, Kampf 10: mit Knospel im Team gewinnen',(i,T)=>i===179&&T.some(k=>+k===636)],['Alles gesehen','Mindestens 45 verschiedene Monster in der Basis',()=>own().length>=45]]};
Object.assign(LEGZ,{612:'note',627:'zahnrad',642:'sanduhr'});
const lvT9=(T,n)=>T.length===3&&T.every(k=>S.k[k].l>=n);
Object.assign(VST,{
x1:{kap:8,j:6,n:'Zugewachsene Grotte',b:'Kristalle versperren den Weg. Sie summen. Vielleicht muss man nur richtig mitsummen.',c:'Ein Klang-Monster ab Level 60 im Team',f:T=>hat(T,'Klang',60),g:{ei:2,staub:900}},
x2:{kap:8,j:14,n:'Die stumme Glocke',b:'Fünf Tasten, eine Glocke, kein Ton. Hier fehlen Licht und Schatten.',c:'Ein Licht- und ein Schatten-Monster ab Level 62 im Team',f:T=>hat(T,'Licht',62)&&hat(T,'Schatten',62),g:{am:3,muenze:460000}},
x3:{kap:9,j:6,n:'Der vergessene Tresor',b:'Das Schloss ist ein Zahnrad, und das Zahnrad klemmt.',c:'Ein Metall- und ein Feuer-Monster ab Level 64 im Team',f:T=>hat(T,'Metall',64)&&hat(T,'Feuer',64),g:{ei:2,staub:1100}},
x4:{kap:9,j:14,n:'Kalter Kessel',b:'Kein Feuer, kein Dampf, kein Druck. Der Zeiger schläft.',c:'Drei verschiedene Rollen im Team, darunter ein Unterstützer',f:T=>new Set(T.map(k=>KIT[k].r)).size>2&&T.some(k=>KIT[k].r==='Unterstützer'),g:{am:3,muenze:620000}},
x5:{kap:10,j:6,n:'Verschlossenes Gartentor',b:'Die Ranken blühen in vier Farben. Sie öffnen sich nur für jemanden, der alle kennt.',c:'Ein Natur- und ein Zeit-Monster ab Level 68 im Team',f:T=>hat(T,'Natur',68)&&hat(T,'Zeit',68),g:{ei:2,staub:1400}},
x6:{kap:10,j:14,n:'Die große Sanduhr',b:'Der Sand ist unten. Zu dritt müsste man sie drehen können.',c:'Drei Monster ab Level 70 im Team',f:T=>lvT9(T,70),g:{am:3,muenze:840000}}});
// ---- Geschichte ----
const m9=(k,o)=>({mon:k,...o});
Object.assign(ERZ,{
130:{vor:[[4,'Hier ist der letzte Stern reingefallen! Ganz tief! Hallo? Hallo? ... Hallo!'],[1,'Das Echo kam dreimal zurück. Du hast aber nur zweimal gerufen, Pip.'],[2,'Dann ist da unten jemand. Seile raus, wir gehen runter.']]},
132:{vor:[[8,'Ich höre etwas, das ich kenne. Aber es läuft rückwärts.']]},
133:{nach:[[5,'Der Pfau hat mir ein Rezept vorgesungen. Leider das für Schuhsuppe.']]},
134:{vor:[[2,'Der Ton hört erst auf, wenn wir ihn aushalten. Zweiundzwanzig Züge. Ohren zu!']]},
139:{vor:[[3,'Den alten Gong hat meine Oma noch gehört. Er schlug zweimal am Tag, für alle Welt.',m9(602,{s:1})],[7,'Jetzt schlägt er, wann er will. Jemand hat ihm den Takt weggenommen.']],nach:[[1,'Er sagt, der Takt kam immer von unten. Und unten ist es seit einer Woche still.']]},
144:{vor:[[1,'Das Metronom steht auf zwanzig. Danach fängt es von vorn an, und wir auch.']]},
147:{nach:[[8,'Sie singt das Lied der Welt. Von hinten nach vorn. Wenn sie am Anfang ankommt, dann ...'],[4,'Dann was?'],[8,'Dann war nie etwas.']]},
149:{vor:[[6,'Cantara. Jeder Fisch im Meer kennt ihren Namen. Sie würde nie freiwillig aufhören.',m9(612,{s:1})],[2,'Dann hören wir eben hin, warum. Mit den Fäusten. Wie immer.']],nach:[[6,'Sie singt wieder richtig herum! Hört ihr? Das ist unser Lied. Das von zu Hause.',{act:'jubel',fx:'licht'}],[3,'Sie sagt, ihr fehlt der Herzschlag. Der kam aus der Stadt unter der Höhle.'],[4,'Unter der Höhle ist eine STADT?'],[7,'Da ist ein Aufzug. Warum ist da ein Aufzug?']]},
150:{vor:[[0,'Freunde. Schaut euch das an. Alles aus Messing. Ich glaube, ich weine.'],[1,'Eine ganze Stadt, die sich von selbst aufzieht. Und bei jedem achten Schlag: zisch! Überdruck.']]},
153:{nach:[[0,'Der Affe hat meinen Hammer zerlegt, geputzt und wieder zusammengebaut. Er schlägt jetzt von allein. Ich habe ein bisschen Angst vor ihm.']]},
154:{vor:[[0,'Nachtschicht. Das kenne ich. Nicht hinsetzen, dann geht es.']]},
159:{vor:[[4,'Eine Lokomotive! Mit HORN! Dürfen wir die behalten?',m9(626,{s:1})],[2,'Erst anhalten, Pip. Dann behalten.']],nach:[[1,'Er sagt, er fährt im Kreis, weil die Gleise jeden Tag kürzer werden. Als würde jemand sie zurücknehmen.']]},
162:{nach:[[7,'Das ist kein normaler Rost. Das Eisen wird wieder zu Erz. Hier läuft die Zeit verkehrt herum.']]},
164:{vor:[[1,'Zwanzig Züge bis Feierabend. Sie arbeiten hier alle rückwärts, darum haben sie es so eilig.']]},
167:{nach:[[0,'Ganz oben sitzt ein Löwe. Er hält das große Rad fest, mit allen vier Pfoten.'],[8,'Schon wieder einer, der etwas festhält. Ich fange an, ein Muster zu sehen.']]},
169:{vor:[[7,'Aureon ist das Herz der Stadt. Er hat sich selbst vergoldet, damit er nicht zurückgedreht werden kann.',m9(627,{s:1})],[0,'Und jetzt kann er sich auch nicht mehr nach vorn drehen. Armer Kerl. Ich hole das Öl.']],nach:[[0,'Er tickt! Hört ihr? Ticktack! Die ganze Stadt tickt!',{act:'jubel',fx:'licht'}],[1,'Aber nur bis hierher. Die Uhr am Palast zeigt auf eine Tür, und hinter der Tür ist heute noch nicht heute.'],[4,'Das verstehe ich nicht.'],[1,'Ich auch nicht. Ist das nicht wunderbar?']]},
170:{vor:[[5,'Riecht ihr das? Frühling. Und da hinten Schnee. Und dazwischen Pflaumenkuchen von vorgestern.'],[8,'Der Garten der Zeit. Hier wachsen die Tage, bevor es sie gibt.'],[2,'Alle neun Züge springt die Zeit. Wer hinten steht, steht dann vorn. Merkt euch das.']]},
173:{nach:[[3,'Ich habe gerade mich selbst gesehen. Als jungen Kerl. Er hat gewunken. Ich hatte ja HAARE!']]},
174:{vor:[[2,'Zweiundzwanzig Züge, und die Uhr geht vor und zurück. Einfach weitermachen, bis jemand Stopp sagt.']]},
179:{vor:[[5,'Vier Jahreszeiten in einem Geweih. Er bestimmt, wann wo die Kirschen reif sind.',m9(638,{s:1})]],nach:[[5,'Er war so müde. Alle hier sind müde. Als würden sie denselben Tag schon tausendmal machen.']]},
184:{vor:[[1,'Zwanzig Atemzüge. Danach beginnt dieser Kampf von vorn, und keiner von uns wird es wissen.']]},
186:{nach:[[7,'Auf dem Foto sind wir alle drauf. Auch Noctaris. Auch jemand, der ihm ähnlich sieht.'],[8,'Das ist sie. Das ist meine Mama.']]},
188:{vor:[[8,'Sie will alles noch einmal von vorn beginnen. Wenn sie das tut ... dann verliere ich niemanden. Dann war ich nie allein.'],[4,'Aber dann kennst du uns auch nicht.'],[8,'... Nein. Dann nicht.']]},
189:{vor:[[3,'Chronax. Auf ihrem Rücken steht der erste Baum. Sie hat alles gesehen, was es je gab.',m9(642,{s:1})],[8,'Lass mich zuerst mit ihr reden. Bitte. Ich weiß, wie es ist, wenn man alles zurückhaben will.'],[2,'Und wenn sie nicht zuhört?'],[8,'Dann hört ihr zusammen lauter zu.']],nach:[[8,'Sie schläft. Zum ersten Mal, seit es Schlaf gibt. Und die Zeit geht einfach weiter, ganz ohne sie.',{fx:'licht'}],[7,'Du hättest alles zurückhaben können.'],[8,'Ja. Aber dann hätte ich das hier nie gehabt.',{act:'jubel'}],[4,'Gruppenumarmung! Alle! Auch du, Noctaris! GERADE du!'],[1,'Hedda, die Uhr. Was zeigt sie an?'],[0,'Morgen. Sie zeigt einfach: Morgen.',{act:'jubel',fx:'licht'}]]},
909:{vor:[[6,'Diesmal singt sie vorwärts. Hör gut zu, dann gehört ein Teil davon dir.',m9(612,{s:1,flug:1})]]},
910:{vor:[[0,'Er hat sich frisch aufgezogen und poliert. Mach ihm keinen Kratzer. Na gut, einen.',m9(627,{s:1})]]},
911:{vor:[[8,'Sie ist aufgewacht, nur für dich. Sie sagt: Zeig mir, was ihr aus der Zeit gemacht habt.',m9(642,{s:1})]]}});
