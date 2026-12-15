/* Tema chiaro / scuro di Aria Salon.
   Si applica prima che la pagina compaia (niente lampo bianco) e ricorda la scelta
   nel browser (chiave aria_theme). Senza una scelta il sito resta chiaro. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('aria_theme'); } catch (e) {}
  function apply(t) {
    root.setAttribute('data-theme', t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'dark' ? '#1A1411' : '#F3ECE4');
    var b = document.getElementById('themeToggle');
    if (b) {
      b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
      b.setAttribute('aria-label', t === 'dark' ? 'Passa al tema chiaro' : 'Passa al tema scuro');
      b.title = t === 'dark' ? 'Tema chiaro' : 'Tema scuro';
    }
  }
  apply(saved === 'dark' ? 'dark' : 'light');

  document.addEventListener('DOMContentLoaded', function () {
    var host = document.querySelector('.header-actions');
    if (!host || document.getElementById('themeToggle')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'themeToggle'; b.className = 'theme-toggle';
    b.innerHTML = '<svg class="ico-moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
                  '<svg class="ico-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4"/></svg>';
    b.addEventListener('click', function () {
      var t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      saved = t;
      try { localStorage.setItem('aria_theme', t); } catch (e) {}
      apply(t);
    });
    var menu = host.querySelector('.nav-toggle');
    host.insertBefore(b, menu || null);
    apply(root.getAttribute('data-theme'));
  });
})();

/* Pulizia: il vecchio registro dei clic WhatsApp non è più usato */
try { localStorage.removeItem('aria_wa_clicks'); } catch (e) {}
