// src/scripts/motion.ts
// Sistema de movimiento compartido. Todo se declara en el HTML con data-atributos:
//   data-lines      → titular con <span class="line"><span>…</span></span>: sube línea por línea
//   data-titulo     → titular normal: se parte en líneas y sube tras una máscara
//   data-texto      → párrafo que se enciende palabra por palabra con el scroll
//   data-count      → cifra que cuenta desde cero (conserva el formato es)
//   data-reveal     → bloque que entra con un desplazamiento corto
//   data-clip       → imagen que se descubre con clip-path
//   data-speed="0.2"→ parallax vertical (positivo = más lento que el scroll)
//   data-tilt       → inclinación 3D siguiendo el mouse (solo con puntero fino)
//   data-magnetic   → botón que sigue levemente al cursor
// Con "reducir movimiento" no se anima nada y todo queda visible.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText);

declare global {
    interface Window { softifyLenis?: Lenis }
}

export const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const hasFinePointer = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

let lenisStarted = false;

function startLenis() {
    if (lenisStarted || prefersReducedMotion()) return;
    lenisStarted = true;

    const lenis = new Lenis({
        lerp: 0.09,
        prevent: (node) => !!node.closest?.('[data-lenis-prevent]'),
    });
    window.softifyLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    // Enlaces a secciones: los maneja solo Lenis. preventDefault en captura evita que el router
    // de Astro haga además el salto nativo, que cancelaría el desplazamiento suave.
    document.addEventListener('click', (e) => {
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="#"]');
        if (!a || !a.hash || a.target === '_blank' || a.origin !== location.origin || a.pathname !== location.pathname) return;
        const destino = document.getElementById(decodeURIComponent(a.hash.slice(1)));
        if (!destino) return;
        e.preventDefault();
        history.replaceState(history.state, '', a.hash);
        // Con el menú móvil abierto se espera a que se cierre: lenis.start() cancela lo que esté en curso
        const ir = () => lenis.scrollTo(destino, {
            offset: destino.id === 'inicio' ? 0 : -72, force: true, duration: 1.8,
            easing: (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2),
            onComplete: () => { destino.tabIndex = -1; destino.focus({ preventScroll: true }); },
        });
        if (document.body.classList.contains('menu-open')) setTimeout(ir, 60); else ir();
    }, { capture: true });
}

export function initMotion(scope: ParentNode = document) {
    startLenis();

    if (prefersReducedMotion()) {
        document.documentElement.classList.add('reduce-motion');
        return () => {};
    }

    const ctx = gsap.context(() => {
        // Titulares por líneas
        scope.querySelectorAll<HTMLElement>('[data-lines]').forEach((el) => {
            if (el.hasAttribute('data-lines-manual')) return;
            const inner = el.querySelectorAll('.line > span');
            gsap.from(inner, {
                yPercent: 110,
                rotate: 2,
                duration: 1.1,
                ease: 'expo.out',
                stagger: 0.08,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
        });

        // Titulares partidos en líneas (autoSplit recalcula al cargar fuentes o cambiar el ancho)
        scope.querySelectorAll<HTMLElement>('[data-titulo]').forEach((el) => {
            SplitText.create(el, {
                type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'st-linea',
                onSplit: (self) => gsap.from(self.lines, {
                    yPercent: 110, duration: 1.2, ease: 'expo.out', stagger: 0.09,
                    scrollTrigger: { trigger: el, start: 'top 86%', once: true },
                }),
            });
        });

        // Párrafos que se encienden con el scroll
        scope.querySelectorAll<HTMLElement>('[data-texto]').forEach((el) => {
            SplitText.create(el, {
                type: 'words', autoSplit: true,
                onSplit: (self) => gsap.fromTo(self.words, { opacity: 0.18 }, {
                    opacity: 1, stagger: 0.1, ease: 'none',
                    scrollTrigger: { trigger: el, start: 'top 82%', end: 'top 38%', scrub: 0.6 },
                }),
            });
        });

        // Cifras
        scope.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
            const fin = Number(el.dataset.count);
            const o = { v: 0 };
            const pinta = () => { el.textContent = Math.round(o.v).toLocaleString('de-DE'); };
            gsap.to(o, { v: fin, duration: 1.8, ease: 'power3.out', onUpdate: pinta, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
        });

        // Bloques
        ScrollTrigger.batch(scope.querySelectorAll<HTMLElement>('[data-reveal]'), {
            start: 'top 90%',
            once: true,
            onEnter: (batch) =>
                gsap.from(batch, {
                    y: 48,
                    opacity: 0,
                    duration: 1,
                    ease: 'expo.out',
                    stagger: 0.09,
                    clearProps: 'transform,opacity',
                }),
        });

        // Imágenes con clip-path
        scope.querySelectorAll<HTMLElement>('[data-clip]').forEach((el) => {
            const img = el.querySelector('img');
            const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
            tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' });
            if (img) tl.from(img, { scale: 1.35, duration: 1.6, ease: 'expo.out' }, 0.15);
        });

        // Parallax
        scope.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
            const speed = parseFloat(el.dataset.speed || '0');
            const mobileFactor = window.innerWidth < 768 ? 0.5 : 1;
            gsap.fromTo(el,
                { yPercent: -speed * 50 * mobileFactor },
                {
                    yPercent: speed * 50 * mobileFactor,
                    ease: 'none',
                    scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
                });
        });
    }, scope as Element);

    // Interacciones de puntero (fuera del contexto para limpiar a mano)
    const cleanups: Array<() => void> = [];

    if (hasFinePointer()) {
        scope.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
            const max = parseFloat(el.dataset.tilt || '8');
            const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
            const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
            gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' });
            const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width - 0.5;
                const py = (e.clientY - r.top) / r.height - 0.5;
                ry(px * max * 2);
                rx(-py * max * 2);
            };
            const leave = () => { rx(0); ry(0); };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
                el.removeEventListener('pointermove', move);
                el.removeEventListener('pointerleave', leave);
            });
        });

        scope.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
            const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
            const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
            const move = (e: PointerEvent) => {
                const r = el.getBoundingClientRect();
                x((e.clientX - r.left - r.width / 2) * 0.25);
                y((e.clientY - r.top - r.height / 2) * 0.35);
            };
            const leave = () => { x(0); y(0); };
            el.addEventListener('pointermove', move);
            el.addEventListener('pointerleave', leave);
            cleanups.push(() => {
                el.removeEventListener('pointermove', move);
                el.removeEventListener('pointerleave', leave);
            });
        });
    }

    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
        ctx.revert();
        cleanups.forEach((fn) => fn());
    };
}

export { gsap, ScrollTrigger };
