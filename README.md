# VANTRE® — sito in Next.js

Sito vetrina in italiano per VANTRE®, uno studio di design con sede a Milano. Presenta lo studio, i suoi servizi e i suoi progetti, e porta il visitatore a chiedere un contatto.

![La prima schermata del sito](docs/home.jpg)

> **Progetto dimostrativo.** I clienti, i progetti, le recensioni, i premi e i dati mostrati nel sito sono di fantasia.

## Com'è fatto il sito

![I servizi, la pagina di un progetto e la versione per telefono](docs/pagine.jpg)

**La home** è un'unica pagina che si scorre dall'alto in basso:

| Sezione | Cosa mostra |
|---|---|
| Apertura | Il titolo sopra la foto dello studio, con un reticolo che reagisce al mouse |
| Progetti | Sei lavori selezionati |
| Clienti | I loghi scorrono su una parete curva; si possono trascinare o mettere in pausa |
| Servizi | Sei servizi che si presentano da soli, uno dopo l'altro |
| Riconoscimenti | I premi, con un badge che scende mentre si scorre |
| Showreel | Un breve video che parte dentro la pagina |
| Metodo | Le cinque fasi di lavoro, dall'analisi al lancio |
| Competenze | Il fondatore, i numeri e il modo di lavorare |
| Recensioni | Ruotano come le facce di un cubo |
| Storie di clienti | Un caso raccontato con i suoi risultati |
| Prezzi | Tre piani, a progetto o mensili |
| Team e domande frequenti | Le persone dello studio e le risposte ai dubbi più comuni |

**Le altre pagine** sono l'elenco dei lavori, una pagina per ognuno dei sei progetti con il racconto completo, e la privacy. Il pannello dei contatti si apre da qualsiasi pagina.

**A cosa è stata data attenzione**

- **Velocità:** la prima schermata appare subito; foto e video si caricano quando servono.
- **Telefono e computer:** ogni sezione si adatta allo schermo.
- **Accessibilità:** il sito si usa anche da tastiera e con gli screen reader, e rispetta chi ha disattivato le animazioni.
- **Google:** titoli, descrizioni, mappa del sito e dati strutturati per ogni pagina.

**Tecnologie:** Next.js 16 (App Router), React 19, JavaScript, CSS senza librerie, GSAP per le animazioni e Lenis per lo scorrimento morbido. Le note tecniche per chi sviluppa sono in `CLAUDE.md`.

