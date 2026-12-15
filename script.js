'use strict';
(()=>{
  const menuButton=document.querySelector('.site-menu-button');
  const nav=document.getElementById('site-nav');
  function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');}
  menuButton.addEventListener('click',()=>{
    const isOpen=nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded',String(isOpen));
    menuButton.setAttribute('aria-label',isOpen?'Fechar menu':'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
  const light=document.querySelector('.site-mouse-light');
  if(window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    let raf=0;
    window.addEventListener('pointermove',e=>{
      if(raf)cancelAnimationFrame(raf);
      raf=requestAnimationFrame(()=>{
        light.style.setProperty('--mx',e.clientX+'px');light.style.setProperty('--my',e.clientY+'px');
        light.style.opacity='1';raf=0;
      });
    },{passive:true});
    window.addEventListener('blur',()=>light.style.opacity='0');
  }
})();

// Etapas do planejamento
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const $ = (q) => document.querySelector(q);
  const $$ = (q) => Array.from(document.querySelectorAll(q));
  const stages = [
    {title:'Importe a operação.',copy:'Importe histórico realizado, previsto e escala, com processamento em segundo plano.',label:'Importação de bases',img:'gcp_p17_importacao_bases.webp',alt:'Tela oficial de importação de bases do Gauss Capacity Planning.'},
    {title:'Modele a demanda.',copy:'Modele tendência, sazonalidade, eventos especiais e previsão de abandono.',label:'Cenários de previsão',img:'gcp_p18_cenarios_lista.webp',alt:'Tela oficial da lista de cenários do GCP.'},
    {title:'Dimensione os recursos.',copy:'Dimensione HC, PAs e infraestrutura a partir de volume, TMO e indicadores operacionais.',label:'Resultados de capacity',img:'gcp_p20_capacity_resultado.webp',alt:'Tela oficial dos resultados de capacity do GCP.'},
    {title:'Avalie a distribuição da equipe.',copy:'Avalie a distribuição da capacidade por horários, turnos e folgas.',label:'Planejamento de escalas',img:'gcp_p15_cadastro_celulas_escala.webp',alt:'Tela oficial de configuração de escalas do GCP.'},
    {title:'Conecte o orçamento.',copy:'Inclua estrutura de apoio, faturamento, custos e margem.',label:'Capacity e orçamento',img:'gcp_p22_capacity_span_orcamento.webp',alt:'Tela oficial de capacity e orçamento do GCP.'},
    {title:'Compare e publique versões.',copy:'Compare cenários, publique versões e leve resultados à análise gerencial.',label:'Comparação de cenários',img:'gcp_p25_comparar_cenarios_resumo.webp',alt:'Tela oficial de comparação de cenários do GCP.'}
  ];
  const tabs = $$('.stage-tab');
  let active = 0;
  function activate(index, focus=false) {
    if(!Number.isInteger(index) || index<0 || index>=stages.length)return;
    active = index;
    tabs.forEach((t,i)=>{const selected = i===index;t.classList.toggle('is-active',selected);t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    const stage=stages[index];
    $('#stagePanel').setAttribute('aria-labelledby', tabs[index].id);
    $('#stageIndex').textContent = `ETAPA ${String(index+1).padStart(2,'0')} / 06`;
    $('#stageTitle').textContent = stage.title;
    $('#stageDescription').textContent = stage.copy;
    $('#screenLabel').textContent = stage.label;
    const img=$('#stageImage');img.src='assets/sections/03/screens/'+stage.img;img.alt=stage.alt;
    tabs[index].scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'});
    if(focus)tabs[index].focus();
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>activate(i));
    tab.addEventListener('keydown',(e)=>{
      const keys=['ArrowRight','ArrowLeft','Home','End'];if(!keys.includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      activate(next,true);
    });
  });
  const overlay=$('#lightbox');let restoreFocus=null;
  function openLightbox(){
    restoreFocus=document.activeElement;
    const stage=stages[active];$('#lightboxImage').src='assets/sections/03/screens/'+stage.img;$('#lightboxImage').alt=stage.alt;
    $('#lightboxTitle').textContent=stage.label+' · Captura oficial do GCP';overlay.hidden=false;
    document.body.style.overflow='hidden';overlay.querySelector('.close-btn').focus();
  }
  function closeLightbox(){overlay.hidden=true;document.body.style.overflow='';restoreFocus?.focus();}
  $('#openScreenshot')?.addEventListener('click',openLightbox);
  $('#screenButton').addEventListener('click',openLightbox);
  $$('[data-close]').forEach(b=>b.addEventListener('click',closeLightbox));
  document.addEventListener('keydown',(e)=>{
    if(e.key==='Escape'&&!overlay.hidden)closeLightbox();
    if(e.key==='Tab'&&!overlay.hidden){const focusable=overlay.querySelectorAll('button'); if(focusable.length){e.preventDefault();focusable[0].focus();}}
  });
})();

  })(window.document.getElementById('gcp-s03'));
} catch(err) { console.error('Erro na secao 03:',err); }


