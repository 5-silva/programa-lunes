# Landing de Lunes

Sitio estático de una sola página que sigue el boceto `borrador-landing.pdf` (12 páginas). Abre con el titular "Es difícil bajar de peso". Sistema visual: Inter, negro sobre blanco, mucho aire; la tipografía es la protagonista y cada pantalla cuenta una sola idea. Jerarquía por tamaño y peso, líneas finas (hairlines) en lugar de marcos, sombras o fondos; ilustraciones a línea (cerebro, templo) y, como único acento dibujado, los subrayados a mano de Cuerpo / Nutrición / Ejercicio. Ningún texto por debajo de 12px.

Sin frameworks ni dependencias: HTML, CSS y JavaScript planos. Lighthouse (2026-12-05, servidor local): móvil 100 / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO).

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
| `styles.css` | Sistema visual: tokens en `:root` (color, tipografía, espacio, movimiento), tipografía base, secciones de contenido (cabecera centrada en `--w-text`, bloques en `--w-block`), las dos escenas, responsive y el modo flujo (`.is-flow` / `.no-js`). |
| `auditoria.md` | Auditoría previa a la versión final: intención de cada texto, decisiones de copy y de UI, registro del ciclo de revisión. |
| `main.js` | Cuatro cosas: aparición de secciones al entrar en pantalla, conversión del scroll en pasos (`data-step`) dentro de las escenas fijas, modo flujo por `data-flow` y el riel de etapas del templo. |
| `serve.js` | Servidor estático mínimo con gzip, solo para desarrollo local. |
| `assets/img/brain.svg` | Cerebro vectorial extraído del PDF del boceto. |
| `assets/img/temple.webp`, `temple-480.webp` | Templo (una sola imagen; las tres etapas del boceto son recortes de esta imagen). |
| `assets/img/underline-*.svg` | Subrayados a marcador de Cuerpo / Nutrición / Ejercicio. |
| `assets/fonts/` | Inter variable (latín), normal e itálica, servida desde aquí. |

### Mapa boceto → landing

| Páginas del boceto | Sección | Comportamiento |
|---|---|---|
| 1 | `hero` | Nav Regresar / Iniciar, titular "Es difícil bajar de peso", subtítulo y una invitación con flecha que lleva a la siguiente sección. |
| 2, 3, 4 | `#obesidad` (escena fija de 4 pasos) | El cerebro se queda fijo. Paso 1: "La obesidad es una condición médica real", las tres ideas en tipografía pura y el cerebro asomando por abajo. Paso 2: el cerebro sube; aparecen los puntos rojos, las líneas guía y las dos etiquetas (núcleo arcuato, núcleo del tracto solitario). Paso 3: el título cambia a los GLP-1, el acento pasa a azul y entran las moléculas. Paso 4: el escenario se apaga en negro y queda una sola frase al centro, "Nosotros vamos más allá…". |
| 5 | `#metodo` | Título, lead con negritas, nota en gris y los tres pilares con su subrayado a mano. |
| 6 | `#bienvenida` | Los seis pasos como lista numerada 01-06 (contador CSS), en dos columnas de tres en escritorio y una en móvil, con líneas finas entre filas. |
| 7, 8, 9 | `#etapas` (escena fija de 3 pasos) | Arriba, un riel con las tres etapas (ancho proporcional a su duración: 12, 12 y 24 semanas) que sigue al paso activo y lleva a cada paso al pulsarlo. El templo se construye con el scroll usando `clip-path` sobre una sola imagen: paso 1, la base (15,2 %) con las 12 semanas del primer bloque en sus tres fases (Arranca, Construye, Mantiene); paso 2, columnas (75,8 %); paso 3, frontón (100 %). |
| 10 | `#formato` | Rejilla tipográfica de 3 × 2 (2 columnas en tableta, 1 en móvil), cada ítem con una línea fina arriba. |
| 11 | `#herramientas` | Tres columnas: Nutrición, Ejercicio y Progreso (en tableta, dos columnas y Progreso ocupa las dos). |
| 12 | `#iniciar` | "Bienvenido a Lunes." (mismo tamaño que el titular del hero), botón Iniciar, la cita de Aristóteles y la tesis final. |

### Escenas fijas y modo flujo

Las escenas usan `position: sticky`; el alto de cada escena es `100svh + pasos × 70svh` (60svh en móvil; variable `--step-len`). Para hacer el scroll más corto o más largo, cambia `--step-len` en `styles.css`.

Cada escena declara en `data-flow` una media query; mientras se cumple, `main.js` le pone la clase `is-flow` y la escena deja de ser fija: todos sus pasos se leen apilados, en flujo normal (el cerebro a `(max-height: 560px)`, teléfono en horizontal; el templo a `(max-width: 760px), (max-height: 639px)`, móvil o poca altura; en el templo desaparece el riel y aparece una etiqueta de semanas sobre cada etapa). Sin JavaScript (`html.no-js`) todo se muestra en flujo. Una escena en flujo lleva el mismo aire que una sección: entre dos bloques consecutivos hay siempre un solo `--space-section`.

## Pendientes antes de publicar

- Enlaces `Iniciar` y `Regresar` apuntan a `#iniciar` (marcados con `TODO-URL` en `index.html`). Sustituir por la URL real de la app o del formulario.
- La ortografía del boceto se normalizó (acentos: están, Núcleo, ACTÚAN, utilidad, medicamentos, Sesiones, cómo, CONTINÚA, QUÉ; "ganas acceso a los recursos"; "Tamizaje (" → "Tamizaje"). En la versión final se pulió además la puntuación y se quitó la nota interna "(los minutos están por definir)". Todo está detallado, texto por texto, en `auditoria.md`. Si algún cambio no se quiere, revertirlo en `index.html`.
- Textos de salud: `06-reglas-y-limites/limites.md` reserva la palabra "terapia" a psicología con cédula. La página 5 del boceto dice "las herramientas de la terapia cognitivo conductual"; se dejó textual porque nombra la fuente de las herramientas, no una oferta de terapia. Validar con Carlo.

## Vista previa pública (para feedback)

Publicada en GitHub Pages (versión final del 2026-12-05), desde el repo público `5-silva/lunes-landing` (cuenta personal de Diego; solo contiene los archivos del sitio, sin README ni auditoría):

<https://5-silva.github.io/lunes-landing/>

Para volver a publicar tras un cambio: copiar `index.html`, `styles.css`, `main.js` y `assets/` a una copia local de ese repo (más un archivo vacío `.nojekyll`), hacer commit y `git push origin main`. Pages reconstruye solo en 1-2 minutos. Cuando exista dominio propio, publicar con una de las opciones de abajo y retirar este repo de vista previa.

## Publicar

Es una carpeta estática: cualquier hosting sirve.

**Netlify o Vercel (más simple).** Arrastra la carpeta `landing/` al panel (Netlify Drop) o conecta el repo y pon `landing` como directorio raíz, sin comando de build. Ambos sirven con HTTPS, HTTP/2 y compresión automática.

**GitHub Pages.** En el repo: Settings → Pages → Source "GitHub Actions" y añade un workflow que publique `landing/` (acción `actions/upload-pages-artifact` con `path: landing`, seguida de `actions/deploy-pages`). Como el repo es privado, GitHub Pages requiere un plan de pago; con Netlify o Vercel el sitio puede ser público aunque el repo sea privado.

**Dominio propio.** Añade el dominio en el panel del hosting y crea el registro CNAME que te indique. `serve.js` no se usa en producción.
