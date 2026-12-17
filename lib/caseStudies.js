/* Full case studies, by project slug. A project without one shows the "coming soon" text.
   The clients are fictional and so are these stories: every project page says so, unless the project has `real: true`
   in lib/data.js. For a real client write only true facts. `results` and `quote` are optional.
   Orbit Companion: `results` and `quote` must match "Storie di clienti" on the home (components/CaseStudy.jsx).
   The other quotes are the reviews in `testimonials` (lib/data.js): keep them identical. */
export const caseStudies = {
  "orbit-companion": {
    lead: "Orbit Companion sapeva già fare molto. Il lavoro è stato farlo sembrare semplice: un dispositivo e un’interfaccia che parlano la stessa lingua, dalla prima accensione all’uso di ogni giorno.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "Kestrel Labs progetta tecnologia di consumo. Orbit Companion unisce un oggetto fisico, da tenere in casa, e un’interfaccia che ne mostra lo stato e ne governa le funzioni.",
          "Le capacità c’erano tutte. Il problema era arrivarci: più funzioni significano più schermate, più segnali e più decisioni da prendere. Togliere qualcosa sarebbe stata la via più facile, ma avrebbe impoverito il prodotto.",
        ],
      },
      {
        title: "L’obiettivo",
        text: [
          "Rendere il prodotto più facile da capire e da usare senza togliergli nessuna delle sue capacità. Per questo dispositivo e interfaccia sono stati ripensati insieme, come un unico progetto, attorno a come le persone li usano davvero.",
        ],
      },
      {
        title: "Come ci siamo arrivati",
        text: ["Cinque settimane, dal primo audit al lancio, seguendo le cinque fasi del nostro metodo."],
        list: [
          ["Analisi", "Un audit del prodotto esistente, per capire dove nascono gli attriti tra la configurazione e l’uso quotidiano."],
          ["Strategia", "Le priorità, concordate con il cliente: cosa deve essere subito visibile e cosa può aspettare."],
          ["Concept", "Più direzioni a confronto, per scegliere quella che teneva insieme oggetto e schermo."],
          ["Design", "Un sistema completo: comandi, stati, componenti e regole per farli crescere."],
          ["Lancio", "File ordinati, supporto al rilascio e attenzione a cosa cambia dopo."],
        ],
      },
      {
        title: "Un’interfaccia calma",
        text: ["“Calma” vuol dire che il prodotto chiede attenzione solo quando serve. Tre scelte la rendono concreta."],
        list: [
          ["Comandi", "Sul dispositivo c’è una sola manopola, grande e facile da trovare. Sullo schermo un menu essenziale porta alle aree principali."],
          ["Feedback", "Una sottile luce ambra sul dispositivo e lo stesso ambra nell’interfaccia. Il colore indica ciò che conta; il resto rimane su toni scuri e neutri."],
          ["Onboarding", "La configurazione è stata semplificata per eliminare ogni attrito, così i primi minuti assomigliano già all’uso di tutti i giorni."],
        ],
      },
      {
        title: "Un sistema, non una schermata",
        text: [
          "L’interfaccia è costruita a schede: ognuna risponde a una sola domanda, con la stessa gerarchia di titolo, dato e dettaglio. Chi impara a leggerne una sa leggere tutte le altre.",
          "È un vantaggio anche per il team di Kestrel Labs: una nuova funzione diventa una nuova scheda, con regole già scritte, e non una nuova eccezione.",
        ],
      },
    ],
    results: [
      ["5", "settimane", "Dal primo audit al lancio"],
      ["41%", "", "Aumento delle conversioni dopo il lancio"],
      ["3,1%", "", "Engagement sulle pagine prodotto"],
    ],
    quote: {
      text: "Il redesign ha reso il prodotto più facile da capire e da usare, senza togliergli nessuna delle sue capacità. Si sente che è stato pensato da ogni angolazione.",
      person: { name: "Nora Lindqvist", role: "Fondatrice e CEO, Kestrel Labs", img: "/immagini/nora-lindqvist-volto.webp" },
    },
  },
  "kinetic-bloom": {
    lead: "L’energia solare è fatta di cose che non si vedono: luce, flusso, tempo. Con Kinetic Bloom abbiamo dato a Solare un’identità che si muove, perché anche l’energia lo fa.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "Nel fotovoltaico i brand tendono ad assomigliarsi: un sole, una foglia, molto verde, tante promesse. Solare voleva uscire da quel vocabolario e parlare di ciò che conosce davvero: il mestiere di chi gli impianti li progetta, li controlla e li fa durare.",
          "Serviva un linguaggio capace di tenere insieme due mondi, la precisione della tecnica e la vitalità dell’energia.",
        ],
      },
      {
        title: "L’idea",
        text: [
          "Un pannello resta fermo, ma tutto ciò che fa è movimento. Da qui il nome Kinetic Bloom, “fioritura cinetica”: un sistema visivo che nasce dalla griglia ordinata dei moduli e si apre seguendo la luce.",
        ],
      },
      {
        title: "Il sistema visivo",
        text: ["Ogni elemento parte da qualcosa che si trova davvero sul campo."],
        list: [
          ["Griglia", "Le linee dei pannelli, con la loro prospettiva, diventano la struttura di ogni impaginato."],
          ["Colore", "I blu delle celle e il bianco della luce, con toni caldi usati con misura."],
          ["Fotografia", "Persone al lavoro e mani sui materiali, in luce naturale. Niente mani che reggono germogli."],
        ],
      },
      {
        title: "Il movimento",
        text: [
          "Il motion non è un effetto aggiunto alla fine: è parte dell’identità. Le forme si accendono in sequenza, modulo dopo modulo, con accelerazioni morbide che ricordano la luce che cresce durante la giornata.",
          "Poche regole, sempre le stesse: una direzione, un ritmo, un punto da cui tutto comincia. Così un’animazione di pochi secondi e un video più lungo restano riconoscibili come parti dello stesso brand.",
        ],
      },
      {
        title: "Cosa abbiamo consegnato",
        text: ["Un’identità pensata per vivere sia ferma sia in movimento."],
        list: [
          ["Identità", "Sistema visivo, palette, tipografia e linee guida."],
          ["Motion", "Principi di animazione e modelli pronti per schermi e social."],
          ["Immagini", "Una direzione fotografica da seguire nei servizi futuri."],
        ],
      },
    ],
  },
  "arc-velocity-r8": {
    lead: "Un motore non ha bisogno di decorazioni: ogni pezzo è lì per un motivo. Per Arc Velocity R8 abbiamo chiesto la stessa cosa al design.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "Veltra Motors lavora in un settore in cui la tecnica è il racconto. Il rischio, quando si passa allo schermo, è perderla: schede piene di dati che parlano solo agli esperti, oppure immagini spettacolari che non spiegano nulla.",
          "Con Arc Velocity R8 il marchio cercava una via diversa: far capire la meccanica senza semplificarla troppo.",
        ],
      },
      {
        title: "L’idea",
        text: [
          "Lasciare la meccanica a vista. Condotti, collettori, cablaggi: ciò che di solito sta sotto il cofano diventa il protagonista, e il design fa quello che fa un buon telaio. Regge tutto, senza farsi notare.",
        ],
      },
      {
        title: "Dal prodotto allo schermo",
        text: ["Oggetto e parte digitale seguono le stesse tre regole."],
        list: [
          ["Funzione", "Ogni elemento ha un compito. Se non aiuta a capire o a scegliere, esce dal progetto."],
          ["Materia", "Fondi scuri, metallo e pochi accenti di colore, presi dai dettagli tecnici e non aggiunti sopra."],
          ["Ritmo", "Prima l’insieme, poi il particolare: ci si avvicina al motore un passo alla volta."],
        ],
      },
      {
        title: "Un’interfaccia per due sguardi",
        text: [
          "Chi è appassionato vuole i dettagli, chi è curioso vuole capire da dove cominciare. L’interfaccia serve entrambi con livelli successivi: un’immagine e una frase per iniziare, i dati tecnici quando si sceglie di approfondire.",
          "Nessuno viene messo davanti a una tabella senza averla chiesta, e nessuno deve cercare a lungo il numero che gli interessa.",
        ],
      },
      {
        title: "Cosa abbiamo consegnato",
        text: ["Un progetto unico, dal prodotto alla sua presentazione digitale."],
        list: [
          ["Prodotto", "Linguaggio formale, materiali e gerarchia dei dettagli."],
          ["Digitale", "Struttura dei contenuti, interfaccia e componenti riutilizzabili."],
          ["Linee guida", "Regole per applicare lo stesso linguaggio ai modelli successivi."],
        ],
      },
    ],
  },
  "northline-thermal": {
    lead: "La prima cosa che un cliente tocca non è il prodotto: è la scatola. Per Haldrek® abbiamo progettato Northline Thermal™ partendo da lì.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "Quando si compra online manca il negozio: niente vetrina, niente persona che accoglie. Tutto quel lavoro passa alla confezione, che spesso è solo un contenitore da aprire e buttare.",
          "Haldrek® voleva che l’arrivo del pacco fosse un momento del brand, senza trasformarlo in uno spreco di materiali.",
        ],
      },
      {
        title: "L’idea",
        text: [
          "Una scatola che saluta. Fuori resta sobria; aprendola, la prima cosa che si incontra è un messaggio sotto il coperchio: “Hello, beautiful”. Due parole, nel punto esatto in cui cade lo sguardo.",
        ],
      },
      {
        title: "I materiali",
        text: ["Poche scelte, fatte per essere sentite con le mani prima ancora che viste."],
        list: [
          ["Cartone", "Naturale e a vista, con il suo colore. È la base di tutto il sistema."],
          ["Etichetta", "Nera, con cornice e caratteri chiari: un solo punto di contrasto, impossibile da non vedere."],
          ["Interno", "Carta sagomata che protegge il flacone e lo presenta al centro, come in un nido."],
        ],
      },
      {
        title: "Il gesto di aprire",
        text: [
          "Abbiamo disegnato l’apertura come una piccola sequenza: si solleva il coperchio, si legge il messaggio, si scopre il prodotto. Ogni passaggio ha un solo protagonista.",
          "Il flacone, bianco e senza fronzoli, risalta proprio perché attorno tutto è caldo e ruvido.",
        ],
      },
      {
        title: "Cosa abbiamo consegnato",
        text: ["Un sistema che può accogliere prodotti diversi restando riconoscibile."],
        list: [
          ["Identità", "Tipografia, etichette e tono dei messaggi."],
          ["Packaging", "Struttura della scatola, interno e materiali."],
          ["Linee guida", "Regole per nuovi formati e per chi li produce."],
        ],
      },
    ],
    quote: {
      text: "Lavorare con Vantre è stato sorprendentemente semplice. Le decisioni sono state prese presto, spiegate con chiarezza e mai rimesse in discussione a metà strada.",
      person: { name: "Daniel Hart", role: "Amministratore delegato, Haldrek®", img: "/immagini/daniel-hart-volto.webp" },
    },
  },
  "maison-ombre": {
    lead: "Un profumo non si può vedere né sentire attraverso uno schermo. Per Lunelle abbiamo lavorato su ciò che gli sta intorno: la luce, l’ombra, il tempo che ci si prende.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "Lunelle aveva un’idea forte ma difficile da mettere a fuoco: il profumo come rito quotidiano, non come lusso da esibire. Mancava un sistema che la rendesse visibile allo stesso modo su un flacone, un biglietto da visita e una pagina web.",
        ],
      },
      {
        title: "L’idea",
        text: [
          "“The art of luminous rituals”, l’arte dei rituali luminosi. La luce che entra da una finestra e disegna un’ombra sul muro è diventata il centro del progetto, e gli ha dato il nome: Maison Ombre.",
        ],
      },
      {
        title: "L’identità",
        text: ["Un sistema essenziale, in cui ogni elemento lascia spazio agli altri."],
        list: [
          ["Logo", "Il nome in maiuscole sottili e un monogramma con le due L intrecciate in un ovale, per i formati più piccoli."],
          ["Tipografia", "Un carattere con grazie per i titoli, elegante e morbido, accanto a uno lineare per leggere con facilità."],
          ["Colore", "Alabastro, sabbia, champagne, verde oliva e un nero profondo: i toni di una stanza a metà pomeriggio."],
        ],
      },
      {
        title: "Il sito",
        text: [
          "Il sito ha il ritmo del brand. Una grande immagine, poche parole, molto spazio: si entra nell’atmosfera prima di arrivare al catalogo. Collezioni, atelier, filosofia e journal sono a un passo, sempre nella stessa posizione.",
          "Sul telefono non è una versione ridotta: l’immagine resta protagonista e il testo la segue, così l’esperienza è la stessa anche in pochi centimetri.",
        ],
      },
      {
        title: "Cosa abbiamo consegnato",
        text: ["Tutto il necessario perché Lunelle sia riconoscibile ovunque la si incontri."],
        list: [
          ["Identità", "Logo, monogramma, tipografia, palette e linee guida."],
          ["Stampati", "Confezioni, biglietti da visita e catalogo."],
          ["Web", "Design del sito per computer e telefono."],
        ],
      },
    ],
    quote: {
      text: "Hanno trovato l’idea attorno a cui il nostro brand girava da anni, e in poche settimane ci hanno costruito un intero sistema.",
      person: { name: "Clara Benedetti", role: "Responsabile marketing, Lunelle", img: "/immagini/clara-benedetti-volto.webp" },
    },
  },
  "the-quiet-signal": {
    lead: "Una scogliera, un fuoristrada, una lanterna accesa. The Quiet Signal è una campagna che abbassa la voce per farsi ascoltare.",
    sections: [
      {
        title: "Il punto di partenza",
        text: [
          "La pubblicità di solito alza il volume: tagli veloci, musica forte, promesse in sovrimpressione. Ardent voleva il contrario, una campagna che si ricordasse per quello che lascia in sospeso.",
        ],
      },
      {
        title: "L’idea",
        text: [
          "“For what burns within”, per ciò che brucia dentro. Non un incendio, ma una piccola luce che resiste: quella che ognuno porta con sé quando intorno fa freddo. Il segnale silenzioso del titolo è proprio questo.",
        ],
      },
      {
        title: "Il film",
        text: ["Il linguaggio è quello del cinema, con pochi elementi e scelti con cura."],
        list: [
          ["Luogo", "Una costa aperta e ventosa, più grande di chi la guarda."],
          ["Luce", "L’alba, quando il cielo è ancora freddo e il primo sole scalda solo l’orizzonte."],
          ["Protagonista", "Un uomo di spalle. Non sappiamo chi sia né cosa aspetti, e possiamo metterci al suo posto."],
        ],
      },
      {
        title: "Un solo punto caldo",
        text: [
          "Tutta l’immagine vive di blu, grigi e verdi scuri. L’unico calore vicino a noi viene dalla lanterna nel retro dell’auto: l’occhio ci arriva da solo, senza che nessuno glielo indichi.",
          "La stessa regola guida tutta la campagna: una scena ampia e fredda, un dettaglio acceso, il nome in fondo con caratteri classici e molto spazio attorno.",
        ],
      },
      {
        title: "Cosa abbiamo consegnato",
        text: ["Un racconto che funziona intero e anche in un singolo fotogramma."],
        list: [
          ["Campagna", "Concept, messaggio e direzione artistica."],
          ["Film", "Storyboard, fotogrammi chiave e trattamento visivo."],
          ["Declinazioni", "Immagini per affissioni, stampa e schermi."],
        ],
      },
    ],
  },
};
