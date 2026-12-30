'use strict';
// La fin de page, au téléphone et sur ordinateur (OR : la même terrasse en large, la porte à droite) : Livia sort du toit par la porte ronde.
// window.__fin.revoir() rejoue la sortie. L'ascenseur de fin est mis de côté : PROJETS/SPOT105-SITE-V6-atelier/ascenseur-de-fin.
// Tous les repères sont en pixels de l'image d'origine (832 de large) ; oy = haut du cadrage dans cette image.
const FIN={W:832,H:931.5,S:{
1:{nom:'La porte ronde',phrase:'Livia sort, salue du chapeau, et la porte se ferme derrière elle.',oy:93,lum:.34,
 ref:[.6,.7,.85],dep:[328,814,62],clip:.74,pas:[{p:[440,816,70],d:.38,h:30,c:1,a:.2},{p:[446,872,96],d:.36,h:58},{p:window.Page&&window.Page.TEL?[432,974,190]:[432,958,164],d:.42,h:90}],va:[[620,700],[180,760],[430,560],[430,1200]]}
}};
window.__fin={revoir(){this.change&&this.change()}};

FIN.VS=`#version 300 es
in vec2 a;out vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}`;
FIN.FS=`#version 300 es
precision highp float;precision highp int;in vec2 v;out vec4 o;
uniform sampler2D I,A,C,K,F;uniform float T,lod,hz;uniform vec4 L,R,O,Q,V,M;uniform vec3 G;uniform float cl,lu,vu,po,et,ne,pl;
// C : le ciel, raccord invisible de gauche à droite · K : rouge, où il se voit ; vert, la ville ; bleu, ses lumières · hz : la ligne d'horizon · F : le sol devant la porte quand elle est fermée, une vraie image, pas un calcul · ne, pl : enseigne et lampe des plantes, 1 allumées, 0 éteintes
// V : ce que l'écran montre (coin, taille) · M : où se pose l'image · L : pied de Livia x,y, largeur, hauteur du saut · R : échelle x,y, angle · O : rond x,y, bob haut, bob tourné · Q : dernier appui x,y, âge, force · G : reflet (force, netteté), ombre
float h1(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float ca2(float x){return x*x;}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
float mg(vec3 c){return ss(.1,.42,min(c.r,c.b*1.2)-c.g);}
float li(vec3 c){return ss(.08,.32,min(c.r*1.35,c.g)-c.b);}
float hc=0.;vec3 vi=vec3(0);
// le ciel glisse, deux nappes à des vitesses différentes : les nuages se défont et se refont au lieu de défiler d'un bloc
vec3 ciel(vec2 p){float ex=1700.*clamp((hz-60.)/507.,.62,1.),y=clamp((p.y-60.)/((hz-60.)*1.2),.002,.998),o=(no(vec2(p.x*.004+T*.13,p.y*.012-T*.08))-.5)*.04;vec3 a=texture(C,vec2((p.x+T*27.)/ex,clamp(y+o,.002,.998))).rgb,b=texture(C,vec2((p.x+T*47.)/ex+.43,clamp(y-o*1.6,.002,.998))).rgb;return mix(mix(a,b,.36),max(a,b),.45)*(1.+.05*sin(T*.21+p.x*.004));}
// la ville en contrebas : ses lumières s'allument quartier par quartier quand la scène arrive, puis quelques fenêtres s'éteignent et se rallument
vec3 ville(vec3 c,vec2 p){vec2 g=floor(p/vec2(13.,9.)+no(p*.05)*2.);float n=h1(g),n2=h1(g+7.3),t=T-.4-n*7.-1.6*no(p*.012),ph=fract(T/(5.+n*13.)+n*5.),on=ss(0.,.35,t)*(1.-step(.38,n2)*ss(.62,.64,ph)*ss(1.,.985,ph));
 return c*(1.-vi.b*(1.-on)*.74)*(1.+vi.b*on*(.22+.12*sin(T*(1.+n*2.6)+n2*40.)+.9*exp(-max(t,0.)*2.4)));}
vec3 im(vec2 p){vec2 q=(p-M.xy)/M.zw;vi=texture(K,q).rgb;hc=vi.r;vec3 c=texture(I,q).rgb;if(vi.g>.01)c=mix(c,ville(c,p),vi.g);return mix(c,ciel(p),hc);}
float di(vec2 p,vec2 c,float r){return length(p-c)-r;}
float LB=0.;
vec4 ca(vec2 q,vec2 c){if(q.x<0.||q.y<0.||q.x>640.||q.y>880.)return vec4(0);return textureLod(A,(q*.58+c*512.+vec2(8.,1.))/1024.,lod+LB);}
vec2 ro(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x+s*p.y,c*p.y-s*p.x);}
vec4 livia(vec2 p){vec2 d=ro(p-vec2(L.x,L.y-L.w),R.z)*630./L.z/R.xy+vec2(320.,856.);if(d.x<-110.||d.x>750.||d.y<-330.||d.y>880.)return vec4(0);// le cadre va plus haut que son chapeau soulevé et penché : à -90, le dessus était coupé à plat
 vec2 b=ro(d-vec2(320.+O.x*.16,240.-O.z),O.w)+vec2(320.,240.);
 vec4 c=ca(b,vec2(0.)),t=ca(d,vec2(1.,0.));c=t+c*(1.-t.a);t=ca(d-O.xy,vec2(0.,1.));c=t+c*(1.-t.a);t=ca(b,vec2(1.,1.));c=t+c*(1.-t.a);
 c.rgb*=mix(vec3(1.),vec3(1.,.6,.86),lu*ss(330.,860.,d.y));return c;}
float dedans(vec2 p){// d'où elle sort : ce qui la cache tant qu'elle est encore dedans
 return step(364.,p.x)*step(p.x,495.)*step(p.y,824.)*max(step(745.,p.y),step(di(p,vec2(433.,680.),99.),0.));}
void main(){vec2 p=V.xy+v*V.zw,e=p;float age=Q.z,cou=exp(-age*2.6)*Q.w,res=sin(T*.95)*.6+sin(T*.41+1.)*.4;
 vec2 rk=(p-Q.xy)/vec2(1.,.32);float rd=length(rk),on=exp(-pow((rd-age*300.)/24.,2.))*exp(-age*2.6)*Q.w*ss(828.,846.,p.y);
 vec3 c=im(p+rk/max(rd,1.)*vec2(1.,.32)*on*11.);float hv=max(hc,vi.g),m=mg(c)*(1.-hv),s=ss(822.,840.,p.y),l=li(c)*(1.-hv),d=di(p,vec2(432.,680.),111.);
  c*=1.+m*(.075*res+.2*cou)+(1.-s)*m*.16*cl;
  c+=m*s*(no(vec2(p.x*.018+T*.12,p.y*.075-T*.33))-.5)*vec3(.34,.03,.24);
  c+=on*(.09+.5*c)*vec3(1.,.42,.86);
  float a=atan(p.y-680.,p.x-432.);c+=l*step(abs(d),14.)*vec3(.42,.5,.2)*pow(max(0.,cos(a+1.57-T*.62)),14.);
  c+=vec3(1.,0.,.43)*exp(-max(d,0.)*.021)*ss(842.,806.,p.y)*(1.-hv)*step(8.,d)*(.055+.03*res+.09*cou)*(1.-et);
  c*=1.+l*step(610.,p.x)*(.1*sin(T*.7)+.05*sin(T*1.7+p.y*.02));
  // les lumières de la terrasse : l'enseigne ronde, la lampe des plantes, et là-bas des fenêtres qui s'allument et s'éteignent
  float ri=ss(16.,10.,abs(d));c=mix(c,vec3(.075,.12,.34),l*ri*(1.-ne));c=mix(c,c*vec3(.16,.24,.7)+vec3(0.,.01,.05),l*step(560.,p.x)*(1.-ri)*(1.-pl));
  c+=vec3(.5,.62,.24)*exp(-abs(d)*.09)*.1*ne*(1.-hv)*ss(830.,800.,p.y);
  // le mot de la fin : deux battants se rejoignent derrière elle, puis la lumière du dedans s'éteint, au mur comme au sol
  float se=min(length(p-vec2(431.8,682.))-99.5,max(max(361.8-p.x,p.x-503.2),max(p.y-824.3,690.-p.y))),k0=1.-ss(-1.2,.6,se),ga=(1.-po)*102.,ec=abs(p.x-432.)-ga;
  // au sol, la flaque de lumière se resserre avec les battants, puis s'éteint ; dessous, le même carrelage mouillé, sans aucune coupure
  if(po>0.&&p.y>814.){float fl=abs(p.x-432.),w=16.+(p.y-824.)*.12,pa=(1.-et)*mix(ss(ga+w,ga-w,fl),1.,(1.-po)*(1.-po)),y=ss(822.,828.,p.y);vec2 z=(p-vec2(222.,812.))/vec2(420.,213.);z+=(vec2(no(vec2(p.x*.02,p.y*.045-T*.5)),no(vec2(p.x*.02+9.,p.y*.05+T*.4)))-.5)*vec2(.009,.008)*ss(824.,870.,p.y);
   vec3 b=texture(F,z).rgb;float v=ss(.06,.3,b.g-max(b.r*.8,b.b*.75));b=mix(b,vec3(.05,.09,.4),v*(1.-ne)*.8);c=mix(c,b,(1.-pa)*y*ss(0.,.16,min(z.x,1.-z.x)));}
  // les battants : de la tôle cannelée, brossée, qui prend un peu du soir et de l'anneau citron
  if(po>0.&&se<2.){float b=(p.x-432.-sign(p.x-432.)*ga)/100.,r=fract((abs(b)*100.+3.)/14.)*2.-1.,ro=sqrt(max(0.,1.-r*r)),h=ss(585.,824.,p.y);
   vec3 f=mix(vec3(.115,.165,.60),vec3(.045,.066,.31),h)*(.52+.56*ro);f+=vec3(.20,.25,.62)*exp(-ca2((r+.38)/.24))*(.34-.22*h);
   f*=.93+.14*no(vec2(p.x*1.7,p.y*.035))+.07*(no(vec2(p.x*.5,p.y*.6))-.5);f+=vec3(.16,.16,.46)*exp(-ca2((abs(b)-.42)/.26))*(.40-.30*h);
   f+=vec3(.34,.05,.30)*exp(-ca2((p.y-606.)/46.))*.16;f+=vec3(.42,.55,.16)*exp(se*.11)*.20*ne*ss(790.,700.,p.y);
   f+=vec3(1.,.05,.5)*exp(-max(ec,0.)*.12)*(1.-et)*.75;f*=mix(1.,.42,ss(-13.,0.,se));f*=1.-.55*ss(812.,824.,p.y);f=mix(f,vec3(.012,.02,.11),(1.-ss(.5,1.8,abs(p.x-432.)))*po);
   c=mix(c,f,k0*ss(-.8,.8,ec));}
  // au mur, le carrelage autour de l'anneau perd son rose avec la lumière
  float gr=max(c.r,c.b)*.62;c=mix(c,vec3(gr*.2,gr*.27,gr*.86+.02),et*max(m,ss(7.,1.,se)*ss(.02,.12,c.r-c.g*1.2))*(1.-k0)*max(ss(40.,12.,d),ss(9.,2.,se))*ss(834.,827.,p.y));c*=1.-et*l*.1;
 // Livia : ombre posée, reflet, puis elle
 if(vu>0.&&L.z>1.){float w=L.z,z=L.w,q=1./(1.+z/w*2.2),D=cl>.5?dedans(p)*ss(-1.,1.,(1.-po)*102.-abs(p.x-432.)):1.,FF=D;vec2 k=p-vec2(L.x,L.y+w*.012);
  float ob=exp(-dot(k/vec2(w*.17,w*.034),k/vec2(w*.17,w*.034)))*.75+exp(-dot(k/vec2(w*.46,w*.1),k/vec2(w*.46,w*.1)))*.42;c*=1.-FF*G.z*q*ob*vu;
  if(G.x>0.&&p.y>L.y-4.){vec2 r=vec2(p.x,2.*L.y-p.y);float y=p.y-L.y;r.x+=(no(vec2(p.x*.05,p.y*.11-T*1.1))-.5)*G.y*min(1.,y*.02)*w*.06;r.y-=(no(vec2(p.y*.09,T*.8))-.5)*G.y*2.;LB=G.y*.9+1.6*min(1.,y/w);vec4 f=livia(r);LB=0.;// reflet : il se perd dans le mouillé avant le bas de l'image, jamais coupé
   float a=FF*G.x*vu*exp(-y/w*1.35)*ss(0.,46.,V.y+V.w-p.y);c=mix(c,c*.3+f.rgb*vec3(.86,.78,1.)*.86,f.a*a);}
  vec4 f=livia(p)*D*vu;c=f.rgb+c*(1.-f.a);}
 o=vec4(c+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;

function FinTel(R,{calme,tr,BASE,DEF}){const D=document,OR=!window.Page.TEL,F=window.__fin,poster=R.querySelector('.aube'),B=D.createElement('div'),cv=D.createElement('canvas');
 B.className='fin-s';B.setAttribute('role','img');poster.replaceWith(B);const af=D.createElement('img');af.alt='';B.append(af,cv);
 const src=`${BASE}img/m/fin-${OR?'vo':'vt'}.webp`;let s=FIN.S[1];
 // l'image large (1280 × 800) garde les repères de l'image d'origine : 0,86 de sa taille, posée à 564,5 du bord. Sur un écran plus large, elle grandit et rogne du ciel
 const VUE=[0,s.oy,832,931.5],IMG=[0,s.oy,832,931.5];let LA=393,HA=440;const large=()=>{const x=window.Page.x,z=(1280+2*x)/1280;LA=1280+2*x;HA=800;if(window.Page.ET){/* fenêtre étroite : la hauteur entière, la porte au milieu */const l=930.2*LA/800,fl=Math.max(300,LA*.47)+26,m=(fl+LA)/2/LA;VUE.splice(0,4,Math.max(-656.4,432-l*Math.min(.78,m)),s.oy,l,930.2);IMG.splice(0,4,-656.4,s.oy,1488.4,930.2);return}VUE.splice(0,4,-656.4,s.oy+930.2*(1-1/z),1488.4,930.2/z);IMG.splice(0,4,-656.4,s.oy,1488.4,930.2)};if(OR)large();
 const dit=()=>{B.setAttribute('aria-label',tr(s.nom)+'. '+tr(s.phrase))};
 const k=Math.min(2.5,Math.max(1.5,(devicePixelRatio||1)*((window.Page||{}).e||1)));const taille=()=>{const z=OR?Math.min((devicePixelRatio||1)*window.Page.e,2560/LA):k;cv.width=Math.round(LA*z);cv.height=Math.round(HA*z)};taille();
 const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});
 const secours=()=>{af.src=src;const l=R.querySelector('.lv'),p=s.pas[s.pas.length-1].p,q=LA/VUE[2],i=B.querySelector('.fin-l')||B.appendChild(D.createElement('img'));i.className='fin-l';i.alt='';i.src=l.currentSrc||l.src||`${BASE}img/e14/livia.webp`;i.style.cssText=`width:${p[2]*q}px;height:auto;left:${(p[0]-p[2]/2-VUE[0])*q}px;top:${(p[1]-VUE[1]-p[2]*1.349)*q}px`};
 if(!gl){F.change=()=>{dit();secours()};F.change();return}
 const sh=(t,x)=>{const s=gl.createShader(t);gl.shaderSource(s,x);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,FIN.VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FIN.FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P));gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(P,'a'),2,gl.FLOAT,false,0,0);gl.viewport(0,0,cv.width,cv.height);
 const u=new Proxy({},{get:(o,n)=>o[n]!==undefined?o[n]:(o[n]=gl.getUniformLocation(P,n))});['I','A','C','K','F'].forEach((n,i)=>gl.uniform1i(u[n],i));
 const tex=(u0,im,mip,tour)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!mip);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,tour?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t};
 // les tracés d'origine de Livia, en quatre calques : dos du bob, corps, rond, bob
 {const K='#0B0709',M='#FF006E',c=D.createElement('canvas');c.width=c.height=1024;const g=c.getContext('2d');g.lineJoin='round';
  [[0,0,'M29 299C11 312 16 325 26 333C40 346 56 353 84 358L556 358C584 353 600 346 614 333C624 325 629 312 611 299Z',M,19],[1,0,'M320 842L195 675C140 600 77 480 77 385C77 240 185 150 320 150C455 150 563 240 563 385C563 480 500 600 445 675Z','#FFFFFF',28],[0,1,'M405.500 381A85.500 85.500 0 1 1 234.500 381A85.500 85.500 0 1 1 405.500 381Z',M,14],[1,1,'M111 182L133 98C148 45 230 16 320 16C410 16 492 45 507 98L529 182C470 156 390 142 320 142C250 142 170 156 111 182Z',M,20],[1,1,'M111 180L42 262C27 278 17 290 17 304C110 252 220 226 320 226C420 226 530 252 623 304C623 290 613 278 598 262L529 180C470 156 390 142 320 142C250 142 170 156 111 180Z',M,20]].forEach(([x,y,d,f,w])=>{g.setTransform(.58,0,0,.58,x*512+8,y*512+1);const q=new Path2D(d);g.fillStyle=f;g.strokeStyle=K;g.lineWidth=w;g.fill(q);g.stroke(q)});tex(1,c,true)}
 // ---- Livia : élan, vol, écrasement ; le rond part le premier, le bob arrive le dernier
 let T=calme?60:0,x,y,w,z,i,att,vol,co,vco,h,vh,a,va,ex,ey,vx,vy,px,cl,fini,qx,qy,qa,qf,cib,tc,ge=0,po=0,et=0,ch=0,la=false;
 // la vie du bar, sans fin et sans régularité : hasard propre à la page, délais jamais égaux
 let hz=1;const al=()=>{const v=Math.sin(++hz*12.9898)*43758.5453;return v-Math.floor(v)};
 const LUM=[{v:1,p:5,o:0,d:0},{v:1,p:9.5,o:0,d:0}],lampe=(k,dt)=>{const l=LUM[k];if(l.o>0){l.o-=dt;const a=l.d-l.o;l.v=l.o<=0?1:a<.3?(a<.07||a>.14&&a<.2?.08:.85):l.o<.34?(l.o>.24||l.o<.12?.8:.12):.05}else{l.v=1;l.p-=dt;if(l.p<=0){l.d=l.o=1.3+al()*2.2;l.p=(k?9:7)+al()*9}}};
 const pose=()=>{[x,y,w]=s.dep;z=i=att=vol=co=vco=h=vh=a=va=ex=ey=vx=vy=0;px=null;cl=1;fini=la=false;ge=po=et=ch=0;qx=x;qy=y;qa=9;qf=0;cib=[s.pas[0].p[0],s.pas[0].p[1]-60];tc=0;if(calme){[x,y,w]=s.pas[s.pas.length-1].p;fini=true;cl=0;i=s.pas.length;ge=9;po=et=1;qx=x;qy=y;qf=1}};
 const vie=dt=>{T+=dt;qa+=dt;if(calme)return;lampe(0,dt);lampe(1,dt);
  if(!fini){const m=s.pas[i];if(!vol){att+=dt;const A=(m.a||0)+(i?.09:.03);co+=(-.15-co)*Math.min(1,dt*(att>A-.09?24:0));if(att>=A){vol=1e-4;att=0;m.de=[x,y,w];co=-.05;vco=2.6;vh=w*.7}}
   else{vol=Math.min(1,vol+dt/m.d);const e=vol,g=m.de,p=m.p;x=g[0]+(p[0]-g[0])*e;y=g[1]+(p[1]-g[1])*e;w=g[2]+(p[2]-g[2])*e;z=4*m.h*e*(1-e);if(m.c&&e>s.clip||!m.c)cl=0;if(m.c&&m.reste)cl=1;h+=Math.max(0,e-.5)*w*dt*1.6;
    if(vol>=1){vol=0;z=0;vco=-1.15-m.h/w*.55;qx=x;qy=y;qa=0;qf=1;i++;if(i>=s.pas.length)fini=true}}}
  else if(vol){vol=Math.min(1,vol+dt/.46);z=4*w*.42*vol*(1-vol);if(vol>=1){vol=0;z=0;vco=-1.4;qa=0;qf=.8}}
  // une fois dehors : elle soulève son chapeau, la porte se ferme, la lumière s'éteint. Une seconde et demie, une seule fois
    if(fini&&!la&&ge<=9){const b=(a,c)=>{const v=Math.max(0,Math.min(1,(ge-a)/(c-a)));return v*v*(3-2*v)};ge+=dt;ch=b(.1,.36)*(1-b(.86,1.12));po=Math.max(po,Math.pow(b(.3,.86),1.25));et=Math.max(et,ge>.98?(ge<1.03?.75:ge<1.09?.3:Math.min(1,.5+(ge-1.09)*2.2)):0);if(ge<1.35){cib=[x,y-w*.76];tc=T+.5}}
  if(!(att>0&&!vol&&!fini)){vco+=(-co*230-vco*15)*dt;co+=vco*dt}
  vh+=(-h*170-vh*11)*dt;h+=vh*dt;if(h<-w*.012){h=-w*.012;vh=Math.abs(vh)*.3}
  if(fini&&T>tc){const V=s.va,r=Math.abs(Math.sin(Math.floor(T*3)*12.9898)*43758)%1;cib=V[Math.floor(r*V.length)];tc=T+1.7+r*1.9}else if(!fini&&s.pas[i])cib=[s.pas[i].p[0],s.pas[i].p[1]];
  const dx=cib[0]-x,dy=cib[1]-(y-w*.76-z),l=Math.hypot(dx,dy)||1,q=Math.min(1,l/(w*1.1)),tx=dx/l*q*50,ty=dy/l*q*(dy<0?18:44);vx+=((tx-ex)*190-vx*22)*dt;vy+=((ty-ey)*190-vy*22)*dt;ex+=vx*dt;ey+=vy*dt;
  const v=px===null?0:Math.max(-900,Math.min(900,(x-px)/Math.max(dt,.004)));px=x;va+=((dx/l*q*.05+Math.sin(T*1.25)*.028+v/900*.2-a)*60-va*9)*dt;a+=va*dt};
 const f3=(n,...v)=>gl['uniform'+v.length+'f'](u[n],...v);
 const rend=()=>{const re=calme?0:Math.sin(T*2.1)*.012,g=s.ref||[.3,1,.8];f3('T',T);f3('hz',OR?567:376.7);f3('V',...VUE);f3('M',...IMG);f3('L',x,y,w,z);f3('R',1-co*.72-re*.7,1+co+re,a+ch*.085,0);f3('O',ex,ey+ch*16,h*630/w+ch*128,(ex*.045+vx*.004)/57.3-ch*.3);f3('po',po);f3('et',et);f3('Q',qx,qy,qa,qf);f3('G',...g);f3('cl',cl);f3('lu',s.lum*(1-et*.8));f3('vu',la?0:1);f3('ne',LUM[0].v);f3('pl',LUM[1].v);f3('lod',Math.max(0,Math.log2(.58*630/w/(cv.width/VUE[2]))));gl.drawArrays(gl.TRIANGLES,0,3)};
 // ---- la marche : rien ne tourne hors de l'écran ; la sortie part quand la moitié de l'image est visible
 let vis=false,parti=false,der=0,tourne=0,charge=false,pair=0,lent=16,peine=0,av=0;
 const boucle=t=>{tourne=0;if(!vis||D.hidden||!charge){av=0;return}
  // téléphone à la peine pendant une seconde et demie : image un peu moins fine, mouvement gardé
  if(av){const q=t-av;if(q<120)lent+=(q-lent)*.03;if(lent>29&&++peine>45&&cv.width>(OR?1300:600)){peine=0;lent=16;cv.width=Math.round(cv.width*.78);cv.height=Math.round(cv.width*HA/LA);gl.viewport(0,0,cv.width,cv.height)}else if(lent<=29)peine=0}av=t;
  if(fini&&!vol&&ge>1.6&&qa>.8&&(pair^=1)){suite();return}// au repos, une image sur deux suffit
  let dt=der?Math.min(.05,(t-der)/1000):.016;der=t;
  if(!parti)dt=0;T+=parti?0:.016;if(F.fige===undefined)vie(dt);rend();calme||suite()};
 const suite=()=>{if(!tourne)tourne=requestAnimationFrame(boucle)};
 const im3=[src,`${BASE}img/m/ciel.webp`,...['k','f'].map(l=>`${BASE}img/m/fin-${l}${OR?'o':'t'}.webp`)].map(n=>{const im=()=>{const i=new Image;i.src=n;return i.decode().then(()=>i)};/* depuis le fichier, la photo se décode à côté : la page ne s'arrête pas */return window.createImageBitmap?fetch(n).then(r=>r.ok?r.blob():Promise.reject()).then(b=>createImageBitmap(b)).catch(im):im()});const souffle=()=>new Promise(r=>setTimeout(r,34));Promise.all(im3).then(async([a,b,c,d])=>{for(const f of[()=>tex(0,a,true),()=>tex(2,b,false,true),()=>tex(3,c,true),()=>tex(4,d)]){f();await souffle()}for(const i of[a,b,c,d])i.close&&i.close();charge=true;pose();rend();B.classList.add('pret');der=0;suite()},secours);dit();
 F.change=()=>{if(!charge)return;parti=vis&&moitie;pose();rend();der=0;suite()};
 // pour les planches de contrôle : avance la scène d'un temps exact
 F.film=ms=>{F.fige=1;vis=parti=true;for(let j=0;j<ms/8;j++)vie(.008);rend()};F.zero=()=>{F.fige=1;T=0;pose();rend()};F.pieds=()=>[x,y,w,z].map(v=>+v.toFixed(1));
 F.pret=()=>{if(charge&&!vis){parti=false;pose()}};let moitie=false;new IntersectionObserver(E=>{const e=E[E.length-1];vis=e.isIntersecting;moitie=e.intersectionRatio>.55;if(vis&&moitie&&!parti){parti=true}if(!vis&&charge&&F.fige===undefined&&ge<1.2){parti=false;pose()}if(vis){der=0;suite()}},{root:DEF,threshold:[0,.2,.56,.8]}).observe(B);
 D.addEventListener('visibilitychange',()=>{der=0;suite()});
 B.addEventListener('click',e=>{if(calme||!fini||vol)return;const b=B.getBoundingClientRect(),X=VUE[0]+(e.clientX-b.left)/b.width*VUE[2],Y=VUE[1]+(e.clientY-b.top)/b.height*VUE[3];if(!la&&Math.abs(X-x)<w*.8&&Y>y-w*1.6&&Y<y+w*.4){co=-.14;vco=2.6;vh=w*.7;vol=1e-4;ge=-.4}else cib=[X,Y],tc=T+1.6});
 if(OR)addEventListener('page105',()=>{large();taille();gl.viewport(0,0,cv.width,cv.height);charge&&rend()})}
