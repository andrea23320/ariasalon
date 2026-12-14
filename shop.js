/* =====================================================================
   BOUTIQUE ARIA SALON — prodotti Roverhair
   Unica lista prodotti del sito: usata dalla home (prodotti in evidenza)
   e dalla pagina prodotti.html (catalogo completo).

   Per AGGIUNGERE un prodotto copia un blocco { ... } e modifica i campi:
   name      nome mostrato (deve essere unico)
   line      linea Roverhair (es. "Blonder")
   cat       filtro: cute | styling | colore | liscio | cura
   price     prezzo in euro, numero (es. 21 oppure 23.60)
   featured  true = compare anche in home (consigliati max 6)
   short     descrizione breve della card
   desc      descrizione completa della scheda
   features  elenco caratteristiche
   img       percorso della foto nella cartella prodotti/
   ===================================================================== */
var PRODUCTS = [
  {
    name: "Balance Shampoo",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 21,
    short: "Shampoo sebo-regolatore e calmante con lavanda biologica e argilla verde.",
    desc: "Shampoo sebo-regolatore e calmante formulato per riequilibrare la produzione di sebo della cute, lasciando i capelli puliti e freschi senza appesantirli.",
    features: ["Lavanda biologica certificata", "Argilla verde purificante", "Azione sebo-regolatrice", "Formato: 250 ml", "Uso: 2–3 volte a settimana"],
    img: "prodotti/roverhair-gaudium-rituals-balance-shampoo.webp"
  },
  {
    name: "Detox Shampoo",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 21,
    short: "Detersione purificante mirata per cute impura o con tendenza a forfora.",
    desc: "Detersione purificante mirata per cute impura o con tendenza a forfora. Formula professionale con principi attivi naturali.",
    features: ["Azione anti-forfora", "Principi attivi naturali", "pH fisiologico", "Formato: 250 ml", "Uso: 2–3 volte a settimana"],
    img: "prodotti/roverhair-gaudium-rituals-detox-shampoo.webp"
  },
  {
    name: "Detox Lotion",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 23,
    short: "Lozione intensiva per cute grassa o forforosa con lichene islandese.",
    desc: "Lozione intensiva per cute grassa o forforosa con lichene islandico. Trattamento professionale da applicare direttamente sulla cute.",
    features: ["Lichene islandico purificante", "Applicazione diretta cute", "Effetto lenitivo immediato", "Formato: 100 ml", "Trattamento: 2 volte a settimana"],
    img: "prodotti/roverhair-gaudium-rituals-detox-lotion.webp"
  },
  {
    name: "Fortify Shampoo",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 21,
    featured: true,
    short: "Shampoo rinvigorente con pygeum africanum e rosmarino per capelli fragili.",
    desc: "Shampoo rinvigorente con pygeum africanum e rosmarino per capelli fragili e soggetti alla caduta. Rafforza la fibra capillare fin dalle radici.",
    features: ["Pygeum africanum anti-caduta", "Rosmarino tonificante", "Rinforza la fibra capillare", "Formato: 250 ml", "Uso quotidiano o alternato"],
    img: "prodotti/roverhair-gaudium-rituals-fortify-shampoo.webp"
  },
  {
    name: "Scalp Serum",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 21,
    short: "Siero concentrato ad azione lenitiva con allantoina e oli essenziali.",
    desc: "Siero concentrato ad azione lenitiva con allantoina e oli essenziali. Trattamento intensivo per cute sensibile, arrossata o irritata.",
    features: ["Allantoina lenitiva", "Cocktail di oli essenziali", "Azione anti-rossore", "Formato: 50 ml", "Applicazione: dopo lo shampoo"],
    img: "prodotti/roverhair-scalp-serum.jpg"
  },
  {
    name: "Scalp Peeling",
    line: "Gaudium Rituals",
    cat: "cute",
    price: 18,
    short: "Peeling esfoliante per la cute: rimuove impurità e residui e prepara ai trattamenti.",
    desc: "Trattamento esfoliante per la cute che rimuove impurità, sebo in eccesso e residui di prodotto, lasciando la cute pulita e pronta a ricevere i trattamenti successivi.",
    features: ["Esfoliazione delicata della cute", "Rimuove impurità e residui", "Prepara ai trattamenti", "Formato: 150 ml", "Uso: prima dello shampoo, 1 volta a settimana"],
    img: "prodotti/roverhair-gaudium-rituals-scalp-peeling-cute-150-ml.jpeg"
  },
  {
    name: "Curl Definer",
    line: "Authentic",
    cat: "styling",
    price: 28,
    featured: true,
    short: "Crema ravviva ricci e onde anti-crespo a lunga tenuta con fitocomplesso.",
    desc: "Crema ravviva ricci e onde anti-crespo a lunga tenuta con fitocomplesso. Definisce ogni tipo di riccio rispettando la struttura naturale del capello.",
    features: ["Fitocomplesso naturale", "Effetto anti-crespo duraturo", "Adatto per ricci e onde", "Formato: 150 ml", "Applica su capello umido"],
    img: "prodotti/roverhair-authentic-curl-definer-crema-ravviva-ricci-150-ml.jpeg"
  },
  {
    name: "Bodifyer Volume Spray",
    line: "Authentic",
    cat: "styling",
    price: 20,
    short: "Spray volumizzante e corporizzante con effetto opaco per più corpo e tenuta.",
    desc: "Spray volumizzante e corporizzante con effetto opaco per più corpo e tenuta. Ideale per capelli fini che necessitano di volume e struttura.",
    features: ["Effetto volumizzante immediato", "Finish opaco naturale", "Leggero senza appesantire", "Formato: 200 ml", "Applica su capello umido o asciutto"],
    img: "prodotti/roverhair-authentic-bodifyer-volume-spray.png"
  },
  {
    name: "Matt Wax",
    line: "Authentic",
    cat: "styling",
    price: 26,
    short: "Cera texturizzante effetto opaco con estratto di avena sativa.",
    desc: "Cera texturizzante effetto opaco con estratto di avena sativa. Perfetta per definire tagli corti e scalati con un finish mat professionale.",
    features: ["Estratto di avena sativa", "Effetto opaco mat", "Tenuta flessibile", "Formato: 100 ml", "Applica su capello asciutto"],
    img: "prodotti/roverhair-authentic-matt-wax.png"
  },
  {
    name: "Hard Fixing Gel",
    line: "Authentic",
    cat: "styling",
    price: 18,
    short: "Gel a fissaggio forte per styling definiti e duraturi.",
    desc: "Gel a fissaggio forte per creare look definiti e strutturati che durano tutto il giorno. Ideale per tagli corti, effetti bagnato e acconciature raccolte.",
    features: ["Fissaggio forte", "Look definito e duraturo", "Effetto bagnato o strutturato", "Formato: 200 ml", "Applica su capello umido o asciutto"],
    img: "prodotti/roverhair-authentic-hard-fixing-gel-fissaggio-forte-200-ml.jpeg"
  },
  {
    name: "Heat Proof Spray",
    line: "Authentic",
    cat: "styling",
    price: 25,
    short: "Spray termoprotettivo e lucidante prima di phon e piastra.",
    desc: "Spray termoprotettivo che difende il capello dal calore di phon, piastra e ferro, donando al tempo stesso lucentezza e morbidezza.",
    features: ["Protezione dal calore", "Effetto lucidante", "Non appesantisce", "Formato: 200 ml", "Applica prima di phon o piastra"],
    img: "prodotti/roverhair-authentic-heat-proof-spray-termoprotettivo-lucidante-200-ml.jpeg"
  },
  {
    name: "No Gravity",
    line: "Authentic",
    cat: "styling",
    price: 21,
    short: "Lacca a tenuta extra forte per acconciature che non si muovono.",
    desc: "Lacca a tenuta extra forte pensata per fissare raccolti, volumi e acconciature elaborate, anche nelle giornate più lunghe.",
    features: ["Tenuta extra forte", "Asciugatura rapida", "Ideale per raccolti e volumi", "Formato: 400 ml", "Uso: finitura su capello asciutto"],
    img: "prodotti/roverhair-authentic-no-gravity-lacca-tenuta-extra-forte-400-ml.jpeg"
  },
  {
    name: "Sleek Milk",
    line: "Authentic",
    cat: "styling",
    price: 25,
    short: "Latte lisciante per capelli morbidi, disciplinati e senza crespo.",
    desc: "Latte lisciante leggero che disciplina il capello, riduce il crespo e facilita la piega liscia, lasciando i capelli morbidi e setosi.",
    features: ["Effetto lisciante", "Controllo del crespo", "Texture leggera", "Formato: 150 ml", "Applica su capello umido prima della piega"],
    img: "prodotti/roverhair-authentic-sleek-milk-latte-lisciante-150-ml.jpeg"
  },
  {
    name: "Volumizing Mousse",
    line: "Authentic",
    cat: "styling",
    price: 25,
    short: "Spuma volumizzante a tenuta per più corpo dalle radici.",
    desc: "Spuma volumizzante che dona corpo e sostegno dalle radici alle punte, con una tenuta naturale che non appesantisce.",
    features: ["Volume dalle radici", "Tenuta naturale", "Ideale per capelli fini", "Formato: 300 ml", "Applica su capello umido"],
    img: "prodotti/roverhair-authentic-volumizing-mousse-spuma-volume-tenuta-300-ml.jpeg"
  },
  {
    name: "Water Wax",
    line: "Authentic",
    cat: "styling",
    price: 25,
    short: "Cera lucidante a base acqua per definizione e brillantezza.",
    desc: "Cera a base acqua con finish lucido: definisce ciocche e texture, si modella facilmente e si elimina con un semplice risciacquo.",
    features: ["Finish lucido", "Base acqua, facile da rimuovere", "Tenuta modellabile", "Formato: 100 ml", "Applica su capello asciutto"],
    img: "prodotti/roverhair-authentic-water-wax-cera-lucidante-capelli-100-ml.jpeg"
  },
  {
    name: "Final Touch Hairspray",
    line: "Authentic · Limited Edition",
    cat: "styling",
    price: 21,
    short: "Lacca di finitura in edizione limitata per fissare lo styling con naturalezza.",
    desc: "Lacca di finitura in edizione limitata per fissare lo styling con naturalezza. Garantisce tenuta duratura senza effetto casco.",
    features: ["Edizione limitata", "Tenuta flessibile e naturale", "Effetto anti-umidità", "Formato: 300 ml", "Uso: finitura su capello asciutto"],
    img: "prodotti/roverhair-authentic-final-touch-hairspray-limited-edition.webp"
  },
  {
    name: "Hydra Shampoo",
    line: "Curl On",
    cat: "styling",
    price: 22,
    short: "Shampoo idratante per capelli ricci e mossi.",
    desc: "Shampoo idratante pensato per capelli ricci e mossi: deterge con delicatezza, contrasta la secchezza e aiuta a mantenere il riccio elastico e definito.",
    features: ["Idratazione per ricci", "Detersione delicata", "Riccio elastico e definito", "Formato: 250 ml", "Uso: 2–3 volte a settimana"],
    img: "prodotti/roverhair-curl-on-hydra-shampoo-ricci-250-ml.jpeg"
  },
  {
    name: "Hydra Mask",
    line: "Curl On",
    cat: "styling",
    price: 25,
    featured: true,
    short: "Maschera idratante per ricci morbidi, elastici e definiti.",
    desc: "Maschera nutriente e idratante per capelli ricci e mossi: ammorbidisce, riduce il crespo e restituisce elasticità al riccio.",
    features: ["Nutrimento intenso", "Anti-crespo", "Ricci morbidi ed elastici", "Formato: 250 ml", "Posa: 5–10 minuti dopo lo shampoo"],
    img: "prodotti/roverhair-curl-on-hydra-mask-maschera-ricci-250-ml.jpeg"
  },
  {
    name: "Co-Wash",
    line: "Curl On",
    cat: "styling",
    price: 18,
    short: "Balsamo detergente per lavare i ricci senza seccarli.",
    desc: "Balsamo detergente (co-wash) che pulisce delicatamente e condiziona in un solo gesto, ideale per chi vuole lavare i ricci spesso senza seccarli.",
    features: ["Deterge e condiziona", "Delicato per lavaggi frequenti", "Preserva l’idratazione del riccio", "Formato: 200 ml", "Massaggia su capello bagnato e risciacqua"],
    img: "prodotti/roverhair-curl-on-co-wash-balsamo-detergente-ricci-200-ml.jpeg"
  },
  {
    name: "Silver Shampoo",
    line: "Blonder",
    cat: "colore",
    price: 21,
    featured: true,
    short: "Shampoo antigiallo per biondi, grigi e decolorati.",
    desc: "Shampoo antigiallo dai pigmenti viola che neutralizza i riflessi gialli e caldi di capelli biondi, grigi, bianchi e decolorati.",
    features: ["Neutralizza i riflessi gialli", "Per biondi, grigi e decolorati", "Colore più freddo e luminoso", "Formato: 250 ml", "Posa: 1–3 minuti, poi risciacqua"],
    img: "prodotti/roverhair-blonder-silver-shampoo-antigiallo-capelli-biondi-250-ml.jpeg"
  },
  {
    name: "Black Mask",
    line: "Blonder",
    cat: "colore",
    price: 26,
    short: "Maschera antigiallo che tonalizza e nutre i capelli biondi.",
    desc: "Maschera antigiallo che tonalizza i capelli biondi e decolorati e allo stesso tempo li nutre, lasciandoli morbidi e luminosi.",
    features: ["Azione antigiallo", "Nutre e ammorbidisce", "Per biondi e decolorati", "Formato: 250 ml", "Posa: 3–5 minuti dopo lo shampoo"],
    img: "prodotti/roverhair-blonder-black-mask-maschera-antigiallo-250-ml.jpeg"
  },
  {
    name: "Acid Shampoo",
    line: "pH Saver",
    cat: "colore",
    price: 22,
    featured: true,
    short: "Shampoo acido che protegge il colore dopo la colorazione.",
    desc: "Shampoo a pH acido che sigilla la cuticola dopo la colorazione, aiuta a preservare il colore più a lungo e dona brillantezza.",
    features: ["pH acido", "Protegge il colore", "Capelli lucidi", "Formato: 250 ml", "Ideale dopo colore e schiariture"],
    img: "prodotti/roverhair-ph-saver-acid-shampoo-protettivo-colore-250-ml.jpeg"
  },
  {
    name: "Acid Mask",
    line: "pH Saver",
    cat: "colore",
    price: 25,
    short: "Maschera acida protettiva per capelli colorati.",
    desc: "Maschera a pH acido che protegge e nutre i capelli colorati, chiude le cuticole e prolunga la durata e la luminosità del colore.",
    features: ["pH acido", "Protegge il colore", "Nutre e districa", "Formato: 250 ml", "Posa: 3–5 minuti dopo lo shampoo"],
    img: "prodotti/roverhair-ph-saver-acid-mask-protettiva-colore-250-ml.jpeg"
  },
  {
    name: "Acidic Gloss",
    line: "pH Saver",
    cat: "colore",
    price: 25,
    short: "Leave-in acido senza risciacquo per un colore brillante.",
    desc: "Trattamento leave-in a pH acido, senza risciacquo, che dona brillantezza al colore, districa e protegge i capelli colorati ogni giorno.",
    features: ["Senza risciacquo", "Brillantezza del colore", "Districa e protegge", "Formato: 150 ml", "Applica su capello umido tamponato"],
    img: "prodotti/roverhair-ph-saver-acidic-gloss-leave-in-colore-150-ml.jpeg"
  },
  {
    name: "Smoother Shampoo",
    line: "Smoother",
    cat: "liscio",
    price: 23,
    short: "Shampoo lisciante anticrespo per capelli disciplinati.",
    desc: "Shampoo lisciante che deterge con delicatezza e prepara il capello a una piega liscia, riducendo crespo ed effetto elettrico.",
    features: ["Effetto lisciante", "Anticrespo", "Capelli disciplinati", "Formato: 250 ml", "Uso: 2–3 volte a settimana"],
    img: "prodotti/roverhair-smoother-shampoo-lisciante-anticrespo-250-ml.jpeg"
  },
  {
    name: "Smoother Mask",
    line: "Smoother",
    cat: "liscio",
    price: 26,
    featured: true,
    short: "Maschera anticrespo per capelli lisci, morbidi e luminosi.",
    desc: "Maschera anticrespo che nutre e disciplina il capello, rendendolo più morbido, luminoso e facile da lisciare.",
    features: ["Anticrespo", "Nutre e ammorbidisce", "Piega liscia più facile", "Formato: 250 ml", "Posa: 5 minuti dopo lo shampoo"],
    img: "prodotti/roverhair-smoother-mask-maschera-anticrespo-250-ml.jpeg"
  },
  {
    name: "Sealer Plus",
    line: "Smoother",
    cat: "liscio",
    price: 20,
    short: "Spray protettivo che sigilla la piega contro umidità e crespo.",
    desc: "Spray protettivo che sigilla la piega, protegge dal calore e dall’umidità e mantiene i capelli lisci e senza crespo più a lungo.",
    features: ["Protegge da calore e umidità", "Sigilla la piega", "Anticrespo duraturo", "Formato: 150 ml", "Applica prima e dopo la piega"],
    img: "prodotti/roverhair-smoother-sealer-plus-spray-protettivo-150-ml.jpeg"
  },
  {
    name: "Filler Shampoo",
    line: "Ultimate Nutris",
    cat: "cura",
    price: 22,
    short: "Shampoo idratante in profondità per capelli secchi e sfibrati.",
    desc: "Shampoo della linea Ultimate Nutris, dedicata alla ricostruzione: deterge con delicatezza e idrata in profondità i capelli secchi, sfibrati o trattati.",
    features: ["Idratazione profonda", "Linea ricostruzione Ultimate Nutris", "Per capelli secchi e trattati", "Formato: 250 ml", "Uso: 2–3 volte a settimana"],
    img: "prodotti/roverhair-ultimate-nutris-filler-shampoo-250-ml.jpeg"
  },
  {
    name: "Filler Mask",
    line: "Ultimate Nutris",
    cat: "cura",
    price: 26,
    short: "Maschera riparatrice profonda per capelli danneggiati.",
    desc: "Maschera della linea Ultimate Nutris per riparare in profondità i capelli danneggiati, decolorati o sfibrati, restituendo morbidezza e corpo.",
    features: ["Riparazione profonda", "Nutre e ammorbidisce", "Per capelli danneggiati o decolorati", "Formato: 250 ml", "Posa: 5–10 minuti dopo lo shampoo"],
    img: "prodotti/roverhair-ultimate-nutris-filler-mask-250-ml.jpeg"
  },
  {
    name: "Biphasic Filler",
    line: "Ultimate Nutris",
    cat: "cura",
    price: 25,
    short: "Bifasico districante senza risciacquo con cheratina e aloe vera.",
    desc: "Trattamento bifasico senza risciacquo della linea Ultimate Nutris: districa, nutre e protegge, con cheratina, collagene, proteine del grano, aloe vera e quinoa biologica.",
    features: ["Districante senza risciacquo", "Cheratina, collagene e proteine del grano", "Aloe vera, D-pantenolo e quinoa biologica", "Formato: 150 ml", "Senza SLES, DEA e parabeni"],
    img: "prodotti/roverhair-ultimate-nutris-biphasic-filler-150-ml.jpeg"
  },
  {
    name: "Unique Shampoo",
    line: "Somnium",
    cat: "cura",
    price: 22,
    short: "Shampoo vegano senza solfati per la routine di ogni giorno.",
    desc: "Shampoo della linea Somnium per la cura quotidiana: formula vegana senza solfati, con acido ialuronico e olio di argan biologico.",
    features: ["Vegano, senza solfati", "87% ingredienti di origine naturale", "Acido ialuronico e olio di argan biologico", "Formato: 250 ml", "Uso quotidiano"],
    img: "prodotti/roverhair-somnium-unique-shampoo-250-ml.jpeg"
  },
  {
    name: "Unique Balm",
    line: "Somnium",
    cat: "cura",
    price: 25,
    short: "Balsamo vegano senza oli minerali per capelli morbidi e districati.",
    desc: "Balsamo della linea Somnium da abbinare a Unique Shampoo: formula vegana senza oli minerali, con acido ialuronico e olio di argan biologico.",
    features: ["Vegano, senza oli minerali", "95% ingredienti di origine naturale", "Acido ialuronico e olio di argan biologico", "Formato: 250 ml", "Uso quotidiano dopo lo shampoo"],
    img: "prodotti/roverhair-somnium-unique-balm-250-ml.jpeg"
  },
  {
    name: "Iconic Serum",
    line: "Somnium",
    cat: "cura",
    price: 35,
    short: "Siero illuminante vegano senza alcool per un effetto wow.",
    desc: "Siero della linea Somnium per capelli luminosi e setosi: formula vegana senza alcool, senza PEG, PPG e oli minerali, con acido ialuronico e olio di argan biologico.",
    features: ["Vegano, senza alcool", "0% PEG, PPG e oli minerali", "Acido ialuronico e olio di argan biologico", "Formato: 150 ml", "Applica sulle lunghezze, umide o asciutte"],
    img: "prodotti/roverhair-somnium-iconic-serum-150-ml.jpeg"
  },
  {
    name: "Supreme Leave-In",
    line: "Somnium",
    cat: "cura",
    price: 21,
    short: "Trattamento senza risciacquo con 10 benefici in un solo gesto.",
    desc: "Trattamento senza risciacquo della linea Somnium, 10 benefici in 1: formula vegana senza siliconi, con acido ialuronico e olio di argan biologico.",
    features: ["10 benefici in 1", "Vegano, senza siliconi", "95% ingredienti di origine naturale", "Formato: 150 ml", "Applica su capelli umidi tamponati"],
    img: "prodotti/roverhair-somnium-supreme-leave-in-150-ml.jpeg"
  }
];

