(function(){
  var d=document, els=[].slice.call(d.querySelectorAll('.rv,.ln,.ph'));
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});return}
  var map=new Map();
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){map.get(x.target).forEach(function(n){n.classList.add('in')});io.unobserve(x.target)}})},{threshold:.1,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){var t=e.classList.contains('ph')?e.parentNode:e;if(!map.has(t)){map.set(t,[]);io.observe(t)}map.get(t).push(e)});
  // slow parallax on images: inner img only, clipped by .ph so no layout shift
  var imgs=[].slice.call(d.querySelectorAll('.ph img')),tick=false;
  function run(){tick=false;var h=innerHeight;imgs.forEach(function(i){var r=i.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var p=(r.top+r.height/2-h/2)/h;i.style.transform='translate3d(0,'+(p*-5).toFixed(2)+'%,0) scale(1.12)'})}
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(run)}},{passive:true});run();
})();
