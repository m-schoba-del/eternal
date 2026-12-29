'use strict';
// ===== Runensteine: Form = wen es trifft, Farbe = Element, Zeichen = was es tut =====
const GL={
  flamme:'M0-20C4-10 14-6 14 6A14 14 0 0 1-14 6C-14 0-9-3-8-10C-4-8-3-5-3-2C1-7 2-13 0-20Z',
  biss:'M-21-14Q0-29 21-14L18-6 13-9 9 2 4-10 0-6-4-10-9 2-13-9-18-6ZM-18 16Q0 28 18 16L16 9 11 12 7 4 3 13 0 10-3 13-7 4-11 12-16 9Z',
  krallen:'M-15-19C-5-8-5 8-17 19C-12 4-12-6-15-19ZM0-21C10-8 9 9-3 21C3 5 3-6 0-21ZM15-19C24-8 22 8 11 19C17 4 18-6 15-19Z',
  schild:'M0-20L16-14V1C16 11 9 17 0 21C-9 17-16 11-16 1V-14Z',
  welle:'M-21 14C-21-9-4-20 9-15C18-11 20-2 14 2C13-5 4-7 0 0C-3 6 5 11 21 10V17H-21Z',
  tropfen:'M0-20C8-8 13-2 13 7A13 13 0 0 1-13 7C-13-2-8-8 0-20Z',
  blatt:'M-13 13C-20-6-4-18 18-18C19 4 8 18-8 15L-13 20-16 17Z',
  blitz:'M5-22L-14 3H-2L-7 22 14-5H2L10-22Z',
  funke:'M0-20L5-5 20 0 5 5 0 20-5 5-20 0-5-5Z',
  mond:'M5-19A19 19 0 1 0 19 8A15 15 0 0 1 5-19Z',
  herz:'M0 18C-23 2-19-16-8-16C-3-16 0-13 0-9C0-13 3-16 8-16C19-16 23 2 0 18Z',
  schwinge:'M-20 12C-12-14 8-21 21-19C18-13 15-9 9-6C13-6 13-3 5 2C9 3 6 6-1 9C-7 12-13 12-20 12Z',
  dornen:'M-20 17L-13-8-7 17ZM-9 17L0-20 9 17ZM7 17L13-8 20 17Z',
  fels:'M-16 13L-19-2-6-16 9-14 19 0 14 14Z',
  wolke:'M-12 12A9 9 0 0 1-13-5A12 12 0 0 1 8-9A10.500 10.500 0 0 1 12 12Z',
  auge:'M-21 0C-10-15 10-15 21 0C10 15-10 15-21 0ZM0-8A8 8 0 1 0 0 8A8 8 0 0 0 0-8ZM0-4A4 4 0 1 1 0 4A4 4 0 0 1 0-4Z',
  pfote:'M0 0C8 0 13 8 11 14C9 19 3 16 0 16C-3 16-9 19-11 14C-13 8-8 0 0 0ZM-15-7A4.500 6 0 1 0-14.900-7ZM-5-14A4.500 6.500 0 1 0-4.900-14ZM6-14A4.500 6.500 0 1 0 6.100-14ZM16-7A4.500 6 0 1 0 16.100-7Z',
  nadel:'M0-21L4 15Q0 19-4 15Z',
  giftzahn:'M-13-17C-16 2-11 12-7 19C-4 9-2-2-2-17ZM13-17C16 2 11 12 7 19C4 9 2-2 2-17Z',
  plus:'M-5-14H5V-5H14V5H5V14H-5V5H-14V-5H-5Z',
  krone:'M-18 12L-20-10-9-1 0-17 9-1 20-10 18 12Z',
  panzer:'M-19 9C-19-10-8-17 0-17C8-17 19-10 19 9ZM-19 12H19V17H-19Z',
  perle:'M0-15A15 15 0 1 0 0 15A15 15 0 0 0 0-15ZM-5-9A5 4 0 1 1-5.100-9Z',
  schwert:'M15-19L18-16 1 3 6 8 3 11-2 6-11 17-16 12-5 3-10-2-7-5-2 0Z',
  pfeile:'M-16 2L0-16 16 2 11 7 0-5-11 7ZM-16 15L0-3 16 15 11 20 0 8-11 20Z',
  // Linien
  _flocke:'M0-19V19M-16.500-9.500L16.500 9.500M-16.500 9.500L16.500-9.500M-5-17L0-12 5-17M-5 17L0 12 5 17M-17-4L-10-6-12-13M17 4L10 6 12 13M-17 4L-10 6-12 13M17-4L10-6 12-13',
  _wind:'M-20-6H6A6 6 0 1 0 0-13M-20 3H12A6.500 6.500 0 1 1 6 11M-18 12H-4',
  _wurzel:'M-12 20C-19 6 0 4-8-16M2 20C10 8-3 0 5-18M15 20C19 10 11 6 17-10',
  _spirale:'M0 0C3-4 8 0 5 5C1 11-9 8-9-1C-9-11 4-15 12-8C20 0 16 14 5 17',
  _ring:'M0-18A18 18 0 1 0 0 18A18 18 0 0 0 0-18Z',
  _bebend:'M-20 4L-12-6-5 8 2-12 9 8 14-3 20 4',
  _geweih:'M-3 18C-4 6-14 4-16-14M-12-2C-18-2-20-6-20-10M-8 4C-8-4-7-8-8-14M3 18C4 6 14 4 16-14M12-2C18-2 20-6 20-10M8 4C8-4 7-8 8-14'
};
// Zusammengesetzte Zeichen: [Form, x, y, Größe, Drehung, Ton] (Ton 1 = kräftige Zweitfarbe)
const AG={0:[[['biss',0,2,.92],['flamme',0,-1,.5,0,1]],[['funke',0,0,1.25,22,1],['flamme',0,-1,.85]],[['flamme',-13,5,.62,-12,1],['flamme',13,5,.62,12,1],['flamme',0,-1,1.1]]],
18:[[['nadel',-9,2,.85,-24],['nadel',9,2,.85,24],['nadel',0,-1,1.05,0,1]],[['flamme',-13,-8,.42,180],['flamme',2,-12,.42,180],['flamme',14,-5,.42,180],['flamme',-6,8,.52,180,1],['flamme',9,11,.52,180,1]],[['_wind',0,3,.95],['flamme',8,-9,.6,0,1]]],
24:[[['panzer',-3,1,.95],['funke',15,-9,.55,0,1]],[['schild',-13,3,.72,-10,1],['schild',13,3,.72,10,1],['schild',0,0,1.02]],[['welle',0,2,1.05],['schwert',9,-10,.5,0,1]]],
30:[[['perle',-3,-2,.95],['herz',13,12,.5,0,1]],[['welle',0,6,1],['herz',4,-11,.5,0,1]],[['mond',-2,0,1.02],['plus',9,-5,.5,0,1]]],
51:[[['blume',0,-2,.9],['pfeile',14,11,.5,0,1]],[['_wind',0,0,1.05],['pfeile',11,-11,.42,90,1]],[['blume',0,1,1.12],['funke',0,1,.55,0,1]]],
42:[[['_wurzel',0,0,1.05],['_flocke',12,11,.42,0,1]],[['schild',0,0,1.05],['dornen',0,2,.6,0,1]],[['fels',0,8,.8],['_bebend',0,-9,.95,0,1]]],
63:[[['krallen',0,0,1],['blitz',10,-9,.45,10,1]],[['blitz',0,0,1.12],['funke',-7,14,.5,0,1]],[['blitz',-12,-3,.7,8],['blitz',1,2,.8],['blitz',13,-1,.7,-8,1]]],
72:[[['_ring',0,0,.95],['blitz',0,0,.8,0,1]],[['_spirale',0,0,1.1],['funke',12,-12,.5,0,1]],[['wolke',0,-5,1],['blitz',0,11,.6,0,1]]],
84:[[['biss',0,2,.95],['_flocke',0,0,.45,0,1]],[['fels',0,2,1.12],['_flocke',0,0,.68,0,1]],[['_flocke',-4,3,.95],['_wind',6,-10,.55,0,1]]],
162:[[['funke',0,0,1.1],['nadel',0,0,.95,45,1],['nadel',0,0,.95,225,1]],[['schwinge',10,1,.75],['schwinge',-10,1,-.75,0,0],['schild',0,2,.62,0,1]],[['_ring',0,-9,.45,0,1],['herz',0,6,.9]]],
168:[[['biss',0,1,1],['mond',0,0,.42,0,1]],[['krallen',0,0,1.05],['schwert',0,0,.72,0,1]],[['auge',0,3,1.05],['mond',0,-13,.42,0,1]]],
177:[[['giftzahn',0,-2,.95],['tropfen',0,12,.42,0,1]],[['wolke',0,-3,1.05],['tropfen',-9,13,.36,0,1],['tropfen',2,15,.36,0,1],['tropfen',12,12,.36,0,1]],[['giftzahn',-12,2,.6,8],['giftzahn',12,2,.6,-8],['giftzahn',0,-4,.8,0,1]]],
212:[[['_geweih',0,0,1.05]],[['blatt',0,0,1],['plus',8,8,.45,0,1]],[['_wurzel',0,0,1.05],['funke',0,-10,.45,0,1]]]};
const FORM={foe:'M50 2C61 15 93 26 96 53C98 80 76 97 50 97C24 97 2 80 4 53C7 26 39 15 50 2Z',foes:'M17 13C25 3 34 8 39 15C42 3 58 3 61 15C66 8 75 3 83 13C96 25 99 45 96 61C92 85 72 97 50 97C28 97 8 85 4 61C1 45 4 25 17 13Z',ally:'M50 5C79 4 97 25 96 52C95 80 76 97 50 97C24 97 5 80 4 52C3 25 21 6 50 5Z'};FORM.rnd=FORM.foes;FORM.allies=FORM.ally;FORM.self='M50 5C66 5 84 9 93 15C98 50 90 82 50 98C10 82 2 50 7 15C16 9 34 5 50 5Z';
const WEN={foe:'Ein Gegner',foes:'Alle Gegner',rnd:'Zufällige Gegner',ally:'Eine Kreatur im Team',allies:'Ganzes Team',self:'Sich selbst'};
const glyph=(L,c1='#fff',c2='#ffe9a8')=>L.map(([n,x,y,s=1,r=0,t])=>{const f=t?c2:c1,T=`transform="translate(${x} ${y}) rotate(${r}) scale(${s} ${Math.abs(s)})"`;if(n==='blume')return`<g ${T}>${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-12" rx="7.500" ry="10" transform="rotate(${a})" fill="${f}"/>`).join('')}<circle r="5.500" fill="${c2}"/></g>`;return n[0]==='_'?`<path d="${GL[n]}" ${T} fill="none" stroke="${f}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`:`<path d="${GL[n]}" ${T} fill="${f}" fill-rule="evenodd"/>`}).join('');
{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('width',0);s.setAttribute('height',0);s.style.position='absolute';const g=(id,a,b,c)=>`<radialGradient id="g${id}" cx=".42" cy=".28" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;s.innerHTML='<defs>'+Object.keys(ELC).map(e=>g(e,css(lite(ELC[e],.4)),css(dark(ELC[e],.08)),css(dark(ELC[e],.55)))).join('')+g('aus','#7d8f8c','#4f6360','#2b3c3b')+'</defs>';document.body.append(s)}
const TON={Feuer:'#ffd873',Wasser:'#b8f1ff',Natur:'#e6ff9a',Blitz:'#fff',Eis:'#0f5b8a',Licht:'#a85a00',Schatten:'#ff9ae8',Klang:'#ffe0f2',Metall:'#fff0b8',Zeit:'#ffe9a0'};
const stein=(k,i,o={})=>{const A=atkOf(k,i),el=elOf(k),d=FORM[A.tg],hell=el==='Eis'||el==='Licht'||el==='Blitz';return`<svg class="stn" viewBox="-3 -3 106 110"><path d="${d}" transform="translate(0 6)" fill="#061614" opacity=".55"/><path d="${d}" fill="url(#g${o.aus?'aus':el})"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2.500" transform="translate(3.500 3.500) scale(.93)"/>${A.tg==='allies'?`<circle cx="50" cy="51" r="37" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="3" stroke-dasharray="1 10.600" stroke-linecap="round"/>`:''}<path d="M20 34C27 20 41 15 52 15C42 20 30 26 25 38Z" fill="#fff" opacity=".45"/><g transform="translate(50 ${A.tg==='foe'?55:52}) scale(1.36)"><g transform="translate(0 1.800)" opacity=".5">${glyph(agOf(k,i),'#081d1c','#081d1c')}</g>${glyph(agOf(k,i),hell?'#fffdf2':'#fff',o.aus?'#c9d6d2':TON[el])}</g></svg>`};
// Kleine Wirkungsmarken, direkt aus den Regeln gelesen
const MK={uhr:['uhr','#a0622a'],dmg:['schwert','#c8493a'],heal:['herz','#3f9a45'],shield:['schild','#2f7fb8'],up:['pfeile','#2f9f7a'],down:['pfeile','#6a5ab8'],clean:['plus','#3f9a8a'],strip:['krallen','#8a5a3a'],revive:['funke','#c98a10'],raub:['magnet','#8a5a3a']};
const mark_=(n,t,d)=>{const m=MK[n];if(!m)return'';return`<span class="mk" style="background:${m[1]}"><svg viewBox="-24 -24 48 48"><path d="${GL[m[0]]}" ${d?'transform="rotate(180)"':''} fill="#fff" fill-rule="evenodd"/></svg>${t||''}</span>`};
const marken=A=>{const r=[],G={};for(const x of A.o){const[k]=x;if(k==='dmg')r.push(mark_('dmg',A.tg==='rnd'?A.n3+'×':''));else if(k==='st'||k==='if'){const y=k==='if'?x[2]:x,id=y[1];if(G[id]){G[id].n++;continue}r.push(G[id]={n:1,id,p:y[3]})}else if(k==='heal')r.push(mark_('heal',x[1]+'%'));else if(k==='shield')r.push(mark_('shield',x[1]+'%'));else if(k==='cd')r.push(mark_('uhr',(x[1]<0?'−':'+')+Math.abs(x[1])));else if(k==='tempo')r.push(mark_(x[1]>0?'up':'down',(x[1]>0?'+':'−')+Math.abs(x[1]),x[1]<0));else r.push(mark_(k,''))}return r.map(q=>q.id?`<span class="mk" style="background:${ST[q.id][2]}">${SV(SIC[q.id])}${q.p<1?Math.round(q.p*100)+'%':q.n>1?q.n+'×':''}</span>`:q).join('')};
const pips=(n,m)=>`<span class="pp">${Array.from({length:m},(_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
// ===== Schaubühne: Menüs spielen in der 3D-Welt =====
HB.puppe=F=>{F.noise=0;F.fl=.05;F.bone('PU','root',[0,0,0]);F.G('PU',13,g=>{g.cyl(0,.32,0,.04,.045,.64,0x8a5a34,0,0,8);g.box(0,.62,0,.72,.06,.06,0x8a5a34,0,0,.012)});F.ell('root',[0,.03,0],[.24,.07,.24],0x9a8e80,{mt:3});F.ell('PU',[0,.54,.02],[.21,.26,.18],0xe8c468,{mt:1,f:.06,k:.03});F.ell('PU',[0,.95,.02],[.16,.16,.16],0xf0d080,{mt:1,f:.04,k:.02});F.G('PU',17,g=>g.torus(0,.76,.02,.13,.033,0xc8402a,[1.57,0,0],0,14,5));for(const s of[-1,1])F.G('PU',12,g=>g.sph(s*.06,.98,.165,.024,.03,.016,0x3a2418));for(let i=0;i<4;i++)F.G('PU',17,g=>g.cyl(0,.54,.17+i*.006,.12-i*.032,.12-i*.032,.02,i%2?0xf4ead4:0xd8402e,[1.57,0,0],0,20));F.smoke=[]};
const ORTE={Feuer:1,Wasser:6,Natur:3,Blitz:2,Eis:6,Licht:7,Schatten:8};
const PUP=[[0,2.4],[-1.75,3.1],[1.75,3.1]],TSP=[[0,1.0],[-1.85,-.5],[1.85,-.5]];
const Schau={gast(k,l){const n=k+':'+l;this.ga=this.ga||{};return this.ga[n]||(this.ga[n]=Z(k,l))},on:0,typ:'',key:'',yaw:0,v:0,w:0,q:null,lauf:0,pup:[0,0,0],
  set(typ,arg){const key=typ+':'+arg,neu=!this.on||this.key!==key;if(!this.on){FX.clear();this.q=null;Bild.clear()}else if(this.typ!==typ){FX.clear();this.q=null}this.on=1;this.typ=typ;this.key=key;this.arg=arg;if(neu){waits.length=0;this.lauf=0;this.yaw=0;Cam.reset()}
    const L=[],T=S.team.map(crea);if(typ==='kr'){const c=S.k[arg];Platz.load(this.ort=ORTE[elOf(c.k)]);L.push(['k'+c.k,c,1,0,[0,-1.2]])}else if(typ==='team'){Platz.load(this.ort=0);T.forEach((c,i)=>L.push(['t'+i,c,1,i,TSP[i]]))}else{const V=LV[arg];Platz.load(this.ort=V.o??+arg);this.w=Math.min(this.w,V.w.length-1);V.w[this.w].forEach((c,i)=>L.push(['f'+i,c,1,i,POS[1][i]]));(V.team?V.team.map(([k,l])=>Schau.gast(k,l)):T).forEach((c,i)=>L.push(['t'+i,c,0,i,POS[0][i]]))}
    const on=new Set;for(const[id,c,side,i,P]of L){on.add(id);let u=Bild.u.get(id);const sp=spOf(c);if(!u||u.w.id!==sp||u.f.c!==c){const f={c,side,i,id,st:[],sh:0,s:{},boss:c.boss||0,hp:1,max:1,el:elOf(c.k)};u={f,w:huW(new Wes(sp),c),s:neu&&typ!=='kr'?1:.35,to:1,x:0,y:0,z:0,ry:0,wk:0,fl:0,dis:0,tw:null,P};Bild.u.set(id,u);if(!neu||typ==='kr')u.w.play('jubel',1.1)}u.P=P}for(const id of[...Bild.u.keys()])if(!on.has(id))Bild.u.delete(id)},
  off(){if(!this.on)return;this.on=0;this.key='';this.lauf=0;waits.length=0;FX.clear();Bild.clear();$('tags').innerHTML=''},
  // Fähigkeit an Strohpuppen vorführen
  async zeige(i){const u=[...Bild.u.values()][0];if(!u||this.typ!=='kr'||this.lauf)return;const key=this.key,c=u.f.c,A=abOf(c,i),me={x:u.P[0],z:u.P[1]},P=PUP.map(p=>({x:p[0],z:p[1]})),geg=['foe','foes','rnd'].includes(A.tg);this.lauf=geg?1:2;this.geg=A.tg==='foe'?1:3;await warte(.55);const tg=A.tg==='foe'?[P[0]]:geg?P:[me],x={b:u,p:me,q:tg[0],tg,k:Bild.k(u.f),s:1,id:spOf(c),u:u.f};AU.sfx('move',{el:u.f.el});if(A.tg==='rnd'){u.w.play('dreh',1.2);await warte(.2);for(let n=0;n<A.n3;n++){x.q=P[n%3];await szene(c.k,i)(x);x.last=x.q;await warte(.15)}}else await szene(c.k,i)(x);await warte(1.15);if(this.key===key){this.lauf=0;Cam.dimTo=0;Cam.to=null}},
  step(d,t){bt+=d;for(let i=waits.length;i--;)if(waits[i]&&waits[i][0]<=bt){const w=waits.splice(i,1)[0];w[1]()}Bild.update(d,t);const k=this.typ==='kr';if(k){draw(discMesh(),0,-.31,-1.2,.2,1.75,0,[.5,.62,.5,.25]);if(!this.lauf&&!this.zieh)this.yaw=lerp(this.yaw,Math.sin(t*.35)*.25,Math.min(1,d*1.2))}
    for(let i=0;i<3;i++){this.pup[i]=lerp(this.pup[i],k&&this.lauf===1&&i<this.geg?1:0,Math.min(1,d*9));if(this.pup[i]>.03)zeigB('pup'+i,'puppe',1,M4.trs(PUP[i][0],0,PUP[i][1],PI,1.35*this.pup[i],1.35*this.pup[i],1.35*this.pup[i],FX.shake*Math.sin(t*30+i)*.3),t,0)}
    if(!k)for(const u of Bild.u.values()){const p=u.P,mein=u.f.id[0]==='t',s=mein&&(this.ziel===u.f.i||this.ziel==null&&this.typ==='lv'&&(S.sel??0)===u.f.i);if(s)R.fxl.push({g:'flat',t:16,p:.55,s:0,c:this.ziel!=null?[.4,1,.45]:[1,.85,.2],a:.7,M:M4.trs(p[0],.045,p[1],t*.3,1.2,1)})}
    weather(ORT[this.ort].wx,[0,0,-1],d)},
  cam(){const w=R.asp<.75,L=this.lauf===1,T=this.typ==='kr'?(L?[0,-1.7,.9,w?27:19,.62,.36]:[0,-.42,-1.2,w?16.5:13,this.yaw+.12,.16]):this.typ==='team'?[0,-1.25,0,w?24:17,Math.sin(R.time*.3)*.05,.24]:[0,-3.0,.4,w?33:23,.03,.5],Q_=quer()&&(this.typ==='kr'?L?T.splice(1,3,.5,.9,21):T.splice(1,3,.75,-1.2,11):this.typ==='team'?T.splice(1,3,.55,0,16):T.splice(1,3,.7,.4,23)),q=this.q=this.q||[...T],d=Math.min(1,(R.time-(this.lt||0))*4.5);this.lt=R.time;for(let i=0;i<6;i++)q[i]=lerp(q[i],T[i],i===4&&!L?Math.min(1,d*3):d);const s=FX.shake,c=makeCam([q[0]+rnd(s*.14),q[1]+rnd(s*.14),q[2]],q[3],q[4],q[5],R.asp,.46);c.shadow=this.typ==='kr'?6:9;return c},
  scr(P,y){const q=M4.pt(G.cam.vp,[P[0],y,P[1]]);return[(q[0]+1)/2*innerWidth,(1-q[1])/2*innerHeight]},
  hit(x,y,mein,r=74){let b=null,d=r;for(const u of Bild.u.values()){if(mein&&u.f.id[0]!=='t')continue;const p=this.scr(u.P,.8),q=Math.hypot(p[0]-x,p[1]-y);if(q<d){d=q;b=u}}return b},
  tap(x,y){const u=this.hit(x,y);if(!u)return;AU.sfx('cry',spOf(u.f.c));if(this.typ==='kr'){if(!this.lauf)u.w.play('jubel',1.2);return}if(u.f.id[0]==='f')return ACT.feind(this.arg,this.w,u.f.i);if(this.typ==='team'||(S.sel??0)===u.f.i)return UI.open('kr',u.f.c.k);S.sel=u.f.i;u.w.play('jubel',1);UI.re()},
  labels(){const L=[],W={};if(this.typ==='kr')return L;if(this.typ==='lv')for(const w of LV[this.arg].w)for(const e of w)W[elOf(e.k)]=1;for(const u of Bild.u.values()){const c=u.f.c,m=u.f.id[0]==='t';L.push([u.f.id,u.P[0],u.w.m.top*Bild.k(u.f)+.25,u.P[1],`${m&&!u.f.i?`<svg class="kr" viewBox="-22 -20 44 36"><path d="${GL.krone}" fill="#ffd257"/></svg>`:''}${elI(u.f.el)}${c.boss?nm(c)+' ':''}<b>${c.l}</b>${m&&this.typ==='lv'?bon(u.f.el,W):''}`,'sb'+(m?'':' fo')])}return L}
};
// ===== Kampfsteuerung: tippen, halten, ziehen =====
Object.assign(K,{
  // Rechnet den Zug auf einer Kopie des Kampfes durch
  sim(u,i,t){const f=this.f,g=Object.create(Fight.prototype);Object.assign(g,f,{ev:[],rnd:()=>.5,u:f.u.map(q=>({...q,st:q.st.map(s=>({...s})),cd:[...q.cd]}))});g.check=()=>{};const m=q=>g.u[f.u.indexOf(q)];g.cur=m(f.cur);g.act(m(u),i,t&&m(t));return g},
  vor(i,t){this.vorw();const u=this.au,A=u.ab[i],g=this.sim(u,i,t),f=this.f;f.u.forEach((q,j)=>{const n=g.u[j],d=$('kb'+q.id);if(!d||q.dead&&n.dead)return;let x='',c='';const dh=n.hp-q.hp,ds=n.sh-q.sh,e=d.querySelector('.hp');if(A.tg==='rnd'&&q.side){const v=Math.round(this.f.est(u,q,A.o[0][1]*A.f,A.o[0][2]||{}));x=`je ${v}`;c='mi'}else if(n.dead&&!q.dead){x='K.o.!';c='ko';e.insertAdjacentHTML('beforeend',`<s style="left:0;width:${q.hp/q.max*100}%"></s>`)}else if(q.dead&&!n.dead){x='Zurück!';c='pl'}else if(dh<0||ds<0){x='−'+Math.abs(Math.min(0,dh)+Math.min(0,ds));c='mi';if(dh<0)e.insertAdjacentHTML('beforeend',`<s style="left:${n.hp/q.max*100}%;width:${-dh/q.max*100}%"></s>`)}else if(dh>0){x='+'+dh;c='pl';e.insertAdjacentHTML('beforeend',`<s class="pl" style="left:${q.hp/q.max*100}%;width:${dh/q.max*100}%"></s>`)}else if(ds>0){x='Schild '+n.sh;c='sh'}
      const st=[];for(const k of Object.keys(ST)){const a=q.st.filter(s=>s.k===k).length,b=n.st.filter(s=>s.k===k).length;if(b>a)st.push(`<span class="si nw" style="background:${ST[k][2]}">${SV(SIC[k])}</span>`)}const dt=q===u?0:n.tm-q.tm;if(Math.abs(dt)>=8&&!n.dead)x+=(x?' ':'')+(dt>0?'▲':'▼');if(q.side!==u.side&&x&&c==='mi')c+=elF(u.el,q.el)>1?' gut':elF(u.el,q.el)<1?' schl':'';if(x||st.length)d.insertAdjacentHTML('beforeend',`<div class="vt ${c}">${x}${st.join('')}</div>`)});this.top(g.order(6).map(q=>f.u[g.u.indexOf(q)]))},
  vorw(){document.querySelectorAll('.kb .vt,.kb .hp s').forEach(e=>e.remove())},
  karte(i){const u=this.au,A=u.ab[i],c=$('kkarte');c.innerHTML=`<div class="row"><b class="g">${A.n}</b><span>${WEN[A.tg]}</span></div><div class="mks">${marken(A)}</div><p>${abText(A)}</p>`;c.style.setProperty('--e',css(ELC[u.el]));c.classList.add('on')},
  pfeil(a,b,ok,col){const s=$('ziel');if(!a){s.innerHTML='';return}const mx=(a[0]+b[0])/2+(b[0]-a[0])*.1,my=Math.min(a[1],b[1])-40-Math.abs(a[1]-b[1])*.12,an=Math.atan2(b[1]-my,b[0]-mx)*57.3+90,d=`M${a[0]} ${a[1]}Q${mx} ${my} ${b[0]} ${b[1]}`;s.innerHTML=`<path d="${d}" stroke="#061614" stroke-opacity=".5" stroke-width="13"/><path d="${d}" stroke="${ok?col:'#d5dfdc'}" stroke-width="8"/><path class="fl" d="${d}" stroke="#fff" stroke-width="3" stroke-dasharray="3 15"/><path d="M0-20L17 12 0 4-17 12Z" transform="translate(${b[0]} ${b[1]}) rotate(${an}) scale(${ok?1.15:.9})" fill="${ok?col:'#d5dfdc'}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>`},
  gueltig(i){return this.f.targets(this.au,this.au.ab[i])},
  stdZiel(i){const A=this.au.ab[i],l=this.gueltig(i);return A.tg==='foe'?(l.includes(this.tg)?this.tg:l[0]):l[0]},
  naechst(x,y,l){let b=null,d=86;for(const u of l){const p=this.pos(u,.65),q=Math.hypot(p[0]-x,p[1]-y)*(u.boss?.6:1);if(q<d){d=q;b=u}}return b}
});
{let g=null;const ende=()=>{if(!g)return;clearTimeout(g.h);g.b.classList.remove('hoch');K.pfeil();K.vorw();$('kkarte').classList.remove('on');K.zz=null;const q=g;g=null;if(K.f&&K.on)K.top();return q};K.loslassen=ende;
addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#kbt button');if(!b||g||!K.res||!K.au)return;AU.on();const i=+b.dataset.i,u=K.au;if(u.cd[i]){K.karte(i);g={b,i,x:e.clientX,y:e.clientY,zu:1,t:performance.now()};return}const r=b.querySelector('.stn').getBoundingClientRect();g={b,i,x:e.clientX,y:e.clientY,a:[r.left+r.width/2,r.top+10],t:performance.now()};b.classList.add('hoch');g.h=setTimeout(()=>{if(!g||!K.res)return;g.lang=1;K.karte(i);const A=u.ab[i],t=K.stdZiel(i);K.zz=A.tg==='foe'||A.tg==='ally'?[t]:K.gueltig(i);K.vor(i,t);AU.sfx('tap')},210)});
addEventListener('pointermove',e=>{if(!g||g.zu)return;if(!K.res){ende();return}const dy=g.y-e.clientY,dx=e.clientX-g.x;if(!g.zieh&&(dy>16||quer()&&dx<-16||g.lang&&Math.hypot(dx,dy)>16)){g.zieh=1;clearTimeout(g.h);$('kkarte').classList.remove('on')}if(!g.zieh)return;const A=K.au.ab[g.i],l=K.gueltig(g.i),eins=A.tg==='foe'||A.tg==='ally',oben=e.clientY<$('kbp').getBoundingClientRect().top-6;let z=eins?K.naechst(e.clientX,e.clientY,l):oben?l[0]:null;const b=eins&&z?K.pos(z,.8):[e.clientX,e.clientY];K.pfeil(g.a,b,!!z,css(ELC[K.au.el]));const key=z?z.id:-1;if(key!==g.k){g.k=key;g.z=z;K.zz=z?(eins?[z]:l):[];if(z){K.vor(g.i,z);AU.sfx('tap')}else{K.vorw();K.top()}}});
addEventListener('pointerup',e=>{if(!g)return;const q=ende();if(q.zu||!K.res)return;if(q.zieh){if(q.z){if(q.z.side)K.tg=q.z;K.go([q.i,q.z])}return}if(q.lang)return;if(Math.hypot(e.clientX-q.x,e.clientY-q.y)<16)K.use(q.i)});addEventListener('pointercancel',ende)}
// ===== Kreaturen aus der Leiste auf ihren Platz ziehen =====
{let g=null;addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-z]');if(b&&Schau.on)g={b,k:+b.dataset.z,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(!g)return;if(!g.d){if(g.y-e.clientY<14)return;g.d=document.createElement('div');g.d.className='geist';g.d.innerHTML=g.b.querySelector('img').outerHTML;document.body.append(g.d);AU.sfx('tap')}g.d.style.transform=`translate(${e.clientX}px,${e.clientY-34}px) translate(-50%,-50%)`;const u=Schau.hit(e.clientX,e.clientY-20,1,110);Schau.ziel=u?u.f.i:null});
const up=e=>{if(!g)return;const q=g;g=null;const j=Schau.ziel;Schau.ziel=null;if(!q.d)return;q.d.remove();K.schluck=performance.now();if(e.type==='pointerup'&&j!=null){if(legOk(q.k,j)){S.team[j]=q.k}AU.sfx('switch');UI.re();UI.hud();save()}};addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('click',e=>{if(performance.now()-(K.schluck||0)<80){e.stopPropagation();e.preventDefault()}},true)}
