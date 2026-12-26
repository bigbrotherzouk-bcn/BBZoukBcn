const $ = s => document.querySelector(s);
const form = $('#review');
let lang = navigator.language.startsWith('en') ? 'en' : 'es';
try { lang = localStorage.getItem('bbz-language') || lang; } catch {}
const tr = (es,en) => lang === 'en' ? en : es;
if ($('#forms') && volunteerURL) {
  const box = $('#forms');
  const title = document.createElement('h2');
  title.innerHTML = '<span data-en="Volunteer">Voluntariado</span>';
  const link = box.querySelector('a').cloneNode(true);
  link.href = volunteerURL;
  const frame = document.createElement('iframe');
  frame.title = 'Voluntariado · Volunteer';
  frame.src = volunteerURL;
  box.append(title,link,frame);
}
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
  document.title = $('nav [aria-current]').textContent + ' · Big Brother Zouk Barcelona';
  if(form) form.querySelector('button').textContent = reviewsURL ?
    tr('Enviar para revisión','Submit for review') : tr('Preparar correo','Draft email');
}
translate(lang);
if (form) {
  const button = form.querySelector('button');
  const statusLine = $('#status');
  const email = $('#email');
  function show(items) {
    for(const item of items) {
      const quote = document.createElement('blockquote');
      const name = document.createElement('strong');
      const text = document.createElement('p');
      name.textContent = item.author;
      text.textContent = item.message;
      quote.append(name,text);
      $('#list').append(quote);
    }
  }
  show(approved);
  if(reviewsURL) fetch(reviewsURL).then(r=>r.json()).then(show).catch(()=>{
    $('#list').append(tr('No se pudieron cargar las reseñas.','Could not load reviews.'));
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
    if(!reviewsURL) {
      statusLine.textContent = tr('Envía el borrador desde tu correo. Si no se abre, copia el texto y envíalo a','Send the draft in your email app. If it does not open, copy your review and email');
      location.href = email.href;
      return;
    }
    button.disabled = true;
    statusLine.textContent = tr('Enviando…','Sending…');
    try {
      const result = await fetch(reviewsURL,{method:'POST',body:new URLSearchParams({author,message})});
      if(!(await result.json()).ok) throw Error();
      email.hidden = true;
      form.reset();
      statusLine.textContent = tr('Gracias. Tu reseña está pendiente de revisión.','Thank you. Your review is awaiting approval.');
    } catch {
      statusLine.textContent = tr('No se pudo confirmar el envío. Puedes escribirnos a','Submission could not be confirmed. Email us at');
    } finally {button.disabled = false}
  };
}
