// Tutti i contenuti del sito in un unico posto: modifica qui testi, immagini e numeri.
// the site address, used for canonical URLs, sitemap, share previews and structured data.
// On Vercel it is the address of the published site (or the custom domain, once connected there)
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteUrl = host ? `https://${host}` : "https://vantre.studio";

export const nav = [
  { label: "Progetti", href: "#projects" },
  { label: "Chi siamo", href: "#about" },
  { label: "Lab", href: "#lab" },
  { label: "Contatti", href: "#contact" },
];

export const heroServices = ["Identità", "Prodotto", "Digitale", "Motion"];

// focus: the point of the photo kept in view when it is cropped;
// blur: tiny preview shown while the photo loads (regenerate it when the photo changes)
// real: add `real: true` to a project done for a real client, to hide the "progetto dimostrativo" note on its page
// summary: shown on the project page and used as its Google description (about 150 characters); alt: what the photo shows
export const projects = [
  [
    {
      slug: "kinetic-bloom",
      summary:
        "Identità visiva e motion design per Solare: un progetto Vantre del 2026 che porta il mondo del fotovoltaico in un linguaggio di brand in movimento.",
      alt: "Un tecnico con il casco controlla una fila di pannelli solari",
      title: "Kinetic Bloom",
      client: "Solare",
      img: "/immagini/solare-pannelli.webp",
      focus: "50% 35%",
      blur: "data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAADwAQCdASoMAAgAA4BaJZQCdAEQLqn4jgAA/O88yiHcm4at261JV/2XlRhPQr/16CSmsyc2scKhogAA",
      scope: "Identità, Motion",
      year: "2026",
    },
    {
      slug: "arc-velocity-r8",
      summary:
        "Product design e design digitale per Veltra Motors, marchio automotive: un progetto Vantre del 2025 tra meccanica, prodotto e interfacce.",
      alt: "Motore da corsa Cosworth con prese d’aria e collettori a vista",
      title: "Arc Velocity R8",
      client: "Veltra Motors",
      img: "/immagini/veltra-cosworth.webp",
      focus: "50% 47%",
      blur: "data:image/webp;base64,UklGRnAAAABXRUJQVlA4IGQAAADQAwCdASoMABUAPu1iqU2ppaOiMAgBMB2JZQAAXfT3XXV2pW+OawAA/tyawE4FGtNSB0EpfrpOx0+Na9VbReCgi6C1IrqaWooFdIuImjENi3oqHm9rXIzaC1yMPlm9Hnf6BAAA",
      scope: "Prodotto, Digitale",
      year: "2025",
    },
    {
      slug: "northline-thermal",
      summary:
        "Identità visiva e packaging per Haldrek®: un progetto Vantre del 2025 in cui la confezione diventa parte del racconto del brand.",
      alt: "Scatola in cartone aperta con un flacone bianco tra la carta da imballaggio",
      title: "Northline Thermal™",
      client: "Haldrek®",
      img: "/immagini/haldrek-confezione.webp",
      focus: "50% 70%",
      blur: "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAADwAwCdASoMABIAPu1iqU2ppaOiMAgBMB2JYgCdMoMYADuLdnFEX1+AAP3qvBfnk1qYupYYIsz1/eFb0rk7m12teVyNY6pu+Teg6g08Qk/1/ePrMmSgdHkbzGdBlIlbHS9NnIJnKkvRgJZ4xF0jlWtKOJwhidc/pFUAAA==",
      scope: "Identità, Packaging",
      year: "2025",
    },
  ],
  [
    {
      slug: "maison-ombre",
      summary:
        "Identità visiva e sito web per Lunelle, marchio di profumi: un progetto Vantre del 2026 che tiene insieme logo, tipografia, colori e web.",
      alt: "Identità di Lunelle: logo, tipografia e palette accanto al sito su computer e telefono",
      title: "Maison Ombre",
      client: "Lunelle",
      img: "/immagini/lunelle.webp",
      focus: "50% 50%",
      blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoMAAcAA4BaJYwCdADJUgOd0YAA/tbXzlPdiiuUB5zbYekNaNlqcjMTa04SmCKKdKuIAA==",
      scope: "Identità, Web",
      year: "2026",
    },
    {
      slug: "orbit-companion",
      summary:
        "Product design e interfaccia per Kestrel Labs: comandi, feedback e onboarding ripensati attorno a come le persone usano davvero il dispositivo.",
      alt: "Il dispositivo di Kestrel Labs accanto allo schermo con la sua interfaccia",
      title: "Orbit Companion",
      client: "Kestrel Labs",
      img: "/immagini/kestrel-labs.webp",
      focus: "50% 50%",
      blur: "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoMAAcAA4BaJZQAAv+sVt4xlAAA/rXpIiy3aBP46OW6UDa0verHP2aM61ox2eHj9lBfsJmjyxRfiOY1GXgAAA==",
      scope: "Prodotto, Interfaccia",
      year: "2026",
    },
    {
      slug: "the-quiet-signal",
      summary:
        "Campagna e film per Ardent: un progetto Vantre del 2024 dal tono cinematografico, costruito attorno al messaggio “For what burns within”.",
      alt: "Un uomo accanto a un fuoristrada su una scogliera all’alba, con il logo Ardent",
      title: "The Quiet Signal",
      client: "Ardent",
      img: "/immagini/ardent.webp",
      focus: "50% 85%",
      blur: "data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAADwAQCdASoMAAcAA4BaJYwC7ADc+WP7KAAA/uYHWL/QSjUUsOuO+5yZznOlpwCg8BZ4YktRgiAAAA==",
      scope: "Campagna, Film",
      year: "2024",
    },
  ],
];

