/* Spot 105 · traduction native du site vitrine, FR / EN / ES (04/12/2026).
   Le HTML reste écrit en français. Chaque page porte ses dictionnaires dans des blocs
   <script type="application/json" class="s105-i18n">{"en":{"texte FR":"texte EN"},"es":{…},"re":[["^motif FR$","EN $1","ES $1"]]}</script>
   (le $1 d'un motif est lui-même traduit s'il est connu : un nom de ville, par exemple).
   En français, rien n'est réécrit. En anglais ou en espagnol, les textes, alt, aria-label, placeholder, title
   et meta description sont remplacés au moment où ils entrent dans la page (MutationObserver posé dans <head>),
   donc avant le premier affichage, y compris ce que les scripts écrivent ensuite (stories, formulaire…).
   Langue : ?lang=xx dans l'adresse, sinon le choix mémorisé (localStorage s105_lang), sinon la langue du
   navigateur si elle est en/es, sinon fr. La pastille .lgs (FR · EN · ES) est écrite en dur dans chaque en-tête. */
(function(){
  var d=document,H=d.documentElement,K='s105_lang',L=['fr','en','es'];
  function lit(){try{return localStorage.getItem(K)}catch(e){return null}}
  function ecrit(v){try{localStorage.setItem(K,v)}catch(e){}}
  var q=(/[?&]lang=(fr|en|es)(?:[&#]|$)/.exec(location.search)||[])[1];
  var h=(/^#(fr|en|es)$/.exec(location.hash)||[])[1];
  var nav=String((navigator.languages&&navigator.languages[0])||navigator.language||'').slice(0,2).toLowerCase();
  /* 04/12 (Vincent) : un navigateur ni fr, ni en, ni es reçoit l'anglais (avant : le français) */
  var st=lit(),lang=q||h||(L.indexOf(st)>=0?st:(!nav||nav==='fr'?'fr':(nav==='es'?'es':'en')));
  if(q||h)ecrit(lang);
  H.lang=lang;H.setAttribute('data-lang',lang);
  /* 04/12 (Vincent) : nos trois langues sont écrites à la main, la traduction automatique du navigateur ne doit pas les réécrire
     (Chrome traduisait la page anglaise vers le français avec d'autres mots, et les phrases débordaient).
     Navigateur fr / en / es : traduction automatique bloquée. Autre langue : on la laisse, sur la page anglaise. */
  if(!nav||L.indexOf(nav)>=0){H.setAttribute('translate','no');var nt=function(){H.classList.add('notranslate')};nt();d.addEventListener('DOMContentLoaded',nt);
    var mt=d.createElement('meta');mt.name='google';mt.content='notranslate';(d.head||H).appendChild(mt)}

  /* la pastille : les 3 langues toujours visibles, comme dans l'appli (04/12)  */
  /* 04/12 (Vincent) : pastille comme dans l'appli (Profil › Langue) : les 3 langues toujours visibles, on passe de l'une à l'autre d'un tap */
  var css='.lgs{position:relative;flex:none;display:block;margin:0 6px 0 auto;z-index:60}'
  +'.lgs-l{display:flex;gap:2px;padding:2px;border-radius:999px;background:rgba(255,255,255,.12);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}'
  +'.lgs a{position:relative;display:flex;align-items:center;justify-content:center;min-width:36px;height:30px;padding:0 8px;border-radius:999px;color:rgba(255,255,255,.82);text-decoration:none;font:600 13px/1 -apple-system,BlinkMacSystemFont,"SF Pro Text",Inter,system-ui,sans-serif;letter-spacing:.02em;-webkit-tap-highlight-color:transparent;transition:background .2s,color .2s}'
  +'.lgs a:after{content:"";position:absolute;left:0;right:0;top:-7px;bottom:-7px}'
  +'.lgs b{font-weight:inherit}'
  +'html[data-lang=fr] .lgs a[hreflang=fr],html[data-lang=en] .lgs a[hreflang=en],html[data-lang=es] .lgs a[hreflang=es]{background:#fff;color:#14101A;box-shadow:0 1px 3px rgba(0,0,0,.25)}'
  +'.lgs a:focus-visible{outline:2px solid #fff;outline-offset:1px}'
  +'@media (max-width:500px){.lgs{margin:0 4px 0 auto}.lgs-l{gap:0;padding:2px}.lgs a{min-width:0;width:29px;height:26px;padding:0;font-size:11.5px;letter-spacing:0}.haut{gap:6px}div.haut{padding-inline:14px}.marque{white-space:nowrap;font-size:17px;gap:6px;letter-spacing:.03em}.marque .pin{width:15px;height:auto}.haut .pilule{white-space:nowrap;font-size:15px;letter-spacing:.04em;padding:9px 11px 7px}.menu .pil{white-space:nowrap}}'
  +'@media (max-width:390px){.marque{font-size:15.5px;letter-spacing:.02em}.haut .pilule{font-size:13.5px;letter-spacing:.03em;padding:9px 9px 7px}.lgs a{width:27px}}';
  var s=d.createElement('style');s.textContent=css;(d.head||H).appendChild(s);

  /* ── traduction ── */
  var D={},RE=[],col=lang==='en'?1:2;
  function norm(x){return String(x).replace(/[\s  ]+/g,' ').trim()}
  function charge(el){if(!el||el.__s105)return;var j;try{j=JSON.parse(el.textContent)}catch(e){return}el.__s105=1;
    var m=j[lang]||{};for(var k in m)D[norm(k)]=m[k];
    (j.re||[]).forEach(function(r){RE.push([new RegExp(r[0]),r[col]])})}
  /* les grands nombres : « 5 887 » → 5,887 (en) / 5.887 (es) */
  RE.push([/^(\d{1,3}(?: \d{3})+)$/,null]);
  function T(x){if(lang==='fr'||x==null)return x;var n=norm(x);if(!n||!/[A-Za-zÀ-ɏ0-9]/.test(n))return x;var v=D[n];
    if(v==null)for(var i=0;i<RE.length;i++){var m=RE[i][0].exec(n);if(!m)continue;
      if(RE[i][1]===null){v=m[1].replace(/ /g,lang==='en'?',':'.');break}
      v=RE[i][1].replace(/\$(\d)/g,function(_,g){var c=m[+g]||'',t=D[norm(c)];return t!=null?t:c});break}
    if(v==null)return x;
    return /^[\s ]*/.exec(x)[0]+v+/[\s ]*$/.exec(x)[0]}
  window.S105T=T;window.S105L=lang;
  if(lang!=='fr'){
    var SAUTE={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1,PRE:1},AT=['alt','aria-label','placeholder','title'],
        META=/^(description|og:title|og:description|og:image:alt|twitter:title|twitter:description)$/;
    var estDico=function(n){return n&&n.nodeName==='SCRIPT'&&n.classList&&n.classList.contains('s105-i18n')};
    var attrs=function(el){for(var i=0;i<AT.length;i++){var v=el.getAttribute(AT[i]);if(v){var t=T(v);if(t!==v)el.setAttribute(AT[i],t)}}
      if(el.nodeName==='META'&&META.test(el.getAttribute('name')||el.getAttribute('property')||'')){var c=el.getAttribute('content'),u=T(c);if(u!==c)el.setAttribute('content',u)}};
    var garde=function(n){for(var p=n.parentNode;p&&p.nodeType===1;p=p.parentNode){if(SAUTE[p.nodeName]||(p!==d.documentElement&&p.getAttribute('translate')==='no'))return false}return true};
    var texte=function(n){if(!garde(n))return;var v=n.nodeValue,t=T(v);if(t!==v)n.nodeValue=t};
    var tout=function(r){if(!r)return;if(r.nodeType===3){texte(r);return}if(r.nodeType!==1)return;
      if(estDico(r)){charge(r);return}if(SAUTE[r.nodeName]||(r!==d.documentElement&&r.getAttribute('translate')==='no'))return;attrs(r);
      var w=d.createTreeWalker(r,5,{acceptNode:function(x){return x.nodeType===1&&(SAUTE[x.nodeName]||(x!==d.documentElement&&x.getAttribute('translate')==='no'))?2:1}}),x;
      while((x=w.nextNode()))x.nodeType===3?texte(x):attrs(x)};
    [].forEach.call(d.querySelectorAll('script.s105-i18n'),charge);
    tout(H);
    new MutationObserver(function(rs){
      rs.forEach(function(r){[].forEach.call(r.addedNodes||[],function(n){if(estDico(n))charge(n);else if(n.nodeType===3&&estDico(n.parentNode))charge(n.parentNode)});
        if(r.type==='characterData'&&estDico(r.target.parentNode))charge(r.target.parentNode)});
      rs.forEach(function(r){if(r.type==='childList')[].forEach.call(r.addedNodes,tout);else if(r.type==='characterData')texte(r.target);else attrs(r.target)});
    }).observe(H,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT.concat(['content'])});
    d.addEventListener('DOMContentLoaded',function(){[].forEach.call(d.querySelectorAll('script.s105-i18n'),charge);tout(d.head);tout(d.body)});
  }

  /* ── la pastille ── */
  function pastilles(){return [].slice.call(d.querySelectorAll('.lgs'))}
  function ferme(){pastilles().forEach(function(p){p.classList.remove('ouvert');var c=p.querySelector('[aria-current]');c&&c.setAttribute('aria-expanded','false')})}
  d.addEventListener('DOMContentLoaded',function(){
    pastilles().forEach(function(p){[].forEach.call(p.querySelectorAll('a[hreflang]'),function(a){
      if(a.getAttribute('hreflang')===lang){a.setAttribute('aria-current','true');a.setAttribute('aria-expanded','false')}})});
    var y=null;try{y=sessionStorage.getItem('s105_y');sessionStorage.removeItem('s105_y')}catch(e){}
    if(y!==null)addEventListener('load',function(){scrollTo(0,+y)});
  });
  d.addEventListener('click',function(ev){
    var a=ev.target.closest&&ev.target.closest('.lgs a[hreflang]');
    if(!a){if(!(ev.target.closest&&ev.target.closest('.lgs')))ferme();return}
    var p=a.closest('.lgs'),v=a.getAttribute('hreflang'),
        puce=getComputedStyle(p.querySelector('.lgs-l')).position==='absolute';
    ev.preventDefault();
    if(puce&&!p.classList.contains('ouvert')){p.classList.add('ouvert');a.setAttribute('aria-expanded','true');return}
    if(v===lang){ferme();return}
    ecrit(v);
    try{sessionStorage.setItem('s105_y',String(Math.round(scrollY)))}catch(e){}
    var u=location.pathname+location.search.replace(/([?&])lang=(fr|en|es)&?/,'$1').replace(/[?&]$/,'')+(/^#(fr|en|es)$/.test(location.hash)?'':location.hash);
    try{history.replaceState(null,'',u)}catch(e){}
    location.reload();
  });
  d.addEventListener('keydown',function(ev){if(ev.key==='Escape')ferme()});
})();
