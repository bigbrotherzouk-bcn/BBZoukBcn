// Keep the two forms in the registration page, without nested scrollbars.
const formFrames = Array.from(document.querySelectorAll('iframe.bbz-form-frame'));
window.addEventListener('message', e => {
  if (e.origin !== location.origin || e.data?.type !== 'bbz-form-height') return;
  const frame = formFrames.find(f => f.contentWindow === e.source);
  if (!frame || !Number.isFinite(e.data.height) || e.data.height < 50 || e.data.height > 30000) return;
  frame.style.height = Math.ceil(e.data.height) + 'px';
});
function refreshFormFrames() {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'es';
  formFrames.forEach(f => f.contentWindow?.postMessage({type:'bbz-form-language',lang}, location.origin));
}
formFrames.forEach(f => f.addEventListener('load', refreshFormFrames));
new MutationObserver(refreshFormFrames).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.querySelectorAll('.switch button').forEach(b=>b.addEventListener('click',()=>requestAnimationFrame(refreshFormFrames)));
refreshFormFrames();
