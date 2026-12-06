/* Cabecera de portada: 6 versiones + conmutador */
(function(){
  var d=document,hx=d.getElementById('hx');if(!hx)return;
  var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var KEY='sv-hero',N=6,cur=1,timer=null,idx=0,ptimer=null,pi=0;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* 2 · galería */
  var sl=$$('.hv2 .sl'),dots=$$('.hv2 .dots button'),ct=hx.querySelector('.hv2 .ct');
  function show(i){
    idx=(i+sl.length)%sl.length;
    sl.forEach(function(e,k){e.classList.toggle('on',k===idx)});
    dots.forEach(function(e,k){e.classList.toggle('on',k===idx)});
    ct.textContent=sl[idx].getAttribute('data-t')+' →';ct.setAttribute('href',sl[idx].getAttribute('data-h'));
  }
  function auto(){clearInterval(timer);timer=setInterval(function(){show(idx+1)},5500)}
  /* 5 · paneles */
  var pns=$$('.hv5 .pn');
  function openPn(i){pi=i;pns.forEach(function(e,k){e.classList.toggle('on',k===i)})}
  function autoPn(){clearInterval(ptimer);ptimer=setInterval(function(){openPn((pi+1)%pns.length)},3600)}
  pns.forEach(function(e,k){
    e.addEventListener('mouseenter',function(){clearInterval(ptimer);openPn(k)});
    e.addEventListener('focus',function(){clearInterval(ptimer);openPn(k)});
    e.addEventListener('click',function(ev){if(!e.classList.contains('on')){ev.preventDefault();clearInterval(ptimer);openPn(k)}});
  });
  var pw=hx.querySelector('.pns');if(pw)pw.addEventListener('mouseleave',function(){if(cur===5)autoPn()});
  /* 6 · parallax con el ratón */
  var st6=hx.querySelector('.hv6 .stage'),mk=$$('.hv6 .wmk');
  hx.addEventListener('mousemove',function(e){
    if(cur!==6||reduce||!st6)return;
    var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
    mk.forEach(function(m){var k=+m.getAttribute('data-d')*16;m.style.transform='translate3d('+(-x*k*2)+'px,'+(-y*k*2)+'px,0)'});
  });
  /* polvo dorado */
  var cvs=$$('canvas.dust'),raf=null,parts=[];
  function size(c){var r=c.parentNode.getBoundingClientRect();c.width=r.width;c.height=r.height}
  function frame(){
    raf=null;var c=cvs.filter(function(c){return c.offsetParent!==null})[0];if(!c)return;
    var x=c.getContext('2d');if(c.width!==c.parentNode.clientWidth)size(c);
    x.clearRect(0,0,c.width,c.height);
    if(!parts.length){for(var i=0;i<70;i++)parts.push({x:Math.random(),y:Math.random(),r:Math.random()*2+.4,v:Math.random()*.0004+.00008,a:Math.random()*6.28})}
    parts.forEach(function(p){p.y-=p.v*16;p.a+=.02;if(p.y<-.02){p.y=1.02;p.x=Math.random()}
      var px=p.x*c.width+Math.sin(p.a)*10,py=p.y*c.height;
      x.beginPath();x.fillStyle='rgba(216,182,134,'+(.25+.5*Math.abs(Math.sin(p.a)))+')';x.arc(px,py,p.r,0,6.28);x.fill()});
    if(!reduce)raf=requestAnimationFrame(frame);
  }
  function dust(){if(raf)cancelAnimationFrame(raf);raf=null;if(cur===4||cur===6)frame()}
  /* cambio */
  function set(n,save){
    cur=n;hx.setAttribute('data-v',n);
    $$('.hs-n button').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-v')===n)});
    clearInterval(timer);clearInterval(ptimer);
    if(n===2){sl.forEach(function(e){e.loading='eager'});auto()}
    if(n===5){openPn(0);autoPn()}
    $$('.hv'+n+' img[loading=lazy]').forEach(function(e){e.loading='eager'});
    dust();
    if(save){try{localStorage.setItem(KEY,n)}catch(e){}}
  }
  var q=(location.search.match(/[?&]h=([1-6])/)||[])[1],s0=null;
  try{s0=localStorage.getItem(KEY)}catch(e){}
  set(+(q||s0||1),false);
  hx.querySelector('#hsGo').addEventListener('click',function(){set(cur%N+1,true)});
  $$('.hs-n button').forEach(function(b){b.addEventListener('click',function(){set(+b.getAttribute('data-v'),true)})});
  dots.forEach(function(b,k){b.addEventListener('click',function(){show(k);if(cur===2)auto()})});
  window.addEventListener('resize',function(){cvs.forEach(size)});
})();
