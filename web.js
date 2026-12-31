// Preserve the configuration from config.js; use safe defaults if no config exists yet.
const reviewEndpoint = typeof reviewsURL === 'string' ? reviewsURL : '';
const useReviewSamples = typeof showSamples === 'boolean' ? showSamples : true;
const approvedReviews = typeof approved !== 'undefined' && Array.isArray(approved) ? approved : [];
const $ = s => document.querySelector(s);
const form = $('#review');
let lang = navigator.language.startsWith('en') ? 'en' : 'es';
try { lang = localStorage.getItem('bbz-language') || lang; } catch {}
const tr = (es,en) => lang === 'en' ? en : es;
document.querySelectorAll('.switch button').forEach(button => {
  button.onclick = () => {
    document.querySelectorAll('.switch button').forEach(option => {
      option.setAttribute('aria-pressed',String(option === button));
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
    });
  };
});
function translate(code) {
  lang = code;
  document.documentElement.lang = lang;
  try {localStorage.setItem('bbz-language',lang)} catch {}
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.es ??= el.textContent;
    el.textContent = tr(el.dataset.es,el.dataset.en);
  });
  document.querySelectorAll('.languages button').forEach(b => {
    b.setAttribute('aria-pressed',String(b.lang === lang));
    b.onclick = () => translate(b.lang);
  });
  if (form && $('#prev')) {
    $('#prev').ariaLabel = tr('Reseñas anteriores','Previous reviews');
    $('#next').ariaLabel = tr('Reseñas siguientes','Next reviews');
    $('#list').ariaLabel = tr('Reseñas','Reviews');
  }
  document.title = $('nav [aria-current]').textContent + ' · Big Brother Zouk Barcelona';
  if(form) form.querySelector('button').textContent = reviewEndpoint ?
    tr('Enviar para revisión','Submit for review') : tr('Preparar correo','Draft email');
}
translate(lang);
if (form) {
  const button = form.querySelector('button');
  const statusLine = $('#status');
  const email = $('#email');
  const list = $('#list');
  const controls = $('#controls');
  let cards = [], per = 0;
  const page = () => Math.round(list.scrollLeft / (list.clientWidth || 1));
  function update() {
    $('#position').textContent = (page()+1)+' / '+list.childElementCount;
  }
  function layout(force=false) {
    const n = list.clientWidth >= 768 ? 3 : list.clientWidth >= 510 ? 2 : 1;
    if (!force && n === per) return;
    const start = force ? 0 : page()*per;
    per = n;
    list.replaceChildren();
    for(let i=0; i<cards.length; i+=per) {
      const group = document.createElement('div');
      group.style.gridTemplateColumns = 'repeat('+per+', minmax(0,1fr))';
      group.append(...cards.slice(i,i+per));
      list.append(group);
    }
    controls.hidden = cards.length <= 3;
    list.tabIndex = cards.length > per ? 0 : -1;
    list.scrollLeft = Math.floor(start/per)*list.clientWidth;
    update();
  }
  function move(delta) {
    const count = list.childElementCount;
    if (count < 2) return;
    const target = (page()+delta+count)%count;
    list.scrollTo({left:target*list.clientWidth, behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  }
  $('#prev').onclick = () => move(-1);
  $('#next').onclick = () => move(1);
  list.onscroll = update;
  list.onkeydown = e => {
    if (['ArrowLeft','ArrowRight'].includes(e.key)) {
      e.preventDefault();
      move(e.key==='ArrowRight'?1:-1);
    }
  };
  new ResizeObserver(()=>layout()).observe(list);
  function show(items) {
    cards = items.slice(0,9).map(item => {
      const quote = document.createElement('blockquote');
      const name = document.createElement('strong');
      const text = document.createElement('p');
      name.textContent = item.author;
      text.textContent = item.message;
      quote.append(name,text);
      return quote;
    });
    layout(true);
  }
  if(useReviewSamples && !reviewEndpoint && !approvedReviews.length) {
    cards = Array.from($('#samples').content.children);
    layout(true);
    translate(lang);
  } else show(approvedReviews);
  if(reviewEndpoint) fetch(reviewEndpoint).then(r=>r.json()).then(items=>show([...items,...approvedReviews])).catch(()=>{
    $('#notice').textContent = tr('No se pudieron cargar las reseñas.','Could not load reviews.');
  });
  button.disabled = false;
  form.onsubmit = async e => {
    e.preventDefault();
    const author = form.elements.author.value.trim();
    const message = form.elements.message.value.trim();
    if(!author || !message) {
      statusLine.textContent = tr('Completa los dos campos.','Please fill in both fields.');
      return;
    }
    email.href = 'mailto:bigbrotherzouk@gmail.com?subject=BBZ%20Review&body='+
      encodeURIComponent(author+'\n\n'+message+'\n\n'+tr('Autorizo la publicación de mi reseña y alias.','I agree to publication of my review and display name.'));
    email.hidden = false;
    if(!reviewEndpoint) {
      statusLine.textContent = tr('Envía el borrador desde tu correo. Si no se abre, copia el texto y envíalo a','Send the draft in your email app. If it does not open, copy your review and email');
      email.click();
      return;
    }
    button.disabled = true;
    statusLine.textContent = tr('Enviando…','Sending…');
    try {
      const result = await fetch(reviewEndpoint,{method:'POST',body:new URLSearchParams({author,message})});
      if(!(await result.json()).ok) throw Error();
      email.hidden = true;
      form.reset();
      statusLine.textContent = tr('Gracias. Tu reseña está pendiente de revisión.','Thank you. Your review is awaiting approval.');
    } catch {
      statusLine.textContent = tr('No se pudo confirmar el envío. Puedes escribirnos a','Submission could not be confirmed. Email us at');
    } finally {button.disabled = false}
  };
}
