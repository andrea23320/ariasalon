/* Scelta del modo di prenotare: online (Exagon Plus, nuova scheda) oppure WhatsApp.
   Si apre dai pulsanti "Prenota" in alto (.header-book-btn), da quello fisso in basso (.dock-pill)
   e da ogni elemento con data-prenota. Con data-wa-msg il ramo WhatsApp invia quel messaggio;
   altrimenti porta al modulo WhatsApp della home (#prenota). */
(function () {
  var URL_ONLINE = 'https://www.exagonplus.com/reserve/252174544';
  /* false = prenotazione online sospesa: i pulsanti portano diretti a WhatsApp */
  var ONLINE_ATTIVO = false;
  var dlg, ultimoFocus, sorgente;

  function crea() {
    dlg = document.createElement('div');
    dlg.className = 'scelta-prenota';
    dlg.setAttribute('role', 'dialog');
    dlg.setAttribute('aria-modal', 'true');
    dlg.setAttribute('aria-labelledby', 'sceltaTitolo');
    dlg.hidden = true;
    dlg.innerHTML =
      '<div class="scelta-box">' +
        '<button type="button" class="scelta-chiudi" aria-label="Chiudi">✕</button>' +
        '<h2 id="sceltaTitolo">Come vuoi prenotare?</h2>' +
        '<a class="scelta-opz scelta-online" href="' + URL_ONLINE + '" target="_blank" rel="noopener">' +
          '<strong>Prenota online</strong><span>Scegli tu servizio, giorno e orario tra quelli liberi</span></a>' +
        '<button type="button" class="scelta-opz scelta-wa">' +
          '<strong>Scrivi su WhatsApp</strong><span>Ci mandi la richiesta e ti rispondiamo noi</span></button>' +
        '<p class="scelta-nota">Puoi disdire o spostare senza costi fino a 48 ore prima.</p>' +
      '</div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) chiudi(); });
    dlg.querySelector('.scelta-chiudi').addEventListener('click', chiudi);
    dlg.querySelector('.scelta-online').addEventListener('click', function () { setTimeout(chiudi, 0); });
    dlg.querySelector('.scelta-wa').addEventListener('click', function () {
      var el = sorgente;
      chiudi();
      var msg = el && el.getAttribute('data-wa-msg');
      if (msg && typeof window.goWhatsApp === 'function') {
        window.goWhatsApp(msg, el.getAttribute('data-wa-label') || 'scelta-prenota');
        return;
      }
      var href = (el && el.getAttribute('href')) || '#prenota';
      if (href.charAt(0) === '#' && document.querySelector(href)) {
        document.querySelector(href).scrollIntoView({ behavior: 'smooth' });
        history.replaceState(null, '', href);
      } else {
        window.location.href = href;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (!dlg.hidden && e.key === 'Escape') chiudi();
    });
  }

  function apri(el) {
    if (!dlg) crea();
    sorgente = el;
    ultimoFocus = document.activeElement;
    dlg.hidden = false;
    document.documentElement.classList.add('scelta-aperta');
    dlg.querySelector('.scelta-online').focus();
  }

  function chiudi() {
    if (!dlg || dlg.hidden) return;
    dlg.hidden = true;
    document.documentElement.classList.remove('scelta-aperta');
    if (ultimoFocus && ultimoFocus.focus) ultimoFocus.focus();
  }

  window.apriPrenota = apri;

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('.header-book-btn, .dock-pill, [data-prenota]');
    if (!el) return;
    if (!ONLINE_ATTIVO) {
      var msg = el.getAttribute('data-wa-msg');
      if (msg && typeof window.goWhatsApp === 'function') {
        e.preventDefault();
        window.goWhatsApp(msg, el.getAttribute('data-wa-label') || 'prenota');
      }
      return; /* altrimenti il link porta al modulo WhatsApp (#prenota) */
    }
    e.preventDefault();
    apri(el);
  });
})();
