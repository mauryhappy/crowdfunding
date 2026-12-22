// TEST IN COPPIA — usato da index.html (creazione del link) e coppia.html (risposte)
// Nei testi, {N} diventa il nome di chi ha mandato il link.
// Nel link viaggiano solo i due motori principali e il nome, per esempio: coppia.html#VT-Maria

const NOMI_MOTORI = {V:`Visione`, R:`Riconoscimento`, T:`Tribù`, K:`Prova di sé`, S:`Sicurezza`, A:`Libertà`};
const SENZA_NOME = `chi ti ha scritto`;

const COPPIA_INVITO = {
  etichetta: `Il test in coppia`,
  titolo: `La tua spinta si vede da fuori?`,
  testo: `Manda il test a una persona che ti conosce o che dovrebbe sostenerti. Risponderà a sette domande su di te e scoprirete se vede quello che ti muove davvero.`,
  nota: `Nel link ci sono il nome che scrivi e i tuoi due motori principali. Chi lo riceve li scopre alla fine. Il punteggio di prontezza non viene condiviso.`,
  messaggio: `Ho fatto un test su cosa mi spinge a lanciare la mia campagna di crowdfunding. Secondo te, cos'è? Sono sette domande, due minuti:`
};

// Sei domande in cui ogni motore compare quattro volte, più una scelta secca che pesa di più.
const DOMANDE_COPPIA = [
  {text:`Quando {N} parla del progetto, su che cosa si accende di più?`, options:[
    {text:`Su quello che esisterà quando sarà finito.`,m:`V`},
    {text:`Su come verrà accolto.`,m:`R`},
    {text:`Sulle persone che ne faranno parte.`,m:`T`},
    {text:`Sulla sfida di riuscirci.`,m:`K`}]},
  {text:`Secondo te, perché {N} pensa proprio al crowdfunding?`, options:[
    {text:`Perché vuole che il progetto si veda.`,m:`R`},
    {text:`Perché vuole coinvolgere altre persone fin dall'inizio.`,m:`T`},
    {text:`Perché vuole capire se c'è interesse prima di rischiare.`,m:`S`},
    {text:`Perché vuole decidere senza chiedere il permesso.`,m:`A`}]},
  {text:`Che cosa farebbe più fatica ad accettare?`, options:[
    {text:`Un progetto diverso da come lo immagina.`,m:`V`},
    {text:`Scoprire di non esserne all'altezza.`,m:`K`},
    {text:`Perdere soldi per un rischio evitabile.`,m:`S`},
    {text:`Qualcuno che decide al suo posto.`,m:`A`}]},
  {text:`Se la campagna andasse bene, quale frase direbbe {N}?`, options:[
    {text:`«Guarda quante persone siamo.»`,m:`T`},
    {text:`«Allora ne ero capace.»`,m:`K`},
    {text:`«Adesso so che può reggersi.»`,m:`S`},
    {text:`«L'ho fatto a modo mio.»`,m:`A`}]},
  {text:`Di fronte a una proposta importante di un grande partner, che cosa guarderebbe per prima?`, options:[
    {text:`Se rispetta l'idea originale.`,m:`V`},
    {text:`Se il suo lavoro ne esce valorizzato.`,m:`R`},
    {text:`Se le garanzie sono solide.`,m:`S`},
    {text:`Se può ancora decidere in autonomia.`,m:`A`}]},
  {text:`Tra cinque anni, che cosa ricorderà {N} con più orgoglio?`, options:[
    {text:`Il progetto, che prima non c'era.`,m:`V`},
    {text:`La stima che ha ricevuto.`,m:`R`},
    {text:`Le persone conosciute lungo la strada.`,m:`T`},
    {text:`Il fatto di avercela fatta.`,m:`K`}]},
  {text:`Se dovessi scegliere una cosa sola: che cosa spinge davvero {N}?`, peso:1.5, options:[
    {text:`Far esistere qualcosa che ancora non c'è.`,m:`V`},
    {text:`Vedere riconosciuto il proprio lavoro.`,m:`R`},
    {text:`Costruire qualcosa insieme ad altri.`,m:`T`},
    {text:`Mettersi alla prova.`,m:`K`},
    {text:`Costruire su basi sicure.`,m:`S`},
    {text:`Avere la libertà di fare a modo proprio.`,m:`A`}]}
];

const DISTANZE = {
  arriva: {titolo:`La spinta arriva`, testo:`Hai visto lo stesso motore che è emerso dalle risposte di {N}. Quando la motivazione si riconosce da fuori, raccontare la campagna diventa più semplice.`},
  inParte: {titolo:`La spinta arriva in parte`, testo:`I vostri due sguardi si toccano, ma mettono al primo posto cose diverse. Tu vedi una spinta che c'è, però non quella principale.`},
  nonArriva: {titolo:`La spinta non si vede ancora`, testo:`Tu e {N} indicate motori diversi. Non è un errore di nessuno dei due: è una parte della storia che non è stata ancora raccontata, ed è utile scoprirlo prima del lancio.`}
};

