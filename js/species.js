'use strict';
// ===== Elemente =====
const EL=['Feuer','Wasser','Natur','Blitz','Eis','Erde','Luft','Licht','Schatten','Kristall'];
const ELC={Feuer:0xff6b35,Wasser:0x2f9bff,Natur:0x55b83c,Blitz:0xf5b800,Eis:0x5fcdf0,Erde:0xb07a45,Luft:0x8aa5e8,Licht:0xffcf4a,Schatten:0x7a4bc4,Kristall:0x22bfae};
// Angreifer -> stark gegen / schwach gegen
const STRONG={Feuer:['Natur','Eis'],Wasser:['Feuer','Erde'],Natur:['Wasser','Erde'],Blitz:['Wasser','Luft'],Eis:['Natur','Luft'],Erde:['Feuer','Blitz'],Luft:['Natur','Kristall'],Licht:['Schatten','Eis'],Schatten:['Licht','Kristall'],Kristall:['Blitz','Licht']};
const WEAK={Feuer:['Wasser','Erde'],Wasser:['Natur','Eis'],Natur:['Feuer','Luft'],Blitz:['Erde','Kristall'],Eis:['Feuer','Wasser'],Erde:['Natur','Luft'],Luft:['Blitz','Eis'],Licht:['Kristall','Erde'],Schatten:['Blitz','Feuer'],Kristall:['Schatten','Feuer']};
const typeMul=(a,d)=>STRONG[a]?.includes(d)?1.6:WEAK[a]?.includes(d)?.625:1;
const RAR=['Gewöhnlich','Ungewöhnlich','Selten','Episch','Legendär'],RARC=['#7b8a97','#3a9d4e','#2f86d6','#8d4fd0','#e08a00'];
// Körperbau: Grundwerte [LP,ANG,VER,TEM], Talent
const PLAN={
  quad:[60,72,55,76,'Jagdinstinkt','Volltreffer sind doppelt so wahrscheinlich.'],drake:[68,72,62,62,'Drachenhaut','Erlittener Schaden sinkt um 12 %.'],ape:[86,82,64,50,'Kraftprotz','Neutrale Attacken treffen 30 % härter.'],
  bird:[62,76,56,92,'Rückenwind','Tempo steigt nach jeder eigenen Attacke leicht.'],beetle:[56,70,78,50,'Panzer','Der erste Treffer im Kampf wird halbiert.'],blob:[92,62,64,48,'Regeneration','Heilt jede Runde 5 % Leben.'],
  hog:[60,66,78,56,'Stacheln','Wer dich trifft, verliert 6 % Leben.'],raptor:[74,86,60,74,'Blutrausch','Angriff steigt nach jedem besiegten Gegner.'],turtle:[78,56,92,30,'Bollwerk','Überlebt aus vollem Leben jeden Treffer mit 1 LP.'],
  fish:[64,72,56,78,'Strömung','Unter halbem Leben steigt das Tempo stark.'],jelly:[82,72,64,64,'Nesselgift','Angreifer werden manchmal vergiftet.'],crab:[60,78,74,40,'Zange','Ignoriert ein Viertel der Verteidigung.'],
  serp:[70,76,60,72,'Häutung','Schüttelt Zustände nach einer Runde ab.'],snail:[80,60,88,24,'Schneckenhaus','Unter einem Drittel Leben halbiert sich der Schaden.'],golem:[82,72,82,26,'Fels','Eigene Werte können nicht gesenkt werden.'],
  bat:[62,74,54,88,'Lebenssauger','Heilt 12 % des verursachten Schadens.'],hopper:[68,72,60,90,'Sprungkraft','Weicht jedem achten Angriff aus.'],stag:[70,66,62,70,'Anmut','Eigene Zustände wirken doppelt so oft.'],
  ghost:[60,82,56,76,'Körperlos','Neutrale Attacken richten nur halben Schaden an.'],shroom:[80,64,72,34,'Sporen','Angreifer schlafen manchmal ein.']};
