'use strict';
// ===== Bewegungen: jede Körperform bewegt sich auf ihre eigene Art =====
const sn=Math.sin,cs=Math.cos,PI=Math.PI;
// Glocke: 0 → 1 → 0 zwischen a und b
const gl_=(q,a,b)=>q<a||q>b?0:sn((q-a)/(b-a)*PI);
const RIGS={
// ----- Vierbeiner -----
quad:{
  idle(t,P,w,k){const b=sn(t*2.1);P.r('chest',b*.018,0,0).s('chest',1+b*.012,1+b*.018,1+b*.01).r('neck',-b*.02,sn(t*.7)*.12*k,0).r('head',b*.03+sn(t*.53)*.05,sn(t*.61)*.16*k,sn(t*.43)*.07);const e=t%4.3;P.r('EL',e<.25?-gl_(e,0,.25)*.5:0,0,sn(t*.9)*.05).r('ER',e>2&&e<2.25?-gl_(e,2,2.25)*.5:0,0,-sn(t*.8)*.05);for(let i=1;i<6;i++)P.r('T'+i,sn(t*1.3-i*.6)*.06,sn(t*2.0-i*.55)*.17,0);if(w.m.ix.jaw!==undefined)P.r('jaw',.02+Math.max(0,sn(t*3))*.02);
    P.r('FL',.0).t('hips',0,b*.004,0)},
  walk(t,P,w){const a=t*11,A=.62*w;for(const[n,o]of[['FL',0],['BR',.4],['FR',PI],['BL',PI+.4]]){const s=sn(a+o);P.r(n,-s*A).r(n+'2',Math.max(0,cs(a+o))*.95*w*(n[0]==='B'?-1:1)*-.6)}P.t('hips',0,Math.abs(sn(a))*.035*w,0).r('hips',sn(a*2)*.03*w,0,sn(a)*.04*w).r('chest',-sn(a*2+.6)*.05*w).r('neck',sn(a*2)*.05*w).r('head',-sn(a*2)*.04*w);for(let i=1;i<6;i++)P.r('T'+i,.05*w,sn(a-i*.5)*.1*w,0)},
  crouch(P,k){P.t('hips',0,-.09*k,0).r('chest',.1*k);for(const n of['FL','FR'])P.r(n,-.5*k).r(n+'2',.85*k);for(const n of['BL','BR'])P.r(n,.45*k).r(n+'2',-.75*k)},
  leap(P,k){for(const n of['FL','FR'])P.r(n,-1.25*k).r(n+'2',-.1*k);for(const n of['BL','BR'])P.r(n,1.05*k).r(n+'2',-.3*k);P.r('neck',-.18*k)},
  pose(n,q,P,w){const c=this;switch(n){
    case'biss':{c.crouch(P,gl_(q,0,.36));c.leap(P,gl_(q,.26,.6));const j=kf(q,[0,0],[.22,.15],[.42,.95],[.5,.0,2],[.62,.05],[.7,0]);P.r('jaw',j).r('neck',kf(q,[0,0],[.25,.2],[.42,-.45],[.5,.4,2],[.62,.3],[1,0])).r('head',kf(q,[0,0],[.42,-.3],[.5,.25,2],[.6,sn(q*60)*.15],[1,0]),sn(q*46)*.35*gl_(q,.5,.68),0);P.eye[1]+=gl_(q,0,.8);break}
    case'klaue':{c.crouch(P,gl_(q,0,.34)*.8);P.r('hips',kf(q,[0,0],[.3,-.2],[.42,-.75],[.54,.15,2],[1,0])).r('chest',0,kf(q,[0,0],[.36,-.4],[.5,.55,2],[1,0]),0);P.r('FR',kf(q,[0,0],[.36,-2.2],[.5,.4,2],[.65,.2],[1,0]),0,kf(q,[0,0],[.36,.7],[.5,-.7,2],[1,0])).r('FR2',kf(q,[0,0],[.36,.6],[.48,0,2],[1,0])).r('FL',gl_(q,.2,.6)*-.7).r('BL',kf(q,[0,0],[.42,.55],[1,0])).r('BR',kf(q,[0,0],[.42,.55],[1,0])).r('jaw',gl_(q,.2,.8)*.4);P.eye[1]+=gl_(q,0,.8);break}
    case'ruf':{const k=kf(q,[0,0],[.28,-1],[.42,1,2],[.8,1],[1,0]);c.crouch(P,Math.max(0,-k)*.8);P.r('neck',k<0?-k*.3:-.42*k).r('head',k<0?-k*.25:-.38*k,0,0).r('jaw',Math.max(0,k)*(.62+sn(q*90)*.06)).r('chest',-Math.max(0,k)*.14).r('EL',.5*Math.max(0,k)).r('ER',.5*Math.max(0,k));for(let i=1;i<6;i++)P.r('T'+i,.16*Math.max(0,k),sn(q*40+i)*.06*Math.max(0,k),0);if(k>0)P.t('hips',sn(q*110)*.008,0,0);P.eye[0]=k>0?.0:.3;P.eye[1]+=Math.max(0,k);break}
    case'stoss':{c.crouch(P,gl_(q,0,.4));P.r('neck',kf(q,[0,0],[.3,.5],[.46,.75,2],[.6,-.4],[1,0])).r('head',kf(q,[0,0],[.3,.35],[.46,.4,2],[.6,-.5],[1,0]));const a=q*46,k=gl_(q,.22,.55);for(const[m,o]of[['FL',0],['BR',.4],['FR',PI],['BL',PI+.4]])P.r(m,-sn(a+o)*.9*k);break}
    case'baum':{const k=kf(q,[0,0],[.18,-.25],[.42,1],[.62,1.05],[.74,-.15,2],[1,0]);P.r('hips',-.95*k).t('hips',0,.1*Math.max(0,k),0);for(const m of['FL','FR'])P.r(m,-.9*k+sn(q*34+(m==='FL'?0:2))*.4*Math.max(0,k)).r(m+'2',1.1*Math.max(0,k));for(const m of['BL','BR'])P.r(m,.95*k);P.r('neck',.35*k).r('head',.2*k).r('jaw',gl_(q,.25,.75)*.5);P.eye[1]+=gl_(q,.1,.9);break}
    case'dreh':{const k=gl_(q,.12,.88);c.leap(P,k*.6);w.spin=q<.15?0:smooth(clamp((q-.15)/.6))*PI*2;for(let i=1;i<6;i++)P.r('T'+i,.12*k,.3*k,0);break}
    case'spuck':{const k=kf(q,[0,0],[.34,-1],[.46,1,2],[.7,.7],[1,0]);P.r('neck',k<0?-.45*-k:.35*k).r('head',k<0?.3*k:.1*k).r('jaw',Math.max(0,k)*.75).s('chest',1+Math.max(0,-k)*.14).t('hips',0,0,-.05*Math.max(0,-k));c.crouch(P,Math.max(0,k)*.4);P.eye[1]+=.8*gl_(q,0,1);break}
    case'schutz':{const k=kf(q,[0,0],[.2,1],[.8,1],[1,0]);c.crouch(P,k);P.r('neck',.3*k).r('EL',.8*k).r('ER',.8*k);P.eye[1]+=.6*k;break}
    case'jubel':{const h=Math.abs(sn(q*PI*3));P.t('hips',0,h*.16,0).r('hips',-.15*h).r('neck',-.25,sn(q*12)*.2,0).r('head',-.15,0,sn(q*18)*.2).r('jaw',.3);c.leap(P,h*.4);for(let i=1;i<6;i++)P.r('T'+i,0,sn(q*46-i*.5)*.35,0);P.eye[0]=.72;P.eye[3]=.1;break}
    case'treffer':{const k=1-q,s=sn(q*PI);P.t('hips',0,0,-.1*s).r('hips',-.18*s,0,.16*s).r('neck',.35*s,-.3*s,0).r('head',-.35*s,.4*s*k,.25*s).r('jaw',.3*s).r('EL',.7*s).r('ER',.7*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.7));P.t('hips',0,-.18*k,0).r('hips',0,0,1.25*k).r('neck',.3*k,0,.2*k).r('head',.2*k,0,.2*k).r('FL',-.6*k).r('FR',.3*k).r('BL',.5*k).r('BR',-.3*k);P.eye[0]=k;break}
  }}},