/* ---------- Logica boutique (non serve modificarla per aggiungere prodotti) ---------- */
(function () {
  var byName = {};
  PRODUCTS.forEach(function (p) { byName[p.name] = p; });

  function euro(n) {
    return '€ ' + (Math.round(n) === n ? String(n) : n.toFixed(2).replace('.', ','));
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function wa(text, label) {
    if (typeof window.goWhatsApp === 'function') return window.goWhatsApp(text, label);
    window.open('https://wa.me/390299760547?text=' + encodeURIComponent(text), '_blank', 'noopener,noreferrer');
  }

  /* ----- Card ----- */
  function card(p) {
    var a = el('article', 'product-card');
    a.setAttribute('data-category', p.cat);
    a.tabIndex = 0;
    a.setAttribute('role', 'button');
    a.setAttribute('aria-label', p.name + ', ' + p.line + ', ' + euro(p.price));
    var top = el('div');
    var thumb = el('div', 'product-thumb');
    var img = el('img');
    img.src = p.img; img.alt = 'Roverhair ' + p.line + ' ' + p.name;
    img.loading = 'lazy'; img.decoding = 'async';
    thumb.appendChild(img);
    top.append(thumb);
    if (p.featured && $('productsGrid')) top.append(el('span', 'product-badge', 'Consigliato'));
    top.append(el('div', 'product-line', p.line), el('h3', 'product-title', p.name), el('p', 'product-desc', p.short));
    var foot = el('div', 'product-footer');
    var add = el('button', 'product-add-btn', '+');
    add.type = 'button';
    add.setAttribute('aria-label', 'Aggiungi ' + p.name + ' al carrello');
    add.addEventListener('click', function (e) { e.stopPropagation(); change(p.name, 1); toast(p.name); });
    foot.append(el('span', 'product-price', euro(p.price)), add);
    a.append(top, foot);
    a.addEventListener('click', function () { openModal(p.name); });
    a.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(p.name); } });
    return a;
  }

  /* ----- Modal + carrello (creati una sola volta per pagina) ----- */
  document.body.insertAdjacentHTML('beforeend',
    '<div class="product-modal-overlay" id="productModalOverlay" role="dialog" aria-modal="true" aria-label="Dettaglio prodotto">' +
    '<div class="product-modal"><div class="product-modal-handle"></div>' +
    '<button class="product-modal-close" id="productModalClose" type="button" aria-label="Chiudi">✕</button>' +
    '<div class="product-modal-img"><img id="pmImg" src="" alt=""></div>' +
    '<div class="product-modal-body"><div class="product-modal-line" id="pmLine"></div>' +
    '<h2 class="product-modal-title" id="pmTitle"></h2><div class="product-modal-price" id="pmPrice"></div>' +
    '<p class="product-modal-desc" id="pmDesc"></p>' +
    '<div class="product-modal-details"><h4>Caratteristiche</h4><ul id="pmFeatures"></ul></div>' +
    '<div class="product-modal-qty"><button type="button" id="pmMinus" aria-label="Diminuisci quantità">−</button>' +
    '<span id="pmQty">1</span><button type="button" id="pmPlus" aria-label="Aumenta quantità">+</button></div>' +
    '<button class="product-modal-add-btn" id="pmAddBtn" type="button"><span>Aggiungi al carrello</span><span id="pmTotal"></span></button>' +
    '</div></div></div>' +
    '<button class="cart-fab" id="cartFab" type="button" hidden>Carrello · <span id="cartCount">0</span></button>' +
    '<div class="product-modal-overlay" id="cartOverlay" role="dialog" aria-modal="true" aria-label="Carrello"><div class="cart-panel">' +
    '<button class="product-modal-close" id="cartClose" type="button" aria-label="Chiudi">✕</button>' +
    '<h2 class="product-modal-title">Il tuo carrello</h2><ul id="cartList"></ul>' +
    '<div class="cart-total"><span>Totale</span><span id="cartTotal"></span></div>' +
    '<button class="product-modal-add-btn" id="cartSend" type="button"><span>Invia ordine su WhatsApp</span></button>' +
    '</div></div>' +
    '<div class="shop-toast" id="shopToast" role="status" aria-live="polite"></div>');

  var $ = function (id) { return document.getElementById(id); };
  var overlay = $('productModalOverlay'), cartOverlay = $('cartOverlay'), fab = $('cartFab');
  var current = null, qty = 1, cart = {};

  try {
    var saved = JSON.parse(localStorage.getItem('aria_cart') || '{}');
    Object.keys(saved || {}).forEach(function (n) { if (byName[n] && saved[n] > 0) cart[n] = Math.floor(saved[n]); });
  } catch (e) {}

  function lock(on) { document.body.style.overflow = on ? 'hidden' : ''; document.body.classList.toggle('shop-open', on); }

  function openModal(name) {
    var p = byName[name]; if (!p) return;
    current = name; qty = 1;
    $('pmImg').src = p.img; $('pmImg').alt = p.name;
    $('pmLine').textContent = p.line; $('pmTitle').textContent = p.name;
    $('pmPrice').textContent = euro(p.price); $('pmDesc').textContent = p.desc;
    var ul = $('pmFeatures'); ul.innerHTML = '';
    p.features.forEach(function (f) { ul.appendChild(el('li', null, f)); });
    showQty();
    overlay.classList.add('active'); lock(true);
  }
  function closeModal() { overlay.classList.remove('active'); lock(false); current = null; }
  function showQty() {
    $('pmQty').textContent = qty;
    if (current) $('pmTotal').textContent = euro(byName[current].price * qty);
  }
  function total() { return Object.keys(cart).reduce(function (t, n) { return t + byName[n].price * cart[n]; }, 0); }
  function change(name, d) {
    cart[name] = (cart[name] || 0) + d;
    if (cart[name] <= 0) delete cart[name];
    renderCart();
  }
  function btn(text, label, fn) {
    var b = el('button', null, text); b.type = 'button'; b.setAttribute('aria-label', label);
    b.addEventListener('click', fn); return b;
  }
  function renderCart() {
    try { localStorage.setItem('aria_cart', JSON.stringify(cart)); } catch (e) {}
    var names = Object.keys(cart);
    var count = names.reduce(function (t, n) { return t + cart[n]; }, 0);
    $('cartCount').textContent = count;
    $('cartTotal').textContent = euro(total());
    fab.hidden = count === 0;
    document.body.classList.toggle('has-cart', count > 0);
    var list = $('cartList'); list.innerHTML = '';
    names.forEach(function (n) {
      var li = el('li');
      var ctr = el('div', 'product-modal-qty');
      ctr.append(btn('−', 'Togli un pezzo di ' + n, function () { change(n, -1); }), el('span', null, cart[n]),
                 btn('+', 'Aggiungi un pezzo di ' + n, function () { change(n, 1); }));
      li.append(el('span', null, n + ' · ' + euro(byName[n].price * cart[n])), ctr);
      list.appendChild(li);
    });
    if (!count) closeCart();
  }
  function openCart() { cartOverlay.classList.add('active'); lock(true); }
  function closeCart() { if (!cartOverlay.classList.contains('active')) return; cartOverlay.classList.remove('active'); lock(false); }
  var toastTimer;
  function toast(name) {
    var t = $('shopToast'); t.textContent = name + ' aggiunto al carrello';
    t.classList.add('show'); clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  $('pmMinus').addEventListener('click', function () { if (qty > 1) { qty--; showQty(); } });
  $('pmPlus').addEventListener('click', function () { qty++; showQty(); });
  $('pmAddBtn').addEventListener('click', function () { if (!current) return; change(current, qty); closeModal(); openCart(); });
  $('cartSend').addEventListener('click', function () {
    if (!Object.keys(cart).length) return;
    var msg = 'Ciao Aria Salon! Vorrei ordinare:\n\n' +
      Object.keys(cart).map(function (n) {
        return '• ' + cart[n] + ' x ' + n + ' (' + byName[n].line + ') — ' + euro(byName[n].price * cart[n]);
      }).join('\n') +
      '\n\nTotale indicativo: ' + euro(total()) +
      '\n\nÈ disponibile per il ritiro in Corso Garibaldi 56 a Rho?';
    wa(msg, 'cart-order');
  });
  fab.addEventListener('click', openCart);
  $('cartClose').addEventListener('click', closeCart);
  $('productModalClose').addEventListener('click', closeModal);
  cartOverlay.addEventListener('click', function (e) { if (e.target === cartOverlay) closeCart(); });
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (overlay.classList.contains('active')) closeModal();
    closeCart();
  });

  /* ----- Home: prodotti in evidenza ----- */
  var featured = $('featuredProducts');
  if (featured) PRODUCTS.filter(function (p) { return p.featured; }).forEach(function (p) { featured.appendChild(card(p)); });

  /* ----- Pagina prodotti: catalogo completo + filtri ----- */
  var grid = $('productsGrid');
  if (grid) {
    /* consigliati dal salone per primi */
    PRODUCTS.filter(function (p) { return p.featured; }).concat(PRODUCTS.filter(function (p) { return !p.featured; }))
      .forEach(function (p) { grid.appendChild(card(p)); });
    var count = $('productsCount');
    var filters = document.querySelectorAll('.shop-filter');
    function apply(f) {
      var n = 0;
      grid.querySelectorAll('.product-card').forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-category') === f;
        c.classList.toggle('hidden', !show); if (show) n++;
      });
      if (count) count.textContent = n + (n === 1 ? ' prodotto' : ' prodotti');
    }
    filters.forEach(function (b) {
      b.addEventListener('click', function () {
        filters.forEach(function (x) { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
        b.classList.add('active'); b.setAttribute('aria-selected', 'true');
        apply(b.getAttribute('data-shop-filter'));
      });
    });
    apply('all');
  }

  renderCart();
})();
