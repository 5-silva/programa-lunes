# Landing de Lunes

Sitio estático de una sola página (versión v3, 2026-12). Sigue la propuesta `borrador-landing-lunes.pdf` (18 láminas); las decisiones de diseño están en `diseno-v3.md`. Abre con el titular "Es difícil bajar de peso".

Sistema visual:

- **Tipografía**: Inter 600 en títulos, botones y rótulos; Garet Book en el texto de lectura (17px en escritorio, nunca menos de 16px en móvil); Garet Heavy solo en los numerales de semana del camino. El énfasis dentro del texto va en Inter 600.
- **Paleta**: lienzo `#F7FAFC`, tinta `#0F1729` y dos grises de texto. Rojo solo para el problema (núcleos afectados del cerebro) y azul para el mecanismo (GLP-1). Una rampa de seis tintas, una por fase (pizarra, verde, ámbar, rosa, índigo, violeta), vive solo en Fase 0 y en "Tu camino en Lunes". El CTA es siempre tinta.
- **Liquid Glass con medida**: nav, mapa de fases, pozos de icono, tarjeta del formulario y botón secundario. Como máximo 4 capas con desenfoque a la vez (los pozos llevan el material sin desenfoque); con `prefers-reduced-transparency` o sin `backdrop-filter`, superficie opaca. Halos ambientales muy difusos detrás de las secciones con vidrio.
- Iconos propios en un sprite `<svg><symbol>` en línea (retícula de 24, trazo 1.75px, sin rellenos). Ningún texto por debajo de 12px.

Sin frameworks ni dependencias: HTML, CSS y JavaScript planos. Lighthouse (2026-12-12, servidor local): móvil 99 / 100 / 100 / 100 y escritorio 100 / 100 / 100 / 100 (rendimiento, accesibilidad, buenas prácticas, SEO).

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
| `index.html` | Todo el contenido, en el orden de la propuesta. Cada comentario `<!-- Página N -->` marca a qué lámina corresponde. Al inicio del `<body>`, el sprite de iconos. |
| `styles.css` | Sistema visual: tokens en `:root` (color, rampa de fases, vidrio, tipografía, espacio, movimiento), utilidades `.glass` y halo, botones, secciones, la escena del cerebro, responsive y el modo flujo (`.is-flow` / `.no-js`). |
| `main.js` | Aparición de secciones al entrar en pantalla, pasos de la escena fija del cerebro (`data-step`), modo flujo por `data-flow`, nav oscura sobre "Nosotros vamos más allá…", fase visible en el mapa de "Tu camino en Lunes" y el aviso de vista previa del formulario. |
| `diseno-v3.md` | Especificación v3: mapa propuesta → landing, paleta, tipografía, vidrio, copy final e iconos. |
| `auditoria.md` | Auditoría de la versión anterior: intención de cada texto y decisiones de copy y UI. |
| `serve.js` | Servidor estático mínimo con gzip, solo para desarrollo local. |
| `assets/img/brain.svg` | Cerebro vectorial extraído del boceto. |
| `assets/img/underline-*.svg` | Subrayados a marcador de Cuerpo / Nutrición / Ejercicio. |
| `assets/img/firmas/` | Firmas de los fundadores (SVG optimizados, viewBox recortado al trazo, color tinta). |
| `assets/fonts/` | Inter variable (latín, normal e itálica), Garet Book y Garet Heavy, servidas desde aquí. |

### Mapa propuesta → landing

