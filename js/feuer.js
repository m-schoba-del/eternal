'use strict';
// ===== Online-Speicher der App: Google Firestore. Jeder Spieler hat einen geheimen Code, nur damit kommt man an seinen Stand =====
const Feuer=(()=>{
const A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',K='eternal_code',cfg=window.FEUER||{},an=!!cfg.projekt;
const neu=()=>{const r=crypto.getRandomValues(new Uint8Array(20));let t='';for(const x of r)t+=A[x%32];return t};
const les=()=>{let c='';try{c=localStorage.getItem(K)||''}catch(e){}if(!/^[A-Z2-9]{20}$/.test(c)){const m=/(?:^|; )eternal_code=([A-Z2-9]{20})/.exec(document.cookie);c=m?m[1]:''}return c};
const merk=c=>{try{localStorage.setItem(K,c)}catch(e){}try{document.cookie='eternal_code='+c+'; max-age=31536000; path='+location.pathname.replace(/[^/]*$/,'')+'; SameSite=Strict'+(location.protocol==='https:'?'; Secure':'')}catch(e){}};
let code=les();const frisch=!code;if(!code){code=neu();merk(code)}merk(code);
const wurzel=(cfg.basis||'https://firestore.googleapis.com')+'/v1/projects/'+cfg.projekt+'/databases/(default)/documents/',zu=v=>typeof v==='string'?{stringValue:v}:Number.isInteger(v)?{integerValue:String(v)}:typeof v==='number'?{doubleValue:v}:{nullValue:null},ab=f=>{const o={};for(const k in f||{}){const v=f[k];o[k]='stringValue'in v?v.stringValue:'integerValue'in v?+v.integerValue:'doubleValue'in v?v.doubleValue:null}return o};
const F=(c,m)=>({code:c,message:m||''});
async function ruf(pfad,o){let r;try{r=await fetch(wurzel+pfad+(cfg.schluessel?(pfad.includes('?')?'&':'?')+'key='+encodeURIComponent(cfg.schluessel):''),{cache:'no-store',...o})}catch(e){throw F('netz')}
 if(r.status===404){const t=await r.text();if(/database .*does not exist|not found.*project/i.test(t))throw F('not_granted','Speicher fehlt');return null}if(r.status===429)throw F('quota_exceeded');if(r.status===401||r.status===403)throw F('not_granted','Zugriff '+r.status);if(r.status===409||r.status===412)throw F('gibts');if(r.status===400){const t=await r.text().catch(()=>'');throw F(/FAILED_PRECONDITION|ALREADY_EXISTS/.test(t)?'gibts':'invalid_argument')};if(!r.ok)throw F('netz','Antwort '+r.status);return r.json()}
const schnapp=(id,j)=>({id,exists:!!j,data:()=>j?ab(j.fields):undefined,metadata:{fromCache:false}});
const db={doc(p){const u=p.split('/').map(encodeURIComponent).join('/'),id=p.split('/').pop();return{async get(){return schnapp(id,await ruf(u))},async set(d){const f={};for(const k in d)if(d[k]!==undefined&&k!=='id')f[k]=zu(d[k]);await ruf(u,{method:'PATCH',body:JSON.stringify({fields:f})})},async delete(){await ruf(u,{method:'DELETE'})}}},
 collection(p){return{async get(){const j=await ruf(p.split('/').map(encodeURIComponent).join('/')+'?pageSize=30');return{docs:((j&&j.documents)||[]).map(d=>schnapp(d.name.split('/').pop(),d))}}}}};
if(an&&!window.claude)window.claude={feuer:1,use:async n=>n==='db'?db:null};
const schoen=c=>c.match(/.{4}/g).join('-'),rein=t=>(t||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
return{an,frisch,ort:c=>'stand/'+(c||code)+'/s',get code(){return code},schoen,rein,gut:c=>/^[A-Z2-9]{20}$/.test(c),setz(c){code=c;merk(c)},db,ruf}})();
