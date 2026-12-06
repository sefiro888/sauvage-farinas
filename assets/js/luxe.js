/* Sauvage Fariñas · interacciones */
(function(){
  var d=document,w=window,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var reduce=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* intro (una vez por sesión) */
  var sp=$('#splash');
  if(sp){
    var seen=false;try{seen=sessionStorage.getItem('sf-intro')}catch(e){}
    if(seen||reduce){sp.remove()}else{
      d.body.style.overflow='hidden';
      setTimeout(function(){sp.classList.add('out');d.body.style.overflow='';try{sessionStorage.setItem('sf-intro','1')}catch(e){};setTimeout(function(){sp.remove()},1000)},2900);
      sp.addEventListener('click',function(){sp.classList.add('out');d.body.style.overflow=''});
    }
  }

  /* cabecera, progreso, subir */
  var hdr=$('.hdr'),prog=$('#prog'),top=$('.totop');
  function onScroll(){
    var y=w.scrollY||d.documentElement.scrollTop,h=d.documentElement.scrollHeight-w.innerHeight;
    if(hdr)hdr.classList.toggle('solid',y>40);
    if(prog)prog.style.width=(h>0?y/h*100:0)+'%';
    if(top)top.classList.toggle('on',y>900);
    if(!reduce&&w.innerWidth>900){$$('.wm[data-p]').forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<-200||r.top>w.innerHeight+200)return;var k=parseFloat(e.dataset.p)||.06;e.style.transform='translate3d(0,'+((r.top+r.height/2-w.innerHeight/2)*-k)+'px,0) rotate('+(e.dataset.rot||0)+'deg)'})}
    steps();
  }
  w.addEventListener('scroll',function(){if(!onScroll.t){onScroll.t=requestAnimationFrame(function(){onScroll.t=0;onScroll()})}},{passive:true});
  if(top)top.addEventListener('click',function(){w.scrollTo({top:0,behavior:'smooth'})});

  /* menú móvil */
  var bg=$('.burger'),mn=$('.mnav');
  if(bg&&mn){bg.addEventListener('click',function(){var o=mn.classList.toggle('open');bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':''});
    $$('a',mn).forEach(function(a){a.addEventListener('click',function(){mn.classList.remove('open');bg.classList.remove('open');d.body.style.overflow=''})})}

  /* revelar al hacer scroll */
  var io='IntersectionObserver' in w?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'}):null;
  $$('[data-r]').forEach(function(e){io?io.observe(e):e.classList.add('in')});

  /* contadores */
  var co='IntersectionObserver' in w?new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);var el=e.target,to=parseFloat(el.dataset.to),dec=(el.dataset.dec|0),t0=null,suf=el.dataset.suf||'';
    function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1600),v=to*(1-Math.pow(1-p,3));el.textContent=(dec?v.toFixed(dec).replace('.',','):Math.round(v).toLocaleString('es-ES'))+suf;if(p<1)requestAnimationFrame(f)}
    reduce?(el.textContent=to.toLocaleString('es-ES')+suf):requestAnimationFrame(f)})},{threshold:.5}):null;
  $$('[data-to]').forEach(function(e){co&&co.observe(e)});

  /* pasos animados */
  var stepBox=$$('.steps');
  function steps(){stepBox.forEach(function(b){var r=b.getBoundingClientRect(),p=Math.max(0,Math.min(1,(w.innerHeight*.75-r.top)/(r.height+w.innerHeight*.2)));b.style.setProperty('--p',(p*100)+'%');var s=$$('.step',b);s.forEach(function(x,i){x.classList.toggle('act',p>(i)/s.length+.04)})})}

  /* palabras que rotan */
  $$('.rot').forEach(function(el){var ws=(el.dataset.w||'').split('|'),i=0;if(ws.length<2||reduce)return;setInterval(function(){el.style.transition='opacity .4s,transform .4s';el.style.opacity=0;el.style.transform='translateY(10px)';setTimeout(function(){i=(i+1)%ws.length;el.textContent=ws[i];el.style.opacity=1;el.style.transform='none'},420)},2600)});

  /* inclinación 3D */
  if(!reduce&&w.matchMedia('(hover:hover)').matches){$$('.card,.prod,.scl').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(900px) rotateY('+x*7+'deg) rotateX('+(-y*7)+'deg) translateY(-8px)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})}

  /* estado abierto/cerrado (horario del cartel de la fachada) y fila de hoy */
  var H={1:[[570,840],[1020,1200]],2:[[570,840],[1020,1200]],3:[[570,840],[1020,1200]],4:[[570,840],[1020,1200]],5:[[570,840],[1020,1200]],6:[[570,840]],0:[]};
  var now=new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Madrid'})),dow=now.getDay(),m=now.getHours()*60+now.getMinutes();
  var slots=H[dow]||[],open=slots.some(function(s){return m>=s[0]&&m<s[1]});
  var txt=open?'Abierto ahora':'Cerrado ahora';
  if(!open){var nx=null;for(var k=0;k<7&&!nx;k++){var dd=(dow+k)%7,ss=H[dd]||[];for(var j=0;j<ss.length;j++){if(k>0||ss[j][0]>m){nx={k:k,s:ss[j][0]};break}}}if(nx){var hh=Math.floor(nx.s/60),mm=('0'+nx.s%60).slice(-2);txt+=' · abre '+(nx.k==0?'hoy':nx.k==1?'mañana':['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][(dow+nx.k)%7])+' a las '+hh+':'+mm}}
  $$('.status').forEach(function(e){e.classList.add(open?'open':'closed');var t=$('.t',e);if(t)t.textContent=txt});
  $$('.hours tr[data-d]').forEach(function(r){if(+r.dataset.d===dow)r.classList.add('today')});

  /* galería: filtros + visor */
  var fb=$$('.filters button'),figs=$$('.masonry figure');
  fb.forEach(function(b){b.addEventListener('click',function(){fb.forEach(function(x){x.classList.remove('on')});b.classList.add('on');var f=b.dataset.f;figs.forEach(function(g){g.classList.toggle('hide',f!=='all'&&g.dataset.c.indexOf(f)<0)})})});
  var lb=$('#lb'),cur=0;
  function vis(){return figs.filter(function(g){return !g.classList.contains('hide')})}
  function show(i){var v=vis();if(!v.length)return;cur=(i+v.length)%v.length;var g=v[cur];$('img',lb).src=g.dataset.big||$('img',g).src;$('p',lb).textContent=g.dataset.t||'';lb.classList.add('on')}
  if(lb){figs.forEach(function(g){g.addEventListener('click',function(){show(vis().indexOf(g))})});
    $('.x',lb).onclick=function(){lb.classList.remove('on')};$('.pv',lb).onclick=function(){show(cur-1)};$('.nx',lb).onclick=function(){show(cur+1)};
    lb.addEventListener('click',function(e){if(e.target===lb)lb.classList.remove('on')});
    d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)})}

  /* formulario → WhatsApp (sin servidor) */
  var f=$('#cita');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();var v=function(n){return (f.elements[n]||{}).value||''};if(!v('nombre').trim()){f.elements.nombre.focus();return}
    var t='Hola, soy '+v('nombre')+'. Me gustaría pedir cita para: '+v('servicio')+(v('dia')?' ('+v('dia')+')':'')+'.'+(v('mensaje')?' '+v('mensaje'):'');
    w.open('https://wa.me/'+f.dataset.wa+'?text='+encodeURIComponent(t),'_blank','noopener')})}
  onScroll();
})();

