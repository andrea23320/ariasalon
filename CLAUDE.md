# Aria Salon — sito del parrucchiere a Rho

Sito statico (HTML, CSS, JavaScript senza framework), pubblicato con GitHub Pages
dal branch `main`: ogni push su `main` va online in 1–2 minuti.
Questo file è pubblico come il resto del repository: niente dati riservati.

## Come si lavora
- Testi del sito, commit e spiegazioni in **italiano**.
- **Modifiche grafiche o di struttura**: mostrare un'anteprima (screenshot computer + telefono)
  prima di pubblicare. Si salva sul branch di lavoro e si porta su `main` solo dopo il "pubblica".
- **Piccole modifiche** (prezzi, orari, una frase, un prodotto nuovo): si pubblicano direttamente
  dopo il controllo automatico, senza screenshot. Se in dubbio, chiedere.
- **Risparmiare**: risposte brevi, niente screenshot se non servono, un argomento per sessione.
- Dopo ogni modifica lanciare il subagente **controllo-sito** (`.claude/agents/controllo-sito.md`).
- Per aggiungere prodotti usare la skill **/aggiungi-prodotto**.

## Struttura
| File | Contenuto |
|---|---|
| `index.html` | Home: prima schermata con logo 3D, team, servizi, lavori, recensioni, prodotti in evidenza, FAQ, prenotazione WhatsApp |
| `servizi.html`, `prodotti.html`, `blog.html`, `blog/*.html`, `404.html` | Pagine interne, ognuna con stili propri nel `<head>` |
| `aria-a.css` | Stile comune "Proposta A" + tema scuro. Caricato da tutte le pagine **dopo** gli stili della pagina. Il link ha `?v=AAAAMMGG…`: cambiarlo quando si modifica il file |
| `shop.js` / `shop.css` | Unica lista prodotti (`PRODUCTS`) + scheda, carrello, filtri. Home e pagina prodotti la condividono |
| `tema.js` | Tema chiaro/scuro (`data-theme` su `<html>`, chiave `aria_theme`). Parte sempre chiaro |
| `fonts.css` + `fonts/` | Font serviti dal sito (Cormorant Garamond, Plus Jakarta Sans) |
| `img/icone-aria.svg` | Iconografia (20 icone `ico-*`), incollata dentro le pagine che la usano |
| `img/motivo-aria.svg` | Motivo della carta da parati dell'atelier |
| `prodotti/`, `gallery/`, `team/` | Foto |
| `404.html` | Usa `<base href>` con l'indirizzo del sito: aggiornarlo se si passa a un dominio proprio (anche `canonical`, `sitemap.xml`, `og:`) |

Barra in alto, menu laterale, piè di pagina e cookie banner sono **copiati in ogni pagina**:
una modifica lì va ripetuta in `index.html`, `servizi.html`, `prodotti.html`, `blog.html` e `blog/*.html`
(negli articoli i percorsi iniziano con `../`).

## Prenotazioni
- `prenota.js`: i pulsanti "Prenota" aprono la scelta online/WhatsApp. Con `ONLINE_ATTIVO = false`
  (prenotazione Exagon sospesa) portano diretti al modulo in home (`#prenota`).
- Modulo in home: servizi multipli, **invio solo su WhatsApp** (scelta del salone, dicembre 2026).
  L'invio via email è nel codice ma spento; si riaccende dalla configurazione in `index.html`
  (oggetto `MODULO`): `endpoint` = indirizzo Formspree (invio diretto); `email` = indirizzo del salone
  (senza endpoint apre l'app email della cliente). Entrambi vuoti = solo WhatsApp;
  `caparra` = link di pagamento Stripe per consulenza e colore (vuoto = nessuna caparra).

## Regole da non rompere
- **Privacy: nessuna risorsa esterna.** Niente Google Fonts, Unsplash, CDN, embed di Instagram/Meta,
  script di terze parti. Eccezioni: Google Maps, caricata solo dopo il consenso (`mapConsent()`); invio del modulo email
  a Formspree solo al clic, con consenso; link esterni a Exagon e Stripe.
  Ogni nuovo dato salvato nel browser va aggiunto alla cookie policy (`POLICY_TEXT` in ogni pagina).
- **Foto**: solo foto vere del salone, del team e dei lavori (mai foto di archivio). Mai ritagliate
  (`object-fit: contain` / proporzioni naturali) e mai ricompresse: si usano gli originali.
  Ogni `<img>` ha `width`, `height` e un `alt` che descrive davvero la foto.
- **Stile** (palette in `aria-a.css`): crema rosata `#F3ECE4`, rosa cipria `#E5C7B9`, sabbia `#D9BDA2`,
  oro `#A87932`, espresso `#241B17`. Titoli in Cormorant Garamond, testo in Plus Jakarta Sans.
  Niente etichette numerate in maiuscolo sopra i titoli, niente "→" nei pulsanti,
  niente parola evidenziata in corsivo dorato nei titoli. Pulsanti principali scuri (oro nel tema scuro).
- **Mobile**: area di tocco minima 48 px, nessuno scorrimento laterale, testo minimo 15 px (etichette 12 px).
- **Tema scuro**: ogni nuovo colore scritto a mano va ripreso nella sezione `[data-theme="dark"]` di `aria-a.css`.
- **Dati per Google**: orari, recensioni (media e numero) e FAQ sono anche nel JSON-LD di `index.html`:
  aggiornarli insieme al testo visibile. Media e numero di recensioni compaiono anche in `.trust-bar`,
  `.cta-fiducia` (home e servizi) e `.fatti` (home). Nuove pagine vanno in `sitemap.xml`.

## Dati del salone
- Corso Giuseppe Garibaldi 56, 20017 Rho (MI) · Tel. e WhatsApp 02 99760547 · Email info@ariasalon.it · Instagram @ariasalon.milano
- Orari: mar, mer, ven, sab 09:00–18:00 · gio 11:00–20:00 con aperitivo · dom e lun chiuso
- Team: Vince (Manager e Stilista), Annalisa (Manager e Receptionist),
  Marcello (Color Director e Direttore Stilistico), Lisa (Stilista e Colorista)
- Specialità: biondi, ricci, erbe tintorie. Prodotti in vendita: Roverhair