export const allProjects = projects.flat();

// main photo of a project page: shared with AppProvider, which loads the same file in advance
export const heroImage = (p) => ({
  src: p.img,
  fill: true,
  sizes: "100vw",
});

export const services = [
  {
    name: "Brand Identity",
    title: ["Brand", "Identity"],
    img: "/immagini/brand-identity.webp",
    alt: "Identità di brand: logo, caratteri, palette, biglietti da visita e confezioni coordinate",
    items: [
      "Strategia e posizionamento",
      "Naming",
      "Sistemi di logo",
      "Linguaggio visivo",
      "Linee guida del brand",
      "Direzione artistica",
    ],
  },
  {
    name: "Product Design",
    title: ["Product", "Design"],
    img: "/immagini/product-design.webp",
    alt: "Diffusore per ambienti con la sua app sul telefono",
    items: ["Design dell’esperienza utente", "Visual design", "Design system", "Flussi", "Prototipi", "Interazione"],
  },
  {
    name: "Sistemi web",
    title: ["Sistemi", "web"],
    img: "/immagini/sistemi-web.webp",
    alt: "Un progettista davanti agli schermi con codice e cruscotto di un sistema web",
    items: [
      "Design di siti web",
      "Configurazione CMS",
      "Componenti",
      "Struttura dei contenuti",
      "Prestazioni",
      "SEO di base",
    ],
  },
  {
    name: "Sviluppo",
    title: ["Sviluppo"],
    img: "/immagini/sviluppo.webp",
    alt: "Scrivania con il codice di un sito aperto sul computer",
    items: [
      "Sviluppo front-end",
      "Framer e Webflow",
      "Integrazioni",
      "Codice per le animazioni",
      "QA e test",
      "Supporto al lancio",
    ],
  },
  {
    name: "Contenuti e messaggi",
    title: ["Contenuti e", "messaggi"],
    img: "/immagini/contenuti-messaggi.webp",
    alt: "Il team discute i contenuti davanti a una lavagna piena di note",
    items: [
      "Tono di voce",
      "Copywriting",
      "Sistemi editoriali",
      "Concept di campagna",
      "Direzione fotografica",
      "Kit per i social",
    ],
  },
  {
    name: "Motion e interazione",
    title: ["Motion e", "interazione"],
    img: "/immagini/motion-interazione.webp",
    alt: "Animazione di un’interfaccia sullo schermo di un motion designer",

    items: [
      "Principi di motion",
      "Micro-interazioni",
      "Animazione del brand",
      "3D e render",
      "Montaggio video",
      "Motion per prototipi",
    ],
  },
];

export const awards = [
  { name: "Type Directors Club", what: "Certificato — Tipografia del brand", client: "Haldrek®" },
  { name: "European Design Awards", what: "Oro — Esperienza digitale", client: "Lunelle" },
  { name: "ADI Design Index", what: "Selezionato — Sistemi di prodotto", client: "Kestrel Labs" },
];