/* ===== menú de pantalla completa, mega menú con vista previa y guía ===== */
(function(){
  var d=document,$=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var b=d.body,btn=$('.burger'),fm=$('.fmenu');
  function setOpen(o){b.classList.toggle('menu-open',o);if(btn)btn.setAttribute('aria-expanded',o);if(fm)fm.setAttribute('aria-hidden',!o)}
  if(btn&&fm){btn.addEventListener('click',function(){setOpen(!b.classList.contains('menu-open'))});
    $('.fm-x',fm).addEventListener('click',function(){setOpen(false)});var mx=$('.fmm-x',fm);if(mx)mx.addEventListener('click',function(){setOpen(false)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
    $$('a',fm).forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
    var tg=$('.fm-tg',fm),sub=$('.fm-sub',fm);
    tg.addEventListener('click',function(){var o=!sub.classList.contains('open');sub.classList.toggle('open',o);tg.setAttribute('aria-expanded',o)});
    /* vista previa */
    var A=$('.fm-img .a',fm),B=$('.fm-img .b',fm),cap=$('.fm-cap',fm),ul=$('.fm-subs',fm),cur=A,last='';
    function subsHTML(s){if(!s)return '';return s.split('||').map(function(x){var p=x.split('::');return '<li><a href="'+p[0]+'">'+p[1]+'</a></li>'}).join('')}
    function preview(el){var img=el.getAttribute('data-img');if(!img||img===last)return;last=img;var n=cur===A?B:A;n.src=img;n.classList.add('on');cur.classList.remove('on');cur=n;
      $('h5',cap).textContent=el.getAttribute('data-t')||'';$('p',cap).textContent=el.getAttribute('data-r2')||'';ul.innerHTML=subsHTML(el.getAttribute('data-sub'));}
    $$('[data-img]',fm).forEach(function(a){a.addEventListener('mouseenter',function(){preview(a)});a.addEventListener('focus',function(){preview(a)})});
    /* en el menú móvil sin hover, abre servicios con un toque */
  }
  /* mega menú: vista previa al pasar */
  var mg=$('.mega');
  if(mg){var im=$('.mg-prev img',mg),h=$('.mg-txt h5',mg),p=$('.mg-txt p',mg),u=$('.mg-txt ul',mg);
    $$('.mg-col a',mg).forEach(function(a){function go(){$$('.mg-col a.hv',mg).forEach(function(x){x.classList.remove('hv')});a.classList.add('hv');im.src=a.getAttribute('data-img');h.textContent=a.getAttribute('data-t');p.textContent=a.getAttribute('data-r2');var s=a.getAttribute('data-sub');u.innerHTML=s?s.split('||').map(function(x){var q=x.split('::');return '<li><a href="'+q[0]+'">'+q[1]+'</a></li>'}).join(''):''}
      a.addEventListener('mouseenter',go);a.addEventListener('focus',go)})}
  /* scroll-spy de la guía */
  var links=$$('.gl-st a');
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(x){x.classList.remove('on')});var a=map[e.target.id];if(a){a.classList.add('on');var ol=a.closest('ol');if(ol&&ol.scrollWidth>ol.clientWidth)ol.scrollLeft=a.offsetLeft-40}}})},{rootMargin:'-30% 0px -60% 0px'});
    $$('.det').forEach(function(x){so.observe(x)})}
})();

/* botón flotante de redes */
(function(){var d=document,dial=d.getElementById('dial');if(!dial)return;var b=dial.querySelector('.dm');
  b.addEventListener('click',function(e){e.stopPropagation();var o=dial.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  d.addEventListener('click',function(e){if(!dial.contains(e.target)){dial.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  d.addEventListener('keydown',function(e){if(e.key==='Escape')dial.classList.remove('open')});
})();
