"""Bocetos del avatar de Softify. Uso: python branding/_fuente/generar_avatar.py"""
import base64
from pathlib import Path
R = Path(__file__).resolve().parent.parent
OUT = R / '07-avatar' / 'bocetos'
S, S2, T, A, B, C, N, V, I = '#F2F5F0', '#C4CCC8', '#8E9A9B', '#343D41', '#1B2124', '#101416', '#07090A', '#CCFF00', '#6B7CFF'
p = lambda d, f, x='': f'<path d="{d}" fill="{f}"{x}/>'
r = lambda x, y, w, h, f: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}"/>'
ojo = lambda s: f'<g class="ojo">{s}</g>'
simb = lambda c, n: p('M0 32.67L32.67 0L140 0L107.33 32.67L42 32.67L32.67 42L32.67 84L0 51.33Z M140 107.33L107.33 140L0 140L32.67 107.33L98 107.33L107.33 98L107.33 56L140 88.67Z', c) + n
CSS = '<style>.ojo{transform-box:fill-box;transform-origin:center;animation:p 5s infinite}@keyframes p{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}@media(prefers-reduced-motion:reduce){.ojo{animation:none}}</style>'
suelo = p('M110 436L122 426H302L290 436Z', '#000', ' opacity=".45"')

robot = suelo + ''.join([
    r(266, 24, 8, 20, T), r(258, 2, 24, 24, V),
    p('M62 118L84 96V180H62Z', T), p('M316 96H338V158L316 180Z', T),
    p('M84 84L128 40H316V168L272 212H84Z', S), p('M316 40V168L272 212H84V198H266L302 162V40Z', S2),
    p('M106 100L130 76H290V152L266 176H106Z', C), p('M254 76H290V112Z', B),
    ojo(p('M140 114L150 104H176V138L166 148H140Z', V)), ojo(p('M216 114L226 104H252V138L242 148H216Z', V)),
    r(172, 212, 56, 14, A),
    p('M112 250L136 226H288V320L262 346H112Z', S), p('M288 226V320L262 346H112V334H256L276 314V226Z', S2),
    p('M136 258L148 246H262V304L242 324H136Z', C),
    f'<g transform="translate(172 257) scale(.4)">{simb(S, r(51.3, 51.3, 37.4, 37.4, V))}</g>',
    p('M72 260L86 246H104V314H72Z', T), p('M70 332L80 322H106V346L96 356H70Z', S),
    p('M296 240H342V206H364V246L346 264H296Z', T), p('M336 166L350 152H378V186L364 200H336Z', S),
    r(146, 346, 34, 44, A), r(220, 346, 34, 44, A),
    p('M132 402L144 390H186V426H132Z', S), p('M214 402L226 390H268V426H214Z', S), r(132, 420, 54, 6, V), r(214, 420, 54, 6, V)])

vivo = suelo + ''.join([
    r(146, 330, 24, 62, A), r(230, 330, 24, 62, A),
    p('M128 404L140 392H182V426H128Z', T), p('M216 404L228 392H270V426H216Z', T),
    p('M28 222L42 208H124V230H50V262H28Z', T), p('M24 278L34 268H56V288L46 298H24Z', V),
    p('M316 214H350V166H372V222L358 236H316Z', T), p('M344 134L356 122H380V148L368 160H344Z', V),
    '<g transform="translate(60 62) scale(2)">' + simb(S,
        p('M107.33 32.67L42 32.67L32.67 42L32.67 84L56 107.33L98 107.33L107.33 98L107.33 32.67Z', C)
        + p('M44 50L50 44H96V90L90 96H44Z', V)
        + ojo(r(56, 58, 9, 18, C)) + ojo(r(75, 58, 9, 18, C)) + p('M64 84H76V87H64Z', C)) + '</g>'])

ala = p('M88 196L52 240V318L112 384L120 300Z', A) + p('M88 236L66 262V300L104 342L108 300Z', T)
disco = p('M104 136L122 118H194V206H134L104 176Z', S)
esp = lambda s: f'<g transform="translate(400 0) scale(-1 1)">{s}</g>'
buho = suelo + ''.join([
    ala, esp(ala),
    p('M88 40L148 92H252L312 40V300L240 396H160L88 300Z', T), p('M312 40V300L240 396H200V92H252Z', '#7A8687'),
    disco, esp(disco),
    ojo(p('M126 146L136 136H180V180L170 190H126Z', C) + r(138, 148, 30, 30, V) + r(156, 152, 8, 8, S)),
    ojo(p('M220 146L230 136H274V180L264 190H220Z', C) + r(232, 148, 30, 30, V) + r(250, 152, 8, 8, S)),
    p('M88 40L148 92H252L312 40V84L270 118H214L200 134L186 118H130L88 84Z', A),
    p('M182 196H218V212L200 236L182 212Z', V),
    p('M130 252H270V302L228 372H172L130 302Z', S),
    p('M188 262H212V276H226V290H240V314H226V328H212V342H188V328H174V314H160V290H174V276H188Z', B), r(190, 292, 20, 20, V),
    r(164, 392, 30, 18, V), r(206, 392, 30, 18, V), p('M88 416L98 406H312V418L302 428H88Z', A)])