> I moduli di contatto e newsletter controllano i dati ma non inviano ancora nulla: vanno collegati a un servizio email ([da fare prima di andare online](#da-fare-prima-di-andare-online)).

## Avvio

```bash
git clone https://github.com/Carlos-David611/vantre.git
cd vantre
npm install
npm run dev      # sviluppo  -> http://localhost:3000
npm run build    # build di produzione
npm run lint     # controllo del codice (ESLint)
npm start        # avvia la build
```

Serve Node.js 20.9 o superiore. Si pubblica su Vercel, Netlify o qualsiasi server Node, dopo aver completato [i punti in fondo](#da-fare-prima-di-andare-online).

Per valutare la velocità reale usa `npm run build` e poi `npm start`: con `npm run dev` ogni pagina viene preparata alla prima apertura ed è più lenta.

Per provarlo sul telefono: avvia la build con `npm start`, collega il telefono allo stesso Wi-Fi del computer e apri l'indirizzo scritto accanto a `Network` nel terminale.

## Dove modificare cosa

| Cosa | Dove |
|---|---|
| Progetti, servizi, prezzi, team, FAQ, recensioni, contatti, social | `lib/data.js` |
| Titoli delle sezioni e testi usati una volta sola | nel componente della sezione, in `components/` |
| Case study completi | `lib/caseStudies.js` (clienti di fantasia) |
| Spazio tra le voci del menu | `app/globals.css`, riga `.nav>nav` (`width`: più è piccolo, più sono vicine; fino a 1200 px vale quella più in basso) |
| Elenco dei clienti (galleria curva) | `components/Clients.jsx` |
| Immagini | `public/immagini/` (vedi [Cambiare una foto](#cambiare-una-foto)) |
| Anteprima della home per social e WhatsApp | `public/immagini/anteprima-social.jpg` (percorso in `lib/seo.js`) |
| Immagine della hero | `public/immagini/studio.webp` e, per telefono e tablet in verticale, `studio-verticale.webp` (percorsi in `components/Hero.jsx`) |
| Video showreel | `public/video/Vantre_promotional_agency.mp4` (percorso in `components/Showreel.jsx`) |
| Icone del sito | `public/icone/` (solo `favicon.ico` resta in `app/`, dove la cercano i browser) |
| Video del fondatore | `public/video/che_ti_saluta.mp4` (percorso in `components/Expertise.jsx`) |
| Colori e spaziature comuni | `app/globals.css` (variabili in `:root`) |
| Stile di una sezione | il file `.css` accanto al componente, es. `components/Team.css` (hero, menu, progetti e footer sono in `app/globals.css`) |
| Numero WhatsApp | `components/ContactDialog.jsx` |
| Invio form contatti / newsletter | `app/api/contact/route.js`, `app/api/newsletter/route.js` (punto segnato con `>>>`) |
| Privacy policy | `app/privacy/page.jsx` (testo provvisorio: va sostituito) |
| Fasce di budget del form contatti | `lib/forms.js` (`budgets`) |
| Dominio | `lib/data.js` (`siteUrl`) |
| Titolo e descrizione su Google | in cima a ogni pagina in `app/` (`pageMeta`); per i progetti `summary` in `lib/data.js` |
| Anteprima social di un progetto | `public/immagini/anteprime-link/<slug>.jpg` (1200×630) |

## Cambiare una foto

1. Salvala in WebP, larga al massimo circa 2000 px, con un nome in minuscolo senza spazi né accenti.
2. Mettila in `public/immagini/` con un **nome nuovo** e aggiorna il percorso nel codice. Con lo stesso nome si continuerebbe a vedere la vecchia, che resta in memoria fino a 31 giorni.
3. Per le foto dei progetti aggiorna in `lib/data.js` anche `focus` (il punto da tenere in vista quando la foto viene tagliata), `blur` (l'anteprima sfocata) e `alt` (cosa si vede nella foto), e rifai l'anteprima in `public/immagini/anteprime-link/`. Per le recensioni basta `focus`.

## Cambiare un video

1. Usa un MP4 (H.264), il più leggero possibile: quelli attuali pesano 3,5 MB (showreel) e 1,1 MB (fondatore).
2. Mettilo in `public/video/` con un nome nuovo e aggiorna il percorso nel componente (vedi la tabella sopra).
3. Per lo showreel cambia anche la copertina, `public/immagini/showreel-cover.webp` (percorso in `components/Showreel.jsx`).
4. Per il video del fondatore rifai anche `public/immagini/marco-tanabe-saluto-hd.webp`: è un'immagine animata con gli stessi fotogrammi, che compare al posto del video sugli iPhone in Risparmio energetico (lì i video non partono da soli).

I due video attuali contengono una firma di Google che li indica come creati con l'AI.

## Struttura

```
app/
  layout.jsx          metadati, font, provider, pannello contatti
  page.jsx            homepage (compone le sezioni)
  work/               elenco progetti + pagina di ogni progetto
  privacy/            privacy e termini
  api/                endpoint dei form (validazione lato server)
components/           quasi sempre una sezione = un componente, con il suo .css accanto
lib/data.js           quasi tutti i contenuti
lib/caseStudies.js    testi dei case study
lib/seo.js            metadati e dati strutturati per Google
lib/forms.js          regole di validazione condivise client/server
public/immagini/      foto; in anteprime-link/ quelle mostrate quando si condivide un progetto
public/video/         showreel e video del fondatore
public/icone/         icone per browser, telefoni e Google
docs/                 immagini di questa pagina
```

## Multipiattaforma e responsive

- Controllato a 1440, 1024, 768, 390 e 320 px di larghezza: nessuno scroll orizzontale.
- Breakpoint: 1200 px (tablet orizzontale), 900 px (tablet/telefono), 520 px (telefoni piccoli).
- `100svh` per l'hero (niente salti con la barra di Safari iOS/Chrome Android), `safe-area-inset` per notch e home bar.
- Gli effetti al passaggio del mouse sono attivi solo su dispositivi con mouse; su touch le didascalie dei progetti sono sempre visibili.
- Fino a 900 px i Servizi diventano una lista normale e il badge dei Riconoscimenti non compare.
- Smooth scroll (Lenis) solo su computer; su touch resta lo scroll nativo.
- Font self-hosted (nessuna chiamata a Google Fonts: più veloce e in regola con il GDPR).
- Manifest PWA, icona, sitemap, robots, dati strutturati schema.org (studio + FAQ).

## Velocità

- **Apertura:** il browser disegna prima la schermata iniziale e subito dopo il resto. L'animazione del titolo è in CSS, quindi non aspetta il JavaScript.
- **Foto:** quelle sotto la prima schermata si caricano in sottofondo dopo l'apertura. La foto grande di un progetto si scarica appena il suo link è sullo schermo, così è pronta al clic.
- **Video:** nessuno si scarica all'apertura; iniziano quando ci si avvicina alla loro sezione.
- **Risparmio dati:** se il visitatore lo ha attivato, foto e showreel non vengono scaricati in anticipo.
- **Scorrimento:** galleria dei clienti, badge e simboli dei piani si fermano quando sono fuori dallo schermo.
- **CSS dentro la pagina:** `experimental.inlineCss` in `next.config.mjs` è una funzione sperimentale di Next.js. Se un aggiornamento desse problemi, basta togliere quella riga.

## Usabilità e UX

- Menu mobile a tutto schermo, chiudibile con Esc, con focus intrappolato.
- Voce di menu evidenziata in base alla sezione visibile.
- Pannello contatti su `<dialog>` nativo: Esc, clic fuori, focus che torna al pulsante di partenza, pagina dietro bloccata. Si apre anche da link diretto `/#contact`.
- Form con etichette vere, `autocomplete`, errori in linea che spiegano come correggere, focus sul primo errore, stato "Invio…", messaggio di conferma, protezione anti-spam (honeypot) e validazione anche lato server.
- Un solo selettore "Per progetto / Mensile" per tutti i piani, così i prezzi si confrontano a parità di condizioni.
- Galleria dei clienti: scorre da sola, si trascina e ha i pulsanti avanti, indietro e pausa. Fasi del metodo: pulsanti, swipe e indicatore di posizione. Recensioni: cambiano da sole, come le facce di un cubo, solo quando sono visibili.
- Lo showreel parte dentro la pagina e si ferma con la ×, con Esc o alla fine; va in pausa quando la sezione successiva lo copre.
- Le card progetto portano a pagine vere (`/work/...`) con breadcrumb e "progetto successivo"; c'è una pagina 404.

## Accessibilità

- Link "Salta al contenuto", focus visibile in tutti gli elementi, aree cliccabili di almeno 44 px.
- Un solo H1, gerarchia dei titoli corretta, landmark (`header`, `nav`, `main`, `footer`).
- I titoli animati e i contatori sono letti come testo normale dagli screen reader.
- Con "Riduci movimento" attivo nel sistema operativo tutte le animazioni si fermano e i contenuti sono subito visibili.
- Contrasto dei testi verificato con axe (WCAG 2.1 AA) su computer e telefono.

## Da fare prima di andare online

1. **Collegare i form a un servizio email/newsletter** (punti `>>>` nelle route API). Ora non viene inviato né salvato nulla, e il modulo lo dice a chi scrive. Quando il collegamento funziona, togli `demo: true` dalle due route.
2. Inserire la privacy policy e i termini definitivi (`app/privacy/page.jsx`).
3. Mettere email, telefono e link social reali in `lib/data.js` e il numero WhatsApp in `components/ContactDialog.jsx`. L'email è scritta anche in `components/Form.jsx` e `components/Footer.jsx`.
4. Dominio: su Vercel l'indirizzo del sito viene preso da solo, anche quando colleghi un dominio tuo. Altrove si imposta in `siteUrl`, in `lib/data.js`.
5. I clienti sono di fantasia. Le pagine dei progetti lo dicono (la riga sparisce con `real: true` in `lib/data.js`); nel footer c'è un avviso per tutto il sito. Vanno lasciati finché recensioni, premi, risultati e statistiche non sono veri.
6. Appena online: registrare il sito su Google Search Console, inviare `/sitemap.xml` e creare il profilo dell'attività su Google.