// ----- Aufrechte: Hase und Igel -----
hase:{
  idle(t,P,w,k){const b=sn(t*2.4);P.s('body',1+b*.012,1+b*.02,1+b*.012).r('chest',b*.015,sn(t*.7)*.08*k,0).r('head',sn(t*.6)*.06,sn(t*.8)*.2*k,sn(t*1.1)*.09).r('AL',-.1+b*.05,0,.12+b*.04).r('AR',-.1+b*.05,0,-.12-b*.04).r('EL',sn(t*1.1)*.05,0,.03).r('ER',sn(t*1.1+1)*.05,0,-.03).r('SP',b*.03);const h=t%5.2;if(h<.5){const j=gl_(h,0,.5);P.t('body',0,j*.09,0);P.r('LL',.4*j).r('LR',.4*j).r('AL',0,0,.5*j).r('AR',0,0,-.5*j)}},
  walk(t,P,w,W){const hop=W.id<54&&W.id>50;if(hop){const a=(t*2.6)%1,j=sn(a*PI);P.t('body',0,j*.2*w,0).r('body',(.25-.5*a)*w).r('LL',(a<.5?.8:-.6)*j*w).r('LR',(a<.5?.8:-.6)*j*w).r('AL',-.8*j*w).r('AR',-.8*j*w).s('body',1,1-.16*gl_(a,.86,1)*w,1)}else{const a=t*12;P.r('LL',sn(a)*.7*w).r('LR',-sn(a)*.7*w).r('AL',-sn(a)*.6*w).r('AR',sn(a)*.6*w).t('body',0,Math.abs(sn(a))*.03*w,0).r('body',.12*w,0,sn(a)*.09*w)}},
  pose(n,q,P,w){switch(n){
    case'kick':{const k=gl_(q,.25,.7);P.r('body',kf(q,[0,0],[.22,.35],[.44,-.75,2],[.62,-.5],[1,0])).r('LR',kf(q,[0,0],[.3,.8],[.46,-1.7,2],[.62,-1.3],[1,0])).r('LR2',kf(q,[0,0],[.46,.5],[1,0])).r('LL',.5*k).r('AL',-.6*k,0,.9*k).r('AR',-.2*k,0,-1*k).s('body',1,1-.2*gl_(q,.05,.28),1);P.eye[1]+=gl_(q,.1,.8);break}
    case'dreh':{const k=gl_(q,.05,.95);w.spin=smooth(clamp((q-.08)/.8))*PI*4;P.r('AL',-.4*k,0,1.7*k).r('AR',-.4*k,0,-1.7*k).t('body',0,.22*k,0).r('LL',.3*k).r('LR',-.4*k).r('head',-.2*k);P.eye[0]=.7*k;break}
    case'tanz':{const k=gl_(q,0,1);P.r('AL',-2.3*k,0,.5*k+sn(q*22)*.3*k).r('AR',-2.3*k,0,-.5*k+sn(q*22)*.3*k).r('body',0,sn(q*13)*.35*k,sn(q*13)*.12*k).t('body',0,Math.abs(sn(q*13))*.09,0).r('head',-.25*k,0,sn(q*13)*.2);P.eye[0]=.65*k;break}
    case'wurf':case'spuck':{const k=kf(q,[0,0],[.34,-1],[.48,1,2],[.7,.6],[1,0]);P.r('chest',k*.35,k*.3,0).r('AR',k<0?2.2*k:-1.5+k*.6,0,k<0?.5*k:0).r('AR2',k<0?-.8:0).r('AL',-.3,0,.6*Math.abs(k)).r('head',k*.15);P.eye[1]+=gl_(q,.1,.9);break}
    case'rolle':{const k=kf(q,[0,0],[.2,1],[.7,1],[.85,0],[1,0]);P.r('head',1.0*k).t('head',0,-.16*k,-.02*k).r('LL',-1.1*k).r('LR',-1.1*k).t('LL',0,.07*k,.02*k).t('LR',0,.07*k,.02*k).r('AL',-.8*k).r('AR',-.8*k).s('SP',1+.12*k);w.roll=q<.16?0:smooth(clamp((q-.16)/.6))*PI*6;P.eye[0]=k;break}
    case'sträub':case'ruf':{const k=kf(q,[0,0],[.3,-1],[.44,1,2],[.8,1],[1,0]),m=Math.max(0,k);P.r('body',k*-.22).s('SP',1+.35*m,1+.35*m,1+.45*m).r('AL',-.5*m,0,1.5*m).r('AR',-.5*m,0,-1.5*m).r('head',-.3*m).s('body',1,1-.16*Math.max(0,-k),1).t('body',sn(q*110)*.012*m,0,0);P.eye[1]+=m;P.eye[0]=k<0?.5:0;break}
    case'schutz':{const k=kf(q,[0,0],[.2,1],[.8,1],[1,0]);P.r('AL',-1.3*k,0,-.2*k).r('AR',-1.3*k,0,.2*k).r('head',.3*k).s('body',1,1-.1*k,1);P.eye[0]=.5*k;break}
    case'jubel':{const h=Math.abs(sn(q*PI*3));P.t('body',0,h*.22,0).r('AL',-2.6,0,.4).r('AR',-2.6,0,-.4).r('LL',.4*h).r('LR',.4*h).r('head',-.2,0,sn(q*18)*.2);P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);P.r('body',-.3*s,0,.18*s).t('body',0,0,-.08*s).r('head',-.3*s,.35*s,.2*s).r('AL',-.6*s,0,.9*s).r('AR',-.6*s,0,-.9*s).r('EL',.8*s).r('ER',.8*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.7));P.r('body',-1.45*k).t('body',0,-.03*k,-.1*k).r('AL',0,0,1.2*k).r('AR',0,0,-1.2*k).r('head',.2*k,.3*k,0).r('LL',-.4*k).r('LR',-.2*k);P.eye[0]=k;break}
    default:RIGS.hase.pose('kick',q,P,w)}}},