export const stats = [
  {
    v: "52",
    suf: "+",
    title: "Brand affiancati",
    body: "Non ogni richiesta diventa un progetto. Quelle che lo diventano condividono un’idea: il design è un investimento a lungo termine, non un costo una tantum.",
  },
  {
    v: "91",
    suf: "%",
    title: "Tasso di fidelizzazione",
    body: "I clienti tornano perché il lavoro continua a ripagarsi. Le collaborazioni ripetute sono la prova più chiara che il metodo funziona.",
  },
  {
    v: "18",
    suf: "",
    title: "Settori serviti",
    body: "Il metodo funziona in ogni settore. Il contesto cambia; lo standard a cui teniamo il lavoro no.",
  },
  {
    v: "76",
    suf: "%",
    title: "Collaborazioni a lungo termine",
    body: "La maggior parte delle collaborazioni prosegue ben oltre il primo progetto. I clienti restano quando le fondamenta sono giuste.",
  },
];

export const processSteps = [
  {
    name: "Analisi",
    desc: "Capire il problema prima di ogni altra cosa.",
    time: "2–3 giorni",
    img: "/immagini/analisi.webp",
    alt: "Scrivania con grafici, appunti e dati di ricerca",
    items: ["Studiamo il contesto.", "Definiamo l’obiettivo reale.", "Facciamo emergere i vincoli."],
  },
  {
    name: "Strategia",
    desc: "Decidiamo cosa conta prima di realizzare qualsiasi cosa.",
    time: "3–5 giorni",
    img: "/immagini/strategia.webp",
    alt: "Schede di identità, prodotto, digitale e motion collegate su un piano di lavoro",
    items: ["Tracciamo l’approccio.", "Concordiamo le priorità.", "Definiamo cosa significa successo."],
  },
  {
    name: "Concept",
    desc: "Le idee vengono messe alla prova prima di diventare design.",
    time: "4–5 giorni",
    img: "/immagini/concept.webp",
    alt: "Schizzi, storyboard e prime bozze su un tavolo da lavoro",
    items: ["Esploriamo diverse direzioni.", "Mettiamo alla prova le ipotesi.", "Scegliamo la strada più forte."],
  },
  {
    name: "Design",
    desc: "L’idea scelta diventa un sistema completo.",
    time: "2–4 settimane",
    img: "/immagini/design.webp",
    alt: "Layout in lavorazione sullo schermo, con tavoletta grafica e materiali",
    items: ["Curiamo ogni punto di contatto.", "Revisioniamo a cicli brevi.", "Documentiamo man mano."],
  },
  {
    name: "Lancio",
    desc: "Pubblichiamo, misuriamo e perfezioniamo insieme a te.",
    time: "1 settimana",
    img: "/immagini/lancio.webp",
    alt: "Allestimento per il lancio di un prodotto, con schermi e confezioni",
    items: ["Consegniamo file ordinati.", "Supportiamo il rilascio.", "Monitoriamo cosa cambia."],
  },
];

export const testimonials = [
  {
    quote:
      "Lavorare con Vantre è stato sorprendentemente semplice. Le decisioni sono state prese presto, spiegate con chiarezza e mai rimesse in discussione a metà strada.",
    name: "Daniel Hart",
    role: "Amministratore delegato",
    company: "Haldrek®",
    img: "/immagini/daniel-hart.webp",
    focus: "58% 50%", // punto della foto da tenere al centro
  },
  {
    quote:
      "Hanno trovato l’idea attorno a cui il nostro brand girava da anni, e in poche settimane ci hanno costruito un intero sistema.",
    name: "Clara Benedetti",
    role: "Responsabile marketing",
    company: "Lunelle",
    img: "/immagini/clara-benedetti.webp",
    focus: "50% 50%", // punto della foto da tenere al centro
  },
  {
    quote:
      "Persone senior a ogni call, tempi onesti e un prodotto che i nostri utenti ora definiscono ovvio. È raro.",
    name: "Jonas Weller",
    role: "Chief Product Officer",
    company: "Kestrel Labs",
    img: "/immagini/jonas-weller.webp",
    focus: "72% 50%", // punto della foto da tenere al centro
  },
];
export const plans = [
  {
    name: "Essential",
    tag: "Per lavori mirati",
    tone: "m1",
    price: { project: "2.900", monthly: "1.900" },
    duration: "2–3 settimane",
    features: [
      "Brand o web",
      "Perimetro definito",
      "Un filone di lavoro attivo",
      "Accesso diretto ai senior",
      "Consegne per milestone",
    ],
    cta: "Avvia il progetto",
    note: "Lavoro mirato con un perimetro chiaro e fisso",
  },
  {
    name: "Advanced",
    tag: "Per brand in crescita",
    tone: "m2",
    price: { project: "5.400", monthly: "3.600" },
    duration: "4–8 settimane",
    features: [
      "Brand, web o prodotto",
      "Perimetro definito",
      "Due filoni di lavoro attivi",
      "Accesso diretto ai senior",
      "Consegne per milestone",
      "Pianificazione prioritaria",
    ],
    cta: "Avvia il progetto",
    note: "Per progetti più ampi, con un perimetro più esteso e un coinvolgimento maggiore",
  },
  {
    name: "Signature",
    tag: "Per il servizio completo",
    tone: "m3",
    price: { project: "8.200", monthly: "5.900" },
    duration: "Variabile",
    features: [
      "Supporto di design completo",
      "Perimetro definito",
      "Più filoni di lavoro",
      "Team guidato da senior",
      "Consegne per milestone",
      "Pianificazione prioritaria",
    ],
    cta: "Contattaci",
    note: "Per progetti complessi che richiedono un’esecuzione end-to-end",
  },
];

