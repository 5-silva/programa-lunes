# Diseño v3: propuesta 2026-12 (decisiones del orquestador)

Fuentes de verdad: landing aprobada (commit `697b6f9`), benchmark tally.so + estándar Apple, propuesta `borrador-landing-lunes.pdf` (18 láminas, Canva) y las indicaciones de los fundadores del 2026-12-12. El PDF dice **qué** transmitir; este documento decide **cómo**.

## 1. Mapa propuesta → landing

| PDF | Sección | Acción |
|---|---|---|
| p1 | Hero | Corrección: CTA "Postularme"; nav fija en vidrio. Título intacto. |
| p2–4 | `#obesidad` (cerebro, 4 pasos) | Intacta en contenido y mecánica; solo hereda tokens nuevos. |
| p5 | `#metodo` | Corrección de copy (ver §5) y tokens. Estructura intacta. |
| p6 | `#bienvenida` → **Fase 0** | Se reemplaza: la lista de 6 pasos sale; entra el propósito de la fase. |
| p7–13 | `#etapas` → **Fases 1–5** | Se reemplaza: sale el templo y el riel; entra el camino de 48 semanas con las 12 semanas descritas, Fase 4 y Fase 5. |
| p14 | `#formato` | Se reemplaza: 6 formatos con icono propio, agrupados digital / humano. |
| p15 | `#herramientas` | Se reemplaza: 7 herramientas con icono propio. |
| p16 | `#iniciar` (cierre) | Corrección: "Bienvenida/o a Lunes." y CTA "Postularme". |
| p17 | `#dudas` | **Nueva**: formulario (vista previa, sin envío real). |
| p18 | `#equipo` | **Nueva**: fundadores con firma. |

Orden final dentro de `main`: hero, `#obesidad`, `#metodo`, `#bienvenida`, `#etapas`, `#formato`, `#herramientas`, `#iniciar`, `#dudas`, `#equipo`.

## 2. Paleta

Lienzo definido por los fundadores: `#F7FAFC`. Es un blanco con un 1–2 % de azul: se lee limpio y clínico sin la dureza del blanco puro, y da a los vidrios algo sobre qué refractar.

| Token | Valor | Rol y justificación |
|---|---|---|
| `--canvas` | `#F7FAFC` | Fondo de toda la página. |
| `--surface` | `#FFFFFF` | Superficies opacas (campos del formulario, tarjetas sin vidrio). Un escalón por encima del lienzo, como en iOS. |
| `--ink` | `#0F1729` | Texto principal, CTA primario, momento "más allá". Negro con tinta azul marino: conserva la autoridad del negro aprobado y se emparenta con el lienzo. 17:1 sobre lienzo. |
| `--ink-2` | `#4A5568` | Texto secundario y leads. 7.2:1. |
| `--ink-3` | `#5F6B7A` | Rótulos, códigos, metadatos. 5.2:1 sobre lienzo, 4.8:1 sobre vidrio: AA. Es el gris más claro permitido para texto. |
| `--hairline` | `rgba(15,23,41,.10)` | Separadores de 1 px. |
| `--alert` / `--alert-text` | `#FF3B30` / `#C4281F` | El **problema**: núcleos afectados del cerebro. Solo gráfico el primero; el segundo para texto (5.5:1). Rojo reservado: no aparece en ningún otro lugar para que no compita. |
| `--glp1` / `--glp1-text` | `#74B6FF` / `#0062CC` | El **mecanismo**: GLP-1, moléculas, núcleos tratados. Azul = confianza y ciencia; es la respuesta al rojo dentro de la misma escena. |

**Rampa de fases**: el camino de 48 semanas cuenta una progresión, así que los colores también avanzan de frío-neutro a cálido y de vuelta a profundo. Cada fase tiene una tinta para gráficos (nodo, trazo) y una variante para texto (≥ 4.5:1 sobre lienzo y vidrio). Las tintas claras llevan un anillo de 1 px en su variante de texto para cumplir 3:1 de contraste no textual (WCAG 1.4.11). Los numerales sobre el nodo van en `--ink` (≥ 4.2:1 en todas).

