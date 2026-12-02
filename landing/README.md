# Landing de Lunes

Sitio estático de una sola página, fiel al boceto `borrador-landing.pdf` (12 páginas) y con el estilo visual de tally.so: Inter, negro sobre blanco, mucho aire, ilustraciones a línea y acentos a marcador.

Sin frameworks ni dependencias: HTML, CSS y JavaScript planos. Lighthouse (2026-12-02, servidor local): móvil 96 / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO).

## Correr en local

Requiere Node 18 o superior.

```bash
cd landing
npm start
```

Abre <http://localhost:5173>. Alternativa sin Node: `py -m http.server 5173` dentro de `landing/`.

## Cómo está construido

| Archivo | Qué hace |
|---|---|
| `index.html` | Todo el contenido, en el orden del boceto. Cada comentario `<!-- Página N -->` marca a qué página corresponde. |
| `styles.css` | Sistema visual: tokens en `:root` (color, tipografía, espacio, forma, movimiento), componentes `panel` y `tile`, escenas, responsive. |
| `auditoria.md` | Auditoría previa a la versión final: intención de cada texto, decisiones de copy y de UI, registro del ciclo de revisión. |
| `main.js` | Dos cosas: aparición de secciones al entrar en pantalla y conversión del scroll en pasos (`data-step`) dentro de las escenas fijas. |
| `serve.js` | Servidor estático mínimo con gzip, solo para desarrollo local. |
| `assets/img/brain.svg` | Cerebro vectorial extraído del PDF del boceto. |
| `assets/img/temple.webp`, `temple-480.webp` | Templo (una sola imagen; las tres etapas del boceto son recortes de esta imagen). |
| `assets/img/underline-*.svg` | Subrayados a marcador de Cuerpo / Nutrición / Ejercicio. |
| `assets/fonts/` | Inter variable (latín), normal e itálica, servida desde aquí. |

### Mapa boceto → landing

| Páginas del boceto | Sección | Comportamiento |
|---|---|---|
| 1 | `hero` | Nav INICIAR / REGRESAR, titular, subtítulo y flecha que lleva a la siguiente sección. |
| 2, 3, 4 | `#obesidad` (escena fija de 3 pasos) | El cerebro se queda fijo. Paso 1: tarjetas grises y cerebro asomando abajo a la izquierda. Paso 2: el cerebro sube, aparecen puntos rojos, líneas guía y etiquetas. Paso 3: el título cambia, las etiquetas pasan a azul, aparecen las moléculas GLP-1 y "Nosotros vamos más allá...". |
| 5 | `#metodo` | Texto con negritas y los tres pilares subrayados. |
| 6 | `#bienvenida` | Lista numerada 1-6. |
| 7, 8, 9 | `#etapas` (escena fija de 3 pasos) | El templo se construye con el scroll: base con las 12 semanas (S07-S12 arriba, S01-S06 abajo) → columnas → frontón. Se usa `clip-path` sobre una sola imagen, con los mismos cortes del boceto (15 %, 76 %, 100 %). |
| 10 | `#formato` | Viñetas. |
| 11 | `#herramientas` | Nutrición, Ejercicio y Progreso. |
| 12 | `#iniciar` | "Bienvenido a Lunes.", botón INICIAR y la cita de Aristóteles. |

Las escenas fijas usan `position: sticky`; el alto de cada escena es `100svh + pasos × 80svh` (variable `--step-len`). Para hacer el scroll más corto o más largo, cambia `--step-len` en `styles.css`.

## Pendientes antes de publicar

- Enlaces `INICIAR` y `REGRESAR` apuntan a `#iniciar` (marcados con `TODO-URL` en `index.html`). Sustituir por la URL real de la app o del formulario.
- La ortografía del boceto se normalizó (acentos: están, Núcleo, ACTÚAN, utilidad, medicamentos, Sesiones, cómo, CONTINÚA, QUÉ; "ganas acceso a los recursos"; "Tamizaje (" → "Tamizaje"). En la versión final se pulió además la puntuación y se quitó la nota interna "(los minutos están por definir)". Todo está detallado, texto por texto, en `auditoria.md`. Si algún cambio no se quiere, revertirlo en `index.html`.
- Textos de salud: `06-reglas-y-limites/limites.md` reserva la palabra "terapia" a psicología con cédula. La página 5 del boceto dice "las herramientas de la terapia cognitivo conductual"; se dejó textual porque nombra la fuente de las herramientas, no una oferta de terapia. Validar con Carlo.

## Vista previa pública (para feedback)

Publicada el 2026-12-02 en GitHub Pages, desde el repo público `5-silva/lunes-landing` (cuenta personal de Diego; solo contiene los archivos del sitio, sin README ni auditoría):

<https://5-silva.github.io/lunes-landing/>

Para volver a publicar tras un cambio: copiar `index.html`, `styles.css`, `main.js` y `assets/` a una copia local de ese repo (más un archivo vacío `.nojekyll`), hacer commit y `git push origin main`. Pages reconstruye solo en 1-2 minutos. Cuando exista dominio propio, publicar con una de las opciones de abajo y retirar este repo de vista previa.

## Publicar

Es una carpeta estática: cualquier hosting sirve.

**Netlify o Vercel (más simple).** Arrastra la carpeta `landing/` al panel (Netlify Drop) o conecta el repo y pon `landing` como directorio raíz, sin comando de build. Ambos sirven con HTTPS, HTTP/2 y compresión automática.

**GitHub Pages.** En el repo: Settings → Pages → Source "GitHub Actions" y añade un workflow que publique `landing/` (acción `actions/upload-pages-artifact` con `path: landing`, seguida de `actions/deploy-pages`). Como el repo es privado, GitHub Pages requiere un plan de pago; con Netlify o Vercel el sitio puede ser público aunque el repo sea privado.

**Dominio propio.** Añade el dominio en el panel del hosting y crea el registro CNAME que te indique. `serve.js` no se usa en producción.