// ----- Schildkröte -----
krote:{
  idle(t,P,w,k){const b=sn(t*1.5);P.t('body',0,b*.006,0).r('body',b*.012,0,sn(t*.8)*.02).r('neck',sn(t*.7)*.06,sn(t*.5)*.14*k,0).r('head',-sn(t*.7)*.05,sn(t*.45)*.14*k,sn(t*.6)*.05).r('jaw',Math.max(0,sn(t*.9)-.7)*.5)},
  walk(t,P,w){const a=t*8;for(const[n,o]of[['FL',0],['BR',0],['FR',PI],['BL',PI]])P.r(n,-sn(a+o)*.5*w).t(n,0,Math.max(0,cs(a+o))*.03*w,0);P.r('body',0,0,sn(a)*.06*w).t('body',0,Math.abs(sn(a))*.02*w,0).r('neck',sn(a*2)*.05*w)},
  tuck(P,k){for(const n of['FL','FR','BL','BR'])P.s(n,1-.65*k).t(n,0,.1*k,0);P.t('neck',0,-.05*k,-.22*k).s('neck',1-.45*k).s('T1',1-.6*k).t('body',0,-.12*k,0)},
  pose(n,q,P,w){switch(n){
    case'panzer':{const k=kf(q,[0,0],[.18,1],[.72,1],[.88,0],[1,0]);this.tuck(P,k);w.spin=q<.16?0:smooth(clamp((q-.16)/.6))*PI*6;break}
    case'stampf':case'ruf':{const k=kf(q,[0,0],[.35,1],[.46,-.3,2],[.6,.0],[1,0]);P.r('body',-.55*k).t('body',0,.13*Math.max(0,k),0).r('FL',-.7*k).r('FR',-.7*k).r('BL',.5*k).r('BR',.5*k).r('neck',.35*k).r('head',.1*k).r('jaw',gl_(q,.2,.8)*.45);P.eye[1]+=gl_(q,.1,.9);break}
    case'schutz':{const k=kf(q,[0,0],[.22,1],[.8,1],[1,0]);this.tuck(P,k*.7);P.s('shell',1+.06*k);P.eye[1]+=.5*k;break}
    case'biss':case'spuck':{const k=kf(q,[0,0],[.32,-1],[.46,1,2],[.65,.6],[1,0]);P.t('neck',0,0,.12*k).r('neck',k<0?-.3*-k:.2*k).r('head',-.25*k).r('jaw',Math.max(0,k)*.8).t('body',0,0,.05*k);P.eye[1]+=gl_(q,.1,.9);break}
    case'jubel':{const h=Math.abs(sn(q*PI*3));P.t('body',0,h*.1,0).r('body',-.2*h,0,sn(q*19)*.1).r('neck',-.35).r('head',-.1,0,sn(q*19)*.25).r('jaw',.35).r('FL',-.7*h).r('FR',-.7*h);P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);this.tuck(P,.45*s);P.r('body',-.12*s,0,.12*s).r('head',0,.3*s,.2*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.7));P.r('body',0,0,PI*.92*k).t('body',0,.12*k,0).r('neck',-.5*k).r('FL',sn(q*20)*.3*k).r('BR',sn(q*24)*.3*k);P.eye[0]=k;break}
    default:this.pose('stampf',q,P,w)}}},