// ROI
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (()=>{
 const glow=document.querySelector('.cursor-glow');
 if(!glow||!matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let scheduled=false, x=0,y=0;
 document.addEventListener('pointermove',e=>{
   x=e.clientX;y=e.clientY;
   if(scheduled)return;
   scheduled=true;
   requestAnimationFrame(()=>{glow.style.setProperty('--mx',x+'px');glow.style.setProperty('--my',y+'px');glow.style.opacity='1';scheduled=false;});
 },{passive:true});
 document.addEventListener('pointerleave',()=>{glow.style.opacity='0';},{passive:true});
})();

  })(window.document.getElementById('gcp-s04'));
} catch(err) { console.error('Erro na secao 04:',err); }


// Motores analíticos
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    'use strict';
const engines = [
  {
    title:'Previsão de demanda por séries temporais.',
    description:'Identifica tendências e sazonalidade, trata dados fora da curva por filtros estatísticos, considera o impacto de feriados e eventos e atualiza o modelo continuamente com os dados realizados.',
    input:'Histórico + eventos',output:'Previsão de demanda',
    screenshot:'assets/sections/05/gcp_p17_importacao_bases.webp',caption:'Captura oficial do GCP: importação de bases, etapa de entrada de dados para o planejamento.'
  },
  {
    title:'Dimensionamento de operadores e PAs.',
    description:'Calcula a necessidade de recursos em Voz, Chat e WhatsApp a partir das premissas de demanda, TMO, nível de serviço e disponibilidade. Permite análises com HC fixo, variável e otimizado.',
    input:'Volume + TMO + NS',output:'HC + posições',
    screenshot:'assets/sections/05/gcp_p20_capacity_resultado.webp',caption:'Captura oficial do GCP: tela de resultados de Capacity.'
  },
  {
    title:'Otimização de turnos, entradas e folgas.',
    description:'Com programação linear e inteligência artificial, busca a combinação de escalas que reduz a diferença entre a necessidade projetada e a capacidade disponível ao longo do dia.',
    input:'Capacidade + regras',output:'Escalas otimizadas',
    screenshot:'assets/sections/05/gcp_p15_cadastro_celulas_escala.webp',caption:'Captura oficial do GCP: configuração de escalas e premissas operacionais.'
  },
  {
    title:'Abandono modelado por operação.',
    description:'Usa machine learning para analisar o comportamento de abandono e sua relação com o tempo de paciência dos clientes, com atualização do modelo por célula.',
    input:'Abandono + paciência',output:'Previsão por célula',
    screenshot:null,caption:'Ainda não foi fornecida uma captura oficial específica da interface de AI Abandono para esta seção.'
  }
];
const tabs = Array.from(document.querySelectorAll('.engine-tab'));
const panel = document.querySelector('#engine-panel');
const heading = document.querySelector('#engine-heading');
const desc = document.querySelector('#engine-description');
const input = document.querySelector('#engine-input');
const output = document.querySelector('#engine-output');
const diagram = document.querySelector('.flow-illustration');
let currentEngine=0;
function selectEngine(n,focus=false){
 currentEngine=n;
 tabs.forEach((tab,i)=>{
   const chosen=i===n;
   tab.classList.toggle('is-active',chosen);
   tab.setAttribute('aria-selected',String(chosen));
   tab.setAttribute('tabindex',chosen?'0':'-1');
 });
 const engine=engines[n];
 panel.setAttribute('aria-labelledby',tabs[n].id);
 heading.textContent=engine.title;
 desc.textContent=engine.description;
 input.textContent=engine.input;
 output.textContent=engine.output;
 diagram.setAttribute('aria-label',`${engine.input}, analisados pelo motor Gauss, geram ${engine.output}.`);
 if(focus) tabs[n].focus();
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectEngine(i));
 tab.addEventListener('keydown',e=>{
   let next;
   switch(e.key){
    case 'ArrowDown': case 'ArrowRight':next=(i+1)%tabs.length;break;
    case 'ArrowUp':case 'ArrowLeft':next=(i-1+tabs.length)%tabs.length;break;
    case 'Home':next=0;break;
    case 'End':next=tabs.length-1;break;
    default:return;
   }
   e.preventDefault();selectEngine(next,true);
 });
});
const lightbox=document.querySelector('#lightbox-engines');
const openScreen=document.querySelector('#screens-cta');
const closeScreen=document.querySelector('#lightbox-close');
const lightboxImage=document.querySelector('#lightbox-image');
const lightboxCaption=document.querySelector('#lightbox-caption');
const lightboxTitle=document.querySelector('#lightbox-title');
const lightboxPreview=document.querySelector('#lightbox-preview');
let focusReturn=null;
function closeLightbox(){
 lightbox.hidden=true;lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';if(focusReturn)focusReturn.focus();
}
openScreen.addEventListener('click',()=>{
 const engine=engines[currentEngine];focusReturn=document.activeElement;
 lightboxTitle.textContent=engine.title;
 lightboxCaption.textContent=engine.caption;
 lightboxImage.hidden=!engine.screenshot;
 lightboxPreview.classList.toggle('is-empty',!engine.screenshot);
 if(engine.screenshot){lightboxImage.src=engine.screenshot;lightboxImage.alt=engine.caption;}
 lightbox.hidden=false;lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';closeScreen.focus();
});
closeScreen.addEventListener('click',closeLightbox);
lightbox.querySelector('.lightbox-backdrop').addEventListener('click',closeLightbox);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!lightbox.hidden)closeLightbox();
 if(e.key==='Tab'&&!lightbox.hidden){
  e.preventDefault();closeScreen.focus();
 }
});
if(matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches){
 const glow=document.querySelector('.pointer-light');
 window.addEventListener('pointermove',e=>{
  glow.style.setProperty('--mouse-x',e.clientX+'px');
  glow.style.setProperty('--mouse-y',e.clientY+'px');
  glow.style.opacity='1';
 },{passive:true});
 document.addEventListener('mouseleave',()=>{glow.style.opacity='0';});
}

  })(window.document.getElementById('gcp-s05'));
} catch(err) { console.error('Erro na secao 05:',err); }