dino = suelo + ''.join([
    p('M122 264L66 322L36 316L10 282L16 342L58 378H156Z', S2), p('M16 342L58 378H156L150 360H66Z', T),
    p('M224 340H262V394H298V426H224Z', T),
    p('M160 66L192 34H326L362 70V130L340 152H238V206L272 240V336L246 368H148L116 336V250L160 206Z', S),
    p('M222 226H258L272 240V336L246 368H214Z', S2),
    p('M238 152H340L326 182H238Z', S2), p('M250 150H342V158H250Z', C),
    r(264, 158, 12, 10, S), r(290, 158, 12, 10, S), r(314, 158, 12, 10, S),
    p('M218 78L230 66H304V108L292 120H218Z', C), ojo(p('M246 80L252 74H280V106L274 112H246Z', V)), r(338, 84, 10, 8, A),
    p('M254 250H306V268L298 276H254Z', T), r(306, 250, 10, 10, V), r(306, 266, 10, 10, V),
    p('M128 318L144 302H206V394H222V426H128Z', S), p('M206 302V394H190V318H128L144 302Z', S2), r(128, 420, 94, 6, V),
    p('M160 78V112L138 95Z', V), p('M160 122V156L138 139Z', V), p('M160 166V200L138 183Z', V), p('M150 216L126 240L120 208Z', V), p('M112 274L88 299L80 268Z', V)])

P = [('a-robot-guardian', 'A', 'Robot guardián', robot, '54 -8 300 300', 'Cuida el negocio de noche'),
     ('b-simbolo-vivo', 'B', 'Símbolo vivo', vivo, '58 60 284 284', 'El logo con cara y manos'),
     ('c-buho', 'C', 'Búho', buho, '66 20 268 268', 'Vigila cuando todos duermen'),
     ('d-dino-sucre', 'D', 'Dino de Sucre', dino, '112 0 270 270', 'Por las huellas de Cal Orck’o')]
OUT.mkdir(parents=True, exist_ok=True)
for f, _, t, d, _, _ in P:
    (OUT / f'avatar-{f}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 440" role="img" aria-label="{t}"><title>{t}</title>{CSS}{d}</svg>', encoding='utf-8')
fuente = base64.b64encode((R / '04-tipografia/SoftifyDisplay-Regular.woff').read_bytes()).decode()
b = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1840 800" role="img" aria-label="Propuestas de avatar">{CSS}<style>@font-face{{font-family:SD;src:url(data:font/woff;base64,{fuente})}}.t{{font:30px SD;fill:{S}}}.l{{font:30px SD;fill:{V}}}.n{{font:18px Archivo,Segoe UI,sans-serif;fill:{T}}}</style>{r(0, 0, 1840, 800, N)}'
for i, (f, l, t, d, crop, n) in enumerate(P):
    x = 40 + i * 446
    b += p(f'M{x} 72L{x+32} 40H{x+422}V728L{x+390} 760H{x}Z', C)
    b += f'<svg x="{x+36}" y="70" width="350" height="385" viewBox="0 0 400 440">{d}</svg>'
    b += f'<text x="{x+30}" y="522" class="l">{l}</text><text x="{x+66}" y="522" class="t">{t.upper()}</text><text x="{x+30}" y="556" class="n">{n}</text>'
    for tam, dx in ((112, 30), (64, 162), (32, 246)):
        k = tam * .2; y = 610 + 112 - tam; q = x + dx
        b += p(f'M{q} {y+k}L{q+k} {y}H{q+tam}V{y+tam-k}L{q+tam-k} {y+tam}H{q}Z', '#2A3236' if l != 'C' else N)
        b += f'<svg x="{q}" y="{y}" width="{tam}" height="{tam}" viewBox="{crop}">{d}</svg>'
(OUT / 'propuestas.svg').write_text(b + '</svg>', encoding='utf-8')