| Fase | Tinta | Texto | Por qué |
|---|---|---|---|
| F0 Bienvenida | `#94A3B8` | `#475569` | Pizarra: punto de partida neutro, sin carga. |
| F1 Arranca | `#2FBF71` | `#15784A` | Verde: inicio, salud, "adelante". |
| F2 Construye | `#FF8A3D` | `#B04A0C` | Ámbar: energía y trabajo activo. |
| F3 Mantiene | `#F2558F` | `#B0235F` | Rosa: cuidado y constancia; recoge el magenta de la propuesta sin volverlo color de marca. |
| F4 Refuerza | `#5B6CFF` | `#3A49D6` | Índigo: estabilidad, autonomía. |
| F5 Continúa | `#9A6BFF` | `#6A3BD6` | Violeta: maestría y continuidad. Sustituye al rojo de la propuesta porque el rojo ya significa "problema" en la escena del cerebro. |

Reglas: las tintas de fase solo viven dentro de `#bienvenida` y `#etapas` (y en el halo ambiental de esas secciones). El CTA es siempre `--ink`. Ningún texto usa una tinta clara.

## 3. Tipografía

Espécimen comparado (Garet Heavy en títulos, Inter 600 + Garet, Inter 700 + Garet con énfasis en Inter). Elegida la tercera vía con Inter 600:

- **Títulos, display, botones, rótulos de interfaz**: Inter 600 (tokens `--fs-display`, `--fs-h2`, `--fs-h2-md` ya aprobados). Es la voz aprobada; Garet Heavy rompía la ligereza y competía con el cerebro.
- **Texto de lectura** (leads, párrafos, listas, descripciones de semana, campos del formulario): **Garet Book**. Geométrica, cálida y amable para el ICP (30–55 años, motivado por salud): baja la sensación clínica sin perder seriedad. Cuerpo 17 px en escritorio y **≥ 16 px en móvil**; interlineado 1.55; nunca por debajo de 16 px en texto corrido.
- **Énfasis dentro del texto** (`strong`): Inter 600, no Garet Heavy (el salto 300 → 800 es demasiado brusco dentro de una frase).
- **Garet Heavy**: solo numerales de semana dentro de los nodos del camino (01–12, 13, 24, 25, 48). Le da identidad propia al camino.
- Inter sigue para rótulos pequeños (≥ 12 px; códigos, eyebrows) por su legibilidad a tamaño chico.

## 4. Liquid Glass (con medida)

Material: fondo blanco translúcido (`rgba(255,255,255,.55)`), `backdrop-filter: blur(20px) saturate(180%)`, borde de 1 px `rgba(255,255,255,.7)` con brillo interior superior (`inset 0 1px 0 rgba(255,255,255,.8)`) y sombra muy suave (`0 8px 32px -12px rgba(15,23,41,.18)`). Variante oscura sobre `--ink`: `rgba(15,23,41,.55)` con borde `rgba(255,255,255,.12)`.

Dónde se usa (y solo ahí):
1. **Barra de navegación** fija, en píldora flotante; cambia a variante oscura cuando está sobre el momento "Nosotros vamos más allá…".
2. **Navegador de fases** pegajoso dentro de `#etapas` (indica en qué fase vas).
3. **Pozos de icono** de Formato y Herramientas (cuadros redondeados detrás de cada icono).
4. **Tarjeta del formulario** `#dudas`.
5. **Botón secundario** (píldora de vidrio). El primario es sólido `--ink`.

Para que el vidrio se perciba, esas secciones llevan un **halo ambiental**: 2–3 manchas radiales muy difusas de las tintas de fase al 10–14 % de opacidad, fijas al fondo de la sección (`aria-hidden`, sin interacción). Nunca bajan el contraste del texto por debajo de AA.

