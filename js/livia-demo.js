'use strict';
// Livia expliquée à quelqu'un qui découvre (30/12). Trois façons de la jouer, au choix avec window.V7.livia :
//  a · la demande : une phrase s'écrit, elle réfléchit, trois bars arrivent
//  b · le grand tri : chaque mot de la phrase devient un filtre, les adresses tombent, il en reste trois
//  c · la bande : une discussion où personne ne décide, elle a tout lu et elle répond
// Tous les nombres sont relevés dans le catalogue le 30/12/2026 (6 246 adresses, 86 adresses à Bastille dont 69 pour un soir entre potes, 434 bars et 53 rooftops à Paris ; « à Châtelet » = à moins de 900 m, « à Bastille » 900 m, « vers Pigalle » 2 km). Les trois bars du match diffusent bien du sport, c'est écrit dans leur fiche.
const DEMANDES=[
 {q:[['Un bar',1],['à Châtelet',2],['pour voir le match',3]],c:'Voir le match',f:[['Bar',434],['Châtelet',71],['Match',3]],k:'#FF2E2E',dit:'Celui-là, il brasse sa bière à la cave.',
  l:[[1667,'The Frog & Rosbif','Étienne Marcel','2','Le match et une bière maison','m/s1667-1'],[1479,'Galway Irish Pub','Saint-Michel','5','Le match, puis un concert','m/s1479-1'],[1657,'The Auld Alliance','Saint-Paul','2','Des écrans et 100 whiskies','e14/demande-1657-o']]},
 {q:[['Un rooftop',1],['pour un date',3],['vers Pigalle',2]],c:'Un date',f:[['Rooftop',53],['Pigalle',11],['Date',3]],k:'#2563EB',dit:'Là-haut, tu vois la tour Eiffel.',
  l:[[30,"Terrass' Hotel",'Montmartre','1','La tour Eiffel en face','m/s30-1'],[345,'La Fantaisie','Cadet','1','Des citronniers sur le toit','m/s345-1'],[2557,'Le Bar à Bulles','Moulin Rouge','2','Un jardin caché, avec des DJ','m/s2557-2']]},
 {q:[['Une soirée',3],['entre potes',2],['à Bastille',1]],c:'Toute une soirée',f:[['Bastille',86,'dans le quartier'],['Potes',69,'pour ta bande'],['Soirée',3,'pour ce soir']],k:'#FF2E2E',fin:'Ta soirée est prête.',
  l:[[20,'Le Grand Bréguet','Bastille','1:30','19h, le premier verre','m/s20-3'],[210,'Bofinger','Bastille','0','20h30, on passe à table','e14/demande-210-o'],[6,'Moonshiner','Bastille','2:30','22h30, le bar caché','m/s6-1']]}];