// Bauplan|Namen|Fell|Bauch|Akzent|Kopfschmuck|Muster|Auge|Seltenheit
const SRC={
Feuer:`quad|Glutfuchs,Flammenfuchs,Infernowolf|f2682c|ffe3bd|ffc23d|pointy|socks|sly|1
drake|Aschling,Aschendrake,Aschenwyrm|8f3038|f2b489|ff9d2e|horns|spots|sly|3
ape|Kohletatz,Glutbär,Vulkanbär|5b4640|e8a06a|ff7a2f|round|mask|round|1
bird|Glutküken,Loderschwinge,Sonnenphönix|e8433a|ffd98a|ffb62e|crest|none|round|2
beetle|Zündkäfer,Brandkäfer,Magmahorn|7a2b26|3d2523|ff8a2a|horn|spots|round|0
blob|Lavaklecks,Lavawoge,Magmakönig|ff7a33|ffd45c|7a2a1a|crown|spots|sleepy|0
hog|Zunderigel,Fackeligel,Feuersturmigel|d99a63|fff0d6|ee4a2b|round|none|round|0`,
Wasser:`raptor|Tropfling,Wellenläufer,Flutdrache|3f9fe8|d8f3ff|1f5fc4|fin|spots|round|1
turtle|Buchtkröte,Riffpanzer,Inselrücken|4fb8a8|f5e7b8|2f7f8f|none|spots|sleepy|1
fish|Flitzflosse,Stromflosse,Tiefenkönig|2f7fd8|e6f5ff|ff9a6b|fin|stripes|round|0
jelly|Quallinchen,Schleierqualle,Mondqualle|f29ad0|ffe3f4|8f6be0|none|spots|round|1
crab|Zwickling,Klippenkrabbe,Panzerschere|f2694a|ffe0b8|c23a34|antenna|spots|round|0
serp|Bachschlängel,Flussnatter,Meeresschlange|3aa0c8|d9f7ea|f2c84b|fin|stripes|sly|2
snail|Pfützenschneck,Perlenschneck,Korallenhaus|8fd0e8|f3fbff|f28fa8|antenna|none|sleepy|0`,
Natur:`golem|Moosling,Waldgolem,Urwaldriese|7c8a5c|b9a67a|7fd24c|tuft|spots|round|1
shroom|Pilzchen,Hutpilz,Pilzkönig|e0473f|fff1da|ffffff|none|spots|round|0
snail|Blattschneck,Moosschneck,Waldhaus|b8d870|f6f6c8|5a9a3c|antenna|none|sleepy|0
hopper|Kleehase,Blütenhase,Rosenhase|a8dc7c|f8fde4|f27fae|long|socks|round|1
stag|Sprossenkitz,Blätterhirsch,Waldhüter|a9744a|f7e3c2|6cc24a|antler|spots|round|2
raptor|Farnechse,Rankensaurier,Dschungelrex|4fa84a|eef2b0|f28c3a|crest|stripes|sly|1
serp|Rankling,Dornennatter,Blütenhydra|3f8f52|d8efa8|f26aa8|tuft|spots|sly|2`,
Blitz:`quad|Funkenpfote,Blitzläufer,Donnerlöwe|f8cf3a|fff7d6|3a4a8c|pointy|stripes|round|2
beetle|Glühkäfer,Voltkäfer,Stromhorn|3a4a8c|8fa2dc|ffd93a|antenna|spots|round|0
hopper|Knisterhase,Zackenspringer,Donnerspringer|f2e27a|ffffff|5a6be0|long|socks|round|1
ghost|Flackergeist,Spannungsgeist,Gewittergeist|6a7ae0|dfe6ff|ffe04a|none|none|glow|2
hog|Stromigel,Ladeigel,Blitzigel|8c93b8|fdf6da|ffd21f|round|mask|round|0
fish|Zitterflosse,Stromrochen,Hochspannungswal|4a5fd0|e4ebff|ffe04a|fin|stripes|sleepy|1
raptor|Zackenechse,Voltsaurier,Blitztyrann|e8b820|fff3c4|3a3f6a|crest|stripes|sly|2`,
Eis:`quad|Frostwelpe,Eiswolf,Gletscherfürst|dcebf7|ffffff|5fb6ee|pointy|mask|sly|2
ape|Flockenbär,Firnbär,Lawinenbär|f1f7fc|cfe4f5|7fc4ee|round|none|round|1
bird|Schneeküken,Frosteule,Eiskaiser|9fc4e8|ffffff|3f78c8|tuft|mask|round|1
golem|Eisklotz,Frostwächter,Gletscherkoloss|a5dcf5|e6f8ff|4a9fdc|crown|none|glow|1
stag|Reifkitz,Raureifhirsch,Winterkönig|c4d6ec|ffffff|8fd8ff|antler|socks|round|3
crab|Eiszwicker,Frostschere,Polarpanzer|7ab8e0|eaf7ff|3f7fc0|none|spots|round|0
ghost|Kältehauch,Schneegeist,Blizzardgeist|e8f4ff|b4d8f5|6fb4f0|none|none|sleepy|1`,
Erde:`beetle|Kieselkäfer,Felskäfer,Bergpanzer|8f7a5e|c9b48a|5c4c3a|horn|spots|round|0
golem|Lehmling,Tonwächter,Erdkoloss|b8764a|e0ac7a|6f4a34|none|stripes|glow|1
hog|Wühligel,Dornwühler,Erzigel|b58a5c|f5e2c0|6b4f3c|round|none|round|0
raptor|Staubechse,Dünenläufer,Canyonrex|d8a45c|fbeac4|a8502f|horn|stripes|sly|1
turtle|Geröllkröte,Hügelkröte,Gebirgsträger|9aa05c|ece0b0|7a6a52|none|none|sleepy|1
ape|Buddelbär,Grabtatze,Höhlenherrscher|7a5638|dcb88a|3f2f28|round|mask|round|0
serp|Sandringel,Dünenwurm,Wüstenschlund|e0b870|fdf0ce|b0603a|horn|stripes|sleepy|2`,
Luft:`bird|Windspatz,Sturmfalke,Orkanadler|6f94d0|f4f8ff|f2b53a|crest|mask|sly|1
bat|Brisenflatter,Segelflügler,Himmelsgleiter|a9b8ee|f7f4ff|f29ab8|round|none|round|0
hopper|Wölkchenhase,Windhase,Zyklonhase|f4f6ff|d8e4ff|8fb0f5|long|none|round|1
fish|Segelfisch,Wolkenrochen,Himmelswal|8fc4f0|ffffff|f7d06a|fin|spots|round|2
drake|Böendrache,Wirbeldrache,Taifundrache|7fc8c8|f2fff4|f2f7ff|horns|none|round|3
jelly|Puffwolke,Nebelschirm,Gewitterschirm|e4ebff|ffffff|7f94d8|none|none|sleepy|0
stag|Federkitz,Windgams,Gipfelhirsch|d8c4a4|ffffff|7fa8e8|horns|socks|round|1`,
Licht:`stag|Glanzkitz,Lichthirsch,Himmelskönig|fff0c8|ffffff|f7b52e|antler|spots|round|3
quad|Sternkätzchen,Sonnenkatze,Sonnenlöwe|ffd98a|fffaf0|f28a2e|round|socks|round|2
jelly|Leuchtqualle,Laternenqualle,Sternenqualle|ffe58a|fffbe0|f59a4a|crown|spots|round|1
hopper|Schimmerhase,Mondhase,Vollmondhase|f5e6fa|ffffff|e8b84a|long|mask|sleepy|1
beetle|Glimmkäfer,Glanzflügel,Goldskarabäus|e8a92a|fff0b8|3f9a8c|horn|none|round|1
ghost|Lichtlein,Seelenlicht,Schutzgeist|fffbe6|ffe9a8|f7c04a|none|none|round|2
turtle|Strahlenkröte,Tempelkröte,Sonnenpanzer|c8d88a|fff6d0|f0a830|crown|none|sleepy|2`,
Schatten:`quad|Dämmerkatze,Nachtpanther,Leerenjäger|4a3a72|8f78c4|e25ad0|pointy|stripes|glow|2
ghost|Huschgeist,Spukgeist,Albtraum|5a4490|9a80d8|ff5a8c|none|none|glow|1
bat|Dunkelflatter,Nachtflügel,Blutmondfürst|3f3560|b890d8|e84a5f|pointy|none|glow|1
serp|Rußschlange,Giftschatten,Finsterhydra|3a3450|a86ad0|9fe04a|crest|stripes|glow|1
shroom|Düsterpilz,Fluchpilz,Moderkönig|6a4a9c|d8c8ea|a8f05a|none|spots|sleepy|0
bird|Rabenküken,Nachtrabe,Unheilskrähe|37304e|8a7aa8|f2c43a|tuft|none|sly|0
drake|Nachtling,Schattendrache,Finsterdrache|40305e|a07ad0|ff4f8a|horns|spots|glow|3`,
Kristall:`turtle|Splitterkröte,Prismakröte,Juwelentitan|4ab8a8|e0fff5|c07aff|none|spots|round|2
golem|Quarzling,Kristallwächter,Diamantkoloss|b8a0e8|ece0ff|5ae0e8|crown|none|glow|2
snail|Geodenschneck,Amethystschneck,Juwelenhaus|c8b8d8|f8f0ff|9a5ae0|antenna|none|round|1
crab|Quarzkrabbe,Rubinschere,Smaragdpanzer|d85a8a|ffe0ec|4ae0a8|horn|none|round|1
bat|Glasflatter,Prismaflügel,Spiegelfürst|8ad8e0|f0ffff|f07ac8|long|none|round|1
hog|Splitterigel,Kristalligel,Diamantigel|a8b8d0|ffffff|5ad0f0|round|mask|round|0
drake|Opalechse,Prismadrache,Kristalldrache|7ad0c8|fff0fa|f08ad8|horns|spots|sly|3`};
const LEG=`Feuer|drake|Ignarok|c42a1e|ffd070|ffe35a|crown
Wasser|serp|Thalassar|1f56b8|c8f4ff|5ff0e0|crown
Natur|stag|Sylvanor|3f7a42|eaf5c4|ff8fc0|antler
Blitz|bird|Voltarion|2f3a8c|ffe04a|fff27a|crest
Eis|quad|Glaziara|bfe6ff|ffffff|4a8fe8|crown
Erde|golem|Terragorn|7a5638|d8a868|ff9a4a|horns
Luft|fish|Zephyrion|7fb0f5|ffffff|ffe08a|crown
Licht|bird|Solanthe|fff0b0|ffffff|ff9f3a|crown
Schatten|ghost|Noctaris|2f2350|7a5ac0|ff4fc0|horns
Kristall|drake|Prismagor|9a7af0|f5eaff|4af0e0|crown`;
const SP=[],FAM=[];
for(const el of EL)for(const l of SRC[el].split('\n')){const[plan,nm,c,b,a,gear,pat,eye,rar]=l.split('|'),ids=[];nm.split(',').forEach((name,st)=>{ids.push(SP.length);SP.push({id:SP.length,name,el,plan,st,fam:FAM.length,c:parseInt(c,16),b:parseInt(b,16),a:parseInt(a,16),gear,pat,eye,rar:+rar})});FAM.push(ids)}
for(const l of LEG.split('\n')){const[el,plan,name,c,b,a,gear]=l.split('|');FAM.push([SP.length]);SP.push({id:SP.length,name,el,plan,st:2,leg:true,fam:FAM.length-1,c:parseInt(c,16),b:parseInt(b,16),a:parseInt(a,16),gear,pat:'spots',eye:'glow',rar:4})}
// Nur zu ihrer Jahreszeit zu finden
const SEA=`Natur|bird|Blumari|f7a8c8|fff6d8|7fd24c|tuft|0
Licht|crab|Sonnkrax|ffb83a|fff3c4|ff6a4a|antenna|1
Erde|ghost|Laubgeist|c8692f|f2c27a|e0a030|horns|2
Eis|shroom|Polarwicht|5f9fe0|ffffff|f4fbff|crown|3`;
for(const l of SEA.split('\n')){const[el,plan,name,c,b,a,gear,q]=l.split('|');FAM.push([SP.length]);SP.push({id:SP.length,name,el,plan,st:1,sea:+q+1,fam:FAM.length-1,c:parseInt(c,16),b:parseInt(b,16),a:parseInt(a,16),gear,pat:'spots',eye:'round',rar:3})}
for(const s of SP){const p=PLAN[s.plan],k=s.leg?1.42:s.sea?1.2:[.72,.95,1.18][s.st]*(1+s.rar*.03),j=(hash(s.fam,3)-.5)*8;s.base=[p[0]+j,p[1]-j,p[2]+j*.5,p[3]-j*.5].map(v=>Math.round(v*k));s.evo=s.leg||s.sea||s.st===2?0:s.st?34+s.rar*2:14+s.rar*2;s.next=s.evo?s.id+1:-1}
const spByName=n=>SP.find(s=>s.name===n);

