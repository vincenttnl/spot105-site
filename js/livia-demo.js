'use strict';
// Livia expliquée à quelqu'un qui découvre (30/12). Trois façons de la jouer, au choix avec window.V7.livia :
//  a · la porte : l'ascenseur s'ouvre une fois sur ce qu'elle recale, une fois sur les trois bonnes. Trois secondes en tout (01/01/2027 : « faut que ça aille beaucoup plus vite »)
//  b · le tri : douze épingles bien rangées, chaque mot en retire, il en reste trois
//  c · la demande : une phrase, elle réfléchit, elle répond
// Partout, la fin est la même : l'épingle retenue DEVIENT la carte (elle se pose, sa photo s'ouvre, puis elle va marquer le métro). Le style de la page est l'image de fin : arrêter la scène n'importe quand laisse une image juste.
// Nombres relevés dans le catalogue le 30/12/2026 (6 246 adresses, 434 bars à Paris ; à moins d'un kilomètre de Pigalle, 123 adresses dont 97 pour un soir à deux ; 86 adresses à Bastille dont 69 pour un soir entre potes ; « à Châtelet » = moins de 900 m, « à Bastille » 900 m, « vers Pigalle » 1 km). Les trois bars du match diffusent bien du sport, c'est écrit dans leur fiche.
// non : ce qu'elle recale à la porte, et le mot de la demande que ça éclaire (aucun lieu réel n'est nommé)
const DEMANDES=[
 {q:['Un bar','à Châtelet','pour voir le match'],c:'Le match',f:[434,71,3],k:'#FF2E2E',non:[['Trop loin',1],['Fermé'],['Pas de match',2]],
  l:[[1667,'The Frog & Rosbif','Étienne Marcel','2','Le match et une bière maison','m/s1667-1'],[1479,'Galway Irish Pub','Saint-Michel','5','Le match, puis un concert','m/s1479-1'],[1657,'The Auld Alliance','Saint-Paul','2','Des écrans et 100 whiskies','e14/demande-1657-o']]},
 {q:['Une soirée','romantique à deux','vers Pigalle'],c:'Une soirée à deux',f:[123,97,3],lab:['dans le quartier','pour vous deux','pour ce soir'],mot:[2,1,0],k:'#2563EB',non:[['Trop loin',2],['Trop bruyant',1],['Fermé']],
  l:[[30,"Terrass' Hotel",'Montmartre','1','La tour Eiffel en face','m/s30-1'],[345,'La Fantaisie','Cadet','1','Des citronniers sur le toit','m/s345-1'],[2557,'Le Bar à Bulles','Moulin Rouge','2','Un jardin caché, avec des DJ','m/s2557-2']]},
 {q:['Une soirée','entre potes','à Bastille'],c:'Entre potes',f:[86,69,3],lab:['dans le quartier','pour ta bande','pour ce soir'],mot:[2,1,0],k:'#FF2E2E',fin:'Ta soirée est prête.',suite:1,non:[['Trop loin',2],['Trop calme',1],['Fermé']],
  l:[[20,'Le Grand Bréguet','Bastille','1:30','19h, le premier verre','m/s20-3'],[210,'Bofinger','Bastille','0','20h30, on passe à table','e14/demande-210-o','#16A34A'],[6,'Moonshiner','Bastille','2:30','22h30, le bar caché','m/s6-1']]}];