export const members = [
  {
    lead: "Il primo e l’ultimo sguardo su ogni progetto.",
    bio: "Quindici anni passati a trasformare idee di brand ancora vaghe in sistemi solidi. Ex agenzia, ex in-house, e ancora oggi parte dagli schizzi su carta.",
    name: "Marco Tanabe",
    role: "Fondatore e CEO",
    img: "/immagini/marco-tanabe-ritratto.webp",
    social: ["x", "linkedin"],
  },
  {
    lead: "Il motivo per cui le scadenze restano scadenze.",
    bio: "Tiene sincronizzato ogni ingranaggio senza che nessuno si accorga dello sforzo. Tempi chiari, zero sorprese, caselle di posta tranquille.",
    name: "Lena Marchetti",
    role: "Responsabile progetti",
    img: "/immagini/lena-marchetti-ritratto.webp",
    social: ["instagram", "linkedin"],
  },
  {
    lead: "Quello che fa sembrare tutto semplice.",
    bio: "Vive di caratteri, griglie e gerarchie. Prima di dire che un layout è finito, si chiede se reggerebbe stampato sulla facciata di un palazzo.",
    name: "Tomas Riedel",
    role: "Direttore creativo",
    img: "/immagini/tomas-riedel-ritratto.webp",
    social: ["x", "instagram"],
  },
];

export const faqs = [
  {
    q: "Come iniziamo a lavorare insieme?",
    a: "Si parte da una breve call per capire perimetro, tempi e priorità. Se c’è sintonia, mettiamo nero su bianco l’accordo e partiamo con un piano chiaro.",
  },
  {
    q: "Con chi lavorerò ogni giorno?",
    a: "Un designer senior e un project manager ti seguono dal kickoff al lancio. Nessun passaggio a team junior a metà strada.",
  },
  {
    q: "Cosa è incluso nelle ore mensili?",
    a: "Design, iterazioni, revisioni e sviluppo leggero entro un numero di ore concordato, rendicontato in modo trasparente ogni settimana.",
  },
  {
    q: "Cosa succede se il perimetro cambia?",
    a: "Lo segnaliamo subito, stimiamo l’impatto su tempi e budget e procediamo solo dopo la tua approvazione.",
  },
  {
    q: "Posso sospendere o disdire la collaborazione?",
    a: "Sì. I piani mensili si rinnovano di mese in mese con 30 giorni di preavviso. I progetti possono essere messi in pausa tra una milestone e l’altra.",
  },
  {
    q: "Quanto devo essere coinvolto?",
    a: "Prevedi un aggiornamento settimanale e un feedback rapido a ogni milestone. Al resto pensiamo noi, tenendo tutto sempre visibile.",
  },
  {
    q: "Cosa vi serve da me per iniziare?",
    a: "I tuoi obiettivi, l’eventuale materiale di brand esistente, l’accesso alle persone chiave e un unico referente per le approvazioni.",
  },
];

export const socials = [
  { label: "X (Twitter)", href: "https://x.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/signup" },
  { label: "Instagram", href: "https://www.instagram.com/accounts/emailsignup/" },
];

export const contact = {
  email: "hello@vantre.studio",
  phone: "+39 02 0000 0000",
  phoneHref: "tel:+390200000000",
  address: ["Via Tortona 31", "20144 Milano, MI", "Italia"],
};
