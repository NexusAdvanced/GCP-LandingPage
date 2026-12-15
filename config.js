/* Configuração pública da landing page. Não incluir credenciais privadas. */
window.GCP_CONFIG = {
  // URL /exec do Web App publicado no Google Apps Script.
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbzek-p9zcbZ-WHocJ7y2Mrwzynr8s3XcQCKKaH9MThqztTnozD75R-3AIdFOW4xjq6w/exec',
  // Identificador da campanha no CRM.
  CAMPANHA_ID: 'GCP-DEMO',
  WHATSAPP: {
    enabled: true, // Exibe ou oculta o botão flutuante.
    number: '5511993348779', // Código do país + DDD + número, sem formatação.
    message: 'Olá! Gostaria de conversar sobre o Gauss Capacity Planning (GCP).'
  },
  // URL do vídeo demonstrativo.
  YOUTUBE_URL: 'https://youtu.be/-TD0E9Toar4'
};
// Configuração utilizada pelo player.
window.GCP_VIDEO_CONFIG = { youtubeUrl: window.GCP_CONFIG.YOUTUBE_URL };
