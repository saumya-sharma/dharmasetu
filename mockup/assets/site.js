(function(){
  var d=document,h=d.documentElement;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
  // header
  var top=d.getElementById('top');
  function sc(){if(top)top.classList.toggle('scrolled',window.scrollY>8)}
  sc();window.addEventListener('scroll',sc,{passive:true});
  // dropdown
  var dd=d.querySelector('.dd'),btn=dd&&dd.querySelector('.dd-btn');
  function closeDD(){if(btn){btn.setAttribute('aria-expanded','false');dd.classList.remove('open')}}
  if(btn){
    var tIn=0;btn.addEventListener('click',function(e){e.stopPropagation();if(Date.now()-tIn<600)return;var o=btn.getAttribute('aria-expanded')==='true';if(o)closeDD();else{btn.setAttribute('aria-expanded','true');dd.classList.add('open')}});
    d.addEventListener('click',function(e){if(!dd.contains(e.target))closeDD()});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){closeDD();closeDr()}});
    dd.addEventListener('mouseenter',function(){tIn=Date.now();if(window.matchMedia('(hover:hover)').matches){btn.setAttribute('aria-expanded','true');dd.classList.add('open')}});
    dd.addEventListener('mouseleave',function(){if(window.matchMedia('(hover:hover)').matches)closeDD()});
  }
  // drawer
  var dr=d.getElementById('drawer'),bg=d.querySelector('.burger');
  function openDr(){if(!dr)return;dr.hidden=false;requestAnimationFrame(function(){dr.classList.add('open')});bg.setAttribute('aria-expanded','true');h.classList.add('noscroll');var c=dr.querySelector('.dr-close');c&&c.focus()}
  function closeDr(){if(!dr||dr.hidden)return;dr.classList.remove('open');bg.setAttribute('aria-expanded','false');h.classList.remove('noscroll');setTimeout(function(){dr.hidden=true},260);bg.focus()}
  if(bg&&dr){bg.addEventListener('click',openDr);dr.querySelector('.dr-close').addEventListener('click',closeDr);dr.addEventListener('click',function(e){if(e.target===dr)closeDr()});dr.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){h.classList.remove('noscroll')})})}
  // active nav
  var here=location.pathname.replace(/index\.html$/,'');
  d.querySelectorAll('.nav>a').forEach(function(a){var p=new URL(a.getAttribute('href'),location.href).pathname.replace(/index\.html$/,'');if(p!==new URL('./',location.href).pathname&&(here===p||here.indexOf(p)===0))a.setAttribute('aria-current','page')});
  var pp=h.getAttribute('data-page-path');
  if(pp&&dd){dd.classList.add('active')}
  // filters
  d.querySelectorAll('[data-filters]').forEach(function(g){
    var key=g.getAttribute('data-filters'),tg=d.querySelector('[data-filter-target="'+key+'"]');if(!tg)return;
    var empty=d.querySelector('.empty');
    g.addEventListener('click',function(e){var bt=e.target.closest('button[data-f]');if(!bt)return;
      g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===bt?'true':'false')});
      var f=bt.getAttribute('data-f'),n=0;
      tg.children.forEach?0:0;
      Array.prototype.forEach.call(tg.children,function(c){var ok=f==='all'||c.getAttribute('data-cat')===f;c.hidden=!ok;if(ok)n++});
      if(empty)empty.hidden=n>0;
    });
  });
  // rail
  var rail=d.querySelector('[data-rail-el]');
  if(rail){d.querySelectorAll('[data-rail]').forEach(function(b){b.addEventListener('click',function(){var w=rail.firstElementChild?rail.firstElementChild.getBoundingClientRect().width+18:320;rail.scrollBy({left:(b.getAttribute('data-rail')==='next'?1:-1)*w*(window.innerWidth>900?2:1),behavior:rm?'auto':'smooth'})})})}
  // wa form
  d.querySelectorAll('form[data-wa-form]').forEach(function(f){
    f.addEventListener('submit',function(e){e.preventDefault();
      var n=f.elements['name'];if(n&&!n.value.trim()){n.focus();n.setAttribute('aria-invalid','true');return}
      var parts=['Namaste, '];var nm=(f.elements['name']||{}).value||'';
      var lines=[];Array.prototype.forEach.call(f.elements,function(el){if(!el.name||el.name==='name'||!el.value)return;var lab=el.closest('label');lab=lab?lab.querySelector('span').textContent:el.name;lines.push(lab+': '+el.value)});
      var t='Namaste, I am '+nm.trim()+'.'+(lines.length?'\n'+lines.join('\n'):'');
      window.open('https://wa.me/'+f.getAttribute('data-wa-form')+'?text='+encodeURIComponent(t),'_blank','noopener');
    });
  });
  // hero video
  d.querySelectorAll('.vid').forEach(function(v){
    if(rm||h.classList.contains('static')){v.removeAttribute('autoplay');v.pause();v.setAttribute('preload','none')}
    else{var vp=v.play&&v.play();if(vp&&vp.catch)vp.catch(function(){})}
  });
  d.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear()});
})();
