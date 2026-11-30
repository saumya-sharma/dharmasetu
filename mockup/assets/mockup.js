(function(){
  var d=document, h=d.documentElement, LS=window.localStorage;
  function get(k){try{return LS.getItem(k)}catch(e){return null}}
  function set(k,v){try{LS.setItem(k,v)}catch(e){}}
  function clamp(v,a,b){return v<a?a:v>b?b:v}
  h.classList.remove('nojs');
  var STATIC=h.classList.contains('static');
  var REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINAL=STATIC||REDUCE;
  if(FINAL)h.classList.add('static');

  // ---- brand token (single source: assets/brand.js) ----
  var N=window.DS_BRAND&&window.DS_BRAND.name, FB=h.getAttribute('data-brand-fallback');
  if(N){d.querySelectorAll('[data-brand]').forEach(function(e){e.textContent=N});
    if(FB&&FB!==N)d.title=d.title.split(FB).join(N);}

  // ---- toast for stub links ----
  var toast=d.createElement('div');toast.className='toast';d.body.appendChild(toast);var tt;
  d.querySelectorAll('a[data-stub]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
    toast.textContent='"'+a.textContent.trim()+'" is part of the full build, not this mockup.';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2600)})});

  var NAMES={'expecting':'Expecting a child','new-child':'A new child','remembering':'Remembering someone we lost','traditions':'Keeping traditions alive','learn':'Just exploring'};
  var ROOT=h.getAttribute('data-root')||'./';

  // ---- path persistence + continue chip ----
  d.querySelectorAll('[data-path-link]').forEach(function(a){a.addEventListener('click',function(){set('ns_path',a.dataset.pathLink)})});
  var saved=get('ns_path');
  var chip=d.getElementById('continue');
  if(chip&&saved&&NAMES[saved]){chip.classList.add('show');chip.href=ROOT+saved+'/';chip.querySelector('.nm').textContent=NAMES[saved];}
  if(saved){var sel=d.querySelector('.pcard[data-path-link="'+saved+'"]');if(sel)sel.classList.add('sel');}
  var pg=h.getAttribute('data-page-path'); if(pg) set('ns_path',pg);

  // ---- region ----
  var rs=d.getElementById('region');
  var region=get('ns_region')||'';
  if(rs){rs.value=region;rs.addEventListener('change',function(){region=rs.value;set('ns_region',region);applyRegion();wa();});}
  function applyRegion(){
    var box=d.getElementById('regline');if(!box)return;
    var v=window.REGION_VARIANTS||{},def=box.getAttribute('data-default');
    box.classList.add('swap');
    setTimeout(function(){
      if(v[region]){box.innerHTML='<b>'+(rs.options[rs.selectedIndex].text)+':</b> '+v[region];}
      else if(region){box.innerHTML='<b>'+rs.options[rs.selectedIndex].text+':</b> We have no one-line example for this region yet. Tell us on WhatsApp and we will note your family\u2019s custom in your plan.';}
      else box.textContent=def;
      box.classList.remove('swap');
    },FINAL?0:200);
  }
  function wa(){ // opens a WhatsApp draft only, never sends
    d.querySelectorAll('a[data-wa]').forEach(function(a){
      var t=a.dataset.wa;
      if(region&&rs){t+=' Our home region is '+rs.options[rs.selectedIndex].text+'.';}
      a.href='https://wa.me/917239062622?text='+encodeURIComponent(t);
    });
  }
  if(rs&&region){applyRegion();}
  wa();

  // ---- reveal on scroll ----
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window&&!FINAL){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});

  // ---- card spotlight (pointer devices only) ----
  if(window.matchMedia&&matchMedia('(hover:hover)').matches){
    d.querySelectorAll('.pcard').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
  }

  // ---- life-stage ring ----
  var ring=d.querySelector('[data-ring]');
  if(ring){
    var core=ring.querySelector('.rcore'),rk=core.querySelector('.rk'),rn=core.querySelector('.rn'),rr=core.querySelector('.rr'),go=core.querySelector('.rgo');
    var items=ring.querySelectorAll('.rnode,.rpill'),segs=ring.querySelectorAll('.seg');
    var dn=rn.textContent,dr=rr.textContent,dk=rk.textContent;
    function act(i){
      ring.classList.add('has-act');
      items.forEach(function(n){n.classList.toggle('act',n.dataset.i==i)});
      segs.forEach(function(s){s.classList.toggle('act',s.dataset.i==i)});
      var n=ring.querySelector('.rnode[data-i="'+i+'"]');
      rk.textContent='Life stage '+(+i+1)+' of 5';rn.textContent=n.dataset.name;rr.textContent=n.dataset.rites;
      rn.style.color=n.dataset.col;go.hidden=false;go.href=ROOT+n.dataset.href;go.title='Open: '+n.dataset.pname;
      core.classList.remove('swap');void core.offsetWidth;core.classList.add('swap');
    }
    items.forEach(function(n){
      n.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')act(n.dataset.i)});
      n.addEventListener('focus',function(){var fv=false;try{fv=n.matches(':focus-visible')}catch(e){}if(fv)act(n.dataset.i)});
      n.addEventListener('click',function(e){ // first tap selects, second tap (or the button) opens
        if(!n.classList.contains('act')){e.preventDefault();act(n.dataset.i);}
        else set('ns_path',n.dataset.href.split('/')[0]);
      });
    });
    var ioR=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ring.classList.add('in');ioR.disconnect()}})},{threshold:.3});
    if(FINAL)ring.classList.add('in');else ioR.observe(ring);
  }

  // ---- scroll-scrubbed graphics ----
  var scrubs=[].slice.call(d.querySelectorAll('[data-scrub]')).map(function(c){return{el:c,paths:[].slice.call(c.querySelectorAll('[data-from]')),nodes:[].slice.call(c.querySelectorAll('[data-at]')),vis:false,last:-1}});
  var vtls=[].slice.call(d.querySelectorAll('[data-vtl],[data-flow]')).map(function(c){return{el:c,items:[].slice.call(c.querySelectorAll('.vi')),vis:false}});
  var pars=[].slice.call(d.querySelectorAll('[data-par]')).map(function(e){return{el:e,k:parseFloat(e.getAttribute('data-par')),vis:false}});
  var prog=d.getElementById('prog');
  var wide=window.matchMedia?matchMedia('(min-width:1000px)'):{matches:true};
  var desk=window.matchMedia?matchMedia('(min-width:720px)'):{matches:true};

  function updScrub(s){
    var r=s.el.getBoundingClientRect(),vh=window.innerHeight;
    var p=FINAL?1:clamp((vh*0.8-r.top)/(r.height*0.9+vh*0.1),0,1);
    if(Math.abs(p-s.last)<0.0005)return; s.last=p;
    s.paths.forEach(function(el){var a=+el.getAttribute('data-from'),b=+el.getAttribute('data-to');el.style.strokeDashoffset=(1-clamp((p-a)/(b-a),0,1)).toFixed(3)});
    s.nodes.forEach(function(el){var on=p>=+el.getAttribute('data-at');if(el.classList.contains('on')!==on)el.classList.toggle('on',on)});
  }
  function updV(v){
    var vh=window.innerHeight,trig=FINAL?1e6:vh*0.7;
    var isFlow=v.el.hasAttribute('data-flow');
    v.items.forEach(function(li,idx){
      var r=li.getBoundingClientRect(),dy=+li.getAttribute('data-dy')||20,on,f;
      if(isFlow&&wide.matches){ // desktop flowchart is progress driven via its own data-at nodes
        return;
      }
      on=trig>=r.top+dy; f=clamp((trig-(r.top+dy))/Math.max(r.height,1),0,1);
      if(li.classList.contains('on')!==on)li.classList.toggle('on',on);
      var fs=f.toFixed(3); if(li._f!==fs){li._f=fs;li.style.setProperty('--f',fs)}
    });
  }
  // desktop flowchart nodes use data-at from the scrub engine (they live inside a [data-scrub] container)
  function parallax(){
    if(FINAL||!desk.matches)return;
    var vh=window.innerHeight;
    pars.forEach(function(p){if(!p.vis)return;var r=p.el.getBoundingClientRect();var y=(r.top+r.height/2-vh/2)*p.k;p.el.style.transform='translate3d(0,'+y.toFixed(1)+'px,0)'});
  }
  var ticking=false;
  function frame(){
    ticking=false;
    scrubs.forEach(function(s){if(s.vis||FINAL)updScrub(s)});
    vtls.forEach(function(v){if(v.vis||FINAL)updV(v)});
    parallax();
    if(prog){var max=h.scrollHeight-window.innerHeight;prog.style.transform='scaleX('+(max>0?clamp(window.scrollY/max,0,1):0).toFixed(4)+')'}
  }
  function req(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  if('IntersectionObserver' in window){
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){(e.target._os||[]).forEach(function(o){o.vis=e.isIntersecting});});req()},{rootMargin:'120px 0px 120px 0px'});
    scrubs.concat(vtls,pars).forEach(function(o){(o.el._os=o.el._os||[]).push(o);vio.observe(o.el)});
  } else {scrubs.concat(vtls,pars).forEach(function(o){o.vis=true})}
  window.addEventListener('scroll',req,{passive:true});
  window.addEventListener('resize',function(){scrubs.forEach(function(s){s.last=-1});req()});
  window.addEventListener('load',function(){scrubs.forEach(function(s){s.last=-1});req()});
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(function(){scrubs.forEach(function(s){s.last=-1});req()});
  req();
})();
