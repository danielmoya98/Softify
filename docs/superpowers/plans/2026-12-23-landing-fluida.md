# Landing fluida: plan

**Spec:** `docs/superpowers/specs/2026-12-23-landing-fluida-design.md`. Se ejecuta en esta sesión.

1. Imágenes: render `hero` (laptop con panel de ejemplo) y `kit`, `simbolo` a WebP en `src/assets/img/`. Pasa si cada una pesa menos de 200 KB.
2. Base: quitar `escena.ts`, `Escena.astro` y Lenis; `motion.ts` sin scroll artificial; fondo de luz y píxeles en CSS (`.haces`, `.pixeles`).
3. Secciones: `Hero`, `Perdida`, `Services` (incluye la demo, `#pruebalo`), `Process`, `Proyecto` (carrusel), `Precios`, `CTA`.
4. Verificación: recorrido de 9 s a 1920×1080 con menos cuadros lentos que la versión 3D sin lienzo (4); alto total ≤ 10 pantallas; menú, demo, carrusel y cotizador funcionan; 390 px sin desborde; `astro check` y `build` limpios.
