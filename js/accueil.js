'use strict';
// Accueil de spot105.fr. Une seule page pour l'ordinateur (dessin en 1280 × 800) et le téléphone (393 × 852) :
// TEL, W, H et la mise à l'échelle viennent du petit script en tête d'index.html (window.Page).
const {TEL,W,H}=window.Page,tr=window.S105T||(t=>t),LG=window.S105L||'fr',au=(o,t)=>TEL?t:o,BASE=new URL('.',document.querySelector('link[rel=stylesheet][href*="css/accueil.css"]').href.replace(/css\/[^/]*$/,'')).href;
// une image : « nom » ou « nom* » quand elle existe pour l'ordinateur (-o) et pour le téléphone (-t)
const U=n=>`${BASE}img/e14/${n.replace('*',au('-o','-t'))}.webp`;
const pose=(R,q='img[data-i]')=>(R.matches?.(q)?[R]:[...R.querySelectorAll(q)]).map(i=>{i.src=U(i.dataset.i);i.removeAttribute('data-i');return i});
pose(document.getElementById('im0'));
document.getElementById('livia').setAttribute('viewBox',`0 0 ${W} ${H}`);
const ENV=[["🗼","Un verre avec vue sur la tour Eiffel",[[162,"10e Ciel"],[2713,"L'Oiseau Blanc"],[160,"Skybar Paris"],[27,"Balcon Paris"]]],["🥰","Un rooftop pour un date vers Pigalle",[[30,"Terrass' Hotel"],[345,"Le Bar sur le Toit"],[346,"Perruche"],[2557,"Le Bar à Bulles"]]],["🍻","Afterwork en terrasse près de Bastille",[[87,"Ground Control"],[7179,"Le Mazette"],[20,"Le Grand Bréguet"],[1463,"Falstaff Bastille"]]],["⚽","Un bar pour voir le match à Châtelet",[[1667,"The Frog & Rosbif"],[1607,"The Pub"],[1704,"The Great Canadian Pub"],[1657,"The Auld Alliance"]]],["🍽️","Un resto pour un anniversaire à 6 vers gare de Lyon",[[52,"Le Train Bleu"],[210,"Bofinger"],[140,"21G Dumpling"],[272,"Le Cotte Rôti"]]]];
// les six lieux du toit. Le téléphone en montre trois
const LIEUX=[{"id":158,"n":"TOO TacTac","t":"Rooftop","k":"#2563EB","a":"13e","ad":"65 rue Bruneseau","p":"15-22 € le cocktail","h":"Lundi à mercredi et dimanche, 16 h à 23 h. Jeudi à samedi, 16 h à 2 h","d":"Au 27e étage des Tours Duo. Tu domines la Seine et la tour Eiffel à perte de vue."},{"id":6,"n":"Moonshiner","t":"Bar","k":"#FF2E2E","a":"11e","ad":"5 rue Sedaine","p":"12-18 €","h":"18 h à 2 h","d":"Tu entres par une pizzeria, tu traverses une fausse chambre froide. Derrière : jazz et cocktails, années 20.","c":"Constance Cheve"},{"id":49,"n":"Le Bouillon Pigalle","t":"Resto","k":"#16A34A","a":"18e","ad":"22 boulevard de Clichy","p":"8-15 €","h":"12 h à minuit","d":"Des plats français généreux à petit prix. La queue dehors, c'est bon signe."},{"id":64,"n":"Holybelly","t":"Café","k":"#A0522D","a":"10e","ad":"5 rue Lucien Sampaix","p":"15-25 €","h":"Tous les jours, 9 h à 17 h","d":"Le brunch du canal Saint-Martin : pancakes, œufs parfaits et service qui envoie."},{"id":19,"n":"Le Hoxton","t":"Bar","k":"#FF2E2E","a":"2e","ad":"30-32 rue du Sentier","p":"15-25 €","h":"7 h à 1 h","d":"Un hôtel avec son bar dans le lobby, sa terrasse et son restaurant."},{"id":81,"n":"Atelier des Lumières","t":"Sortie","k":"#FFD60A","a":"11e","ad":"38 rue Saint-Maur","p":"14-18 €","h":"Tous les jours, 10 h à 18 h. Vendredi et samedi, jusqu'à 21 h","d":"Tu plonges dans des œuvres projetées sur 10 mètres de haut, dans une ancienne fonderie."}],SPOTS=au([158,6,49,64,19,81],[6,158,49]).map(i=>LIEUX.find(l=>l.id===i)),ZP=au([64,176,760,427.5],[16,136,361,203.06]);
{const vue=document.getElementById('vue'),A=[...vue.querySelectorAll('.tb')],av=document.getElementById('suite');A.forEach(e=>e.remove());SPOTS.forEach(s=>av.before(A.find(e=>+e.dataset.l===s.id)));document.getElementById('zp').style.cssText=`left:${ZP[0]}px;top:${ZP[1]}px;width:${ZP[2]}px;height:${ZP[3]}px`}
const CFG=au({"iw":1280,"ih":800,"porte":[593.5,544,729,643.5],"gros":[[420,390,900,690],[540,500,780,650]],"rez":492,"balai":[180,1000],"larg":400,"filet":[663,236,473.2,22],"ciel":[[0,349],[74,380],[122,430],[128,429],[172,395],[176,386],[184,386],[200,371],[212,374],[216,349],[220,342],[232,336],[248,333],[252,315],[256,312],[268,307],[288,304],[292,282],[296,278],[316,268],[336,264],[340,261],[344,247],[348,241],[352,236],[364,228],[380,220],[400,216],[412,210],[424,198],[428,174],[436,160],[440,155],[456,141],[464,136],[492,121],[508,115],[564,101],[620,94],[652,92],[688,93],[740,98],[792,110],[820,119],[856,138],[868,148],[876,156],[884,167],[888,177],[892,192],[896,211],[908,219],[932,227],[952,239],[956,243],[960,251],[964,276],[984,281],[996,288],[1000,293],[1004,317],[1020,323],[1024,328],[1028,337],[1036,339],[1044,344],[1048,363],[1060,365],[1064,368],[1068,421],[1088,419],[1092,420],[1108,435],[1132,460],[1140,470],[1144,472],[1148,479],[1280,500]],"sol":[[0,617],[105,622],[230,632],[380,656],[420,668],[440,671],[570,672],[770,671.5],[900,663],[985,658],[1085,640],[1280,612]],"avant":"{float w=dans(q,vec4(652.,497.,687.,513.),4.);if(w>0.)b=mix(b,ph(vec2(q.x-31.,q.y)),w);}","signe":"float t=clamp((q.x-663.)/236.,-1.08,1.08);float u=asin(clamp(t*.98,-1.,1.))/asin(.98*200./236.)*.5+.5;float a=379.+31.*t*t,b=462.+19.*t*t;return vec2(u,(q.y-a)/(b-a));","epais":"vec2(-(q.x-663.)*.014,5.)","hor":0.71,"sc":0.88,"ox":246,"oy":22,"iA":1.3419452887537995,"ic":[0.5,0.52,0.985],"teinteSalle":"{float l=lu(c),w=smoothstep(.0,.10,c.r-c.b)*smoothstep(.25,.02,c.r-c.g)*smoothstep(.07,.0,c.g-c.r);c=mix(c,vec3(l)*vec3(1.02,.84,1.28)+vec3(.0,.0,.02),w);}","prof":0.25,"souffle":0,"bond":46,"pas":[430,500,320,160],"depart":1,"app":500,"fondu":"mix(smoothstep(mix(330.,408.,smoothstep(440.,480.,p.y)),438.,p.x)*smoothstep(mix(1246.,1204.,smoothstep(436.,456.,p.y)),mix(1200.,1186.,smoothstep(436.,456.,p.y)),p.x),smoothstep(235.,540.,p.x)*smoothstep(1250.,1130.,p.x)*smoothstep(790.,620.,p.y),smoothstep(-1.5,1.5,q.y-SO(q.x)))","devant":"","livia":[{"x":1184,"y":772,"w":164},{"x":640,"y":720,"w":158},{"x":168,"y":432,"w":186}],"regards":[[[640,280],[900,-300],[260,480],[1100,600],[700,680]],[[640,140],[420,250],[500,620],[1090,400],[300,500]]],"rang":[[64,566],[271,566],[478,566],[685,566]],"W":1280,"H":800,"Z":11.05669238510567},
{"iw":800,"ih":1280,"porte":[362,814.5,480,904],"gros":[[221,690,621,940],[321.9,795.8,523.6,921.9]],"rez":768,"balai":[10,780],"larg":354,"filet":[426,206,753.6,17],"ciel":[[0,689],[8,683],[12,674],[20,671],[24,672],[28,635],[32,630],[52,622],[56,611],[60,605],[88,593],[92,581],[104,571],[116,567],[132,556],[136,545],[140,540],[156,531],[188,523],[204,511],[208,486],[212,478],[228,461],[236,455],[280,433],[320,422],[384,413],[416,412],[460,414],[496,418],[540,429],[556,436],[560,436],[584,448],[600,458],[616,473],[620,479],[624,488],[628,520],[632,523],[640,533],[668,542],[680,549],[684,555],[688,572],[720,588],[724,607],[732,611],[744,614],[752,619],[756,638],[768,641],[776,647],[780,699],[796,697],[800,697]],"sol":[[0,893],[60,895],[90,905],[200,918],[335,923],[510,923],[630,915],[690,906],[800,893]],"signe":"float t=clamp((q.x-426.)/206.,-1.08,1.08);float u=asin(clamp(t*.98,-1.,1.))/asin(.98*200./236.)*.5+.5;float a=668.+24.*t*t,b=741.+15.*t*t;return vec2(u,(q.y-a)/(b-a));","epais":"vec2(-(q.x-426.)*.014,4.4)","hor":0.65,"sc":0.5,"ox":-6,"oy":88,"iA":0.6174698795180723,"ic":[0.497,0.5,0.735],"teinteSalle":"{float l=lu(c),w=smoothstep(.0,.10,c.r-c.b)*smoothstep(.25,.02,c.r-c.g)*smoothstep(.07,.0,c.g-c.r);c=mix(c,vec3(l)*vec3(1.02,.84,1.28)+vec3(.0,.0,.02),w);}","prof":0.25,"souffle":0,"bond":40,"pas":[430,500,320,160],"depart":1,"app":450,"fondu":"smoothstep(-6.,16.,p.x)*smoothstep(394.,378.,p.x)*smoothstep(724.,590.,p.y)","devant":"","livia":[{"x":332,"y":716,"w":112},{"x":196,"y":748,"w":112},{"x":84,"y":296,"w":122}],"regards":[[[200,280],[300,-300],[60,480],[200,600]],[[260,120],[240,190],[200,420],[120,600]]],"rang":[[20,472],[203,472],[20,656],[203,656]],"W":393,"H":852,"Z":19.610279329608936});
CFG.tab=SPOTS.map((s,i)=>[0,0,au(190,144),i]);CFG.im=[0,1,2,3].map(i=>document.getElementById('im'+i));CFG.vide=()=>{const k=document.createElement('canvas');k.width=k.height=2;return k};
const VILLES=[["paris","Paris",[["Le Tout-Paris","Rooftop · 1er"],["Le Train Bleu","Resto · 12e"],["L'Oiseau Blanc","Rooftop · 16e"],["Aqua Kyoto","Rooftop · 8e"],["Windo Skybar","Rooftop · 17e"]]],["berlin","Berlin",[["Weekend Rooftop","Rooftop · Mitte"],["GRACE Rooftop","Rooftop · Charlottenburg"],["The Rooftop Terrace at Hotel de Rome","Rooftop · Mitte"],["Gallery Rooftop Bar","Rooftop · Friedrichshain"],["Klunkerkranich","Rooftop · Neukölln"]]],["londres","Londres",[["Waterloo Sky Bar","Rooftop · Waterloo"],["Aviary","Rooftop · Moorgate"],["Florattica Rooftop London","Rooftop · Aldgate"],["Seabird","Rooftop · Southwark"],["Rooftop at The Conduit","Rooftop · Covent Garden"]]],["barcelone","Barcelone",[["SíSí Rooftop x The Social Hub","Rooftop · Poblenou"],["La Terraza del Central","Rooftop · Gòtic"],["RoofTop Ohla Barcelona","Rooftop · Ciutat Vella"],["Azimuth Rooftop Bar","Rooftop · Eixample"],["Terraza de Vivi","Rooftop · Gòtic"]]],["madrid","Madrid",[["Skybar","Rooftop · Lavapiés"],["Doñaluz The Madrid Rooftop","Rooftop · Sol"],["RT60 Rooftop Bar","Rooftop · Atocha"],["Azotea del Círculo","Rooftop · Centro"],["Ático Restaurante & Terraza","Rooftop · Gran Vía"]]],["bordeaux","Bordeaux",[["Gina Bordeaux","Resto · Bassins à flot"],["La guinguette des Docks by Dock G6","Rooftop · Bassins à flot"],["Le 7","Resto · Bassins à flot"],["Les Mauvais Garçons","Resto · Saint-Pierre"],["LevЯette Café Bordeaux","Bar · Saint-Pierre"]]],["lyon","Lyon",[["Les Terrasses de Lyon","Rooftop · 5e"],["Celest Bar","Rooftop · 3e"],["Le Melhor","Rooftop · 2e"],["Mama Shelter Rooftop","Rooftop · 7e"],["Pampa","Rooftop · 3e"]]],["amsterdam","Amsterdam",[["Hasta La Vista, Baby","Rooftop · Zuid"],["Twenty Third Bar","Rooftop · De Pijp"],["CIMA Rooftop Bar","Rooftop · Centrum"],["LuminAir","Bar · Oosterdok"],["Sky Bar Amsterdam","Rooftop · IJburg"]]],["lisbonne","Lisbonne",[["Rossio Gastrobar","Rooftop · Rossio"],["SEEN Sky Bar","Rooftop · Liberdade"],["Mama Shelter Lisboa Rooftop","Rooftop · Rato"],["Noobai","Rooftop · Santa Catarina"],["Limão Rooftop Bar","Rooftop · Marquês de Pombal"]]],["stockholm","Stockholm",[["Tak","Rooftop · Norrmalm"],["Mosebacketerrassen","Rooftop · Södermalm"],["Basta","Rooftop · Sergels torg"],["Ascaroterrassen","Rooftop · Norrmalm"],["Asian Post Office","Bar · Hötorget"]]],["marseille","Marseille",[["Rooftop de l'Hôtel Hermès","Rooftop · 2e"],["Ciel Rooftop","Rooftop · 1er"],["Le Baou","Rooftop · 16e"],["Le Dantès Skylounge","Rooftop · 7e"],["L'Esplaï du Grand Bar des Goudes","Resto · 8e"]]],["nice","Nice",[["Taulissa – Maison Albar Le Victoria","Rooftop · Carré d’Or"],["Castel Plage","Resto · Vieux-Nice"],["La Réserve de Nice","Resto · Mont Boron"],["Bocca Nissa","Rooftop · Vieux-Nice"],["Zitto Speakeasy","Bar · Le Port"]]],["toulouse","Toulouse",[["The Social Hub","Rooftop · Compans-Caffarelli"],["Sangha Rooftop","Rooftop · Cartoucherie"],["Mahogany Club","Bar · Saint-Georges"],["Au Pois Gourmand","Resto · Purpan"],["Racines","Bar · Saint-Cyprien"]]],["lille","Lille",[["The View","Rooftop · Centre-ville"],["Mesa","Rooftop · Euralille"],["NŪ","Rooftop · Euralille"],["Rooftop de l'Hôtel Bellevue","Rooftop · Centre-ville"],["Mama Shelter Rooftop","Rooftop · Euralille"]]]];
// Livia : ses tracés d'origine. On lui donne une place (x,y au sol, largeur w), elle vit toute seule.
function creeLivia(sv,o0){const K='#0B0709',M='#FF006E',NS='http://www.w3.org/2000/svg';
 const TR=[['dos','M29 299C11 312 16 325 26 333C40 346 56 353 84 358L556 358C584 353 600 346 614 333C624 325 629 312 611 299Z',M,19],
 ['corps','M320 842L195 675C140 600 77 480 77 385C77 240 185 150 320 150C455 150 563 240 563 385C563 480 500 600 445 675Z','#FFFFFF',28],
 ['oeil','M405.500 381A85.500 85.500 0 1 1 234.500 381A85.500 85.500 0 1 1 405.500 381Z',M,14],
 ['bob','M111 182L133 98C148 45 230 16 320 16C410 16 492 45 507 98L529 182C470 156 390 142 320 142C250 142 170 156 111 182Z',M,20],
 ['bob','M111 180L42 262C27 278 17 290 17 304C110 252 220 226 320 226C420 226 530 252 623 304C623 290 613 278 598 262L529 180C470 156 390 142 320 142C250 142 170 156 111 180Z',M,20]];
 const mk=(p,n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
 const g=mk(sv,'g',{}),gr={};TR.forEach(([c,d,f,w])=>mk(gr[c]||(gr[c]=mk(g,'g',{})),'path',{d,fill:f,stroke:K,'stroke-width':w,'stroke-linejoin':'round'}));
 let ex=0,ey=0,vx=0,vy=0,z=0,vz=0,co=0,vco=0,h=0,vh=0,a=0,va=0,cib=null,tc=-9,clin=2.2,ouv=1,sur=0,prep=0,T=0,px=null;
 const o={x:o0.x,y:o0.y,w:o0.w,fuite:[[640,300]],get z(){return z},
  regarde(x,y,d=2.2){cib=[x,y];tc=T+d},
  saute(f=1){if(z>2||prep>0)return false;prep=f;return true},
  maj(dt,t,calme){T=t;dt=Math.min(dt,.05);const L=o.w,G=L*9.5;if(calme){o.pose(1);return}
   if(prep>0){co+=(-.17-co)*Math.min(1,dt*22);if(co<-.14){vz=L*2.75*Math.sqrt(prep);prep=0;vco=3.2;vh=L*.9}}
   else{vco+=(-co*210-vco*13)*dt;co+=vco*dt}
   if(z>0||vz>0){vz-=G*dt;z+=vz*dt;if(z<=0){const v=-vz;z=0;vz=0;if(v>L*.5)vco=-v/L*1.25}}
   vh+=((-h)*150-vh*9)*dt;h+=vh*dt;if(vz<-10)h+=(-vz/L)*5.500*dt;if(h<-7){h=-7;vh=Math.abs(vh)*.3}
   sur=Math.max(0,sur-dt*1.25);
   if(!cib||T>tc){const i=Math.floor(T/2.3),r=Math.sin(i*12.9)*43758%1;cib=o.fuite[Math.abs(Math.floor(r*9))%o.fuite.length]}
   const dx=cib[0]-o.x,dy=cib[1]-(o.y-L*.76-z),l=Math.hypot(dx,dy)||1,q=Math.min(1,l/(L*1.1));
   const tx=dx/l*q*52,ty=dy/l*q*(dy<0?18:46);vx+=((tx-ex)*190-vx*22)*dt;vy+=((ty-ey)*190-vy*22)*dt;ex+=vx*dt;ey+=vy*dt;
   const v=px===null?0:Math.max(-900,Math.min(900,(o.x-px)/Math.max(dt,.004)));px=o.x;
   const ta=dx/l*q*.075+Math.sin(T*1.35)*.030+v/900*.16;va+=((ta-a)*60-va*9)*dt;a+=va*dt;
   if(T>clin){const k=(T-clin)/.17;ouv=k<1?Math.abs(1-2*k)*.94+.06:1;if(k>=1)clin=T+(Math.sin(T*91)>.55?.24:2.9+2.4*Math.abs(Math.sin(T*7.3)))}else ouv=1;
   o.pose()},
  pose(fixe){const res=fixe?0:Math.sin(T*2.1)*.013,sy=1+co+res,sx=1-co*.72-res*.7,k=o.w/630,f=n=>n.toFixed(3);
   g.setAttribute('transform',`translate(${f(o.x)} ${f(o.y-z)}) rotate(${f(a*57.3)}) scale(${(k*sx).toFixed(5)} ${(k*sy).toFixed(5)}) translate(-320 -856)`);
   gr.oeil.setAttribute('transform',`translate(${f(320+ex)} ${f(381+ey)}) scale(${f(1+sur*.14)} ${f((1+sur*.14)*ouv)}) translate(-320 -381)`);
   for(const n of['dos','bob'])gr[n].setAttribute('transform',`translate(${f(320+ex*.16)} ${f(240-h*640/o.w)}) rotate(${f(ex*.045+vx*.004)}) translate(-320 -240)`)}};
 return o}

// La façade, l'entrée et la salle dans UNE seule scène : aucune coupure entre dehors, dedans et la page.
async function creePorte(cv,C){const W=C.W,H=C.H,gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('pas de webgl2');
const f1=n=>(+n).toFixed(3),lig=pts=>{let g='';for(let i=0;i<pts.length-1;i++){const[a,b]=pts[i],[c,d]=pts[i+1],e=`mix(${f1(b)},${f1(d)},clamp((x-(${f1(a)}))/${f1(c-a)},0.,1.))`;g+=i<pts.length-2?`if(x<${f1(c)})return ${e};`:`return ${e};`}return g};
const capH=300,fs=capH/.7,pad=60,sw=Math.round(3.076*fs+2*pad),sh=capH+2*pad,X=e=>pad+(e-.022)*fs,bo=[.381,.765,1.145,1.57,1.92,2.30,2.735].map(e=>X(e)/sw);
await document.fonts.load('200px Bebas','SPOT105');const lettres=[['S',.022],['P',.394],['O',.780],['T',1.176],['•',1.518+.207-.095+.022],['1',1.954],['0',2.354],['5',2.754]].map(([a,b])=>[a,X(b)]),ray=.095*fs;
const FS=`#version 300 es
precision highp float;precision highp sampler2D;
uniform sampler2D P,Q,R,I,S;uniform vec3 uCam;uniform vec2 uRes,uPar,uIn;uniform float T,uO,uN,uR,uW,uAll,uOn[8],uL,uK,uX;uniform vec3 uLv;out vec4 o;
const vec2 TI=vec2(${C.iw}.,${C.ih}.),OF=vec2(${f1(C.ox)},${f1(C.oy)});const float SC=${f1(C.sc)};const vec4 D=vec4(${C.porte.map(f1)});
const vec4 QA=vec4(${C.gros[0].map(f1)}),QB=vec4(${C.gros[1].map(f1)});const vec3 MAG=vec3(1.,0.,.431);
float lu(vec3 c){return dot(c,vec3(.3,.55,.15));}
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float CI(float x){${lig(C.ciel)}}
float SO(float x){${lig(C.sol)}}
vec3 nuit(float y){return mix(vec3(.118,.180,.660),vec3(.039,.063,.314),smoothstep(-.05,1.,y));}
vec3 ciel(vec2 s){float y=s.y/${H}.;vec3 c=mix(vec3(.050,.075,.36),vec3(.125,.185,.70),smoothstep(-.05,.66,y));
 c+=vec3(.42,.05,.34)*exp(-pow((y-.72)/.15,2.))*.34;
 return mix(c,mix(vec3(.052,.072,.36),vec3(.039,.063,.314),smoothstep(.72,1.,y)),smoothstep(${f1(C.hor-.05)},${f1(C.hor+.05)},y));}
float dans(vec2 q,vec4 r,float f){vec2 a=smoothstep(r.xy,r.xy+f,q)*smoothstep(r.zw,r.zw-f,q);return a.x*a.y;}
vec3 ph(vec2 q){vec3 c=texture(P,q/TI).rgb;
 vec2 dx=dFdx(q),dy=dFdy(q);
 float a=dans(q,QA,26.)*smoothstep(1.15,1.7,uCam.z);if(a>0.)c=mix(c,textureGrad(Q,(q-QA.xy)/(QA.zw-QA.xy),dx/(QA.zw-QA.xy),dy/(QA.zw-QA.xy)).rgb,a);
 float b=dans(q,QB,14.)*smoothstep(2.4,3.6,uCam.z);if(b>0.)c=mix(c,textureGrad(R,(q-QB.xy)/(QB.zw-QB.xy),dx/(QB.zw-QB.xy),dy/(QB.zw-QB.xy)).rgb,b);
 return c;}
// toute lumière chaude devient rose et magenta, la pierre devient lilas, le bleu devient celui de la marque
vec3 teinte(vec3 c,float rez,float bas){float l=lu(c),ch=max(smoothstep(-.03,.16,c.r-c.b*1.02),bas*smoothstep(.45,.7,l)*step(c.b-c.r,.22));
 l=mix(min(1.15,l*1.28),l,bas);vec3 bl=vec3(l)*vec3(.50,.66,1.55)+vec3(.005,.012,.06);bl=mix(bl,vec3(.95,.96,1.12),smoothstep(.50,.98,l)*(1.-bas));
 vec3 li=mix(vec3(.10,.06,.34),vec3(.93,.86,1.10),smoothstep(.04,.86,l))*mix(.42,1.02,smoothstep(.0,.8,l));
 vec3 ma=mix(vec3(.055,.018,.17),vec3(.46,.045,.40),smoothstep(.02,.26,l));ma=mix(ma,vec3(1.,.10,.52),smoothstep(.22,.58,l));ma=mix(ma,vec3(1.,.84,.97),smoothstep(.55,.95,l));
 vec3 r=mix(bl,mix(li,ma,rez*.88),ch);r=mix(r,c*vec3(.92,.90,1.18),.26);float ve=smoothstep(.0,.08,c.g-max(c.r*.93,c.b))*smoothstep(.93,.68,c.b/max(c.g,.001));return mix(r,vec3(.28,.91,.32)*(l*1.25+.02),ve*.85);}
vec2 SU(vec2 q){${C.signe}}
vec2 TS(vec2 s){return (vec2(${pad}.)+s*vec2(${sw-2*pad}.,${capH}.))/vec2(${sw}.,${sh}.);}
float lit(float x){${bo.map((b,i)=>`if(x<${f1(b)})return uOn[${i}];`).join('')}return uOn[7];}
vec4 TL(vec2 u,float l){return textureLod(S,u,l);}
vec3 salle(vec2 s){ // s : pixels de l'écran
 vec2 u=(s-uIn)/(uR*vec2(${W}.,${H}.));u=u*vec2(${f1(C.ic[2])}*max(.74,${W}./(${W}.+2.*uX)))*vec2(1.,${f1(H/W*C.iA)})+vec2(${f1(C.ic[0])},${f1(C.ic[1])});
 vec2 v=1.-abs(1.-mod(u,2.));
 vec3 c=textureLod(I,v,0.).rgb;if(uL>.01){float l=uL;c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785+.3;c+=textureLod(I,v+vec2(cos(a),sin(a)*1.6)*.0021*exp2(l)*(i%2==0?1.:.55),max(0.,l-1.)).rgb;}c*=.125;}
 ${C.teinteSalle||''}
 float l=lu(c);c*=1.+.10*sin(T*.9+v.x*5.)*smoothstep(.35,.9,l);
 return c;}
void main(){vec2 ps=vec2(gl_FragCoord.x/uRes.x*(${W}.+2.*uX)-uX,${H}.-gl_FragCoord.y/uRes.y*${H}.),p=uCam.xy+ps/uCam.z;vec3 c=vec3(0.);
 if(uW<1.){
 vec2 q=(p-OF-uPar)/SC;float ar=D.x*.5+D.z*.5,dw=(D.z-D.x)*.5,dedans=0.;vec2 e=q;bool pr=q.x>D.x&&q.x<D.z&&q.y>D.y&&q.y<D.w;
 if(uO>0.&&pr){float d=dw*uO;if(abs(q.x-ar)<d)dedans=1.;else e.x+=q.x<ar?d:-d;}
 if(dedans<.5){
  float so=SO(q.x),ci=CI(q.x)+1.6;vec3 b=ph(e);
  float rez=smoothstep(${f1(C.rez-14)},${f1(C.rez+14)},q.y);
  ${C.avant||''}
  c=teinte(b,rez,smoothstep(${f1(C.filet[2]-11)},${f1(C.filet[2]-3)},q.y));float l=lu(b);
  // la lumière du rez-de-chaussée respire, celle des étages passe comme un souffle
  c*=1.+(.05*sin(T*1.7+q.x*.03)+.03*sin(T*4.3+q.x*.11))*rez*step(q.y,so)*uK;
  float ba=exp(-pow((q.x-${f1(C.balai[0])}-${f1(C.balai[1])}*fract(T*.085))/70.,2.));c+=ba*smoothstep(.30,.8,l)*(1.-rez)*vec3(.55,.10,.42)*.55*uK;
  c*=mix(.55,1.,uAll);
  // un filet de citron vert sous l'enseigne
  {float z=(q.x-${f1(C.filet[0])})/${f1(C.filet[1])},t=clamp(z,-1.,1.),d=abs(q.y-(${f1(C.filet[2])}+${f1(C.filet[3])}*t*t));c+=vec3(.28,.91,.32)*(exp(-d*d*.9)*.85+exp(-d*.22)*.13)*smoothstep(1.,.93,abs(z))*uAll;}
  {float k=q.y-so;if(k>0.){float dx=(q.x-ar)/(.32*TI.x);c+=vec3(.95,.07,.50)*exp(-dx*dx*3.)*exp(-k/90.)*(.13+.30*uO)*uAll;}}
  // le ciel d'été, sans un nuage
  float cl=smoothstep(2.,-2.,q.y-ci);vec3 cs=ciel(ps);
  {vec2 z=(p-uPar*.3)/13.;vec2 i=floor(z);float h=h1(i);vec2 f=fract(z)-.5-.36*(vec2(h1(i+3.7),h1(i+9.1))-.5)*2.;float r=length(f)*13.;if(h>.955){float br=(h-.955)/.045;cs+=vec3(.82,.88,1.)*exp(-r*r*(3.2-1.4*br))*(.40+.70*br*br)*(.72+.28*sin(T*(.7+h1(i+1.3)*1.5)+h*90.)*uK)*smoothstep(${f1(H*.62)},${f1(H*.05)},ps.y);}}
  c=mix(c,cs,cl);
  vec2 s0=SU(q),s=TS(s0);
  // la lueur de l'enseigne sur le bandeau et la pierre
  {vec2 hs=clamp(s,vec2(0.),vec2(1.));float m=TL(hs,5.).r*.55+TL(hs,6.).r*.45,di=length((s-hs)*vec2(${f1(sw/sh)},1.));float on=lit(hs.x);vec3 k=hs.x>${f1(bo[3])}&&hs.x<${f1(bo[4])}?MAG*1.5:vec3(.44,.52,1.05);c+=k*m*on*exp(-di*5.)*(.40+l*.7)*.62*(1.-cl);}
  if(s.x>-.02&&s.x<1.02&&s.y>-.15&&s.y<1.25){vec2 dq=${C.epais};float ep=0.;for(int i=1;i<=7;i++)ep=max(ep,TL(TS(SU(q-dq*float(i)/7.)),max(0.,log2(${f1(sw/(C.larg*C.sc))}/(uCam.z*uRes.y/${H}.)))).r);
   float on=lit(s.x);bool pt=s.x>${f1(bo[3])}&&s.x<${f1(bo[4])};vec3 k=pt?MAG:vec3(.93,.95,1.);c=mix(c,vec3(.012,.018,.09)+k*k*.30*on*vec3(.5,.6,1.),ep);
   vec4 m=TL(s,max(0.,log2(${f1(sw/(C.larg*C.sc))}/(uCam.z*uRes.y/${H}.))));vec3 of=vec3(.10,.13,.30)+.10*m.g,on2=mix(vec3(.97,.975,1.04),vec3(1.2),m.g);if(pt)on2=vec3(1.,.0,.431)+m.g*vec3(0,.10,.06);c=mix(c,mix(of,on2,on),m.r);}
  if(pr&&uO>0.){float d=abs(abs(q.x-ar)-dw*uO);c+=vec3(1.,.35,.70)*exp(-d*d*.35)*.30*uO;}
  // on se fond dans la nuit sur les bords
  float fa=${C.fondu};c=mix(mix(ciel(ps),cs,cl),c,fa);
  // Livia : son ombre et sa lueur au sol
  {vec2 z=vec2(p.x-uLv.x,(p.y-uLv.y)*3.1)/uLv.z;float r=dot(z,z);c+=MAG*.30*exp(-r*1.7)*uAll*smoothstep(-8.,30.,p.y-uLv.y+30.);c*=1.-.55*exp(-r*34.);}
  ${C.devant||''}
 }else c=salle(ps);
 }else c=salle(ps);
 c=mix(c,mix(vec3(lu(c))*vec3(.30,.36,1.)*.55+nuit(ps.y/${H}.)*.70,nuit(ps.y/${H}.),smoothstep(.25,1.,uN)),smoothstep(0.,.62,uN));
 c+=(h1(ps+fract(T))-.5)*.010;o=vec4(c,1);}`;
const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,35713))throw Error(gl.getShaderInfoLog(x));return x},pg=gl.createProgram();
gl.attachShader(pg,S(35633,'#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));gl.attachShader(pg,S(35632,FS));gl.bindAttribLocation(pg,0,'a');gl.linkProgram(pg);if(!gl.getProgramParameter(pg,35714))throw Error(gl.getProgramInfoLog(pg));gl.useProgram(pg);
gl.bindBuffer(34962,gl.createBuffer());gl.bufferData(34962,new Float32Array([-1,-1,3,-1,-1,3]),35044);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,5126,false,0,0);
const u={},U=n=>u[n]??(u[n]=gl.getUniformLocation(pg,n)),an=gl.getExtension('EXT_texture_filter_anisotropic');
const tex=(i,n,src)=>{const t=gl.createTexture();gl.activeTexture(33984+i);gl.bindTexture(3553,t);gl.texImage2D(3553,0,6408,6408,5121,src);gl.texParameteri(3553,10240,9729);gl.texParameteri(3553,10241,9987);gl.texParameteri(3553,10242,33071);gl.texParameteri(3553,10243,33071);if(an)gl.texParameteri(3553,34046,4);gl.generateMipmap(3553);gl.uniform1i(U(n),i)};
const img=async(i,n,el)=>{await el.decode();let b=el;try{b=await createImageBitmap(el)}catch{}tex(i,n,b);b.close?.()};
{const c=document.createElement('canvas'),d=document.createElement('canvas');c.width=d.width=sw;c.height=d.height=sh;const g=c.getContext('2d'),k=d.getContext('2d'),let_=(x,f)=>{x.font=fs+'px Bebas';x.textBaseline='alphabetic';lettres.forEach(([t,px])=>{if(t==='•'){x.beginPath();x.arc(px+ray,pad+capH*.55,ray,0,7);x[f]()}else x[f+'Text'](t,px,pad+capH)})};
 g.fillStyle='#f00';let_(g,'fill');k.lineJoin='round';const lw=capH*.15;k.strokeStyle='#0f0';k.lineWidth=lw;let_(k,'stroke');k.globalCompositeOperation='destination-out';k.lineWidth=lw*.52;let_(k,'stroke');k.globalCompositeOperation='destination-in';k.drawImage(c,0,0);g.globalCompositeOperation='lighter';g.filter='blur(1.5px)';g.drawImage(d,0,0);tex(4,'S',c)}
await 0;const V=C.vide();for(const[i,n]of[[1,'Q'],[2,'R'],[3,'I']])tex(i,n,V);
await img(0,'P',C.im[0]);Decor();C.im.slice(1).forEach(e=>pose(e));
const reste=Promise.all([img(1,'Q',C.im[1]),img(2,'R',C.im[2]),img(3,'I',C.im[3])]).catch(e=>console.log(e));
let ech=Math.min((devicePixelRatio||1)*Math.max(1,window.Page.e),2);const max=ech;let nb=0,som=0,bon=0;const taille=()=>{cv.width=Math.round((W+2*BORD)*ech);cv.height=Math.round(H*ech);gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U('uRes'),cv.width,cv.height);gl.uniform1f(U('uX'),BORD)};taille();addEventListener('resize',()=>{taille();image0=1});
reste.then(()=>Suite());
return{reste,get ech(){return ech},
 mesure(dt){if(dt>.2)return;nb++;som+=dt;if(nb<40)return;const m=som/nb;nb=som=0;if(m>.024&&ech>1.2){ech=Math.max(1.2,ech*.84);taille();bon=0}else if(m<.0175&&ech<max&&++bon>5){ech=Math.min(max,ech*1.12);bon=0;taille()}},
 dessine(s){gl.uniform3f(U('uCam'),...s.cam);gl.uniform2f(U('uPar'),...s.par);gl.uniform2f(U('uIn'),...s.in);gl.uniform1f(U('uR'),s.r);gl.uniform1f(U('T'),s.T);gl.uniform1f(U('uO'),s.o);gl.uniform1f(U('uN'),s.n);gl.uniform1f(U('uW'),s.w);gl.uniform1f(U('uL'),s.flou);gl.uniform1f(U('uAll'),s.all);gl.uniform1f(U('uK'),s.calme?0:1);gl.uniform1fv(U('uOn'),s.on);gl.uniform3f(U('uLv'),...s.lv);gl.drawArrays(4,0,3)}}}

