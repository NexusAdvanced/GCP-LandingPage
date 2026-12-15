
(() => {
  'use strict';
  if (!window.matchMedia('(max-width: 820px)').matches) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motion = reduce ? 'auto' : 'smooth';

  const addNavigator = (sectionSelector, tabsSelector, railSelector, countLabel) => {
    const section = document.querySelector(sectionSelector);
    if (!section) return;
    const tabs = [...section.querySelectorAll(tabsSelector)];
    const rail = section.querySelector(railSelector);
    if (!tabs.length || !rail) return;
    const bar = document.createElement('div');
    bar.className = 'mobile-stage-nav';
    bar.innerHTML = '<span class="mobile-stage-label" aria-live="polite"></span><div class="mobile-stage-arrows"><button type="button" data-nav="previous" aria-label="Etapa anterior">‹</button><button type="button" data-nav="next" aria-label="Próxima etapa">›</button></div>';
    rail.before(bar);
    const label = bar.querySelector('.mobile-stage-label');
    const previous = bar.querySelector('[data-nav="previous"]');
    const next = bar.querySelector('[data-nav="next"]');
    const activeTab = () => Math.max(0, tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));
    function centerTab(tab) {
      const railLeft = rail.getBoundingClientRect().left;
      const tabLeft = tab.getBoundingClientRect().left;
      const x = rail.scrollLeft + tabLeft - railLeft - (rail.clientWidth - tab.offsetWidth) / 2;
      rail.scrollTo({left:Math.max(0,x),behavior:motion});
    }
    function update({center = false} = {}) {
      const index=activeTab();
      let tabName=tabs[index].textContent.replace(/\s+/g,' ').trim().replace(/^\d{2}\s*/,'');
      label.textContent=`${countLabel} ${String(index+1).padStart(2,'0')} de ${String(tabs.length).padStart(2,'0')} · ${tabName}`;
      previous.disabled=index===0;
      next.disabled=index===tabs.length-1;
      if(center)centerTab(tabs[index]);
    }
    previous.addEventListener('click',()=>tabs[Math.max(0,activeTab()-1)].click());
    next.addEventListener('click',()=>tabs[Math.min(tabs.length-1,activeTab()+1)].click());
    tabs.forEach(tab=>tab.addEventListener('click',()=>requestAnimationFrame(()=>update({center:true}))));
    const observer=new MutationObserver(()=>update());
    tabs.forEach(tab=>observer.observe(tab,{attributes:true,attributeFilter:['aria-selected']}));
    update();
    requestAnimationFrame(()=>centerTab(tabs[activeTab()]));
  };

  addNavigator('#gcp-s03','.stage-tab','.stepper-scroll','ETAPA');
  addNavigator('#gcp-s07','.gallery-tab','.tabrail-scroll','TELA');

  const section=document.getElementById('gcp-s06');
  if(section){
    const factors=[...section.querySelectorAll('.factor')];
    const scrollRail=section.querySelector('.factors');
    const analysis=section.querySelector('#analysis');
    if(scrollRail && analysis){
      const helper=document.createElement('p');
      helper.className='scenario-hint';
      helper.textContent='Deslize para escolher uma premissa. Toque para ver o resultado.';
      scrollRail.before(helper);
      factors.forEach(button=>button.addEventListener('click',()=>{
        requestAnimationFrame(()=>{
          analysis.scrollIntoView({behavior:motion,block:'start'});
        });
      }));
    }
  }
})();
