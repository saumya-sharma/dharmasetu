(function(){
  var d=document, h=d.documentElement, LS=window.localStorage;
  function get(k){try{return LS.getItem(k)}catch(e){return null}}
  function set(k,v){try{LS.setItem(k,v)}catch(e){}}
  h.classList.remove('nojs');

  // design direction toggle
  function setDir(x){h.setAttribute('data-dir',x);set('ds_dir',x);
    d.querySelectorAll('.seg button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.dir===x?'true':'false')});}
  d.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){setDir(b.dataset.dir)})});
  setDir(h.getAttribute('data-dir')||'a');

  // toast for stub links
  var toast=d.createElement('div');toast.className='toast';d.body.appendChild(toast);var tt;
  d.querySelectorAll('a[data-stub]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();
    toast.textContent='"'+a.textContent.trim()+'" is part of the full build, not this mockup.';toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},2600)})});

  var NAMES={'expecting':'Expecting a child','new-child':'A new child','remembering':'Remembering someone we lost','traditions':'Keeping traditions alive','learn':'Just exploring'};
  var ROOT=h.getAttribute('data-root')||'./';

  // path persistence + continue chip
  d.querySelectorAll('[data-path-link]').forEach(function(a){a.addEventListener('click',function(){set('ns_path',a.dataset.pathLink)})});
  var saved=get('ns_path');
  var chip=d.getElementById('continue');
  if(chip&&saved&&NAMES[saved]){chip.classList.add('show');chip.href=ROOT+saved+'/';chip.querySelector('.nm').textContent=NAMES[saved];}
  if(saved){var sel=d.querySelector('[data-path-link="'+saved+'"]');if(sel&&sel.classList.contains('pcard'))sel.classList.add('sel');}
  var pg=h.getAttribute('data-page-path'); if(pg) set('ns_path',pg);

  // region
  var rs=d.getElementById('region');
  var region=get('ns_region')||'';
  if(rs){rs.value=region;rs.addEventListener('change',function(){region=rs.value;set('ns_region',region);applyRegion();wa();});}
  function applyRegion(){
    var box=d.getElementById('regline');if(!box)return;
    var v=window.REGION_VARIANTS||{},def=box.getAttribute('data-default');
    var txt=v[region]||def;
    box.classList.add('swap');
    setTimeout(function(){
      if(v[region]){box.innerHTML='<b>'+(rs.options[rs.selectedIndex].text)+':</b> '+v[region];}
      else if(region){box.innerHTML='<b>'+rs.options[rs.selectedIndex].text+':</b> We have no one-line example for this region yet. Tell us on WhatsApp and we will note your family\u2019s custom in your plan.';}
      else box.textContent=def;
      box.classList.remove('swap');
    },200);
  }
  // whatsapp prefilled text (opens a draft only, never sends)
  function wa(){
    d.querySelectorAll('a[data-wa]').forEach(function(a){
      var t=a.dataset.wa;
      if(region&&rs){t+=' Our home region is '+rs.options[rs.selectedIndex].text+'.';}
      a.href='https://wa.me/917239062622?text='+encodeURIComponent(t);
    });
  }
  if(rs&&region){applyRegion();}
  wa();

  // reveal on scroll
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
    els.forEach(function(el){io.observe(el)});
  } else els.forEach(function(el){el.classList.add('in')});
})();
