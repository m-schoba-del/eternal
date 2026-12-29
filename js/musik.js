'use strict';
// ===== Musik: ein Refrain für das ganze Spiel, dazu für jeden Ort eine eigene Strophe =====
// Melodie: Stufe.Länge in Sechzehnteln, ' höher, , tiefer, # erhöht, - Pause
const MEL={
  // Der Ohrwurm: ein Rhythmus, der mit den Akkorden wandert und am Ende nach Hause kommt
  H:{a:'1 5 6 4 1 5 4 5:1',m:"3.3 2.3 3.2 5.4 3.4|2.3 1.3 2.2 5,.8|1.3 7,.3 1.2 3.4 1.4|6,.3 1.3 2.2 3.8|3.3 2.3 3.2 5.4 1'.4|7.3 6.3 7.2 5.8|6.3 5.3 4.2 3.4 1.4|2.3 3.3 2.2 1.8"},
  Hm:{a:'1 5M 6 4 1 5M 4 5M:1',m:"3.3 2.3 3.2 5.4 3.4|2.3 1.3 2.2 5,.8|1.3 7,.3 1.2 3.4 1.4|6,.3 1.3 2.2 4.8|3.3 2.3 3.2 5.4 1'.4|7#.3 1'.3 7#.2 5.8|6.3 5.3 4.2 3.4 1.4|2.3 4.3 2.2 1.8"},
  // Der große Bogen
  R:{a:'4 5 3 6 4 5 1 1',m:"6.6 5.2 6.4 1'.4|7.6 6.2 5.8|5.3 5.3 6.2 7.4 5.4|1'.6 7.2 6.8|6.3 5.3 4.2 6.4 1'.4|7.3 1'.3 2'.2 7.8|1'.3 7.3 5.2 3.4 5.4|1'.12 -.4"},
  dorf:{a:'6 4 1 5 6 4 5 5',m:"3.4 3.2 2.2 1.4 6,.4|4.4 4.2 3.2 1.8|5.4 5.2 3.2 1.4 3.4|2.12 -.4|3.4 3.2 2.2 1.4 3.4|4.4 5.2 6.2 1'.8|7.4 6.2 5.2 6.4 7.4|5.4 -.4 5.4 5.4"},
  wald:{a:'1 4 1 5 6 4 5 1',m:"5.2 5.2 6.2 5.2 3.4 1.4|4.2 4.2 5.2 4.2 1'.8|5.2 5.2 6.2 5.2 3.4 5.4|2.2 3.2 4.2 2.2 5.8|6.2 6.2 7.2 6.2 1'.4 6.4|4.2 4.2 5.2 6.2 1'.8|7.2 6.2 5.2 4.2 2.4 7,.4|1.4 3.4 1.8"},
  kueste:{a:'1 1 4 5 1 6 4:5 1',m:"1.3 3.3 5.4 6.2 5.4|3.3 5.3 3.4 1.2 3.4|4.3 6.3 1'.4 6.2 4.4|5.3 4.3 2.4 2.2 5,.4|1.3 3.3 5.4 6.2 5.4|6.3 1'.3 6.4 5.2 3.4|4.3 6.3 4.2 5.4 2.4|1.3 1.3 1.10"},
  glut:{a:'1 1 6 7 1 4 5M 1',m:"1.4 1.2 2.2 3.4 5.4|4.2 3.2 2.2 3.2 1.8|6,.4 1.4 3.4 1.4|2.6 4.2 2.8|5.4 5.2 6.2 5.4 3.4|4.2 5.2 6.2 4.2 1'.8|7#.4 5.4 2.4 5.4|1.12 -.4"},
  frost:{a:'1 3 4 1 6 4 2 5',m:"5.6 3.2 5.2 1'.2|7.8 5.4|6.6 4.2 6.2 1'.2|5.12|3.6 1.2 3.2 6.2|1'.8 6.4|4.4 3.4 2.4|5.10 -.2"},
  sturm:{a:'1 7 1 4 1 7 5 1',m:"1.4 3.2 5.4 3.2|4.2 5.2 4.2 2.4 7,.2|1.4 3.2 5.4 1'.2|7.2 6.2 5.2 4.6|5.2 6.2 5.2 3.4 1.2|4.2 5.2 4.2 2.4 7,.2|5,.4 2.2 4.4 2.2|1.6 1.4 -.2"},
  schatten:{a:'1 6 4 5M 1 6 4 5M',m:"1.2 3.2 5.2 1'.2 7#.4 5.4|6.2 5.2 3.2 1.2 3.8|4.2 6.2 1'.2 4'.2 3'.4 1'.4|7#.4 5.4 2.8|1.2 3.2 5.2 1'.2 7#.4 5.4|6.2 5.2 3.2 1.2 6.8|4.4 3.4 4.4 6.4|5.12 -.4"},
  wueste:{a:'1 1 5M 1 4 1 5M 1',m:"5.4 5.2 6.2 5.2 4.2 3.4|4.2 3.2 1.4 3.8|2.3 4.3 5.2 6.4 5.4|3.6 2.2 1.8|1'.4 1'.2 2'.2 1'.2 7#.2 6.4|5.3 6.3 5.2 3.8|2.2 4.2 5.2 7#.2 2'.4 7#.4|1'.12 -.4"},
  // Weites Land: ruhiges Thema für das Dorf, erst allein, dann mit ganzem Orchester
  land:{a:'1:1 6:6 3:3 7:7 1:1 6:6 4:4 5:5',m:"1.6 5.2 5.8|6.6 5.2 3.8|5.6 3.2 2.4 3.4|2.12 -.4|1.6 5.2 1'.8|1'.4 6.4 5.4 3.4|4.6 3.2 1.4 4.4|5.12 -.4"},
  land2:{a:'6:6 3:3 7:7 1:1 6:6 3:3 4:4 5M:5M',m:"1'.6 7.2 6.4 1'.4|7.6 5.2 3.8|2'.6 1'.2 7.4 5.4|1'.12 -.4|3'.6 2'.2 1'.4 6.4|7.4 5.4 3'.8|2'.4 1'.4 6.4 4.4|5.8 7#.8"},
  tiefe:{a:'1 3 4 1 3 4 7 1',m:"1.3 5.3 4.2 3.4 5.4|7.6 5.2 3.8|4.3 6.3 5.2 4.4 2.4|3.12 -.4|1'.3 7.3 5.2 7.4 5.4|6.3 1'.3 7.2 6.8|4.4 2.2 4.2 7.4 2.4|1.12 -.4"},
  zahnrad:{a:'1 1 7 5 1 4 5M 1',m:"1.2 3.2 1.2 5.2 4.2 3.2 2.4|1.2 3.2 1.2 5.2 1'.8|7.2 4.2 7.2 4.2 6.4 4.4|5.4 3.4 2.8|1.2 3.2 1.2 5.2 4.2 3.2 2.4|6.2 1'.2 6.2 4.2 3.8|2.4 5.4 7#.4 2'.4|1'.12 -.4"},
  garten:{a:'1 6 4 5 6 4 2 5',m:"3.4 5.4 1'.4|6.8 5.4|4.4 6.4 1'.4|7.8 5.4|6.4 5.4 3.4|4.4 6.4 5.4|4.4 3.4 2.4|5.12"},
  kampf:{a:'1 1 6 7 1 1 6 7',m:"1.2 1.2 3.2 1.2 5.3 4.3 3.2|4.3 3.3 1.2 7,.4 1.4|3.2 3.2 5.2 3.2 1'.3 7.3 6.2|7.3 5.3 4.2 2.4 4.4|1.2 1.2 3.2 1.2 5.3 4.3 3.2|4.3 5.3 7.2 1'.8|1'.3 7.3 6.2 5.4 3.4|2.3 4.3 7.2 2'.8"},
  kampf2:{a:'1 4 1 7 1 4 3 1',m:"1.3 3.3 4.2 5.4 3.4|4.3 6.3 5.2 4.8|5.3 7.3 1'.2 7.4 5.4|4.3 2.3 3.2 7,.8|1.3 3.3 4.2 5.4 3.4|4.3 6.3 7.2 1'.8|3'.3 2'.3 1'.2 7.4 5.4|4.3 5.3 7.2 1'.8"},
  boss:{a:'1 6 4 5M 1 6 4 5M',m:"1.6 7#,.2 1.4 3.4|6.6 5.2 3.8|4.6 3.2 4.4 6.4|5.8 7#.8|1'.6 7#.2 1'.4 5.4|6.3 5.3 3.2 1.8|4.3 3.3 4.2 6.4 1'.4|7#.4 2'.4 5.8"},
  fan:{a:'1 4 5:1 1',m:"5,.2 1.2 3.2 5.6 3.4|6.3 5.3 4.2 3.4 1.4|2.3 3.3 2.2 1'.8|1'.16"},
  aus:{a:'6 4 2 5',m:"3.4 2.2 1.2 3.8|1.4 6,.4 4,.8|4.4 3.4 2.8|5,.16"},
  stufe:{a:'1:5 1',m:"1.2 3.2 5.2 1'.2 7.2 2'.6|3'.12 -.4"},fang:{a:'4:5 1',m:"6.3 1'.3 6.2 7.3 2'.3 7.2|1'.12 -.4"}};
