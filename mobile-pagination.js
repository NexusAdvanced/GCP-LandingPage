
(() => {
  'use strict';
  if (!window.matchMedia('(max-width: 820px)').matches) return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const configs=[
    {root:'#gcp-s03',tabs:'.stage-tab',rail:'.stepper-scroll',after:'.stage-layout',name:'Etapa',attr:'aria-selected'},
    {root:'#gcp-s06',tabs:'.factor',rail:'.factors',after:'.explorer-right',name:'Premissa',attr:'aria-pressed'},
    {root:'#gcp-s07',tabs:'.gallery-tab',rail:'.tabrail-scroll',after:'.caption',name:'Tela',attr:'aria-selected'}
  ];
  for (const cfg of configs) {
    const root=document.querySelector(cfg.root);
    if(!root)continue;
    const tabs=Array.from(root.querySelectorAll(cfg.tabs));
    const target=root.querySelector(cfg.after);
    const rail=root.querySelector(cfg.rail);
    if(!target||!rail||!tabs.length)continue;
    const pager=document.createElement('nav');
    pager.className='gcp-mobile-pager';
    pager.setAttribute('aria-label',`Navegar entre ${cfg.name.toLowerCase()}s`);
    const prev=document.createElement('button');
    prev.type='button'; prev.className='gcp-mobile-pager-arrow'; prev.textContent='‹';
    prev.setAttribute('aria-label',`${cfg.name} anterior`);
    const next=document.createElement('button');
    next.type='button'; next.className='gcp-mobile-pager-arrow'; next.textContent='›';
    next.setAttribute('aria-label',`Próxima ${cfg.name.toLowerCase()}`);
    const dots=document.createElement('div'); dots.className='gcp-mobile-pager-dots';
    dots.setAttribute('role','group'); dots.setAttribute('aria-label',`Selecionar ${cfg.name.toLowerCase()}`);
    const dotButtons=tabs.map((_,i)=>{
      const dot=document.createElement('button');
      dot.type='button';dot.className='gcp-mobile-pager-dot';
      dot.setAttribute('aria-label',`${cfg.name} ${i+1} de ${tabs.length}`);
      dot.addEventListener('click',()=>choose(i));
      dots.append(dot);return dot;
    });
    pager.append(prev,dots,next);
    target.insertAdjacentElement('afterend',pager);
    const index=()=>{
      const found=tabs.findIndex(tab=>tab.getAttribute(cfg.attr)==='true');
      return found<0?0:found;
    };
    function sync(){
      const i=index();
      dotButtons.forEach((dot,j)=>{
        if(i===j)dot.setAttribute('aria-current','step');
        else dot.removeAttribute('aria-current');
      });
      prev.disabled=i===0;next.disabled=i===tabs.length-1;
    }
    function choose(i){
      if(i<0||i>=tabs.length)return;
      tabs[i].click();
      requestAnimationFrame(()=>{
        sync();
        const tab=tabs[i],offset=tab.getBoundingClientRect().left-rail.getBoundingClientRect().left;
        const dest=rail.scrollLeft+offset-(rail.clientWidth-tab.offsetWidth)/2;
        if(rail.scrollTo)rail.scrollTo({left:Math.max(0,dest),behavior:reduced?'auto':'smooth'});
      });
    }
    prev.addEventListener('click',()=>choose(index()-1));
    next.addEventListener('click',()=>choose(index()+1));
    const observer=new MutationObserver(sync);
    tabs.forEach(t=>observer.observe(t,{attributes:true,attributeFilter:[cfg.attr]}));
    sync();
  }
})();