// Simulação de premissas
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });

const scenarios = [
  { input:'Alteração de demanda ou TMO',output:'Necessidade de HC, PAs, escalas e orçamento',title:'Quando a demanda muda, o capacity precisa responder.',copy:'A revisão do volume ou do TMO altera a necessidade de capacidade. O cenário permite examinar os desdobramentos sobre HC, posições, nível de serviço e planejamento financeiro.'},
  { input:'Ausências e reposição de pessoal',output:'HC disponível e reposição planejada',title:'A disponibilidade real muda a necessidade de cobertura.',copy:'O planejamento pode analisar absenteísmo e turnover para revisar a equipe disponível, a reposição e os efeitos na cobertura da operação.'},
  { input:'Datas de contratação e curva de aprendizado',output:'Produtividade e capacidade dos novos operadores',title:'Contratar não significa ter capacidade integral no primeiro dia.',copy:'A esteira de contratação e a curva de aprendizado permitem refletir no plano as entradas previstas e o comportamento de produtividade ao longo do tempo.'},
  { input:'Entradas, turnos e folgas praticados',output:'Distribuição otimizada da capacidade por intervalo',title:'A mesma quantidade de pessoas pode estar em horários diferentes.',copy:'O GCP permite examinar a diferença entre a necessidade e a distribuição praticada, apoiando a avaliação de combinações de escalas e horários.'},
  { input:'Premissas de meta de nível de serviço',output:'Necessidade de recursos e efeitos sobre o plano',title:'Uma meta operacional afeta o dimensionamento.',copy:'Alterações nas metas de nível de serviço podem ser analisadas em conjunto com volume, TMO, disponibilidade e necessidade de HC e PAs.'}
];
const factorButtons=[...document.querySelectorAll('.factor')];
const fields={input:document.getElementById('scenario-input'),output:document.getElementById('scenario-output'),title:document.getElementById('scenario-heading'),copy:document.getElementById('scenario-copy')};
let activeIndex=0;
function selectScenario(index,focus=false){
  if(!scenarios[index])return;
  activeIndex=index;
  factorButtons.forEach((b,i)=>{const selected=i===index;b.classList.toggle('is-selected',selected);b.setAttribute('aria-pressed',String(selected));});
  const d=scenarios[index];
  fields.input.textContent=d.input;fields.output.textContent=d.output;fields.title.textContent=d.title;fields.copy.textContent=d.copy;
  const panel=document.getElementById('analysis');
  panel.classList.remove('scenario-enter');void panel.offsetWidth;panel.classList.add('scenario-enter');
  if(focus)factorButtons[index].focus();
}
factorButtons.forEach((button,i)=>{
  button.addEventListener('click',()=>selectScenario(i));
  button.addEventListener('keydown',(e)=>{
    const keys=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'];
    if(!keys.includes(e.key))return;e.preventDefault();
    let idx=e.key==='Home'?0:e.key==='End'?factorButtons.length-1:(i+((e.key==='ArrowUp'||e.key==='ArrowLeft')?-1:1)+factorButtons.length)%factorButtons.length;
    selectScenario(idx,true);
  });
});
const aura=document.querySelector('.cursor-aura');
if(matchMedia('(hover:hover) and (pointer:fine)').matches && !matchMedia('(prefers-reduced-motion:reduce)').matches){
  window.addEventListener('pointermove',(e)=>{document.documentElement.style.setProperty('--pointer-x',`${e.clientX}px`);document.documentElement.style.setProperty('--pointer-y',`${e.clientY}px`);aura.style.opacity='.95';},{passive:true});
  document.addEventListener('pointerout',(e)=>{if(!e.relatedTarget)aura.style.opacity='0';});
}

  })(window.document.getElementById('gcp-s06'));
} catch(err) { console.error('Erro na secao 06:',err); }


