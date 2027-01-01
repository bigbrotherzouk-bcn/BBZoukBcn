(() => {
  'use strict';
  const root=document.getElementById('bbz-availability');
  if(!root) return;
  const capacities={individual:40,couple:80,exclusive:20};
  const cards=[...root.querySelectorAll('[data-pass]')];
  const note=root.querySelector('.availability-note');
  const phrases={
    available:['Disponible','Available'],last:['Últimas plazas','Last spots'],sold_out:['Sold out','Sold out'],
    unknown:['Por confirmar','To be confirmed'],
    loading:['Consultando disponibilidad…','Checking availability…'],
    noData:['Disponibilidad temporalmente por confirmar.','Availability temporarily unconfirmed.'],
    ready:['Las plazas se descuentan cuando se confirma el pago.','Spots are deducted when payment is confirmed.']
  };
  const endpoint=typeof BBZ_AVAILABILITY_ENDPOINT==='string'?BBZ_AVAILABILITY_ENDPOINT.trim():'';
  const configured=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(endpoint);
  const translated=k=>phrases[k][document.documentElement.lang==='en'?1:0];
  let stock=null,loading=false,inFlight=false;
  function statusOf(n,max){return n===0?'sold_out':n<=max*.2?'last':'available';}
  function valid(data){
    if(!data||data.ok!==true||!data.passes) return false;
    return Object.entries(capacities).every(([key,max])=>{
      const p=data.passes[key];
      return p&&Number.isInteger(p.remaining)&&p.remaining>=0&&p.remaining<=max&&p.status===statusOf(p.remaining,max);
    });
  }
  function render(){
    for(const card of cards){
      const key=card.dataset.pass,max=capacities[key],p=stock?.passes[key];
      const status=p?p.status:'unknown';
      card.dataset.state=status;
      card.querySelector('.availability-state').textContent=translated(status);
      card.querySelector('.availability-number').textContent=p?String(p.remaining):'—';
      card.querySelector('.availability-fill').style.width=p?(p.remaining/max*100)+'%':'0%';
    }
    note.textContent=translated(stock?'ready':loading?'loading':'noData');
    root.setAttribute('aria-busy',String(loading));
  }
  async function refresh(){
    if(inFlight||!configured){render();return;}
    inFlight=true;loading=true;render();
    const ctl=new AbortController(),timeout=setTimeout(()=>ctl.abort(),10000);
    try{
      const response=await fetch(endpoint,{method:'GET',cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:ctl.signal});
      if(!response.ok) throw Error('unavailable');
      const data=await response.json();
      stock=valid(data)?data:null;
    }catch(e){stock=null;}
    finally{clearTimeout(timeout);loading=false;inFlight=false;render();}
  }
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
  if(configured){
    refresh();
    setInterval(()=>{if(!document.hidden)refresh();},5*60*1000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden){stock=null;refresh();}});
  }
})();