// Scelti in base al motore principale di chi ha mandato il link.
const DA_CHIEDERE = {
  V: `Che cosa esisterà, alla fine, che oggi non c'è?`,
  R: `Di chi ti farebbe più piacere la stima, e per quale parte del lavoro?`,
  T: `Chi vorresti accanto in questo progetto, e per fare che cosa?`,
  K: `Che cosa vorresti dimostrare a te con questa campagna?`,
  S: `Quale rischio ti preoccupa di più, e che cosa ti darebbe tranquillità?`,
  A: `Quale decisione non vorresti mai lasciare ad altri, e perché?`
};
const DA_MOSTRARE = {
  V: `Racconta prima di tutto che cosa cambia quando il progetto esiste, e solo dopo come lo farai.`,
  R: `Mostra il lavoro già fatto e di' apertamente che ci tieni: chi sostiene capisce meglio perché il suo gesto conta.`,
  T: `Fai vedere le persone già coinvolte e spiega che cosa può fare chi si unisce adesso.`,
  K: `Racconta la sfida, compresa la parte difficile: chi sostiene si affeziona a chi ci prova.`,
  S: `Mostra i conti e i passi già verificati: la tua prudenza è un motivo per fidarsi.`,
  A: `Spiega perché hai scelto di farlo in modo indipendente e che cosa si perderebbe altrimenti.`
};

function pulisciNome(n) { return (n || '').replace(/[\u0000-\u001f<>{}]/g, '').trim().slice(0, 30); }
function codificaCoppia(primario, secondario, nome) {
  const n = pulisciNome(nome);
  return primario + secondario + (n ? '-' + encodeURIComponent(n).replace(/'/g, '%27') : '');
}
// Restituisce null se il link è incompleto o rovinato.
function leggiCoppia(hash) {
  const m = /^#?([VRTKSA])([VRTKSA])(?:-(.*))?$/.exec(hash || '');
  if (!m || m[1] === m[2]) return null;
  let nome = '';
  try { nome = pulisciNome(decodeURIComponent(m[3] || '')); } catch (e) {}
  return {primario: m[1], secondario: m[2], nome};
}
// scelte: indice dell'opzione per ogni domanda. A parità vince il motore scelto più di recente.
function calcolaSguardo(scelte) {
  const p = {}, ultimo = {};
  scelte.forEach((oi, qi) => {
    const q = DOMANDE_COPPIA[qi], m = q.options[oi].m;
    p[m] = (p[m] || 0) + (q.peso || 1);
    ultimo[m] = qi;
  });
  return Object.keys(p).sort((a, b) => p[b] - p[a] || ultimo[b] - ultimo[a]);
}
function distanza(io, sguardo) {
  if (sguardo[0] === io.primario) return 'arriva';
  if (sguardo[0] === io.secondario || sguardo[1] === io.primario) return 'inParte';
  return 'nonArriva';
}
async function copiaTesto(btn, testo) {
  try { await navigator.clipboard.writeText(testo); btn.textContent = 'Copiato'; }
  catch (e) { btn.textContent = 'Copia non riuscita'; }
}

// Riquadro nei risultati di index.html
function buildCoppia(primario, secondario) {
  return '<div class="invito-section" id="coppia" data-m="' + primario + secondario + '"><div class="invito-label">' + COPPIA_INVITO.etichetta + '</div>' +
    '<h3 class="invito-title">' + COPPIA_INVITO.titolo + '</h3><p class="invito-text">' + COPPIA_INVITO.testo + '</p>' +
    '<label class="invito-alt" for="coppiaNome">Il tuo nome (facoltativo)</label><input class="coppia-nome" id="coppiaNome" maxlength="30" autocomplete="given-name">' +
    '<button class="btn-start" onclick="inviaCoppia()"><span>→ Manda su WhatsApp</span></button>' +
    '<p class="invito-alt"><button class="btn-copia" onclick="copiaTesto(this,messaggioCoppia())">Copia messaggio e link</button></p>' +
    '<p class="invito-alt">' + COPPIA_INVITO.nota + '</p></div>';
}
function messaggioCoppia() {
  const m = document.getElementById('coppia').dataset.m;
  const url = new URL('coppia.html', location.href);
  url.search = '';
  return COPPIA_INVITO.messaggio + '\n' + url.href.split('#')[0] + '#' + codificaCoppia(m[0], m[1], document.getElementById('coppiaNome').value);
}
function inviaCoppia() { window.open('https://wa.me/?text=' + encodeURIComponent(messaggioCoppia()), '_blank', 'noopener'); }
