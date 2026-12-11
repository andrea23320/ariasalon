#!/usr/bin/env python3
"""Prepara la foto di un prodotto Roverhair per la boutique di Aria Salon.

Uso:
  python3 prepara-foto.py FOTO_ORIGINALE prodotti/NOME-FILE.jpeg [--anteprima ANTEPRIMA.png]

Cosa fa:
  0. Se la foto ha parti trasparenti (PNG), le rende bianche.
  1. Se lo sfondo è nero (angoli scuri), lo sostituisce con il bianco partendo dai bordi,
     senza intaccare i prodotti neri (chiude i passaggi stretti tra prodotto e sfondo).
  2. Ritaglia attorno al prodotto e lo mette al centro di un quadrato bianco con margine.
  3. Lato massimo 1000 px, JPEG qualità 90 (non ricomprimere più di così).
  4. Con --anteprima salva un confronto originale | risultato da mostrare prima di usarla.
Se lo sfondo è già chiaro fa solo i passi 2-4.
Richiede Pillow e numpy.
"""
import sys
import numpy as np
from PIL import Image, ImageChops, ImageFilter


def sfondo_nero(im):
    a = np.asarray(im.convert('L'))
    h, w = a.shape
    angoli = [a[:8, :8], a[:8, -8:], a[-8:, :8], a[-8:, -8:]]
    return np.mean([c.mean() for c in angoli]) < 25


def togli_nero(im, soglia=5, k=15):
    a = np.asarray(im).astype(np.float32)
    cand0 = a.max(axis=2) <= soglia
    to_img = lambda m: Image.fromarray((m * 255).astype(np.uint8))
    # restringe le zone nere: i passaggi stretti verso l'interno del prodotto si chiudono
    cand = np.asarray(to_img(cand0).filter(ImageFilter.MinFilter(k))) > 0
    m = np.zeros_like(cand)
    m[0, :], m[-1, :], m[:, 0], m[:, -1] = cand[0, :], cand[-1, :], cand[:, 0], cand[:, -1]
    while True:  # riempimento dai bordi
        d = m.copy()
        d[1:] |= m[:-1]; d[:-1] |= m[1:]; d[:, 1:] |= m[:, :-1]; d[:, :-1] |= m[:, 1:]
        d &= cand
        if (d == m).all():
            break
        m = d
    m = (np.asarray(to_img(m).filter(ImageFilter.MaxFilter(k + 2))) > 0) & cand0
    fg = to_img(~m).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1.2))
    al = np.asarray(fg).astype(np.float32)[..., None] / 255
    return Image.fromarray((a * al + 255 * (1 - al)).clip(0, 255).astype(np.uint8))


def ritaglia_quadrato(im, margine=1.12, lato_max=1000):
    diff = ImageChops.difference(im, Image.new('RGB', im.size, (255, 255, 255))).convert('L')
    box = diff.point(lambda v: 255 if v > 12 else 0).getbbox() or (0, 0, im.width, im.height)
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    lato = int(max(w, h) * margine)
    out = Image.new('RGB', (lato, lato), (255, 255, 255))
    out.paste(im.crop(box), ((lato - w) // 2, (lato - h) // 2))
    if lato > lato_max:
        out = out.resize((lato_max, lato_max), Image.LANCZOS)
    return out


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        print(__doc__)
        sys.exit(1)
    src, dst = args[0], args[1]
    anteprima = args[args.index('--anteprima') + 1] if '--anteprima' in args else None
    im = Image.open(src)
    if im.mode in ('RGBA', 'LA', 'P') or 'transparency' in im.info:
        # PNG trasparente: la trasparenza diventa bianco (non nero)
        rgba = im.convert('RGBA')
        bianco = Image.new('RGBA', rgba.size, (255, 255, 255, 255))
        im = Image.alpha_composite(bianco, rgba)
    im = im.convert('RGB')
    if im.height > 1600:
        im = im.resize((round(im.width * 1600 / im.height), 1600), Image.LANCZOS)
    nero = sfondo_nero(im)
    res = ritaglia_quadrato(togli_nero(im) if nero else im)
    res.save(dst, 'JPEG', quality=90, optimize=True)
    print(f'Salvata {dst} ({res.width}x{res.height}) — sfondo nero sostituito: {"sì" if nero else "no"}')
    if anteprima:
        h = 500
        a = im.resize((round(im.width * h / im.height), h))
        b = res.resize((h, h))
        c = Image.new('RGB', (a.width + b.width + 20, h), (200, 0, 200))
        c.paste(a, (0, 0)); c.paste(b, (a.width + 20, 0))
        c.save(anteprima)
        print(f'Anteprima: {anteprima} (a sinistra l\'originale, a destra il risultato)')


if __name__ == '__main__':
    main()