// ===== Modelle =====
function creatureGeo(sp){const g=new Geo(),{el,gear,pat,eye}=sp,st=sp.st,sat=(c,k)=>{const h=hex(c),m=(h[0]+h[1]+h[2])/3;return h.reduce((a,v)=>a*256+Math.round(clamp((m+(v-m)*(1+k*.35))*(1-k*.13))*255),0)},C=sp.leg?sp.c:sat(sp.c,[0,.55,1.25][st]),B=sp.b,A=sp.leg?sp.a:sat(sp.a,[0,.2,.5][st]),D=dark(C,.32),L=lite(C,.22),EC=ELC[el];
  const two=f=>{f(-1);f(1)},hd=[1.22,1.04,.94][st],lg=[.72,1,1.18][st],bk=[.88,1,1.14][st];
  // Elementschmuck
  const deco=(x,y,z,s,rx=0,rz=0)=>{const R=(a,b=0)=>[rx+a,0,rz+b];
    if(el==='Feuer'){g.on(BN.FLAME,x,y,z);g.cone(x,y+s*.5,z,s*.34,s*1.15,0xff5a24,R(0),.9);g.cone(x-s*.18,y+s*.3,z,s*.2,s*.7,0xff8a2e,R(0,.35),.9);g.cone(x+s*.18,y+s*.3,z,s*.2,s*.7,0xff8a2e,R(0,-.35),.9);g.cone(x,y+s*.32,z+s*.12,s*.2,s*.62,0xffe45c,R(0),.95);g.off()}
    else if(el==='Wasser'){g.sph(x,y+s*.4,z,s*.09,s*.55,s*.34,lite(A,.25),R(-.35));g.sph(x,y+s*.25,z-s*.22,s*.08,s*.36,s*.24,A,R(-.7))}
    else if(el==='Natur'){for(const[r,q,k]of[[0,-.75,.8],[0,.75,.8],[-.5,0,1]])g.sph(x-q*s*.3,y+s*.32*k,z,s*.17,s*.48*k,s*.06,mix(0x4fae3a,A,.2),R(r,q));if(st>0){g.sph(x,y+s*.62,z+s*.1,s*.13,s*.13,s*.13,0xffe066);for(let k=0;k<5;k++)g.sph(x+Math.cos(k*1.257)*s*.19,y+s*.62+Math.sin(k*1.257)*s*.19,z+s*.08,s*.12,s*.12,s*.05,mix(A,0xffffff,.15))}}
    else if(el==='Blitz'){const q=[[0,.18,.5],[.13,.5,-.6],[0,.82,.5]];q.forEach(v=>g.box(x+v[0]*s,y+v[1]*s,z,s*.16,s*.5,s*.1,0xffe23a,[rx,0,rz+v[2]],.9,.03))}
    else if(el==='Eis'){for(const[a,q,k]of[[0,0,1],[.1,.5,.7],[-.1,-.5,.7]])g.cone(x-q*s*.45,y+s*.45*k,z,s*.17,s*1.05*k,k===1?0xa8ecff:0x7fd2f7,R(a,q),0,5)}
    else if(el==='Kristall'){for(const[a,q,k]of[[0,0,1],[.15,.55,.68],[-.1,-.55,.68]]){const cc=k===1?A:lite(C,.4),r=R(a,q);g.cyl(x-q*s*.4,y+s*.3*k,z,s*.13,s*.17,s*.6*k,cc,r,0,6);const m=eul(...r);g.cone(x-q*s*.4+m[3]*s*.42*k,y+s*.3*k+m[4]*s*.42*k,z+m[5]*s*.42*k,s*.17,s*.26,lite(cc,.35),r,0,6)}}
    else if(el==='Erde'){[[0,.16,0,.3],[.24,.06,.05,.2],[-.22,.08,-.05,.22]].forEach((v,k)=>g.sph(x+v[0]*s,y+v[1]*s,z+v[2]*s,v[3]*s,v[3]*s*1.1,v[3]*s,k?0x8a7560:A,[k,k*2,0],0,'ico'))}
    else if(el==='Luft'){g.on(BN.FLOAT);[[0,.25,.27],[.24,.16,.2],[-.24,.16,.2],[0,.12,.24]].forEach(v=>g.sph(x+v[0]*s,y+v[1]*s+s*.12,z,v[2]*s,v[2]*s*.85,v[2]*s,0xffffff));g.off()}
    else if(el==='Licht'){g.on(BN.FLOAT);for(let k=0;k<4;k++)g.box(x,y+s*.45,z,s*.62,s*.13,s*.1,0xffe27a,[rx,0,k*.785],.95,.05);g.sph(x,y+s*.45,z,s*.17,s*.17,s*.12,0xfffbe0,0,.95);g.off()}
    else{g.on(BN.FLAME,x,y,z);g.cone(x,y+s*.45,z,s*.3,s*1.05,0x6a35c8,R(0),0);g.cone(x-s*.16,y+s*.28,z,s*.18,s*.62,0x9a55f0,R(0,.4),.9);g.cone(x+s*.16,y+s*.28,z,s*.18,s*.62,0xd45af0,R(0,-.4),.9);g.off()}};
  // Augen: große, glänzende Comic-Augen
  const eyes=(x,y,z,r,tilt=0)=>two(s=>{const X=s*x;g.on(BN.BLINK,X,y,z);
    if(eye==='glow'){g.sph(X,y,z,r*.95,r*1.02,r*.5,dark(C,.75),[0,s*.35,0]);g.sph(X-s*r*.05,y-r*.02,z+r*.2,r*.72,r*(st?.55:.76),r*.42,A,[0,s*.35,s*(st?.35:0)],.95);g.sph(X-s*r*.1,y+r*.2,z+r*.55,r*.2,r*.2,r*.12,0xffffff,0,.95)}
    else{g.sph(X,y,z,r,r*1.18,r*.55,0xffffff,[0,s*.35,0]);const X2=X-s*r*.12;g.sph(X2,y-r*.06,z+r*.24,r*.72,r*.92,r*.42,mix(EC,0x30203a,.25),[0,s*.3,0]);g.sph(X2-s*r*.02,y-r*.04,z+r*.4,r*.45,r*.62,r*.32,0x16121f,[0,s*.3,0]);g.sph(X2+r*.2,y+r*.36,z+r*.6,r*.25,r*.28,r*.15,0xffffff,0,.95);g.sph(X2-r*.22,y-r*.38,z+r*.6,r*.13,r*.13,r*.09,0xffffff,0,.95)}g.off();
    if(eye==='sly'||(st===2&&eye==='round'))g.sph(X+s*r*.05,y+r*.86,z+r*.1,r*1.12,r*.5,r*.68,D,[0,s*.3,s*(st?.48:.34)]);
    if(eye==='sleepy')g.sph(X,y+r*.72,z+r*.1,r*1.12,r*.72,r*.72,mix(C,D,.4),[0,s*.3,s*-.12]);
    if(!st&&eye!=='glow')g.sph(X+s*r*.75,y-r*1.18,z-r*.08,r*.42,r*.25,r*.2,0xff8fa8)});
  // Ohren, Hörner, Kopfschmuck
  const head=(x,y,z,r)=>{const t=gear;
    if(t==='pointy')two(s=>{g.cone(s*r*.62,y+r*.95,z-r*.05,r*.36,r*(.9+st*.18),C,[-.1,0,-s*.32],0,8);g.cone(s*r*.61,y+r*.9,z+r*.08,r*.22,r*.62,mix(A,0xffc0c8,.35),[.02,0,-s*.32],0,8)});
    if(t==='round')two(s=>{g.sph(s*r*.72,y+r*.74,z-r*.1,r*.34,r*.36,r*.18,C);g.sph(s*r*.72,y+r*.73,z+r*.03,r*.2,r*.22,r*.1,mix(B,0xff9fb0,.35))});
    if(t==='long')two(s=>{g.sph(s*r*.45,y+r*1.45,z-r*.15,r*.23,r*.82,r*.14,C,[-.18,0,-s*(.16+st*.1)]);g.sph(s*r*.45,y+r*1.42,z-r*.02,r*.12,r*.6,r*.08,mix(A,0xffc0d0,.4),[-.18,0,-s*(.16+st*.1)])});
    if(t==='horn'){g.cone(x,y+r*1.02,z+r*.42,r*.24,r*(.7+st*.3),lite(A,.3),[.55,0,0],0,9);if(st===2)g.cone(x,y+r*.55,z+r*.85,r*.16,r*.45,lite(A,.4),[.9,0,0],0,9)}
    if(t==='horns')two(s=>{g.cone(s*r*.55,y+r*.95,z-r*.2,r*.19,r*(.62+st*.32),lite(A,.45),[-.55,0,-s*.35],0,9);if(st)g.cone(s*r*.85,y+r*.42,z-r*.3,r*.13,r*.5,lite(A,.35),[-.9,0,-s*.95],0,8)});
    if(t==='antler')two(s=>{const h=.5+st*.32,w=mix(0xe8cf9a,A,.35);g.cyl(s*r*.5,y+r*(.8+h*.4),z-r*.1,r*.09,r*.055,r*h*1.15,w,[-.15,0,-s*.45],0,7);for(let k=0;k<=st;k++){const q=.95+k*.34*h;g.cyl(s*r*(.62+k*.15),y+r*q,z+r*.08,r*.06,r*.03,r*.5,w,[.5,0,-s*(k%2?.2:1.25)],0,6)}if(st&&el!=='Eis')g.sph(s*r*(.75+st*.08),y+r*(1+h*.62),z,r*.15,r*.15,r*.15,A,0,el==='Licht'?.95:0)});
    if(t==='crest')for(let k=0;k<3+st;k++)g.cone(x,y+r*(.98-Math.abs(k-1)*.07),z+r*(.35-k*.34),r*.17,r*(.55+st*.14),k%2?lite(A,.2):A,[.35-k*.5,0,0],0,7);
    if(t==='tuft'){two(s=>g.sph(s*r*.2,y+r*1.12,z,r*.14,r*.38,r*.1,A,[0,0,-s*.55]));g.sph(x,y+r*1.18,z,r*.13,r*.42,r*.1,lite(A,.15));if(st)two(s=>g.cone(s*r*.68,y+r*.9,z-r*.1,r*.16,r*.6,D,[0,0,-s*.55],0,6))}
    if(t==='fin'){g.sph(x,y+r*.95,z-r*.15,r*.08,r*(.5+st*.12),r*.5,A,[-.35,0,0]);two(s=>g.sph(s*r*1.02,y+r*.05,z-r*.15,r*.32,r*.36,r*.07,lite(A,.2),[0,s*.5,s*.3]))}
    if(t==='antenna')two(s=>{g.cyl(s*r*.4,y+r*1.18,z+r*.15,r*.05,r*.035,r*.72,D,[.15,0,-s*.38],0,6);g.sph(s*r*.55,y+r*1.55,z+r*.21,r*.14,r*.14,r*.14,A,0,el==='Blitz'||el==='Licht'?.95:0)});
    if(t==='crown'){const n=5;for(let k=0;k<n;k++){const a=k/n*6.283;g.cone(x+Math.sin(a)*r*.42,y+r*(1+.08*st),z+Math.cos(a)*r*.42-r*.05,r*.12,r*(.36+st*.12),A,[Math.cos(a)*.22,0,-Math.sin(a)*.22],el==='Licht'?.95:0,6)}g.torus(x,y+r*.86,z-r*.05,r*.45,r*.075,lite(A,.2))}};
  const muzzle=(y,z,r,w=1)=>{g.sph(0,y,z,r*.46*w,r*.34,r*.36,B);g.sph(0,y+r*.17,z+r*.33,r*.13,r*.1,r*.1,0x2a1f2c);g.sph(0,y-r*.12,z+r*.28,r*.17,r*.07,r*.08,0x7a2f3f)};
  const mouth=(y,z,r)=>{g.sph(0,y,z,r*.2,r*.1,r*.08,0x6e2438);if(st===2)two(s=>g.cone(s*r*.13,y-r*.02,z+r*.06,r*.045,r*.13,0xffffff,[Math.PI,0,0],0,5))};
  const beak=(y,z,r,k=1)=>{g.cone(0,y,z,r*.26,r*.6*k,mix(0xffb52e,A,.2),[1.75,0,0],0,8);g.cone(0,y-r*.14,z-r*.05,r*.18,r*.36*k,0xe08a20,[1.5,0,0],0,8)};
  const leg=(bone,x,z,h,r,c=C,ft=D)=>{g.on(bone,x,h,z);g.cyl(x,h*.55,z,r*.86,r*1.1,h*.95,c,0,0,10);g.sph(x,r*.62,z+r*.28,r*1.08,r*.68,r*1.35,ft);g.off()};
  const spots=(cx,cy,cz,rx,ry,rz,n,col)=>{for(let k=0;k<n;k++){const a=hash(k,sp.fam)*2.6-1.3+Math.PI,t=.5+hash(k,sp.fam+9)*.9,q=[Math.sin(t)*Math.sin(a),Math.cos(t),Math.sin(t)*Math.cos(a)],r=.05+hash(k,7)*.05;g.sph(cx+q[0]*rx*.96,cy+q[1]*ry*.96,cz+q[2]*rz*.96,r*1.2,r*.7,r*1.2,col,[q[2]*1.2,0,-q[0]*1.2],0,'lo')}};
  const bands=(cx,cy,cz,rx,ry,rz,n,col)=>{for(let k=0;k<n;k++){const t=(k+.5)/n*1.3-.65,q=Math.sqrt(1-t*t);g.sph(cx,cy+ry*.05,cz+rz*t,rx*q*1.035,ry*q*1.035,rz*.075,col)}};
  const pattern=(cx,cy,cz,rx,ry,rz)=>{if(pat==='spots')spots(cx,cy,cz,rx,ry,rz,6+st*3,D);if(pat==='stripes')bands(cx,cy,cz,rx,ry,rz,3+st,mix(D,A,sp.el==='Blitz'?.2:0))};
  const mask=(y,z,r)=>{if(pat==='mask')two(s=>g.sph(s*r*.4,y+r*.02,z-r*.12,r*.46,r*.5,r*.3,D,[0,s*.4,s*.3]))};
  const P=sp.plan;
  if(P==='quad'){const h=.34*lg,by=h+.3*bk,hr=.36*hd,hy=by+.3+.1*st,hz=.42+.04*st,ft=pat==='socks'?dark(C,.55):C;
    leg(BN.LEGA,-.2,.25,h+.12,.105,ft,ft);leg(BN.LEGB,.2,.25,h+.12,.105,ft,ft);leg(BN.LEGB,-.2,-.3,h+.12,.115,ft,ft);leg(BN.LEGA,.2,-.3,h+.12,.115,ft,ft);
    g.sph(0,by,-.03,.31*bk,.29*bk,.46,C);g.sph(0,by-.06,.12,.25*bk,.24*bk,.36,B);pattern(0,by,-.03,.31*bk,.29*bk,.46);
    if(st)for(let k=0;k<9;k++){const a=k/9*6.283;g.sph(Math.sin(a)*.24*(1+st*.12),by+.16+Math.cos(a)*.23*(1+st*.12),.27,.15,.2,.13,st>1?A:B,[0,0,-a])}
    g.sph(0,hy,hz,hr,hr*.9,hr*.88,C);mask(hy,hz+hr*.7,hr);muzzle(hy-hr*.32,hz+hr*.72,hr);eyes(hr*.42,hy+hr*.1,hz+hr*.72,hr*.29);head(0,hy,hz,hr);
    g.on(BN.TAIL,0,by+.05,-.42);g.sph(0,by+.16,-.58,.12,.13,.24,C,[.7,0,0]);g.sph(0,by+.38,-.72,.15+.03*st,.24,.15,C,[-.2,0,0]);g.off();deco(0,by+.46,-.73,.42+st*.12,-.15);if(st===2)deco(0,by+.26,-.12,.36,-.4)}
  else if(P==='hopper'){const hr=.36*hd,by=.42+.08*st,hy=by+.42+.06*st;two(s=>{const b=s<0?BN.LEGA:BN.LEGB;g.on(b,s*.2,.35,0);g.sph(s*.22,.28,-.04,.15,.24,.22,C);g.sph(s*.22,.075,.12,.11,.075,.26,pat==='socks'?A:L);g.off();g.sph(s*.24,by+.08,.2,.075,.17,.08,pat==='socks'?A:C,[-.6,0,s*.35])});
    g.sph(0,by,0,.28*bk,.34*bk,.27*bk,C);g.sph(0,by-.02,.1,.2*bk,.26*bk,.2*bk,B);g.sph(0,hy,.08,hr,hr*.92,hr*.9,C);mask(hy,.08+hr*.72,hr);muzzle(hy-hr*.34,.08+hr*.74,hr,.8);eyes(hr*.45,hy+hr*.08,.08+hr*.74,hr*.3);head(0,hy,.08,hr);g.sph(0,by-.1,-.3,.15,.15,.15,B);deco(0,by-.06,-.36,.3+st*.12,-.6);if(st)g.torus(0,by+.27,.03,.2,.06+.02*st,A);if(st===2)two(s=>deco(s*.27,by+.24,-.08,.26,0,-s*.7))}
  else if(P==='stag'){const h=.5*lg+.06,by=h+.24,hr=.27*hd,hy=by+.46+.1*st,hz=.44;const ft=pat==='socks'?B:C;leg(BN.LEGA,-.15,.24,h+.1,.07,ft,D);leg(BN.LEGB,.15,.24,h+.1,.07,ft,D);leg(BN.LEGB,-.15,-.27,h+.1,.075,ft,D);leg(BN.LEGA,.15,-.27,h+.1,.075,ft,D);
    g.sph(0,by,0,.24*bk,.25*bk,.42,C);g.sph(0,by-.07,.08,.2*bk,.19*bk,.32,B);spots(0,by,0,.24*bk,.25*bk,.42,pat==='spots'?9:0,B);g.cyl(0,by+.24,.32,.17,.13,.46,C,[.4,0,0]);if(st)g.sph(0,by+.12,.42,.17,.22,.12,B,[.3,0,0]);
    g.sph(0,hy,hz,hr,hr*.95,hr,C);g.sph(0,hy-hr*.3,hz+hr*.85,hr*.52,hr*.42,hr*.6,B);g.sph(0,hy-hr*.12,hz+hr*1.36,hr*.17,hr*.13,hr*.1,0x2a1f2c);eyes(hr*.55,hy+hr*.14,hz+hr*.66,hr*.32);two(s=>g.sph(s*hr*1.05,hy+hr*.55,hz-hr*.15,hr*.46,hr*.2,hr*.14,C,[0,s*.4,s*.35]));head(0,hy,hz-.02,hr);
    deco(0,by+.12,-.4,.3+st*.1,-.6);if(st)deco(0,by+.2,-.05,.28+st*.06,-.2);if(st===2)two(s=>{g.on(s<0?BN.WINGL:BN.WINGR,s*.2,by+.2,0);for(let k=0;k<3;k++)g.sph(s*(.4+k*.1),by+.34+k*.08,-.08-k*.1,.3,.05,.13,k?lite(A,.3*k):A,[0,s*.4,s*.55]);g.off()})}
  else if(P==='bird'){const hr=.34*hd,by=.42+.1*st,hy=by+.36+.08*st;two(s=>{g.on(s<0?BN.LEGA:BN.LEGB,s*.12,.25,0);g.cyl(s*.12,.15,.02,.03,.035,.28,0xf0a030,0,0,6);[-.4,0,.4].forEach(a=>g.sph(s*.12+Math.sin(a)*.08,.03,.09,.03,.03,.09,0xf0a030,[0,a,0],0,'lo'));g.off()});
    g.sph(0,by,0,.31*bk,.34*bk,.32*bk,C,[.2,0,0]);g.sph(0,by-.02,.12,.24*bk,.28*bk,.23*bk,B);g.sph(0,hy,.1,hr,hr*.95,hr*.94,C);mask(hy,.1+hr*.74,hr);if(pat!=='mask')two(s=>g.sph(s*hr*.36,hy-.02,.1+hr*.56,hr*.42,hr*.46,hr*.36,B));eyes(hr*.42,hy+hr*.06,.1+hr*.78,hr*.3);beak(hy-hr*.18,.1+hr*1.05,hr,.8+st*.2);head(0,hy,.08,hr);
    two(s=>{g.on(s<0?BN.WINGL:BN.WINGR,s*.26,by+.14,0);const n=3+st;for(let k=0;k<n;k++)g.sph(s*(.38+k*.075*(1+st*.3)),by+.1-k*.03,-.04-k*.09,.17+st*.07,.05,.13,k%2?A:k?D:C,[0,s*(.25+k*.3),-s*(.2-k*.05)]);g.off()});for(let k=-1;k<2;k++)g.sph(k*.1,by-.12,-.4,.08,.04,.2+st*.07,k?D:A,[-.35,k*.4,0]);if(st)deco(0,by+.1,-.3,.3+st*.08,-.9)}
  else if(P==='bat'){const r=.36*hd,y=.78+.06*st;g.sph(0,y,0,r,r*.95,r*.88,C);g.sph(0,y-.09,.12,r*.72,r*.66,r*.66,B);eyes(r*.42,y+.07,r*.74,r*.3);mouth(y-r*.3,r*.84,r);two(s=>g.cone(s*r*.16,y-r*.42,r*.82,r*.06,r*.18,0xffffff,[Math.PI,0,0],0,5));head(0,y,0,r);
    two(s=>{g.on(s<0?BN.WINGL:BN.WINGR,s*r*.8,y+.05,0);const w=.62+st*.2;g.cyl(s*(r*.8+w*.42),y+.16,-.05,.035,.03,w*.95,D,[0,0,-s*1.25],0,6);for(let k=0;k<3;k++)g.sph(s*(r*.75+w*(.26+k*.27)),y+.04-k*.02,-.05,w*.2,.21+st*.04-k*.035,.035,k%2?mix(A,C,.2):A,[0,0,s*(.25-k*.2)]);g.cone(s*(r*.8+w*.88),y+.36,-.05,.05,.14,lite(A,.5),0,0,6);g.off();g.sph(s*.12,y-r*.95,.06,.06,.09,.07,D)});if(st)deco(0,y+r*.7,-.16,.28+st*.08,-.7);g.on(BN.TAIL,0,y-.2,-.25);g.cone(0,y-.2,-.46,.07,.34,D,[-1.9,0,0]);g.off()}
  else if(P==='drake'||P==='raptor'){const dr=P==='drake',hr=.33*hd,h=.3*lg+.04,by=h+.3*bk,hy=by+.5+.1*st,hz=.2+.04*st;two(s=>{const b=s<0?BN.LEGA:BN.LEGB;g.on(b,s*.19,by,0);g.sph(s*.21,h*.9,-.02,.14*bk,.23*bk,.19*bk,C);g.sph(s*.21,.08,.08,.115,.08,.19,C);[-1,0,1].forEach(k=>g.cone(s*.21+k*.06,.06,.27,.028,.08,0xfff3dc,[1.5,0,0],0,5));g.off();const ay=by+.17,big=dr?.8:1;g.sph(s*.27*bk,ay,.18,.07*big,.17*big,.075*big,C,[-.9,0,s*.35]);g.sph(s*.27*bk,ay-.09,.3,.075*big,.06,.075,L)});
    g.sph(0,by,-.04,.28*bk,.38*bk,.29*bk,C,[.18,0,0]);g.sph(0,by-.02,.07,.21*bk,.32*bk,.22*bk,B,[.12,0,0]);for(let k=0;k<3;k++)g.sph(0,by-.18+k*.15,.245*bk+.02-k*.012,.13*bk,.018,.05,dark(B,.13));pattern(0,by,-.06,.29*bk,.38*bk,.29*bk);
    g.cyl(0,(by+.2+hy)/2,hz*.45,.19*bk,.15,hy-by-.12,C,[.22,0,0]);g.sph(0,(by+.24+hy)/2,hz*.45+.09,.11,(hy-by)*.42,.1,B,[.22,0,0]);g.sph(0,hy,hz,hr,hr*.9,hr*.95,C);g.sph(0,hy-hr*.28,hz+hr*.72,hr*.6,hr*.42,hr*.55,L);two(s=>g.sph(s*hr*.2,hy-hr*.08,hz+hr*1.22,hr*.06,hr*.05,hr*.05,D));mouth(hy-hr*.5,hz+hr*1.06,hr*1.5);eyes(hr*.52,hy+hr*.2,hz+hr*.66,hr*.29);head(0,hy,hz-.03,hr);
    g.on(BN.TAIL,0,by-.1,-.25);for(let k=0;k<5;k++)g.sph(0,by-.16-k*.03+(k>2?(k-2)*.07:0),-.3-k*.14,.17-k*.026,.16-k*.024,.15,C);g.off();deco(0,by-.1,-.96,.3+st*.12,-.5);for(let k=0;k<2+st;k++)g.cone(0,by+.34-k*.17,-.22-k*.09,.07,.18+st*.03,A,[-.9-k*.25,0,0],0,6);
    if(dr)two(s=>{g.on(s<0?BN.WINGL:BN.WINGR,s*.16,by+.24,-.2);const w=.36+st*.3;g.cyl(s*(.16+w*.42),by+.24+w*.36,-.26,.045,.03,w*1.1,C,[0,0,-s*.85],0,7);for(let k=0;k<3;k++)g.sph(s*(.2+w*(.3+k*.28)),by+.24+w*(.16+k*.16),-.27,w*.2,w*(.4-k*.06),.03,k%2?A:mix(A,C,.3),[0,0,-s*(.15+k*.3)]);g.off()});else if(st===2)two(s=>deco(s*.24,by+.28,-.1,.3,-.2,-s*.6))}
  else if(P==='ape'){const hr=.34*hd,by=.48+.1*st,hy=by+.42+.1*st;two(s=>{leg(s<0?BN.LEGA:BN.LEGB,s*.2,0,.28,.15*bk);g.on(s<0?BN.ARMA:BN.ARMB,s*.34*bk,by+.2,0);g.sph(s*.38*bk,by+.02,.08,.13*bk,.29,.14*bk,C,[-.25,0,s*.25]);g.sph(s*.44*bk,by-.24,.16,.14*bk,.13,.15*bk,pat==='mask'?A:D);g.off()});
    g.sph(0,by,0,.35*bk,.38*bk,.31*bk,C);g.sph(0,by-.03,.11,.26*bk,.29*bk,.23*bk,B);g.sph(0,hy,.1,hr*1.05,hr*.92,hr*.92,C);mask(hy,.1+hr*.74,hr);muzzle(hy-hr*.3,.1+hr*.78,hr*1.15);eyes(hr*.42,hy+hr*.14,.1+hr*.74,hr*.24);head(0,hy,.08,hr);if(st)two(s=>deco(s*.32*bk,by+.3,-.04,.26+st*.1,0,-s*.5));deco(0,by+.16,-.26,.3+st*.12,-.5)}
  else if(P==='golem'){const u='ico',by=.55+.1*st,hr=.27*hd,hy=by+.46+.06*st;const R=(x,y,z,a,b,c,col,k)=>g.box(x,y,z,a,b,c,col,[hash(k,1)*.3-.15,hash(k,2)*.4-.2,hash(k,3)*.3-.15],0,.09);two(s=>{const b=s<0?BN.LEGA:BN.LEGB,o=s<0?BN.ARMA:BN.ARMB;g.on(b,s*.2,.35,0);R(s*.2,.17,.02,.25*bk,.34,.28*bk,D,s+3);g.off();g.on(o,s*.42*bk,by+.2,0);R(s*.45*bk,by+.1,.02,.23*bk,.3,.24*bk,C,s+5);R(s*.52*bk,by-.2,.1,.29*bk,.32,.3*bk,L,s+8);g.off()});
    R(0,by,0,.62*bk,.52*bk,.46*bk,C,2);R(0,by-.12,.16*bk,.4*bk,.28*bk,.2,B,4);R(0,hy,.08,hr*2,hr*1.6,hr*1.7,L,1);eyes(hr*.42,hy+.02,.08+hr*.88,hr*.32);head(0,hy-hr*.12,.05,hr);if(pat!=='none')two(s=>g.sph(s*.3*bk,by+.27*bk,0,.17*bk,.09,.17*bk,A));if(pat==='stripes')for(let k=0;k<2;k++)g.box(0,by+.02+k*.14,.235*bk,.36*bk,.035,.03,A,0,.0);two(s=>deco(s*.34*bk,by+.28*bk,-.04,.3+st*.1,-.1,-s*.45));if(st===2)deco(0,by+.2,-.22,.5,-.4)}
  else if(P==='beetle'){const r=.44*bk,y=.36+.06*st;for(let k=0;k<3;k++)two(s=>{g.on((k+(s>0?1:0))%2?BN.LEGA:BN.LEGB,s*.3,y,0);g.cyl(s*(r+.02),y*.52,-.24+k*.26,.045,.04,y*1.05,D,[0,0,s*.5],0,7);g.sph(s*(r+.13),.045,-.22+k*.27,.07,.045,.09,D);g.off()});
    g.sph(0,y+.02,-.06,r*.92,r*.62,r*1.12,D);two(s=>g.sph(s*.05,y+.13,-.1,r*.88,r*.72,r*1.06,C,[0,s*.05,-s*.13]));g.box(0,y+.13+r*.66,-.12,.03,.05,r*1.45,D,[0,0,0],0,.01);if(pat==='spots')spots(0,y+.13,-.1,r*.9,r*.74,r*1.06,7+st*2,A);const hr=.27*hd,hz=r*.92;g.sph(0,y+.08,hz,hr,hr*.88,hr*.85,L);eyes(hr*.52,y+.14,hz+hr*.62,hr*.36);mouth(y-hr*.12,hz+hr*.84,hr*1.2);head(0,y+.05,hz,hr*1.08);if(st)two(s=>g.cone(s*.17,y-.02,hz+hr*1.05,.05,.28+st*.06,A,[1.4,-s*.35,0],0,7));deco(0,y+.1+r*.55,-.3,.32+st*.13,-.4);if(st===2)two(s=>deco(s*r*.55,y+.12+r*.4,-.12,.3,-.2,-s*.6))}
  else if(P==='crab'){const r=.42*bk,y=.4+.05*st;for(let k=0;k<3;k++)two(s=>{g.on((k+(s>0?1:0))%2?BN.LEGA:BN.LEGB,s*.3,y,0);g.cyl(s*(r+.08),y*.6,-.2+k*.17,.05,.05,.32,D,[0,0,s*1.05],0,7);g.cone(s*(r+.24),y*.28,-.2+k*.17,.05,.34,C,[Math.PI,0,-s*.2],0,7);g.off()});
    g.sph(0,y,0,r*1.12,r*.68,r*.86,C);g.sph(0,y-.08,.06,r*.98,r*.5,r*.8,B);pattern(0,y,0,r*1.12,r*.68,r*.86);two(s=>{const q=(.2+st*.05)*(s>0?1.2:1),x=s*(r+.24),z=.32;g.cyl(s*(r+.05),y+.06,.2,.075,.075,.36,D,[.7,0,-s*1],0,8);g.sph(x,y+.18,z,q,q*.92,q*.7,A);g.cone(x-s*q*.42,y+.2+q*.95,z+.02,q*.42,q*1.15,A,[0,0,s*.32],0,8);g.cone(x+s*q*.48,y+.2+q*.85,z+.02,q*.32,q*.9,lite(A,.2),[0,0,-s*.26],0,8);g.cyl(s*.15,y+r*.72,.2,.04,.035,.24,C,0,0,7)});eyes(.155,y+r*1.02,.24,.125*hd);mouth(y+.03,r*.84,r*.7);if(gear!=='antenna')head(0,y+r*.12,-.05,r*.62);deco(0,y+r*.5,-.2,.32+st*.14,-.3);if(st===2)two(s=>deco(s*r*.7,y+r*.35,-.1,.3,0,-s*.6))}
  else if(P==='turtle'){const h=.24*lg+.05,y=h+.18,r=.42*bk;[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>leg(a*b>0?BN.LEGA:BN.LEGB,a*.3*bk,b*.26,h+.06,.12*bk,C,C));g.sph(0,y,0,r,r*.5,r*1.1,B);g.sph(0,y+.1,-.03,r*1.06,r*.92,r*1.14,A);g.torus(0,y+.05,-.03,r*1.02,.075,lite(A,.25));for(let k=0;k<6;k++){const a=k/6*6.283;g.sph(Math.sin(a)*r*.68,y+.1+r*.62,-.03+Math.cos(a)*r*.74,.13*bk,.07,.13*bk,dark(A,.22),[Math.cos(a)*.75,0,-Math.sin(a)*.75])}g.sph(0,y+.1+r*.89,-.03,.15*bk,.05,.15*bk,dark(A,.22));
    const hr=.28*hd,hy=y+.2+.06*st,hz=r+.2;g.cyl(0,y+.09,r*.98,.13,.13,.3,C,[1.05,0,0]);g.sph(0,hy,hz,hr,hr*.92,hr*.95,C);mouth(hy-hr*.35,hz+hr*.84,hr);eyes(hr*.48,hy+hr*.12,hz+hr*.66,hr*.3);head(0,hy,hz,hr);g.on(BN.TAIL,0,y,-r);g.cone(0,y,-r-.14,.08,.3,C,[-1.7,0,0]);g.off();deco(0,y+.06+r*.84,-.03,.36+st*.18);if(st)two(s=>deco(s*r*.6,y+r*.62,-.12,.26+st*.08,-.1,-s*.6))}
  else if(P==='snail'){const r=.36*bk;g.sph(0,.13,0,.24,.14,.6,C);g.sph(0,.09,.02,.27,.09,.62,B);g.sph(0,.36,.42,.17,.32,.17,C,[-.25,0,0]);const hr=.25*hd,hy=.62+.04*st;g.sph(0,hy,.4,hr,hr*.95,hr*.9,C);mouth(hy-hr*.4,.4+hr*.82,hr);eyes(hr*.48,hy+hr*.06,.4+hr*.66,hr*.32);head(0,hy,.36,hr);
    const y=.38+r*.62,z=-.16;g.sph(0,y,z,r*.62,r*1.02,r*1.02,A);for(const s of[-1,1]){[.8,.52,.26].forEach((q,k)=>g.torus(s*r*(.3+k*.15),y+(k?.02*k:0),z+k*.02,r*q,r*.17,k%2?A:lite(A,.35),[0,0,Math.PI/2],0,16,6));g.sph(s*r*.72,y+.05,z+.05,r*.13,r*.16,r*.16,A)}for(let k=0;k<5+st;k++){const a=k*.5-1.2;g.sph(0,y+Math.cos(a)*r*1,z-Math.sin(a)*r*1,r*.2,r*.13,r*.16,lite(A,.35),[-a,0,0])}deco(0,y+r*.78,z-.03,.34+st*.17,-.15);if(st)two(s=>deco(s*r*.55,y+r*.32,z-.1,.24+st*.08,0,-s*.8))}
  else if(P==='blob'){const r=.46*bk,h=r*(.86+.1*st);g.sph(0,h*.82,0,r,h*.9,r*.95,C);g.sph(0,.12,0,r*1.18,.14,r*1.12,dark(C,.12));for(let k=0;k<6;k++){const a=k*1.05+.4;g.sph(Math.sin(a)*r*1.05,.1,Math.cos(a)*r,.14,.1,.14,C)}g.sph(-r*.38,h*1.3,r*.45,r*.2,h*.13,r*.1,lite(C,.6),[-.5,0,.5]);eyes(r*.42,h*.95,r*.82,r*.27);mouth(h*.58,r*.9,r*.95);if(pat==='spots')spots(0,h*.82,0,r,h*.9,r*.95,8,A);two(s=>g.sph(s*r*1.05,h*.6,.1,.13,.11,.12,L));head(0,h*.95,0,r*.8);deco(0,h*1.6,-.08,.34+st*.12);if(st)two(s=>deco(s*r*.72,h*1.2,-.1,.24+st*.08,0,-s*.7))}
  else if(P==='hog'){const r=.4*bk,y=.42+.04*st;[[-1,1],[1,1],[-1,-1],[1,-1]].forEach(([a,b])=>leg(a*b>0?BN.LEGA:BN.LEGB,a*.2,b*.2,.2,.09,B,D));g.sph(0,y,-.04,r,r*.92,r*1.08,D);g.sph(0,y-.05,.12,r*.86,r*.78,r*.86,C);g.sph(0,y-.16,.12,r*.7,r*.6,r*.78,B);
    for(let i=0;i<4;i++)for(let k=0;k<7;k++){const t=.25+i*.42,a=Math.PI+(k-3)*.47+(i%2)*.2,q=[Math.sin(t)*Math.sin(a),Math.cos(t),Math.sin(t)*Math.cos(a)],L0=.26+st*.09,m=r*1.0+L0*.35;const ico=el==='Feuer'?.9:el==='Blitz'?.9:0;g.cone(q[0]*m,y+q[1]*m*.92,-.04+q[2]*m*1.06,.065,L0,(i+k)%3===0?lite(A,.3):A,[Math.atan2(q[2],q[1]),0,-Math.asin(clamp(q[0],-1,1))],(i+k)%3===0?ico:0,6)}
    const hr=.27*hd,hz=.36;g.sph(0,y-.02,hz,hr,hr*.9,hr*.85,C);mask(y-.02,hz+hr*.7,hr);g.cone(0,y-.09,hz+hr*1.05,hr*.42,hr*.75,B,[1.62,0,0],0,10);g.sph(0,y-.08,hz+hr*1.42,.055,.05,.05,0x2a1f2c);eyes(hr*.5,y+.07,hz+hr*.64,hr*.31);two(s=>g.sph(s*hr*.82,y+hr*.7,hz-.02,hr*.28,hr*.3,hr*.13,C));if(st===2)deco(0,y+r*.8,-.1,.45,-.3)}
  else if(P==='fish'){const r=.36*bk,y=.72+.05*st,l=.52+.1*st;g.sph(0,y,0,r,r*.92,l,C);g.sph(0,y-.09,.05,r*.88,r*.72,l*.92,B);pattern(0,y,0,r,r*.92,l);eyes(r*.62,y+.07,l*.68,r*.3);mouth(y-.12,l*.94,r*1.1);head(0,y,.05,r*.86);two(s=>{g.on(s<0?BN.WINGL:BN.WINGR,s*r*.8,y-.05,0);g.sph(s*(r+.16+st*.08),y-.09,-.02,.22+st*.1,.045,.16+st*.05,A,[0,s*.45,-s*.2]);g.off()});g.on(BN.TAIL,0,y,-l*.85);g.sph(0,y,-l*.95,.09,.13,.2,C);two(s=>g.sph(0,y+s*.16,-l*1.22,.045,.26+st*.05,.13,A,[-s*.75,0,0]));g.off();deco(0,y+r*.78,-.12,.34+st*.12,-.4);if(st===2)two(s=>deco(s*r*.72,y+r*.5,-.14,.26,-.3,-s*.6))}
  else if(P==='jelly'){const r=.42*bk,y=.95+.05*st;g.sph(0,y,0,r,r*.78,r,C);g.cyl(0,y-.1,0,r*1.02,r*.99,.14,L,0,0,18);for(let k=0;k<10;k++){const a=k/10*6.283;g.sph(Math.sin(a)*r*.98,y-.18,Math.cos(a)*r*.98,.1,.09,.1,A)}g.sph(0,y-.16,0,r*.7,.2,r*.7,B);if(pat==='spots')spots(0,y,0,r,r*.78,r,8,lite(C,.55));eyes(r*.42,y+.02,r*.84,r*.27);mouth(y-.13,r*.98,r*.8);for(let k=0;k<6+st;k++){const a=k/(6+st)*6.283+.3,x=Math.sin(a)*r*.6,z=Math.cos(a)*r*.6,n=5+st;g.on(BN.TENT,x,y-.2,z);for(let j=0;j<n;j++)g.sph(x,y-.24-j*.1,z,.062-j*.006,.075,.062-j*.006,k%2?A:B,0,0,'lo');g.off()}if(gear!=='none')head(0,y-.05,0,r*.85);deco(0,y+r*.68,0,.32+st*.14);if(st===2)two(s=>deco(s*r*.7,y+r*.42,0,.26,0,-s*.7))}
  else if(P==='ghost'){const r=.37*bk,y=.88+.06*st;g.sph(0,y,0,r,r*1.05,r*.92,C);g.cyl(0,y-.24,0,r*1.03,r*.99,.44,C,0,0,16);for(let k=0;k<8;k++){const a=k/8*6.283,x=Math.sin(a)*r*.8,z=Math.cos(a)*r*.76;g.on(BN.TENT,x,y-.35,z);g.cone(x,y-.62,z,.15,.42+.08*(k%2)+st*.05,k%2?L:C,[Math.PI,0,0],0,8);g.off()}g.sph(0,y-.14,.1,r*.7,r*.6,r*.82,B);eyes(r*.42,y+.06,r*.78,r*.31);mouth(y-.18,r*.92,r*1.1);if(gear!=='none')head(0,y,0,r);two(s=>{g.on(BN.FLOAT);g.sph(s*(r+.17),y-.12,.18,.12,.14,.12,L);if(st)[-1,0,1].forEach(k=>g.cone(s*(r+.17)+k*.06,y-.28,.22,.03,.13,A,[Math.PI,0,0],0,5));g.off()});deco(0,y+r*.92,-.03,.36+st*.16);if(st===2)two(s=>deco(s*r*.8,y+.32,-.14,.32,0,-s*.7))}
  else if(P==='shroom'){const r=.27*bk,y=.34+.05*st,cr=.46+st*.08;two(s=>{g.on(s<0?BN.LEGA:BN.LEGB,s*.13,.15,0);g.sph(s*.14,.07,.05,.11,.075,.15,dark(B,.2));g.off();g.sph(s*(r+.05),y+.02,.1,.07,.12,.08,B,[-.4,0,s*.5])});g.cyl(0,y,0,r*1.08,r*.86,.5,B,0,0,14);g.sph(0,.14,0,r*1.08,.12,r*1.08,B);eyes(r*.48,y+.03,r*.84,r*.36);mouth(y-.12,r*.96,r*1.2);const cy=y+.27+.09*st;g.cyl(0,cy-.1,0,r*.8,r*.7,.3,B);g.sph(0,cy+.03,0,cr*1.02,.1,cr*1.02,dark(B,.12));g.sph(0,cy+.07,0,cr,cr*(.62+.12*st),cr,C);for(let k=0;k<8;k++){const a=k*2.4,t=.35+(k%3)*.36;g.sph(Math.sin(t)*Math.sin(a)*cr*.97,cy+.07+Math.cos(t)*cr*(.62+.12*st)*.97,Math.sin(t)*Math.cos(a)*cr*.97,.09,.045,.09,A,[Math.sin(t)*Math.cos(a)*1.1,0,-Math.sin(t)*Math.sin(a)*1.1],0,'lo')}for(let k=0;k<14;k++){const a=k/14*6.283;g.box(Math.sin(a)*cr*.62,cy-.05,Math.cos(a)*cr*.62,.02,.05,cr*.5,dark(B,.2),[0,a,0],0,.005)}if(st)two(s=>{const x=s*cr*.72;g.cyl(x,.12+.04*st,-.2,.05,.05,.22,B);g.sph(x,.25+.04*st,-.2,.14,.1,.14,C)});deco(0,cy+cr*.62,0,.3+st*.14);if(st===2)deco(0,cy+.12,-.36,.36,-1)}
  else if(P==='serp'){const n=11,r=.19*bk;for(let k=0;k<n;k++){const t=k/(n-1),a=t*5.2+2.6,q=.36*(1-t*.25);g.sph(Math.sin(a)*q,r*.95+t*t*.12,Math.cos(a)*q-.08,r*(.55+t*.5),r*(.55+t*.45),r*(.62+t*.5),k%2&&pat==='stripes'?A:C)}const hr=.3*hd,ny=.62+.1*st;for(let k=0;k<5;k++){const t=k/4;g.sph(0,.28+t*(ny-.1),.02+Math.sin(t*3)*.13,r*1.05,r*1.05,r,k%2&&pat==='stripes'?A:C);g.sph(0,.27+t*(ny-.1),.1+Math.sin(t*3)*.13,r*.8,r*.85,r*.72,B)}const hy=ny+.3,hz=.18;if(st)two(s=>g.sph(s*.2,hy-.2,.06,.16+st*.05,.27+st*.03,.06,mix(C,A,.35),[0,0,s*.2]));g.sph(0,hy,hz,hr,hr*.82,hr*1.05,C);g.sph(0,hy-hr*.25,hz+hr*.5,hr*.74,hr*.44,hr*.72,L);mouth(hy-hr*.42,hz+hr*1.12,hr);eyes(hr*.55,hy+hr*.2,hz+hr*.7,hr*.3);g.box(0,hy-hr*.5,hz+hr*1.32,.03,.012,.17,0xe8406a,[.2,0,0],0,.004);head(0,hy,hz-.04,hr);deco(0,.32,-.44,.3+st*.12,-.3);if(st)deco(0,hy-.16,-.08,.3+st*.08,-.8);if(st===2&&!sp.leg)two(s=>{const x=s*.36,y=hy-.22;for(let k=0;k<4;k++)g.sph(s*(.1+k*.085),.42+k*.12,.04,.095,.1,.095,C);g.sph(x,y,.16,.15,.13,.19,C);two(e=>g.sph(x+e*.07,y+.05,.29,.04,.05,.03,A,0,.95))})}
  if(sp.leg){g.on(BN.SPINY,0,0,0);for(let k=0;k<6;k++){const a=k*1.047;g.box(Math.sin(a)*.95,.75+.18*(k%2),Math.cos(a)*.95,.12,.24,.12,A,[.3,a,.78],.95,.03)}g.off()}
  return g}
const CS=[.72,.88,1.04];
const cMesh={};
const creatureMesh=id=>cMesh[id]||(cMesh[id]=R.mesh(creatureGeo(SP[id])));
const crScale=sp=>sp.leg?1.25:CS[sp.st];