// la page s'agrandit d'un bloc (transform sur body) : les mesures et les gestes sont rendus dans les unités du dessin
let BORD=window.Page.x,VH=window.Page.vh;
{const g=Element.prototype.getBoundingClientRect,q=window.Page;Element.prototype.getBoundingClientRect=function(){const r=g.call(this);return new DOMRect((r.x-q.px)/q.e,(r.y-q.py)/q.e,r.width/q.e,r.height/q.e)};
 for(const[k,o]of[['clientX','px'],['clientY','py']]){const d=Object.getOwnPropertyDescriptor(MouseEvent.prototype,k).get;Object.defineProperty(MouseEvent.prototype,k,{configurable:true,get(){return(d.call(this)-q[o])/q.e}})}}
const LIV0=CFG.livia.map(l=>({...l})),hauteur=()=>{BORD=window.Page.x;VH=window.Page.vh;if(!TEL)return;const c=VH<846;Object.assign(CFG.livia[0],c?{y:VH-78,w:84}:LIV0[0]);Object.assign(CFG.livia[1],c?{y:VH-84,w:VH<760?62:92}:LIV0[1])};hauteur();addEventListener('page105',hauteur);
const $=i=>document.getElementById(i),calme=matchMedia('(prefers-reduced-motion:reduce)').matches,DEF=$('def'),Scenes={};
const lis=x=>x<=0?0:x>=1?1:x*x*(3-2*x),bor=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),mx=(a,b,t)=>a+(b-a)*t;
let animS=null,touchee=false,image0=0;const Decor=()=>Monte.decor();
let suivi=0;const Suite=()=>{if(suivi++)return;const T=pose(document.getElementById('vue'),'.tb img[data-i]');Promise.allSettled(T.map(i=>i.decode())).then(()=>pose(document.getElementById('vue'),'.ca img[data-i],#plan img[data-i]'))};
function vers(y,ms=1500){cancelAnimationFrame(animS);const a=DEF.scrollTop,z=y,t=performance.now();if(calme){DEF.scrollTop=z;return}const f=n=>{const k=Math.min(1,(n-t)/ms);DEF.scrollTop=a+(z-a)*(k*k*(3-2*k));if(k<1)animS=requestAnimationFrame(f)};animS=requestAnimationFrame(f)}
for(const e of['wheel','touchstart','keydown'])DEF.addEventListener(e,()=>{cancelAnimationFrame(animS);touchee=true},{passive:true});
Scenes.vi=function(SEC,requestAnimationFrame,addEventListener){
const G=au({w:1280,h:800,R:[452,64,764,508],port:215,sol:228,corps:96,large:322,haut:158,x:88,base:238,b14:101,net:1},
 {w:393,h:852,R:[16,240,361,236],port:135,sol:316,corps:62,large:350,haut:490,x:20,base:542,b14:93,glisse:1,suit:b=>$('r').scrollTo({left:b.offsetLeft-156,behavior:calme?'auto':'smooth'})});let RB=au(.625,1),lent=0,nIm=0,sIm=0,avant=9;
const $=i=>document.getElementById('vi-'+i),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ville, puis ses lieux : nom, précision, photo, ambiance (0 néon, 1 bougie, 2 crépuscule, 3 phare, 4 guirlande, 5 eau), cadrage x y, vignette
const V=VILLES.map(([k,n,s])=>[tr(n),s.map(([l,m],i)=>[l,tr(m),U(`ville-${k}-${i+1}`),k=='berlin'&&!i?0:2,.5,.5,U(`mini-${k}-${i+1}`)]),k]);
const N=V.length,[RX,RY,W,H]=G.R,EC={blanc:[1,1,1],magenta:[1,0,.431]},DUR=.32;
const F=V.flatMap((v,i)=>v[1].map((l,j)=>({v:i,j,l,im:Object.assign(new Image,{decoding:'async'}),e2:1})));
$('r').innerHTML=V.map(v=>`<button type="button" aria-label="${v[0]}"><i><img src="${U('rond-'+v[2])}" alt=""></i><b class="t">${v[0]}</b></button>`).join('');const BT=[...$('r').children];
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}',HA=`precision highp float;
float H(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}
uniform float t,amb,m,e;uniform vec3 ec;
float M(vec2 c){ // la vie propre à chaque ville
 if(amb<.5)return 1.+.42*sin(t*1.7+c.x*7.+c.y*3.)+.10*step(.93,N(vec2(t*9.,floor(c.x*3.))));
 if(amb<1.5)return .72+.62*N(vec2(t*4.2+c.x*5.,c.y*4.));
 if(amb<2.5)return .94+.24*sin(t*.55+c.x*2.4);
 if(amb<3.5)return .88+.16*sin(t*.7);
 if(amb<4.5)return .66+.8*pow(N(vec2(t*2.1+c.x*19.,c.y*13.)),1.4);
 return .84+.34*sin(t*.9+c.x*5.-c.y*4.);}`;
// la photo : l'image d'avant (av), la nouvelle (p), la lumière part du doigt (to). Jamais de noir : on ne fait qu'ajouter
const FP=HA+`uniform sampler2D p,av;uniform vec4 cad;uniform vec2 pt,to;uniform float pp,z,seul;uniform vec2 r;
void main(){vec2 g=gl_FragCoord.xy/r,u=vec2(g.x,1.-g.y);vec2 q=(u-.5)*z+.5+(pt-.5)*.012;vec3 c=texture2D(p,cad.xy+q*cad.zw).rgb;
float L=max(c.r,max(c.g,c.b));vec2 as=vec2(r.x/r.y,1.);vec2 d=(u-pt)*as;float h=exp(-dot(d,d)*13.)*pp;
c*=mix(1.,M(u),smoothstep(.45,.95,L)*.3)*(1.+h*.34);
if(m<1.){float R=length((u-to)*as)/length(as);float k=smoothstep(0.,1.,clamp(m*1.9-R*.9,0.,1.));vec3 a=texture2D(av,g).rgb;
 float o=exp(-pow((R-m*1.15)*3.6,2.)),f=e*(.20+.62*o),w=e*(1.+1.4*o);vec3 x=mix(a*(1.+w*seul),c*(1.+w),k);c=1.-(1.-min(x,1.))*(1.-ec*f);}
gl_FragColor=vec4(c,1.);}`;
const FG=HA+`uniform sampler2D q,q0,o;uniform vec3 lu[40];uniform vec2 pt,src;uniform float pp,dpx,hc,ph,bx;const vec4 R=vec4(${G.R.map(v=>v.toFixed(1)).join()});
float occ(vec2 x){return texture2D(o,x/vec2(${G.w}.,${G.h}.)).r;}
vec3 sol(vec2 v){return mix(texture2D(q0,v).rgb,texture2D(q,v).rgb,m);}
void main(){vec2 x=vec2(gl_FragCoord.x,hc-gl_FragCoord.y)*dpx-vec2(bx,0.);float gr=H(gl_FragCoord.xy+fract(t));
vec3 l=vec3(0.);
for(int i=0;i<40;i++){vec2 c=(vec2(mod(float(i),8.),floor(float(i)/8.))+.5)/vec2(8.,5.);vec2 dd=(x-(R.xy+c*R.zw))/${G.port.toFixed(1)};float f=1./(1.+dot(dd,dd));l+=lu[i]*f*f;}
l*=.34;
vec2 dir=src-x;float dist=length(dir);dir/=dist;float a=0.;for(int i=0;i<22;i++){float e=(float(i)+gr)*10.2+3.;if(e>dist)break;a+=occ(x+dir*e)*(1.-e/235.);}
float ici=occ(x);float om=1.-.80*(1.-exp(-a*.55))*(1.-ici);
if(amb>4.5){float w=sin(x.x*.021+t*1.1+3.*sin(x.y*.013-t*.5))*sin(x.y*.026-t*.8+2.*sin(x.x*.011+t*.4));l*=1.+.75*pow(abs(w),2.);}
if(ph>.01){vec2 e=x-R.xy-R.zw*vec2(.63,.22);float an=atan(e.y,e.x),b=mod(an-t*.85+3.14159,6.28318)-3.14159,b2=mod(an-t*.85,6.28318)-3.14159;float w=exp(-b*b*46.)+exp(-b2*b2*46.);l+=vec3(.50,.62,1.)*w*.62*ph*exp(-length(e)/900.);}
vec3 b=vec3(.030,.050,.255)*(1.15-.45*x.y/${G.h}.);
// l'éclat déborde de la photo sur toute la page
vec2 bd=max(max(R.xy-x,x-R.xy-R.zw),0.);l+=ec*e*(.10+.62*exp(-length(bd)/${(G.port*.9).toFixed(1)}));
vec3 c=b+l*om*(vec3(.62,.62,.78));
float y=x.y-R.y-R.w;if(y>0.){float k=y/${G.sol}.;float on=sin(y*.55-t*2.2+4.*N(vec2(x.x*.01,y*.05)))*(1.5+13.*k)+(N(vec2(x.x*.035,y*.22+t*.5))-.5)*34.*k;
 vec2 v=vec2((x.x+on-R.x)/R.z,1.-pow(k,.9)*.92-.01);float bo=smoothstep(-.05-.12*k,.03,v.x)*smoothstep(1.05+.12*k,.97,v.x);
 vec3 f=sol(v)*.5+sol(v+vec2(.012,0.))*.25+sol(v-vec2(.012,0.))*.25;f+=ec*e*.5;
 float fl=.45+.75*N(vec2(x.x*.008,y*.03+3.));c+=f*bo*fl*exp(-k*1.55)*.42*M(v)*mix(1.,om,.6)*smoothstep(0.,7.,y);}
c=1.-exp(-c*1.32);c+=(gr-.5)/160.;gl_FragColor=vec4(c,1.);}`;
function prog(cv,fs){const g=cv.getContext('webgl',{antialias:false});if(!g)return null;const p=g.createProgram();[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]].forEach(([k,s])=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.log(g.getShaderInfoLog(o));g.attachShader(p,o)});g.linkProgram(p);g.useProgram(p);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);const c={};return{g,u:n=>c[n]??(c[n]=g.getUniformLocation(p,n))}}
{const p=$('ph'),g=$('pg');[p.width,p.height]=au([1528,1016],[722,472]);[g.width,g.height]=au([800,500],[393,852])}
const A=prog($('ph'),FP),B=prog($('pg'),FG),plan2=A?null:$('ph').getContext('2d'); // sans WebGL : la photo, simplement
const faite=(g,t)=>{g.bindTexture(g.TEXTURE_2D,t);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(q=>g.texParameteri(g.TEXTURE_2D,...q))};
const neuve=(g,src)=>{const t=g.createTexture();faite(g,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);return t};
const met=(o,n,t,nom)=>{const g=o.g;g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(o.u(nom),n)};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const oc=cv(G.w/2|0,G.h/2|0),ox=oc.getContext('2d'),mq=cv(140,93),mq0=cv(140,93),qx=mq.getContext('2d'),q0x=mq0.getContext('2d');
let tAv,tO,tQ,tQ0;if(A){tAv=neuve(A.g,cv(2,2));met(A,1,tAv,'av')}if(B){tO=neuve(B.g,oc);tQ=neuve(B.g,mq);tQ0=neuve(B.g,mq0)}
// tout est calculé d'avance : au toucher, plus rien à attendre
function prete(f){for(let k=0;k<2;k++)etape(f,k);return f}
const fini=(f,k)=>{f['e'+k]=1;f.ok=f.e0&&f.e1&&f.e2};
function etape(f,k,bm){if(f['e'+k])return;fini(f,k);const m=f.im,w=m.naturalWidth,h=m.naturalHeight,s=Math.max(W/w,H/h),cw=W/s/w,ch=H/s/h;
 if(k==1){if(A){A.g.activeTexture(A.g.TEXTURE3);f.t=neuve(A.g,bm||m)}return}
 f.cad=[(1-cw)*f.l[4],(1-ch)*f.l[5],cw,ch];
 const pe=cv(24,16),px=pe.getContext('2d',{willReadFrequently:true});f.mo=cv(140,93);
 [[px,24,16],[f.mo.getContext('2d'),140,93]].forEach(([c,a,b])=>{c.imageSmoothingQuality='high';c.drawImage(bm||m,f.cad[0]*w,f.cad[1]*h,cw*w,ch*h,0,0,a,b)});
 const d=px.getImageData(0,0,24,16).data,pts=[];for(let j=0;j<384;j++){const r=d[j*4],g=d[j*4+1],b=d[j*4+2],M=Math.max(r,g,b);pts.push({x:(j%24+.5)/24,y:((j/24|0)+.5)/16,v:M+(M-Math.min(r,g,b))*1.3})}
 f.LC=[];for(let j=0;j<5;j++)for(let i=0;i<8;i++){let r=0,g=0,b=0,n=0;for(let y=Math.floor(j*3.2);y<Math.min(16,j*3.2+3.2);y++)for(let x=i*3;x<i*3+3;x++){const q=(y*24+x)*4;r+=d[q];g+=d[q+1];b+=d[q+2];n+=255}r/=n;g/=n;b/=n;const M=Math.max(r,g,b),m=Math.min(r,g,b)*.86,F=(.3+1.75*M)*(1+.5*(M-Math.min(r,g,b)));let S=Math.max(0,Math.min(1,(1.7-(1-M))/.5));f.LC.push([(r-m)*F*S,(g-m)*F*S,(b-m)*F*S])}
 pts.sort((a,b)=>b.v-a.v);f.chaud=[];for(const p of pts){if(f.chaud.every(c=>Math.hypot(c.x-p.x,c.y-p.y)>.24))f.chaud.push(p);if(f.chaud.length>4)break}
 f.L=(x,y)=>{let r=0,g=0,b=0,n=0;for(let a=-2;a<3;a++)for(let e=-2;e<3;e++){const X=x+a,Y=y+e;if(X<0||Y<0||X>23||Y>15)continue;const j=(Y*24+X)*4;r+=d[j];g+=d[j+1];b+=d[j+2];n++}const m=Math.max(r,g,b)||1,q=.35;return[r,g,b].map(v=>Math.round(255*Math.pow(v/m,1.6)*(1-q)+255*q))};}
let cur=null,m=1,te=9,ecl='magenta',fort=1,veut=null,T=0,last=0,tv=0,P={x:.3,y:.3},Q={x:.3,y:.3},to={x:.5,y:.5},pp=0,libre=0,z=.985,ph=0,LA=[],LC=[],vus=0,dern=-9;
const LU=new Float32Array(120);
function poser(f){prete(f);const i=f.v,n=V[i][1].length;cur=f;vus++;
 if(A)met(A,0,f.t,'p');else if(plan2){const c=$('ph'),w=f.im.naturalWidth,h=f.im.naturalHeight;plan2.drawImage(f.im,f.cad[0]*w,f.cad[1]*h,f.cad[2]*w,f.cad[3]*h,0,0,c.width,c.height)}qx.drawImage(f.mo,0,0);
 if(B){const g=B.g;g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tQ);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,mq);g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,tQ0);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,mq0);met(B,1,tQ,'q');met(B,3,tQ0,'q0')}
 const TV=nomme(f);menu(f);F.forEach(q=>{if(q.j&&q.v!=f.v&&q.t){A.g.deleteTexture(q.t);q.t=null;q.e1=0;q.ok=false}});const v=$('v');
 v.style.textShadow=`5px 0 26px rgba(${f.L(1,9)},.28)`;
 BT.forEach((b,j)=>{b.classList.toggle('on',j==i);const c=f.L(Math.max(0,Math.min(23,Math.round((b.getBoundingClientRect().left-SEC.getBoundingClientRect().left+40-RX)/W*23))),14);b.firstChild.style.boxShadow=j!=i?`0 0 0 2px rgba(${c},.8),0 -7px 22px rgba(${c},.5)`:''});
 ombre(TV);if(G.suit)G.suit(BT[i]);tv=0}
// le nom de la ville, à la taille de la colonne
function nomme(f){const v=$('v'),n=V[f.v][0];if(v.dataset.n!=n){v.dataset.n=n;v.textContent=n}v.style.fontSize=G.corps+'px';const TV=Math.min(G.corps,G.corps*G.large/v.offsetWidth);v.style.fontSize=TV+'px';v.style.top=G.haut+(G.corps-TV)*.86+'px';return TV}
// le menu : les cinq lieux de la ville, tout de suite
function menu(f){const M=$('me');if(M.dataset.v!=f.v){M.dataset.v=f.v;M.innerHTML=V[f.v][1].map((l,j)=>`<button type="button" style="--d:${j*45}ms"><img src="${l[6]}" alt=""><b>${l[0].replace(/ x The Social Hub| – Maison.*/,'')}</b><small>${l[1]}</small></button>`).join('');
  (async()=>{for(const q of F)if(q.v==f.v&&(att||cur).v==f.v)await prep(charge(q))})()}
 [...M.children].forEach((b,j)=>{b.classList.toggle('on',j==f.j);b.setAttribute('aria-pressed',j==f.j)})}
function ombre(TV){if(!B)return;ox.setTransform(1,0,0,1,0,0);ox.fillStyle='#000';ox.fillRect(0,0,9999,9999);ox.scale(.5,.5);ox.fillStyle='#fff';ox.textBaseline='alphabetic';
 const w=(e,s,x,b)=>{ox.font=s+'px Bebas';ox.fillText(e.toUpperCase(),x,b)};w(V[cur.v][0],TV,G.x,G.base);w('14 '+tr('villes'),40,G.x,G.b14);
 BT.forEach((b,j)=>{const r=b.firstChild.getBoundingClientRect(),z=SEC.getBoundingClientRect();ox.beginPath();ox.arc(r.left-z.left+r.width/2,r.top-z.top+r.height/2,31,0,7);ox.fill()});
 const q=B.g;q.activeTexture(q.TEXTURE2);q.bindTexture(q.TEXTURE_2D,tO);q.texImage2D(q.TEXTURE_2D,0,q.RGBA,q.RGBA,q.UNSIGNED_BYTE,oc);met(B,2,tO,'o')}
const nb=(x)=>{const i=Math.floor(x),f=x-i,h=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)},u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u};
function vieM(x,y,a,t){return a<1?1+.42*Math.sin(t*1.7+x*7+y*3)+.12*(nb(t*9+Math.floor(x*3)*50)>.9):a<2?.62+.76*nb(t*4.2+x*31+y*57):a<3?.94+.24*Math.sin(t*.55+x*2.4):a<4?.88+.16*Math.sin(t*.7):a<5?.6+.9*Math.pow(nb(t*2.1+x*190+y*77),1.4):.84+.34*Math.sin(t*.9+x*5-y*4)}
const lisse=v=>v*v*(3-2*v);
function lumieres(e){const k=lisse(m);for(let i=0;i<40;i++){const x=(i%8+.5)/8,y=((i/8|0)+.5)/5,d=((x-P.x)*1.5)**2+(y-P.y)**2,w=((1-.42*pp)+pp*3.4*Math.exp(-d*15))*vieM(x,y,cur.l[3],calme?1:T);for(let j=0;j<3;j++){const v=cur.LC[i][j]*w;LC[i*3+j]=LA.length?LA[i*3+j]*(1-k)+v*k:v;LU[i*3+j]=LC[i*3+j]*(1+e*.9)}}B.g.uniform3fv(B.u('lu'),LU)}
// v : ville, j : lieu. La photo répond à l'image suivante.
const souffle=()=>new Promise(o=>window.requestAnimationFrame(()=>setTimeout(o,0)));
async function prep(f){if(f.ok)return;let b=null;try{await f.im.decode();b=await createImageBitmap(f.im)}catch{if(!f.im.naturalWidth)return}for(const k of[1,0]){if(f['e'+k])continue;await souffle();etape(f,k,b)}b&&b.close()}
let att=null;const charge=f=>{if(!f.im.src)f.im.src=f.l[2];return f};
function va(v,j=0,x=.5,y=.5){v=(v+N)%N;const f=F.find(f=>f.v==v&&f.j==j);if(f==cur&&!veut)return;att=f;charge(f);if(!f.im.complete||!f.im.naturalWidth){if(cur){nomme(f);menu(f);BT.forEach((b,i)=>b.classList.toggle('on',i==v))}f.im.addEventListener('load',()=>{if(att==f)va(v,j,x,y)},{once:true});return}veut=f;to={x,y}}
function dessine(e){const an=cur.l[3],M=lisse(m);
 if(A){const g=A.g,c=$('ph');g.uniform2f(A.u('r'),c.width,c.height);g.uniform4f(A.u('cad'),...cur.cad);g.uniform2f(A.u('pt'),P.x,P.y);g.uniform2f(A.u('to'),to.x,to.y);g.uniform1f(A.u('pp'),pp);g.uniform1f(A.u('z'),z);g.uniform1f(A.u('t'),calme?1:T);g.uniform1f(A.u('seul'),fort<1?0:1);g.uniform1f(A.u('m'),m);g.uniform1f(A.u('e'),e);g.uniform3f(A.u('ec'),...EC[ecl]);g.uniform1f(A.u('amb'),an);g.drawArrays(g.TRIANGLES,0,3)}
 if(B){const g=B.g,c=$('pg');lumieres(e);const lw=Math.round((G.w+2*BORD)*RB);if(c.width!=lw){c.width=lw;g.viewport(0,0,lw,c.height)}g.uniform1f(B.u('dpx'),1/RB);g.uniform1f(B.u('bx'),BORD);g.uniform1f(B.u('hc'),c.height);g.uniform2f(B.u('pt'),P.x,P.y);g.uniform2f(B.u('src'),RX+P.x*W,RY+P.y*H);g.uniform1f(B.u('pp'),pp);g.uniform1f(B.u('t'),calme?1:T);g.uniform1f(B.u('m'),M);g.uniform1f(B.u('e'),e);g.uniform1f(B.u('ph'),ph);g.uniform3f(B.u('ec'),...EC[ecl]);g.uniform1f(B.u('amb'),an);g.drawArrays(g.TRIANGLES,0,3)}}
// appareil lent : le fond, flou par nature, est calculé moins finement
function allege(dt){if(dt>.2)return;nIm++;sIm+=dt;if(nIm<24)return;const q=sIm/nIm;nIm=sIm=0;if(q>.024&&lent<4&&q<avant*.93){avant=q;lent++;RB*=.72;$('pg').height=Math.round(G.h*RB);$('pg').width=1}}
const eclat=()=>calme?0:.12*fort*(te<.035?.55+.45*te/.035:Math.pow(Math.max(0,1-(te-.035)/(DUR-.035)),1.5));
function f(ms){requestAnimationFrame(f);ms/=1000;const dt=Math.min(.3,ms-last||.016);last=ms;T+=dt;tv+=dt;allege(dt);
 if(veut){const g=A&&A.g;dessine(eclat()); // on garde ce qui est à l'écran à cet instant, même en plein fondu
  if(g){g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,tAv);g.copyTexImage2D(g.TEXTURE_2D,0,g.RGB,0,0,$('ph').width,$('ph').height,0);g.uniform1i(A.u('av'),1)}
  q0x.globalAlpha=lisse(m);q0x.drawImage(mq,0,0);LA=LC.slice();fort=T-dern<.36?.35:1;dern=T;poser(veut);veut=null;m=0;te=0;z=.962;
  if(!calme){const c=ecl=='blanc'?'255,255,255':'255,0,110';[$('v')].forEach(x=>x.animate([{textShadow:`0 0 10px rgba(${c},.25),0 0 30px rgba(${c},.22)`},{textShadow:`0 0 1px rgba(${c},0),0 0 34px rgba(${c},0)`}],{duration:320,easing:'ease-out'}))}}
 else{m=Math.min(1,m+dt/(DUR*.85));te+=dt}
 ph+=((cur.l[3]==3?1:0)-ph)*Math.min(1,dt*6);
 const lib=ms*1000-libre>14000||!libre;if(lib&&!calme){Q=cur.chaud[Math.floor(tv/1.5)%cur.chaud.length];pp+=(.85-pp)*Math.min(1,dt*2);if(tv>3.6){const n=V[cur.v][1].length;cur.j<n-1?va(cur.v,cur.j+1,Q.x,Q.y):va(cur.v+1,0,Q.x,Q.y)}}
 const s=Math.min(1,dt*(lib?2.2:9));P.x+=(Q.x-P.x)*s;P.y+=(Q.y-P.y)*s;z+=(.985-z)*Math.min(1,dt*.5);dessine(eclat())}
const touche=()=>{libre=performance.now()||1;$('in').style.opacity=0},autre=(x,y)=>va(cur.v,((veut||cur).j+1)%V[cur.v][1].length,x,y);
const pos=v=>{const b=$('ph').getBoundingClientRect();return{x:(v.clientX-b.left)/W,y:(v.clientY-b.top)/H}};let dx=null;
$('ph').onpointermove=v=>{touche();Q=pos(v);pp=1};$('ph').onpointerdown=v=>{touche();Q=pos(v);pp=1;dx=[v.clientX,v.clientY,performance.now()];$('ph').setPointerCapture(v.pointerId)};
$('ph').onpointerup=v=>{if(!dx)return;const d=v.clientX-dx[0],h=v.clientY-dx[1],n=(veut||cur).v,p=pos(v);if(Math.abs(d)<8&&Math.abs(h)<8)autre(p.x,p.y);else if(G.glisse&&Math.abs(d)>60&&performance.now()-dx[2]<350)va(n+(d<0?1:-1),0,p.x,p.y);dx=null};$('ph').onpointercancel=()=>dx=null;
BT.forEach((b,i)=>{const g=()=>{touche();const r=b.getBoundingClientRect(),z0=SEC.getBoundingClientRect().left;const c=(veut||cur);i==c.v&&V[i][1].length>1?autre():va(i,0,Math.max(0,Math.min(1,(r.left-z0+40-RX)/W)),1)};if(G.net)b.onpointerdown=g;b.onclick=v=>{if(!G.net||!v.detail)g()}});
$('me').onclick=v=>{const b=v.target.closest('button');if(!b)return;touche();va((veut||cur).v,[...$('me').children].indexOf(b),0,.5)};
addEventListener('keydown',v=>{if(v.key=='ArrowRight'||v.key=='ArrowLeft'){touche();va((veut||cur).v+(v.key=='ArrowRight'?1:-1))}});
if(calme)pp=.6;
// la première ville tout de suite ; les photos des autres n'arrivent que lorsqu'on les demande
charge(F[0]);Promise.all([document.fonts.load('104px Bebas'),F[0].im.decode()]).then(async()=>{for(const k of[1,0]){etape(F[0],k);await souffle()}poser(F[0]);m=1;requestAnimationFrame(f)}).catch(()=>{});
};
// la carte de nuit et ses lieux arrivent dans un fichier à part, quand on approche de la section
Scenes.pa=(R,raf,ecoute)=>{const s=document.createElement('script');s.src=BASE+'js/nuit.js?v=1';s.onload=()=>window.Nuit(R,raf,ecoute,{TEL,W,H,tr,LG,calme,au,tient});document.head.append(s)};
Scenes.ap=(R,raf)=>{const c=[...R.querySelectorAll('.cad')],n=[...R.querySelectorAll('.noms li')],t=R.querySelector('.tl'),ch=[...R.querySelectorAll('.chf b')];const co=R.querySelector('.cop img'),bu=R.querySelector('.cop p');let y=0,cur=-1,T=0,last=0,cp=calme?1:0;const D=CFG.app,fmt=v=>tr(String(v).replace(/(\d)(\d{3})$/,'$1 $2'));
 const suiv=()=>vers(R.offsetTop+D*((cur+1)%5+.5)/5,500);t.addEventListener('click',suiv);t.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();suiv()}});
 n.forEach((b,i)=>b.addEventListener('click',()=>vers(R.offsetTop+D*(i+.5)/5,500)));
 const f=m=>{raf(f);m/=1000;const dt=Math.min(.3,m-last||.016);last=m;T+=dt;const u=Math.max(0,Math.min(4.999,(DEF.scrollTop-R.offsetTop)/D*5)),k=Math.floor(u);if(k!==cur){cur=k;n.forEach((b,i)=>b.classList.toggle('on',i===k));bu.textContent=tr(n[k].dataset.b);t.setAttribute('aria-label',`${tr('Écran suivant')} (${n[k].querySelector('b').textContent})`);if(!calme&&T>.1){co.animate([{transform:'none'},{transform:'translateY(-26px) rotate(-7deg)',easing:'ease-in'},{transform:'none'}],{duration:430,easing:'ease-out'});bu.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260})}}
  y=calme?k:y+(k-y)*(1-Math.exp(-dt*9));c.forEach((e,i)=>{const q=i-y;e.style.visibility=Math.abs(q)<.995?'visible':'hidden';e.style.transform=q>0?`translate3d(0,${(q*101).toFixed(2)}%,0)`:`translate3d(0,${(q*22).toFixed(2)}%,0) scale(${(1+q*.06).toFixed(4)})`;e.style.opacity=q>0?1:1+q*.75;e.style.zIndex=i});
  if(!calme)t.style.transform=`rotateY(${(-9+u/5*16+Math.sin(T*.8)*1.2).toFixed(2)}deg) rotateX(${(2-u*.6).toFixed(2)}deg)`;
  if(cp<1){cp=Math.min(1,cp+dt/1.1);const z=1-Math.pow(1-cp,4);ch.forEach(b=>b.textContent=fmt(Math.round(b.dataset.v*z)))}};raf(f)};

// chaque section ne s'allume que lorsqu'elle est à l'écran, et s'arrête quand elle en sort
const etatS={};document.querySelectorAll('[data-sc]').forEach(R=>{const k=R.dataset.sc,o=etatS[k]={vis:false,cb:null,parti:false};
 const raf=f=>o.vis?requestAnimationFrame(f):(o.cb=f,0),ecoute=(t,f,op)=>window.addEventListener(t,e=>{if(o.vis)f(e)},op);
 new IntersectionObserver((E,ob)=>{if(!E[0].isIntersecting)return;ob.disconnect();pose(R);Scenes[k]&&Scenes[k](R,raf,ecoute)},{root:DEF,rootMargin:'70% 0px'}).observe(R);
 new IntersectionObserver(E=>{const e=E[0],v=o.parti?e.isIntersecting:e.isIntersecting&&e.intersectionRect.height>H*.22;if(v){o.parti=true;R.classList.add('vu')}if(v===o.vis)return;o.vis=v;if(v&&o.cb){const c=o.cb;o.cb=null;requestAnimationFrame(c)}},{root:DEF,threshold:[0,.05,.12,.2,.3,.45]}).observe(R)});
// ---------- un tableau s'agrandit depuis sa place, on lit le lieu, il y retourne exactement
const Zoom=(()=>{const z=$('zo'),ph=$('zp'),inf=$('zi'),A=[...document.querySelectorAll('.tb')],im=[...ph.querySelectorAll('img')],o={ouvert:false};let n=0,v=0,anim=null,occupe=false;
 const EZ='cubic-bezier(.22,.8,.2,1)',R=()=>{const q=A[n].querySelector('span').getBoundingClientRect(),b=ZP,s=q.height/b[3],i=(b[2]-q.width/s)/2;return{transform:`translate3d(${q.left+q.width/2-s*b[2]/2-b[0]}px,${q.top-b[1]}px,0) scale(${s})`,clipPath:`inset(0px ${i}px 0px ${i}px round ${14/s}px)`}};
 const texte=()=>{const s=SPOTS[n];$('zt').innerHTML=`<i style="background:${s.k}"></i>${tr(s.t)} · ${tr(s.a)}`;$('zn').textContent=s.n;$('zd').textContent=tr(s.d);$('zr').textContent=s.ad+', '+tr(s.a);$('ze').textContent=tr(s.p);$('zh').textContent=tr(s.h);$('zc').textContent=s.c?tr('Photo :')+' '+s.c:''};
 // la vignette d'abord, déjà là ; la grande photo prend sa place dès qu'elle est arrivée
 const grande=(I,k)=>{const g=new Image;g.src=U('lieu-'+SPOTS[k].id);g.decode().then(()=>{if(I.dataset.k===String(k))I.src=g.src},()=>{});I.dataset.k=k};
 const vide=k=>A.forEach((e,i)=>e.classList.toggle('vide',i===k));
 function ouvre(i){if(o.ouvert||occupe)return;A.forEach(e=>pose(e));touchee=true;cancelAnimationFrame(animS);n=i;o.ouvert=true;occupe=true;DEF.classList.add('fige');texte();$('zg').textContent=note?"C'est noté":'Préviens-moi';v=0;im[0].src=A[n].querySelector('img').src;grande(im[0],n);im[0].alt=SPOTS[n].n;im[0].className='on';im[1].className='';
  const dep=R();z.hidden=false;vide(n);z.classList.remove('va');void z.offsetWidth;z.classList.add('va');anim=ph.animate([dep,{transform:'none',clipPath:'inset(0px 0px 0px 0px round 28px)'}],{duration:calme?1:560,easing:EZ});anim.onfinish=()=>{occupe=false};$('zs').focus({preventScroll:true})}
 function ferme(suite){if(!o.ouvert||occupe)return;occupe=true;z.classList.remove('va');const a=ph.animate([{transform:'none',clipPath:'inset(0px 0px 0px 0px round 28px)'},R()],{duration:calme?1:460,easing:'cubic-bezier(.4,0,.15,1)',fill:'forwards'});a.onfinish=()=>{vide(-1);z.hidden=true;a.cancel();o.ouvert=false;occupe=false;DEF.classList.remove('fige');if(typeof suite==='function')suite();else A[n].focus({preventScroll:true})}}
 function va(d){if(!o.ouvert||occupe)return;occupe=true;n=(n+d+A.length)%A.length;const N=im[1-v],V=im[v];N.src=A[n].querySelector('img').src;grande(N,n);N.alt=SPOTS[n].n;const pose=()=>{vide(n);N.className='on dessus';v=1-v;inf.classList.add('ch');setTimeout(()=>{texte();inf.classList.remove('ch')},calme?0:170);setTimeout(()=>{V.className='';N.className='on';occupe=false},calme?1:380)};N.decode().then(pose,pose)}
 A.forEach((e,i)=>e.addEventListener('click',()=>ouvre(i)));$('zx').addEventListener('click',ferme);$('zs').addEventListener('click',()=>va(1));$('zg').addEventListener('click',()=>ferme(inscription));z.addEventListener('click',e=>{if(!e.target.closest('#zp,#zi,button'))ferme()});
 z.addEventListener('wheel',e=>e.preventDefault(),{passive:false});z.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
 addEventListener('keydown',e=>{if(!o.ouvert)return;if(e.key==='Escape')ferme();else if(e.key==='ArrowRight')va(1);else if(e.key==='ArrowLeft')va(-1);else if(e.key==='Tab'){e.preventDefault();const Q=[$('zs'),$('zg'),$('zx')],k=Q.indexOf(document.activeElement);Q[(k+(e.shiftKey?-1:1)+3)%3].focus()}else if(!['PageDown','PageUp','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;if(e.key!=='Tab')e.preventDefault()});
 return o})();

// ---------- la porte devient l'ascenseur, l'ascenseur devient le toit. Un seul geste, tout suit le doigt.
const Monte=(()=>{const CAB=au({"f": "cab-o.webp", "p": [0.33515625, 0.165, 0.66484375, 0.935], "num": [0.727, 0.4, 0.0235], "t": [[0.21328125, 0.15625, 0.95, 0.00546875], [0.78125, 0.15625, 0.95, 0.00546875]]},{"f": "cab-t.webp", "p": [0.1453804347826087, 0.209375, 0.8532608695652174, 0.83], "num": [0.5, 0.2, 0.058], "t": [[0.04891304347826087, 0.128125, 0.571875, 0.010869565217391304], [0.938858695652174, 0.128125, 0.571875, 0.010869565217391304]]}),DR=au({"w": 1280, "h": 800, "p": [770.9, 500.7, 890.2, 588.3]},{"w": 393, "h": 852, "p": [177.7, 495.3, 236.7, 540]}),A=[...document.querySelectorAll('.tb')],PV=[...$('vantaux').children],TR=[...document.querySelectorAll('.tr')],o={plein:false},DPR=Math.min(TEL?2:1.5,devicePixelRatio||1);let chauffe=8,haut=false,avant='';
 const spr=(n,f)=>{const c=document.createElement('canvas');c.width=c.height=n;f(c.getContext('2d'),n);return c};
 const HALO=spr(128,(d,n)=>{const g=d.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,214,236,.85)');g.addColorStop(.12,'rgba(255,170,214,.42)');g.addColorStop(.4,'rgba(255,90,170,.13)');g.addColorStop(1,'rgba(255,0,110,0)');d.fillStyle=g;d.fillRect(0,0,n,n)});
 const AMP=spr(96,d=>{d.fillStyle='#0A0D33';d.beginPath();d.roundRect(39,2,18,25,4);d.fill();d.fillStyle='rgba(150,165,255,.4)';d.fillRect(42,5,3,19);const g=d.createRadialGradient(48,50,2,48,50,27);g.addColorStop(0,'#fff');g.addColorStop(.45,'#FFF6FB');g.addColorStop(.8,'#FFC3DF');g.addColorStop(1,'rgba(255,130,190,.75)');d.fillStyle=g;d.beginPath();d.moveTo(40,26);d.bezierCurveTo(38,34,24,38,24,54);d.arc(48,54,24,Math.PI,0,true);d.bezierCurveTo(72,38,58,34,56,26);d.fill();d.strokeStyle='rgba(255,255,255,.9)';d.lineWidth=2;d.stroke()});
 const REF=spr(64,(d,n)=>{const g=d.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,190,224,.55)');g.addColorStop(1,'rgba(255,90,170,0)');d.fillStyle=g;d.fillRect(0,0,n,n)});
 const pt=(f,u,T)=>{const v=calme?0:Math.sin(T*1.05+f.a[0]*.01)*Math.sin(Math.PI*u)*(f.f?1.6:2.4);return[mx(f.a[0],f.b[0],u)+v,mx(f.a[1],f.b[1],u)+4*f.cr*u*(1-u)+v*.45]};
 let F=[],PL=[],g2=null,X=0;const compose=()=>{if(!$('di').naturalWidth||!$('ci').naturalWidth)return;X=BORD;F=[];PL=[];
  const D=$('di'),iw=D.naturalWidth,ih=D.naturalHeight,k=Math.max((W+2*X)/iw,H/ih),ox=(W-iw*k)/2,oy=(H-ih*k)/2,I=(x,y)=>[ox+x*iw*k,oy+y*ih*k];D.style.cssText=`width:${iw*k}px;left:${ox}px;top:${oy}px`;
  // a, b : bouts du fil ; cr : creux ; e0, e1 : grosseur des ampoules ; L : [x voulu, haut de la photo, rang du lieu]
  if(TEL){const h=I(.5,.386);F=[{a:[-W*.12-X,214],b:h,cr:18,e0:15,e1:7,n:13,f:1},{a:h,b:[W*1.12+X,206],cr:18,e0:7,e1:15,n:13,f:1},{a:[-W*.1-X,150],b:[W*1.1+X,146],cr:22,e0:22,e1:22,n:12,L:[[196.5, 262, 0], [84, 446, 1], [309, 446, 2]]}]}
  else{const g=I(.286,.372),d=I(.741,.366),h=I(.512,.287),LO=[[[113, 246, 0], [329, 292, 2], [221, 516, 4]], [[1167, 246, 1], [951, 292, 3], [1059, 516, 5]], [], []];F=[
   {a:g,b:[-W*.05-X,H*.40],cr:60,e0:7,e1:13,n:12,f:1},{a:d,b:[W*1.05+X,H*.39],cr:60,e0:7,e1:13,n:12,f:1},
   {a:h,b:[-W*.03-X,84],cr:36,e0:8,e1:22,n:20,L:LO[0]},{a:h,b:[W*1.03+X,80],cr:36,e0:8,e1:22,n:20,L:LO[1]},
   {a:g,b:[-W*.07-X,178],cr:44,e0:11,e1:28,n:14,L:LO[2]},{a:d,b:[W*1.07+X,174],cr:44,e0:11,e1:28,n:14,L:LO[3]}]}
  // un fil s'accroche où l'on veut : l'ampoule qui tomberait dessus laisse la place
  F.forEach(f=>(f.L||[]).forEach(([x,y,i])=>{const u=(x-f.a[0])/(f.b[0]-f.a[0]);PL[i]={f,u,y};(f.x=f.x||[]).push(x)}));
  const G=$('gui');G.width=(W+2*X)*DPR;G.height=H*DPR;g2=G.getContext('2d');
  const q=$('ci'),cw=q.naturalWidth,ch=q.naturalHeight,z=Math.max((W+2*X)/cw,H/ch),cx=(W-cw*z)/2,cy=(H-ch*z)/2,P=CAB.p,X0=cx+P[0]*cw*z,Y0=cy+P[1]*ch*z,X1=cx+P[2]*cw*z,Y1=cy+P[3]*ch*z,pc=v=>(v*100).toFixed(3)+'%';
  q.style.cssText=`width:${cw*z}px;left:${cx}px;top:${cy}px;clip-path:polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${pc(P[0])} ${pc(P[1])},${pc(P[2])} ${pc(P[1])},${pc(P[2])} ${pc(P[3])},${pc(P[0])} ${pc(P[3])},${pc(P[0])} ${pc(P[1])})`;
  $('vantaux').style.cssText=`left:${X0}px;top:${Y0}px;width:${X1-X0}px;height:${Y1-Y0}px`;PV.forEach((e,i)=>{e.querySelector('img').style.cssText=`width:${cw*z}px;left:${cx-X0-(i?(X1-X0)/2:0)}px;top:${cy-Y0}px`});$('cabw').style.setProperty('--en',Math.min((X1-X0)*(TEL?.29:.245),H*.26)+'px');
  $('num').style.cssText=`left:${cx+CAB.num[0]*cw*z}px;top:${cy+CAB.num[1]*ch*z}px;font-size:${CAB.num[2]*cw*z}px`;TR.forEach((e,i)=>{const t=CAB.t[i];e.style.cssText=`left:${cx+t[0]*cw*z}px;top:${cy+t[1]*ch*z}px;height:${(t[2]-t[1])*ch*z}px;--tl:${t[3]*cw*z}px`});
  o.pret=true;chauffe=Math.max(chauffe,2)};
 // le décor (toit et cabine) arrive juste après la façade
 o.decor=()=>Promise.all([...pose($('toit')),...pose($('cabw'))].map(i=>i.decode().catch(()=>{}))).then(compose);addEventListener('page105',()=>{if(o.pret&&Math.abs(X-BORD)>.5)compose()});
 function guirlande(T,on0){g2.setTransform(DPR,0,0,DPR,X*DPR,0);g2.clearRect(-X,0,W+2*X,H);for(const f of F){for(let i=0;i<24;i++){const u=i/24,[x,y]=pt(f,u,T),[x2,y2]=pt(f,u+1/24,T),e=mx(f.e0,f.e1,u);g2.beginPath();g2.moveTo(x,y);g2.lineTo(x2,y2);g2.lineWidth=Math.max(1.2,e*.1);g2.strokeStyle='#080B30';g2.lineCap='round';g2.stroke();if(e>12){g2.beginPath();g2.moveTo(x,y-e*.035);g2.lineTo(x2,y2-e*.035);g2.lineWidth=.8;g2.strokeStyle='rgba(150,165,255,.45)';g2.stroke()}}
  for(let i=0;i<f.n;i++){const u=(i+.5)/f.n,[x,y]=pt(f,u,T),e=mx(f.e0,f.e1,u);if(f.x&&f.x.some(X=>Math.abs(X-x)<e*.5+5))continue;const on=lis(bor(on0,Math.abs(TEL?u-.5:u)*.8,Math.abs(TEL?u-.5:u)*.8+.2))*(1-.10*Math.max(0,calme?0:Math.sin(T*2.1+i*2.7+f.b[0])));
   g2.globalAlpha=.35+.65*on;g2.drawImage(AMP,x-e*.8,y-e*.03,e*1.6,e*1.6);if(on>.01){g2.globalCompositeOperation='lighter';g2.globalAlpha=on*(f.f?.7:.9);const h=e*4.3;g2.drawImage(HALO,x-h/2,y+e*.85-h/2,h,h);if(x>W*.24&&x<W*.76&&i%2){g2.globalAlpha=on*.34;g2.drawImage(REF,x*.86+W*.07-e*1.1,H*(TEL?.72:.665)+(e-7)*(TEL?6:H*.0075),e*2.2,e*5.5)}g2.globalCompositeOperation='source-over'}g2.globalAlpha=1}}}
 // r : pixels de défilement depuis que la porte est franchie. La montée commence avant d'être entré, les portes s'ouvrent avant d'être arrivé : rien n'attend.
 const rebond=t=>{t=bor(t,0,1)-1;return 1+2.1*t*t*t+1.1*t*t},vis=(e,b)=>{e.style.visibility=b?'visible':'hidden'};
 o.image=(v,r,nu,c,T)=>{if(!o.pret)return;if(chauffe>0){chauffe--;for(const e of[$('toit'),$('cabw')]){e.style.visibility='visible';e.style.opacity=chauffe?.004:'';}A.forEach(e=>{e.style.visibility='visible';e.style.opacity=chauffe?.004:''});guirlande(T,1);if(chauffe)return}const z=c[2],P=[DR.p[0]-(TEL?6:0)*lis(bor(v,.52,.68)),...DR.p.slice(1)],qx=((P[0]+P[2])/2-c[0])*z,qy=((P[1]+P[3])/2-c[1])*z,dw=(P[2]-P[0])*z,dh=(P[3]-P[1])*z,mv=lis(bor(r,-105,85)),ou=bor(r,48,150),x=bor(r,72,212),cab=$('cab'),dedans=v>.02&&x<1;
  vis($('cabw'),dedans);if(dedans){const og=lis(bor(v,.03,.2)),g=dw/2*og+X*lis(bor(v,.8,1)),k=Math.max(Math.min(1,dw/W),Math.min(1,dh/H)),s=k*(1.04+.03*mv)*Math.pow(TEL?1.95:3.3,.55*x+.45*lis(x)),se=calme?0:Math.sin(mv*Math.PI*2)*-9*k;
   $('cabw').style.clipPath=v>=1?'none':`inset(${Math.max(0,qy-dh/2)}px ${Math.max(0,W+X-qx-g)}px ${Math.max(0,H-qy-dh/2)}px ${Math.max(0,X+qx-g)}px)`;const cp=CAB.p,cal=(q,d,L)=>{const m=s*L/2,a=Math.max(0,q-d/2)+m,b=Math.min(L,q+d/2)-m;return b>=a?q:Math.max(b,Math.min(a,q))},px=cal(qx,dw,W),py=cal(qy,dh,H),ax=50,ay=(cp[1]+cp[3])*50;cab.style.transformOrigin=`${ax}% ${mx(50,ay,x)}%`;cab.style.transform=`translate(${(px-W/2).toFixed(2)}px,${(py-H/2+se).toFixed(2)}px) scale(${s.toFixed(4)})`;cab.style.opacity=1-bor(x,.93,1);
   const d=(1-Math.pow(1-ou,2.2))*102;PV[0].style.transform=`translateX(${-d}%)`;PV[1].style.transform=`translateX(${d}%)`;const h=mv>.94,et=h?tr('14e · Rooftop'):String(Math.min(14,Math.floor(mv*15.6)));if(et!==avant){avant=et;$('num').textContent=et;$('num').classList.toggle('ok',h)}const pl=Math.sin(Math.PI*mv);$('pas').style.opacity=(mv>0&&mv<1?pl*.9:0).toFixed(3);$('pas').style.transform=`translate3d(0,${(-50+(mv*3%1)*25).toFixed(2)}%,0)`;$('jour').style.opacity=(lis(bor(ou,0,.25))*(1-bor(x,.55,.9))).toFixed(3);$('jour').style.transform=`scaleX(${(.12+.88*ou).toFixed(3)})`;if(ou>.35&&!haut){haut=true;$lv&&$lv.saute(.4)}else if(ou<=0)haut=false;TR.forEach(b=>{b.style.opacity=mv>0&&mv<1?Math.sin(Math.PI*mv):0;b.style.setProperty('--d',((mv*15)%1)*24.28+'%')})}
  // le toit descend vers nous parce qu'on monte encore quand les portes s'ouvrent
  const nuit=lis(bor(nu,.12,.55)),la=r>44&&nuit<1;vis($('toit'),la);if(la){const a=1-Math.pow(1-bor(r,46,214),2.2);$('toit').style.opacity=1-nuit;$('lieu').style.transform=`translate3d(0,${(-(1-a)*H*.15).toFixed(1)}px,0) scale(${(.9+.1*a).toFixed(4)})`;guirlande(T,bor(r,112,275));$('voile').style.opacity=lis(bor(r,170,250))}
  o.plein=nu<=0&&(r>=0||v>.6&&(v>=1||qx-dw/2<=-X&&qx+dw/2>=W+X)&&qy-dh/2<=0&&qy+dh/2>=H);
  A.forEach((e,i)=>{const p=PL[i],M=CFG.tab[i],a=bor(r,136+M[3]*17,246+M[3]*17),q=lis(bor(nu,M[3]*.03,.34+M[3]*.03)),l=rebond(a),part=q*(p.y+M[2]+60),[X,Y]=pt(p.f,p.u,T),t=e.firstElementChild,voulu=p.y-HT-pt(p.f,p.u,0)[1],dy=Math.max(2,voulu)*l;vis(e,a>.001&&q<.995);
   e.style.transform=`translate3d(${(X-M[2]/2).toFixed(2)}px,${(Y+dy-part).toFixed(2)}px,0)`;t.style.height=(dy+2).toFixed(1)+'px';e.style.setProperty('--o',Math.max(.001,l).toFixed(4));e.style.setProperty('--l',lis(bor(a,.05,.35)).toFixed(3));e.style.setProperty('--m',lis(bor(a,.5,.85)).toFixed(3));const ok=a>.7&&q<.2;e.style.pointerEvents=ok?'auto':'none';e.tabIndex=ok?0:-1})};
 const HT=au(65.76,54.52);o.lier=l=>{$lv=l};let $lv=null;return o})();

// ---------- la porte
(async()=>{const cv=$('gl0'),t=$('t'),en=$('entrer'),mot=$('mot'),lvs=$('lvs'),tete=$('tete'),cartes=[...document.querySelectorAll('.ca')],tabs=[...document.querySelectorAll('.tb')],suite=$('suite'),lv=creeLivia($('livia'),CFG.livia[0]);
 let G=null;try{G=await creePorte(cv,CFG)}catch(e){document.body.classList.add('sans');document.documentElement.classList.add('sans');Decor();Suite()}
 const Q=CFG.porte,cx=CFG.ox+(Q[0]+Q[2])/2*CFG.sc,cy=CFG.oy+(Q[1]+Q[3])/2*CFG.sc,Z=CFG.Z;
 const cam=v=>{const k=Math.min(1,v/.97),z=Math.exp(Math.log(Z)*Math.pow(k,1.18)),a=Math.min(1,v/.62),e=a*a*(3-2*a),sx=mx(cx,W/2,e),sy=mx(cy,H/2,e);return[Math.min(Math.max(0,cx-sx/z),W-W/z),Math.min(Math.max(0,cy-sy/z),H-H/z),z]};
 const ordre=[.35,.62,.50,.88,1.5,.78,.42,1.02],clap=(t,d,s)=>{t-=d;return t<0?0:t<.05?.85:t<.13?.06:t<.17+s*.05?.55:t<.29+s*.09?.1:t<.34+s*.09?1:t<.40+s*.09?.45:1},on=new Float32Array(8);
 let s=DEF.scrollTop,T=0,last=0,tA=.1,par=[0,0],vis=[0,0],lance=0,etape=0;const E0=CFG.pas[0],E1=E0+CFG.pas[1],E2=E1+CFG.pas[2],FIN=E2+CFG.pas[3];
 // mouvement réduit, ou pas de WebGL : on passe de la façade au toit sans la traversée
 const doux=calme||!G;
 function image(n){n/=1000;const dt=Math.min(.3,n-last||.016);last=n;requestAnimationFrame(image);const y=DEF.scrollTop;if(y>FIN+H+40){s=y;tete.classList.add('on');return}T+=dt;lance+=dt;
  s=doux?y:s+(y-s)*(1-Math.exp(-dt*au(11,15)));if(Math.abs(y-s)<.2)s=y;if(Math.abs(y-s)>H*2)s=y;
  let v=bor(s,0,E0);if(doux)v=v>.5?1:0;if(!doux&&!touchee&&y<2){const q=(T-2.8)%8;if(T>2.8&&q<3.6)v=CFG.souffle*Math.pow(Math.sin(q/3.6*Math.PI),2)}
  const b=bor(s,E0,E2),nu=doux?+(s>E1):bor(s,E1,E2),c=cam(v),o=lis(bor(v,.20,.66)),z=c[2];
  let al=0;for(let i=0;i<8;i++){let k=doux?1:clap(T-tA,ordre[i],(i*37%10)/10);if(T>4&&!doux){const q=(T*.37+i*.21)%7.3;if(i===3&&q<.05)k=.55}on[i]=k;al+=k/8}
  const k=Math.min(1,dt*3);if(!touchee&&!doux)par=[Math.sin(T*.31)*3,0];vis[0]+=(par[0]-vis[0])*k;vis[1]+=(par[1]-vis[1])*k;
  // Livia ouvre le chemin : dehors, dans la salle, puis chez elle
  const L=CFG.livia,p1=lis(bor(v,.30,.92)),p2=lis(bor(nu,.12,.86));let q=[0,1,2].map(i=>0);const mel=(A,B,t)=>({x:mx(A.x,B.x,t),y:mx(A.y,B.y,t)-Math.sin(t*Math.PI)*CFG.bond,w:mx(A.w,B.w,t)}),P=p2>0?mel(L[1],L[2],p2):mel(L[0],L[1],p1);Object.assign(lv,P);
  const et=v<.45?0:nu<.3?1:2;if(et!==etape){etape=et;lv.saute(.55)}
  lv.fuite=nu>.5?CFG.regards[1]:CFG.regards[0];lv.maj(dt,T,doux);
  const lx=(P.x+c[0]*z)/z,ly=(P.y+c[1]*z)/z;
  if(G&&y<FIN+H&&!Zoom.ouvert&&!(Monte.plein&&image.fini)){const iz=(1/Z+CFG.prof)/(1/z+CFG.prof)*(1+.13*lis(b)),flou=nu*5;if(nu<1||!image.fait||image0){image0=0;if(!image.vu){image.vu=1;cv.classList.add('pret')}G.dessine({cam:c,par:vis,in:[(cx-c[0])*z+vis[0]*.6*Math.min(z,4),(cy-c[1])*z+vis[1]*.6*Math.min(z,4)],r:iz,T,o,n:Monte.pret?lis(bor(nu,0,.3)):nu,w:v>=.985?1:0,flou,all:al,calme:doux,on,lv:[lx,ly,P.w/z]});if(!doux)G.mesure(dt)}image.fait=nu>=1;image.fini=Monte.plein}
  const f=1-lis(bor(doux?v:bor(s,0,E0),.02,.17));for(const e of[t,en]){e.style.opacity=f;e.style.visibility=f>.01?'visible':'hidden'}t.style.transform=`translate3d(${-60*(1-f)}px,0,0)`;
  $('ombre').style.transform=`translate(${P.x-P.w/2}px,${P.y-P.w*.09}px) scale(${P.w/200})`;$('ombre').style.opacity=lis(bor(v,.7,1));
  // dans la salle : six tableaux allumés descendent du plafond, bien droits, et remontent quand la nuit gagne
  const mr=doux?+(v>.5):lis(bor(s,E0+185,E0+285)),m1=mr*(1-lis(bor(nu,.0,.16)));mot.style.opacity=m1;mot.style.visibility=m1>.01?'visible':'hidden';mot.style.transform=`translate3d(0,${(1-mr)*22-lis(bor(nu,0,.4))*40}px,0)`;
  if(!G)$('vue').classList.toggle('loin',v>.5);Monte.image(v,doux?(v>.5?999:-99):s-E0,nu,c,T);
  const m2=lis(bor(s,E0+300,E0+390))*(1-lis(bor(nu,.02,.3)));suite.style.opacity=m2;suite.style.visibility=m2>.01?'visible':'hidden';
  // puis Livia répond avec quatre adresses
  cartes.forEach((e,i)=>{const g=lis(bor(nu,.52+i*.05,.82+i*.05)),R=CFG.rang[i];e.style.opacity=g;e.style.visibility=g>.01?'visible':'hidden';e.style.transform=`translate3d(${R[0]}px,${(R[1]+(1-g)*90).toFixed(2)}px,0)`});
  const l=lis(bor(nu,.66,1));lvs.style.opacity=l;lvs.style.visibility=l>.01?'visible':'hidden';lvs.style.transform=`translate3d(0,${(1-l)*34}px,0)`;lvs.classList.toggle('actif',l>.6);Envies.actif=l>.9&&y<FIN+H*.6;
  tete.classList.toggle('on',nu>.6)}
 Envies.lv=lv;Monte.lier(lv);
 const bouge=e=>{const r=$('vue').getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(e.pointerType==='mouse'){touchee=touchee||e.type==='pointerdown';par=[(x/W-.5)*-8,(y/H-.5)*-4]}lv.regarde(x,y,1.6);return[x,y]};
 $('vue').addEventListener('pointermove',bouge);$('vue').addEventListener('pointerdown',e=>{const[x,y]=bouge(e);if(Math.abs(x-lv.x)<lv.w*.5&&y>lv.y-lv.w*1.4&&y<lv.y+6){lv.saute(1);return}
  if(DEF.scrollTop<E0*.5&&!e.target.closest('form,button')){const v=cam(0);if(Math.abs(x-cx)<(Q[2]-Q[0])*CFG.sc*.75&&Math.abs(y-cy)<(Q[3]-Q[1])*CFG.sc*.75){touchee=true;vers(E0+420,1500)}}});
 suite.addEventListener('click',()=>{touchee=true;vers(E2+40,1000)});en.addEventListener('click',()=>{touchee=true;vers(E0+420,1500)});$('passer').addEventListener('click',e=>{e.stopPropagation();touchee=true;vers(E2+40,900)});
 requestAnimationFrame(image);if(calme)tA=-9;window.__st={vers,lv,get G(){return G},pas:[E0,E1,E2,FIN]};
 // la carte graphique peut nous retirer l'image (retour d'une autre appli) : on repart de zéro, au même endroit
 for(const c of document.querySelectorAll('canvas'))c.addEventListener('webglcontextlost',()=>document.hidden?addEventListener('visibilitychange',()=>window.Page.recharge(),{once:true}):window.Page.recharge());
 reprise()})();
// ---------- Livia : on touche une envie, elle répond avec quatre vraies adresses
const Envies=(()=>{const B=[...document.querySelectorAll('.nu button')],tx=$('dx'),em=$('de'),C=[...document.querySelectorAll('.ca')],o={actif:false,lv:null};let n=CFG.depart,ty=null,t0=performance.now(),jeu=0;
 function montre(i,anime=true){n=(i+ENV.length)%ENV.length;const d=ENV[n],dit=tr(d[1]),j=++jeu;clearInterval(ty);em.textContent=d[0];B.forEach((b,k)=>b.setAttribute('aria-pressed',k===n));t0=performance.now();
  if(anime&&!calme){let k=0;tx.textContent='';ty=setInterval(()=>{tx.textContent=dit.slice(0,++k);if(k>=dit.length)clearInterval(ty)},20)}else tx.textContent=dit;
  o.lv&&o.lv.saute(.5);C.forEach((c,k)=>{const im=c.querySelectorAll('img'),v=im[0].classList.contains('on')?1:0,N=im[v],A=im[1-v],s=U(`demande-${d[2][k][0]}*`);const pose=()=>{if(j!==jeu)return;setTimeout(()=>{N.classList.add('on');A.classList.remove('on');c.querySelector('b').textContent=d[2][k][1];if(!calme)c.querySelector('.ec').animate([{opacity:.85},{opacity:0}],{duration:420,easing:'ease-out'})},anime?180+k*90:0)};N.removeAttribute('data-i');N.src=s;N.decode().then(pose,pose)})}
 B.forEach((b,k)=>b.addEventListener('click',()=>{t0=performance.now()+9000;montre(k);t0+=9000}));$('bar').addEventListener('click',()=>{montre(n+1);t0+=9000});$('bar').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();montre(n+1);t0+=9000}});
 setInterval(()=>{if(o.actif&&!document.hidden&&performance.now()-t0>5200)montre(n+1)},400);o.montre=montre;return o})();
// ---------- inscription : le même formulaire au début et à la fin. Une ligne dans la table vitrine_prevenir, en écriture seule
const API='https://gyulgensyqsmpsaxrwcz.supabase.co/rest/v1/vitrine_prevenir',CLE='sb_publishable_-ImlWY2HRTt_MywWgAzRkA_eUkS_LYs';
const FO=[...document.querySelectorAll('form')],AIDE=FO.map(f=>f.nextElementSibling.textContent),champ=f=>f.querySelector('input[type=email]');let note='',mot='',enCours=false;
const dis=(f,t)=>{f.nextElementSibling.textContent=tr(t)};
function inscrit(m,t=''){note=m;mot=t;document.body.classList.toggle('inscrit',!!m);$('pil').textContent=tr(m?"C'est noté":'Préviens-moi');FO.forEach((f,n)=>{f.classList.toggle('oui',!!m);f.querySelector('button').textContent=tr(m?"C'est noté":'Préviens-moi');if(m)champ(f).value=m;dis(f,m?t:AIDE[n])})}
FO.forEach((f,n)=>{const i=champ(f),piege=f.querySelector('.piege'),b=f.querySelector('button');
 f.addEventListener('submit',e=>{e.preventDefault();touchee=true;if(enCours)return;const m=i.value.trim().toLowerCase();
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(m)){f.classList.remove('non');void f.offsetWidth;f.classList.add('non');dis(f,"Cette adresse a l'air incomplète. Vérifie-la.");i.setAttribute('aria-invalid','true');i.focus({preventScroll:true});return}
  i.removeAttribute('aria-invalid');if(note===m)return;
  if(piege.value){inscrit(m,"C'est noté. On t'écrit le jour de la sortie 🌙");return}
  enCours=true;b.disabled=true;dis(f,'Un instant…');
  fetch(API,{method:'POST',headers:{apikey:CLE,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({email:m,lang:LG})})
   .then(r=>{if(r.status!==201&&r.status!==409){dis(f,"Ça n'a pas marché. Réessaie dans un instant.");return}
    i.blur();inscrit(m,r.status===201?"C'est noté. On t'écrit le jour de la sortie 🌙":'Tu es déjà sur la liste. On t\'écrit le jour de la sortie 🌙');if(!calme)f.animate([{boxShadow:'0 0 0 0 rgba(255,0,110,.9)'},{boxShadow:'0 0 0 22px rgba(255,0,110,0)'}],{duration:620,easing:'ease-out'});Envies.lv&&Envies.lv.saute(1.2)})
   .catch(()=>dis(f,'Pas de réseau. Réessaie dans un instant.')).then(()=>{b.disabled=false;enCours=false})});
 i.addEventListener('input',()=>{i.removeAttribute('aria-invalid');if(note&&i.value.trim().toLowerCase()!==note){const x=i.value;inscrit('');i.value=x}else if(!note)dis(f,AIDE[n])});
 // iOS décale parfois la fenêtre pour montrer le champ : on la remet droite
 i.addEventListener('blur',()=>setTimeout(()=>{if(scrollX||scrollY)scrollTo(0,0)},60))});
// vers l'inscription : on arrive juste au-dessus d'elle au lieu de traverser toute la page, puis le champ est prêt
function inscription(){cancelAnimationFrame(animS);touchee=true;const fin=Math.min($('fi').offsetTop,DEF.scrollHeight-DEF.clientHeight);if(fin-DEF.scrollTop>DEF.clientHeight*.7){DEF.scrollTop=fin-DEF.clientHeight*.5;if(!calme)DEF.animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'})}
 vers(fin,calme?0:620);if(!note)setTimeout(()=>champ(FO[1]).focus({preventScroll:true}),calme?0:660)}
$('pil').addEventListener('click',inscription);
// une fois inscrit : faire passer le mot
{const b=$('passe'),n=b.lastElementChild,dit=t=>n.textContent=t,nom=tr('Fais passer le mot');
 b.addEventListener('click',()=>{const url='https://spot105.fr/',text=tr("Spot 105 Paris : tu dis ton envie, ça te trouve l'adresse. Ça sort bientôt 🌙");
  const copie=()=>{const ko=()=>dit('spot105.fr');try{navigator.clipboard.writeText(text+' '+url).then(()=>{dit(tr('Lien copié'));setTimeout(()=>dit(nom),2200)},ko)}catch{ko()}};
  if(navigator.share)navigator.share({title:'Spot 105 Paris',text,url}).catch(e=>{if(e?.name!=='AbortError')copie()});else copie()})}


// ---------- l'endroit où l'on est, gardé quand la page se recharge (langue, écran tourné) ; les liens /#final et /#prevenir mènent à l'inscription
window.Page.etat=()=>{const y=DEF.scrollTop,R=[...DEF.children].filter(s=>s.offsetTop<=y+1).pop()||DEF.firstElementChild,c=R.id==='hero'?1:R.id==='ap'?CFG.app:R.offsetHeight;return{s:R.id,d:(y-R.offsetTop)/c,m:FO.map(f=>champ(f).value).find(Boolean)||'',note,mot}};
function reprise(){let e=null;try{e=JSON.parse(sessionStorage.getItem('s105_ici')||'null');sessionStorage.removeItem('s105_ici')}catch{}
 if(e){const R=$(e.s);if(R){touchee=true;DEF.scrollTop=R.offsetTop+e.d*(e.s==='hero'?1:e.s==='ap'?CFG.app:R.offsetHeight)}if(e.note)inscrit(e.note,e.mot);else if(e.m)FO.forEach(f=>champ(f).value=e.m)}
 else if(/^#(final|prevenir2?)$/.test(location.hash)){touchee=true;DEF.scrollTop=$('fi').offsetTop}}
addEventListener('hashchange',()=>{if(/^#(final|prevenir2?)$/.test(location.hash))inscription()});
document.addEventListener('click',e=>{const a=e.target.closest?.('.lgs a[hreflang]');if(a&&a.getAttribute('hreflang')!==LG)window.Page.garde()},true);
// ---------- anglais et espagnol : un titre plus long que le français se resserre, il ne déborde pas
function tient(e,max){if(!e)return;e.style.fontSize='';let k=parseFloat(getComputedStyle(e).fontSize),n=0;while(n++<40&&larg(e)>max&&k>9){k*=.97;e.style.fontSize=k.toFixed(2)+'px'}}
function larg(e){let a=1e5,b=0;const r=document.createRange(),m=document.createTreeWalker(e,4);while(m.nextNode()){if(!m.currentNode.data.trim())continue;r.selectNodeContents(m.currentNode);for(const q of r.getClientRects()){a=Math.min(a,q.left);b=Math.max(b,q.right)}}return(b-a)/window.Page.e}
if(LG!=='fr')document.fonts.ready.then(()=>{const Q=s=>[...document.querySelectorAll(s)];
 for(const[s,o,t]of[['#t h1',356,353],['.so',356,361],['#mot h2',900,365],['#mot p',760,369],['#envie',560,216],['#prog',620,225],['#tri',620,222],['#ap h2',470,353],['.noms b',446,336],['.noms small',446,336],['#fi h2',930,353],['#vi-s',322,353],['#pa-sr',404,353],['#suite',190,176],['#entrer span',220,205]])Q(s).forEach(e=>tient(e,au(o,t)))});