// Galeria da plataforma
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const slides = [
    {title:'Configure a operação',description:'Cadastros de organizações, células, contratos, parâmetros, escalas e regras. Uma base de trabalho comum antes das simulações.',src:'gcp_p14_cadastro_celulas_parametros.webp',alt:'Cadastro e parâmetros de células na plataforma GCP'},
    {title:'Importe as bases',description:'Importação do histórico realizado, da previsão e das escalas, com modelos de arquivo e processamento das bases operacionais.',src:'gcp_p17_importacao_bases.webp',alt:'Tela oficial de importação de dados do GCP'},
    {title:'Simule o capacity',description:'Dimensionamento com análises mensais, diárias e intra-hora para estimar necessidades de capacidade e recursos.',src:'gcp_p24_capacity_resultado_intrahora.webp',alt:'Tela oficial de dimensionamento intra-hora do GCP'},
    {title:'Compare cenários',description:'Compare cenários ilimitados e visualize como mudanças nas premissas afetam os indicadores do planejamento.',src:'gcp_p25_comparar_cenarios_resumo.webp',alt:'Tela oficial de comparação de cenários do GCP'},
    {title:'Acompanhe e publique',description:'Relatórios gerenciais Power BI, além de configurações de perfil, permissões e acesso conforme operação e necessidade.',src:'gcp_p27_relatorios_powerbi.webp',alt:'Relatório gerencial oficial do GCP'}
  ];
  const tabs = Array.from(document.querySelectorAll('.gallery-tab'));
  const stage = document.querySelector('#monitor-panel');
  const monitor = document.querySelector('#monitor-scene');
  const counter = document.querySelector('#caption-count');
  const heading = document.querySelector('#caption-title');
  const text = document.querySelector('#caption-text');
  const source = document.querySelector('#caption-source');
  const modal = document.querySelector('#image-modal');
  const modalImage = document.querySelector('#modal-image');
  const modalHeading = document.querySelector('#modal-title');
  const zoom = document.querySelector('#open-zoom');
  const close = document.querySelector('#modal-close');
  const backdrop = document.querySelector('#modal-shade');
  let active = 4;
  let requestToken = 0;
  let lastFocus = null;
  slides.forEach((_,i) => { if(i!==4){const preload = new Image(); preload.src=`assets/sections/07/stages/monitor_${String(i+1).padStart(2,'0')}.webp`;} });
  function activate(index, focus=false){
    const next=(index+slides.length)%slides.length;
    active=next;
    const item=slides[next];
    const token=++requestToken;
    tabs.forEach((tab,i)=>{
      const selected=i===next;
      tab.classList.toggle('active',selected);
      tab.setAttribute('aria-selected',String(selected));
      tab.tabIndex=selected?0:-1;
    });
    stage.setAttribute('aria-labelledby',tabs[next].id);
    counter.textContent=`TELA ${String(next+1).padStart(2,'0')} / 05`;
    heading.textContent=item.title;
    text.textContent=item.description;
    if(source) source.textContent='';
    modalHeading.textContent=item.title;
    modalImage.src=`assets/sections/07/screens/${item.src}`;
    modalImage.alt=item.alt;
    const path=`assets/sections/07/stages/monitor_${String(next+1).padStart(2,'0')}.webp`;
    if(!monitor.src.endsWith(path)){
      monitor.classList.add('is-changing');
      const nextScene=new Image();
      nextScene.onload=()=>{
        if(token!==requestToken)return;
        monitor.src=path;
        requestAnimationFrame(()=>monitor.classList.remove('is-changing'));
      };
      nextScene.onerror=()=>{ if(token===requestToken)monitor.classList.remove('is-changing'); };
      nextScene.src=path;
    }
    if(focus)tabs[next].focus();
    if(window.matchMedia('(max-width:760px)').matches){
      tabs[next].scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest',inline:'center'});
    }
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>activate(i));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
      event.preventDefault();
      const target=event.key==='Home'?0:event.key==='End'?tabs.length-1:(active+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
      activate(target,true);
    });
  });
  function openModal(){
    lastFocus=document.activeElement;
    const selected=slides[active];
    modalHeading.textContent=selected.title;
    modalImage.src=`assets/sections/07/screens/${selected.src}`;
    modalImage.alt=selected.alt;
    modal.hidden=false;
    document.body.style.overflow='hidden';
    close.focus();
  }
  function closeModal(){
    modal.hidden=true;
    document.body.style.overflow='';
    (lastFocus||zoom).focus();
  }
  zoom.addEventListener('click',openModal);
  close.addEventListener('click',closeModal);
  backdrop.addEventListener('click',closeModal);
  document.addEventListener('keydown',event=>{
    if(modal.hidden)return;
    if(event.key==='Escape'){event.preventDefault();closeModal();}
    if(event.key==='Tab'){event.preventDefault();close.focus();}
  });
  const glow=document.querySelector('.cursor-light');
  if(window.matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
    let x=-500,y=-500,scheduled=false;
    document.querySelector('.gcp-section').addEventListener('pointermove',event=>{
      x=event.clientX;y=event.clientY;
      glow.style.opacity='1';
      if(scheduled)return;
      scheduled=true;
      requestAnimationFrame(()=>{glow.style.transform=`translate3d(${x-225}px,${y-225}px,0)`;scheduled=false;});
    },{passive:true});
    document.querySelector('.gcp-section').addEventListener('pointerleave',()=>{glow.style.opacity='0';});
  }
})();

  })(window.document.getElementById('gcp-s07'));
} catch(err) { console.error('Erro na secao 07:',err); }