const TOTAL105=6246;
function LiviaDemo({genre,R,E,o,G:LG0,geo,tr,calme,BASE,X,fin,chez,descend}){
 const D=document,OR=!window.Page.TEL,nb=n=>n.toLocaleString({en:'en-GB',es:'es-ES'}[window.S105L]||'fr-FR',{useGrouping:true}).replace(/\u202f/g,' '),MAJ=s=>s.replace(/^./,c=>c.toUpperCase());
 E.hidden=true;R.dataset.m='plan';R.classList.add('v7');
 const B=D.createElement('div');B.id='lx';B.dataset.g=genre;B.innerHTML=`
 <div class="x-tete"><p class="ka">${tr('Moi, c\'est Livia.')}</p><h2><span class="tl">${tr('Dis-moi ton envie,')}</span><span class="tl">${tr('je te trouve')} <em>${tr('l\'adresse')}<i class="pt"></i></em></span></h2>
  <ol class="x-pas">${['Tu me parles','Je trie','Tu sors'].map(t=>`<li><i><i></i></i><b>${tr(t)}</b></li>`).join('')}</ol></div>
 <div class="x-scene" role="group" aria-label="${tr('Un exemple')}"></div>
 <div class="x-bas"><span>${tr('Essaie :')}</span>${DEMANDES.map((d,i)=>`<button type="button" data-n="${i}" aria-pressed="false">${tr(d.c)}</button>`).join('')}</div><p class="sr" aria-live="polite"></p>`;R.append(B);
 const sc=B.querySelector('.x-scene'),pas=[...B.querySelectorAll('.x-pas li')],lit=B.querySelector('[aria-live]');
 let V={},n=0,jeton=0,actif=false,vu=false,touche=false,ouverte=false,tm=0,J=null,cle='';
 const etape=(k,ms=0)=>{B.dataset.e=k;pas.forEach((p,i)=>{p.classList.toggle('on',i===k);p.classList.toggle('fait',i<k);p.style.setProperty('--ms',(i===k?ms:180)+'ms')})},marque=()=>B.querySelectorAll('.x-bas [data-n]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 const oeil=(x,y,s=1)=>o.lv&&o.lv.regarde(x,y,s),saute=f=>o.lv&&o.lv.saute(f);
 // la place d'un élément dans la section, en mesures du dessin (les transformations ne comptent pas)
 const ou=e=>{let x=0,y=0;const w=e.offsetWidth,h=e.offsetHeight;for(;e&&e!==B;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return{x,y,w,h}};
 const DO='cubic-bezier(.16,.84,.3,1)',IO='cubic-bezier(.45,0,.25,1)',AC='cubic-bezier(.5,0,.9,.5)',RB='cubic-bezier(.3,1.4,.5,1)',P56=(c,cl='')=>`<svg class="${cl}" viewBox="-13 -13 26 34.1" width="56" height="73.4" aria-hidden="true"><path d="M-9 0A9 9 0 1 1 9 0C9 7.02 1.62 13.05 0 17.1C-1.62 13.05-9 7.02-9 0Z" fill="#fff" stroke="#14101A" stroke-width="2.2"/><circle r="3.9" fill="${c}"/></svg>`;
 // ----- la demande et les trois adresses, dans leur état d'arrivée
 const html=d=>{const S=d.suite;return`<div class="x-porte"${genre==='a'?'':' hidden'}><img src="${BASE}img/e14/lx-porte.webp?v=2" alt="" draggable="false"><i class="x-lum"></i><div class="x-ouv">${genre==='a'?d.non.map((_,i)=>P56(['#2563EB','#16A34A','#FF2E2E'][i])).join(''):''}<b></b><b></b></div>${genre==='a'?d.non.map(([t])=>`<p><span>${X(tr(t))}</span></p>`).join(''):''}</div>
  <div class="x-tri">${genre==='b'?TRI.filter(t=>t[2]<3).map(t=>P56(t[3]||d.k)).join(''):''}</div>
  <div class="x-fil"><p class="x-moi">${d.q.map(t=>`<span><i></i>${[...tr(t)].map(c=>c===' '?' ':`<b>${X(c)}</b>`).join('')}</span>`).join(' ')}<u></u></p></div>
  <div class="x-dit cpt"><p>${genre!=='c'?`<b></b><span></span>`:X(tr("Attends, je regarde…"))}</p></div><div class="x-dit d2"><p>${X(tr(d.fin||"J'en ai trois pour toi."))}</p></div>
  <div class="x-cartes${S?' suite':''}">${d.l.map((l,i)=>{const t=tr(l[4]),c=S?t.indexOf(','):-1,h=S?t.slice(0,c):'',m=S?MAJ(t.slice(c+1).trim()):t;return`<div class="x-l">${S?`<div class="x-he"><i>${P56(l[6]||d.k,'ep')}</i><b>${X(h)}</b>${i<2?'<s></s>':''}</div>`:''}<button type="button" data-i="${i}" aria-label="${h?X(h)+', ':''}${X(l[1])}, ${X(tr('Voir le spot'))}"><i class="om"></i><i class="fe"><i></i></i><span class="ph"><img src="${BASE}img/${l[5]}.webp" alt="" draggable="false"></span><span class="tx"><strong translate="no">${X(l[1])}</strong><em>${X(m)}</em><small>${S?'':`<i class="lo">${P56(l[6]||d.k,'ep')}</i>`}<span translate="no">${X(l[2])}</span><u>${X(fin(l[3]))}</u></small></span></button></div>`}).join('')}</div>`};
 // le tri : colonne, rangée, quand elle s'en va (3 : elle reste), sa couleur si ce n'est pas la bonne envie
 const TRI=[[0,0,1],[1,0,0,'#16A34A'],[2,0,3],[3,0,2],[0,1,3],[1,1,1],[2,1,0,'#FFD60A'],[3,1,0,'#FF00AE'],[0,2,0,'#A0522D'],[1,2,2],[2,2,1],[3,2,3]];
 // la bulle au plus juste, une fois la phrase coupée en lignes
 const serre=W=>{const m=W.querySelector('.x-moi'),z=getComputedStyle(m),b=[...m.querySelectorAll('span')].map(ou),g=ou(m);m.style.width=Math.ceil(Math.max(...b.map(e=>e.x+e.w))-g.x+parseFloat(z.paddingRight)+1)+'px'};
 // ----- le film : une seule horloge. Chaque élément a une animation de la longueur de la scène ; ce que fait Livia est accroché à la même horloge
 const film=(d,W)=>{const A=[],Q=[],L=LG0().L,q=s=>W.querySelector(s),qa=s=>[...W.querySelectorAll(s)];let D0=0;const F=[];
  const an=(e,K)=>F.push([e,K]),quand=(t,f)=>Q.push([t,f]),K1=(t,k,e)=>[t,k,e];
  // apparaître, disparaître : ap(élément, début, durée, d'où, courbe)
  const ap=(e,t,ms,de,ea=DO,t2,ms2=160,vers)=>{an(e,[[0,{opacity:0,transform:de}],[t,{opacity:0,transform:de},ea],[t+Math.min(110,ms*.4),{opacity:1}],[t+ms,{transform:'none'}],...(t2?[[t2,{opacity:1,transform:'none'},AC],[t2+ms2,{opacity:0,transform:vers||de}]]:[[t+ms+1,{opacity:1,transform:'none'}]])])};
  // ----- la phrase s'écrit, le trait suit
  const VI=genre==='a',T0=VI?60:260,PL=VI?12:OR?34:31,moi=q('.x-moi'),mots=qa('.x-moi span');let k=T0+170;ap(moi,T0,360,'translate3d(14px,16px,0) scale(.86)',RB);const cu=[],cur=q('.x-moi u'),bm=ou(moi);
  qa('.x-moi b').forEach(b=>{const p=b.parentNode;an(b,[[0,{opacity:0}],[k,{opacity:0},'steps(1)'],[k+1,{opacity:1}]]);const r=ou(b);cu.push([k,`translate3d(${r.x-bm.x+r.w}px,${r.y-bm.y}px,0)`]);k+=PL+(b.nextSibling&&b.nextSibling.nodeType===3?VI?8:22:0)});
  const FT=k;an(cur,[[0,{opacity:0,transform:cu[0][1]}],[T0+160,{opacity:0,transform:cu[0][1]},'steps(1)'],...cu.map(([t,m],i)=>[t+2,{opacity:1,transform:m},'steps(1)']),[FT+260,{opacity:1,transform:cu[cu.length-1][1]},'steps(1)'],[FT+262,{opacity:0}]]);
  quand(0,()=>{etape(0,FT+400);oeil(L.x+L.w*.9,L.y-L.w*1.2,.4)});for(let i=0;i<5;i++)quand(T0+i*(VI?(FT-T0)/5:240),()=>oeil(bm.x+bm.w*(.15+i*.18),bm.y+bm.h/2,.5));
  const vu1=(i,t)=>{const e=mots[i];an(e.firstElementChild,[[0,{transform:'scaleX(0)'}],[t,{transform:'scaleX(0)'},DO],[t+260,{transform:'none'}]]);an(e,[[0,{opacity:1}],[FT+(VI?10:240),{opacity:1}],[FT+(VI?90:420),{opacity:.55}],[t+30,{opacity:.55}],[t+190,{opacity:1}]])};
  // ----- les trois épingles retenues sont celles des cartes : on les pose où on veut dans la pièce, elles finissent à leur place
  const lig=qa('.x-l'),EP=qa('.ep').map((e,i)=>{const b=ou(e.parentNode),z=b.w/56;return{e,b,K:[],T:(x,y,w,r=0,sx=1,sy=1)=>`translate3d(${(x-w*sx/2-b.x).toFixed(1)}px,${(y-w*1.311*sy-b.y).toFixed(1)}px,0) scale(${(w/56*sx).toFixed(4)},${(w/56*sy).toFixed(4)}) rotate(${r}deg)`,x:b.x+b.w/2,y:b.y+b.w*1.311,w:b.w,z}});
  const arc=(p,[x,y,w],[x2,y2,w2],t,ms,h,co=0,N=8)=>{for(let i=0;i<=N;i++){const u=i/N,e=u*u*(3-2*u);p.K.push([t+ms*u,{opacity:1,transform:p.T(x+(x2-x)*e+4*co*u*(1-u),y+(y2-y)*e-4*h*u*(1-u),w+(w2-w)*e,(x2>x?1:-1)*Math.sin(Math.PI*2*u)*7)}])}};
  // l'arrivée. D : d'où part chaque épingle [x, y, largeur], t : quand
  const arrive=(DE2,t,h)=>{const v=VI?.62:1,PS=VI?d.suite?170:90:d.suite?430:200;quand(t,()=>{etape(2,1500*v);chez.classList.remove('tourne');void chez.offsetWidth;chez.classList.add('tourne');saute(.6)});ap(q('.d2'),t+120*v,360*v,'translate3d(-10px,8px,0) scale(.9)',RB);quand(t+160,()=>{lit.textContent=tr(d.fin||"J'en ai trois pour toi.")+' '+d.l.map(l=>l[1]).join(', ')});
   lig.forEach((g,i)=>{const s=t+i*PS,f=x=>g.querySelector(x),ph=ou(f('.ph')),p=EP[i],c=[ph.x+ph.w/2,ph.y+ph.h/2+Math.min(ph.h*.36,34),Math.min(ph.h*.6,52)];
    if(p.K.length)p.K.push([s,p.K[p.K.length-1][1]]);arc(p,DE2[i],c,s,470*v,h,genre==='c'?i*(OR?70:62):0);
    // elle se pose, sa photo s'ouvre derrière elle
    p.K.push([s+530*v,{opacity:1,transform:p.T(c[0],c[1],c[2],0,1.16,.84)},DO],[s+620*v,{opacity:1,transform:p.T(c[0],c[1],c[2],0,.96,1.05)},'ease-in-out'],[s+720*v,{opacity:1,transform:p.T(...c)},IO],[s+1130*v,{opacity:1,transform:p.T(p.x,p.y,p.w)}]);
    an(f('.ph'),[[0,{opacity:0,transform:'scale(.14)'}],[s+470*v-1,{opacity:0,transform:'scale(.14)'}],[s+470*v,{opacity:1,transform:'scale(.14)'},DO],[s+900*v,{opacity:1,transform:'none'}]]);an(f('img'),[[0,{transform:'scale(1.7)'}],[s+470*v,{transform:'scale(1.7)'},DO],[s+1150*v,{transform:'none'}]]);
    // le blanc glisse de sous la photo : une fenêtre qui avance, son contenu ne bouge pas
    an(f('.fe'),[[0,{transform:'translateX(-101%)'}],[s+690*v,{transform:'translateX(-101%)'},IO],[s+1120*v,{transform:'none'}]]);an(f('.fe i'),[[0,{transform:'translateX(101%)'}],[s+690*v,{transform:'translateX(101%)'},IO],[s+1120*v,{transform:'none'}]]);an(f('.om'),[[0,{opacity:0}],[s+900*v,{opacity:0}],[s+1250*v,{opacity:1}]]);
    [f('strong'),f('em'),f('small>span')].forEach((e,j)=>ap(e,s+(930+j*70)*v,340*v,'translate3d(-12px,0,0)'));ap(f('u'),s+1190*v,320*v,'scale(.5)',RB);
    const he=f('.x-he b'),li=f('.x-he s');if(he)ap(he,s+1040*v,340*v,'translate3d(0,-8px,0) scale(.8)',RB);if(li)an(li,[[0,{transform:'scaleY(0)'}],[s+1000*v,{transform:'scaleY(0)'},IO],[s+1400*v,{transform:'none'}]]);
    quand(s+330*v,()=>oeil(ph.x+ph.w/2,ph.y+ph.h/2,.6));if(i)quand(s+430*v,()=>saute(.25))});
   const z=t+2*PS;quand(z+1150*v,()=>oeil(ou(q('.x-cartes')).x+V.xcw*.6,V.xb+60,1.4));D0=z+1700*v};
  if(genre==='a'){// ----- la porte : elle s'ouvre sur les trois mauvaises, Livia fait non, elle se referme ; elle se rouvre sur les trois bonnes, qui filent droit sur leurs cartes
   const s=V.po[2],px=x=>V.po[0]+x*s,py=y=>V.po[1]+y*s,po=q('.x-porte'),[bg,bd]=qa('.x-ouv>b'),NO=qa('.x-ouv>svg'),NT=qa('.x-porte>p'),cx=px(306),cy=py(190),P1=FT-60,a=FT+120,ferme=a+360,o2=a+880,t=o2+200,EC=Math.max(OR?44:37,Math.min(OR?52:44,62*s)),PO=[-52,0,52],E1=PO.map(x=>[px(306+x),py(330),50*s]);
   an(po,[[0,{opacity:0,transform:'translate3d(0,22px,0)'}],[P1,{opacity:0,transform:'translate3d(0,22px,0)'},DO],[a+40,{opacity:1,transform:'none'}],[t+110,{opacity:1,transform:'none'},IO],[t+330,{opacity:0,transform:'translate3d(0,-10px,0) scale(.97)'}]]);
   const pl=(e,c)=>an(e,[[0,{transform:'none'}],...[[a,1],[a+170,0],[ferme,0,AC],[ferme+100,1],[o2,1],[o2+160,0]].map(([t,x,ea])=>[t,{transform:x?'none':`translateX(${c*101}%)`},ea||DO])]);pl(bg,-1);pl(bd,1);
   an(q('.x-lum'),[[0,{opacity:0}],[o2+40,{opacity:0}],[o2+150,{opacity:1}],[t+120,{opacity:1}],[t+300,{opacity:0}]]);
   // les trois recalées, côte à côte ; la porte se referme sur elles et dit pourquoi
   d.non.forEach(([,m],i)=>{const T=(y,z)=>`translate3d(${(PO[i]*s).toFixed(1)}px,${(y*s).toFixed(1)}px,0) scale(${z})`,l=ferme+40+i*60,Y=`translate3d(0,${((i-1)*EC).toFixed(1)}px,0)`;
    an(NO[i],[[0,{opacity:0,transform:T(-14,.36)}],[a+30+i*25,{opacity:0,transform:T(-14,.36)},DO],[a+90+i*25,{opacity:1}],[a+190+i*25,{opacity:1,transform:T(0,.58)}],[ferme,{opacity:1,transform:T(0,.58)},AC],[ferme+100,{opacity:0,transform:T(-8,.46)}]]);
    an(NT[i],[[0,{opacity:0,transform:`${Y} scale(.6) rotate(-6deg)`}],[l,{opacity:0,transform:`${Y} scale(.6) rotate(-6deg)`},RB],[l+80,{opacity:1}],[l+190,{transform:`${Y} scale(1) rotate(0deg)`}],[o2-60,{opacity:1,transform:`${Y} scale(1) rotate(0deg)`},AC],[o2+40,{opacity:0,transform:`${Y} scale(.9) rotate(0deg)`}]]);if(m!=null)vu1(m,l)});vu1(0,a);
   quand(P1,()=>{etape(1,t-P1);oeil(cx,cy,1)});[1,-1,1].forEach((c,j)=>quand(a+190+j*80,()=>oeil(cx+c*160,cy,.2)));quand(ferme+120,()=>oeil(cx,cy,.4));quand(o2+60,()=>saute(.4));
   // le compte descend en trois marches, le temps d'une ouverture
   {const cpt=q('.cpt'),cb=cpt.querySelector('b'),cs=cpt.querySelector('span'),dit=(v,s)=>{cb.textContent=nb(v);if(s!=null)cs.textContent=s};ap(cpt,P1-40,240,'translate3d(-10px,8px,0) scale(.9)',RB,t-60,110);dit(TOTAL105,tr('adresses'));quand(0,()=>dit(TOTAL105,tr('adresses')));
    [a+60,a+330,a+600].forEach((t,j)=>{const a=j?d.f[j-1]:TOTAL105,b=d.f[j];for(let u=1;u<=10;u++)quand(t+u*18,()=>dit(Math.round(b+(a-b)*Math.pow(1-u/10,2.4)),u===1?tr((d.lab||['à Paris','dans le quartier','pour ce soir'])[j]):null))})}
   EP.forEach((p,i)=>{const[x,y,w]=E1[i];p.K.push([0,{opacity:0,transform:p.T(x,y-8*s,w*.6)}],[o2+40,{opacity:0,transform:p.T(x,y-8*s,w*.6)},DO],[o2+110,{opacity:1}],[o2+190,{opacity:1,transform:p.T(x,y,w)}])});
   arrive(E1,t,OR?40:30)}
  else if(genre==='b'){// ----- le tri
   const w=V.xcw,W4=OR?Math.min(w,460):330,H3=V.lb2-V.xb,x0=V.xc+(w-W4)/2,PW=Math.min(OR?56:42,H3/4.9),pt=([c,r])=>[x0+W4*(c+.5)/4,V.xb+H3*(r+.92)/3,PW],N=[...qa('.x-tri>svg')],B1=FT+420,VA=[B1,B1+640,B1+1240],cpt=q('.x-dit'),cb=cpt.querySelector('b'),cs=cpt.querySelector('span');let i=0,g=0;
   TRI.forEach((t,j)=>{const[x,y,l]=pt(t),s=T0+500+(t[0]+t[1])*70,Y=`translate3d(${(x-l/2).toFixed(1)}px,${(y-l*1.311).toFixed(1)}px,0)`,z=(l/56).toFixed(4);
    if(t[2]<3){const o2=VA[t[2]]+130+t[0]*38;an(N[i++],[[0,{opacity:0,transform:`${Y} translateY(14px) scale(${z*.6})`}],[s,{opacity:0,transform:`${Y} translateY(14px) scale(${z*.6})`},RB],[s+120,{opacity:1}],[s+340,{transform:`${Y} translateY(0px) scale(${z})`}],[o2,{opacity:1,transform:`${Y} translateY(0px) scale(${z})`},AC],[o2+230,{opacity:0,transform:`${Y} translateY(26px) scale(${z*.55})`}]])}
    else{const p=EP[g++];p.d=[x,y,l*1.14];p.K.push([0,{opacity:0,transform:p.T(x,y+14,l*.6)}],[s,{opacity:0,transform:p.T(x,y+14,l*.6)},RB],[s+120,{opacity:1}],[s+340,{opacity:1,transform:p.T(x,y,l)}],[VA[2]+240,{opacity:1,transform:p.T(x,y,l)},RB],[VA[2]+480,{opacity:1,transform:p.T(...p.d)}])}});
   ap(cpt,T0+620,320,'translate3d(-10px,8px,0) scale(.9)',RB,VA[2]+640,140);const dit=(v,s)=>{cb.textContent=nb(v);if(s!=null)cs.textContent=s};dit(TOTAL105,tr('adresses'));quand(0,()=>dit(TOTAL105,tr('adresses')));
   VA.forEach((t,j)=>{const m=(d.mot||[0,1,2])[j],a=j?d.f[j-1]:TOTAL105,b=d.f[j],r=ou(mots[m]);vu1(m,t);quand(t,()=>{if(!j)etape(1);oeil(r.x+r.w/2,r.y+r.h/2,.3)});quand(t+190,()=>{oeil(x0+W4*(.2+j*.3),V.xb+H3/2,.6);saute(.25)});for(let u=1;u<=9;u++)quand(t+130+u*30,()=>dit(Math.round(b+(a-b)*Math.pow(1-u/9,2.4)),u===1?tr((d.lab||['à Paris','dans le quartier','pour toi'])[j]):null))});
   arrive(EP.map(p=>p.d),VA[2]+760,26)}
  else{// ----- la demande
   const B1=FT+300,c=[L.x+L.w*.16,L.y-L.w*.62,16];ap(q('.x-dit'),B1,340,'translate3d(-10px,8px,0) scale(.9)',RB,B1+1420,140);quand(B1-40,()=>{etape(1);saute(.4);oeil(L.x-60,L.y-L.w*1.7,.5)});
   [0,1,2].forEach(j=>{const r=ou(mots[j]);vu1(j,B1+330+j*330);quand(B1+310+j*330,()=>oeil(r.x+r.w/2,r.y+r.h/2,.4))});EP.forEach((p,i)=>p.K.push([0,{opacity:0,transform:p.T(...c)}]));const t=B1+1560;EP.forEach((p,i)=>{const s=t+i*(d.suite?430:200);p.K.push([s-1,{opacity:0,transform:p.T(...c)}])});arrive([c,c,c],t,OR?46:30)}
  EP.forEach(p=>an(p.e,p.K));
  // les clés partielles se complètent : chaque propriété garde sa dernière valeur connue
  for(const[e,K]of F){K.sort((a,b)=>a[0]-b[0]);const H=[],der={};for(const[t,k,ea]of K){Object.assign(der,k);H.push({t,k,ea})}const pr=Object.keys(der);
   for(const p of pr){const G=H.filter(h=>p in h.k).map(h=>({offset:Math.min(1,h.t/D0),[p]:h.k[p],easing:h.ea||'linear'}));if(G[0].offset>0)G.unshift({...G[0],offset:0,easing:'linear'});const z=G[G.length-1];if(z.offset<1)G.push({...z,offset:1});A.push(e.animate(G,{duration:D0,fill:'both'}))}}
  const M=sc.animate([{opacity:1},{opacity:1}],{duration:D0});A.push(M);Q.sort((a,b)=>a[0]-b[0]);return{A,Q,M,D:D0}};
 // ----- jouer, suspendre, enchaîner
 const boucle=()=>{const f=J;if(!f||f.raf||!f.M)return;const b=()=>{f.raf=0;if(J!==f||!f.M||!actif)return;const t=f.M.currentTime==null?f.D:+f.M.currentTime;while(f.Q.length&&f.Q[0][0]<=t)f.Q.shift()[1]();f.raf=requestAnimationFrame(b)};f.raf=requestAnimationFrame(b)};
 // la scène est finie : on retire les animations, la page reste sur son image d'arrivée
 const pose1=()=>{if(!J)return;const f=J;if(f.M){f.A.forEach(a=>{a.onfinish=null;a.cancel()});f.M=null}f.fini=true;f.W.classList.add('fin');etape(2)};
 const encore=ms=>{clearTimeout(tm);if(!calme&&!touche)tm=setTimeout(()=>{if(actif&&!ouverte&&!touche)D.hidden?encore(3000):joue((n+1)%DEMANDES.length)},ms)};
 const part=W=>{// l'ancienne scène s'en va d'un bloc, sans se mélanger à la suivante
  W.inert=true;W.querySelectorAll('.x-fil,.x-dit.d2,.x-l').forEach((e,i)=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:e.className==='x-l'?'translate3d(26px,0,0)':'translate3d(0,-12px,0)'}],{duration:190,delay:Math.min(i,4)*28,easing:'ease-in',fill:'forwards'}));setTimeout(()=>W.remove(),330)};
 const joue=(i=n)=>{const j=++jeton,av=J;clearTimeout(tm);n=i;o.n=i;marque();if(av){const enCours=!av.fini;J=null;if(av.M){if(enCours)av.A.forEach(a=>a.pause());av.M=null}
   if(calme)av.W.remove();else if(enCours){av.W.inert=true;av.W.animate([{opacity:1},{opacity:0}],{duration:150,fill:'forwards'}).onfinish=()=>av.W.remove()}else part(av.W)}
  const d=DEMANDES[n],W=D.createElement('div');W.className='x-jeu';W.setAttribute('translate','no');/* tout passe déjà par tr() : sinon le traducteur de la page retraduit la phrase lettre par lettre */W.innerHTML=html(d);
  const va=()=>{if(j!==jeton)return;sc.append(W);serre(W);J={W,fini:false};W.querySelectorAll('.x-cartes img').forEach(m=>m.decode&&m.decode().catch(()=>{}));if(calme){pose1();return}
   Object.assign(J,film(d,W));const f=J;if(!actif)f.A.forEach(a=>a.pause());f.M.onfinish=()=>{if(J!==f)return;while(f.Q.length)f.Q.shift()[1]();pose1();encore(7000);if(!B.suite&&actif){B.suite=1;setTimeout(()=>j===jeton&&actif&&!ouverte&&descend(),500)}};boucle()};
  if(av&&!calme){etape(0);setTimeout(va,av.fini?300:160)}else va()};
 // une carte touchée ouvre la vraie fiche ; un lieu sans fiche dans la page laisse sa carte telle quelle
 sc.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!J||!J.W.contains(b))return;touche=true;clearTimeout(tm);if(!J.fini)pose1();const l=DEMANDES[n].l[+b.dataset.i],j=jeton;let A;for(let i=0;i<30&&!((A=window.__ap)&&A.ficheSeule);i++)await new Promise(r=>setTimeout(r,120));/* l'appli finit de charger */const ok=()=>j===jeton&&actif&&b.isConnected;if(!A||!A.ficheSeule||!ok())return;if(!A.connu(l[0])&&A.listes)await A.listes();if(!ok())return;const r=ou(b);if(A.connu(l[0])&&A.ficheSeule(l[0],{de:b,retour(){ouverte=false;oeil(r.x+r.w/2,r.y+r.h/2,1.4)}}))ouverte=true;else oeil(r.x+60,r.y+r.h/2,1.4),saute(.5)});
 B.querySelector('.x-bas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;touche=true;saute(.5);joue(+b.dataset.n)});
 // la place : tout se règle sur elle. À droite sur ordinateur ; au-dessus et au-dessous au téléphone
 const pose=()=>{geo();const g=LG0(),l=g.L,P=window.Page;let U;B.classList.toggle('court',!OR&&g.h<640);
  if(OR){const dr=1280+P.x-28,g0=-P.x+26,xl=l.x+l.w*.62+14,xw=Math.min(dr-xl,P.ET?600:660);U={tl:P.ET?g0:xl,tw:P.ET?dr-g0:720,xl,xw,xh:282,xd:P.ET?376:366,xc:xl,xcw:xw,xb:441,lb2:728,bl:P.ET?g0:xl,bw:P.ET?dr-g0:xw};const s=P.ET?.74:.8;U.po=[P.ET?Math.min(xl+xw/2-306*s,1280+P.x-548*s)-34:xl+132-306*s,P.ET?368:352,s]}/* l'arche tient entre Livia et la table */
  else{const xl=l.x+l.w*.6+9;U={xl,xw:393-12-xl,xh:l.y-l.w*1.34-6,xd:l.y-58,xc:12,xcw:369,xb:l.y+16,lb2:g.h-56};const h=U.lb2-U.xb+(g.h<700?48:34),s=Math.min(.68,h/480);U.po=[214-306*s,U.lb2+6-480*s,s]}
  const c=JSON.stringify(U);if(c===cle)return;const neuf=cle&&J&&!J.fini;cle=c;V=U;for(const k in U)if(k!=='po')B.style.setProperty('--'+k,U[k].toFixed(1)+'px');B.style.setProperty('--ox',U.po[0].toFixed(1)+'px');B.style.setProperty('--oy',U.po[1].toFixed(1)+'px');B.style.setProperty('--os',U.po[2].toFixed(4));
  if(neuf){pose1();encore(5000)}/* la fenêtre change en pleine scène : on montre l'arrivée */};
 addEventListener('page105',pose);pose();etape(0);marque();
 const P={get lv(){return o.lv},set lv(v){o.lv=v},n:0,get actif(){return actif},set actif(v){if(v===actif)return;actif=v;if(!v){clearTimeout(tm);if(J&&J.M)J.A.forEach(a=>a.playState==='running'&&a.pause());return}
   if(!vu||!J){vu=true;const j=jeton;(window.Page.calme||(f=>f()))(()=>{if(actif&&!J&&j===jeton)joue(n)},100,600)}else if(J.M){J.A.forEach(a=>a.playState==='paused'&&a.play());boucle()}else encore(5000)},
  joue,retour(){jeton++;clearTimeout(tm);if(J){J.A&&J.A.forEach(a=>a.cancel());J.W.remove();J=null}etape(0)},etat:()=>({genre,n,e:B.dataset.e,fin:!!(J&&J.fini),t:J&&J.M?Math.round(J.M.currentTime):null,D:J&&J.D})};window.__lx=P;return P}
