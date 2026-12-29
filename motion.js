if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.tile,figure,.project-bottom,.skill,.section-head,#research article,.contactbox').forEach(function(el){el.classList.add('reveal');io.observe(el);});
}
/* Expanded image view */
(function(){
  var css=document.createElement('style');
  css.textContent='.lb{border:0;padding:0;background:transparent;max-width:100vw;max-height:100vh;width:100%;height:100%;overflow:hidden}.lb[open]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;animation:lbin .25s}.lb::backdrop{background:rgba(8,10,16,.9)}.lb img{max-width:94vw;max-height:80vh;background:#fff;border-radius:8px}.lb p{color:#fff;margin:0;padding:0 16px;text-align:center;font-size:14px}.lb button{position:fixed;top:12px;right:16px;width:44px;height:44px;border-radius:50%;border:0;background:#fff;color:#111;font-size:24px;cursor:pointer}@keyframes lbin{from{opacity:0;transform:scale(.96)}}';
  document.head.appendChild(css);
  var d=document.createElement('dialog'); d.className='lb';
  d.innerHTML='<button type="button" aria-label="Close">×</button><img alt=""><p></p>';
  if(!d.showModal) return;
  document.body.appendChild(d);
  var img=d.querySelector('img'), cap=d.querySelector('p');
  d.addEventListener('click',function(e){ if(e.target!==img) d.close(); });
  d.addEventListener('close',function(){ document.documentElement.style.overflow=''; });
  document.addEventListener('click',function(e){
    var t=e.target, a=t.closest('a'), pic=t.closest('img');
    if(t.closest('.lb,.tile')) return;
    var src=a&&/\.(jpe?g|png|webp|gif)$/i.test(a.getAttribute('href')||'')?a.getAttribute('href'):(!a&&pic&&pic.closest('.gallery')?pic.getAttribute('src'):null);
    if(!src||e.ctrlKey||e.metaKey||e.shiftKey) return;
    e.preventDefault();
    var fig=t.closest('figure'), title=fig&&fig.querySelector('figcaption b');
    var inner=(a||pic.parentNode).querySelector('img')||pic;
    img.src=src; img.alt=inner?inner.alt:''; cap.textContent=title?title.textContent:img.alt;
    document.documentElement.style.overflow='hidden'; d.showModal();
  });
})();