// ----- Qualle -----
qualle:{
  idle(t,P,w,k){const a=t*1.9,b=sn(a),c=Math.max(0,b);P.t('bell',0,sn(a-1.1)*.07,0).s('bell',1-b*.06,1+b*.08,1-b*.06).s('rim',1-b*.11,1,1-b*.11).r('bell',sn(t*.8)*.07,sn(t*.6)*.18*k,sn(t*.9)*.08);for(let i=0;i<8;i++){P.r('t'+i,sn(a-.9+i*.8)*.2,0,cs(a-.9+i*.9)*.2).r('u'+i,sn(a-1.9+i*.8)*.32,0,cs(a-1.9+i*.9)*.32)}},
  walk(t,P,w){P.r('bell',.35*w);for(let i=0;i<8;i++)P.r('t'+i,.5*w+sn(t*8+i)*.12*w).r('u'+i,.35*w+sn(t*8-1+i)*.15*w)},
  pose(n,q,P,w){const N=8,T=(f)=>{for(let i=0;i<N;i++){const a=(i+.5)/N*6.283;f(i,sn(a),cs(a))}};switch(n){
    case'spuck':{const k=kf(q,[0,0],[.34,-1],[.46,1,2],[.65,.3],[1,0]);P.s('bell',1-k*-.16,1+k*.16,1-k*-.16).s('rim',1-.24*Math.max(0,-k)+.12*Math.max(0,k)).r('bell',-.7*Math.max(0,k)+.2*Math.max(0,-k)).t('bell',0,.06*k,-.1*k);T((i,x,z)=>P.r('t'+i,z*.5*k,0,-x*.5*k));P.eye[1]+=.7*gl_(q,0,1);break}
    case'dreh':{const k=gl_(q,.02,.98);w.spin=smooth(q)*PI*4;T((i,x,z)=>P.r('t'+i,-z*1.25*k,0,x*1.25*k).r('u'+i,-z*.5*k,0,x*.5*k));P.t('bell',0,.25*k,0).s('bell',1+.1*k,1-.06*k,1+.1*k);P.eye[0]=.7*k;break}
    case'gebet':case'ruf':{const k=gl_(q,0,1);P.t('bell',0,.3*k,0).r('bell',-.3*k);T((i,x,z)=>P.r('t'+i,-z*.55*k+z*sn(q*24+i)*.15*k,0,x*.55*k).r('u'+i,z*.9*k,0,-x*.9*k));P.eye[0]=.85*k;break}
    case'schutz':{const k=gl_(q,0,1);T((i,x,z)=>P.r('t'+i,z*.4*k,0,-x*.4*k));P.s('rim',1-.2*k);P.eye[0]=.5*k;break}
    case'jubel':{const h=Math.abs(sn(q*PI*3));P.t('bell',0,h*.22,0).s('bell',1-.1*h,1+.14*h,1-.1*h).r('bell',0,0,sn(q*19)*.25);T((i,x,z)=>P.r('t'+i,-z*.8*h,0,x*.8*h));P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);P.s('bell',1+.22*s,1-.25*s,1+.22*s).r('bell',-.45*s,.4*s,.25*s).t('bell',0,0,-.1*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.5));P.t('bell',0,-.5*k,0).s('bell',1+.25*k,1-.45*k,1+.25*k).r('bell',.25*k);T((i,x,z)=>P.r('t'+i,-z*1.3*k,0,x*1.3*k));P.eye[0]=k;break}
    default:this.pose('spuck',q,P,w)}}},
