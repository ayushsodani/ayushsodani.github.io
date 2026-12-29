if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.tile,figure,.project-bottom,.skill,.section-head,#research article,.contactbox').forEach(function(el){el.classList.add('reveal');io.observe(el);});
}
