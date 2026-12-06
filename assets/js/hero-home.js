/* Cabecera de portada: 3 versiones + conmutador */
(function(){
  var d=document,hx=d.getElementById('hx');if(!hx)return;
  var $$=function(s,c){return [].slice.call((c||d).querySelectorAll(s))};
  var KEY='sv-hero',cur=1,timer=null,idx=0;
  var sl=$$('.hv2 .sl'),dots=$$('.hv2 .dots button'),ct=hx.querySelector('.hv2 .ct');
  function show(i){
    idx=(i+sl.length)%sl.length;
    sl.forEach(function(e,k){e.classList.toggle('on',k===idx)});
    dots.forEach(function(e,k){e.classList.toggle('on',k===idx)});
    ct.textContent=sl[idx].getAttribute('data-t')+' →';ct.setAttribute('href',sl[idx].getAttribute('data-h'));
  }
  function auto(){clearInterval(timer);timer=setInterval(function(){show(idx+1)},5500)}
  function set(n,save){
    cur=n;hx.setAttribute('data-v',n);
    $$('.hs-n button').forEach(function(b){b.classList.toggle('on',+b.getAttribute('data-v')===n)});
    clearInterval(timer);
    if(n===2){sl.forEach(function(e){e.loading='eager'});auto()}
    if(save){try{localStorage.setItem(KEY,n)}catch(e){}}
  }
  var q=(location.search.match(/[?&]h=([123])/)||[])[1],st=null;
  try{st=localStorage.getItem(KEY)}catch(e){}
  set(+(q||st||1),false);
  hx.querySelector('#hsGo').addEventListener('click',function(){set(cur%3+1,true)});
  $$('.hs-n button').forEach(function(b){b.addEventListener('click',function(){set(+b.getAttribute('data-v'),true)})});
  dots.forEach(function(b,k){b.addEventListener('click',function(){show(k);if(cur===2)auto()})});
})();
