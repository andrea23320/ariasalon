---
name: aggiungi-prodotto
description: Aggiunge uno o più prodotti Roverhair alla boutique del sito Aria Salon (shop.js), con foto preparata su sfondo bianco, prezzo, filtro e descrizioni. Usare quando l'utente chiede di aggiungere, inserire o caricare prodotti nella boutique.
argument-hint: "[nome prodotto o elenco]"
disable-model-invocation: true
---

# Aggiungere prodotti alla boutique

Tutti i prodotti stanno nell'array `PRODUCTS` all'inizio di `shop.js`. La home mostra quelli con
`featured: true` (massimo 6), la pagina `prodotti.html` li mostra tutti. Non c'è altro da toccare
nelle pagine: card, scheda, carrello e filtri si generano da soli.

## 1. Raccogli i dati (chiedi quello che manca, non inventare)
Per ogni prodotto servono:
- **name**: nome mostrato, unico in tutto `PRODUCTS` (se due linee hanno lo stesso nome, es. "Shampoo",
  aggiungi la linea davanti: "Smoother Shampoo").
- **line**: linea Roverhair. Linee presenti: Gaudium Rituals, Authentic, Curl On, Blonder, pH Saver, Smoother, Ultimate Nutris, Somnium
  (più "Authentic · Limited Edition"). Linea prevista dal listino: Sea Sun Care.
- **cat**: filtro, uno tra `cute` (Cute & Detersione), `styling` (Styling & Ricci), `colore` (Colore & Biondi),
  `liscio` (Liscio & Anticrespo), `cura` (Nutrimento & Cura: ricostruzione e routine quotidiana).
- **price**: numero in euro, prezzo del **formato piccolo** del listino (es. `21` oppure `23.60`).
  Mai inventare il prezzo: se manca, chiedilo.
- **formato**: in ml, va nell'elenco `features` come `"Formato: 250 ml"`.
- **short** (1 frase per la card), **desc** (2 frasi per la scheda), **features** (4–5 voci).
  Puoi proporre i testi partendo dal nome e dal listino, senza promettere ingredienti o effetti che non conosci;
  se l'utente ha la scheda ufficiale, usa quella.
- **foto**: il file originale del prodotto.

## 2. Prepara la foto
Nome file: `prodotti/roverhair-<linea>-<nome>-<formato>.jpeg` in minuscolo con trattini
(es. `prodotti/roverhair-blonder-silver-biphasic-150-ml.jpeg`).

```bash
python3 .claude/skills/aggiungi-prodotto/scripts/prepara-foto.py ORIGINALE prodotti/NOME.jpeg --anteprima /percorso/anteprima.png
```
Lo script sostituisce l'eventuale sfondo nero con il bianco, ritaglia attorno al prodotto in un quadrato
bianco e salva in JPEG qualità 90 (lato massimo 1000 px).
**Guarda sempre l'anteprima** e mostrala all'utente prima di usarla: se il bianco ha "mangiato" parti del
prodotto (tappi neri, scritte), non usare il risultato e chiedi una foto su sfondo chiaro.
Non ricomprimere mai le foto più del necessario e non toccare le foto già presenti.

## 3. Inserisci il blocco in `shop.js`
Copia la forma di un blocco esistente e mettilo **in fondo alla sua linea** (l'ordine delle linee è
Gaudium Rituals, Authentic, Curl On, Blonder, pH Saver, Smoother; una linea nuova va in fondo all'array):

```js
  {
    name: "Silver Biphasic",
    line: "Blonder",
    cat: "colore",
    price: 25,
    short: "Bifasico antigiallo senza risciacquo per capelli biondi.",
    desc: "…",
    features: ["Azione antigiallo", "Senza risciacquo", "…", "Formato: 150 ml", "Uso: …"],
    img: "prodotti/roverhair-blonder-silver-biphasic-150-ml.jpeg"
  },
```
Attenzione alle virgole tra i blocchi. `featured: true` solo se l'utente lo chiede (massimo 6 in totale).
Verifica la sintassi: `node -e "require('vm').createScript(require('fs').readFileSync('shop.js','utf8'))"`.

## 4. Se aggiungi una linea nuova
Aggiorna l'elenco delle linee nella frase della sezione prodotti di `index.html`
(`<p class="sec-desc">Linee professionali <strong>…</strong>…`) e la descrizione di `prodotti.html`.

## 5. Controlla e mostra
1. Lancia il subagente **controllo-sito** (oppure `node .claude/scripts/controllo-sito.js prodotti.html index.html`).
2. Apri `prodotti.html` e verifica: il prodotto compare nel filtro giusto, la scheda si apre, il "+" lo
   aggiunge al carrello e il totale è corretto (anche con i centesimi).
3. Mostra all'utente uno screenshot della card e della scheda **prima di pubblicare**.
4. Commit in italiano (es. "Boutique: aggiunti Silver Biphasic e Filler Mask") e push su `main` solo dopo il "pubblica".
