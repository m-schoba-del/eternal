'use strict';
// ===== Wen greife ich an? Klammern und Pfeile um das Ziel, die Leiste des Ziels tritt hervor, die anderen treten zurück =====
const Zm={L:[],alt:null,
 el(i){let e=this.L[i];if(!e){e=document.createElement('div');e.className='zma';e.innerHTML='<i></i><i></i><i></i><i></i><u></u><u></u>';$('bat').prepend(e);this.L[i]=e}return e},
 // Rahmen um eine Figur auf dem Bildschirm: Mitte, Breite, Höhe
 kasten(u){if(typeof TK!=='undefined'&&TK.an()&&istT(u.c.k)){const p=K.pos(u,.65),d=Math.min(innerWidth,innerHeight);return[p[0],p[1],u.c.teil?d*.27:d*.42,u.c.teil?d*.25:d*.42]}const b=Bild.g(u);if(!b)return null;const P=POS[u.side][u.i],h=Math.max(.7,b.w.m.top*Bild.k(u)),q=y=>{const q=M4.pt(G.cam.vp,[P[0],y,P[1]]);return[(q[0]+1)/2*innerWidth,(1-q[1])/2*innerHeight]},a=q(-.04),o=q(h),H=Math.abs(a[1]-o[1])+10;return[(a[0]+o[0])/2,(a[1]+o[1])/2,Math.max(70,Math.min(innerWidth*.62,H*1.02)),Math.max(56,H)]},
 // Riesen ragen aus dem Bild: Klammern und Pfeile bleiben sichtbar
 innen(k){if(!k)return k;const o=(document.body.classList.contains('titan')?ktU()+40:$('kord').getBoundingClientRect().bottom+6),W=innerWidth-(quer()?240:0),l=Math.max(32,k[0]-k[2]/2),r=Math.min(W-32,k[0]+k[2]/2),t=Math.max(o,k[1]-k[3]/2),b=Math.min(innerHeight-250,k[1]+k[3]/2),w=Math.max(60,r-l),h=Math.max(50,b-t);if(l<=32&&r<l+60)return[62,t+h/2,60,h];if(r>=W-32&&l>r-60)return[W-62,t+h/2,60,h];return[l+w/2,t+h/2,w,h]},
 wen(){if(!K.f||!K.on||Cam.x||$('kerg').innerHTML)return[];if(K.zz&&K.zz.length)return K.zz.filter(u=>!u.dead);if(!K.res)return[];if(K.pick!==null)return K.f.al(0);return K.tg&&!K.tg.dead?[K.tg]:[]},
 zeig(){const T=this.wen(),g=T.length===1&&T[0].side?T[0]:null;for(let i=0;i<Math.max(T.length,this.L.length);i++){const u=T[i],k=u&&this.innen(this.kasten(u)),e=k?this.el(i):this.L[i];if(!e)continue;if(!k){if(e._a){e._a=0;e.classList.remove('an')}continue}if(!e._a||e._u!==u){e._a=1;e._u=u;e.className='zma an'+(u.side?'':' gut');e.style.animation='none';e.offsetWidth;e.style.animation=''}e.style.width=k[2].toFixed(1)+'px';e.style.height=k[3].toFixed(1)+'px';e.style.transform=`translate(${(k[0]-k[2]/2).toFixed(1)}px,${(k[1]-k[3]/2).toFixed(1)}px)`}
  if(g&&g!==this.alt){const b=Bild.g(g);if(b)b.fl=Math.max(b.fl,.75)}this.alt=g;for(const u of K.f?K.f.u:[]){if(!u.side)continue;const d=$('kb'+u.id);if(!d)continue;d.classList.toggle('ziel',u===g);d.classList.toggle('blass',!!g&&u!==g)}}};
{const o0=K.over;K.over=function(){o0.call(this);try{Zm.zeig()}catch(e){}};
const q0=K.quit;K.quit=function(){for(const e of Zm.L)e.remove();Zm.L=[];Zm.alt=null;Zm.o=0;return q0.call(this)};
// Der Ring am Boden ist beim Ziel größer und doppelt
const m0=Bild.mark;Bild.mark=function(f,c,t,s=1){if(f.side&&f===K.tg&&K.res&&K.pick===null&&!K.zz){m0.call(this,f,[1,.2,.12,1],t,1.42);m0.call(this,f,[1,.82,.25,1],-t,1.05);return}return m0.call(this,f,c,t,s)}}