// Vídeo demonstrativo (config.js)
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const playButton = document.getElementById('play-trigger');
  const cta = document.getElementById('video-cta');
  const player = document.getElementById('player-target');
  const notice = document.getElementById('video-unavailable');
  const dismiss = document.getElementById('notice-dismiss');
  const poster = document.getElementById('player-poster');
  const container = document.getElementById('player-card');

  // Extrai o ID do vídeo de uma URL válida do YouTube.
  function videoId(value) {
    if (!value || typeof value !== 'string') return '';
    const raw = value.trim();
    if (/^[\w-]{11}$/.test(raw)) return raw;
    try {
      const u = new URL(raw);
      const host = u.hostname.toLowerCase();
      let id = '';
      if (['youtube.com','www.youtube.com','m.youtube.com','music.youtube.com','youtube-nocookie.com','www.youtube-nocookie.com'].includes(host)) {
        if (u.pathname === '/watch') id = u.searchParams.get('v') || '';
        else if (/^\/(embed|shorts|live)\//.test(u.pathname)) id = u.pathname.split('/')[2] || '';
      } else if (host === 'youtu.be' || host === 'www.youtu.be') {
        id = u.pathname.split('/')[1] || '';
      }
      return /^[\w-]{11}$/.test(id) ? id : '';
    } catch { return ''; }
  }

  function activateVideo() {
    if (!player.hidden && player.querySelector('iframe')) {
      container.scrollIntoView({behavior:'smooth',block:'center'});
      return;
    }
    const config = window.GCP_VIDEO_CONFIG || {};
    const id = videoId(config.youtubeUrl || config.youtubeId || '');
    if (!id) {
      notice.hidden = false;
      dismiss.focus();
      return;
    }
    const frame = document.createElement('iframe');
    frame.title = 'Vídeo demonstrativo do Gauss Capacity Planning';
    frame.loading = 'eager';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;
    player.replaceChildren(frame);
    player.hidden = false;
    playButton.hidden = true;
    poster.hidden = true;
    container.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'center' });
  }

  playButton.addEventListener('click', activateVideo);
  cta?.addEventListener('click', activateVideo);
  dismiss.addEventListener('click', () => {
    notice.hidden = true;
    playButton.focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !notice.hidden) {
      notice.hidden = true;
      playButton.focus();
    }
  });

  const glow = document.querySelector('.cursor-light');
  const interactivePointer = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  if (interactivePointer.matches) {
    let x = -1000, y = -1000, pending = false;
    document.addEventListener('pointermove', (event) => {
      x = event.clientX; y = event.clientY;
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${x - 280}px,${y - 280}px,0)`;
        pending = false;
      });
    }, { passive: true });
  }
})();

  })(window.document.getElementById('gcp-s08'));
} catch(err) { console.error('Erro na secao 08:',err); }


// Orçamento
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    
  (() => {
    'use strict';
    const diagram = document.getElementById('orbit-diagram');
    const items = [...diagram.querySelectorAll('.orbit-item')];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let phase = 0;
    let previous = null;
    let request = 0;
    function place() {
      const size = Math.min(diagram.clientWidth, diagram.clientHeight);
      const rx = size * .385;
      const ry = size * .305;
      const cx = diagram.clientWidth / 2;
      const cy = diagram.clientHeight / 2;
      for (const item of items) {
        const a = (Number(item.dataset.angle) + phase) * Math.PI / 180;
        item.style.left = `${cx + Math.cos(a) * rx}px`;
        item.style.top = `${cy + Math.sin(a) * ry}px`;
      }
    }
    function animate(timestamp) {
      if (previous === null) previous = timestamp;
      const delta = Math.min(100, timestamp - previous);
      previous = timestamp;
      if (!motion.matches && !document.hidden) phase = (phase + delta * .009) % 360; // volta a cada 40 s
      place();
      request = requestAnimationFrame(animate);
    }
    place();
    request = requestAnimationFrame(animate);
    window.addEventListener('resize', place, {passive:true});
    const modal = document.getElementById('resultados-gcp');
    const opener = document.getElementById('open-results');
    const closer = document.getElementById('results-close');
    const overlay = document.getElementById('results-overlay');
    function closeModal() { modal.hidden = true; document.body.style.overflow=''; opener.focus(); }
    opener.addEventListener('click', e => {e.preventDefault();modal.hidden=false;document.body.style.overflow='hidden';closer.focus();});
    closer.addEventListener('click',closeModal);
    overlay.addEventListener('click',closeModal);
    document.addEventListener('keydown',e=>{if(!modal.hidden&&e.key==='Escape')closeModal();});
    const glow=document.querySelector('.cursor-glow-v2');
    if(window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches){
      let pending=false, x=0, y=0;
      document.addEventListener('pointermove',e=>{
        x=e.clientX;y=e.clientY;
        if(pending) return;
        pending=true;
        requestAnimationFrame(()=>{glow.style.transform=`translate3d(${x-300}px, ${y-300}px, 0)`;pending=false;});
      },{passive:true});
    }
  })();
  
  })(window.document.getElementById('gcp-s09'));
} catch(err) { console.error('Erro na secao 09:',err); }


// Nexus
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
const surface=document.querySelector('.section-authority');
if(surface && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  let raf=0;
  surface.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch') return;
    if(raf) cancelAnimationFrame(raf);
    raf=requestAnimationFrame(()=>{
      const rect=surface.getBoundingClientRect();
      surface.style.setProperty('--mouse-x',`${event.clientX-rect.left}px`);
      surface.style.setProperty('--mouse-y',`${event.clientY-rect.top}px`);
      raf=0;
    });
  },{passive:true});
}

  })(window.document.getElementById('gcp-s11'));
} catch(err) { console.error('Erro na secao 11:',err); }


// Gauss Academy
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const section = document.querySelector('.academy-section');
  if (!section) return;

  let raf = 0;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!reducedMotion.matches) {
    section.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = section.getBoundingClientRect();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        section.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`);
        section.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`);
      });
    }, { passive: true });
  }
})();

  })(window.document.getElementById('gcp-s12'));
} catch(err) { console.error('Erro na secao 12:',err); }


// Carrossel de depoimentos
try {
  (function(root){
    if(!root || root.hidden)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const testimonials = [
    {
      quote: 'O forecast foi revisado para o próximo mês. A equipe pode recalcular HC e PAs, avaliar a cobertura das escalas e comparar o novo cenário com o plano vigente.',
      name: 'Revisão de forecast', role: 'Planejamento', company: 'Dimensionamento'
    },
    {
      quote: 'O orçamento precisa ser ajustado. O gestor pode comparar cenários de custos, faturamento e margem antes de aprovar uma nova versão do plano.',
      name: 'Revisão orçamentária', role: 'FP&A', company: 'Orçamento'
    },
    {
      quote: 'O turnover mudou ao longo do mês. A equipe pode revisar a necessidade de reposição e considerar os prazos de contratação e a curva de aprendizado.',
      name: 'Reposição de pessoal', role: 'Planejamento', company: 'Contratação'
    }
  ];
  const section = document.querySelector('.testimonials-section');
  const cards = Array.from(document.querySelectorAll('.testimonial-card'));
  const dots = Array.from(document.querySelectorAll('.carousel-dot'));
  const previous = document.getElementById('previous-testimonial');
  const next = document.getElementById('next-testimonial');
  let page = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function render(){
    const selected = [page, (page+1)%3, (page+2)%3];
    cards.forEach((card, slot) => {
      const data = testimonials[selected[slot]];
      card.querySelector('blockquote').textContent = data.quote;
      card.querySelector('.person-name').textContent = data.name;
      card.querySelector('.person-role').textContent = data.role;
      card.querySelector('.person-company').textContent = data.company;
      card.setAttribute('aria-label', `Exemplo de aplicação: ${data.name}`);
    });
    dots.forEach((dot, i)=>{
      const current=i===page;
      dot.classList.toggle('is-active',current);
      dot.setAttribute('aria-current',String(current));
    });
  }
  function setPage(nextPage){
    page=(nextPage+testimonials.length)%testimonials.length;
    render();
    resetAuto();
  }
  function pause(){ if(timer!==null){window.clearInterval(timer);timer=null;} }
  function autoAllowed(){return !reduceMotion.matches && !document.hidden && !section.matches(':hover') && !section.contains(document.activeElement)}
  function resetAuto(){pause();if(autoAllowed())timer=window.setInterval(()=>{page=(page+1)%3;render()},6500)}
  dots.forEach(dot => dot.addEventListener('click',()=>setPage(Number(dot.dataset.page))));
  previous.addEventListener('click',()=>setPage(page-1));
  next.addEventListener('click',()=>setPage(page+1));
  document.getElementById('testimonial-stage').addEventListener('keydown',event=>{
    if(event.key==='ArrowRight'){event.preventDefault();setPage(page+1)}
    if(event.key==='ArrowLeft'){event.preventDefault();setPage(page-1)}
  });
  section.addEventListener('mouseenter',pause);
  section.addEventListener('mouseleave',resetAuto);
  section.addEventListener('focusin',pause);
  section.addEventListener('focusout',()=>window.setTimeout(resetAuto,0));
  document.addEventListener('visibilitychange',resetAuto);
  reduceMotion.addEventListener?.('change',resetAuto);
  section.addEventListener('pointermove',event=>{
    if(event.pointerType==='touch')return;
    const rect=section.getBoundingClientRect();
    section.style.setProperty('--mouse-x', `${event.clientX-rect.left}px`);
    section.style.setProperty('--mouse-y', `${event.clientY-rect.top}px`);
  },{passive:true});
  render();
  resetAuto();
})();

  })(window.document.getElementById('gcp-s13'));
} catch(err) { console.error('Erro na secao 13:',err); }


// FAQ
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const section = document.querySelector('.faq-section');
  const questions = Array.from(document.querySelectorAll('.faq-item'));
  if (!section) return;

  // Mantém apenas uma pergunta aberta.
  for (const item of questions) {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      for (const other of questions) {
        if (other !== item) other.open = false;
      }
    });
  }

  if (window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
    let scheduled = false;
    let position = null;
    section.addEventListener('pointermove', event => {
      const bounds = section.getBoundingClientRect();
      position = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        if (position) {
          section.style.setProperty('--mouse-x', `${position.x}px`);
          section.style.setProperty('--mouse-y', `${position.y}px`);
        }
        scheduled = false;
      });
    }, { passive:true });
  }

})();

  })(window.document.getElementById('gcp-s14'));
} catch(err) { console.error('Erro na secao 14:',err); }


// Formulário de demonstração
try {
  (function(root){
    if(!root)return;
    const nativeDocument=window.document;
    const document=new Proxy(nativeDocument, {
      get(target,prop) {
        if(prop==='querySelector')return (q)=>root.querySelector(q);
        if(prop==='querySelectorAll')return (q)=>root.querySelectorAll(q);
        if(prop==='getElementById')return (id)=>root.querySelector('[id="'+String(id).replace(/"/g,'\\"')+'"]');
        const value=Reflect.get(target,prop,target);
        return typeof value==='function'?value.bind(target):value;
      }
    });
    (() => {
  'use strict';
  const section = document.querySelector('.conversion');
  const form = document.getElementById('gcp-demo-form');
  const status = document.getElementById('form-status');
  const submit = document.getElementById('submit-demo');
  const submitLabel = document.getElementById('submit-label');
  const phone = document.getElementById('telefone');
  if (!section || !form) return;

  if (window.matchMedia('(pointer:fine)').matches) {
    section.addEventListener('pointermove', (e) => {
      const rect = section.getBoundingClientRect();
      section.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      section.style.setProperty('--my', `${e.clientY - rect.top}px`);
    }, { passive: true });
  }

  function maskPhone(value) {
    const numbers = String(value).replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 2) return numbers ? `(${numbers}` : '';
    const ddd = numbers.slice(0, 2);
    const rest = numbers.slice(2);
    if (rest.length <= 4) return `(${ddd}) ${rest}`;
    const split = numbers.length === 11 ? 5 : 4;
    return `(${ddd}) ${rest.slice(0, split)}-${rest.slice(split)}`;
  }
  phone.addEventListener('input', () => {
    phone.value = maskPhone(phone.value);
    clearField('telefone');
  });

  const fields = ['nome','email','empresa','cargo','telefone','desafio','consentimento'];
  function showError(name, message) {
    const field = document.getElementById(name);
    const hint = document.getElementById(`error-${name}`);
    if (field) field.setAttribute('aria-invalid', 'true');
    if (hint) hint.textContent = message;
  }
  function clearField(name) {
    const field = document.getElementById(name);
    const hint = document.getElementById(`error-${name}`);
    if (field) field.removeAttribute('aria-invalid');
    if (hint) hint.textContent = '';
  }
  function validation(name) {
    const el = document.getElementById(name);
    const value = name === 'consentimento' ? el.checked : el.value.trim();
    if (!value) return name === 'consentimento' ? 'Confirme a Política de Privacidade para continuar.' : 'Preencha este campo.';
    if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Informe um e-mail válido.';
    if (name === 'telefone' && value.replace(/\D/g,'').length < 10) return 'Informe um telefone com DDD válido.';
    return '';
  }
  for (const key of fields) {
    const el = document.getElementById(key);
    el.addEventListener(key === 'consentimento' || key === 'desafio' ? 'change' : 'input', () => clearField(key));
    el.addEventListener('blur', () => { if (el.getAttribute('aria-invalid') === 'true') {
      const error = validation(key); error ? showError(key,error) : clearField(key);
    } });
  }
  function message(text, type='info') {
    status.hidden = false;
    status.className = `form-status ${type}`;
    status.textContent = text;
  }
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    fields.forEach(clearField);
    status.hidden = true;
    if (form.website.value.trim() !== '') return; // honeypot
    let firstInvalid = null;
    for (const key of fields) {
      const error = validation(key);
      if (error) { showError(key,error); if (!firstInvalid) firstInvalid = document.getElementById(key); }
    }
    if (firstInvalid) { firstInvalid.focus(); return; }
    const data = {
      nome: form.nome.value.trim(),
      email: form.email.value.trim(),
      empresa: form.empresa.value.trim(),
      cargo: form.cargo.value.trim(),
      telefone: form.telefone.value.replace(/\D/g,''),
      desafio: form.desafio.value,
      mensagem: form.mensagem.value.trim(),
      consentimento: 'true',
      origem: 'Landing Page GCP',
      canal: 'formulario_lp'
    };
    submit.disabled = true;
    submitLabel.textContent = 'Enviando...';
    try {
      await window.GCP_LEADS.submit(data);
      form.reset();
      message('Solicitação registrada! Nossa equipe entrará em contato.','success');
      // Confirmação após retorno ok:true do Apps Script.
      if (window.GCP_FORM_FEEDBACK?.success) window.GCP_FORM_FEEDBACK.success();
    } catch(error) {
      console.error('Falha na captação de lead:',error);
      message(error.message || 'Não foi possível confirmar o envio. Tente novamente.','error');
    } finally {
      submit.disabled = false;
      submitLabel.textContent = 'Solicitar demonstração';
    }
  });
})();

  })(window.document.getElementById('gcp-s15'));
} catch(err) { console.error('Erro na secao 15:',err); }
