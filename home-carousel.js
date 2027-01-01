(() => {
  'use strict';
  const carousel=document.getElementById('bbz-event-carousel');
  if(!carousel)return;
  const slides=[...carousel.querySelectorAll('.flyer-stage img')];
  const controls=carousel.querySelector('.flyer-controls');
  const previous=carousel.querySelector('.flyer-prev');
  const next=carousel.querySelector('.flyer-next');
  const progress=carousel.querySelector('.flyer-progress-fill');
  const pause=carousel.querySelector('.flyer-pause');
  if(slides.length<2||!controls||!previous||!next||!progress||!pause)return;
  const originalAlts=slides.map(slide=>slide.alt);
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const duration=5000;
  let index=0,playing=!reduced.matches,frame=null,elapsed=0,last=null;
  const tr=(es,en)=>document.documentElement.lang==='en'?en:es;
  function renderLabels(){
    carousel.setAttribute('aria-label',tr('Flyers de HER Edition','HER Edition flyers'));
    previous.setAttribute('aria-label',tr('Imagen anterior','Previous image'));
    next.setAttribute('aria-label',tr('Imagen siguiente','Next image'));
    slides.forEach((slide,i)=>slide.alt=tr(originalAlts[i],slide.dataset.altEn||originalAlts[i]));
    pause.setAttribute('aria-label',playing?tr('Pausar carrusel','Pause carousel'):tr('Reproducir carrusel','Play carousel'));
    pause.firstElementChild.textContent=playing?'Ⅱ':'▶';
  }
  function show(n){
    index=(n+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.hidden=i!==index;});
  }
  function draw(){progress.style.transform='scaleX('+Math.min(elapsed/duration,1)+')';}
  function stop(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null;last=null;}
  function tick(now){
    if(!playing||document.hidden){stop();return;}
    if(last!==null)elapsed+=Math.max(0,now-last);
    last=now;
    if(elapsed>=duration){show(index+1);elapsed%=duration;}
    draw();frame=window.requestAnimationFrame(tick);
  }
  function schedule(){stop();draw();if(playing&&!document.hidden)frame=window.requestAnimationFrame(tick);}
  function move(delta){show(index+delta);elapsed=0;schedule();}
  previous.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  carousel.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}
  });
  pause.addEventListener('click',()=>{playing=!playing;renderLabels();schedule();});
  document.addEventListener('visibilitychange',schedule);
  if(reduced.addEventListener)reduced.addEventListener('change',e=>{if(e.matches){playing=false;renderLabels();schedule();}});
  new MutationObserver(renderLabels).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  controls.hidden=false;previous.hidden=false;next.hidden=false;
  show(0);renderLabels();schedule();
})();
