'use strict';
// ===== Bosse: Großangriff je Gebiet. p Stärke, s Zustand, r nötiger Schaden zum Brechen (Anteil am Leben) =====
const BOSSG=[null,
{n:'Wurzelzorn',el:'natur',p:100,s:'gift',sc:1,r:.085},
{n:'Springflut',el:'wasser',p:104,s:'nass',sc:1,r:.085},
{n:'Kraterfeuer',el:'feuer',p:100,s:'brand',sc:1,r:.085},
{n:'Ewiger Winter',el:'eis',p:100,s:'frost',sc:1,r:.08},
{n:'Himmelssturz',el:'blitz',p:108,s:'schutzlos',sc:.6,r:.08},
{n:'Auslöschung',el:'schatten',p:108,s:'schwach',sc:.7,weg:1,r:.08}];
const bossM=i=>{const L=LV[i];if(L&&L.bm)return L.bm;if(!L||!L.b||L.team||L.leg||L.turm||L.jagd||L.freu)return null;const k=L.ev?{Natur:1,Wasser:2,Feuer:3,Eis:4,Blitz:5,Licht:5,Schatten:6}[L.ev.el]:L.hart||L.kap||1;return{...BOSSG[k],k,gr:L.b===2?2:1}};
