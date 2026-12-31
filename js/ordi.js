'use strict';
// Ordinateur seulement (chargé par index.html quand Page.TEL est faux) : la fiche de lieu en deux colonnes et le glisser à la souris dans l'écran du téléphone.
const ORDI_F={h:800};
// la fiche au-dessus de la page : la galerie et les boutons à gauche, la lecture à droite. tel-appli.js écrit la fiche, on ne fait que la ranger
function FicheOrdi(boite,fi,{calme,tr}){
 const ph=fi.querySelector('.a-ph'),g=document.createElement('div'),n=ph.children.length;g.className='o-gal';
 const fl=n>1?['g','d'].map(c=>{const b=document.createElement('button');b.type='button';b.className='o-fl '+c;b.setAttribute('aria-label',tr(c==='g'?'Précédent':'Suivant'));b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${c==='g'?'m15 5-7 7 7 7':'m9 5 7 7-7 7'}"/></svg>`;return b}):[];
 const va=d=>{const l=ph.clientWidth,k=(Math.round(ph.scrollLeft/l)+d+n)%n;ph.scrollTo({left:k*l,behavior:calme?'instant':'smooth'})};
 fl.forEach((b,i)=>b.addEventListener('click',e=>{e.stopPropagation();va(i?1:-1)}));
 const w=document.createElement('div');w.className='o-ph';w.append(ph,fi.querySelector('.a-pts'),...fl);g.append(w,fi.querySelector('.a-act'));fi.append(g);
 for(const i of ph.children){i.loading='eager';i.draggable=false}
 boite._va=n>1?va:null}
addEventListener('keydown',e=>{const b=document.getElementById('a-plein');if(!b||b.hidden||!b._va||e.target.closest&&e.target.closest('input'))return;const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();b._va(d)}});
// glisser à la souris : une rangée se tire de côté, un écran de haut en bas, comme au doigt. Un vrai clic reste un clic
function GlisseSouris(app,ech){
 let g=null,muet=0;const peut=(e,axe)=>{for(;e&&e!==app.parentNode;e=e.parentElement){const s=getComputedStyle(e);if(axe?/auto|scroll/.test(s.overflowX)&&e.scrollWidth>e.clientWidth+4:/auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+4)return e}return null};
 app.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button||e.target.closest('.a-fond,.a-poi,input'))return;g={x:e.clientX,y:e.clientY,de:e.target,el:null}});
 addEventListener('pointermove',e=>{if(!g)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.el){if(Math.hypot(dx,dy)<6)return;const h=Math.abs(dx)>Math.abs(dy);g.el=peut(g.de,h);if(!g.el){g=null;return}g.h=h;g.s=h?g.el.scrollLeft:g.el.scrollTop;g.el.style.scrollSnapType='none';g.el.style.scrollBehavior='auto';g.v=0;g.t=e.timeStamp;g.l=h?dx:dy;app.classList.add('tire')}
  const d=g.h?dx:dy,z=ech(),dt=e.timeStamp-g.t;if(dt>8){g.v=(d-g.l)/dt/z;g.t=e.timeStamp;g.l=d}g.el[g.h?'scrollLeft':'scrollTop']=g.s-d/z});
 const fin=e=>{const a=g;g=null;if(!a||!a.el)return;muet=performance.now()+80;app.classList.remove('tire');let v=e.timeStamp-a.t>90?0:a.v,t=performance.now();const p=a.h?'scrollLeft':'scrollTop',rend=()=>{a.el.style.scrollSnapType='';a.el.style.scrollBehavior=''};
  const f=n=>{const dt=Math.min(40,n-t);t=n;if(g||Math.abs(v)<.03)return rend();a.el[p]-=v*dt;v*=Math.pow(.994,dt);requestAnimationFrame(f)};requestAnimationFrame(f)};
 addEventListener('pointerup',fin);addEventListener('pointercancel',fin);app.addEventListener('dragstart',e=>e.preventDefault());
 app.addEventListener('click',e=>{if(performance.now()<muet){e.preventDefault();e.stopPropagation()}},true)}
