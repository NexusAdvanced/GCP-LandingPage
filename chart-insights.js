
(()=>{
 'use strict';
 const root=document.getElementById('gcp-analises');
 if(!root)return;
 const slides=[
  {src:'turnover.jpeg',label:'Curva de turnover',title:'Preveja a contratação com a curva real de turnover.',desc:'O turnover não é flat durante o mês: seu efeito é gradativo e cumulativo. Analise a evolução das saídas para simular o capacity e planejar reposições com mais precisão.',alt:'Análise gráfica do GCP mostrando a evolução cumulativa das curvas de turnover ao longo dos períodos.'},
  {src:'escalas-vs-necessidade.jpeg',label:'Escala × necessidade',title:'Compare a escala atual com a necessidade e a escala otimizada.',desc:'Visualize diferenças entre HC atual, necessidade e propostas de otimização. Use a análise para encontrar oportunidades de ajuste na distribuição dos recursos.',alt:'Tela de análise gráfica do GCP com três curvas comparando escala atual, necessidade de HC e escala otimizada.'},
  {src:'nivel-servico-intervalos.jpeg',label:'Nível de serviço',title:'Acompanhe o nível de serviço em cada intervalo.',desc:'Analise o comportamento do nível de serviço ao longo do dia e compare os intervalos com a meta definida pela operação.',alt:'Gráfico do GCP com a variação do nível de serviço ao longo de muitos intervalos.'},
  {src:'nivel-servico-contatos.jpeg',label:'Demanda × atendimento',title:'Relacione o nível de serviço à previsão de contatos.',desc:'Compare a previsão de contatos e a evolução do nível de serviço na mesma análise, para investigar os impactos das oscilações de demanda.',alt:'Gráfico do GCP mostrando simultaneamente curvas do nível de serviço e da previsão de contatos.'},
  {src:'distribuicao-horarios.jpeg',label:'Distribuição de horários',title:'Da análise ao detalhe da distribuição de horários.',desc:'Consulte os horários e a composição das escalas para investigar diferenças entre a situação atual e a proposta otimizada.',alt:'Tabela de distribuição de horários no GCP com quantidades de escalas atuais e otimizadas.'}
 ];
 const base='assets/sections/analises/';
 const tabs=Array.from(root.querySelectorAll('.chart-insight-tab'));
 const dots=Array.from(root.querySelectorAll('.chart-insights-dot'));
 const image=root.querySelector('#chart-insights-image');
 const panel=root.querySelector('#gcp-chart-panel');
 const title=root.querySelector('#chart-insights-title');
 const description=root.querySelector('#chart-insights-description');
 const position=root.querySelector('#chart-insights-position');
 const expand=root.querySelector('#chart-insights-open');
 const modal=document.getElementById('chart-insights-modal');
 const modalImage=document.getElementById('chart-insights-modal-image');
 const modalTitle=document.getElementById('chart-insights-modal-title');
 const modalClose=document.getElementById('chart-insights-modal-close');
 const modalBackdrop=document.getElementById('chart-insights-modal-backdrop');
 let active=0;let returnFocus=null;let originalOverflow='';
 function activate(index,focus=false){
  if(!Number.isInteger(index))return;
  active=(index+slides.length)%slides.length;
  const slide=slides[active];
  tabs.forEach((tab,i)=>{const chosen=i===active;tab.classList.toggle('is-active',chosen);tab.setAttribute('aria-selected',String(chosen));tab.tabIndex=chosen?0:-1;});
  dots.forEach((dot,i)=>{const chosen=i===active;dot.classList.toggle('is-active',chosen);if(chosen)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
  panel.setAttribute('aria-labelledby',tabs[active].id);
  image.src=base+slide.src;image.alt=slide.alt;
  image.classList.remove('is-changing');void image.offsetWidth;image.classList.add('is-changing');
  title.textContent=slide.title;description.textContent=slide.desc;
  position.textContent=String(active+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  expand.setAttribute('aria-label','Ampliar gráfico: '+slide.label);
  if(focus)tabs[active].focus({preventScroll:true});
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>activate(i));
  tab.addEventListener('keydown',e=>{
   if(!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
   e.preventDefault();const idx=e.key==='Home'?0:e.key==='End'?slides.length-1:i+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1);
   activate(idx,true);
  });
 });
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>activate(i)));
 root.querySelector('#chart-insights-prev').addEventListener('click',()=>activate(active-1));
 root.querySelector('#chart-insights-next').addEventListener('click',()=>activate(active+1));
 const path=()=>base+slides[active].src;
 function openModal(){
  returnFocus=document.activeElement;originalOverflow=document.body.style.overflow;
  const slide=slides[active];modalImage.src=path();modalImage.alt=slide.alt;
  modalTitle.textContent=slide.label+' · Gauss Capacity Planning';
  modal.hidden=false;document.body.style.overflow='hidden';modalClose.focus();
 }
 function closeModal(){
  if(modal.hidden)return;
  modal.hidden=true;document.body.style.overflow=originalOverflow;returnFocus?.focus();
 }
 expand.addEventListener('click',openModal);
 modalClose.addEventListener('click',closeModal);
 modalBackdrop.addEventListener('click',closeModal);
 modal.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();closeModal();}
  if(e.key==='Tab'){e.preventDefault();modalClose.focus();}
 });
 let xStart=null;
 expand.addEventListener('touchstart',e=>{xStart=e.changedTouches[0]?.screenX??null;},{passive:true});
 expand.addEventListener('touchend',e=>{
  if(xStart===null)return;
  const delta=(e.changedTouches[0]?.screenX??xStart)-xStart;xStart=null;
  if(Math.abs(delta)>50){e.preventDefault();activate(active+(delta<0?1:-1));}
 },{passive:false});
 // Pré-carrega as demais imagens.
 slides.slice(1).forEach(slide=>{const preload=new Image();preload.src=base+slide.src;});
})();
