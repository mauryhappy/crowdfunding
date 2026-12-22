// TESTI DELL'ANALISI FINALE — usati da index.html e text.html
// L'analisi è fatta di tre paragrafi:
//   1. rivela   → cosa dice la combinazione dei due motori principali
//   2. tensione → il rischio da tenere d'occhio
//   3. domanda  → scelta in base al motore primario e alla fase di prontezza
// Per modificare un testo basta cambiare le parole tra i backtick (`).
// Lettere: V Visione, R Riconoscimento, T Tribù, K Prova di sé, S Sicurezza, A Libertà

const ANALISI_COPPIE = {
  "V+R": {
    rivela: `Arrivi al lancio con un'idea precisa e con il desiderio che venga capita da chi la guarda. È probabile che tu curi molto il racconto: il video, la prima frase, l'immagine di copertina. Per te la campagna è già parte dell'opera.`,
    tensione: `Il rischio è leggere ogni contributo mancato come un'incomprensione dell'idea. Spesso chi non sostiene ha capito benissimo: non ha trovato una ricompensa adatta, o non ha visto il messaggio al momento giusto. Tieni separate le due cose, o finirai per riscrivere la storia quando andava corretta l'offerta.`
  },
  "V+T": {
    rivela: `Vedi già il progetto finito e, dentro quell'immagine, ci sono altre persone. Non cerchi clienti: cerchi chi voglia abitare l'idea insieme a te. Questo rende naturale una parte del lavoro che per molti è faticosa, cioè parlare con i sostenitori.`,
    tensione: `L'entusiasmo di chi ti sta vicino può sembrare domanda. Un "che bello, ti seguo" non è un contributo, e una comunità calorosa può restare piccola. Prima del lancio trasforma l'affetto in impegni verificabili: nomi, date, cifre.`
  },
  "V+K": {
    rivela: `Hai in testa uno standard alto e vuoi dimostrare di poterlo raggiungere. Questo ti porta a preparare con serietà e a non accontentarti della prima versione. Chi sostiene lo percepisce: i progetti curati ispirano fiducia.`,
    tensione: `La distanza tra ciò che immagini e ciò che hai oggi può diventare un motivo per rimandare sempre. Una campagna però non mostra un'opera finita: mostra una promessa credibile. Decidi in anticipo che cosa è "abbastanza buono" e scrivilo, prima che sia l'ansia a spostare l'asticella.`
  },
  "V+S": {
    rivela: `Tieni insieme due cose che di solito si escludono: credi nell'idea e vuoi vedere i conti. Ti avvicini al lancio facendo domande concrete su costi, tempi e domanda reale. È una base solida, soprattutto per chi dovrà fidarsi di te.`,
    tensione: `Il pericolo è che la prudenza entri nel racconto. Se la pagina parla soprattutto di rischi coperti e piani di riserva, chi legge capisce che sei affidabile ma non perché dovrebbe importargli. Lascia aprire alla visione e usa i numeri per sostenerla.`
  },
  "V+A": {
    rivela: `Vuoi che il progetto esista nella forma che hai in mente, senza qualcuno che ne smussi gli angoli. Per te il crowdfunding non è un ripiego: è il modo coerente di fare questa cosa. Una posizione così netta attira chi la condivide.`,
    tensione: `Attenzione a trattare ogni osservazione come un'interferenza. I sostenitori non sono un editore, ma vedono punti oscuri che a te sfuggono perché l'idea la conosci troppo bene. Stabilisci che cosa non è negoziabile e lascia davvero aperto il resto.`
  },
  "R+T": {
    rivela: `Per te conta chi ti sostiene, non solo quanti. Cerchi la conferma di persone che stimi e a cui senti di appartenere. Questo ti porta a curare le relazioni e ti rende credibile quando chiedi qualcosa in prima persona.`,
    tensione: `Il punto delicato è il silenzio di chi conosci. Qualcuno su cui contavi non contribuirà, e quasi mai per il motivo che immagini. Se non lo metti in conto prima, rischi di passare la campagna a interpretare le assenze invece di occuparti di chi è arrivato.`
  },
  "R+K": {
    rivela: `Ti esponi in prima persona: vuoi misurarti con una prova vera e vuoi che il risultato si veda. È un'energia che regge bene la fatica, perché il lancio per te significa qualcosa. Probabilmente prepari più di quanto racconti.`,
    tensione: `Con questi due motori il contatore della campagna può diventare un voto su di te. Nei giorni centrali, quando quasi tutte le campagne rallentano, è un peso che toglie lucidità. Decidi ora con quale frequenza guarderai i numeri e chi ti aiuterà a leggerli.`
  },
  "R+S": {
    rivela: `Vuoi una risposta pubblica, ma preferisci averne qualche indizio in anticipo. Ti avvicini al lancio cercando segnali: iscritti, reazioni, prove che la domanda ci sia. È un buon istinto, perché le campagne che partono bene di solito erano già partite prima.`,
    tensione: `Il rischio è cercare rassicurazioni invece di informazioni. I complimenti tranquillizzano, ma non dicono se qualcuno pagherà. Scegli prove che possano anche darti torto, come un preordine o una prenotazione con un piccolo acconto.`
  },
  "R+A": {
    rivela: `Vuoi fare a modo tuo e vuoi che si sappia che è opera tua. Il crowdfunding ti si addice perché mette la tua firma in primo piano, senza un marchio altrui davanti. Hai la stoffa per una campagna con una voce riconoscibile.`,
    tensione: `C'è però una contraddizione da guardare in faccia: rivendichi indipendenza, ma aspetti il giudizio del pubblico. Se la risposta tarda, potresti oscillare tra il compiacere tutti e il chiuderti. Fissa pochi punti fermi e verifica le tue scelte con qualcuno che non ti dia ragione per abitudine.`
  },
  "T+K": {
    rivela: `Vuoi crescere e vuoi farlo in mezzo ad altre persone. Per te la comunità è un luogo dove mettersi alla prova, ricevere risposte sincere, migliorare. È un modo generoso di stare in una campagna, perché rende i sostenitori parte del lavoro.`,
    tensione: `La difficoltà nasce quando senti di dover essere all'altezza di chi ti ha dato fiducia. Per non deludere potresti nascondere i ritardi o prometterti a tutti. Chi sostiene perdona un problema raccontato presto molto più di un silenzio.`
  },
  "T+S": {
    rivela: `Senti la responsabilità verso chi ti sostiene prima ancora di avere ricevuto un euro. Vuoi promettere solo ciò che puoi mantenere e costruire un rapporto che duri oltre la campagna. È una qualità rara, e i sostenitori se ne accorgono.`,
    tensione: `La stessa cura può farti chiedere troppo piano. Se temi di disturbare o di deludere, l'invito diventa vago e le persone non capiscono che hai bisogno di loro adesso. Una richiesta chiara è una forma di rispetto: lascia agli altri la libertà di dire sì o no.`
  },
  "T+A": {
    rivela: `Immagini un gruppo di persone libere che scelgono di fare qualcosa insieme, non un pubblico da intrattenere. Ti avvicini al lancio con un'idea di scambio alla pari. Chi ha già vissuto esperienze simili ti riconoscerà subito.`,
    tensione: `Una comunità senza gerarchie ha comunque bisogno che qualcuno indichi il prossimo passo. Durante la campagna, se tutto è aperto, le decisioni si fermano. Chiarisci su che cosa il gruppo può incidere, su che cosa decidi tu e quando.`
  },
  "K+S": {
    rivela: `Vuoi arrivare al lancio con tutto in ordine. Studi, confronti, controlli i conti, e questo ti risparmierà molti errori comuni. Quando dirai che una cosa si può fare, sarà perché l'hai verificata.`,
    tensione: `Il tuo rischio non è lanciare male, è non lanciare. Ogni verifica ne suggerisce un'altra, e la preparazione può diventare un modo rispettabile di evitare il giudizio. Oltre un certo punto le risposte che ti mancano può dartele solo il pubblico.`
  },
  "K+A": {
    rivela: `Ti misuri con te prima che con gli altri, e vuoi farlo alle tue regole. Sei capace di portare avanti molto lavoro in autonomia e di mantenere uno standard senza che nessuno te lo chieda. È una forza concreta nei mesi di preparazione.`,
    tensione: `Una campagna, però, è il momento in cui da soli non si basta. Chiedere aiuto può sembrarti una resa, quando è parte del mestiere. Scegli prima del lancio due compiti da affidare ad altri, e affidali davvero.`
  },
  "S+A": {
    rivela: `Cerchi un'indipendenza che stia in piedi anche sul piano economico. Guardi al crowdfunding come a uno strumento: verificare la domanda, coprire i costi, non dovere niente a nessuno. È un approccio lucido, che ti protegge dalle illusioni.`,
    tensione: `Ciò che può mancare è il calore. Una pagina impeccabile nei numeri ma avara di motivi personali convince la testa e lascia ferma la mano. Racconta anche perché per te questa libertà vale lo sforzo: è la parte che nessun concorrente può copiare.`
  }
};

