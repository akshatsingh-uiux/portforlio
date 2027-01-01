/* Site interactions: menu, scroll progress, reveal, active nav, copy email */
(function(){
  var $=function(id){return document.getElementById(id)};
  /* menu */
  var btn=$('menuBtn'),nav=$('nav');
  function closeMenu(){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-label','Open navigation')}
  btn.addEventListener('click',function(e){e.stopPropagation();var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(o));btn.setAttribute('aria-label',o?'Close navigation':'Open navigation')});
  nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
  document.addEventListener('click',function(e){if(!nav.contains(e.target)&&e.target!==btn)closeMenu()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeMenu();btn.focus()}});
  /* progress */
  var bar=$('bar');
  function prog(){var s=document.documentElement.scrollHeight-innerHeight;bar.style.width=(s>0?Math.min(100,Math.max(0,scrollY/s*100)):0)+'%'}
  addEventListener('scroll',prog,{passive:true});prog();
  /* reveal + active nav */
  if('IntersectionObserver' in window){
    var ro=new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}})},{threshold:.1});
    document.querySelectorAll('.reveal').forEach(function(el){ro.observe(el)});
    var links={};nav.querySelectorAll('a[href^="#"]').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(e){var a=links[e.target.id];if(a&&!a.classList.contains('nav-cta')){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.remove('active')});a.classList.add('active')}}})},{rootMargin:'-45% 0px -50% 0px'});
    ['about','skills','projects','experience','education'].forEach(function(id){var s=$(id);if(s)so.observe(s)});
  } else {document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')})}
  $('year').textContent=new Date().getFullYear();
  /* copy email */
  $('copyBtn').addEventListener('click',function(){
    var t=$('emailText'),b=this;
    function done(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1600)}
    function fallback(){var r=document.createRange();r.selectNodeContents(t);var s=getSelection();s.removeAllRanges();s.addRange(r)}
    try{navigator.clipboard.writeText(t.textContent).then(done,fallback)}catch(e){fallback()}
  });
})();