| Láminas | Sección | Comportamiento |
|---|---|---|
| — | nav | Píldora de vidrio fija arriba con la marca, "Entrar" (secundario) y "Postularme" (primario). Pasa a vidrio oscuro sobre "Nosotros vamos más allá…". |
| 1 | `hero` | Titular "Es difícil bajar de peso", subtítulo y una invitación con flecha a la siguiente sección. |
| 2, 3, 4 | `#obesidad` (escena fija de 4 pasos) | El cerebro se queda fijo. Paso 1: "La obesidad es una condición médica real" y las tres ideas. Paso 2: puntos rojos, líneas guía y las dos etiquetas (núcleo arcuato, núcleo del tracto solitario). Paso 3: el título pasa a los GLP-1, el acento a azul y entran las moléculas. Paso 4: el escenario se apaga y queda "Nosotros vamos más allá…". Con poca altura (teléfono en horizontal), la escena se lee en flujo. |
| 5 | `#metodo` | "El Método Lunes": lead, nota y los tres pilares con su subrayado a mano. |
| 6 | `#bienvenida` | Fase 0 · Bienvenida: propósito de la fase y cuatro garantías (tamizaje de seguridad, línea base, una ruta si algo se complica, tu ritmo), cada una con icono en pozo de vidrio. 4 / 2 / 1 columnas. |
| 7-13 | `#etapas` | "Tu camino en Lunes": mapa pegajoso de 48 semanas (segmentos proporcionales; marca la fase visible y lleva a cada una) y las Fases 1-5. Fases 1-3 (Arranca, Construye, Mantiene): las 12 semanas descritas como un camino de nodos que cambia de color. Fase 4 (Refuerza, semanas 13-24): una ola que se calma. Fase 5 (Continúa, semanas 25-48): una escalera ascendente. |
| 14 | `#formato` | "Cómo vives el programa": seis formatos con icono propio en dos grupos, "Todos los días, en tu teléfono" (Microlecciones, Videos, Actividades, Asistentes virtuales; 4 / 2 / 1 columnas) y "Personas, en los momentos clave" (Coach humano, Sesiones grupales; 2 / 2 / 1). |
| 15 | `#herramientas` | "3. Herramientas": las siete herramientas con icono propio, en el orden de sus dominios (alimentación, movimiento, progreso). 4 / 2 / 1 columnas. |
| 16 | `#iniciar` | "Bienvenida/o a Lunes.", botón "Postularme", la cita de Aristóteles y la tesis final. |
| 17 | `#dudas` | "¿Qué te gustaría saber?": formulario en una tarjeta de vidrio (mensaje, nombre, WhatsApp, correo opcional y aceptación del aviso de privacidad). **Vista previa sin envío**: validación nativa; un envío válido no sale de la página, conserva los datos y muestra "Vista previa: el envío todavía no está activo." |
| 18 | `#equipo` | "Detrás de Lunes": las firmas de los tres fundadores con nombre y rol. Cierra la página. |

### Escena fija y modo flujo

La escena del cerebro usa `position: sticky`; su alto es `100svh + pasos × 70svh` (60svh en móvil; variable `--step-len`). Para hacer el scroll más corto o más largo, cambia `--step-len` en `styles.css`. Declara en `data-flow` una media query (`(max-height: 560px)`); mientras se cumple, `main.js` le pone la clase `is-flow` y todos sus pasos se leen apilados. Sin JavaScript (`html.no-js`) todo se muestra en flujo.

## Pendientes antes de publicar

- "Entrar", "Postularme" (nav) y "Postularme" (cierre) apuntan a `#iniciar` (marcados con `TODO-URL` en `index.html`). Sustituir por la URL real de la app y del formulario de postulación.
- Formulario de `#dudas` (marcado con `TODO-FORM`): definir el destino de los envíos y la URL del aviso de privacidad (hoy el enlace va a `#`).
- Textos de salud: `06-reglas-y-limites/limites.md` reserva "terapia" a psicología con cédula; por eso el Método dice "psicología cognitivo-conductual" y la Fase 5 no afirma resultados. Validar con Carlo.

## Vista previa pública (para feedback)

Publicada en GitHub Pages (v3, propuesta de Canva, 2026-12-12), desde el repo público `5-silva/lunes-landing` (cuenta personal de Diego; solo contiene los archivos del sitio, sin README ni auditoría):

<https://5-silva.github.io/lunes-landing/>

Para volver a publicar tras un cambio: copiar `index.html`, `styles.css`, `main.js` y `assets/` a una copia local de ese repo (más un archivo vacío `.nojekyll`), hacer commit y `git push origin main`. Pages reconstruye solo en 1-2 minutos. Cuando exista dominio propio, publicar con una de las opciones de abajo y retirar este repo de vista previa.

## Publicar

Es una carpeta estática: cualquier hosting sirve.

**Netlify o Vercel (más simple).** Arrastra la carpeta `landing/` al panel (Netlify Drop) o conecta el repo y pon `landing` como directorio raíz, sin comando de build. Ambos sirven con HTTPS, HTTP/2 y compresión automática.

**GitHub Pages.** En el repo: Settings → Pages → Source "GitHub Actions" y añade un workflow que publique `landing/` (acción `actions/upload-pages-artifact` con `path: landing`, seguida de `actions/deploy-pages`). Como el repo es privado, GitHub Pages requiere un plan de pago; con Netlify o Vercel el sitio puede ser público aunque el repo sea privado.

**Dominio propio.** Añade el dominio en el panel del hosting y crea el registro CNAME que te indique. `serve.js` no se usa en producción.
