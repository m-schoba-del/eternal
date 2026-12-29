'use strict';
// ===== Online-Sicherung: privat unter data/users/<id>/, nur für den Besitzer des Spiels =====
// aktuell = neuester Stand, tag-JJJJ-MM-TT = letzter Stand dieses Tages (drei Stück), andere = zuletzt ersetzter Stand
const WTAKT=6e5; // höchstens alle zehn Minuten online sichern, dazu beim Verlassen
const Wolke={an:-1,db:null,id:null,lauf:0,neu:0,zeit:0,letzt:0,sig:'',streit:null,aus:'',grund:'',
 frist:(p,ms=15000)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n({code:'zeit'}),ms))]),
 doc(n){return this.db.doc(this.ort+'/'+n)},
 // Verbindung holen. an: -1 unbekannt, 0 geht hier nicht, 1 bereit
 auf(){return this.p_||(this.p_=(async()=>{try{const c=window.claude;if(!c||!c.use){this.an=0;this.grund='A1';return 0}
   const[d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d){this.an=0;this.grund='A2';return 0}
   // Mit Kennung in den eigenen Bereich, ohne Kennung in den Bereich, den nur der Besitzer lesen und schreiben darf
   let id=null,o=null;if(u){try{id=await u.id()}catch(e){}try{o=await u.isOwner()}catch(e){}}
   if(id&&o===false&&u.can&&await u.can('data.write')===false){this.an=0;this.grund='';return 0}
   this.db=d;this.ort=id?'data/users/'+id:'stand';this.an=1;return 1}catch(e){this.an=0;this.grund='A3 '+(e&&(e.code||e.message)||'');return 0}finally{if(!this.an)this.p_=null;this.bild()}})())},
 async lies(n){let s=await this.frist(this.doc(n).get(),this.lang?60000:15000);if(s.metadata&&s.metadata.fromCache)s=await this.echt(n);return s.exists?s.data():null},
 // Nur eine Kopie bekommen: auf die bestätigte Antwort warten
 echt(n){return this.frist(new Promise((ja,nein)=>{let ab=null,f=0;const e=()=>{f=1;ab&&ab()};ab=this.doc(n).onSnapshot(s=>{if(!f&&!(s.metadata&&s.metadata.fromCache)){e();ja(s)}},x=>{e();nein(x)});if(f)ab()}),20000).catch(e=>{throw{code:'kopie '+(e&&e.code||'')}})},
 rev(){return S.wo||(S.wo={r:'',o:[]})},
 kennt(c){const w=this.rev();return c.r===w.r||w.o.includes(c.r)},
 // Was sich beim Spielen ändert, ohne reine Uhrzeit und laufende Einnahmen
 sigN(){const{t,mt,mark,res,wo,train,idle,...r}=S;return JSON.stringify(r)},
 async bau(){let l=1;for(const k in S.k)l=Math.max(l,S.k[k].l||1);return{r:Date.now().toString(36)+Math.random().toString(36).slice(2,8),t:Date.now(),k:Math.min(NL,front()),n:Object.keys(S.k).length,l,m:Math.floor(S.res.muenze),d:await packen()}},
 // Beim allerersten Start auf einem Gerät: liegt online schon ein Stand, damit weiterspielen
 async start(){if(!(window.claude&&claude.use))return null;try{return await this.frist((async()=>{if(!await this.auf())return null;const c=await this.lies('aktuell');if(!c)return null;const s=await auspacken(c.d);s.wo={r:c.r,o:[]};this.geholt=c.t;this.letzt=c.t;return s})(),7000)}catch(e){return null}},
 merk(){if(!G.ready||this.an===0||this.streit||this.aus==='nein'||this.aus==='voll')return;this.neu=1;if(this.zeit)return;this.zeit=setTimeout(()=>{this.zeit=0;this.sende()},Math.max(12000,WTAKT-(Date.now()-(this.vers||0))))},
 async sende(hart){
  if(this.lauf||this.streit||!G.ready||G.dead)return 0;const sg=this.sigN();if(!hart&&sg===this.sig){this.neu=0;return 0}
  this.lauf=1;this.vers=Date.now();this.bild();let ok=0;
  try{if(!await this.auf())return 0;
   const alt=await this.lies('aktuell');
   if(alt&&!this.kennt(alt)){this.streit=alt;this.frage();return 0}if(alt)this.letzt=alt.t;
   if(alt&&tagN(alt.t)!==tagN(Date.now())){try{await this.frist(this.doc('tag-'+tagN(alt.t)).set({...alt}));await this.putz()}catch(e){}}
   const b=await this.bau(),w=this.rev();w.o=[b.r,...w.o].slice(0,6);save.lokal();
   await this.frist(this.doc('aktuell').set(b),this.lang?60000:15000);w.r=b.r;w.o=[];save.lokal();this.grund='';this.sig=sg;this.neu=0;this.letzt=b.t;this.aus='';ok=1;
  }catch(e){const c=e&&e.code;this.grund='S '+(c||'')+(e&&e.message?' '+String(e.message).slice(0,90):'');this.aus=c==='invalid_argument'||c==='not_granted'||c==='capability_disabled'||c==='capability_removed'||c==='revoked'?'nein':c==='quota_exceeded'?'voll':e instanceof Error?'fehler':'netz';if(this.aus==='netz'&&!this.zeit)this.zeit=setTimeout(()=>{this.zeit=0;this.sende()},60000)}
  finally{this.lauf=0;this.lang=0;this.bild()}
  if(ok&&this.sigN()!==this.sig)this.merk();return ok},
 async liste(){const q=await this.frist(this.db.collection(this.ort).get());return q.docs.map(d=>({id:d.id,...d.data()})).filter(d=>d.d)},
 async putz(){const l=(await this.liste()).filter(d=>d.id.startsWith('tag-')).sort((a,b)=>a.id<b.id?1:-1);for(const d of l.slice(3))await this.frist(this.doc(d.id).delete())},
 // Den jetzigen Stand beiseitelegen, bevor er ersetzt wird
 async beiseite(){if(this.an!==1)return;try{await this.frist(this.doc('andere').set(await this.bau()),6000)}catch(e){}},
 text(){const g=this.grund?' (Hinweis: '+this.grund.trim()+')':'';if(this.an===0&&/^A[12]/.test(this.grund))return'Hier ist kein Online-Speicher erreichbar. In der Claude-App geht das Sichern noch nicht, im Browser schon: Öffne claude.ai in Safari, melde dich an und starte das Spiel dort. Deinen Stand nimmst du einmal mit „Als Text“ und „Text einspielen“ mit.'+g;
  if(this.an===0)return'Online sichern geht hier nicht. Es klappt nur, wenn du das Spiel in Claude mit dem Konto öffnest, dem es gehört. Dein Stand liegt auf diesem Gerät.'+g;
  if(this.lauf)return'Wird gesichert …';
  if(this.streit)return'Online liegt ein anderer Stand. Tippe auf „Jetzt sichern“ und wähle einen aus.';
  if(this.aus==='nein')return'Online sichern wurde abgelehnt. Dein Stand liegt weiter auf diesem Gerät.'+g;
  if(this.aus==='fehler')return'Beim Sichern ist ein Fehler aufgetreten. Dein Stand liegt weiter auf diesem Gerät.'+g;
  if(this.aus==='voll')return'Der Online-Speicher ist voll. Dein Stand liegt weiter auf diesem Gerät.';
  if(this.aus==='netz')return'Gerade keine Verbindung. Dein Stand liegt auf diesem Gerät und wird später gesichert.'+g;
  return this.letzt?'Zuletzt gesichert: '+seitT(this.letzt):'Verbindung wird aufgebaut …'},
 bild(){const e=$('wost');if(e){e.textContent=this.text();const b=$('wobt');if(b)b.classList.toggle('hide',this.an===0&&!this.grund)}},
 frei(){return G.ready&&UI.mode==='hof'&&!UI.cur&&!UI.mq.length&&!K.on&&!Kino.on},
 // Zwei verschiedene Stände: erst fragen, wenn gerade nichts anderes offen ist
 async frage(jetzt){const c=this.streit;if(!c||this.offen)return;if(!jetzt&&!this.frei()){clearTimeout(this.ft);this.ft=setTimeout(()=>this.frage(),1500);return}
  this.offen=1;const h=await this.bau();UI.modal(`<h2>Welcher Stand soll weitergehen?</h2><p>Online liegt ein anderer Spielstand als auf diesem Gerät. Der andere bleibt unter „Ältere Stände“ erhalten.</p>${karteW('Auf diesem Gerät',h,'wohier',h.k>=c.k)}${karteW('Online gesichert',c,'woonl',c.k>h.k)}`)}
};
const tagN=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const uhrT=t=>{const d=new Date(t),h=tagN(Date.now()),g=tagN(Date.now()-864e5),a=tagN(t);return(a===h?'heute':a===g?'gestern':d.getDate()+'.'+(d.getMonth()+1)+'.')+', '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')+' Uhr'};
const seitT=t=>{const m=Math.floor((Date.now()-t)/6e4);return m<1?'gerade eben':m===1?'vor 1 Minute':m<60?`vor ${m} Minuten`:uhrT(t)};
const karteW=(n,c,a,y)=>`<div class="c wok"><b>${n}</b><p><small>${uhrT(+c.t||0)}<br>${+c.k||0} Kämpfe geschafft, ${+c.n||0} Kreaturen, höchstes Level ${+c.l||1}, ${(+c.m||0).toLocaleString('de-DE')} Münzen</small></p>${B_('Damit weiterspielen',a,(y?'y':'w')+' f')}</div>`;
{const s0=save;save=function(){s0();Wolke.merk()};save.lokal=s0;
 // Beim Verlassen gleich versuchen, beim Zurückkommen nachholen
 document.addEventListener('visibilitychange',()=>{const v=Date.now()-(Wolke.vers||0);if(Wolke.an===1&&(document.hidden?Wolke.neu&&v>6e4:v>WTAKT))Wolke.sende()});
 addEventListener('online',()=>Wolke.an===1&&Wolke.sende());
 setInterval(()=>Wolke.bild(),20000);
 (function los(){if(!G.ready)return setTimeout(los,700);Wolke.auf().then(a=>{if(Wolke.geholt)UI.toast('Dein Online-Stand ist da. Viel Spaß!');if(a)setTimeout(()=>Wolke.sende(1),2500)})})();
 // Text einspielen und Neuanfang: alten Stand vorher beiseitelegen, Kennung behalten
 const e0=ACT.einsp2;ACT.einsp2=async function(){const w=S.wo,v=S,b=Wolke.bau();await e0.call(this);if(S!==v){S.wo=w;const x=await b;save.lokal();if(Wolke.an===1){try{await Wolke.frist(Wolke.doc('andere').set(x),8000)}catch(e){}Wolke.sende(1)}}};
 const r0=ACT.reset2;ACT.reset2=async function(){const w=S.wo;await Wolke.beiseite();r0.call(this);S.wo=w;save();Wolke.sende(1)};
 const m0=Scr.mehr;Scr.mehr=()=>{const r=m0();r.h=r.h.replace(/<div class="c"><b>Spielstand sichern<\/b>[\s\S]*?<\/div><\/div>/,`<div class="c"><b>Spielstand</b><p><small id="wost">${Wolke.text().replace(/[&<>]/g,'')}</small></p><div class="row${Wolke.an===0&&!Wolke.grund?' hide':''}" id="wobt">${B_('Jetzt sichern','wojetzt','y g')}${B_('Ältere Stände','woalt','w g')}</div><p><small>Online gesichert wird alle zehn Minuten und wenn du die App verlässt.</small></p><p><small>Zusätzlich kannst du deinen Stand als Text aufheben, zum Beispiel in den Notizen.</small></p><div class="row">${B_('Als Text','sich','w g')}${B_('Text einspielen','einsp','w g')}</div></div>`);return r};
}
// Einen gesicherten Stand übernehmen
const wolkeNimm=async c=>{let s;try{s=await auspacken(c.d)}catch(e){UI.toast('Dieser Stand lässt sich nicht lesen.');AU.sfx('no');return 0}G.einT='PE0'+btoa(unescape(encodeURIComponent(JSON.stringify(s))));await ACT.einsp2();G.einT=null;return 1};
Object.assign(ACT,{
 async wojetzt(){if(Wolke.streit){Wolke.offen=0;return Wolke.frage(1)}if(Wolke.aus==='nein')Wolke.aus='';if(Wolke.lauf){UI.toast('Wird gerade gesichert.');return}Wolke.lang=1;UI.toast('Wird gesichert …');const ok=await Wolke.sende(1);if(ok){UI.toast('Gesichert.');AU.sfx('up')}else if(Wolke.streit){Wolke.offen=0;Wolke.frage(1)}else{UI.modal(`<h2>Noch nicht online gesichert</h2><p id="wofe"></p><br>${B_('Verstanden','ok','f')}`);$('wofe')&&($('wofe').textContent=Wolke.text());AU.sfx('no')}},
 // Gerätestand behalten: den Online-Stand vorher beiseitelegen
 async wohier(){const c=Wolke.streit;if(!c)return;Wolke.streit=null;Wolke.offen=0;UI.closeM();try{await Wolke.frist(Wolke.doc('andere').set({...c}));Wolke.rev().r=c.r;await Wolke.sende(1);UI.toast('Dieser Stand geht weiter.')}catch(e){Wolke.streit=c;Wolke.aus='netz';Wolke.bild();UI.toast('Gerade keine Verbindung. Ich frage später noch einmal.');setTimeout(()=>Wolke.frage(),60000)}},
 async woonl(){const c=Wolke.streit;if(!c)return;Wolke.streit=null;Wolke.offen=0;Wolke.rev().r=c.r;if(!await wolkeNimm(c)){Wolke.streit=c;Wolke.rev().r='';UI.closeM()}},
 async woalt(){if(Wolke.an!==1){UI.toast('Gerade keine Verbindung.');return}UI.toast('Stände werden geladen …');try{const l=(await Wolke.liste()).filter(d=>d.id!=='aktuell').sort((a,b)=>b.t-a.t);Wolke.alt=l;UI.modal(`<h2>Ältere Stände</h2><p>${l.length?'Dein jetziger Stand wird beim Zurückholen nicht gelöscht. Er liegt danach hier als ersetzter Stand.':'Noch keine da. Ab morgen findest du hier die Stände der letzten drei Spieltage.'}</p>${l.map((c,i)=>karteW(c.id==='andere'?'Zuletzt ersetzter Stand':'Tagesstand',c,'wohol:'+i,0).replace('Damit weiterspielen','Zurückholen')).join('')}${B_('Schließen','ok','w f')}`)}catch(e){UI.toast('Gerade keine Verbindung.');AU.sfx('no')}},
 async wohol(i){const c=Wolke.alt&&Wolke.alt[+i];if(c)await wolkeNimm(c)}
});