// Una domanda per motore primario e fase di prontezza.
// Le fasi hanno gli stessi nomi usati nel punteggio "Prontezza al lancio".
const ANALISI_DOMANDE = {
  V: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: se potessi realizzare solo una parte di questa idea, quale parte la terrebbe viva?`,
    "Fase di preparazione": `La domanda da portarti via è questa: una persona che non ti conosce saprebbe ripetere il tuo progetto in una frase, dopo averlo ascoltato una volta sola? Provalo con tre persone e annota le parole che usano loro.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: che cosa cambia, in concreto, nella vita di chi sostiene il progetto? Se la risposta parla ancora soprattutto del progetto, la pagina va riscritta da lì.`,
    "Pronto al lancio": `Resta una domanda prima di partire: se potessi mostrare una sola cosa per far capire l'idea, quale sarebbe? Mettila all'inizio della pagina, prima di ogni spiegazione.`,
    "Pronto da ieri": `Ti resta una domanda sola: quale dettaglio stai ancora perfezionando che nessun sostenitore noterà? Lascialo com'è e scegli la data.`
  },
  R: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: vorresti realizzare questo progetto anche se nessuno sapesse che è tuo?`,
    "Fase di preparazione": `La domanda da portarti via è questa: di chi vuoi davvero il riconoscimento? Scrivi dieci nomi e chiediti se sono le stesse persone che potrebbero sostenere la campagna.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: chi contribuirà nelle prime quarantotto ore, nome per nome? Se l'elenco è corto, è lì che va il lavoro delle prossime settimane.`,
    "Pronto al lancio": `Resta una domanda prima di partire: che cosa farai il giorno in cui non arriverà nessun contributo? Prepara oggi l'aggiornamento che pubblicherai allora.`,
    "Pronto da ieri": `Ti resta una domanda sola: a chi scriverai personalmente la mattina del lancio? Prepara quei messaggi adesso, uno per uno.`
  },
  T: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: questa comunità esiste già da qualche parte, o speri che nasca con il lancio?`,
    "Fase di preparazione": `La domanda da portarti via è questa: che cosa può fare per il progetto, già questa settimana, chi ti segue? Proponi un gesto piccolo e guarda quante persone lo fanno davvero.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: quante persone ti hanno detto quanto daranno e quando? Chiedilo a voce, una alla volta: le risposte valgono più di qualsiasi numero di iscritti.`,
    "Pronto al lancio": `Resta una domanda prima di partire: perché dovrebbe unirsi qualcuno che non conosce nessuno del gruppo? Rileggi la pagina con i suoi occhi e togli ciò che capisce solo chi c'era già.`,
    "Pronto da ieri": `Ti resta una domanda sola: a chi affiderai un ruolo nella campagna? Scegli tre persone e dai a ciascuna un compito preciso per il primo giorno.`
  },
  K: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: che cosa vuoi dimostrare, e a chi? Se la risposta non riguarda il progetto, vale la pena saperlo adesso.`,
    "Fase di preparazione": `La domanda da portarti via è questa: qual è la parte del lancio che stai evitando? Di solito è quella da cui cominciare, anche in una versione piccola e imperfetta.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: quale risultato considereresti utile anche se la campagna non raggiungesse l'obiettivo? Scrivilo ora, quando puoi ancora rispondere con calma.`,
    "Pronto al lancio": `Resta una domanda prima di partire: chi ti dirà la verità durante la campagna, quando farai più fatica a vederla? Chiedi a quella persona di sentirvi a giorni fissi.`,
    "Pronto da ieri": `Ti resta una domanda sola: che cosa ti serve ancora per sentirti all'altezza? Se la risposta non si può risolvere in una settimana, non è un requisito: è un timore, e può venire con te.`
  },
  S: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: qual è la cifra minima con cui il progetto avrebbe comunque senso?`,
    "Fase di preparazione": `La domanda da portarti via è questa: quale prova ti convincerebbe che la domanda esiste? Definisci un numero e una scadenza, poi rispetta la risposta, qualunque sia.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: l'obiettivo copre davvero tutto, comprese spedizioni, commissioni, tasse e imprevisti? Rifai il conto immaginando il doppio dei sostenitori previsti: a volte il successo costa più del previsto.`,
    "Pronto al lancio": `Resta una domanda prima di partire: quale rischio hai deciso di accettare? Dichiararlo nella pagina ti renderà più credibile che tacerlo.`,
    "Pronto da ieri": `Ti resta una domanda sola: che cosa sapresti tra un mese che non sai già oggi? Se la risposta è "poco", l'attesa non sta più riducendo il rischio.`
  },
  A: {
    "Fase di esplorazione": `Prima di pensare alla campagna, chiediti: da che cosa vuoi liberarti, e che cosa vuoi fare con quella libertà?`,
    "Fase di preparazione": `La domanda da portarti via è questa: quante ore alla settimana puoi dedicare davvero alla campagna? Confrontale con tutto ciò che hai deciso di fare in autonomia e guarda che cosa resta fuori.`,
    "Quasi pronto": `Prima di fissare la data, chiediti: quali decisioni sono solo tue e quali puoi cedere senza perdere niente di importante? Il secondo elenco è il tuo piano di deleghe.`,
    "Pronto al lancio": `Resta una domanda prima di partire: che cosa stai promettendo ai sostenitori che limiterà la tua libertà nei prossimi mesi? Togli adesso le ricompense che non vorresti dover realizzare.`,
    "Pronto da ieri": `Ti resta una domanda sola: chi può portare avanti la campagna per un giorno, se tu non puoi? Trova quella persona e poi parti.`
  }
};

// Restituisce i tre paragrafi: primario e secondario sono le lettere dei motori,
// fase è il nome della fase di prontezza.
function componiAnalisi(primario, secondario, fase) {
  const coppia = ANALISI_COPPIE[primario + '+' + secondario] || ANALISI_COPPIE[secondario + '+' + primario];
  return [coppia.rivela, coppia.tensione, ANALISI_DOMANDE[primario][fase]];
}
