/* Capa de vida extra: foco dorado y tilt en tarjetas, botones magnéticos, parallax suave en fotos */
(function(){
  var d=document,w=window,$$=function(s){return [].slice.call(d.querySelectorAll(s))};
  var fine=w.matchMedia&&w.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!fine||reduce)return;
  $$('.inc-t,.scard,.card,.step').forEach(function(c){
    c.addEventListener('mousemove',function(e){
      var r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      c.style.setProperty('--mx',x+'px');c.style.setProperty('--my',y+'px');
      var rx=((y/r.height)-.5)*-6,ry=((x/r.width)-.5)*6;
      c.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-6px)';
    });
    c.addEventListener('mouseleave',function(){c.style.transform=''});
  });
  $$('.btn').forEach(function(b){
    b.addEventListener('mousemove',function(e){
      var r=b.getBoundingClientRect();
      b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)';
    });
    b.addEventListener('mouseleave',function(){b.style.transform=''});
  });
  var fr=$$('.frame img');
  function par(){
    fr.forEach(function(i){
      var r=i.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>w.innerHeight)return;
      var k=(r.top+r.height/2-w.innerHeight/2)/w.innerHeight;
      i.style.transform='translate3d(0,'+(k*-22)+'px,0) scale(1.08)';
    });
  }
  w.addEventListener('scroll',function(){w.requestAnimationFrame(par)},{passive:true});par();
})();

/* Reels: el iframe de Instagram solo se carga al pulsar */
(function(){
  document.querySelectorAll('.reel').forEach(function(b){
    b.addEventListener('click',function(){
      if(b.querySelector('iframe'))return;
      var f=document.createElement('iframe');f.src='https://www.instagram.com/reel/'+b.getAttribute('data-code')+'/embed/';
      f.allow='autoplay; encrypted-media';f.loading='lazy';f.title='Reel de Instagram';
      b.innerHTML='';b.appendChild(f);
    });
  });
})();
