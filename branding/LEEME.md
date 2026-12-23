# Identidad de Softify, v1.0

Empieza por [`05-brandbook/Softify-Manual-de-Marca.pdf`](05-brandbook/Softify-Manual-de-Marca.pdf).

| Carpeta | Contenido |
|---|---|
| `01-estrategia` | Posicionamiento, voz, cliente ideal y servicios |
| `02-logo` | `svg/` y `png/`: horizontal, vertical, símbolo, logotipo, con eslogan, icono de app, favicon, sello, construcción |
| `03-sistema-de-diseno` | `index.html` (guía viva), `tokens.css`, `tokens.json`, `tailwind-theme.css`, `componentes.css`, iconos y patrones |
| `04-tipografia` | Softify Display (propia), Archivo y Cascadia Mono (licencia OFL) |
| `05-brandbook` | Manual en PDF |
| `06-mockups` | `renders/` 3D, `piezas/` planas y concepto de landing |
| `_fuente` | Scripts que lo generan todo |

## Qué logo usar
- Fondo oscuro: `color`. Fondo claro o Voltio: `negro`. Foto o una sola tinta: `blanco` o `negro`.
- Nunca `color` sobre fondo claro: Voltio no contrasta con blanco (1,1:1).

## Regenerar
Desde `_fuente`: `python generar_logo.py`, `python generar_fuente.py`, `python piezas/gen.py`, `bash render.sh 100 32 simbolo`, `bash pdf.sh`.
Requiere Python con fontTools, Chrome y Blender 5.3.
