"""Tratamiento de imagen de Softify. Necesita Pillow y numpy.

  python tratamiento.py pantalla entrada.webp salida.webp   capturas de sistemas: tema oscuro con acentos lima
  python tratamiento.py duo      entrada.jpg  salida.webp   fotos de personas y portadas: tono tinta y lima
  python tratamiento.py grado    entrada.jpg  salida.webp   juegos y lugares: conserva el color, más sobrio

Para el modo claro, los mismos con «_dia» (pantalla_dia, duo_dia, grado_dia). En la web, la versión de día
se llama igual y termina en «-dia»: el componente Tema.astro la encuentra solo.
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

TINTA, TINTA2, TINTA3, SENAL, LIMA, ION = [np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) for h in ("07090a", "101416", "1b2124", "f2f5f0", "ccff00", "9aa6ff")]


def lum(a):
    return (a * [0.299, 0.587, 0.114]).sum(-1) / 255


def rampa(x, puntos):
    xs, cs = zip(*puntos)
    return np.stack([np.interp(x, xs, [c[k] for c in cs]) for k in range(3)], -1)


def pantalla(im, oscuras=None):
    """Invierte lo claro, conserva lo oscuro y lleva los acentos a la paleta.
    `oscuras`: rectángulos (x0, y0, x1, y1) que ya son oscuros. Sin ellos se estiman, con bordes menos limpios."""
    a = np.asarray(im, float)
    L = lum(a)
    w, h = im.size
    if oscuras is None:
        chico = Image.fromarray((L * 255).astype("uint8")).resize((w // 4, h // 4), Image.BILINEAR)
        k = max(5, int(min(w, h) / 4 * 0.05) | 1)
        fondo = np.asarray(chico.filter(ImageFilter.MedianFilter(k)).filter(ImageFilter.MedianFilter(k)).resize((w, h), Image.NEAREST), float) / 255
        claro = np.clip((fondo - 0.42) / 0.12, 0, 1)[..., None]
    else:
        claro = np.ones((h, w, 1))
        for x0, y0, x1, y1 in oscuras:
            claro[y0:y1, x0:x1] = 0
    croma = (a.max(-1) - a.min(-1)) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    # fondo claro: blanco -> tinta, texto -> señal, texto o icono de color -> acento
    tinta_txt = np.clip((1 - L) * 1.15, 0, 1)
    base = rampa(tinta_txt, [(0, TINTA2), (0.06, TINTA3), (0.2, TINTA3 * 1.9), (0.62, SENAL * 0.72), (1, SENAL)])
    frio = ((b >= r) | (g > r * 1.12))[..., None]
    acento = np.where(frio, LIMA, ION)
    fuerza = np.clip((croma - 0.16) / 0.34, 0, 1)[..., None]
    inv = base * (1 - fuerza) + (TINTA2 * (1 - np.clip(tinta_txt * 1.5, 0, 1)[..., None]) + acento * np.clip(tinta_txt * 1.5, 0, 1)[..., None]) * fuerza
    # fondo oscuro: el azul del sistema -> tinta; lo claro queda señal; los verdes -> lima
    osc = rampa(L, [(0, TINTA), (0.07, TINTA), (0.16, TINTA3), (0.5, SENAL * 0.55), (1, SENAL)])
    verde = np.clip((g - np.maximum(r, b)) / 60, 0, 1)[..., None]
    osc = osc * (1 - verde) + LIMA * verde
    return Image.fromarray((inv * claro + osc * (1 - claro)).clip(0, 255).astype("uint8"))


def duo(im):
    L = lum(np.asarray(im, float))
    lo, hi = np.percentile(L, (1, 99))
    L = np.clip((L - lo) / max(hi - lo, 0.05), 0, 1) ** 1.05
    return Image.fromarray(rampa(L, [(0, TINTA), (0.28, TINTA3 * 1.05), (0.6, np.array([108, 134, 22.0])), (0.84, LIMA), (1, SENAL)]).clip(0, 255).astype("uint8"))


def grado(im):
    a = np.asarray(im, float)
    L = lum(a)[..., None] * 255
    a = L + (a - L) * 0.72
    a = TINTA + (a - 0) * (1 - TINTA / 255) * 0.93
    h, w = a.shape[:2]
    y, x = np.mgrid[-1:1:h * 1j, -1:1:w * 1j]
    v = np.clip(1.12 - 0.34 * (x ** 2 + y ** 2), 0, 1)[..., None]
    return Image.fromarray((a * v + TINTA * (1 - v)).clip(0, 255).astype("uint8"))


PAPEL, BLANCO, BRUMA, GRAFITO, ION_DIA = [np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], float) for h in ("f2f5f0", "ffffff", "dfe5dd", "59656a", "3f4fe0")]


def bloques(im, minimo=1500):
    """Rectángulos macizos de color oscuro (botones, cabeceras de tabla): en claro pasan a lima con texto en tinta."""
    a = np.asarray(im, float)
    m = (lum(a) < 0.2) & (a[..., 2] > a[..., 0] + 30)
    alto, ancho = m.shape
    libre, out = m.copy(), []
    for y, x in zip(*np.nonzero(m[::4, ::4])):
        y, x = y * 4, x * 4
        if not libre[y, x]:
            continue
        libre[y, x] = False
        pila, x0, y0, x1, y1, n = [(y, x)], x, y, x, y, 0
        while pila:
            v, u = pila.pop()
            n += 1
            x0, y0, x1, y1 = min(x0, u), min(y0, v), max(x1, u), max(y1, v)
            for q, t in ((v + 1, u), (v - 1, u), (v, u + 1), (v, u - 1)):
                if 0 <= q < alto and 0 <= t < ancho and libre[q, t]:
                    libre[q, t] = False
                    pila.append((q, t))
        w, h = int(x1 - x0) + 1, int(y1 - y0) + 1
        if w * h < minimo or w <= 22 or h <= 22:
            continue
        caja = m[y0:y1 + 1, x0:x1 + 1]
        filos = min(caja[3].mean(), caja[-4].mean(), caja[:, 3].mean(), caja[:, -4].mean())  # una letra no llena sus cuatro bordes
        if n / (w * h) > 0.55 and filos > 0.75:
            out.append((int(x0), int(y0), int(x1) + 1, int(y1) + 1))
    return out


def pantalla_dia(im, oscuras=()):
    """Tema claro: papel, tinta y lima. `oscuras`: zonas de fondo oscuro que pasan a papel (menús, cabeceras)."""
    a = np.asarray(im, float)
    L = lum(a)
    croma = (a.max(-1) - a.min(-1)) / 255
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    neutro = rampa(L, [(0, TINTA), (0.12, TINTA), (0.55, GRAFITO), (0.9, BRUMA), (0.96, PAPEL), (1, BLANCO)])
    calido = ((r > b + 20) | ((r > g + 25) & (r > 90)))[..., None]
    tinte = np.where(calido, rampa(L, [(0, ION_DIA), (0.55, ION_DIA), (0.9, np.array([226, 229, 255.0])), (1, BLANCO)]),
                     rampa(L, [(0, TINTA), (0.45, TINTA), (0.8, GRAFITO), (0.9, np.array([232, 255, 160.0])), (1, BLANCO)]))
    fuerza = np.clip((croma - 0.05) / 0.12, 0, 1)[..., None]
    out = neutro * (1 - fuerza) + tinte * fuerza
    # zonas oscuras: el fondo pasa a papel y lo claro a tinta; lo activo (azul más vivo) a lima
    inv = rampa(L, [(0, PAPEL), (0.09, PAPEL), (0.2, BRUMA), (0.55, GRAFITO), (0.85, TINTA), (1, TINTA)])
    for x0, y0, x1, y1 in oscuras:
        out[y0:y1, x0:x1] = inv[y0:y1, x0:x1]
    sobre = rampa(L, [(0, LIMA), (0.12, LIMA), (0.5, TINTA), (1, TINTA)])
    for x0, y0, x1, y1 in bloques(im):
        if any(x0 >= o[0] - 4 and y0 >= o[1] - 4 and x1 <= o[2] + 4 and y1 <= o[3] + 4 for o in oscuras) and (y1 - y0) * (x1 - x0) > 20000:
            continue  # es el propio fondo del menú, no un botón
        if any(x0 <= o[0] + 4 and y0 <= o[1] + 4 and x1 >= o[2] - 4 and y1 >= o[3] - 4 for o in oscuras):
            continue
        out[y0:y1, x0:x1] = sobre[y0:y1, x0:x1]
    return Image.fromarray(out.clip(0, 255).astype("uint8"))


def duo_dia(im):
    L = lum(np.asarray(im, float))
    lo, hi = np.percentile(L, (1, 99))
    L = np.clip((L - lo) / max(hi - lo, 0.05), 0, 1) ** 0.8
    return Image.fromarray(rampa(L, [(0, np.array([70, 84, 52.0])), (0.35, np.array([128, 158, 52.0])), (0.65, np.array([196, 236, 70.0])), (1, PAPEL)]).clip(0, 255).astype("uint8"))


def grado_dia(im):
    a = np.asarray(im, float)
    L = lum(a)[..., None] * 255
    a = L + (a - L) * 0.82
    a = 255 * (a / 255) ** 0.78  # abre las sombras
    a = a * 0.88 + PAPEL * 0.12
    return Image.fromarray(a.clip(0, 255).astype("uint8"))


if __name__ == "__main__":
    modo, entrada, salida = sys.argv[1:4]
    {"pantalla": pantalla, "duo": duo, "grado": grado, "pantalla_dia": pantalla_dia, "duo_dia": duo_dia, "grado_dia": grado_dia}[modo](Image.open(entrada).convert("RGB")).save(salida, quality=88, method=6)
