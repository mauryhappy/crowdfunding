// INVITO FINALE — usato da index.html
// Scrivi tra gli apici l'indirizzo a cui ricevere le email: sarà visibile a chiunque apra la pagina.
// Finché è vuoto, l'invito non compare nei risultati.
const EMAIL_CONTATTO = 'test@scuoladicrowdfunding.it';

const INVITO = {
  etichetta: `Il passo successivo`,
  titolo: `Raccontami il tuo progetto`,
  testo: `Trovi un'email già pronta con il tuo profilo. Aggiungi due righe sul progetto e inviala: puoi rileggere e cambiare tutto, non parte niente finché non premi invio.`,
  pulsante: `→ Scrivimi`,
  copia: `Copia il testo`
};

// r: {profilo, motori, punteggio, fase, debole}
function componiEmail(r) {
  const righe = [
    'Ciao,',
    '',
    'ho fatto il test Anatomia del Lancio. Questo è il mio risultato:',
    '',
    'Profilo: ' + r.profilo,
    'Motori principali: ' + r.motori,
    'Prontezza al lancio: ' + r.punteggio + '/100 (' + r.fase + ')'
  ];
  if (r.debole) righe.push('Da dove cominciare: ' + r.debole);
  righe.push('', 'Il mio progetto, in due righe:', '', '');
  return { oggetto: 'Anatomia del Lancio: ' + r.profilo, corpo: righe.join('\r\n') };
}

function buildInvito(r) {
  if (!EMAIL_CONTATTO) return '';
  const m = componiEmail(r);
  const link = 'mailto:' + EMAIL_CONTATTO + '?subject=' + encodeURIComponent(m.oggetto) + '&body=' + encodeURIComponent(m.corpo).replace(/'/g, '%27');
  return '<div class="invito-section"><div class="invito-label">' + INVITO.etichetta + '</div>' +
    '<h3 class="invito-title">' + INVITO.titolo + '</h3><p class="invito-text">' + INVITO.testo + '</p>' +
    '<a class="btn-start" href="' + link + '"><span>' + INVITO.pulsante + '</span></a>' +
    '<p class="invito-alt">Non si apre niente? Scrivi a <strong>' + EMAIL_CONTATTO + '</strong> · ' +
    '<button class="btn-copia" onclick="copiaEmail(this)">' + INVITO.copia + '</button></p></div>';
}

async function copiaEmail(btn) {
  const link = new URL(btn.closest('.invito-section').querySelector('a').href);
  try {
    await navigator.clipboard.writeText(link.searchParams.get('body'));
    btn.textContent = 'Copiato';
  } catch (e) {
    btn.textContent = 'Copia non riuscita';
  }
}