const SKA={dur:[0,2,4,5,7,9,11],moll:[0,2,3,5,7,8,10],dor:[0,2,3,5,7,9,10]};
// Begleitung: [Sechzehntel, Akkordton, Länge, Stärke]
const BASS={ruhig:[[0,0,6,1],[8,2,6,.8]],pop:[[0,0,3,1],[3,0,3,.7],[6,2,4,.85],[10,0,2,.7],[12,2,2,.8],[14,1,2,.7]],acht:[0,2,4,6,8,10,12,14].map((s,i)=>[s,i===7?2:0,2,i%2?.75:1]),kal:[[0,0,3,1],[6,2,3,.9],[10,2,2,.7],[12,3,3,.9]],rock:[[0,0,2,1],[2,0,1,.6],[3,0,1,.7],[4,3,2,.9],[6,0,2,.8],[8,0,2,1],[10,0,1,.6],[11,0,1,.7],[12,3,2,.9],[14,2,2,.8]],funk:[[0,0,2,1],[3,3,1,.8],[6,0,2,.9],[8,0,1,.6],[10,2,2,.9],[12,3,1,.8],[14,1,2,.8]],stampf:[[0,0,4,1],[6,0,2,.8],[8,0,4,1],[12,2,2,.8],[14,0,2,.7]],walz:[[0,0,5,1],[8,2,3,.6]],jig:[[0,0,4,1],[6,2,4,.85]],lang:[[0,0,15,1]]};
const COMP={schlag:[[0,'*',3,1],[4,'*',2,.75],[6,'*',2,.55],[10,'*',2,.7],[12,'*',2,.8],[14,'*',2,.55]],off:[[2,'*',1.6,.9],[6,'*',1.6,.8],[10,'*',1.6,.9],[14,'*',1.6,.75]],huepf:[[0,0,1.6,1],[2,'+',1.4,.6],[4,2,1.6,.8],[6,'+',1.4,.6],[8,0,1.6,.95],[10,'+',1.4,.6],[12,2,1.6,.8],[14,'+',1.4,.65]],arp:[0,1,2,3,2,1,2,3].map((n,i)=>[i*2,n,3,i%4?.65:.9]),arp16:[0,1,2,3,1,2,3,4,2,3,4,3,2,1,2,1].map((n,i)=>[i,n,1.6,i%4?.6:.95]),stich:[[0,'*',2,1],[3,'*',2,.8],[6,'*',3,.9]],treib:[0,2,3,4,6,7,8,10,11,12,14,15].map(s=>[s,s%4===3?1:0,1.2,s%4?.6:1]),walz:[[4,'*',3,.8],[8,'*',3,.7]],arp3:[0,1,2,3,2,1].map((n,i)=>[i*2,n,3,i%3?.65:.9]),jig:[[0,0,2,.8],[2,'*',1.5,.5],[4,'*',1.5,.8],[6,2,2,.8],[8,'*',1.5,.5],[10,'*',1.5,.8]]};
const TROM={episch:{taiko:'9.....5.7...5.6.',tom3:'..........5....6',tamb:'....4.......4...'},atem:{taiko:'6.........4.....'},leicht:{shaker:'5353535353535353',rim:'....7.......7...',kick:'9.......8.......'},pop:{kick:'9.....7.8.......',snare:'....8.......8...',hat:'7.5.7.5.7.5.7.55',shaker:'3333333333333333'},wald:{holz:'8..5..7.....7...',holz2:'....6.....6...6.',shaker:'6.3.6.3.6.3.6.3.',kick:'8.......7.......'},insel:{kick:'8.......8.......',conga:'....7.6.....7.66',conga2:'..6....7..6....7',shaker:'6353635363536353',rim:'...6......6.....'},stamm:{taiko:'9.....7.8.....6.',tom2:'....7..5....7.77',tom1:'...5......5.....',shaker:'5.3.5.3.5.3.5.3.'},frost:{schelle:'7...4...4...',kick:'6...........',besen:'....4...4...'},jig:{kick:'9.....8.....',tamb:'7.4.6.7.4.6.',conga:'..5.6...5.66',snare:'......6.....'},dunkel:{kick:'8.........7.....',rim:'....5.......5..4',tom3:'..........5...6.'},kampf:{kick:'9..7..8.9..7..8.',snare:'....9.......9..5',hat:'7373737373737373',tamb:'....6.......6...'},kampf2:{kick:'9.....8..78.....',snare:'....9..4.4..9...',hat:'7.557.557.557.55',conga:'...6..6....6..6.'},boss:{kick:'9.7.8.7.9.7.8.7.',taiko:'9.....8.9..8..8.',snare:'....9.......9.55',hat:'6464646464646464'}};
const FILL={16:{snare:'........6.677789',tom1:'........8.8.....',tom2:'..........8.8...',tom3:'............8.88'},12:{tom1:'......8.7...',tom2:'........8.7.',tom3:'..........88'}};
// Teile: [Melodie, Mitspieler, Änderungen]  m Melodie, d verdoppelt, h zweite Stimme, b Bass, c Begleitung, a Läufe, p Fläche, t Schlagzeug, l leises Schlagzeug, f Übergang, x Becken
const LIED={
  eigen:{n:'Schatten der Zeit'},letzte:{n:'Letzte Minute'},
  dorf:{n:'Weites Land',ml:1.4,bpm:66,k:62,s:'moll',i:{m:'floete',d:'streicher',h:'geige',b:'bass',c:'harfe',a:'harfe',p:'streicher'},bs:'ruhig',co:'stich',ar:'arp',tr:'episch',lt:'atem',f:[['land','pa',{r:4}],['land','map',{v:.68}],['land','mdhbpal',{v:.85,i:{m:'geige',d:'floete',h:'streicher'}}],['land2','mdhbptax',{v:1.15,i:{m:'blech',d:'chor',h:'streicher',p:'chor'}}],['Hm','mhbpal',{i:{m:'floete'},v:.72}],['land2','mdhbptafx',{v:1.25,i:{m:'geige',d:'blech',h:'chor'}}],['land','mbpa',{i:{m:'celesta'},v:.8}]]},
  dorfalt:{n:'Eternal, das Dorflied',bpm:116,k:60,s:'dur',i:{m:'pfeife',d:'glocke',h:'floete',b:'bass',c:'uku',a:'marimba',p:'streicher'},bs:'pop',co:'schlag',ar:'arp',tr:'pop',lt:'leicht',f:[['H','mcbl'],['H','mdhcbtafx'],['dorf','mcablp'],['R','mhdcbtpafx'],['H','mdhcbtpafx'],['dorf','dal',{i:{d:'kalimba'}}]]},
  wald:{n:'Smaragdwald',ml:0.9,bpm:112,k:62,s:'dur',i:{m:'floete',d:'pizz',h:'pfeife',b:'bass',c:'pizz',a:'marimba',p:'streicher'},bs:'ruhig',co:'huepf',ar:'arp',tr:'wald',lt:'leicht',f:[['wald','mcbl'],['wald','mdhcbtf'],['H','mdhcbtapfx'],['R','mcbpla'],['wald','mdhcbtaf'],['H','mdhcbtapfx']]},
  kueste:{n:'Perlenküste',ml:1.55,bpm:104,k:65,s:'dur',i:{m:'steel',d:'floete',h:'steel',b:'bass',c:'gitarre',a:'marimba',p:'streicher'},bs:'kal',co:'off',ar:'arp',tr:'insel',lt:'insel',f:[['kueste','mcbl'],['kueste','mdhcbtaf'],['H','mdhcbtapfx'],['R','mdcbtp',{i:{m:'floete',d:'steel'}}],['kueste','mhcbtaf'],['H','mdhcbtapfx']]},
  glut:{n:'Glutberge',ml:1.35,bpm:108,k:57,s:'moll',i:{m:'blech',d:'geige',h:'blech',b:'synbass',c:'gitarre',a:'gitarre',p:'chor'},bs:'stampf',co:'stich',ar:'arp',tr:'stamm',lt:'stamm',f:[['glut','mbtc'],['glut','mdhbtcpf'],['Hm','mdhbtcapfx'],['glut','dabtp'],['R','mhbtcpfx'],['Hm','mdhbtcapfx']]},
  frost:{n:'Frostgipfel',ml:1.5,bpm:138,k:64,s:'dur',z:12,i:{m:'celesta',d:'floete',h:'geige',b:'bass',c:'harfe',a:'harfe',p:'streicher'},bs:'walz',co:'walz',ar:'arp3',tr:'frost',lt:'frost',f:[['frost','map'],['frost','mdhcbpl'],['H','mdhcbpat',{o:1}],['R','mdcbpta',{i:{m:'geige',d:'celesta'}}],['frost','mdabp'],['H','mdhcbpatx',{o:1}]]},
  sturm:{n:'Sturminseln',ml:2.1,lv:0.85,bpm:184,k:62,s:'dor',z:12,i:{m:'geige',d:'pfeife',h:'akkordeon',b:'bass',c:'akkordeon',a:'gitarre',p:'streicher'},bs:'jig',co:'jig',ar:'arp3',tr:'jig',lt:'jig',f:[['sturm','mcbl'],['sturm','mdhcbtf'],['H','mdhcbtafx',{k:5,s:'dur'}],['sturm','mabt',{i:{m:'akkordeon'}}],['R','mdhcbtpafx',{k:5,s:'dur'}],['H','mdhcbtpafx',{k:5,s:'dur'}]]},
  schatten:{n:'Schattenreich',bpm:96,k:60,s:'moll',i:{m:'celesta',d:'chor',h:'geige',b:'bass',c:'pizz',a:'harfe',p:'chor'},bs:'ruhig',co:'huepf',ar:'arp',tr:'dunkel',lt:'dunkel',f:[['schatten','mcb'],['schatten','mdcbtaf'],['Hm','mhcbtap',{i:{m:'geige',h:'streicher'}}],['schatten','map',{i:{m:'harfe'}}],['Hm','mdhcbtapfx']]},
  wueste:{n:'Sternenwüste',ml:1.5,bpm:100,k:62,s:'moll',i:{m:'geige',d:'harfe',h:'floete',b:'bass',c:'gitarre',a:'harfe',p:'streicher'},bs:'kal',co:'stich',ar:'arp',tr:'insel',lt:'stamm',f:[['wueste','mbl'],['wueste','mdbctaf'],['Hm','mdhcbtapf',{i:{m:'floete',h:'geige'}}],['wueste','mapb',{i:{m:'harfe'}}],['R','mdcbtpaf',{k:3,s:'dur'}],['Hm','mdhcbtapfx']]},
  tiefe:{n:'Klingende Tiefe',ml:1.3,bpm:92,k:62,s:'dor',i:{m:'kalimba',d:'celesta',h:'geige',b:'bass',c:'harfe',a:'glocke',p:'chor'},bs:'ruhig',co:'stich',ar:'arp',tr:'dunkel',lt:'leicht',f:[['tiefe','map'],['tiefe','mdcbpl'],['H','mdhcbtapf',{k:5,s:'dur'}],['tiefe','mhcbta',{i:{m:'floete'}}],['R','mdcbtpaf',{k:5,s:'dur'}],['tiefe','mdhcbtpx',{i:{m:'geige',h:'streicher'}}]]},
  zahnrad:{n:'Zahnradstadt',ml:1.35,bpm:124,k:59,s:'moll',i:{m:'marimba',d:'pizz',h:'akkordeon',b:'synbass',c:'pizz',a:'marimba',p:'streicher'},bs:'funk',co:'huepf',ar:'arp16',tr:'pop',lt:'stamm',f:[['zahnrad','mcbl'],['zahnrad','mdhcbtf',{i:{m:'akkordeon',h:'streicher'}}],['Hm','mdhcbtafx',{i:{m:'akkordeon'}}],['zahnrad','mabl',{i:{m:'pizz'}}],['R','mdhcbtpafx',{k:3,s:'dur'}],['zahnrad','mdhcbtapx']]},
  garten:{n:'Garten der Zeit',ml:1.35,bpm:132,k:65,s:'dur',z:12,i:{m:'floete',d:'celesta',h:'geige',b:'bass',c:'harfe',a:'harfe',p:'streicher'},bs:'walz',co:'walz',ar:'arp3',tr:'frost',lt:'frost',f:[['garten','map'],['garten','mdhcbpl'],['H','mdhcbpat'],['garten','mcba',{i:{m:'celesta',d:'floete'}}],['R','mdhcbpta',{i:{m:'geige',d:'floete'}}],['H','mdhcbpatx']]},
  kampf:{n:'Kampf',ml:1.35,lv:0.8,bpm:150,k:64,s:'moll',i:{m:'lead',d:'blech',h:'blech',b:'synbass',c:'gitarre',a:'lead',p:'streicher'},bs:'rock',co:'stich',ar:'arp16',tr:'kampf',lt:'kampf',f:[['kampf','mcbtx'],['kampf','mdhcbtpf'],['H','mdhcbtpfx',{k:3,s:'dur'}],['kampf','mcbta',{var:1}],['R','mdhcbtpfx',{k:3,s:'dur'}],['H','mdhcbtpafx',{k:3,s:'dur'}]]},
  kampf2:{n:'Kampf zwei',ml:1.5,lv:0.85,bpm:142,k:62,s:'dor',i:{m:'blech',d:'lead',h:'lead',b:'synbass',c:'epiano',a:'marimba',p:'streicher'},bs:'funk',co:'stich',ar:'arp',tr:'kampf2',lt:'kampf2',f:[['kampf2','mcbtx'],['kampf2','mdhcbtaf'],['H','mdhcbtpafx',{k:5,s:'dur'}],['kampf2','mcbta',{var:1}],['R','mdhcbtpfx',{k:5,s:'dur'}],['H','mdhcbtpafx',{k:5,s:'dur'}]]},
  boss:{n:'Bosskampf',ml:1.15,lv:0.88,bpm:162,k:62,s:'moll',i:{m:'blech',d:'chor',h:'streicher',b:'synbass',c:'streicher',a:'lead',p:'chor'},bs:'acht',co:'treib',ar:'arp16',tr:'boss',lt:'stamm',f:[['boss','cbtx',{r:4}],['boss','mcbtp'],['boss','mdhcbtpf'],['Hm','mdhcbtpafx'],['boss','dcbla'],['Hm','mdhcbtpafx',{k:2}]]},
  legende:{n:'Legenden',ml:1.8,lv:0.85,bpm:138,k:58,s:'dur',i:{m:'chor',d:'blech',h:'streicher',b:'synbass',c:'harfe',a:'harfe',p:'streicher'},bs:'acht',co:'stich',ar:'arp16',tr:'boss',lt:'stamm',f:[['R','mdhcbtpfx'],['boss','mdhcbtpf',{k:-3,s:'moll',i:{m:'blech',d:'chor'}}],['H','mdhcbtpafx'],['R','mapb'],['Hm','mdhcbtpfx',{k:-3,s:'moll'}],['H','mdhcbtpafx',{k:2}]]},
  sieg:{n:'Sieg',ml:1.15,bpm:132,k:60,s:'dur',i:{m:'blech',d:'glocke',h:'blech',b:'bass',c:'uku',a:'marimba',p:'streicher'},bs:'pop',co:'schlag',ar:'arp',tr:'pop',lt:'leicht',ab:1,f:[['fan','mdhcbtpx',{bs:'stampf'}],['H','mcbla',{i:{m:'pfeife'},v:.7}],['dorf','mcblp',{i:{m:'floete'},v:.7}],['R','mcblpa',{i:{m:'pfeife'},v:.75}]]},
  lose:{n:'',bpm:104,k:60,s:'dur',aus:1,i:{m:'floete',b:'bass',p:'streicher',a:'harfe'},bs:'lang',ar:'arp',f:[['aus','mbpa']]},
  level:{n:'',bpm:150,k:62,s:'dur',aus:1,i:{m:'glocke',d:'blech',h:'blech',b:'bass',a:'harfe',p:'streicher'},bs:'stampf',ar:'arp16',f:[['stufe','mdhbap']]},
  caught:{n:'',bpm:140,k:60,s:'dur',aus:1,i:{m:'blech',d:'glocke',h:'blech',b:'bass',c:'uku',p:'streicher'},bs:'stampf',co:'stich',f:[['fang','mdhbcp']]}};