Accesibilidad y rendimiento: `@supports not (backdrop-filter: blur(1px))` y `@media (prefers-reduced-transparency: reduce)` → el vidrio pasa a superficie opaca (`--surface` / `--ink`). Máximo de capas con `backdrop-filter` visibles a la vez: 4.

## 5. Copy (pulido; texto final)

Criterios: segunda persona, frases cortas, verbo primero, una idea por línea. `limites.md`: sin prometer kilos ni plazos, "terapia" reservada a psicología con cédula, sin "fuerza de voluntad" como explicación.

**Nav**: "Entrar" (antes "Regresar": ambiguo, se leía como "volver atrás") · "Postularme" (CTA primario; primera persona y sentido de acceso cuidado, coherente con un servicio premium).

**Hero**: intacto ("Es difícil bajar de peso" / "Programa creado para quienes están usando o van a iniciar medicamentos GLP-1" / "Entiende qué es necesario para hacerlo").

**Método** (corrección): "Un programa conductual que usa herramientas de la **psicología cognitivo-conductual**, la **formación de hábitos** y la **autodeterminación** para que **bajes de peso a largo plazo**." · "Nos especializamos en personas que usan GLP-1 porque los entendemos como una herramienta muy útil. Pero **el verdadero tratamiento lo decides tú**." (Cambio deliberado: "terapia cognitivo conductual" → "psicología cognitivo-conductual" por `limites.md` §2.)

**Fase 0 · Bienvenida**: eyebrow "Fase 0" · título "Bienvenida" · lead "Nos presentamos, ubicamos en dónde estás y empezamos a conocerte." · cuatro garantías (icono + título + una línea):
1. "Tamizaje de seguridad": "Revisamos que el programa sea seguro para ti antes de empezar."
2. "Tu línea base": "Medimos de dónde partes para ver tu avance real."
3. "Una ruta si algo se complica": "Sabes desde el día uno a quién acudir."
4. "Tu ritmo": "Tú eliges cuándo y cómo vives el programa."

**Etapas** (título de sección "Tu camino en Lunes"; subtítulo "48 semanas en cinco fases. Cada una te da más autonomía que la anterior."):
- Fase 1 · Arranca · Semanas 1–4
  - 01 "Entiende que es una **enfermedad** y encuentra tus **motivos** para cambiar."
  - 02 "Conoce tu **medicamento**: molestias, focos rojos y buena aplicación."
  - 03 "Aprende a **comer con poca hambre**: proteína primero."
  - 04 "**Muévete desde donde estás**, lee la báscula sin miedo y planea tu tratamiento con tu médico."
- Fase 2 · Construye · Semanas 5–8
  - 05 "Clasifica los alimentos por **densidad** y arma tu **plato**."
  - 06 "Distingue el **hambre del cuerpo** del **hambre emocional** con tu mapa de antojos."
  - 07 "**Planea, lee etiquetas** y arma tu despensa de la semana."
  - 08 "Disfruta **sin culpa** las fiestas y la mesa familiar, y sabe qué hacer después de un **tropiezo**."
- Fase 3 · Mantiene · Semanas 9–12
  - 09 "Entiende qué cambio de peso es esperable, por qué llega la **meseta** y cómo **soltar la meta de kilos**."
  - 10 "Registra tu **sueño** y tu **ánimo**, y descubre cómo mueven tus antojos."
  - 11 "Arma el plan de comidas y movimiento que **te guste y puedas sostener**."
  - 12 "Prepárate para los **días difíciles**, los cambios de tratamiento y lo que sigue."
