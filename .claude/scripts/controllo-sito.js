#!/usr/bin/env node
/* Controllo qualità del sito Aria Salon.
   Uso:  node .claude/scripts/controllo-sito.js [pagina.html ...]
   Senza argomenti controlla tutte le pagine. Richiede Playwright (npm i -g playwright).
   Apre ogni pagina su computer e telefono, in tema chiaro e scuro, e stampa solo i problemi. */
const path = require('path');
let chromium, devices;
try { ({ chromium, devices } = require('playwright')); }
catch (e) { console.error('Playwright non trovato. Installalo con: npm i -g playwright && npx playwright install chromium'); process.exit(2); }

const ROOT = path.resolve(__dirname, '..', '..');
const PAGINE = process.argv.slice(2).length ? process.argv.slice(2) : [
  'index.html', 'servizi.html', 'prodotti.html', 'blog.html', '404.html',
  'blog/mantenere-biondo.html', 'blog/capelli-ricci-guida.html', 'blog/air-touch-vs-balayage.html', 'blog/erbe-tintorie.html'
];
const VISTE = [
  ['computer', { viewport: { width: 1440, height: 900 } }],
  ['telefono', { ...devices['iPhone 13'] }],
  ['telefono piccolo', { ...devices['iPhone SE'] }],
];
const CSS = 'html{scroll-behavior:auto!important} .reveal{opacity:1!important;transform:none!important;transition:none!important}';

(async () => {
  const browser = await chromium.launch();
  const problemi = [];
  const add = (p, v, t, msg) => problemi.push(`[${p} · ${v} · ${t}] ${msg}`);

  for (const pagina of PAGINE) {
    for (const [vista, opt] of VISTE) {
      for (const tema of ['chiaro', 'scuro']) {
        if (vista === 'telefono piccolo' && tema === 'scuro') continue;
        const ctx = await browser.newContext(opt);
        if (tema === 'scuro') await ctx.addInitScript(() => { try { localStorage.setItem('aria_theme', 'dark'); } catch (e) {} });
        const p = await ctx.newPage();
        const errori = [], esterne = new Set();
        p.on('pageerror', e => errori.push(e.message));
        // Indirizzo del sito (usato dalla 404 con <base href>): servito dai file locali, non è esterno
        await p.route('https://andrea23320.github.io/ariasalon/**', r => {
          const rel = decodeURIComponent(new URL(r.request().url()).pathname.replace(/^\/ariasalon\//, '')) || 'index.html';
          r.fulfill({ path: path.join(ROOT, rel) }).catch(() => r.abort());
        });
        p.on('request', r => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith('blob:') && !u.startsWith('https://andrea23320.github.io/ariasalon/')) esterne.add(new URL(u).host); });
        await p.goto('file://' + path.join(ROOT, pagina));
        await p.addStyleTag({ content: CSS });
        const H = await p.evaluate(() => document.body.scrollHeight);
        for (let y = 0; y < H; y += 600) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(15); }
        await p.waitForTimeout(400);

        errori.forEach(e => add(pagina, vista, tema, 'Errore JavaScript: ' + e));
        if (esterne.size) add(pagina, vista, tema, 'Richieste a siti esterni (privacy): ' + [...esterne].join(', '));

        const r = await p.evaluate(({ mobile, scuro }) => {
          const out = [];
          const vis = e => { const s = getComputedStyle(e), b = e.getBoundingClientRect(); return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0 && b.width > 0 && b.height > 0; };
          const ov = document.documentElement.scrollWidth - innerWidth;
          if (ov > 0) out.push(`Scorrimento laterale di ${ov}px`);
          for (const i of document.querySelectorAll('img')) {
            const src = (i.getAttribute('src') || '').split('/').pop();
            if (!i.getAttribute('src')) continue;
            if (i.complete && !i.naturalWidth) { out.push(`Foto rotta: ${src}`); continue; }
            if (!i.naturalWidth || !vis(i) || i.offsetWidth < 30) continue;
            if (!i.hasAttribute('alt')) out.push(`Foto senza alt: ${src}`);
            const fit = getComputedStyle(i).objectFit;
            const na = i.naturalWidth / i.naturalHeight, da = i.offsetWidth / i.offsetHeight;
            if (fit === 'cover') { const t = Math.round((1 - Math.min(na, da) / Math.max(na, da)) * 100); if (t >= 10) out.push(`Foto tagliata del ${t}%: ${src}`); }
            else if (fit !== 'contain' && Math.abs(na - da) / na > 0.05) out.push(`Foto deformata: ${src}`);
          }
          if (mobile) {
            const piccoli = [...document.querySelectorAll('a, button, [onclick]')].filter(vis).filter(e => {
              const b = e.getBoundingClientRect();
              return (b.height < 44 || b.width < 44) && b.right > 0 && b.left < innerWidth && !e.closest('p, li, .drawer, .cookie-banner, .skip-link, .footer-legal-links') && !e.classList.contains('skip-link');
            });
            if (piccoli.length) out.push(`${piccoli.length} elementi toccabili sotto i 44px: ` + [...new Set(piccoli.map(e => (e.textContent.trim() || e.getAttribute('aria-label') || e.className).slice(0, 25)))].slice(0, 6).join(' | '));
          }
          for (const o of document.querySelectorAll('.book-opt')) {
            const s = o.querySelector('strong'), m = o.querySelector('small'); if (!s || !m || !vis(o)) continue;
            const a = s.getBoundingClientRect(), b = m.getBoundingClientRect();
            if (!(a.bottom <= b.top + 1 || b.bottom <= a.top + 1 || a.right <= b.left || b.right <= a.left)) out.push(`Testo sovrapposto nell'opzione "${s.textContent.trim()}"`);
          }
          // leggibilità: contrasto testo/sfondo
          const lum = c => { const m = (c || '').match(/[\d.]+/g); if (!m) return null; const [r, g, b, a = 1] = m.map(Number); if (a < 0.5) return null; const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
          const bgOf = el => { while (el) { const cs = getComputedStyle(el); if (cs.backgroundImage !== 'none' && !cs.backgroundImage.startsWith('url')) return null; const l = lum(cs.backgroundColor); if (l !== null) return l; el = el.parentElement; } return scuro ? 0.01 : 0.85; };
          const poco = new Set();
          for (const el of document.querySelectorAll('body *')) {
            if (!vis(el) || el.closest('svg, .product-thumb, .cookie-banner, .drawer, [aria-hidden="true"], .gallery-caption, .look-stage-meta')) continue;
            if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1)) continue;
            const lt = lum(getComputedStyle(el).color), bg = bgOf(el); if (lt === null || bg === null) continue;
            const ratio = (Math.max(lt, bg) + 0.05) / (Math.min(lt, bg) + 0.05);
            if (ratio < 3) poco.add(el.textContent.trim().slice(0, 30));
          }
          if (poco.size) out.push(`Testo poco leggibile (contrasto < 3): ` + [...poco].slice(0, 6).join(' | '));
          return out;
        }, { mobile: vista !== 'computer', scuro: tema === 'scuro' });
        r.forEach(m => add(pagina, vista, tema, m));
        await ctx.close();
      }
    }
  }
  await browser.close();
  if (!problemi.length) { console.log('Nessun problema trovato su ' + PAGINE.length + ' pagine (computer, telefono, telefono piccolo; tema chiaro e scuro).'); return; }
  console.log(problemi.length + ' problemi trovati:\n' + [...new Set(problemi)].join('\n'));
  process.exitCode = 1;
})();
