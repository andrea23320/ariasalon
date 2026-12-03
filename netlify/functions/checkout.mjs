// Crea la pagina di pagamento Stripe. I prezzi sono decisi QUI, non dal browser.
// Variabili da impostare su Netlify: STRIPE_SECRET_KEY, SHIPPING_CENTS (es. 700 = 7,00 €)
const PRICES = { // in centesimi: tienili uguali a quelli di index.html
  'Balance Shampoo': 2200,
  'Detox Shampoo': 2200,
  'Detox Lotion': 2800,
  'Fortify Shampoo': 2200,
  'Scalp Serum': 3200,
  'Curl Definer': 2400,
  'Bodifyer Volume Spray': 2200,
  'Matt Wax': 2000,
  'Final Touch Hairspray': 2100
};

const json = (body, status = 200) => Response.json(body, { status });

export default async (req) => {
  const key = process.env.STRIPE_SECRET_KEY;
  const shipping = /^\d+$/.test(process.env.SHIPPING_CENTS || '') ? Number(process.env.SHIPPING_CENTS) : null;

  // Il sito chiede cosa è attivo
  if (req.method === 'GET') return json({ enabled: Boolean(key), shipping });
  if (req.method !== 'POST') return json({ error: 'Metodo non consentito' }, 405);
  if (!key) return json({ error: 'Pagamento non attivo' }, 503);

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Richiesta non valida' }, 400); }

  const items = Object.entries(body?.cart || {});
  const valid = items.length > 0 && items.every(([name, q]) =>
    Object.hasOwn(PRICES, name) && Number.isInteger(q) && q >= 1 && q <= 20);
  if (!valid) return json({ error: 'Carrello non valido (massimo 20 pezzi per prodotto)' }, 400);

  const delivery = body.delivery;
  if (delivery !== 'ritiro' && delivery !== 'spedizione') return json({ error: 'Scegli ritiro o spedizione' }, 400);
  if (delivery === 'spedizione' && shipping === null) return json({ error: 'Spedizione non ancora disponibile' }, 400);

  const origin = new URL(req.url).origin;
  const p = new URLSearchParams({
    mode: 'payment',
    locale: 'it',
    success_url: `${origin}/ordine.html`,
    cancel_url: `${origin}/#prodotti`,
    'phone_number_collection[enabled]': 'true',
    'metadata[consegna]': delivery,
    'payment_intent_data[metadata][consegna]': delivery,
    'payment_intent_data[description]': `Ordine ${delivery}: ` + items.map(([n, q]) => `${q} x ${n}`).join(', ')
  });
  items.forEach(([name, q], i) => {
    p.set(`line_items[${i}][quantity]`, q);
    p.set(`line_items[${i}][price_data][currency]`, 'eur');
    p.set(`line_items[${i}][price_data][unit_amount]`, PRICES[name]);
    p.set(`line_items[${i}][price_data][product_data][name]`, name);
  });
  if (delivery === 'spedizione') {
    const rate = 'shipping_options[0][shipping_rate_data]';
    p.set('shipping_address_collection[allowed_countries][0]', 'IT');
    p.set(`${rate}[type]`, 'fixed_amount');
    p.set(`${rate}[display_name]`, 'Spedizione in Italia');
    p.set(`${rate}[fixed_amount][amount]`, shipping);
    p.set(`${rate}[fixed_amount][currency]`, 'eur');
  }

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: p
  });
  const data = await res.json();
  if (!res.ok) {
    console.error('Errore Stripe:', data.error?.message);
    return json({ error: 'Pagamento non disponibile, riprova o ordina su WhatsApp' }, 502);
  }
  return json({ url: data.url });
};

export const config = { path: '/api/checkout' };
