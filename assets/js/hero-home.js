/* Cabecera de portada: 6 versiones + conmutador */
(function(){
  var d=document,hx=d.getElementById('hx');if(!hx)return;
  var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var KEY='sv-hero2',ORD=[7,8,9,10,11,12,13,1,2,3,4,5,6],cur=7,t9=null,t10=null,t13=null,raf12=null,timer=null,idx=0,ptimer=null,pi=0;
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
  /* 9 · cine */
  var s9=$$('.hv9 .s9'),n9=$$('.hv9 .nav9 li'),c9=hx.querySelector('.hv9 .cap9'),i9=0;
  function go9(i){i9=(i+s9.length)%s9.length;c9.classList.add('sw');
    setTimeout(function(){var s=s9[i9];d.getElementById('n9').textContent=('0'+(i9+1)).slice(-2);d.getElementById('t9').textContent=s.getAttribute('data-t');d.getElementById('d9').textContent=s.getAttribute('data-d');d.getElementById('g9').setAttribute('href',s.getAttribute('data-k')+'.html');c9.classList.remove('sw')},350);
    s9.forEach(function(e,k){e.classList.toggle('on',k===i9)});n9.forEach(function(e,k){e.classList.remove('on');if(k===i9){void e.offsetWidth;e.classList.add('on')}})}
  n9.forEach(function(li,k){li.querySelector('button').addEventListener('click',function(){go9(k);auto9()})});
  function auto9(){clearInterval(t9);t9=setInterval(function(){go9(i9+1)},6000)}
  /* 10 · órbita */
  var d10=$$('.hv10 .d10'),j10=0;
  function auto10(){clearInterval(t10);t10=setInterval(function(){d10[j10].classList.remove('on');j10=(j10+1)%d10.length;d10[j10].classList.add('on')},3500)}
  /* 11 · polaroids */
  var po=$$('.hv11 .po');
  hx.addEventListener('mousemove',function(e){
    if(cur!==11||reduce)return;var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
    po.forEach(function(p){var k=+p.getAttribute('data-d')*14;p.style.setProperty('--px',(-x*k)+'px');p.style.setProperty('--py',(-y*k)+'px')});
  });
  /* 12 · linterna */
  var h12=hx.querySelector('.hv12'),mx=null,my=null,lastMove=0;
  if(h12)h12.addEventListener('mousemove',function(e){var r=h12.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;lastMove=Date.now();h12.style.setProperty('--lx',mx+'px');h12.style.setProperty('--ly',my+'px')});
  function loop12(t){
    raf12=null;if(cur!==12||!h12)return;
    if(Date.now()-lastMove>2500){var w=h12.clientWidth,h=h12.clientHeight;h12.style.setProperty('--lx',(w*(.5+.34*Math.sin(t/1900)))+'px');h12.style.setProperty('--ly',(h*(.46+.3*Math.sin(t/1300+1)))+'px')}
    if(!reduce)raf12=requestAnimationFrame(loop12);
  }
  /* 13 · lista */
  var pv=$$('.hv13 .pv'),la=$$('.hv13 .ls13 a'),k13=0;
  function on13(i){k13=i;pv.forEach(function(e,k){e.classList.toggle('on',k===i)});la.forEach(function(e,k){e.classList.toggle('on',k===i)})}
  function auto13(){clearInterval(t13);t13=setInterval(function(){on13((k13+1)%la.length)},2800)}
  la.forEach(function(a,k){a.addEventListener('mouseenter',function(){clearInterval(t13);on13(k)});a.addEventListener('focus',function(){clearInterval(t13);on13(k)})});
  var ol=hx.querySelector('.ls13');if(ol)ol.addEventListener('mouseleave',function(){if(cur===13)auto13()});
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
    clearInterval(timer);clearInterval(ptimer);clearInterval(t9);clearInterval(t10);clearInterval(t13);
    if(n===9){auto9()}if(n===10){auto10()}if(n===13){on13(0);auto13()}if(n===12&&!raf12)raf12=requestAnimationFrame(loop12);
    var ab=hx.querySelector('.hs-n button.on');if(ab){var bx=ab.parentNode;bx.scrollLeft=ab.offsetLeft-bx.clientWidth/2+ab.offsetWidth/2}
    if(n===2){sl.forEach(function(e){e.loading='eager'});auto()}
    if(n===5){openPn(0);autoPn()}
    $$('.hv'+n+' img[loading=lazy]').forEach(function(e){e.loading='eager'});
    dust();
    if(save){try{localStorage.setItem(KEY,n)}catch(e){}}
  }
  var q=(location.search.match(/[?&]h=(1[0-3]|[1-9])/)||[])[1],s0=null;
  try{s0=localStorage.getItem(KEY)}catch(e){}
  set(+(q||s0||7),false);
  hx.querySelector('#hsGo').addEventListener('click',function(){set(ORD[(ORD.indexOf(cur)+1)%ORD.length],true)});
  $$('.hs-n button').forEach(function(b){b.addEventListener('click',function(){set(+b.getAttribute('data-v'),true)})});
  dots.forEach(function(b,k){b.addEventListener('click',function(){show(k);if(cur===2)auto()})});
  window.addEventListener('resize',function(){cvs.forEach(size)});
})();