- Fase 4 · Refuerza · Semanas 13–24: "Baja la intensidad y crece tu **autosuficiencia**. Con menos ayuda, construyes **tu propio sistema** para cuando la vida cambie: trabajo, horarios, enfermedad."
- Fase 5 · Continúa · Semanas 25–48: "Ya tienes tu sistema. **Mantienes tus herramientas**, accedes a **recursos de regreso rápido** y te hacemos **tamizajes de ánimo y conducta alimentaria** cada vez que cambia tu tratamiento." (Cambio deliberado: sale "ya lograste realmente bajar de peso" por `limites.md` §4: afirma un resultado.)

**Formato** (título "Cómo vives el programa"; dos grupos):
- "Todos los días, en tu teléfono": Microlecciones ("Diarias, semanales o de regreso rápido."), Videos ("Explicaciones breves para ver a tu ritmo."), Actividades ("Ejercicios prácticos para aplicar lo aprendido."), Asistentes virtuales ("Resuelven tus dudas del día a día.").
- "Personas, en los momentos clave": Coach humano ("Te acompaña en los momentos clave, supervisado por expertos."), Sesiones grupales ("Guiadas por tu coach, con personas en tu misma etapa.").

**Herramientas** (título "3. Herramientas"; subtítulo "Todo lo que registras, en un solo lugar."):
1. Alimentación e hidratación: "Tus macros y el agua del día."
2. Planificación de comidas: "Recetas, porciones y tu despensa semanal."
3. Registro de síntomas: "Cómo te sienta cada comida."
4. Movimiento diario: "Tus pasos, día con día."
5. Entrenamiento y actividad física: "Tu rutina de fuerza y todo lo que te mueve."
6. Seguimiento corporal: "Peso y composición corporal, en tendencia."
7. Bienestar integral: "Sueño, ánimo y calidad de vida."

**Cierre**: "Bienvenida/o a Lunes." · CTA "Postularme" · cita de Aristóteles y tesis intactas.

**Dudas** (`#dudas`): título "¿Qué te gustaría saber?" · lead "Escríbenos tu duda o lo que le agregarías a Lunes." · campos: "Tu mensaje" (área de texto), "Nombre", "WhatsApp", "Correo (opcional)" · casilla "Acepto el aviso de privacidad" · botón "Enviar". Al enviar (vista previa): validación nativa y mensaje en línea "Vista previa: el envío todavía no está activo." **Pendiente interno**: destino de los envíos y URL del aviso de privacidad (`TODO-FORM` en el HTML).

**Equipo** (`#equipo`): título "Detrás de Lunes" · tres firmas con nombre y rol: "Carlo Magno · Fundador · Médico", "Diego Silva · Cofundador · Ingeniero", "Maiko Espinoza · Cofundador".

## 6. Iconos

Los SVG de la propuesta orientan, no mandan: en la lámina 14 las etiquetas no coinciden con los iconos (el robot aparece como "Coach humano"). Se rediseña un juego propio y consistente: retícula de 24, trazo 1.75 px `currentColor`, extremos y uniones redondeados, sin rellenos, cada icono representa literalmente su etiqueta (Microlecciones = tarjeta de lección con líneas; Videos = botón de reproducir en pantalla; Actividades = lista con casillas; Asistentes virtuales = burbuja de chat con destello; Coach humano = persona con burbuja de diálogo; Sesiones grupales = tres personas; Alimentación e hidratación = plato y gota; Planificación de comidas = calendario con tazón; Registro de síntomas = libreta con pulso; Movimiento diario = huellas; Entrenamiento = mancuerna; Seguimiento corporal = gráfica de tendencia; Bienestar integral = luna y corazón). Sprite `<svg><symbol>` en línea, sin peticiones extra.

## 7. Criterios del Revisor (LÍMITES)

Escaneo < 5 s por sección; coherencia con la esencia aprobada y las secciones intactas; cuerpo ≥ 16 px en móvil; objetivos táctiles ≥ 44 px; contraste WCAG AA; espaciado del sistema y pixel-perfect en 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 y 844×390; cero solapes y cero scroll horizontal en móvil; nada del PDF copiado literal si se podía elevar.
