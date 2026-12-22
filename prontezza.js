// PRONTEZZA AL LANCIO — usato da index.html e text.html
// Cinque domande sui fatti, poste dopo le dieci sulle motivazioni.
// Le risposte vanno dalla meno pronta alla più pronta e valgono 0, 1, 2 e 3 punti:
// se le modifichi, mantieni quest'ordine.
// "area" e "passo" servono a indicare da dove cominciare nei risultati.

const DOMANDE_PRONTEZZA = [
  {
    cat: `Prontezza — Il pubblico`,
    text: `Quante persone interessate al progetto puoi contattare direttamente, per email o messaggio?`,
    options: [
      {text: `Non ho ancora una lista.`},
      {text: `Soprattutto amici, parenti e colleghi.`},
      {text: `Ho una lista che va oltre la mia cerchia, ma non so se basta.`},
      {text: `So quanti sostenitori mi servono e la mia lista è almeno dieci volte tanto.`}
    ],
    area: `il pubblico`,
    passo: `Dividi l'obiettivo per il contributo medio che ti aspetti: ottieni quanti sostenitori ti servono. Poi confronta quel numero con le persone che puoi contattare davvero.`
  },
  {
    cat: `Prontezza — Gli impegni`,
    text: `Se lanciassi domani, quanta parte dell'obiettivo sarebbe coperta da persone che ti hanno già detto quanto daranno?`,
    options: [
      {text: `Nessuna: non l'ho ancora chiesto a nessuno.`},
      {text: `Ho ricevuto promesse, ma senza cifre.`},
      {text: `Meno di un terzo, con nomi e cifre.`},
      {text: `Un terzo o più, con nomi e cifre.`}
    ],
    area: `gli impegni raccolti`,
    passo: `Scegli dieci persone e chiedi a ciascuna, a voce, quanto darebbe e in quale giorno. Segna solo le risposte con una cifra.`
  },
  {
    cat: `Prontezza — I conti`,
    text: `Come hai stabilito la cifra da raccogliere?`,
    options: [
      {text: `Non l'ho ancora stabilita.`},
      {text: `A occhio, o guardando campagne simili.`},
      {text: `Ho calcolato i costi principali del progetto.`},
      {text: `Ho calcolato tutto: produzione, ricompense, spedizioni, commissioni, tasse e imprevisti.`}
    ],
    area: `i conti`,
    passo: `Metti in un foglio tutti i costi, comprese ricompense, spedizioni, commissioni, tasse e imprevisti. L'obiettivo nasce da quel totale, non dalla cifra che speri.`
  },
  {
    cat: `Prontezza — La proposta`,
    text: `Chi ha già visto la pagina della campagna, con storia e ricompense?`,
    options: [
      {text: `Nessuno: la pagina non esiste ancora.`},
      {text: `Solo io, è una bozza.`},
      {text: `Alcune persone che mi conoscono.`},
      {text: `Anche persone che non mi conoscono, e l'ho corretta dopo averle ascoltate.`}
    ],
    area: `la proposta`,
    passo: `Mostra la pagina, anche in bozza, a tre persone che non ti conoscono. Chiedi che cosa hanno capito e quale ricompensa sceglierebbero, senza spiegare nulla prima.`
  },
  {
    cat: `Prontezza — Il lavoro`,
    text: `Chi farà che cosa durante la campagna e dopo, fino alla consegna delle ricompense?`,
    options: [
      {text: `Non ci ho ancora pensato.`},
      {text: `Farò tutto io, giorno per giorno.`},
      {text: `Ho un piano per le settimane di campagna.`},
      {text: `Ho un calendario fino alla consegna e so chi segue ogni parte.`}
    ],
    area: `l'organizzazione`,
    passo: `Scrivi un calendario che arrivi fino alla consegna dell'ultima ricompensa e metti un nome accanto a ogni attività. Dove compare sempre il tuo, cerca aiuto.`
  }
];

// Fasi in base al punteggio. I nomi ("tag") sono usati anche in analisi.js.
const RL = [
  {min:0,max:39,tag:`Fase di esplorazione`,text:`Il progetto è ancora all'inizio, ed è un buon momento per scoprirlo: correggere adesso non costa quasi nulla. Non fissare una data, costruisci prima le basi.`},
  {min:40,max:54,tag:`Fase di preparazione`,text:`Alcune basi ci sono, altre sono ancora in costruzione. Lavora su quelle prima di fissare una data di lancio.`},
  {min:55,max:69,tag:`Quasi pronto`,text:`Buona parte del lavoro è fatta, ma resta almeno un punto debole che in campagna si farebbe sentire. Affrontalo prima di annunciare la data.`},
  {min:70,max:84,tag:`Pronto al lancio`,text:`Le basi ci sono: puoi definire una data e usare il tempo che resta per rafforzare i punti meno solidi.`},
  {min:85,max:100,tag:`Pronto da ieri`,text:`Pubblico, impegni, conti, proposta e organizzazione sono al loro posto. Nessuna preparazione garantisce il risultato, ma aspettare ancora aggiungerebbe poco.`}
];

// Con almeno una risposta da 0 punti il punteggio non supera questo limite:
// una base del tutto mancante non si compensa con le altre.
const LIMITE_SE_MANCA_UNA_BASE = 69;

// punti: elenco delle risposte (0-3) alle domande qui sopra
function calcolaProntezza(punti) {
  const tot = punti.reduce((a, b) => a + b, 0);
  const pieno = Math.round(tot / (punti.length * 3) * 100);
  const manca = punti.includes(0);
  const score = manca ? Math.min(pieno, LIMITE_SE_MANCA_UNA_BASE) : pieno;
  const minimo = Math.min(...punti);
  return {
    score,
    limitato: score < pieno,
    fase: RL.find(l => score >= l.min && score <= l.max),
    debole: minimo < 3 ? DOMANDE_PRONTEZZA[punti.indexOf(minimo)] : null
  };
}