// Klangfarbe des Kampfes je Gebiet: Tonhöhe und Solist der Strophe
const rgO=o=>typeof WORT!=='undefined'&&o>=WORT&&o<WORT+10?8:typeof ORT_9!=='undefined'&&o>=ORT_9&&o<ORT_9+18?9+((o-ORT_9)/6|0):clamp((o/10|0)+1,1,7);
const FARBE=[null,[0,'floete'],[1,'steel'],[-2,'blech'],[2,'celesta'],[0,'akkordeon'],[-4,'chor'],[3,'chor'],[-1,'geige'],[2,'kalimba'],[-3,'akkordeon'],[1,'harfe']];
const LAUT={uku:.5,gitarre:.42,harfe:.5,pizz:.6,marimba:.52,kalimba:.55,steel:.72,glocke:.3,celesta:.72,epiano:.4,pfeife:.72,floete:.72,geige:.62,akkordeon:.55,streicher:.3,chor:.42,blech:.68,lead:.62,bass:.62,synbass:.5,pauke:.7};
const TLAUT={kick:.72,snare:.55,besen:.3,clap:.5,hat:.24,offen:.24,shaker:.24,tamb:.26,schelle:.26,rim:.3,holz:.34,holz2:.3,tom1:.6,tom2:.65,tom3:.7,conga:.42,conga2:.38,taiko:.6,becken:.42,anlauf:.3};
const LAGE={pizz:-1,harfe:0,marimba:0,chor:0,geige:0,celesta:1,glocke:1,pfeife:1,floete:1,steel:0,kalimba:1,blech:0,lead:0,akkordeon:1};
const BREIT={p:.9,c:.7,a:.7,d:.45,h:.45},ORT_PAN={m:0,d:.2,h:-.2,b:0,c:-.25,a:.25,p:0,t:0},HALL={m:.3,d:.35,h:.35,b:.03,c:.22,a:.32,p:.45,t:.1};

