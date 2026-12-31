'use strict';
// « Fini les screens. » : le besoin d'origine de l'appli, entre chez Livia et la section de l'appli (30/12, deuxième passe).
// Temps 0 : un téléphone plein de captures. On scrolle, on cherche, rien ne sort. Livia se pose à côté, retourne son bob comme un chapeau de magicienne : les captures y plongent, les vrais lieux en ressortent, rangés.
// Temps 1 : une note brouillonne sur un seul lieu. Chaque ligne rayée s'ouvre et devient l'information exacte, jusqu'aux quatre boutons.
// Principe : le style de la page EST l'image de fin. L'animation part du début et finit dessus ; l'arrêter à n'importe quel moment laisse une image juste.
function FiniScreens(R,{calme,tr,BASE,DEF}){
 const P=window.Page,OR=!P.TEL,D=document,X=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),M=(i,n=1)=>`${BASE}img/m/s${i}-${n}.webp`,T=tr,par=i=>window.LIEUX_TEL.find(l=>l.id===i),
  NOM={bar:'Bar',resto:'Resto',club:'Club',rooftop:'Rooftop',cafe:'Café',culture:'Culture'},COUL={bar:'#FF2E2E',resto:'#16A34A',club:'#FF00AE',rooftop:'#2563EB',cafe:'#A0522D',culture:'#FFD60A'},
  // deux listes d'exemple de l'appli (PERSO dans tel-appli.js) et les trois lieux qu'on montre de chacune
  LISTES=[['Rooftops',8,[158,162,29]],['À tester',6,[1642,9617,301]]],SP=347,
  DITS=["C'était où, déjà ?","Livia s'en occupe."],CHER='rooftop avec vue',
  TITRES=[['Fini les screens.','Tes spots sont rangés.'],['Fini les notes à rallonge.','Toutes les infos au même endroit.']];
 // les heures et les nombres de la langue : les mêmes que dans l'écran de l'appli, juste après (HX de tel-appli.js)
 const LG=window.S105L,HL=t=>LG==='en'?t.replace(/(\d+)h(\d*)/g,(_,a,b)=>(a%12||12)+(b?':'+b:'')+(a%24<12?'am':'pm')):LG==='es'?t.replace(/(\d+)h(\d*)/g,(_,a,b)=>a+':'+(b||'00')):t,NO=r=>String(r).replace('.',LG==='en'?'.':',');
 const TR=(d,p='')=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>${p}</svg>`,
  IC={h:TR('M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7.500V12l3 2'),m:TR('M12 21.500C7.200 15.300 4.700 12.300 4.700 9a7.300 7.300 0 0 1 14.600 0c0 3.300-2.500 6.300-7.300 12.500z','<circle cx="12" cy="9" r="2.400" fill="currentColor"/>'),e:TR('M17.500 6.500A6.500 6.500 0 1 0 17.500 17.500M4 10.300h9M4 13.700h8'),c:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 3 12 3 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9 2.300c0 3.200-2 6.700-9 11.700z" fill="#F0142F"/></svg>',
   tel:TR('M6.500 3.500h3l1.500 4-2 1.500a11 11 0 0 0 6 6l1.500-2 4 1.500v3a2 2 0 0 1-2.200 2A16.500 16.500 0 0 1 4.500 5.700a2 2 0 0 1 2-2.200z'),insta:TR('M8 3.500h8A4.500 4.500 0 0 1 20.500 8v8a4.500 4.500 0 0 1-4.500 4.500H8A4.500 4.500 0 0 1 3.500 16V8A4.500 4.500 0 0 1 8 3.500zM12 8.300a3.700 3.700 0 1 0 0 7.400 3.700 3.700 0 0 0 0-7.400z','<circle cx="16.800" cy="7.200" r="1.200" fill="currentColor"/>'),globe:TR('M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17'),agenda:TR('M5 5.500h14a1.500 1.500 0 0 1 1.500 1.500v12a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V7A1.500 1.500 0 0 1 5 5.500zM3.500 10h17M8 3v4M16 3v4M9 15l2 2 4-4')};
 // ----- les captures. La photo est celle du vrai lieu ; l'habillage est dessiné ici, sans marque ni vrai compte. En em : une capture mesure 10 em de large
 const barre=(w,c='')=>`<i class="b ${c}" style="width:${w}em"></i>`,PIN='<svg viewBox="0 0 24 24"><path d="M12 22C7 15.500 4.500 12.500 4.500 9a7.500 7.500 0 0 1 15 0c0 3.500-2.500 6.500-7.500 13z" fill="#E5484D"/><circle cx="12" cy="9" r="2.700" fill="#fff"/></svg>',
  ROND={Alex:'#A9C6FF',Cha:'#FFC9A3',Tomy:'#D9C2FF',Morgan:'#BFE8C9',Elodie:'#FFD0DC','Maël':'#F6E08A',Ines:'#BFE3F2',Coco:'#E6D3B8'},qui=n=>`<div class="r"><i class="o" style="background:${ROND[n]}">${n[0]}</i><b translate="no">${n}</b></div>`,
  GESTES='<svg class="ge" viewBox="0 0 100 14"><g fill="none" stroke="#15171F" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"><path d="M7 12C3 9 1.500 7 1.500 4.800A3 3 0 0 1 7 3.300a3 3 0 0 1 5.500 1.500C12.500 7 11 9 7 12z"/><path d="M29 11.500l-3 .8.800-3A5 5 0 1 1 29 11.500z"/><path d="M50 2 38.500 6l5 1.800L45.500 12.500z"/><path d="M90 2h7.500v10.500L93.700 9.500 90 12.500z"/></g></svg>',
  PLAN='<svg class="pl" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><path fill="#EDEAE3" d="M0 0h100v100H0z"/><path fill="#CFE5C4" d="M58 4h34v26H58zM4 66h26v26H4z"/><path d="M-5 84C30 72 60 94 108 74" stroke="#A9CFEE" stroke-width="10" fill="none"/><path d="M-4 42 108 26M34-4 48 110M-4 16l70 42 40 34M82-4 70 110M-4 58 60 104" stroke="#fff" stroke-width="4.500" fill="none"/><path d="M-4 60 108 52" stroke="#F7D47C" stroke-width="4" fill="none"/></svg>',
  // ph(x,y,w) : la photo du lieu dans la capture, au même format que dans la liste où elle ira
  CAP={post:(n,t)=>({x:0,y:2.3,w:10,h:f=>`<div class="k post">${qui(n)}${f}${GESTES}<p>${t}</p></div>`}),
   chat:(n,a,b)=>({x:.6,y:2.7,w:6.9,h:f=>`<div class="k chat">${qui(n)}${f}<p>${a}</p>${b?`<p class="moi">${b}</p>`:''}</div>`}),
   story:(n,t)=>({x:0,y:2.9,w:10,h:f=>`<div class="k story"><i class="pr"></i>${qui(n)}${f}<p>${t}</p></div>`}),
   web:t=>({x:.7,y:4.6,w:8.6,h:f=>`<div class="k web"><i class="ur"></i><p>${t}</p>${f}${barre(8.6)}${barre(7.8)}${barre(8.2)}${barre(5)}</div>`}),
   lieu:t=>({x:.7,y:6.5,w:8.6,h:f=>`<div class="k lieu">${PLAN}<b class="pi">${PIN}</b><div class="fe"><p>${t}</p></div>${f}</div>`}),
   mots:(n,a,b,c2='')=>({h:()=>`<div class="k chat ${c2}">${qui(n)}<p>${a}</p><p class="moi">${b}</p>${c2?'<p>…</p>':''}</div>`}),
   plan:t=>({h:()=>`<div class="k plan">${PLAN}<b class="pi">${PIN}</b><p>${t}</p></div>`}),
   avis:t=>({h:()=>`<div class="k avis"><p>${t}</p><em>★★★★★</em>${barre(8)}${barre(7)}${barre(4.6)}<em>★★★★<s>★</s></em>${barre(8)}${barre(6)}${barre(7)}</div>`})},
  // les huit rangées du téléphone, de haut en bas. Un nombre devant : le lieu photographié. Les six qui seront rangés sont dans les trois dernières rangées
  GRILLE=()=>[[361,CAP.post('Ines',T('Bar, 10e'))],[0,CAP.mots('Tomy',T("C'est où déjà ?"),T('Je sais plus'),'nuit')],[18,CAP.story('Coco',T('À tester'))],
   [0,CAP.plan(T('Par là ?'))],[20,CAP.chat('Elodie',T('Regarde ça'),T('On y va quand ?'))],[0,CAP.avis(T('Une pépite'))],
   [30,CAP.web(T('10 terrasses à faire'))],[0,CAP.mots('Cha',T('Tu me renvoies le nom ?'),T('Attends je cherche'))],[88,CAP.post('Morgan',T('Resto, 18e'))],
   [0,CAP.avis(T('Trop bon'))],[17,CAP.lieu(T('Bar, 10e'))],[0,CAP.plan(T('Par là ?'))],
   [0,CAP.mots('Morgan',T('Vendredi, on va là'),T("C'est où ??"),'nuit')],[6,CAP.post('Tomy',T('Bar, 11e'))],[0,CAP.avis(T('Une pépite'))],
   [158,CAP.post('Alex',T('Rooftop, 13e ?'))],[0,CAP.plan(T('Par là ?'))],[1642,CAP.chat('Cha',T("Faut trop qu'on y aille"),T("C'est où ??"))],
   [9617,CAP.web(T('Où dîner à Paris'))],[162,CAP.story('Elodie',T('Ce rooftop !!'))],[0,CAP.mots('Maël',T('Garde-le de côté'),'OK')],
   [0,CAP.mots('Ines',T('Tu me renvoies le nom ?'),T('Attends je cherche'))],[301,CAP.post('Tomy',T('Resto, 11e'))],[29,CAP.lieu(T('Rooftop, 1er'))]];
 // ----- la note, et ce que chaque ligne devient. Tout vient de la fiche du lieu : nom, note, avis, horaires, adresse, métro, prix, description, contacts
 const L0=par(SP),LIGNES=[
   ["c'était quoi le nom ??",'nom',()=>`<b translate="no">${X(L0.n)}</b><span><i>★</i> ${NO(L0.r)}</span><small>${L0.av} ${T('avis')}</small><em>${T(NOM[L0.c])}, ${T(L0.q)}</em>`],
   ['ça ferme à quelle heure ?','',()=>`${IC.h}<p><b>${T("Aujourd'hui")} ${HL(L0.hs[5])}</b></p>`],
   ['quel métro ? demander à Cha','',()=>`${IC.m}<p><b translate="no">${X(L0.af.split(',')[0])}</b><small>${T('Métro')} <span translate="no">${X(L0.m.split(' (')[0])}</span></small></p>`],
   ["c'est cher ou pas","",()=>`${IC.e}<p><b>${LG==='en'?'from €30':LG==='es'?'desde 30 €':X(L0.px)}</b></p>`],
   ['la vue de fou, sur une église je crois','',()=>`${IC.c}<p><b>${T("T'as aimé")}</b><small>${T('la vue sur Saint-Eustache')}</small></p>`],
   ['trouver le numéro, leur insta, réserver !!!','pu',()=>[['tel','Appeler'],['insta','Insta'],['globe','Site'],['agenda','Réserver']].map(([i,n])=>`<span>${IC[i]}${T(n)}</span>`).join('')]];
 // ----- la page : deux titres, deux scènes, l'épingle, deux boutons
 // Livia, la même que partout : son chapeau passe devant sa bouche, le fond du chapeau derrière sa tête
 const CH=c=>`<g transform="translate(210.7 50.9) scale(.9416)" fill="#FF006E" stroke="#0B0709" stroke-width="20" stroke-linejoin="round">${c}</g>`,DOS=CH('<path d="M29 299C11 312 16 325 26 333C40 346 56 353 84 358L556 358C584 353 600 346 614 333C624 325 629 312 611 299Z"/>'),BOB=CH('<path d="M111 182L133 98C148 45 230 16 320 16C410 16 492 45 507 98L529 182C470 156 390 142 320 142C250 142 170 156 111 182Z"/><path d="M111 180L42 262C27 278 17 290 17 304C110 252 220 226 320 226C420 226 530 252 623 304C623 290 613 278 598 262L529 180C470 156 390 142 320 142C250 142 170 156 111 180Z"/>');
 const EP='<path d="M512 843.76C418.19 709 283.2 582.93 283.2 409.04A228.8 228.8 0 1 1 740.8 409.04C740.8 582.93 605.81 709 512 843.76Z" fill="#fff" stroke="#141014" stroke-width="26" stroke-linejoin="round"/>';
 const PT=s=>s.replace(/(\S+)\.$/,'<em class="co">$1<i class="pt"></i></em>')/* le point ne passe jamais seul à la ligne */;
 R.innerHTML=`<div class="fs-o"></div>${TITRES.map(t=>`<h2 translate="no"><span class="tl"><span>${PT(tr(t[0]))}</span></span> <span class="tl"><span>${PT(tr(t[1]))}</span></span></h2>`).join('')}<div class="fs-g"></div><div class="fs-g"></div><i class="fs-sol"></i><i class="fs-an"></i><div class="fs-ep" aria-hidden="true"><svg viewBox="250 150 524 720"><g class="fs-dos">${DOS}</g>${EP}<g class="fs-mi"><path d="M512 843.76C487 807 459 772 431 737Q451 755 472 737Q492 755 512 737Q532 755 552 737Q573 755 593 737C565 772 537 807 512 843.76Z" fill="#F3C48F" stroke="#141014" stroke-width="15" stroke-linejoin="round"/><path d="M512 850C496 826 479 803 462 781Q512 795 562 781C545 803 528 826 512 850Z" fill="#FF006E" stroke="#141014" stroke-width="12" stroke-linejoin="round"/></g></svg><i></i><svg class="fs-ch" viewBox="250 150 524 720">${BOB}</svg></div><i class="fs-ha"></i><svg class="fs-h1" viewBox="250 150 524 720" aria-hidden="true">${CH('<path d="M29 299C11 312 16 325 26 333C40 346 56 353 84 358L556 358C584 353 600 346 614 333C624 325 629 312 611 299C530 244 430 222 320 222C210 222 110 244 29 299Z" fill="#8E003F"/>')}</svg><svg class="fs-h2" viewBox="250 150 524 720" aria-hidden="true">${BOB}</svg>${'<i class="fs-et"></i>'.repeat(10)}${DITS.map(t=>`<p class="fs-dit" aria-hidden="true">${tr(t)}</p>`).join('')}<div class="fs-b" role="group" aria-label="${tr('Rejouer')}"><button type="button">${tr('Tes screens')}</button><button type="button">${tr('Tes notes')}</button></div>`;
 const H=[...R.querySelectorAll('h2')],GR=[...R.querySelectorAll('.fs-g')],ep=R.querySelector('.fs-ep'),bou=ep.querySelector('i'),onde=R.querySelector('.fs-an'),BT=[...R.querySelectorAll('.fs-b button')],bz=R.querySelector('.fs-b'),sol=R.querySelector('.fs-sol'),h1=R.querySelector('.fs-h1'),h2=R.querySelector('.fs-h2'),halo=R.querySelector('.fs-ha'),ET=[...R.querySelectorAll('.fs-et')],DI=[...R.querySelectorAll('.fs-dit')];
 let G=null,k=0,phase='attente',seul=true,A=[],vis=false,pret=false;
 const px=(e,x,y,w,h)=>{const s=e.style;s.left=x.toFixed(1)+'px';s.top=y.toFixed(1)+'px';if(w!=null)s.width=w.toFixed(1)+'px';if(h!=null)s.height=h.toFixed(1)+'px'};
 // le trait de crayon : il tremble un peu, jamais deux fois pareil, avec le grain de la mine. main(n)(u) = l'écart de la main au point u de la ligne n ; la mine suit exactement cette courbe
 const main=n=>u=>Math.sin(u*7.3+n*2.1)*.55+Math.sin(u*17+n*4.7)*.28+(u-.5)*(n%2?-.9:.8),MINE=(w,n,e)=>{const H2=e*5,m=main(n),f=(d,z)=>{let s='';for(let i=0;i<=26;i++){const u=i/26;s+=(i?'L':'M')+(e+u*(w-2*e)).toFixed(1)+' '+(H2/2+m(u)*e*1.15+d+Math.sin(i*2.7+z*5+n)*e*.13).toFixed(1)}return s},t=(d,z,g,o,h='')=>`<path d="${f(d*e,z)}" stroke-width="${(g*e).toFixed(1)}" opacity="${o}"${h?` stroke-dasharray="${h}"`:''}/>`;return`<svg width="${w.toFixed(1)}" height="${H2.toFixed(1)}" fill="none" stroke="#FF006E" stroke-linecap="round">${t(0,0,.74,.95)}${t(-.36,1,.3,.8,'13 2 5 1.5 21 3')}${t(.38,2,.26,.7,'7 3 17 2 4 2.5')}${t(.62,3,.12,.55,'3 5 9 4')}</svg>`};
 // ----- les mesures. Téléphone et fenêtre étroite : titre, scène, boutons. Grande fenêtre : le titre et les boutons à gauche, la scène à droite
 const mesure=()=>{const V=OR?800:Math.min(P.vh||852,852),ET=!!P.ET,x0=OR?ET?-P.x+34:88:16,w=OR?ET?P.v-68:430:361,court=V<680,g={V,ET,GD:OR&&!ET,court,x0,w,S:[],ep:[]};R.classList.toggle('gd',g.GD);R.classList.toggle('court',court);
  const bh=OR?58:court?50:54,by=g.GD?0:V-bh-(OR?20:court?14:22);
  H.forEach((h,i)=>{const[a,b]=h.children;let f1,f2;h.style.width='';if(g.GD){f1=i?92:108;f2=54}else{const L=OR?i?430:400:court?i?296:262:i?300:300,m=e=>{e.style.fontSize='100px';return e.offsetWidth};f1=Math.min(OR?84:62,L/m(a)*100);f2=Math.min(OR?50:46,L/m(b)*100)}
   a.style.fontSize=f1.toFixed(1)+'px';b.style.fontSize=f2.toFixed(1)+'px';if(g.GD){h.style.width='470px';let n=0;while(n++<20&&h.scrollWidth>472){f1*=.95;f2*=.97;a.style.fontSize=f1+'px';b.style.fontSize=f2+'px'}}
   const hh=h.offsetHeight,y=g.GD?(V-hh-bh-44)/2+34:OR?76:court?66:76;px(h,x0,y);
   if(g.GD){g.S[i]={x:588,y:84,w:604,h:V-84-46};g.ep[i]={x:x0+29,y:y-12,w:58};if(!i)g.by=0;g['b'+i]=y+hh+40}
   else{const y1=y+hh+(OR?18:court?10:16);g.S[i]={x:x0,y:y1,w,h:by-(OR?16:court?12:18)-y1};g.ep[i]={x:x0+w-(OR?34:26),y:y+hh-(OR?0:4),w:OR?56:court?40:45}}});
  g.bouton=i=>g.GD?px(bz,x0,Math.max(g.b0,g.b1),400,bh):px(bz,OR?x0+(w-440)/2:x0,by,OR?440:w,bh);g.W=OR?g.GD?132:112:court?84:98;return g};
 // l'épingle : sa pointe est posée au point (x, y)
 const tE=(x,y,w,sx=1,sy=1,r=0)=>`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r}deg) scale(${(w/G.W*sx).toFixed(4)},${(w/G.W*sy).toFixed(4)})`;
 const ZO=1.62;// le téléphone est dessiné à cette taille, puis réduit : net de près comme de loin
 function dresse(){A.forEach(a=>a.cancel());A=[];[...GR,...H].forEach(e=>e.hidden=false);/* une scène cachée ne se mesure pas */G=mesure();ep.style.width=G.W+'px';ep.style.height=G.W*720/524+'px';ep.style.marginLeft=-G.W/2+'px';ep.style.marginTop=-G.W*693.76/524+'px';for(const e of[h1,h2])for(const c of['width','height','marginLeft','marginTop'])e.style[c]=ep.style[c];{/* les phrases du début : à la place exacte de la deuxième ligne du titre */const b=H[0].children[1],L=G.GD?470:OR?430:G.court?262:300;DI.forEach(e=>{e.style.fontSize=b.style.fontSize;px(e,G.x0,H[0].offsetTop+b.offsetTop);const w=e.offsetWidth;if(w>L)e.style.fontSize=parseFloat(b.style.fontSize)*L/w+'px'})}G.bouton();
  {// temps 0. D'abord les deux listes : ce sont elles qui donnent le format des photos
   const S=G.S[0],gh=G.GD?26:OR?16:G.court?8:16,te=G.GD?40:OR?36:G.court?26:33,rh=(S.h-gh)/2,gx=OR?14:9,kw=(S.w-gx*2)/3,ph=rh-te-(OR?48:G.court?36:40),as=kw/ph;G.K=[];
   // le téléphone : 3 colonnes, 4 rangées visibles, 8 en tout
   const tw=Math.min(S.w*.74,S.h/2.04,330),th=S.h,z=tw*ZO,h2=th*ZO,bo=z*.034,hd=z*.36,ga=z*.012,cw=(z-2*bo-2*ga)/3,nv=as<1?3:4,ch=(h2-2*bo-hd-ga*(nv-1))/nv,u=cw/10,dec=(ch+ga)*(8-nv);G.haut=(8-nv)*3;
   G.tw=tw;G.dec=dec;const g=GRILLE();G.C=g.map(([id,c],i)=>{const co=i%3,li=Math.floor(i/3),o={id,x:co*(cw+ga),y:li*(ch+ga)};if(id){let w=c.w,h=w/as,x=c.x;const mx=ch/u-c.y-(c.y>4?.7:2.6);if(h>mx){h=mx;const w2=h*as;x+=(w-w2)/2*(c.x>.65||c.x===0?1:0);w=w2}/* la photo garde son format, quitte à être moins large */o.p={x:x*u,y:c.y*u,w:w*u,h:h*u}}o.h=c.h(id?`<img src="${M(id)}" alt="" decoding="async" style="left:${x2(o.p.x)};top:${x2(o.p.y)};width:${x2(o.p.w)};height:${x2(o.p.h)}"><i class="pv" style="height:${x2(o.p.h)}"></i>`:'');return o});
   GR[0].innerHTML=`<div class="fs-tel" style="width:${x2(z)};height:${x2(h2)};left:${x2(S.x+S.w/2-z/2)};top:${x2(S.y)};--bo:${x2(bo)};--ra:${x2(z*.15)};--u:${x2(z/393)}"><div class="fs-ec"><div class="fs-dr" style="top:${x2(hd)}">${G.C.map(c=>`<div class="fs-c" style="left:${x2(c.x)};top:${x2(c.y)};width:${x2(cw)};height:${x2(ch)};font-size:${u.toFixed(2)}px">${c.h}</div>`).join('')}</div><div class="fs-hd" style="height:${x2(hd)}"><b>20:45</b><svg viewBox="0 0 52 14" fill="#15171F"><path d="M0 9h3v5H0zM5 6h3v8H5zM10 3h3v11h-3zM15 0h3v14h-3z"/><rect x="26.700" y="1.700" width="21" height="10.600" rx="3.200" fill="none" stroke="#15171F" stroke-width="1.400"/><rect x="28.700" y="3.700" width="15" height="6.600" rx="1.600"/><path d="M49.200 5v4c1.400-.3 1.400-3.700 0-4z"/></svg><p>${tr("Captures d'écran")}</p><div class="fs-re"><svg viewBox="0 0 24 24"><circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500 21 21"/></svg><s>${tr('Rechercher')}</s><span translate="no">${[...tr(CHER)].map(c=>`<b>${c===' '?'&nbsp;':X(c)}</b>`).join('')}</span></div></div><div class="fs-ri" style="top:${x2(hd)}"><b>${tr('Aucun résultat')}</b></div></div><i class="fs-il"></i></div>`
    +LISTES.map(([t,q])=>`<h3><b>${tr(t)}</b><small>${q} ${tr('spots')}</small></h3>`).join('')+LISTES.map(l=>l[2].map(i=>{const s=par(i);return`<div class="fs-k" data-id="${i}"><img src="${M(i)}" alt="" decoding="async"><div><b translate="no">${X(s.n)}</b><small><i style="background:${COUL[s.c]}"></i>${tr(NOM[s.c])}${window.S105L==='es'&&!OR?'':', '+tr(s.q)}</small></div></div>`}).join('')).join('');
   G.tel=GR[0].querySelector('.fs-tel');G.dr=GR[0].querySelector('.fs-dr');G.eC=[...GR[0].querySelectorAll('.fs-dr .fs-c')];G.ri=GR[0].querySelector('.fs-ri');G.vi=GR[0].querySelector('.fs-re s');G.le=[...GR[0].querySelectorAll('.fs-re span b')];
   G.eL=[...GR[0].querySelectorAll('h3')];G.eL.forEach((e,i)=>px(e,S.x,S.y+i*(rh+gh),S.w,te));
   G.eK=[...GR[0].querySelectorAll('.fs-k')];G.eK.forEach((e,i)=>{const r=Math.floor(i/3),c={x:S.x+(i%3)*(kw+gx),y:S.y+r*(rh+gh)+te,w:kw,h:ph};px(e,c.x,c.y,c.w,rh-te);e.firstChild.style.height=ph.toFixed(1)+'px';
    // d'où part cette photo : sa place exacte dans la capture, téléphone vu de loin et grille arrivée en bas
    const n=G.C.findIndex(o=>o.id===+e.dataset.id),o=G.C[n];c.n=n;c.s=o.p.w/ZO/kw;c.dx=S.x+S.w/2-tw/2+(bo+o.x+o.p.x)/ZO-c.x;c.dy=S.y+(bo+hd+o.y-dec+o.p.y)/ZO-c.y;G.K.push(c)});
   G.o0=G.C.map(o=>({x:(bo+o.x+cw/2)/ZO+S.x+S.w/2-tw/2,y:(bo+hd+o.y-dec+ch/2)/ZO+S.y}));{const W=G.W,ga2=OR?34:14,L=tw+ga2+W*1.16,g0=S.x+Math.max(0,(S.w-L)/2);G.sh=g0+tw/2-(S.x+S.w/2);G.lx=Math.min(g0+tw+ga2+W*.58,S.x+S.w-W*.5);G.ly=S.y+S.h-(OR?10:4)}
   G.dbl=[];for(let i=G.haut;i<G.C.length;i++){const q=G.o0[i],e=G.eC[i].cloneNode(true);e.classList.add('fs-v');px(e,q.x+G.sh-cw/2,q.y-ch/2);GR[0].append(e);G.dbl.push({e,i,x:q.x+G.sh,y:q.y})}
   px(sol,-600,S.y+S.h-(OR?26:20),2600,G.V-S.y-S.h+(OR?26:20));sol.style.display=G.GD?'none':''}
  {// temps 1 : une feuille ; en dessous, exactement aux mêmes places, la fiche du lieu
   const S=G.S[1],p=G.GD?30:OR?26:16,h0=Math.round(S.h*(G.GD?.42:OR?.38:G.court?.2:.30)),U=[1.3,.9,1.2,.9,1.2,1.25],su=U.reduce((a,b)=>a+b),r1=S.h-h0,fs=G.GD?26:OR?24:G.court?16.5:19;let y=h0;
   GR[1].innerHTML=`<div class="fs-f"><b></b><u></u></div><div class="fs-fi"><img src="${M(SP,1)}" alt="" decoding="async"><s></s>${LIGNES.map(([,c,f])=>`<div class="fs-r ${c}"><div>${f()}</div></div>`).join('')}<svg class="fs-co" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.5a4.8 4.8 0 0 1 9 2.3c0 3.2-2 6.7-9 11.7z"/></svg>${LIGNES.concat(0).map(()=>'<q></q><q></q>').join('')}</div><p class="fs-l ti"><span>${tr('le rooftop vers le Louvre')}</span></p>${LIGNES.map(([t])=>`<p class="fs-l"><span>${X(tr(t))}</span></p>`).join('')}`;
   G.f=GR[1].querySelector('.fs-f');G.fi=GR[1].querySelector('.fs-fi');G.ph=G.fi.querySelector('img');G.co=G.fi.querySelector('.fs-co');G.q=[...G.fi.querySelectorAll('q')];px(G.f,S.x,S.y,S.w,S.h);px(G.fi,S.x,S.y,S.w,S.h);px(G.ph,0,0,S.w,h0+1);
   G.eR=[...G.fi.querySelectorAll('.fs-r')];G.eT=[...GR[1].querySelectorAll('.fs-l')];G.N=[];
   const pose=(e,yy,h,f)=>{px(e,S.x+p,S.y+yy,S.w-2*p,h);const sp=e.firstChild;e.style.fontSize=f+'px';let n=0;const mw=S.w-2*p-6,w0=sp.offsetWidth;/* la bonne taille du premier coup : tâtonner refaisait la mise en page à chaque essai */if(w0>mw){e.style.fontSize=(f*=mw/w0*.99).toFixed(2)+'px';while(sp.offsetWidth>mw&&n++<30)e.style.fontSize=(f*=.965).toFixed(2)+'px'}const i=D.createElement('i'),w=sp.offsetWidth,ym=yy+h/2;const ep2=OR?6.5:5;px(i,-6,h/2-ep2*2.5,w+12,ep2*5);i.innerHTML=MINE(w+12,G.N.length,ep2);e.append(i);G.N.push({e,i,ep:ep2,x:S.x+p-6,w:w+12,y:S.y+ym,h:h/2})};
   pose(G.eT[0],h0*.5-fs*.2,h0*.5,fs*1.5);
   U.forEach((q,i)=>{const h=r1*q/su;px(G.eR[i],0,y,S.w,h+.6);G.eR[i].style.padding=`0 ${p}px`;pose(G.eT[i+1],y,h,fs);const d=G.eR[i].firstChild;let f=100;const s0=d.scrollWidth,c0=d.clientWidth;if(s0>c0+1){d.style.fontSize=(f=Math.max(70,Math.floor(100*c0/s0)))+'%';while(f>70&&d.scrollWidth>d.clientWidth+1)d.style.fontSize=(f-=3)+'%'}y+=h});
   G.pu=[...G.eR[5].querySelectorAll('span')]}
  repos()}
 const x2=v=>v.toFixed(2)+'px';
 // ----- l'image de fin du temps k : rien ne bouge, tout se lit
 function repos(){A.forEach(a=>a.cancel());A=[];[0,1].forEach(i=>{GR[i].hidden=H[i].hidden=i!==k;BT[i].setAttribute('aria-pressed',i===k)});ep.style.transform=tE(G.ep[k].x,G.ep[k].y,G.ep[k].w)}
 // ----- la frise : chaque élément a une seule animation, de la même longueur que la scène. On peut donc la mettre en pause, ou la caler sur un instant
 const DUREE=[14600,6100],/* le rythme : les notes se lisent ligne par ligne */RY=[1,.78],AC='cubic-bezier(.55,0,.9,.45)',DE='cubic-bezier(.16,.84,.3,1)',RB='cubic-bezier(.3,1.35,.5,1)',SI='cubic-bezier(.37,0,.63,1)',VO='cubic-bezier(.5,0,.12,1)';
 const an=(e,F,d)=>{F=F.slice().sort((a,b)=>a[0]-b[0]);const K=F.map(([t,o])=>({offset:Math.min(1,Math.max(0,t/d)),easing:'linear',...o}));if(K[0].offset>0)K.unshift({...K[0],offset:0,easing:'linear'});const z=K[K.length-1];if(z.offset<1)K.push({...z,offset:1});A.push(e.animate(K,{duration:d,fill:'both'}))};
 const lisse=u=>u*u*u*(u*(u*6-15)+10);
 const tH=(x,y,r=0,sx=1,sy=1)=>`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${r}deg) scale(${sx},${sy})`;
 const scene=[(neuf,de)=>{const d=DUREE[0],W=G.W,X0=G.lx,Y0=G.ly,E=G.ep[0],g=1/ZO,S=G.S[0],D0=G.dec,
    T3=(x,y,s)=>`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${s.toFixed(4)})`,
    // les temps. On regarde, on recule, on scrolle, on cherche ; elle arrive ; elle retourne son bob ; tout rentre ; tout ressort rangé
    tR=800,tF=2100,tC=5250,tV=7050,TI=7650,tB=8450,tO=9250,tS=9500,tP=11450,tM=13050,tE2=13650;
   // la caméra : tout près des captures, puis elle recule jusqu'au téléphone entier. Il s'écarte pour laisser une place à Livia, puis s'en va, vide
   an(G.tel,[[0,{transform:T3(0,neuf?0:60,1),opacity:neuf?1:0,easing:DE}],[300,{transform:T3(0,0,1),opacity:1}],[tR,{transform:T3(0,0,1),opacity:1,easing:'cubic-bezier(.5,0,.2,1)'}],[tF-100,{transform:T3(0,0,g),opacity:1}],[tV,{transform:T3(0,0,g),opacity:1,easing:'cubic-bezier(.5,0,.15,1)'}],[TI-60,{transform:T3(G.sh,0,g),opacity:1}],[TI,{transform:T3(G.sh,0,g),opacity:1,easing:DE}],[TI+80,{transform:T3(G.sh-3,5,g*.992),opacity:1,easing:DE}],[TI+300,{transform:T3(G.sh,0,g),opacity:1}],[tP-420,{transform:T3(G.sh,0,g),opacity:1,easing:'cubic-bezier(.5,0,.8,.4)'}],[tP+120,{transform:T3(G.sh,S.h*.3,g*.8),opacity:0}]],d);
   // le pouce : un grand coup, un arrêt, un autre, on revient en arrière, on repart. Chaque coup part vite et s'éteint
   const FL='cubic-bezier(.16,.75,.25,1)',Y=v=>({transform:`translate3d(0,${(-D0*v).toFixed(1)}px,0)`});
   an(G.dr,[[0,Y(0)],[tF,{...Y(0),easing:FL}],[tF+850,Y(.46)],[tF+1050,{...Y(.46),easing:FL}],[tF+1850,Y(1)],[tF+2050,{...Y(1),easing:FL}],[tF+2650,Y(.7)],[tF+2750,{...Y(.7),easing:FL}],[tC,Y(1)]],d);
   an(sol,[[0,{opacity:neuf?1:0}],[260,{opacity:1}],[tF-620,{opacity:1}],[tF-150,{opacity:0}]],d);
   // il tape, rien ne sort
   an(G.vi,[[0,{opacity:1}],[tC,{opacity:1}],[tC+1,{opacity:0}]],d);const pl=Math.min(62,1000/G.le.length);
   G.le.forEach((e,i)=>{const t=tC+60+i*pl;an(e,[[0,{opacity:0}],[t,{opacity:0}],[t+1,{opacity:1}]],d)});
   an(G.ri,[[0,{opacity:0}],[tC+1080,{opacity:0}],[tC+1230,{opacity:1}],[tB-250,{opacity:1}],[tB+150,{opacity:0}]],d);
   // ce qui se dit, à la place de la deuxième ligne du titre
   [[tF-100,tV-60],[TI+120,tP-160]].forEach(([a,b],i)=>an(DI[i],[[0,{opacity:0,transform:'translate3d(0,14px,0)'}],[a,{opacity:0,transform:'translate3d(0,14px,0)',easing:DE}],[a+320,{opacity:1,transform:'none'}],[b,{opacity:1,transform:'none'}],[b+200,{opacity:0,transform:'translate3d(0,-10px,0)'}]],d));
   // Livia tombe à côté du téléphone, se pose, le regarde
   const hy=Y0-W*1.177,HX=X0-W*.1,HY=Y0-W*1.80,e0=(sx=1,sy=1,r=0)=>({transform:tE(X0,Y0,W,sx,sy,r)}),gob=[];
   const RG=G.dbl.slice().sort((a,b)=>Math.hypot(a.x-HX,a.y-HY)-Math.hypot(b.x-HX,b.y-HY)),nb=RG.length,ec=(tP-900-tS)/nb;
   const F=[...(de?[[0,{transform:tE(de.x,de.y,de.w),easing:DE}],[90,{transform:tE(de.x,de.y,de.w,1.12,.84),easing:'cubic-bezier(.4,0,.8,.5)'}],[380,{transform:tE(de.x,-40,de.w),easing:'steps(1)'}]]:[]),[de?400:0,{transform:tE(X0+W*.5,-130,W)}],[TI-420,{transform:tE(X0+W*.5,-130,W,1,1,14),easing:'cubic-bezier(.45,.05,.9,.6)'}],[TI,{...e0(1,1,5),easing:DE}],[TI+60,{...e0(1.2,.76),easing:DE}],[TI+180,{...e0(.94,1.08),easing:SI}],[TI+310,{...e0(),easing:SI}],
    [tB-330,{...e0(1,1,-7),easing:SI}],[tB-120,{...e0(1.12,.86,-3),easing:DE}],[tB+40,{...e0(.93,1.1),easing:SI}],[tB+240,{...e0(),easing:SI}]];
   for(let t=tS+520,n=0;t<tP-260;t+=230,n++)F.push([t,{...e0(1.03,.97,n%2?-2.500:2.500),easing:SI}],[t+115,{...e0(.99,1.01),easing:SI}]);
   F.push([tP-120,{...e0(1.1,.88),easing:DE}],[tP+60,{...e0(.93,1.1),easing:SI}],[tP+300,{...e0(),easing:SI}],[tM+90,{...e0(),easing:DE}],[tM+150,{...e0(1.12,.88),easing:SI}],[tM+330,{...e0(),easing:SI}],[tE2-110,{...e0(1.14,.84),easing:'ease-in'}],...arc([X0,Y0,W],[E.x,E.y,E.w],tE2-50,640,OR?60:40),[tE2+590,{transform:tE(E.x,E.y,E.w),easing:DE}],[tE2+645,{transform:tE(E.x,E.y,E.w,1.2,.8),easing:DE}],[tE2+760,{transform:tE(E.x,E.y,E.w,.95,1.06),easing:SI}],[tE2+890,{transform:tE(E.x,E.y,E.w)}]);an(ep,F,d);
   // son œil : le téléphone, puis le chapeau, puis les listes
   const oe=(x,y,s=1)=>({transform:`translate(${x}%,${y}%) scale(${s})`,easing:SI});
   an(bou,[[0,oe(0,0)],[TI+200,oe(0,0)],[TI+420,oe(-34,6)],[tB-380,oe(-34,6)],[tB-120,oe(-6,-20)],[tS,oe(-8,-26,1.08)],[tP-500,oe(-8,-26,1.08)],[tP,oe(-10,-20,1.2)],[tP+500,oe(-34,-6,1.05)],[tP+1000,oe(-30,14)],[tM,oe(0,0)]],d);
   // le bob quitte sa tête, fait un tour et demi, s'ouvre vers le haut ; il gonfle à chaque capture, tremble, laisse tout sortir, puis se remet
   for(const e of[ep.querySelector('.fs-ch'),ep.querySelector('.fs-dos')])an(e,[[0,{opacity:1}],[tB+39,{opacity:1}],[tB+40,{opacity:0}],[tM+99,{opacity:0}],[tM+100,{opacity:1}]],d);
   const C=[[0,{transform:tH(X0,Y0),opacity:0}],[tB+39,{transform:tH(X0,Y0),opacity:0}],[tB+40,{transform:tH(X0,Y0),opacity:1,easing:DE}],[tB+330,{transform:tH(X0+W*.02,Y0-W*.95,250),opacity:1,easing:SI}],[tO-250,{transform:tH(HX,Y0+HY-hy-W*.14,556),opacity:1,easing:SI}],[tO,{transform:tH(HX,Y0+HY-hy,540),opacity:1}]];
   RG.forEach((c,j)=>{const t=tS+j*ec+560;gob.push(t);C.push([t,{transform:tH(HX,Y0+HY-hy,540),opacity:1,easing:DE}],[t+Math.min(60,ec*.4),{transform:tH(HX,Y0+HY-hy+W*.05,540+(j%2?4:-4),1.07,.94),opacity:1,easing:SI}])});
   [[-300,-9],[-225,9],[-150,-8],[-75,7]].forEach(([t,a])=>C.push([tP+t,{transform:tH(HX,Y0+HY-hy,540+a,1.04,1.04),opacity:1,easing:SI}]));
   C.push([tP-10,{transform:tH(HX,Y0+HY-hy+W*.1,540,1.16,.8),opacity:1,easing:DE}],[tP+110,{transform:tH(HX,Y0+HY-hy-W*.05,540,.94,1.12),opacity:1,easing:SI}],[tP+320,{transform:tH(HX,Y0+HY-hy,540),opacity:1,easing:SI}],[tM-560,{transform:tH(HX,Y0+HY-hy,540),opacity:1,easing:SI}],[tM-260,{transform:tH(X0,Y0-W*.8,690),opacity:1,easing:'cubic-bezier(.5,0,.8,.5)'}],[tM+99,{transform:tH(X0,Y0,720),opacity:1}],[tM+100,{transform:tH(X0,Y0,720),opacity:0}]);
   an(h1,C,d);an(h2,C,d);
   // la lueur sous le chapeau, et l'onde quand elle se pose
   px(halo,HX,HY);an(halo,[[0,{opacity:0,transform:'scale(.3)'}],[tO-200,{opacity:0,transform:'scale(.3)',easing:DE}],[tO+300,{opacity:.75,transform:'scale(1)'}],[tP-320,{opacity:.85,transform:'scale(1.05)',easing:SI}],[tP+40,{opacity:1,transform:'scale(1.5)',easing:SI}],[tP+900,{opacity:.5,transform:'scale(1.1)',easing:SI}],[tM-300,{opacity:0,transform:'scale(.5)'}]],d);
   px(onde,X0,Y0);an(onde,[[0,{transform:'scale(.1)',opacity:0}],[TI-1,{transform:'scale(.1)',opacity:0}],[TI,{transform:'scale(.15)',opacity:.9,easing:'cubic-bezier(.1,.7,.3,1)'}],[TI+520,{transform:'scale(.62)',opacity:0}]],d);
   ET.forEach((e,i)=>{const a=(-168+i*17.300)*Math.PI/180,l=W*(.95+(i*7%5)*.16);px(e,HX,HY-W*.2);an(e,[[0,{opacity:0,transform:'scale(.2)'}],[tP-1,{opacity:0,transform:'scale(.2)'}],[tP,{opacity:1,transform:'scale(.6)',easing:DE}],[tP+520,{opacity:1,transform:`translate3d(${(Math.cos(a)*l).toFixed(1)}px,${(Math.sin(a)*l).toFixed(1)}px,0) scale(1)`,easing:'ease-in'}],[tP+980,{opacity:0,transform:`translate3d(${(Math.cos(a)*l*1.1).toFixed(1)}px,${(Math.sin(a)*l+W*.35).toFixed(1)}px,0) scale(.3)`}]],d)});
   // chaque capture se soulève, passe au-dessus du chapeau et y plonge, la plus proche d'abord
   G.eC.forEach((e,i)=>{if(i<G.haut)return;const t=tS+RG.findIndex(c=>c.i===i)*ec;an(e,[[0,{opacity:1}],[t-1,{opacity:1}],[t,{opacity:0}]],d)});
   RG.forEach((c,j)=>{const t=tS+j*ec,L=620,F=[[0,{transform:`translate3d(0,0,0) scale(${g})`,opacity:0}],[t-1,{transform:`translate3d(0,0,0) scale(${g})`,opacity:0}]],bx=HX-c.x,by=HY-W*.16-c.y,qx=bx*.72,qy=Math.min(0,by)-W*.75;
    for(let n=0;n<=16;n++){const u=n/16,m=u<.5?2*u*u:1-2*(1-u)*(1-u),v=1-m,x=2*v*m*qx+m*m*bx,y=2*v*m*qy+m*m*by+(m>.86?(m-.86)/.14*W*.3:0),k=g*(1+.12*Math.sin(Math.PI*Math.min(1,m*2)))*(1-.62*Math.pow(m,2.2));F.push([t+L*u,{transform:`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(Math.sin(Math.PI*m)*(j%2?16:-14)).toFixed(1)}deg) scale(${k.toFixed(4)})`,opacity:n<16?1:0}])}an(c.e,F,d)});
   // les vrais lieux sortent du chapeau, un par un, et vont à leur place : même image, un seul mouvement
   G.eK.forEach((e,j)=>{const c=G.K[j],im=e.firstChild,tx=e.lastChild,t=tP+j*135,L=940,k0=W*.42/c.w,dx=HX-c.w*k0/2-c.x,dy=HY-c.y-W*.05,F=[[0,{transform:`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k0.toFixed(4)})`,opacity:0}],[t-1,{transform:`translate3d(${dx.toFixed(1)}px,${dy.toFixed(1)}px,0) scale(${k0.toFixed(4)})`,opacity:0}]];
    for(let n=0;n<=26;n++){const u=n/26,m=lisse(Math.pow(u,.8)),b=Math.sin(Math.PI*Math.pow(u,.62))*W*.95;F.push([t+L*u,{transform:`translate3d(${(dx*(1-m)).toFixed(1)}px,${(dy*(1-m)-b).toFixed(1)}px,0) rotate(${(Math.sin(Math.PI*m)*(c.x<HX?-7:7)).toFixed(2)}deg) scale(${(k0+(1-k0)*m).toFixed(4)})`,opacity:1}])}
    an(im,F,d);an(tx,[[0,{transform:'translate3d(0,10px,0)',opacity:0}],[t+L*.86,{transform:'translate3d(0,10px,0)',opacity:0,easing:DE}],[t+L*.86+340,{transform:'none',opacity:1}]],d)});
   G.eL.forEach((e,i)=>an(e,[[tP+260+i*330,{transform:'translate3d(-16px,0,0)',opacity:0,easing:DE}],[tP+660+i*330,{transform:'none',opacity:1}]],d));
   titre(0,neuf,tP+120,d)},
  (neuf,de)=>{const d=DUREE[1],E=G.ep[1],W=G.W*.72,h0=de||E,N=G.N;
   // l'épingle raye une ligne, revient au début de la suivante : un seul zigzag, qui ralentit en bout de ligne et ne s'arrête jamais net
   const tr2=[430,360,330,310,290,300,360],re=[250,215,200,190,185,185],a0=[N[0].x,N[0].y,W];let t=1080;const F=[[0,{transform:tE(h0.x,h0.y,h0.w)}],[430,{transform:tE(h0.x,h0.y,h0.w),easing:DE}],[520,{transform:tE(h0.x,h0.y,h0.w,1.14,.84),easing:'ease-out'}],...arc([h0.x,h0.y,h0.w],a0,560,500,30)];
   N.forEach((o,i)=>{o.a=t;o.b=t+tr2[i];const m=main(i);for(let n=0;n<=10;n++){const u=n/10,v=(1-Math.cos(Math.PI*u))/2;F.push([o.a+(o.b-o.a)*u,{transform:tE(o.x+o.ep+(o.w-2*o.ep)*v,o.y+m(v)*o.ep*1.15+1,W,1,1,13-7*v+(n%2?1.6:-1.6)),easing:n<10?'linear':SI}])}t=o.b+(re[i]||0)});
   const z=N[6];F.push([z.b+130,{transform:tE(z.x+z.w,z.y+3,W,1.12,.86),easing:'ease-in'}],...arc([z.x+z.w,z.y,W],[E.x,E.y,E.w],z.b+190,620,40),[z.b+820,{transform:tE(E.x,E.y,E.w),easing:DE}],[z.b+875,{transform:tE(E.x,E.y,E.w,1.2,.8),easing:DE}],[z.b+990,{transform:tE(E.x,E.y,E.w,.95,1.06),easing:SI}],[z.b+1110,{transform:tE(E.x,E.y,E.w)}]);an(ep,F,d);
   an(G.f,[[0,{transform:'translate3d(0,70px,0)',opacity:0,easing:DE}],[440,{transform:'none',opacity:1}],[z.b+520,{transform:'none',opacity:1}],[z.b+521,{transform:'none',opacity:0}]],d);
   const ferme='inset(50% 0% 50% 0%)',ouvre='inset(0% 0% 0% 0%)';
   N.forEach((o,i)=>{const o1=o.b+20,L=i?430:640;o.h0=(i?G.eR[i-1].offsetHeight:G.ph.offsetHeight)/2;if(!i)o.y0=G.S[1].y+o.h0;
    {/* le trait apparaît sous la mine : une fenêtre glisse, le dessin glisse d'autant en sens inverse et reste donc en place */const R1=[],R2=[];for(let n=0;n<=10;n++){const v=(1-Math.cos(Math.PI*n/10))/2*100,t=o.a+(o.b-o.a)*n/10;R1.push([t,{transform:`translate3d(${(v-100.5).toFixed(2)}%,0,0)`}]);R2.push([t,{transform:`translate3d(${(100.5-v).toFixed(2)}%,0,0)`}])}an(o.i,R1,d);an(o.i.firstChild,R2,d)}
    // la rature se fend : une moitié monte, l'autre descend, et l'adresse apparaît entre les deux
    [-1,1].forEach((s,j)=>{const q=G.q[i*2+j],y=(o.y0||o.y)-G.S[1].y-1.5;px(q,0,y);an(q,[[0,{transform:'scaleX(.7)',opacity:0}],[o1-1,{transform:'scaleX(.7)',opacity:0}],[o1,{transform:'scaleX(.8)',opacity:1,easing:VO}],[o1+L,{transform:`translate3d(0,${(s*o.h0).toFixed(1)}px,0) scaleX(1)`,opacity:1}],[o1+L+140,{transform:`translate3d(0,${(s*o.h0).toFixed(1)}px,0) scaleX(1)`,opacity:0}]],d)});
    an(o.e,[[0,{transform:'translate3d(0,70px,0)',opacity:0,easing:DE}],[440+i*22,{transform:'none',opacity:1}],[o1+60,{transform:'none',opacity:1}],[o1+170,{transform:'none',opacity:0}]],d);
    // la rature s'ouvre comme un store : dessous, l'information exacte
    const e=i?G.eR[i-1]:G.ph;an(e,[[0,{clipPath:ferme,...(i?{}:{transform:'scale(1)'})}],[o1,{clipPath:ferme,easing:VO}],[o1+L,{clipPath:ouvre}]],d);
    if(i){const c=e.firstChild;i<6&&an(c,[[0,{transform:'translate3d(0,0,0) scale(.9)'}],[o1,{transform:'translate3d(0,0,0) scale(.9)',easing:DE}],[o1+L+120,{transform:'none'}]],d)}});
   // les quatre boutons sortent l'un après l'autre
   G.pu.forEach((e,i)=>{const t0=z.b+60+i*95;an(e,[[0,{transform:'scale(.3)',opacity:0}],[t0,{transform:'scale(.3)',opacity:0,easing:RB}],[t0+360,{transform:'scale(1)',opacity:1}]],d)});
   // la mine sort quand elle écrit, rentre quand elle a fini
   an(ep.querySelector('.fs-mi'),[[0,{opacity:0}],[900,{opacity:0}],[1010,{opacity:1}],[z.b+240,{opacity:1}],[z.b+420,{opacity:0}]],d);
   // le cœur : l'adresse est gardée
   an(G.co,[[0,{transform:'scale(0)'}],[z.b+640,{transform:'scale(0)',easing:RB}],[z.b+900,{transform:'scale(1.22)',easing:SI}],[z.b+1060,{transform:'scale(1)'}]],d);
   an(G.fi,[[0,{boxShadow:'0 0 0 0 rgba(4,6,40,0)'}],[z.b+400,{boxShadow:'0 0 0 0 rgba(4,6,40,0)'}],[z.b+800,{boxShadow:'0 26px 44px -18px rgba(4,6,40,.7)'}]],d);
   titre(1,false,N[1].b+100,d)}];
 const titre=(i,neuf,t,d)=>{const[a,b]=[...H[i].children].map(e=>e.firstChild);const L0={transform:'translate3d(0,138%,0)'},L1={transform:'none'};
  // chaque ligne se lève de derrière son bord, puis son point tombe et se pose (la même chose que css/titres.css)
  [[a,60,neuf],[b,t]].forEach(([e,s,la])=>{if(!la)an(e,[[s,{...L0,easing:DE}],[s+520,L1]],d);const p=e.querySelector('.pt'),u=s+(la?200:430);if(p)an(p,[[u,{transform:'translate3d(0,-3.4em,0) scale(.8,1.25)',opacity:0,easing:'cubic-bezier(.5,0,.9,.55)'}],[u+120,{opacity:1}],[u+340,{transform:'none',easing:DE}],[u+410,{transform:'scale(1.5,.6)',easing:DE}],[u+530,{transform:'translate3d(0,-.13em,0) scale(.94,1.08)',easing:'cubic-bezier(.5,0,.8,.5)'}],[u+620,{transform:'none',opacity:1}]],d)})};
 const arc=([x,y,w],[x2,y2,w2],t,L,h)=>{const F=[];for(let i=0;i<20;i++){const u=i/20,e=lisse(u);F.push([t+L*u,{transform:tE(x+(x2-x)*e,y+(y2-y)*e-Math.sin(Math.PI*u)*h,w+(w2-w)*e,1,1,(x2>x?1:-1)*Math.sin(Math.PI*u)*12)}])}return F};
 // ----- jouer, mettre en pause, enchaîner
 let sortie=null;const range=()=>{if(sortie){sortie.forEach(a=>a.cancel());sortie=null;[0,1].forEach(i=>{if(i!==k)GR[i].hidden=H[i].hidden=true})}};
 function joue(i,{neuf=false,t=0,arret=false}={}){range();const av=k,de=neuf?null:G.ep[k];k=i;repos();if(calme){phase='fini';return}
  scene[i](neuf,de);phase='joue';A.forEach(a=>{a.playbackRate=RY[i];a.currentTime=t;if(arret||!vis)a.pause()});const meneur=A[0],lot=A;meneur.onfinish=()=>{if(A!==lot)return;phase='fini';repos();if(seul&&!i)attend(2700)};
  if(av!==i&&!t&&!arret){GR[av].hidden=H[av].hidden=false;sortie=[GR[av],H[av]].map(e=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translate3d(0,-26px,0)'}],{duration:200,easing:'ease-in',fill:'both'}));const s=sortie;s[0].onfinish=()=>sortie===s&&range()}}
 // le temps de regarder les listes. C'est aussi une animation : elle s'arrête avec le reste quand on quitte la section
 const attend=ms=>{const a=R.querySelector('.fs-o').animate([{opacity:1},{opacity:1}],{duration:ms});A=[a];if(!vis)a.pause();a.onfinish=()=>{if(A[0]===a){A=[];if(seul)joue(1)}}};
 BT.forEach((b,i)=>b.addEventListener('click',()=>{seul=false;joue(i)}));
 const part0=()=>(window.Page.calme||(f=>f()))(()=>{if(vis&&pret&&phase==='attente')joue(0,{neuf:true})},110,700);
 const voit=v=>{if(v===vis)return;vis=v;if(v&&pret&&phase==='attente')part0();else A.forEach(a=>v?a.playState==='paused'&&a.play():a.pause())};
 dresse();if(!calme){scene[0](true);A.forEach(a=>a.pause())}
 new IntersectionObserver(E=>{const e=E[E.length-1],r=e.intersectionRatio;voit(vis?r>.12:r>.5)},{root:DEF,threshold:[0,.12,.3,.5,.7]}).observe(R);
 let der='';const cle=()=>[P.vh,P.v,P.e,P.ET].join();der=cle();const refait=()=>{const c=cle();if(c===der)return;der=c;const t=phase==='joue'&&A[0]?A[0].currentTime:0,ph=phase;range();dresse();if(calme)return;if(ph==='attente'){scene[0](true);A.forEach(a=>a.pause())}else if(ph==='joue')joue(k,{t});else if(seul&&!k)attend(2700)};
 addEventListener('page105',refait);D.fonts&&D.fonts.ready.then(()=>{der='';refait()});
 // on part quand les photos du premier temps sont prêtes, au plus tard au bout d'une seconde
 G.ph.decode().catch(()=>{});/* celles du second temps se préparent pendant le premier */
 Promise.race([Promise.allSettled(G.eK.map(e=>e.firstChild.decode())),new Promise(r=>setTimeout(r,1000))]).then(()=>{pret=true;if(vis&&phase==='attente')part0()});
 window.__fs={joue,etat:()=>({k,phase,seul,vis,t:A[0]&&A[0].currentTime,n:A.length,G}),duree:DUREE};
}
