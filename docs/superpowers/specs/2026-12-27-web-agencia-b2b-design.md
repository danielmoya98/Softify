# Web de Softify: agencia B2B

**Para qué:** que una empresa entienda en segundos que Softify construye software serio y pida una cotización.

**Decidido con el dueño de la marca (27-dic-2026)**
- Agencia B2B premium. Los juegos se muestran como prueba de oficio («también hacemos juegos»), sin insistir en Sucre.
- Caso principal: la plataforma del colegio, con capturas reales y datos ficticios.
- Animación potente y fluida. Sin 3D en vivo.
- Se mantiene la marca del manual v1.0.

**Idea de movimiento: las ventanas encendidas.** El píxel de la marca es una ventana con luz en la noche. El fondo del inicio se enciende al paso del cursor, el titular prende letra por letra, las pantallas entran como ventanas y el dino cierra la página a oscuras, despierto.

**Secciones:** inicio, pantalla que crece, frase, caso (cuatro escenas con el scroll), servicios (tarjetas que se apilan), Labs (parallax por capas), proceso y fundador, redes, cierre. Página aparte: `/labs`.

**Reglas técnicas:** scroll nativo; `position: sticky` en lugar de fijar con JS; solo se animan `transform`, `opacity` y `clip-path`; el canvas se detiene fuera de pantalla; con «reducir movimiento» o sin JS todo se lee como lista normal; en celular no hay escenas fijas.

**Opciones descartadas:** 3D en vivo (lento) y scroll simulado por JS (se siente pesado en equipos modestos).