const Satz={
  mel(t){return t.split('|').map(T=>T.trim().split(/\s+/).map(q=>{const m=q.match(/^(-|[1-7])(#?)([',]*)\.(\d+)$/);if(!m)throw Error('Note '+q);return{st:m[1]==='-'?null:+m[1]-1,k:m[2]?1:0,o:(m[3].match(/'/g)||[]).length-(m[3].match(/,/g)||[]).length,d:+m[4]}}))},
  // Dreiertakt: vier Viertel auf drei stauchen
  drei(T){const s=T.map(n=>n.d).join(' '),M={'3 3 2 4 4':[2,2,2,4,2],'3 3 2 8':[2,2,2,6],'6 2 4 4':[4,2,4,2],'6 2 8':[4,2,6],'12 4':[10,2]}[s];return M?T.map((n,i)=>({...n,d:M[i]})):T},
  ton(s,st,k,o){return SKA[s][((st%7)+7)%7]+12*Math.floor(st/7)+k+12*o},
  akk(s,a){const M=/M$/.test(a),g=parseInt(a)-1,t=[0,2,4].map(i=>this.ton(s,g+i,0,0));if(M)t[1]=t[0]+4;return t.map(x=>x%12)},
  bau(key){const[nm,rg]=key.split(':'),L=LIED[nm],F=rg&&FARBE[rg],Z=L.z||16,sp=60/L.bpm/4,ev=[],spr=new Set();let pos=0,ab=0;
    const no=(st,ch,ins,m,d,v)=>{ev.push([st,ch,ins,Math.round(m),d*sp,v])};
    L.f.forEach(([mn,fl,op={}],fi)=>{const M=MEL[mn],T0=this.mel(M.m).map(T=>Z===12?this.drei(T):T),C=M.a.split(' '),s=op.s||L.s,key0=L.k+(op.k||0)+(F?F[0]:0),I={...L.i,...(op.i||{})},V=op.v||1,has=x=>fl.includes(x),mit=!F||!op.var;if(F&&op.var)I.m=F[1];const bars=op.r||T0.length;
      for(let q=0;q<bars;q++){const P=pos+q*Z,hc=C[q%C.length].split(':'),A=x=>hc.length>1&&x>=Z/2?hc[1]:hc[0],ak=x=>this.akk(s,A(x)).map(v=>(v+key0)%12),letz=q===bars-1,G=T0[q%T0.length];
        const nah=(pc,lo)=>lo+((pc-lo)%12+12)%12,vo=(x,lo)=>ak(x).map(p=>nah(p,lo)).sort((a,b)=>a-b);
        // Melodie, Verdopplung, zweite Stimme
        let x=0;for(const n of G){if(n.st!==null){const m=key0+this.ton(s,n.st,n.k,n.o),be=x%8===0?1:x%4===0?.92:.84,d=n.d*(n.d>4?.94:.88);const hb=I=>12*(LAGE[I]||0);
          if(has('m'))no(P+x,'m',I.m,m+hb(I.m)+(op.o&&I.m==='celesta'?0:0),d,be*V*(L.ml||1));
          if(has('d')&&I.d)no(P+x,'d',I.d,m+hb(I.d)+(has('m')&&LAGE[I.d]===LAGE[I.m]&&I.d!=='chor'?(I.d==='glocke'||I.d==='floete'||I.d==='pfeife'?0:0):0),d,be*V*(has('m')?.5:1));
          if(has('h')&&I.h&&n.d>1){let b=null;for(const p of ak(x)){let c=nah(p,m-9);while(c>m-3)c-=12;if(b===null||c>b)b=c}if(b!==null&&m-b<=12)no(P+x,'h',I.h,b+hb(I.h),d,be*V*.5)}}x+=n.d}
        if(x!==Z)throw Error(nm+' '+mn+' Takt '+(q+1)+' hat '+x);
        if(has('b'))for(const[st,g,d,v]of BASS[op.bs||L.bs]){if(st>=Z)continue;const a=ak(st),r=nah(a[0],33),t=g===0?r:g===3?r+12:g===2?(nah(a[2],r)):nah(a[1],r);no(P+st,'b',I.b,t,d*.92,v*V)}
        if(has('c')&&I.c)for(const[st,g,d,v]of COMP[op.co||L.co]){if(st>=Z)continue;const W=vo(st,I.c==='pizz'||I.c==='streicher'?52:57);if(g==='*')W.forEach((t,j)=>no(P+st+(I.c==='uku'||I.c==='gitarre'||I.c==='harfe'?j*.09:0),'c',I.c,t,d,v*.7*V));else if(g==='+')W.slice(1).forEach(t=>no(P+st,'c',I.c,t+12*(I.c==='pizz'?0:0),d,v*.7*V));else no(P+st,'c',I.c,g===0?nah(ak(st)[0],45):nah(ak(st)[Math.min(2,g)],45),d,v*V)}
        if(has('a')&&I.a)for(const[st,g,d,v]of COMP[op.ar||L.ar]){if(st>=Z)continue;const W=vo(st,64);no(P+st,'a',I.a,W[g%3]+12*(g/3|0),d,v*.62*V)}
        if(has('p')&&I.p){const H_=hc.length>1?[[0,Z/2],[Z/2,Z/2]]:[[0,Z]];for(const[st,d]of H_)vo(st,55).forEach((t,j)=>no(P+st,'p',I.p,t,d*.98,.8*V))}
        const TR=has('t')?TROM[L.tr]:has('l')?TROM[L.lt]:null;if(TR){const lv=(has('t')?1:.7)*V,fi_=has('f')&&letz&&has('t');for(const k in TR)for(let i=0;i<Z;i++){const c=TR[k][i];if(!c||c==='.')continue;if(fi_&&i>=Z/2&&k!=='kick'&&k!=='taiko')continue;ev.push([P+i,'t',k,0,.5,Math.pow(+c/9,1.4)*lv])}if(fi_)for(const k in FILL[Z])for(let i=0;i<Z;i++){const c=FILL[Z][k][i];if(c&&c!=='.')ev.push([P+i,'t',k,0,.5,Math.pow(+c/9,1.4)*lv*.9])}}
        if(has('x')&&q===0){ev.push([P,'t','becken',0,2,V]);if(L.tr==='boss'||L.tr==='stamm')ev.push([P,'t','taiko',0,1,1])}
      }
      pos+=bars*Z;if(L.ab&&!fi)ab=pos});
    ev.sort((a,b)=>a[0]-b[0]);for(const e of ev)spr.add(e[1]==='t'?'D:'+e[2]:'I:'+e[2]+':'+Satz.ra(e[2],e[3]));
    return{key,n:L.n,sp,len:pos,ab,aus:L.aus,ev,spr:[...spr]}},
  ra(i,m){return /bass|pauke/.test(i)?Math.round(m/4)*4:Math.round((m-1)/3)*3+1}};
