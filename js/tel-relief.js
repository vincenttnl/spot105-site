// Le téléphone de la présentation en vrai objet (31/12) : épaisseur, dos, reflet, ombre. Une seule transformation par image, rien d'autre.
// R.vers(pose,vitesse) : pose = [rx,ry,rz,taille]. R.tour(f) : il fait un tour sur lui-même, f() change l'écran pendant qu'on voit le dos. R.droit(f) : f() mesure comme si le téléphone était à plat.
window.Relief=(tel,{ordi,racine,dos:arr})=>{
 const ep=ordi?26:21,N=5,b=ordi?6.5:5,PIN='<svg viewBox="62 135 516 722" aria-hidden="true"><path d="M320 842L195 675C140 600 77 480 77 385C77 240 185 150 320 150C455 150 563 240 563 385C563 480 500 600 445 675Z" fill="#fff"/><circle cx="320" cy="381" r="150" fill="#FF006E"/></svg>';
 let h='';for(let i=1;i<=N;i++)h+=`<i class="r-t${i===1||i===N?' vif':''}" style="transform:translateZ(${(-ep*i/N).toFixed(1)}px)"></i>`;
 const dos=document.createElement('div');dos.className='r-corps';dos.setAttribute('aria-hidden','true');dos.innerHTML=h+`<i class="r-c g" style="width:${ep}px"></i><i class="r-c d" style="width:${ep}px"></i><div class="r-dos" style="transform:translateZ(${-ep-.6}px) rotateY(180deg)"><u><b></b><b></b><s></s></u>${PIN}</div>`;tel.prepend(dos);
 const re=document.createElement('div');re.className='r-re';re.setAttribute('aria-hidden','true');re.innerHTML='<i></i>';tel.append(re);const lu=re.firstChild;
 const om=document.createElement('i');om.className='r-om';om.setAttribute('aria-hidden','true');tel.before(om);tel.classList.add('r3');
 const REPOS=ordi?[3,-15,0,1]:[3,-9,0,1];let P=[...REPOS],V=[0,0,0,0],C=[...REPOS],w=7,z=1,an=0,t0=0,vu=false,mx=0,my=0,sx=0,sy=0,calmeS=0,main=false,suite=null,dx=0,dy=0,der='',tenu=true,deDos=false;
 const cale=()=>{const[a,c]=getComputedStyle(tel).transformOrigin.split(' ').map(parseFloat);dx=tel.offsetWidth/2-a;dy=tel.offsetHeight/2-c};
 const pose=n=>{const v=main?.25:1,o=n/1000,rx=P[0]+my+Math.sin(o*.9)*.9*v,ry=P[1]+mx+Math.sin(o*.63+1)*1.6*v,rz=P[2],s=P[3];
  const T=`translate(${dx}px,${dy}px) perspective(1300px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${s.toFixed(4)}) translate(${-dx}px,${-dy}px)`;if(T===der)return;der=T;tel.style.transform=T;
  const f=((ry%360)+540)%360-180,k=Math.cos(f*Math.PI/180),d=k<0;if(d!==deDos){deDos=d;tel.classList.toggle('dedos',d)}lu.style.transform=`translate3d(${(-f*2.6-rx*1.2).toFixed(1)}%,0,0)`;om.style.transform=`translate3d(${(-f*.35).toFixed(1)}px,0,0) scale(${(.35+.65*Math.abs(k)).toFixed(3)},${(1-Math.min(40,Math.abs(rx))/160).toFixed(3)})`};
 const f=n=>{an=0;if(!vu)return;let dt=Math.min(.14,(n-t0)/1000||.016);t0=n;const m=Math.ceil(dt/.008),d=dt/m;if(!tenu)for(let j=0;j<m;j++)for(let i=0;i<4;i++){V[i]+=((C[i]-P[i])*w*w-2*z*w*V[i])*d;P[i]+=V[i]*d}mx+=(sx-mx)*Math.min(1,dt*7);my+=(sy-my)*Math.min(1,dt*7);if(suite&&suite(P[1]))suite=null;R.suit&&R.suit(P[2]);pose(n);an=requestAnimationFrame(f)};
 const va=()=>{if(!an&&vu){t0=performance.now();an=requestAnimationFrame(f)}};
 new IntersectionObserver(E=>{vu=E[0].isIntersecting;if(vu){cale();va()}else{cancelAnimationFrame(an);an=0;if(suite){suite(1e9);suite=null}}},{root:racine}).observe(tel.parentElement);
 addEventListener('page105',()=>{cale();der=''});
 if(ordi&&matchMedia('(hover:hover)').matches)tel.parentElement.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const q=main?.35:1;sx=(e.clientX/innerWidth-.62)*17*q;sy=-(e.clientY/innerHeight-.5)*11*q},{passive:true});
 const R={ep,REPOS,get pose(){return[...P]},vers(p,v=7,a=1){if(suite){const q=suite;suite=null;q(1e9)}C=p.map((x,i)=>x==null?REPOS[i]:x);const t=Math.round((P[1]-C[1])/360)*360;P[1]-=t;w=v;z=a;va()},repos(v=6){R.vers(REPOS,v)},
  // la main sur l'écran : il se met presque de face, pour viser juste
  main(o){main=o;R.vers(o?[1,-4,0,1]:REPOS,8)},
  droit(g){const t=tel.style.transform;if(!t||t==='none')return g();tel.style.transform='none';try{return g()}finally{tel.style.transform=t}},
  suit:null,part(){if(!tenu)return;tenu=false;C=[...REPOS];w=arr?3.3:4;z=1;va()},
  tour(g,sens=1){return new Promise(ok=>{if(!vu||tenu){g();return ok()}let fait=0;const d=P[1],c=()=>{if(!fait){fait=1;g()}};R.vers(REPOS,6.4,.92);P[1]+=0;C[1]=REPOS[1]+360*sens;V[2]=-20*sens;V[3]=-1.5;const fin=REPOS[1]+360*sens;suite=y=>{if(y===1e9){c();ok();return 1}if(!fait&&Math.abs(y-d)>150)c();if(Math.abs(y-fin)<16){c();ok();return 1}return 0}})}};
 cale();P=arr?[16,REPOS[1]-200,ordi?-8:-6,.84]:[16,ordi?-48:-36,-3,.92];pose(0);return R};