// ----- Golem -----
golem:{
  idle(t,P,w,k){const b=sn(t*1.4);P.t('body',0,b*.012,0).s('body',1+b*.01,1+b*.015,1+b*.012).r('body',0,sn(t*.45)*.06*k,sn(t*.7)*.025).r('head',sn(t*.6)*.05,sn(t*.5)*.24*k,sn(t*.4)*.06).r('AL',sn(t*1.4-.6)*.06,0,.05+b*.03).r('AR',sn(t*1.4-.9)*.06,0,-.05-b*.03).r('AL2',-.12+b*.04).r('AR2',-.12+b*.04).r('jaw',Math.max(0,sn(t*.7)-.8)*.7)},
  walk(t,P,w){const a=t*7.5;P.r('LL',sn(a)*.55*w).r('LR',-sn(a)*.55*w).r('AL',-sn(a)*.6*w).r('AR',sn(a)*.6*w).r('body',.06*w,sn(a)*.12*w,sn(a)*.1*w).t('body',0,Math.abs(cs(a))*.05*w,0)},
  pose(n,q,P,w){switch(n){
    case'faust':{const k=kf(q,[0,0],[.34,-1],[.46,1,2],[.62,.8],[1,0]);P.r('body',.22*Math.max(0,k),-.7*k,0).r('AR',k<0?1.5*k*-.9:-1.55*k,0,k<0?-.4:0).r('AR2',k<0?-1.1*-k:0).t('AR2',0,-.06*Math.max(0,k),0).r('AL',.4*k,0,.35).r('LL',-.3*k).r('LR',.3*k).r('head',0,.4*k,0);P.eye[1]+=gl_(q,.1,.9);break}
    case'stampf':{const k=kf(q,[0,0],[.38,1],[.5,-.55,2],[.7,-.45],[1,0]),u=Math.max(0,k),d=Math.max(0,-k);P.r('AL',-2.9*u-1.0*d,0,.25*u).r('AR',-2.9*u-1.0*d,0,-.25*u).r('body',-.25*u+.7*d).t('body',0,.12*u-.1*d,0).r('head',-.2*u-.3*d).r('jaw',gl_(q,.15,.85)*.6).r('LL',-.35*d).r('LR',-.35*d);P.eye[1]+=gl_(q,.1,.9);break}
    case'trommel':case'ruf':{const k=gl_(q,0,1),a=q*34;P.r('body',-.2*k,sn(a)*.12*k,0).r('AL',(-1.15+sn(a)*.45)*k,0,-.55*k).r('AR',(-1.15-sn(a)*.45)*k,0,.55*k).r('AL2',-1.1*k).r('AR2',-1.1*k).r('head',-.35*k).r('jaw',.6*k);P.eye[1]+=k;break}
    case'wurf':case'spuck':RIGS.golem.pose('faust',q,P,w);break;
    case'schutz':{const k=kf(q,[0,0],[.22,1],[.8,1],[1,0]);P.r('AL',-1.3*k,0,-.6*k).r('AR',-1.3*k,0,.6*k).r('AL2',-.9*k).r('AR2',-.9*k).r('body',.12*k).t('body',0,-.05*k,0).r('head',.2*k);P.eye[1]+=.5*k;break}
    case'jubel':{const h=Math.abs(sn(q*PI*3));P.r('AL',-2.7,0,.3).r('AR',-2.7,0,-.3).t('body',0,h*.1,0).r('body',0,0,sn(q*19)*.1).r('head',-.2,0,sn(q*19)*.15).r('jaw',.4);P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);P.r('body',-.2*s,.25*s,.1*s).t('body',0,0,-.06*s).r('head',-.2*s,-.4*s,.15*s).r('AL',-.3*s,0,.4*s).r('AR',-.3*s,0,-.4*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.6));P.t('body',0,-.22*k,0).r('body',.55*k).r('head',.5*k,0,.3*k).r('AL',.3*k,0,.5*k).r('AR',.3*k,0,-.5*k).r('LL',-1.1*k).r('LR',-1.1*k);P.eye[0]=k;break}
    default:this.pose('faust',q,P,w)}}},
