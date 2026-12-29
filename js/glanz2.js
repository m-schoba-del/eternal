'use strict';
// Umschalter in den Einstellungen
{const m0=Scr.mehr;Scr.mehr=function(...a){const r=m0.apply(this,a),z='<div class="kv" style="align-items:center"><b>Grafik</b>';r.h=r.h.replace(z,`<div class="kv" style="align-items:center"><b>Neue Grafik<br><small>Lädt das Spiel neu</small></b>${B_(GLZ.neu?'An':'Aus','grneu',GLZ.neu?'':'w')}</div>`+z);return r};
ACT.grneu=()=>{try{localStorage.setItem('pe2_grafik',GLZ.neu?'alt':'neu')}catch(e){UI.toast('Das lässt dieser Browser nicht zu.');return}save();setTimeout(()=>location.reload(),350)}}
