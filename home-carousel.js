(() => {
  'use strict';
  const carousel=document.getElementById('bbz-event-carousel');
  if(!carousel)return;
  const slides=[...carousel.querySelectorAll('.flyer-stage img')];
  const controls=carousel.querySelector('.flyer-controls');
  const dots=[...carousel.querySelectorAll('.flyer-dot')];
  const pause=carousel.querySelector('.flyer-pause');
  if(slides.length<2||dots.length!==slides.length||!controls||!pause)return;
  const originalAlts=slides.map(slide=>slide.alt);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let index=0,playing=!reduced.matches,timer=null;
  const tr=(es,en)=>document.documentElement.lang==='en'?en:es;
  function renderLabels(){
    carousel.setAttribute('aria-label',tr('Flyers de HER Edition','HER Edition flyers'));
    dots.forEach((dot,i)=>dot.setAttribute('aria-label',i===0?tr('Flyer del evento','Event flyer'):tr('Flyer de precios','Price flyer')));
    slides.forEach((slide,i)=>slide.alt=tr(originalAlts[i],slide.dataset.altEn||originalAlts[i]));
    pause.setAttribute('aria-label',playing?tr('Pausar carrusel','Pause carousel'):tr('Reproducir carrusel','Play carousel'));
    pause.firstElementChild.textContent=playing?'Ⅱ':'▶';
  }
  function show(n){
    index=(n+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.hidden=i!==index;});
    dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===index)));
  }
  function schedule(){
    clearInterval(timer);timer=null;
    if(playing&&!document.hidden)timer=setInterval(()=>show(index+1),5000);
  }
  dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);schedule();}));
  pause.addEventListener('click',()=>{playing=!playing;renderLabels();schedule();});
  document.addEventListener('visibilitychange',schedule);
  if(reduced.addEventListener)reduced.addEventListener('change',e=>{if(e.matches){playing=false;renderLabels();schedule();}});
  new MutationObserver(renderLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  controls.hidden=false;
  show(0);renderLabels();schedule();
})();