// ----- Schwebende Geister -----
geist:{
  idle(t,P,w,k){P.t('body',0,sn(t*1.8)*.05,0).r('body',sn(t*1.1)*.05,sn(t*.6)*.14*k,sn(t*.9)*.07).r('head',sn(t*.8)*.05,sn(t*.7)*.12*k,sn(t*1.2)*.06).t('HL',sn(t*1.5)*.02,sn(t*2.1)*.045,cs(t*1.7)*.02).t('HR',sn(t*1.4+2)*.02,sn(t*2.1+1.6)*.045,cs(t*1.6+1)*.02).r('T1',sn(t*2)*.12,0,cs(t*1.7)*.1).r('T2',sn(t*2-.8)*.22,0,cs(t*1.7-.8)*.2).r('T3',sn(t*2-1.6)*.3,0,cs(t*1.7-1.6)*.28).r('C1',sn(t*1.6)*.06,0,sn(t*1.3)*.05).r('C2',sn(t*1.6-.8)*.12,0,sn(t*1.3-.8)*.1).t('HA',0,sn(t*2.2)*.02,0).r('HA',sn(t)*.08,t*.7,0);const f=sn(t*2.6);P.r('WL',0,f*.16,f*.13).r('WR',0,-f*.16,-f*.13).r('WL2',0,sn(t*2.6-.6)*.2,sn(t*2.6-.6)*.14).r('WR2',0,-sn(t*2.6-.6)*.2,-sn(t*2.6-.6)*.14).s('K',1+sn(t*9)*.05)},
  walk(t,P,w){P.r('body',.32*w).r('T1',.35*w).r('T2',.3*w).r('C1',.3*w).r('C2',.35*w);const f=sn(t*9)*w;P.r('WL',0,0,f*.35).r('WR',0,0,-f*.35)},
  pose(n,q,P,w){switch(n){
    case'wurf':case'spuck':{const k=kf(q,[0,0],[.36,-1],[.48,1,2],[.68,.7],[1,0]);P.r('body',-.18*-Math.min(0,k)+.25*Math.max(0,k),.35*k,0).t('HR',-.05*k,k<0?.22*-k:.06*k,k<0?-.24*-k:.34*k).t('HL',0,.05,k<0?.12:-.08).s('HR',1+.35*Math.max(0,k)).r('WL',0,.4*k,0).r('WR',0,-.4*k,0);P.eye[1]+=gl_(q,.1,.9);break}
    case'hoch':case'ruf':{const k=kf(q,[0,0],[.36,1],[.5,1.05],[.62,-.35,2],[1,0]);P.t('body',0,.2*k,0).t('HL',.06*k,.42*k,.02*k).t('HR',-.06*k,.42*k,.02*k).r('body',-.2*k).s('K',1+.4*Math.max(0,k)).r('WL',0,0,.7*k).r('WR',0,0,-.7*k).r('head',-.15*k).s('HA',1+.4*Math.max(0,k));P.eye[1]+=gl_(q,.1,.9)*(w.id>150?0:1);if(w.id>150)P.eye[0]=.8*gl_(q,.1,.9);break}
    case'griff':{const k=kf(q,[0,0],[.36,-1],[.5,1,2],[.72,.8],[1,0]);P.t('HL',.24*Math.max(0,k)-.18*Math.max(0,-k),.06,.3*k).t('HR',-.24*Math.max(0,k)+.18*Math.max(0,-k),.06,.3*k).r('HL',0,0,.6*k).r('HR',0,0,-.6*k).r('body',.3*k).s('body',1+.08*Math.max(0,-k));P.eye[1]+=gl_(q,.1,.9);break}
    case'segen':{const k=gl_(q,0,1);P.t('body',0,.24*k,0).t('HL',.1*k,.1*k,.12*k).t('HR',-.1*k,.1*k,.12*k).r('head',.2*k).r('WL',0,-.2*k,.95*k).r('WR',0,.2*k,-.95*k).r('WL2',0,0,.35*k).r('WR2',0,0,-.35*k).s('HA',1+.5*k).t('HA',0,.06*k,0);P.eye[0]=.9*k;break}
    case'schutz':{const k=gl_(q,0,1);P.t('HL',.18*k,.05*k,.14*k).t('HR',-.18*k,.05*k,.14*k).r('WL',0,1.0*k,0).r('WR',0,-1.0*k,0);P.eye[0]=.5*k;break}
    case'jubel':{const h=sn(q*PI*4);w.spin=smooth(q)*PI*2;P.t('body',0,.12+h*.06,0).t('HL',0,.35,0).t('HR',0,.35,0).r('body',0,0,h*.15).r('WL',0,0,h*.5).r('WR',0,0,-h*.5);P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);P.r('body',-.5*s,.4*s,.25*s).t('body',0,0,-.14*s).s('body',1+.1*s,1-.12*s,1).t('HL',-.1*s,.1*s,0).t('HR',.1*s,.1*s,0);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.5));P.t('body',0,-.35*k,0).r('body',.5*k,1.5*k,.3*k).s('body',1-.15*k).t('HL',0,-.2*k,0).t('HR',0,-.2*k,0);P.eye[0]=k;break}
    default:this.pose('wurf',q,P,w)}}},
