
(() => {
  'use strict';
  if (!window.matchMedia('(max-width:820px)').matches) return;
  function addDots({sectionId,tabSelector,containerSelector,mountSelector,label}) {
    const section=document.getElementById(sectionId);
    if(!section) return;
    const tabs=Array.from(section.querySelectorAll(tabSelector));
    const container=section.querySelector(containerSelector);
    const mount=section.querySelector(mountSelector);
    if(!tabs.length || !mount || !container) return;
    const dots=document.createElement('div');
    dots.className=sectionId==='gcp-s03'?'stage-mobile-dots':'scenario-mobile-dots';
    dots.setAttribute('role','group');
    dots.setAttribute('aria-label',`${label}: selecione outra opção`);
    const buttons=tabs.map((tab,index)=>{
      const b=document.createElement('button');b.type='button';
      b.setAttribute('aria-label',`${label} ${index+1} de ${tabs.length}`);
      b.addEventListener('click',()=>{
        tab.click();
        const holder=tab.closest(containerSelector)||container;
        if(holder.scrollTo){
          const x=holder.scrollLeft+tab.getBoundingClientRect().left-holder.getBoundingClientRect().left-(holder.clientWidth-tab.offsetWidth)/2;
          holder.scrollTo({left:Math.max(0,x),behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
        }
      });
      dots.appendChild(b);return b;
    });
    mount.insertAdjacentElement('afterend',dots);
    function update(){
      let active=tabs.findIndex(t=>t.getAttribute('aria-selected')==='true'||t.getAttribute('aria-pressed')==='true');
      if(active<0) active=0;
      buttons.forEach((b,i)=>{
        if(i===active)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');
      });
    }
    const observer=new MutationObserver(update);
    tabs.forEach(tab=>observer.observe(tab,{attributes:true,attributeFilter:['aria-selected','aria-pressed']}));
    update();
  }
  addDots({sectionId:'gcp-s03',tabSelector:'.stage-tab',containerSelector:'.stepper-scroll',mountSelector:'.stage-layout',label:'Etapa de planejamento'});
  addDots({sectionId:'gcp-s06',tabSelector:'.factor',containerSelector:'.factors',mountSelector:'.factors',label:'Premissa de simulação'});
})();
