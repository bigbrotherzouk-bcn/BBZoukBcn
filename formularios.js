(() => {
  'use strict';
  const kind=document.body.dataset.kind, schema=BBZ_FORM_SCHEMA[kind];
  const root=document.getElementById('form-root');
  const original=kind==='asistente'?'https://forms.gle/fNpWNwvQUoBDLQ5T8':'https://forms.gle/MuFmYDjjhn7UQCRZ7';
  const endpoint=typeof BBZ_REGISTRATION_ENDPOINT==='string'?BBZ_REGISTRATION_ENDPOINT.trim():'';
  const production=location.origin==='https://bigbrotherzouk-bcn.github.io';
  const sitekey=typeof BBZ_TURNSTILE_SITEKEY==='string'?BBZ_TURNSTILE_SITEKEY.trim():'';
  const enabled=production&&/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint)&&/^[\w-]{15,100}$/.test(sitekey);
  let lang='es'; try{lang=localStorage.getItem('bbz-language')==='en'?'en':'es';}catch{}
  let pending=null, timer=null, complete=false, busy=false, state='', lockedInputs=[], phase='', sequence=0, sentOnce=false, widgetId=null, turnstilePromise=null, receiver=null;
  const randomId=()=>crypto.randomUUID?.()||Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('');
  const requestId=randomId(),receiptKey=randomId();
  const translations=[];
  const tr=(es,en)=>lang==='en'?en:es;
  // Current public price only. Boundaries are inclusive local dates in Barcelona/Madrid.
  const priceSchedule={
    'INDIVIDUAL PASS':[295,310,335],
    'COUPLE PASS':[560,580,600],
    'EXCLUSIVE PASS':[670,700,750]
  };
  const priceNodes=new Map();
  function priceTier(now=new Date()){
    const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    const get=type=>Number(parts.find(p=>p.type===type)?.value);
    const date=get('year')*10000+get('month')*100+get('day');
    if(date>20270923||!Number.isFinite(date))return -1;
    return date<=20270510?0:date<=20270810?1:2;
  }
  function priceText(amount){return lang==='en'?'€'+amount:amount+' €';}
  function renderPrices(){
    if(!priceNodes.size)return;
    let tier=-1;try{tier=priceTier();}catch(e){/* Never display a wrong date-based price. */}
    for(const [key,nodes] of priceNodes){
      const amount=priceSchedule[key]?.[tier];
      if(!Number.isFinite(amount)){
        nodes.price.textContent=tr('Precio por confirmar','Price to be confirmed');nodes.detail.textContent='';
      }else{
        nodes.price.textContent=priceText(amount);
        nodes.detail.textContent=key==='INDIVIDUAL PASS'?tr('por persona','per person'):tr('total · '+priceText(amount/2)+'/persona','total · '+priceText(amount/2)+'/person');
      }
    }
  }
  function el(tag, attrs={}, ...children){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(v===false||v==null)continue;if(k==='class')n.className=v;else if(v===true)n.setAttribute(k,'');else n.setAttribute(k,v);}for(const c of children.flat())n.append(c instanceof Node?c:document.createTextNode(String(c)));return n;}
  function t(tag, es,en,attrs={}){const n=el(tag,attrs,tr(es,en));translations.push([n,es,en]);return n;}
  function setLang(code){lang=code==='en'?'en':'es';document.documentElement.lang=lang;for(const [n,es,en] of translations)n.textContent=tr(es,en);renderPrices();renderStatus();measure();}
  const form=el('form',{id:'bbz-registration',novalidate:false});
  root.append(t('h2',kind==='asistente'?'Inscripción de asistentes':'Solicitud de voluntariado',kind==='asistente'?'Attendee registration':'Volunteer application'));
  root.append(t('p',kind==='asistente'?'Big Brother Zouk 2027 · Camping Bon Repòs, Santa Susanna. Todos los pases incluyen 4 noches de alojamiento, pensión completa, talleres, fiestas y la experiencia Big Brother Zouk.':'¡Queremos conocerte! Cuéntanos un poco sobre ti y lo que te gustaría aportar al equipo BBZ.',kind==='asistente'?'Big Brother Zouk 2027 · Camping Bon Repòs, Santa Susanna. All passes include 4 nights of accommodation, full board, workshops, parties and the Big Brother Zouk experience.':'We would love to get to know you! Tell us about yourself and what you would like to bring to the BBZ team.',{class:'form-intro'}));
  if(!enabled){const note=el('div',{class:'form-notice'},t('p','Formulario de BBZ en preparación. Para enviar una inscripción ahora, utiliza el formulario oficial.','The BBZ form is being prepared. To submit a registration now, use the official form.'),t('a','Abrir formulario oficial de Google','Open official Google form',{href:original,target:'_blank',rel:'noopener noreferrer'}));root.append(note);}
  root.append(form);
  const fields=new Map();
  const fieldByKey=k=>schema.find(x=>x.key===k);
  function block(es,en){const n=el('section',{class:'form-block'},t('h3',es,en));return n;}
  function textField(f){const box=el('div',{class:'form-field'}), label=t('label',f.es+(f.required?' *':''),f.en+(f.required?' *':''),{class:'form-label',for:'bbz-'+f.key});
    // Keep required marker as part of translated label through CSS/aria, not typed data.
    const attrs={id:'bbz-'+f.key,name:f.key,required:f.required,maxlength:f.type==='paragraph'?2000:f.key.endsWith('_dni')?60:200};
    let input;if(f.type==='paragraph')input=el('textarea',{...attrs,rows:4});else input=el('input',{...attrs,type:f.key.endsWith('_phone')?'tel':f.key==='email'?'email':'text',autocomplete:f.key==='email'?'email':'off'});
    if(f.key.endsWith('_phone'))input.setAttribute('inputmode','tel');
    if(f.key.endsWith('_promo'))input.addEventListener('input',()=>{input.value=input.value.toUpperCase();});
    box.append(label,input);fields.set(f.key,{f,box,inputs:[input]});return box;}
  const emailField={key:'email',es:'Correo electrónico',en:'Email address',type:'text',required:true};
  function optionField(f){const box=el('div',{class:'form-field'}), fs=el('fieldset'), legend=t('legend',f.es+(f.required?' *':''),f.en+(f.required?' *':''));fs.append(legend);const group=el('div',{class:f.key==='pass'?'pass-options':f.key==='consent'?'choice-grid choice-grid--full':'choice-grid'});const inputs=[];
    const single=f.type==='radio'||['attended','spanish'].includes(f.key);const descriptions={
      'COUPLE PASS':['Para dos personas (1 Leader + 1 Follower). Bungalow compartido de cuatro personas, con dos plantas y un baño. Podéis elegir compañeros o dejar que BBZ los asigne. No es necesario conocerse ni compartir alojamiento con la pareja de inscripción.','For two people (1 Leader + 1 Follower). Shared four-person bungalow with two floors and one bathroom. Request roommates or let BBZ assign them. No need to know or share accommodation with your registration partner.'],
      'INDIVIDUAL PASS':['Para quien viene solo/a. Bungalow compartido de cuatro personas, con dos plantas y un baño. Puedes elegir compañeros o dejar que BBZ los asigne. Sujeto a disponibilidad y equilibrio de roles.','For solo attendees. Shared four-person bungalow with two floors and one bathroom. Request roommates or let BBZ assign them. Subject to availability and role balance.'],
      'EXCLUSIVE PASS':['Bungalow privado para dos personas, con cama doble y baño propio. Upgrade opcional: cama doble + altillo (50 € extra por bungalow), sujeto a disponibilidad.','Private two-person bungalow with a double bed and private bathroom. Optional upgrade: double bed + sleeping loft (€50 extra per bungalow), subject to availability.']};
    for(const o of f.options){const input=el('input',{type:single?'radio':'checkbox',name:f.key,value:o.value});if(single&&f.required)input.required=true;if(f.key==='consent')input.required=true;const txt=el('span');if(f.key==='pass'){const price=el('span',{class:'current-pass-price'}),detail=el('small',{class:'current-pass-unit'});priceNodes.set(o.value,{price,detail});txt.append(t('strong',o.es,o.en),price,detail,t('small',...descriptions[o.value]));}else if(f.key==='consent')txt.append(t('span',f.es,f.en));else txt.append(t('span',o.es,o.en));group.append(el('label',{class:'form-pick'},input,txt));inputs.push(input);}
    let other=null,otherInput=null;if(f.other){other=el('input',{type:'checkbox',name:f.key+'-other-toggle'});otherInput=el('input',{type:'text',name:f.key+'-other',maxlength:250,class:'other-input',hidden:true,disabled:true,'aria-label':'Other dietary requirements'});group.append(el('label',{class:'form-pick'},other,t('span','Otra (especifica)','Other (specify)')));other.addEventListener('change',()=>{otherInput.hidden=!other.checked;otherInput.disabled=!other.checked;otherInput.required=other.checked;measure();});}
    if(f.key==='consent')legend.hidden=true;fs.append(group);if(otherInput)fs.append(otherInput);box.append(fs);fields.set(f.key,{f,box,inputs,other,otherInput});return box;}
  function field(k){const f=fieldByKey(k);return ['radio','checkbox'].includes(f.type)?optionField(f):textField(f);}
  const contact=block('Datos de contacto','Contact details'); contact.append(textField(emailField));form.append(contact);
  const groups={}; let editions=null;
  if(kind==='asistente'){
    const passBlock=block('Tipo de pase','Pass type');passBlock.append(field('pass'),t('p','Todas las solicitudes requieren aprobación de la organización, disponibilidad y equilibrio de roles. Si se acepta tu solicitud, recibirás por correo las instrucciones de pago. Enviar el formulario no garantiza la plaza.','All applications are subject to approval by the organisers, availability and role balance. If accepted, you will receive payment instructions by email. Submitting the form does not guarantee your spot.',{class:'form-intro'}));form.append(passBlock);
    for(const k of ['individual','couple','exclusive']){const fs=el('fieldset',{class:'form-block',hidden:true,disabled:true});groups[k]=fs;fs.append(t('h3',k==='individual'?'Datos del asistente':k==='couple'?'Datos de la pareja':'Datos del pase exclusivo',k==='individual'?'Attendee details':k==='couple'?'Couple details':'Exclusive pass details'));
      if(k==='individual'){fs.append(field('individual_role'));const grid=el('div',{class:'form-grid'});for(const key of ['name','surname','dni','phone','social','country'])grid.append(field('individual_'+key));fs.append(grid);}
      else{for(const r of ['leader','follower']){fs.append(t('h3',r==='leader'?'Leader':'Follower',r==='leader'?'Leader':'Follower',{class:r==='follower'?'pass-person-title pass-person-follower':'pass-person-title'}));const grid=el('div',{class:'form-grid'});for(const key of ['name','surname','dni','phone','social','country'])grid.append(field(k+'_'+r+'_'+key));fs.append(grid);}}
      fs.append(el('hr',{style:'border:0;border-top:1px solid rgba(255,244,234,.23);margin:24px 0'}),field(k+'_diet'));if(k!=='exclusive')fs.append(field(k+'_roommates'));else fs.append(field('exclusive_upgrade'),t('p','El altillo tiene una altura libre muy limitada. El upgrade está sujeto a disponibilidad.','The sleeping loft has very limited headroom. The upgrade is subject to availability.',{class:'form-intro'}));fs.append(field(k+'_promo'));form.append(fs);
    }
    function changePass(){const selected=fields.get('pass').inputs.find(i=>i.checked)?.value.toLowerCase().split(' ')[0];for(const [k,g] of Object.entries(groups)){g.hidden=k!==selected;g.disabled=k!==selected;}measure();}
    fields.get('pass').inputs.forEach(i=>i.addEventListener('change',changePass));
    const consentBlock=block('Autorización','Consent');consentBlock.append(field('consent'));form.append(consentBlock);
  }else{
    contact.append(field('full_name'),field('social'));
    const previous=block('Tu experiencia con BBZ','Your BBZ experience');previous.append(field('attended'));editions=field('editions');previous.append(editions);form.append(previous);
    const language=block('Idiomas','Languages');language.append(field('spanish'),field('languages'));form.append(language);
    const contribution=block('Sobre ti','About you');contribution.append(field('contribution'),field('experience'),field('other'));form.append(contribution);
    function changeAttended(){const yes=fields.get('attended').inputs.some(i=>i.checked&&i.value==='Yes / Sí');editions.hidden=!yes;for(const i of fields.get('editions').inputs)i.disabled=!yes;measure();}
    fields.get('attended').inputs.forEach(i=>i.addEventListener('change',changeAttended));changeAttended();
  }
  form.append(t('p','Los datos se enviarán a los formularios de Google gestionados por Big Brother Zouk para tramitar tu inscripción o candidatura. Esta web no guarda tus respuestas localmente. Para prevenir envíos automatizados utilizamos Cloudflare Turnstile. Contacto: bigbrotherzouk@gmail.com.','Your data will be sent to the Google forms managed by Big Brother Zouk to process your registration or application. This website does not store your answers locally. We use Cloudflare Turnstile to prevent automated submissions. Contact: bigbrotherzouk@gmail.com.',{class:'privacy-note'}));
  if(enabled){const privacy=el('p',{class:'privacy-note'},t('a','Privacidad de Cloudflare','Cloudflare privacy',{href:'https://www.cloudflare.com/privacypolicy/',target:'_blank',rel:'noopener noreferrer'}));form.append(privacy);}
  const bot=el('input',{name:'website',type:'text',tabindex:'-1',autocomplete:'off'});form.append(el('div',{class:'honeypot','aria-hidden':'true'},bot));
  const actions=el('div',{class:'form-actions'}), submit=t('button',kind==='asistente'?'Enviar inscripción':'Enviar solicitud',kind==='asistente'?'Submit registration':'Submit application',{type:'submit'}), status=el('div',{class:'form-status',role:'status','aria-live':'polite'});submit.disabled=!enabled;const captcha=el('div',{class:'turnstile-slot',id:'bbz-turnstile'});const security=el('div',{class:'form-security',hidden:!enabled},captcha);const receiptLink=t('a','Comprobar el estado del último envío','Check the status of the last submission',{class:'receipt-link',target:'_blank',rel:'noopener noreferrer',hidden:true});actions.append(security,status,submit,receiptLink);form.append(actions);
  const messages={captcha:['No se ha podido completar la comprobación de seguridad. Pulsa enviar para volver a intentarlo.','The security check could not be completed. Press submit to try again.'],rate:['Hemos recibido demasiadas solicitudes. Espera unos minutos y vuelve a intentarlo con los mismos datos.','Too many requests. Wait a few minutes and retry with the same details.'],test_only:['El formulario está en modo de pruebas y solo acepta la dirección autorizada por BBZ.','This form is in test mode and only accepts the email authorized by BBZ.'],conflict:['No se puede confirmar este registro. Contacta con BBZ antes de realizar otro envío.','We cannot confirm this registration. Contact BBZ before submitting again.'],sending:['Enviando…','Sending…'],success:kind==='asistente'?['¡Gracias! Tu inscripción se ha registrado. Si tu solicitud es aceptada, recibirás un correo con las instrucciones de pago. La inscripción no confirma todavía tu plaza.','Thank you! Your registration has been recorded. If your application is accepted, you will receive payment instructions by email. Registration does not yet confirm your place.']:['¡Gracias! Hemos recibido tu solicitud. Leeremos tus respuestas y nos pondremos en contacto contigo.','Thank you! We have received your application. We will review your answers and contact you.'],timeout:['No hemos podido confirmar el envío. No cambies los datos: pulsa enviar otra vez para comprobar el mismo registro.','We could not confirm submission. Do not change your details: press submit again to check the same registration.'],invalid:['Comprueba las preguntas obligatorias.','Please check the required questions.'],closed:['Las inscripciones de este formulario están cerradas.','This form is closed for registrations.'],config:['La conexión aún no está activada. Contacta con BBZ.','The connection is not active yet. Contact BBZ.'],error:['No se ha podido confirmar el registro. Reintenta con los mismos datos o contacta con BBZ.','We could not confirm registration. Retry with the same details or contact BBZ.'],pending:['El registro está pendiente de comprobación. Contacta con BBZ antes de realizar otro envío.','Your registration is awaiting verification. Contact BBZ before submitting again.']};
  function renderStatus(){if(!state||!status)return;status.textContent=tr(...messages[state]);status.dataset.state=state==='success'?'success':state==='sending'?'sending':'error';}
  function setStatus(s){state=s;renderStatus();receiptLink.hidden=!sentOnce||!['timeout','pending','error','rate','conflict'].includes(s);if(!receiptLink.hidden)receiptLink.href=receiptUrl('html');measure();}
  function receiptUrl(format){const u=new URL(endpoint);u.searchParams.set('op','receipt');u.searchParams.set('id',requestId);u.searchParams.set('key',receiptKey);u.searchParams.set('format',format);return u.href;}
  function measure(){if(window.parent!==window&&location.origin!=='null'){requestAnimationFrame(()=>window.parent.postMessage({type:'bbz-form-height',height:Math.ceil(root.getBoundingClientRect().height+8)},location.origin));}}
  function active(x){return !x.box.closest('[hidden]')&&!x.inputs.every(i=>i.matches(':disabled'));}
  function collect(){const answers={};for(const [key,x] of fields){if(!active(x))continue;const f=x.f;let value;if(f.type==='radio'||f.type==='checkbox'){const a=x.inputs.filter(i=>i.checked).map(i=>i.value);if(x.other?.checked){const custom=x.otherInput.value.trim();if(!custom){x.otherInput.reportValidity();return null;}a.push(custom);}value=f.type==='radio'?a[0]||'':a;if(f.required&&(!value||Array.isArray(value)&&value.length===0)){x.inputs[0]?.focus();setStatus('invalid');return null;}}else{value=x.inputs[0].value.trim();if(key.endsWith('_phone')){value=value.replace(/[ +()\-]/g,'');if(value&&!/^\d{6,18}$/.test(value)){x.inputs[0].focus();setStatus('invalid');return null;}}if(f.required&&!value){x.inputs[0].focus();setStatus('invalid');return null;}}answers[key]=value;}return answers;}
  function lockInputs(){if(lockedInputs.length)return;lockedInputs=Array.from(form.querySelectorAll('input,textarea')).map(i=>[i,i.disabled]);for(const [i] of lockedInputs)i.disabled=true;}
  function unlockInputs(){for(const [i,old] of lockedInputs)i.disabled=old;lockedInputs=[];}
  function fromReceiver(source){
    if(!receiver||!source)return false;let w=source;
    try{for(let i=0;i<12;i++){if(w===receiver.contentWindow)return true;const p=w.parent;if(p===w)return false;w=p;}}catch(e){return false;}return false;
  }
  function disposeCaptcha(){if(widgetId!==null&&window.turnstile){try{window.turnstile.remove(widgetId);}catch(e){}}widgetId=null;captcha.replaceChildren();measure();}
  function failureBeforeTransport(){clearTimeout(timer);busy=false;phase='';disposeCaptcha();if(!sentOnce){pending=null;unlockInputs();}submit.disabled=!enabled;setStatus('captcha');}
  function loadTurnstile(){
    if(window.turnstile)return Promise.resolve(window.turnstile);
    if(turnstilePromise)return turnstilePromise;
    turnstilePromise=new Promise((resolve,reject)=>{
      const s=el('script',{src:'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',async:true,defer:true});
      const expiry=setTimeout(()=>{s.remove();reject(new Error('timeout'));},18000);
      s.onload=()=>{clearTimeout(expiry);if(window.turnstile)resolve(window.turnstile);else{s.remove();reject(new Error('unavailable'));}};
      s.onerror=()=>{clearTimeout(expiry);s.remove();reject(new Error('unavailable'));};document.head.append(s);
    }).catch(e=>{turnstilePromise=null;throw e;});return turnstilePromise;
  }
  function handleResult(e){
    if(!pending||!fromReceiver(e.source)||(!/^https:\/\/([\w-]+\.)*script\.google(?:usercontent)?\.com$/.test(e.origin)&&!/^https:\/\/[\w-]+-script\.googleusercontent\.com$/.test(e.origin)))return;
    const d=e.data;if(d?.type!=='bbz-registration-result'||d.id!==pending.id||!['success','invalid','closed','config','pending','error','captcha','rate','conflict','test_only'].includes(d.status))return;
    finishResult(d.status);
  }
  function finishResult(result){
    const d={status:result};clearTimeout(timer);busy=false;phase='';disposeCaptcha();
    if(d.status==='success'){
      complete=true;pending=null;setStatus('success');submit.disabled=true;submit.hidden=true;form.querySelectorAll('input,textarea').forEach(i=>{i.value='';i.checked=false;i.disabled=true;});for(const child of form.children){if(child!==actions)child.hidden=true;}security.hidden=true;measure();status.scrollIntoView({block:'nearest'});
    }else{
      if(['invalid','closed','config','test_only'].includes(d.status)){pending=null;sentOnce=false;unlockInputs();}
      setStatus(d.status);submit.disabled=['pending','conflict'].includes(d.status)||!enabled;status.scrollIntoView({block:'nearest'});
    }
  }
  window.addEventListener('message',e=>{if(e.source===window.parent&&e.origin===location.origin&&e.data?.type==='bbz-form-language'){setLang(e.data.lang);return;}handleResult(e);});
  window.addEventListener('storage',e=>{if(e.key==='bbz-language')setLang(e.newValue);});
  function sendTransport(token,seq){
    if(!busy||phase!=='challenge'||seq!==sequence||!pending)return;
    if(typeof token!=='string'||token.length<1||token.length>2048){failureBeforeTransport();return;}
    clearTimeout(timer);phase='transport';setStatus('sending');sentOnce=true;
    if(receiver)receiver.remove();receiver=el('iframe',{name:'bbz-receiver',id:'bbz-receiver',title:'Registration confirmation',hidden:true});document.body.append(receiver);
    const transport=el('form',{method:'POST',action:endpoint,target:'bbz-receiver',hidden:true},el('input',{name:'payload',type:'hidden',value:JSON.stringify({...pending,token})}));document.body.append(transport);transport.submit();transport.remove();disposeCaptcha();
    // Independent, read-only status check: no form fields are sent a second time.
    setTimeout(()=>pollReceipt(seq,false),18000);
    timer=setTimeout(()=>pollReceipt(seq,true),45000);
  }
  async function pollReceipt(seq,finalCheck){
    if(!busy||phase!=='transport'||seq!==sequence)return;
    try{
      const ctl=new AbortController();const timeout=setTimeout(()=>ctl.abort(),7000);
      let res;try{res=await fetch(receiptUrl('json'),{method:'GET',cache:'no-store',credentials:'omit',signal:ctl.signal,referrerPolicy:'no-referrer'});}finally{clearTimeout(timeout);}
      if(!res.ok)throw Error('check unavailable');const d=await res.json();
      if(!busy||phase!=='transport'||seq!==sequence)return;
      if(d.type==='bbz-registration-result'&&d.id===requestId){if(d.status==='success'){finishResult('success');return;}if(finalCheck&&d.status==='pending'){finishResult('pending');return;}}
    }catch(e){/* Browser may block a cross-origin response; the direct receipt link still works. */}
    if(finalCheck&&busy&&phase==='transport'&&seq===sequence){busy=false;phase='';submit.disabled=false;setStatus('timeout');}
  }
  form.addEventListener('submit',async e=>{
    e.preventDefault();if(!enabled||busy||complete)return;let payload=pending;
    if(!payload){if(!form.reportValidity())return;const answers=collect();if(!answers)return;payload={kind,id:requestId,receiptKey,answers,website:bot.value};pending=payload;}
    lockInputs();busy=true;phase='challenge';const seq=++sequence;submit.disabled=true;setStatus('sending');
    try{
      const api=await loadTurnstile();if(!busy||phase!=='challenge'||seq!==sequence)return;
      disposeCaptcha();
      widgetId=api.render(captcha,{sitekey,theme:'dark',size:'flexible',language:lang,action:'bbz_'+kind,cData:pending.id,execution:'execute',appearance:'interaction-only','response-field':false,retry:'never','refresh-expired':'manual','refresh-timeout':'manual',callback:token=>sendTransport(token,seq),'error-callback':()=>{if(busy&&phase==='challenge'&&seq===sequence)failureBeforeTransport();return true;},'expired-callback':()=>{if(busy&&phase==='challenge'&&seq===sequence)failureBeforeTransport();},'timeout-callback':()=>{if(busy&&phase==='challenge'&&seq===sequence)failureBeforeTransport();}});
      timer=setTimeout(()=>{if(busy&&phase==='challenge'&&seq===sequence)failureBeforeTransport();},120000);
      api.execute(widgetId);measure();
    }catch(err){if(busy&&phase==='challenge'&&seq===sequence)failureBeforeTransport();}
  });
  if(kind==='asistente'){
    renderPrices();
    setInterval(()=>{if(!document.hidden){renderPrices();measure();}},60000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){renderPrices();measure();}});
  }
  new ResizeObserver(measure).observe(root);window.addEventListener('load',measure);measure();
})();
