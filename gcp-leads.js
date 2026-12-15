/* Envio de leads: POST para iframe oculto e confirmação via postMessage. */
'use strict';
window.GCP_LEADS = (() => {
  const cfg = () => window.GCP_CONFIG || {};
  const endpoint = () => String(cfg().APPS_SCRIPT_URL || '').trim();
  const origin = () => window.location.origin;
  const encode = value => String(value ?? '').slice(0, 1600);
  function identifier() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID().replace(/-/g,'');
    const bytes = new Uint8Array(20); window.crypto.getRandomValues(bytes);
    return Array.from(bytes, b => b.toString(16).padStart(2,'0')).join('');
  }
  function metadata() {
    const q = new URLSearchParams(window.location.search);
    const names = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'];
    const result = {pagina:window.location.href.slice(0,500),referenciador:document.referrer.slice(0,500)};
    names.forEach(n => result[n] = (q.get(n)||'').slice(0,200));
    return result;
  }
  function submit(data) {
    const url=endpoint();
    const match=/^https:\/\/script\.google\.com\/macros\/s\/([^/?#]+)\/exec(?:\?[^#]*)?$/.exec(url);
    if(!match || match[1].length<20 || /^(?:SEU[_-]?ID|SUA[_-]?URL|COLE|YOUR[_-]?ID|EXEMPLO)/i.test(match[1])) {
      return Promise.reject(new Error('Integração não configurada. Confira APPS_SCRIPT_URL em config.js.'));
    }
    if(origin()==='null') return Promise.reject(new Error('Publique a página em HTTPS ou teste via localhost. Não abra com file://.'));
    const requestId=identifier();
    const fields={action:'create',lead_id:requestId,callback_origin:origin(),
      campanha_id:cfg().CAMPANHA_ID||'GCP-DEMO',website:'',...metadata(),...data};
    return new Promise((resolve,reject)=>{
      const name='gcp_post_'+requestId;
      const iframe=document.createElement('iframe'); iframe.name=name; iframe.title='Envio seguro do formulário GCP';
      iframe.style.cssText='width:0;height:0;border:0;position:absolute;clip-path:inset(100%);';
      const f=document.createElement('form');f.method='POST';f.action=url;f.target=name;f.style.display='none';
      Object.entries(fields).forEach(([k,v])=>{const x=document.createElement('input');x.type='hidden';x.name=k;x.value=encode(v);f.appendChild(x);});
      let done=false;
      function finish(error) {if(done)return;done=true;clearTimeout(timeout);window.removeEventListener('message',onMessage);f.remove();setTimeout(()=>iframe.remove(),150);if(error)reject(error);else resolve({ok:true,requestId});}
      function onMessage(event) {
        // Valida a origem e o ID da resposta do Apps Script.
        const trusted = event.origin==='https://script.google.com' ||
          /^https:\/\/([a-z0-9-]+\.)?script\.googleusercontent\.com$/i.test(event.origin) ||
          /^https:\/\/[a-z0-9-]+\.googleusercontent\.com$/i.test(event.origin);
        if(!trusted || !event.data || event.data.type!=='GCP_LEAD_RESULT' || event.data.requestId!==requestId)return;
        if(event.data.ok)finish();
        else {
          const errors={
            rate:'Um contato com este e-mail e telefone foi enviado recentemente. Confira o CRM antes de tentar novamente.',
            origin:'Origem não autorizada. Confira ALLOWED_ORIGINS em Code.gs e publique a implantação.',
            campaign:'A campanha configurada não está ativa ou não foi encontrada. Confira GCP-DEMO na aba Campanhas.',
            config:'O CRM ainda não foi instalado. Execute instalarCRM no editor do Apps Script.',
            invalid:'O CRM recusou os dados. Revise as configurações e o formulário.',
            error:'O Apps Script não conseguiu concluir o registro. Confira os registros de execução.'
          };
          finish(new Error(errors[event.data.code]||errors.error));
        }
      }
      window.addEventListener('message',onMessage);
      const timeout=setTimeout(()=>finish(new Error('Não foi possível confirmar o recebimento. Verifique o CRM antes de tentar novamente; pode ser um problema de permissão, origem ou rede.')),22000);
      document.body.append(iframe,f);
      // POST via formulário HTML para o iframe oculto.
      HTMLFormElement.prototype.submit.call(f);
    });
  }
  return {submit};
})();

// Registra o lead antes de redirecionar para o WhatsApp.
(() => {
  const conf=window.GCP_CONFIG?.WHATSAPP||{};
  const num=String(conf.number||'').replace(/\D/g,'');
  const enabled=conf.enabled===true && /^\d{12,13}$/.test(num);
  const openButton=document.getElementById('gcp-wa-float');
  const popup=document.getElementById('gcp-wa-popup');
  if(!enabled || !openButton || !popup){if(conf.enabled&&!enabled)console.warn('GCP WhatsApp: configure number com 55+DDD+número no config.js');return;}
  openButton.hidden=false;
  const close=()=>{popup.hidden=true;openButton.setAttribute('aria-expanded','false');openButton.focus();};
  const open=()=>{popup.hidden=false;openButton.setAttribute('aria-expanded','true');popup.querySelector('#gcp-wa-name').focus();};
  openButton.addEventListener('click',()=>popup.hidden?open():close());
  popup.querySelector('#gcp-wa-close').onclick=close;
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!popup.hidden)close();});
  popup.querySelector('form').addEventListener('submit',async e=>{
    e.preventDefault();
    const name=document.getElementById('gcp-wa-name').value.trim();
    const email=document.getElementById('gcp-wa-email').value.trim();
    const phone=document.getElementById('gcp-wa-phone').value.replace(/\D/g,'');
    const consent=document.getElementById('gcp-wa-consent').checked;
    const msg=document.getElementById('gcp-wa-status');
    const button=document.getElementById('gcp-wa-submit');
    if(name.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||phone.length<10||phone.length>13||!consent){msg.textContent='Preencha corretamente nome, e-mail, telefone com DDD e aceite de privacidade.';msg.hidden=false;return;}
    msg.hidden=false;msg.textContent='Registrando seu contato...';button.disabled=true;
    try {
      await window.GCP_LEADS.submit({nome:name,email,telefone:phone,consentimento:'true',canal:'whatsapp_floating',origem:'Botão WhatsApp GCP'});
      const text=(String(conf.message||'Olá! Tenho interesse no GCP.')+' Meu nome é '+name+'.').slice(0,500);
      window.location.assign('https://wa.me/'+num+'?text='+encodeURIComponent(text));
    } catch(err) {msg.textContent=err.message;button.disabled=false;}
  });
})();
