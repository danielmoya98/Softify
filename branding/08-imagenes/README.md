# Tratamiento de imágenes

Ninguna imagen entra a la web tal como llega. Cada una pasa por `tratamiento.py`:

| Modo | Para qué | Resultado |
|---|---|---|
| `pantalla` | Capturas de sistemas y apps | Tema oscuro, acentos lima; siempre dentro de un mockup |
| `duo` | Fotos de personas y portadas de reels | Tono tinta y lima |
| `grado` | Juegos y lugares | Conserva el color, más sobrio |

Cada modo tiene su versión de día (`pantalla_dia`, `duo_dia`, `grado_dia`). El archivo se llama igual y termina en `-dia`; `src/components/ui/Tema.astro` muestra una u otra según el tema.

Mockups: `src/components/ui/Laptop.astro` y `src/components/ui/Telefono.astro` (con `horizontal`).
`originales/` guarda las capturas sin tratar.

## Fotos de terceros

Están en `src/assets/marca/real-*.webp`, con licencia CC BY-SA 4.0. Hay que nombrar a quien las tomó, enlazar la licencia y decir que se modificaron; las versiones modificadas conservan la misma licencia.

- Gobernación: Parallelepiped09, `Ex Palacio Nacional en Sucre, Bolivia.jpg`, Wikimedia Commons
- Catedral: Maria Cristina Tajima, `Catedral (plaza principal Sucre ).jpg`, Wikimedia Commons
- Cementerio General: PatriciaDueriM, `Cementerio General de Sucre 0086.jpg`, Wikimedia Commons