// ---------- les 14 villes : on touche une ville, ses cinq cartes arrivent ; une carte ouvre la story au bon lieu, les dix de la ville puis la ville d'après.
// Le lecteur : la photo debout au milieu, la précédente et la suivante de chaque côté, sans rien par-dessus. Flèches, molette, clic sur un côté, glisser au doigt ; Échap ou la croix pour sortir.
function VillesOrdi({V,VILLES,t,tr,U,X,calme,DEF,LG}){
 const q=i=>document.getElementById(i),G=q('vi-g'),r=q('vi-r'),h=q('vi-v'),DUREE=5000,GA=['Garder','Save','Guardar'][LG];let c=-1;
 r.innerHTML=V.map(v=>`<button type="button" aria-label="${X(v.n)}" aria-pressed="false"><i><img src="${U('rond-'+v.k)}" alt="" draggable="false"></i><b class="t">${v.n}</b></button>`).join('');const B=[...r.children];
 const dix=document.createElement('button');dix.type='button';dix.id='vi-10';h.after(dix);
 const ville=i=>{if(i===c)return;const prem=c<0,v=V[i],L=VILLES[i][2];c=i;h.textContent=v.n;dix.innerHTML=`${[`Voir les ${v.l.length} spots`,`See the ${v.l.length} spots`,`Ver los ${v.l.length} spots`][LG]}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>`;B.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-pressed',j===i)});
  G.innerHTML=L.map(([,m],j)=>`<div><button type="button" class="ca${j?'':' un'}" style="--d:${prem||calme?0:j*40}ms"><span style="background-image:url(${U(`mini-${v.k}-${j+1}`)})"><img src="${U(`ville-${v.k}-${j+1}`)}" alt="" decoding="async"></span><b translate="no">${v.l[j].n}</b><small>${tr(m)}</small></button><button type="button" class="co" aria-pressed="${Gardes.a(v.l[j])}" aria-label="${X(GA+' : '+v.l[j].n)}">${COEUR}</button></div>`).join('')};
 // toucher la ville déjà choisie ouvre ses dix lieux : aucun clic pour rien
 B.forEach((b,i)=>b.addEventListener('click',()=>i===c?ouvre(0,i,b):ville(i)));dix.addEventListener('click',()=>ouvre(0,c,dix));
 G.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const j=[...G.children].indexOf(b.parentNode);if(b.matches('.ca'))return ouvre(j,c,b);const o=Gardes.bascule(V[c].l[j],b.previousElementSibling.querySelector('img'));b.setAttribute('aria-pressed',o);if(o&&!calme)b.firstElementChild.animate([{transform:'scale(.4)'},{transform:'scale(1.25)',offset:.55},{transform:'none'}],{duration:340,easing:'ease-out'})});
 G.addEventListener('pointerover',e=>{const b=e.target.closest('.ca');b&&image(debut(c)+[...G.children].indexOf(b.parentNode))});
 // tous les lieux à la file : n est le rang de celui qu'on regarde
 const F=V.flatMap((v,i)=>v.l.map((l,j)=>({v:i,j,l}))),debut=i=>F.findIndex(x=>x.v===i),garde={},tour=n=>(n%F.length+F.length)%F.length,X1=n=>F[tour(n)],image=n=>{n=tour(n);const x=F[n];let m=garde[n];if(!m){m=garde[n]=new Image;m.draggable=false;m.alt=x.l.n;m.style.objectPosition=x.l.k.x+' 50%';m.src=x.l.g;m.decode&&m.decode().catch(()=>{})}return m};
 const S=document.createElement('div');S.id='story';S.className='o-st';S.hidden=true;S.setAttribute('role','dialog');S.setAttribute('aria-modal','true');
 S.innerHTML=`<div class="o-piste"></div><div class="o-tete"><div class="s-b" aria-hidden="true"></div><div class="s-h"><img alt="" draggable="false"><p><b></b><small></small></p></div></div><div class="s-t" aria-live="polite"><h2 class="t" translate="no"></h2><p><i></i><span></span></p><b></b></div><div class="s-a"><button type="button" class="s-n s-p" aria-pressed="false"></button><a class="s-n" target="_blank" rel="noopener">${t('Y aller')}</a></div><button type="button" class="s-x" aria-label="${t('Fermer')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;document.body.append(S);
 const s=x=>S.querySelector(x),P=s('.o-piste'),vues=new Map;let n=0,de=null,barre=null,tenu=false,part=false,manuel=false;
 const tourne=()=>{if(barre)!S.hidden&&!tenu&&!part&&!document.hidden&&image(n).complete?barre.play():barre.pause()};document.addEventListener('visibilitychange',tourne);
 const place=d=>{const a=Math.min(3,Math.abs(d)),k=[1,.74,.56,.42][a],x=Math.sign(d)*[0,412,694,900][a];return`translate(-50%,-50%) translateX(${x}px) scale(${k})`};
 // cinq photos au plus dans la page : celle du milieu, deux de chaque côté
 const pose=()=>{for(const[i,e]of vues)if(Math.abs(i-n)>3){e.remove();vues.delete(i)}
  for(let i=n-2;i<=n+2;i++){const x=X1(i);let e=vues.get(i);if(!e){e=document.createElement('button');e.type='button';e.className='o-v';e.dataset.i=i;e.innerHTML=`<span style="background:${x.l.k.f}"></span><b></b>`;const m=image(i);e.firstChild.append(m);e.style.transform=place(i-n+(i<n?-1:1));P.append(e);vues.set(i,e);e.offsetWidth}}
  for(const[i,e]of vues){const d=i-n,x=X1(i);e.style.transform=place(d);e.style.zIndex=9-Math.abs(d);e.style.opacity=Math.abs(d)>2?0:1;e.classList.toggle('mil',!d);e.classList.toggle('loin',Math.abs(d)>1);e.tabIndex=-1;e.setAttribute('aria-label',d?`${t(d<0?'Précédent':'Suivant')} : ${x.l.n}`:x.l.n);e.lastChild.textContent=x.v===X1(n).v?x.l.n:V[x.v].n}
  image(n+3)};
 const titre=(e,x)=>{e.textContent=x;e.style.fontSize='36px';const l=e.scrollWidth,m=e.parentNode.clientWidth||460;e.style.fontSize=(l>m?36*m/l:36).toFixed(1)+'px'};
 const plus=()=>{const b=s('.s-p'),o=Gardes.a(X1(n).l);b.setAttribute('aria-pressed',o);b.innerHTML=o?`${t('Ajouté')}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`:t('Ajouter à mes spots')};
 const montre=()=>{const{v,j,l}=X1(n),w=V[v],b=s('.s-b');if(b.children.length!==w.l.length)b.innerHTML='<i><u></u></i>'.repeat(w.l.length);barre&&(barre.onfinish=null,barre.cancel());barre=null;[...b.children].forEach((e,i)=>e.className=i<j?'f':'');s('.s-h img').src=U('rond-'+w.k);s('.s-h b').textContent=w.n;s('.s-h small').textContent=`${j+1} / ${w.l.length}`;
  s('.s-t i').style.background=l.c;s('.s-t span').textContent=l.m;titre(s('.s-t h2'),l.n);s('.s-t b').textContent=l.a;s('a.s-n').href=l.go;plus();S.setAttribute('aria-label',`${w.n} : ${l.n}`);pose();if(!calme)s('.s-t').animate([{opacity:0},{opacity:0,offset:.35},{opacity:1}],{duration:420,easing:'ease-out'});
  const e=b.children[j];if(calme||manuel){e.className='f';return}const a=barre=e.firstChild.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:DUREE,fill:'both'});a.pause();a.onfinish=()=>tour(n+1)?pas(1):ferme();const m=image(n);if(!m.complete)m.addEventListener('load',tourne,{once:true});tourne()};
 const pas=d=>{if(S.hidden||part)return;n+=d;montre()};
 let porte=false;const ouvre=(i=0,v=c,el=null,p=false)=>{if(!S.hidden)return;porte=p;if(el===true||el===false){manuel=el;el=null}else manuel=false;de=el||B[v];n=debut(v)+i;P.replaceChildren();vues.clear();S.hidden=false;DEF.classList.add('fige');montre();s('.s-x').focus({preventScroll:true});if(calme)return;part=true;tourne();
  S.animate([{opacity:0},{opacity:1}],{duration:240,easing:'ease-out'});const m=vues.get(n),a=(de.querySelector('span,i')||de).getBoundingClientRect(),z=m.getBoundingClientRect();
  m.animate([{transform:`translate(-50%,-50%) translate(${a.left+a.width/2-z.left-z.width/2}px,${a.top+a.height/2-z.top-z.height/2}px) scale(${Math.max(.12,a.width/z.width*.8).toFixed(3)})`},{transform:place(0)}],{duration:420,easing:'cubic-bezier(.2,.85,.25,1)'}).onfinish=()=>{part=false;tourne()}};
 const ferme=()=>{if(S.hidden||part)return;const f=()=>{barre&&(barre.onfinish=null,barre.cancel());barre=null;S.hidden=true;part=false;tenu=false;DEF.classList.remove('fige');const v=X1(n).v;if(v!==c&&!porte){ville(v);de=B[v]}de&&de.isConnected&&de.focus({preventScroll:true});dispatchEvent(new CustomEvent('story105',{detail:v}));Gardes.arrive()};if(calme)return f();part=true;tourne();S.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-in'}).onfinish=f};
 S.addEventListener('click',e=>{if(performance.now()<muet)return;const b=e.target.closest('button,a');if(!b)return e.target===S||e.target===P?ferme():void 0;if(b.matches('.s-x'))ferme();else if(b.matches('.o-v'))pas(Math.sign(+b.dataset.i-n)||1);else if(b.matches('.s-p')){const o=Gardes.bascule(X1(n).l),{v,j}=X1(n);if(v===c&&j<5)G.children[j].lastChild.setAttribute('aria-pressed',o);plus();if(!calme)b.animate([{transform:'scale(.94)'},{transform:'scale(1.03)'},{transform:'none'}],{duration:260,easing:'ease-out'})}});
 // tenir la photo, ou poser la souris sur les boutons, arrête le temps ; glisser de côté change de lieu, vers le bas ferme
 let g=null,muet=0,mol=0,tm=0;S.addEventListener('pointerdown',e=>{g=[e.clientX,e.clientY];tenu=true;tourne()});
 addEventListener('pointerup',e=>{if(!g)return;const dx=e.clientX-g[0],dy=e.clientY-g[1];g=null;tenu=false;if(Math.max(Math.abs(dx),Math.abs(dy))>46){muet=performance.now()+80;if(Math.abs(dx)>Math.abs(dy))pas(dx<0?1:-1);else if(dy>90)ferme()}tourne()});addEventListener('pointercancel',()=>{g=null;tenu=false;tourne()});
 s('.s-a').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){tenu=true;tourne()}});s('.s-a').addEventListener('pointerleave',()=>{tenu=false;tourne()});
 S.addEventListener('wheel',e=>{e.preventDefault();const m=performance.now(),d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(m-tm>220)mol=0;tm=m;if(mol===null)return;mol+=d;if(Math.abs(mol)>40){pas(Math.sign(mol));mol=null}},{passive:false});
 S.addEventListener('dragstart',e=>e.preventDefault());
 addEventListener('keydown',e=>{if(S.hidden)return;if(e.key==='Escape'){e.preventDefault();ferme()}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pas(e.key==='ArrowRight'?1:-1)}
  else if(e.key==='Tab'){e.preventDefault();const L=[s('.s-p'),s('a.s-n'),s('.s-x')],i=L.indexOf(document.activeElement);L[(i+(e.shiftKey?-1:1)+3)%3].focus({preventScroll:true})}});
 ville(0);window.__vi={lieux:V,story:(v,el)=>ouvre(0,v,el,true),ville,ouvre,pas,ferme,etat:()=>({ouverte:!S.hidden,ville:V[X1(n).v].k,lieu:X1(n).j,sur:V[X1(n).v].l.length,nom:s('.s-t h2').textContent,marche:barre?barre.playState:null})}}