const BANDE=[['Alex','#A9C6FF','On va où ce soir ?'],['Cha','#FFC9A3','Un <u data-w="1">bar</u> ?'],['Tomy','#D9C2FF','Y a le <u data-w="3">match</u> non ?'],['Elodie','#FFFFFF','Moi je suis à <u data-w="2">Châtelet</u>'],['Morgan','#DDE3FF','Comme vous voulez'],['Alex','#A9C6FF','Donc… on va où ?']];
const TOTAL105=6246;
function LiviaDemo({genre,R,E,o,G:LG0,geo,tr,calme,BASE,X,fin,chez,descend}){
 const D=document,OR=!window.Page.TEL,attend=ms=>new Promise(r=>setTimeout(r,ms)),nb=n=>n.toLocaleString({en:'en-GB',es:'es-ES'}[window.S105L]||'fr-FR',{useGrouping:true}).replace(/\u202f/g,' ');
 E.hidden=true;R.dataset.m='plan';R.classList.add('v7');
 const B=D.createElement('div');B.id='lx';B.dataset.g=genre;B.innerHTML=`
 <div class="x-tete"><p class="ka">${tr('Moi, c\'est Livia.')}</p><h2>${tr('Dis-moi ton envie,')}<br>${tr('je te trouve l\'adresse.')}</h2>
  <ol class="x-pas"><li><b>${tr(genre==='c'?'Vous parlez':'Tu me parles')}</b></li><li><b>${tr('Je trie')}</b></li><li><b>${tr('Tu sors')}</b></li></ol></div>
 <div class="x-scene" role="group" aria-label="${tr('Un exemple')}"><div class="x-fil"></div>
  <div class="x-compte" aria-hidden="true"><b></b><span></span></div><div class="x-mots" aria-hidden="true"></div>
  <div class="x-dit"><p></p></div><div class="x-cartes"></div></div>
 <div class="x-bas">${genre==='c'?`<button type="button" class="x-re">${tr('Revoir')}</button>`:`<span>${tr('Essaie :')}</span>`+DEMANDES.map((d,i)=>`<button type="button" data-n="${i}" aria-pressed="false">${tr(d.c)}</button>`).join('')}</div><p class="sr" aria-live="polite"></p>`;R.append(B);
 // les épingles volent dans la pièce, derrière elle
 const cv=D.createElement('canvas');cv.className='x-pins';chez.append(cv);
 const q=s=>B.querySelector(s),fil=q('.x-fil'),cpt=q('.x-compte'),mots=q('.x-mots'),dit=q('.x-dit'),car=q('.x-cartes'),pas=[...B.querySelectorAll('.x-pas li')],lit=q('[aria-live]');
 let TROU=[0,0,1,1],TOP=0,n=0,jeton=0,actif=false,vu=false,touche=false,ouverte=false,tm=0;
 const etape=k=>{B.dataset.e=k;pas.forEach((p,i)=>{p.classList.toggle('on',i===k);p.classList.toggle('fait',i<k)})};
 const vient=(e,d=0,y=18)=>calme||e.animate([{opacity:0,transform:`translateY(${y}px) scale(.94)`},{opacity:1,transform:'none'}],{duration:420,delay:d,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1.15)'});
 const oeil=(x,y,s)=>o.lv&&o.lv.regarde(x,y,s),L=()=>LG0().L,saute=f=>o.lv&&!calme&&o.lv.saute(f);
 // où regarder : le milieu de l'élément, dans les repères de #vue. getBoundingClientRect est déjà ramené aux mesures du dessin par accueil.js : ne pas rediviser par Page.e
 const centre=e=>{const r=e.getBoundingClientRect(),v=D.getElementById('vue').getBoundingClientRect();return[r.left+r.width/2-v.left,r.top+r.height/2-v.top]};
 const suit=(e,s=1.6)=>{const[x,y]=centre(e);oeil(x,y,s)};
 const roule=async(de,a,ms,ok)=>{const b=cpt.firstElementChild;if(calme){b.textContent=nb(a);return}const t0=performance.now();await new Promise(r=>{const f=t=>{if(!ok())return r();const u=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-u,3);b.textContent=nb(Math.round(de+(a-de)*e));u<1?requestAnimationFrame(f):r()};requestAnimationFrame(f)});b.animate([{scale:1.16},{scale:1}],{duration:260,easing:'ease-out'})};
 // ---- les adresses : un nuage d'épingles devant le mur. À chaque mot, celles qui ne vont pas tombent
 const PLUIE=(()=>{let P=[],raf=0,t0=0,W=0,H=0,k=1;const g=cv.getContext('2d'),COL=['#FF2E2E','#16A34A','#2563EB','#FF00AE','#A0522D','#FFD60A'],FOR=new Path2D('M-9 0A9 9 0 1 1 9 0C9 7.02 1.62 13.05 0 17.1C-1.62 13.05-9 7.02-9 0Z');
  const taille=()=>{W=cv.offsetWidth;H=cv.offsetHeight;k=Math.min(2,(devicePixelRatio||1)*(window.Page.e||1));cv.width=Math.round(W*k);cv.height=Math.round(H*k)};
  const des=t=>{raf=0;const dt=Math.min(.04,(t-(t0||t))/1000);t0=t;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,W,H);let vit=false;
   for(const p of P){if(p.x<0&&p.q<=0)continue;p.a=Math.min(1,p.a+dt*4);if(p.a<1)vit=true;if(p.tombe){p.r-=dt;vit=true;if(p.r<0){p.vy+=1500*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;if(p.y>H+40){p.mort=1;continue}}}const e=p.a<1?1-Math.pow(1-p.a,3)*(1-.2):1;g.save();g.translate(p.x,p.y+Math.sin(t/900+p.f)*2.2);g.rotate(p.rot);g.scale(p.s*e,p.s*e);g.globalAlpha=p.o*p.a;g.fillStyle='#fff';g.fill(FOR);g.lineWidth=2.2;g.strokeStyle='#14101A';g.stroke(FOR);g.beginPath();g.arc(0,0,3.8,0,7);g.fillStyle=p.c;g.fill();g.restore()}
   P=P.filter(p=>!p.mort);if(P.length&&actif)raf=requestAnimationFrame(des);else t0=0};
  const va=()=>{if(!raf)raf=requestAnimationFrame(des)};
  return{pose(k0){taille();P=[];const N=OR?420:190,c=Math.ceil(Math.sqrt(N*W/H)),r=Math.ceil(N/c);for(let i=0;i<N;i++){const a=Math.sin(i*127.1)*43758.5453,b=Math.sin(i*311.7)*24634.6345,u=a-Math.floor(a),v=b-Math.floor(b),pr=.55+.45*((i*7)%10)/10;const px=((i%c)+.5+(u-.5)*.9)*W/c,py=((Math.floor(i/c))+.5+(v-.5)*.9)*H/r,ce=TROU;if(py<TOP||Math.hypot((px-ce[0])/ce[2],(py-ce[1])/ce[3])<1)continue;P.push({x:((i%c)+.5+(u-.5)*.9)*W/c,y:((Math.floor(i/c))+.5+(v-.5)*.9)*H/r,s:(OR?1.35:1.2)*pr,o:.55+.45*pr,c:i%3===0?k0:COL[i%6],bon:i%3===0,f:u*6,a:-u*.7,rot:(v-.5)*.3,vy:-120-u*160,vr:(u-.5)*7,r:0})}P.sort((a,b)=>a.s-b.s);va()},
   garde(f){P.forEach(p=>{if(!p.tombe&&!f(p)){p.tombe=1;p.r=Math.random()*.32}});va()},reste:()=>P.filter(p=>!p.tombe).length,choix(m){const A=P.filter(p=>!p.tombe);const s=new Set(A.filter((_,i)=>i%Math.max(1,Math.floor(A.length/m))===0).slice(0,m));this.garde(p=>s.has(p))},vide(){P=[];cancelAnimationFrame(raf);raf=0;t0=0;g.clearRect(0,0,cv.width,cv.height)},va}})();
 const carte=(l,i)=>`<button type="button" data-i="${i}" aria-label="${X(l[1])}, ${X(tr('Voir le spot'))}"><img src="${BASE}img/${l[5]}.webp" alt="" draggable="false"><span><strong translate="no">${X(l[1])}</strong><em>${X(tr(l[4]))}</em><small>${X(l[2])} · <u>${X(fin(l[3]))}</u></small></span></button>`;
 const raz=()=>{clearTimeout(tm);fil.classList.remove('chat');fil.innerHTML=mots.innerHTML=car.innerHTML='';dit.classList.remove('on');cpt.classList.remove('on');PLUIE.vide();B.classList.remove('fin')};
 const parle=(t,e)=>{dit.firstElementChild.textContent=tr(t);dit.classList.add('on');vient(dit,0,8);saute(.4);lit.textContent=tr(t)};
 // la phrase s'écrit lettre par lettre, comme si on la tapait
 const ecrit=async(d,ok)=>{const p=D.createElement('p');p.className='x-moi';p.innerHTML=d.q.map(([t,w])=>`<span data-w="${w}"></span>`).join(' ')+'<i></i>';fil.append(p);vient(p,0,14);suit(p,3);const S=[...p.querySelectorAll('span')];for(let j=0;j<S.length;j++){const e=tr(d.q[j][0]);if(calme){S[j].textContent=e;continue}for(let c=1;c<=e.length;c++){S[j].textContent=e.slice(0,c);await attend(e[c-1]===' '?60:38);if(!ok())return}}p.classList.add('dit');return p};
 const montreCartes=async(d,ok)=>{etape(2);cpt.classList.remove('on');[...mots.children].forEach((m,i)=>calme?m.remove():m.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-12px)'}],{duration:200,delay:i*30,fill:'both'}));car.style.visibility='hidden';car.innerHTML=d.l.map(carte).join('');const A=[...car.children];await Promise.race([Promise.all(A.map(a=>a.querySelector('img').decode().catch(()=>{}))),attend(900)]);if(!ok())return;/* « fin » seulement quand les cartes se voient : partie pendant le chargement des photos, la scène se rejoue au retour au lieu de rester vide */B.classList.add('fin');car.style.visibility='';A.forEach((a,i)=>calme||a.animate([{opacity:0,transform:'translate3d(-60px,26px,0) scale(.7) rotate(-5deg)'},{opacity:1,transform:'none'}],{duration:560,delay:i*150,fill:'backwards',easing:'cubic-bezier(.2,.9,.3,1.12)'}));saute(.55);suit(car,2.4);lit.textContent=d.l.map(l=>l[1]).join(', ');if(!B.suite){B.suite=1;setTimeout(()=>ok()&&descend(),1600)}};
 const marque=()=>B.querySelectorAll('.x-bas [data-n]').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 const lab=(d,i)=>tr(d.f[i][2]||['à Paris','dans le quartier','pour toi'][i]);
 const JEU={
  // a · la demande
  async a(d,ok){etape(0);await attend(calme?0:350);if(!ok())return;const p=await ecrit(d,ok);if(!ok())return;await attend(calme?0:420);if(!ok())return;etape(1);parle('Attends, je regarde…');suit(cpt,2);cpt.classList.add('on');cpt.lastElementChild.textContent=tr('adresses');vient(cpt);await roule(0,TOTAL105,700,ok);if(!ok())return;await attend(calme?0:260);
   for(const[i,[t,v]]of d.f.entries()){if(!ok())return;const w=p.querySelector(`[data-w="${i+1}"]`);w&&w.classList.add('vu');cpt.lastElementChild.textContent=lab(d,i);await roule(i?d.f[i-1][1]:TOTAL105,v,560,ok);await attend(calme?0:360)}
   if(!ok())return;parle(d.fin||'J\'en ai trois pour toi.');await montreCartes(d,ok)},
  // b · le grand tri
  async b(d,ok){etape(0);if(!calme)PLUIE.pose(d.k);cpt.lastElementChild.textContent=tr('adresses');cpt.classList.add('on');vient(cpt);roule(0,TOTAL105,900,ok);await attend(calme?0:800);if(!ok())return;const p=await ecrit(d,ok);if(!ok())return;await attend(calme?0:450);if(!ok())return;etape(1);
   for(const[i,[t,v]]of d.f.entries()){if(!ok())return;const w=p.querySelector(`[data-w="${i+1}"]`);w&&w.classList.add('vu');const m=D.createElement('span');m.textContent=tr(t);mots.append(m);if(!calme&&w){const a=w.getBoundingClientRect(),b=m.getBoundingClientRect();m.animate([{transform:`translate(${a.left-b.left}px,${a.top-b.top}px)`,opacity:.3},{opacity:1,offset:.4},{transform:'none',opacity:1}],{duration:460,easing:'cubic-bezier(.3,.8,.3,1)'})}
    suit(m,1);saute(.3);await attend(calme?0:300);if(!ok())return;if(i===0)PLUIE.garde(x=>x.bon);else PLUIE.choix(i===1?(OR?26:16):3);cpt.lastElementChild.textContent=lab(d,i);await roule(i?d.f[i-1][1]:TOTAL105,v,620,ok);await attend(calme?0:i<2?520:380)}
   if(!ok())return;PLUIE.garde(()=>false);parle(d.fin||'Il m\'en reste trois.');await attend(calme?0:260);if(ok())await montreCartes(d,ok)},
  // c · la bande
  async c(d,ok){etape(0);fil.classList.add('chat');await attend(calme?0:300);const mess=(nom,c,h)=>{const e=D.createElement('p');e.className='x-ami';e.innerHTML=`<i style="background:${c}">${nom[0]}</i><span><b translate="no">${nom}</b>${h}</span>`;fil.append(e);return e};
   if(!calme)for(const[i,[nom,c,t]]of BANDE.entries()){if(!ok())return;const e=mess(nom,c,tr(t));vient(e,0,16);if(i%2===0)suit(e,1);await attend(i>3?950:720)}
   if(!ok())return;etape(1);if(!calme){const e=mess('Livia','#fff',X(tr('Stop. J\'ai tout lu.')));e.classList.add('x-elle');e.firstElementChild.innerHTML=`<img src="${BASE}img/e14/livia.webp" alt="">`;vient(e,0,16);saute(.7);lit.textContent=tr('Stop. J\'ai tout lu.');await attend(900);
    for(const w of['1','3','2']){if(!ok())return;const u=fil.querySelector(`u[data-w="${w}"]`);u.classList.add('vu');suit(u,1);await attend(460)}
    if(!ok())return;await attend(380);if(!ok())return}
   // les trois mots quittent la discussion et forment la demande
   const de={};fil.querySelectorAll('u').forEach(u=>de[u.dataset.w]=u.getBoundingClientRect());const vieux=[...fil.children];
   if(!calme){vieux.forEach((e,i)=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(-18px) scale(.94)'}],{duration:240,delay:i*28,fill:'both',easing:'ease-in'}));await attend(300);if(!ok())return}
   fil.innerHTML='';fil.classList.remove('chat');const p=D.createElement('p');p.className='x-moi dit';p.innerHTML=d.q.map(([t,w])=>`<span class="vu" data-w="${w}">${X(tr(t))}</span>`).join(' ');fil.append(p);
   if(!calme){p.animate([{backgroundColor:'rgba(255,255,255,0)',boxShadow:'none'},{backgroundColor:'#fff'}],{duration:420,delay:260,fill:'backwards'});[...p.children].forEach((e,i)=>{const a=de[e.dataset.w],b=e.getBoundingClientRect();if(a)e.animate([{transform:`translate(${(a.left-b.left).toFixed(1)}px,${(a.top-b.top).toFixed(1)}px)`},{transform:'none'}],{duration:520,delay:i*70,fill:'backwards',easing:'cubic-bezier(.3,.85,.25,1.08)'})});suit(p,1.2);await attend(900);if(!ok())return}
   parle('Trois bars. Votez !');await attend(calme?0:350);if(ok())await montreCartes(d,ok)}};
 const joue=async(i=n)=>{const j=++jeton,ok=()=>j===jeton&&actif;n=i;o.n=i;marque();raz();if(!ok())return;DEMANDES[genre==='c'?0:n].l.forEach(l=>{new Image().src=`${BASE}img/${l[5]}.webp`});await JEU[genre](DEMANDES[genre==='c'?0:n],ok);if(!ok())return;clearTimeout(tm);if(!calme&&!touche&&genre!=='c')tm=setTimeout(()=>{if(ok()&&!ouverte&&!touche)joue((n+1)%DEMANDES.length)},7000)};
 // une carte touchée ouvre la vraie fiche ; un lieu sans fiche dans la page laisse sa carte telle quelle
 car.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;touche=true;clearTimeout(tm);const l=DEMANDES[genre==='c'?0:n].l[+b.dataset.i];let A;for(let i=0;i<30&&!((A=window.__ap)&&A.ficheSeule);i++)await attend(120);/* l'appli finit de charger */if(!A||!A.ficheSeule||!b.isConnected||!actif)return;if(!A.connu(l[0])&&A.listes)await A.listes();if(A.connu(l[0])&&A.ficheSeule(l[0],{de:b,retour(){ouverte=false}}))ouverte=true;else suit(b,1.4),saute(.5)});
 q('.x-bas').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;touche=genre!=='c';saute(.5);joue(b.dataset.n?+b.dataset.n:0)});
 // la place : tout se règle sur elle. À droite sur ordinateur ; au-dessus et au-dessous au téléphone
 const pose=()=>{geo();const g=LG0(),l=g.L,P=window.Page,s=B.style,V={};
  if(OR){const dr=1280+P.x-28,g0=-P.x+26,xl=l.x+l.w*.62+14,xw=Math.min(dr-xl,P.ET?600:660);Object.assign(V,{'--tl':P.ET?g0:xl,'--tw':P.ET?dr-g0:720,'--xl':xl,'--xw':xw,'--xh':282,'--xd':373,'--xc':xl,'--xcw':xw,'--xb':441,'--lb2':728,'--bl':P.ET?g0:xl,'--bw':P.ET?dr-g0:xw});TROU=[xl+xw/2+P.x,530,xw*.46,128];TOP=255}
  else{V['--xl']=l.x+l.w*.6+9;V['--xw']=393-12-V['--xl'];V['--xh']=l.y-l.w*1.34-6;V['--xd']=l.y-58;V['--xc']=12;V['--xcw']=369;V['--xb']=l.y+16;V['--lb2']=g.h-56;TROU=[196,l.y+98,130,84];TOP=l.y-215}
  for(const k in V)s.setProperty(k,V[k].toFixed(1)+'px')};
 addEventListener('page105',pose);pose();etape(0);
 D.addEventListener('visibilitychange',()=>{if(!D.hidden&&actif)PLUIE.va()});
 const P={get lv(){return o.lv},set lv(v){o.lv=v},n:0,get actif(){return actif},set actif(v){if(v===actif)return;actif=v;if(v){if(!vu||!B.classList.contains('fin')){vu=true;joue(n)}else{PLUIE.va();if(!touche&&!calme&&genre!=='c'){clearTimeout(tm);tm=setTimeout(()=>actif&&!touche&&!ouverte&&joue((n+1)%DEMANDES.length),5000)}}}else{clearTimeout(tm);if(!B.classList.contains('fin'))jeton++}},joue,retour(){jeton++;raz()},etat:()=>({genre,n,e:B.dataset.e,fin:B.classList.contains('fin')})};window.__lx=P;return P}
