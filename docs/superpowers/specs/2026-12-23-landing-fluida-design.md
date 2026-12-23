# Landing fluida: diseño aprobado (23-12-2026)

**Para qué:** que un comercio boliviano sienta «agencia seria» en los primeros segundos, sin esperar animaciones. La versión con 3D en vivo se sentía lenta (17 cuadros lentos por recorrido frente a 4 sin él, 18 pantallas de alto).

**Referencias:** estructura de Techneo (Dribbble 26219375); atmósfera de 402 studio (Behance 258872437). Marca: `branding/`.

**Enfoques:** (A) optimizar el 3D en vivo: sigue costando GPU y no cambia la estructura. (B) **Elegido:** renders como imagen, luz en CSS y scroll nativo. (C) video de fondo: pesa en datos móviles.

**Secciones:** hero centrado con haces de luz e imagen grande · lo que se pierde (tres horas) · cuatro servicios alrededor de un teléfono con la demo real del bot · proceso con imagen y cinta de capacidades · carrusel de proyectos con Biblioverso primero · precios y preguntas · cierre.

**Límites:** sin estrellas, cifras de clientes, logos ajenos ni testimonios inventados; las demos siempre dicen «Demo»; precios sin definir muestran «Según alcance»; chaflanes en vez de esquinas redondas; todo visible con «reducir movimiento».

**Fluidez:** scroll nativo, nada fijado al scroll, animar solo `transform` y `opacity`, sin `backdrop-filter`, 9 a 10 pantallas de alto en escritorio.