// ----- Schlange -----
schlange:{
  idle(t,P,w,k){for(let i=5;i<9;i++)P.r('S'+i,sn(t*1.3-i*.5)*.035,sn(t*.9-i*.4)*.07*k,sn(t*1.1-i*.55)*.055);P.r('N2',sn(t*1.2)*.03,sn(t*.7)*.12*k,sn(t*1.0)*.06).r('head',sn(t*1.3-1)*.06,sn(t*.7)*.12*k,-sn(t*1.0)*.09);const z=t%2.7;P.r('jaw',z<.4?.12:0).s('TZ',1,1,z<.4?1+gl_(z,0,.4)*.3+sn(z*60)*.1:.15).r('T1',0,sn(t*1.6)*.15).r('T2',sn(t*2.4)*.2,sn(t*2.1)*.3,0).r('QL',sn(t*1.1)*.06,sn(t*.8)*.12,sn(t*1.2)*.08).r('QR',sn(t*1.1+1)*.06,sn(t*.8+1)*.12,sn(t*1.2+1)*.08).r('QL2',sn(t*1.3)*.08).r('QR2',sn(t*1.3+1)*.08).r('XL',0,sn(t*.9)*.2).r('XR',0,sn(t*.9+2)*.2)},
  walk(t,P,w){const a=t*7;for(let i=0;i<9;i++)P.r('S'+i,0,sn(a-i*.8)*.1*w,0);P.r('S6',.18*w).r('S0',0,sn(a)*.12*w)},
  pose(n,q,P,w){const N=(k)=>{for(let i=5;i<9;i++)P.r('S'+i,k);};switch(n){
    case'biss':case'dreifach':{const k=kf(q,[0,0],[.34,-1],[.46,1,2],[.62,.8],[1,0]);N(k<0?.12*k:.2*k);P.r('N2',k<0?-.2*-k:.15*k).r('head',k<0?.55*-k:-.55*k).r('jaw',kf(q,[0,0],[.34,.4],[.44,1.05],[.5,.1,2],[.62,.15],[1,0]));for(const[m,d]of[['L',.06],['R',.12]]){const z=kf(q,[0,0],[.3+d,-1],[.42+d,1,2],[.62+d,.5],[1,0]);P.r('Q'+m,.35*z).r('Q'+m+'2',.4*z).r('X'+m,-.4*z).r('X'+m+'j',.7*gl_(q,.25+d,.5+d))}P.eye[1]+=gl_(q,.1,.9);break}
    case'spuck':case'ruf':{const k=kf(q,[0,0],[.34,-1],[.46,1,2],[.78,.9],[1,0]);N(k<0?.09*k:.07*k);P.r('N2',.12*k).s('N2',1+.22*Math.max(0,k),1,1).r('head',k<0?.35*-k:-.3*k,sn(q*20)*.2*Math.max(0,k),0).r('jaw',Math.max(0,k)*.9);P.eye[1]+=gl_(q,.1,.9);for(const m of['L','R'])P.r('X'+m+'j',.7*Math.max(0,k)).r('Q'+m,-.15*k);break}
    case'schutz':{const k=gl_(q,0,1);N(-.14*k);P.r('head',.4*k);P.eye[1]+=.5*k;break}
    case'jubel':{const a=sn(q*19);for(let i=5;i<9;i++)P.r('S'+i,0,0,a*.12);P.r('head',-.2,0,-a*.4).r('jaw',.35);P.eye[0]=.72;break}
    case'treffer':{const s=sn(q*PI);N(-.14*s);P.r('head',-.35*s,.5*s,.2*s).r('jaw',.4*s);P.eye[0]=.95*gl_(q,0,.8);break}
    case'ko':{const k=smooth(clamp(q*1.6));P.r('S5',0,0,.5*k).r('S6',0,0,.6*k).r('S7',0,0,.4*k).r('head',.2*k,0,-.3*k).r('jaw',.3*k);P.eye[0]=k;break}
    default:this.pose('spuck',q,P,w)}}}
};
