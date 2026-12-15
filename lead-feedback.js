
(() => {
  const overlay=document.getElementById('gcp-feedback-overlay');
  const box=overlay?.querySelector('.gcp-feedback-dialog');
  const closeButton=document.getElementById('gcp-feedback-close');
  const action=document.getElementById('gcp-feedback-action');
  if(!overlay||!box||!closeButton||!action)return;
  let previousFocus=null;
  function close(){
    overlay.hidden=true;
    document.body.classList.remove('gcp-feedback-open');
    if(previousFocus?.isConnected)previousFocus.focus();
  }
  function success(){
    previousFocus=document.activeElement;
    overlay.hidden=false;
    box.focus();
  }
  closeButton.addEventListener('click',close);
  action.addEventListener('click',close);
  overlay.addEventListener('click',event=>{if(event.target===overlay)close();});
  document.addEventListener('keydown',event=>{
    if(overlay.hidden)return;
    if(event.key==='Escape'){event.preventDefault();close();}
    if(event.key==='Tab'){
      const active=document.activeElement;
      if(event.shiftKey&&(active===closeButton||active===box)){event.preventDefault();action.focus();}
      else if(!event.shiftKey&&active===action){event.preventDefault();closeButton.focus();}
    }
  });
  window.GCP_FORM_FEEDBACK={success,close};
})();
