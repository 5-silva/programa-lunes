# Comprensión del encargo (segunda corrida)

Estado: `listo para revisión de Carlo` · Fecha: 2026-12-01 · Autor: orquestador (Fable)

Este archivo se escribió **antes de construir o corregir nada** en esta corrida. Dice qué hay que entregar, cuándo está terminado, qué fuentes mandan, qué conflictos hay entre ellas y qué dudas quedan para Carlo. También registra el hallazgo que cambia el plan: el repositorio ya traía una primera versión completa de los entregables en una rama sin fusionar.

---

## 1. Qué hay que entregar (alcance)

Fuente: `00-empieza-aqui/encargo.md`.

**En una frase:** el programa conductual de Lunes, lo que una persona en tratamiento de obesidad con GLP-1 en México vive semana a semana y lección a lección para entender su enfermedad, construir hábitos de alimentación y movimiento y sostener su tratamiento.

**Sí entra:** contenido y lógica del programa, en nueve entregables guardados en `07-trabajo/`:

| # | Entregable | Archivo en `07-trabajo/` |
|---|---|---|
| E1 | Mapa del programa: objetivos medibles (de la lista de Carlo), fases, duración, ritmo, técnica conductual y evidencia de cada objetivo | `01-mapa-del-programa.md` |
| E2 | Currículo: módulos y semanas con propósito, habilidades y prueba de dominio (teach-back o práctica) | `02-curriculo.md` |
| E3 | Lecciones: guion de cada lección (tarjetas cortas, una idea por tarjeta, quiz que no castiga, acción fuera de la app, cierre); primero las 2 primeras semanas completas | `03-lecciones/` |
| E4 | Motor de hábitos: acciones diarias y semanales, registro mínimo, reglas de progresión, días perdidos sin castigo, plan de recaída | `04-motor-de-habitos.md` |
| E5 | Acompañamiento humano: qué hace el coach cada semana, guiones estilo entrevista motivacional, reenganche, cuándo escala a nutrióloga, psicóloga o médico | `05-acompanamiento-humano.md` |
| E6 | Seguridad clínica: tamizaje de entrada, respuestas que derivan, focos rojos del medicamento y qué se le dice a la persona, protocolo de crisis | `06-seguridad-clinica.md` |
| E7 | Nutrición y movimiento dentro del método: plan base, comida mexicana, adaptaciones con GLP-1, todo "para revisión de nutrióloga con cédula" | `07-nutricion-y-movimiento.md` |
| E8 | Evaluación: qué se mide, cuándo y con qué umbrales | `08-evaluacion.md` |
| E9 | Registro de decisiones y preguntas abiertas para Carlo | `09-decisiones-para-carlo.md` + `preguntas-y-decisiones.md` |

**No entra (todavía):** app, web, bot o cualquier código de producto; precios; marketing; contenido para redes.

**Cómo se trabaja con Carlo:** español normal, resúmenes cortos de qué se hizo y qué debe decidir; en decisiones de diseño importantes, 2–3 opciones con recomendación en lugar de elegir en silencio (`encargo.md`, "Cómo trabajar con Carlo"; `CLAUDE.md`).

## 2. Criterio de "terminado"

Un entregable está terminado cuando cumple los siete criterios de `encargo.md` y las reglas de `CLAUDE.md`:

| # | Criterio | Cómo se comprueba en esta corrida |
|---|---|---|
| T1 | Cada afirmación clínica o de efectividad cita una fuente del repo (o externa verificable) con su nivel de confianza; sin fuente → **s/d** | Auditoría mecánica de todas las citas `[ID · tipo]` contra `indice.tsv`, la matriz de Noom (N01–N50) y las herramientas Macklin (H1–H14); lectura del revisor para afirmaciones sin cita |
| T2 | Respeta todo `06-reglas-y-limites/limites.md` | Lista de control del revisor (dosis, marcas, kilos, "terapia", rutas a persona, privacidad, propiedad intelectual, honestidad) |
| T3 | Español de México, claro, frases cortas, sin jerga; los nombres de técnicas se pueden enseñar, explicados | Lectura del revisor; búsqueda de palabras prohibidas |
| T4 | Ejemplos mexicanos reales (tortilla, frijoles, nopales, pan dulce, comidas familiares de fin de semana, "sírvete más") | Lectura del revisor por lección |
| T5 | Nada copiado de Noom: solo arquitectura, nunca textos, ilustraciones, colores ni marcas | Cotejo contra `04-benchmark-noom/` (textos, botones, nombres de ejercicios, semáforo verde/amarillo/naranja) |
| T6 | Lo propuesto se distingue de lo decidido (`00-empieza-aqui/decisiones.md`) | Encabezado "todo es propuesta salvo lo confirmado" y sección de decisiones en cada archivo |
| T7 | Contenido clínico y nutricional marcado "pendiente de revisión profesional" hasta que lo apruebe una persona con cédula | Marca en el estado de cada archivo y en cada lección |
| T8 | (`CLAUDE.md`) Cada archivo empieza con su estado; commits pequeños en español; cada entregable cierra con qué se hizo, qué se decidió y qué debe decidir Carlo | Revisión del orquestador antes de cada commit |

El programa completo está terminado cuando los nueve entregables cumplen T1–T8, son coherentes entre sí (mismos nombres, mismas reglas, mismo calendario) y cubren todo lo que la persona "va a poder hacer" según las notas de Carlo del 19-nov.

## 3. Qué fuentes mandan y en qué orden

Orden de precedencia cuando dos fuentes chocan (instrucción de esta corrida; coincide con `README.md` y `CLAUDE.md`):

1. `06-reglas-y-limites/limites.md` (clínico, legal, marca, privacidad).
2. `02-programa-lunes/notas-carlo-2026-11-19.md` (definición más reciente del programa, de puño de Carlo).
3. `00-empieza-aqui/decisiones.md` (confirmado · propuesto · abierto).
4. Lo demás: `lo-determinante.md`, evidencia de `03-evidencia/`, benchmark de Noom, banco de temas de pacientes.

Reglas transversales: la única fuente es el repositorio; sin fuente se escribe **s/d**; Lunes no receta ni vende medicamentos; Noom es referencia de arquitectura, no de contenido; los archivos fechados y las carpetas `01-` a `06-` son de solo lectura.

**Códigos que se usan en las citas:** `ME`, `NU`, `EJ`, `CO` (artículos de PubMed), `RG` (regulatorio), `RF01` (OMS), todos en `03-evidencia/papers/pubmed-2026-11-20/indice.tsv`; `N01–N50` (artículos de Noom, `03-evidencia/noom/matriz-evidencia-papers-noom.md`); `H1–H14` (herramientas Macklin); `P0001…` (publicaciones del grupo de Facebook: solo como referencia interna, nunca en contenido para pacientes).

## 4. Hallazgo que cambia el plan: ya existe una primera versión completa

Al leer el repositorio encontré que la rama remota `claude/festive-bohr-54s1v7` (44 commits, 23 a 25 de noviembre de 2026, autor "Claude") contiene **los nueve entregables completos** en `07-trabajo/`: mapa, currículo, 13 semanas de lecciones (S00–S12) más consolidación, mantenimiento y módulos de regreso y temporada, motor de hábitos, acompañamiento, seguridad, nutrición y movimiento, evaluación y un registro único de decisiones para Carlo. Son unas 20 450 líneas. Esa rama nunca se fusionó a `main`, que seguía con la carpeta `07-trabajo/` vacía (solo plantilla).

Lo que comprobé antes de decidir:

- Fue construida con el mismo esquema de equipo que pide esta corrida (orquestador, revisor, constructores) y con las mismas fuentes (`07-trabajo/00-guia-del-equipo.md`).
- **Auditoría mecánica (2026-12-01):** 1 901 citas `[ID · tipo]`; **0 IDs inexistentes** en el repo; 20 casos donde el "tipo" no sigue la tabla de la guía, todos explicables (COM-B citado como `marco`, que es correcto; la guía mexicana NU04 citada como `opinión (buena práctica)` a propósito, por ser recomendaciones condicionales de certeza muy baja).
- Todos los archivos llevan estado y la marca "pendiente de revisión profesional" (salvo los dos registros, que no son contenido).
- Lectura de muestra (mapa, currículo, formato de lecciones): respeta las notas de Carlo (23 objetivos de su lista + 5 propuestos), distingue propuesta de decisión y evita el semáforo de colores de Noom con un sistema propio ("Plato de 4").

**Decisión del orquestador (registrada como D-01 en `decisiones-de-ejecucion.md`):** traer esa versión a `main` tal cual, con su historia (fast-forward, sin reescribir commits), y tratarla como **versión 1 (borrador)**. Esta corrida no la reescribe desde cero: la **revisa de forma independiente**, entregable por entregable, con el ciclo planear → revisar → corregir → aprobar → guardar, y completa lo que falte frente a `encargo.md`. Razones: (1) evita dos programas divergentes que Carlo tendría que reconciliar; (2) la auditoría no encontró fallas sistémicas que justifiquen desecharla; (3) el valor de esta corrida está en la verificación y en cerrar huecos, no en volver a escribir lo mismo. La alternativa (construir una segunda versión independiente) queda documentada en D-01 para que Carlo la elija si así lo prefiere.

## 5. Conflictos entre fuentes y cómo se resuelven

| # | Conflicto | Resolución (según el orden del §3) |
|---|---|---|
| C1 | `README.md` y `CLAUDE.md` citan `07-reglas-y-limites/limites.md`; la carpeta real es `06-reglas-y-limites/`. `README.md` llama a la carpeta de trabajo `07-trabajo-de-fable/`, `07-trabajo/README.md` (plantilla) decía `08-trabajo-de-fable/` y `CLAUDE.md` manda errores a `08-trabajo/`. | Se usan las rutas reales: `06-reglas-y-limites/limites.md` y `07-trabajo/`. No se editan las fuentes. |
| C2 | `README.md` dice que N01…N50 están en `03-evidencia/matriz-evidencia.md`; `lo-determinante.md` §5 cita `03-evidencia/informe-programa-basado-en-evidencia.md`. Ninguno existe con ese nombre. | Reales: `03-evidencia/noom/matriz-evidencia-papers-noom.md` e `03-evidencia/noom/informe-programa-noom.md`. |
| C3 | Varios archivos citan `02-programa-lunes/metodo-lunes-propuesta-2026-11-05.md`, `01-vision-y-negocio/imagenes/`, `registro-revision.md` y `decisiones/registro.md`; no están en el repo. | Lo que dependa del "Método Lunes" del 5-nov se conoce solo por los resúmenes (`decisiones.md` "Propuestas", `lo-determinante.md`). Se trata como propuesta. |
| C4 | Los documentos de Macklin usan "N01…N09" para nodos de otro espacio de trabajo (N03 = currículo, N05 = coach); en el repo "N01…N50" son artículos de Noom. | En los entregables, `N##` significa **solo** artículo de Noom. Los nodos de Macklin se traducen a E1–E9. |
| C5 | Notas de Carlo: "saber cuál es el cambio de peso que puede lograr y en cuánto tiempo". `limites.md` §4: nunca prometer kilos ni plazos; Macklin H6: sin meses ni porcentajes en material para usuarios. | Manda `limites.md`. Se enseña la **forma** de la curva (baja, se frena, se estabiliza; varía por persona; la expectativa personal se platica con el médico). Los promedios de ensayos solo entran si Carlo aprueba la variante D4-B del mapa (decisión C-5 en `09-decisiones-para-carlo.md`). |
| C6 | Notas de Carlo: control de macros, kcal y agua. Evidencia (`lo-determinante.md` §4, N08/N18/N46, CO03) y `decisiones.md` abierta 5: el registro pesado sube carga y abandono. | Se conservan ambas cosas: **habilidad** de contar macros y kcal (se enseña y se comprueba) y **registro mínimo diario** sin calorías; el registro detallado es temporal y luego opcional. Es la decisión C-1 pendiente de Carlo. |
| C7 | `04-benchmark-noom/…` §4.2 propone un "semáforo de densidad verde/amarillo/naranja" con comida mexicana. `limites.md` §6 prohíbe el sistema de colores de Noom y pide un sistema propio. | Manda `limites.md`: sistema propio sin colores de Noom (en v1, "Plato de 4"; íconos por forma, no por color). |
| C8 | `lo-determinante.md` 1.1 atribuye a Do 2024 "50.3 % solo obesidad vs 35.8 % con diabetes"; la síntesis de PubMed da para CO08 36.5 % a 12 meses y para CO09 64.8 % sin diabetes. | Se cita el rango "entre una tercera parte y casi dos terceras partes" con CO08 y CO09; el 50.3 % de la lámina de propuesta de valor se trata como s/d hasta confirmar su fuente. |
| C9 | `lo-determinante.md` 1.2 dice que al suspender semaglutida se recuperan ~2/3 "aun con estilo de vida"; `fichas-articulos-externos.md` dice que la extensión fue sin fármaco ni intervención de estilo de vida. | Se usa la versión de la ficha (CO05): ~2/3 se recuperan al suspender, sin afirmar nada sobre el estilo de vida. |
| C10 | `lo-determinante.md` 4.6 da OR 1.55 para la entrevista motivacional (CO66, revisión narrativa); CO25 (metaanálisis) no encuentra beneficio extra en peso; CO27 sí en apego a medicamentos. | La entrevista motivacional se usa como estilo de conversación y para el apego, no como lo que hace bajar de peso. |
| C11 | `lo-determinante.md` 4.8 resume N35 como "apoyo humano con TCC > app sola"; N35 es TCC aplicada por una psicóloga clínica. | No se usa N35 como respaldo del coach sin cédula. El coach da acompañamiento conductual y psicoeducación. |
| C12 | `lo-determinante.md` §7 cita ADA 2026 (≥16 sesiones en 6 meses, déficit 500–750 kcal) y §4 una Cochrane sobre etapas del cambio; no están en `indice.tsv`. | Se citan como "citado en lo-determinante §7 · s/d (no está en el índice)". |
| C13 | El informe Noom (`03-evidencia/noom/informe-programa-noom.md` §7) pide registrar la "dosis prescrita"; `limites.md` §1 prohíbe tocar dosis. | Solo se registra "cambió por indicación de su médico: sí/no" y la etapa del tratamiento. |
| C14 | `decisiones.md` propone un MVP por WhatsApp (decidido: canal web + WhatsApp); el informe Noom advierte no asumir que WhatsApp esté aprobado para datos clínicos. | Se diseña con WhatsApp, captura mínima y consentimiento expreso; la validación legal queda como pendiente del abogado sanitario (decisión abierta 8). |
| C15 | `encargo.md` pide "cuando haya una decisión de diseño importante, presenta opciones" y la instrucción de esta corrida pide seguir sin esperar respuesta. | Se construye con una opción de trabajo (la más conservadora o la ya propuesta), marcada como propuesta, y se presentan las opciones en `09-decisiones-para-carlo.md`. |
| C16 | Nombre comercial del orforglipron: "Foundayz" en el registro de COFEPRIS (RG10) y "Foundayo" en la etiqueta de EE. UU. (RG18). | Se usa el nombre del registro mexicano solo en documentos internos; en contenido para la persona nunca van marcas. |
| C17 | La persona debe "registrar el tipo de ejercicio para saber cuántas kcal quema" (notas de Carlo); la estimación de kcal por ejercicio no tiene fuente validada en el repo. | Se registra tipo, minutos e intensidad; las kcal se muestran como "estimación" y nunca para "ganar" comida (decisión C-10). |

## 6. Dudas abiertas para Carlo

Las decisiones abiertas de `00-empieza-aqui/decisiones.md` (plan de comida, solo GLP-1, integración de psicóloga y nutrióloga, minutos de caminata, cuánto registro, duración y ritmo, situación legal) ya tienen opciones y recomendación en `09-decisiones-para-carlo.md` (bloques A a F). Esta corrida las conserva y agrega las suyas al mismo archivo; no se duplican aquí.

Dudas nuevas de esta corrida (se resuelven con una opción de trabajo y quedan registradas):

1. **Versión previa.** ¿Carlo conocía la rama `claude/festive-bohr-54s1v7`? Si prefiere una segunda versión independiente en lugar de la revisión de la v1, basta con decirlo (D-01).
2. **Fechas.** La v1 fija la cohorte cero el 14-dic-2026 (propuesta del 5-nov) y calendariza las lecciones de S00–S02 sobre esas fechas. Hoy es 1-dic. Se mantiene como propuesta; si la fecha cambia, solo cambian los campos "fecha en la cohorte cero" de las lecciones y las tarjetas de temporada.
3. **Palabra "terapia" en lecciones.** Algunas lecciones nombran "terapia cognitivo-conductual" y "terapia de aceptación y compromiso" como origen de las herramientas. `encargo.md` permite enseñar nombres de técnicas; `limites.md` §2 reserva "terapia" a psicología con cédula. Opción de trabajo: nombrar el enfoque sin la palabra "terapia" ("un enfoque de la psicología llamado aceptación y compromiso") y dejar claro que Lunes no da terapia. La psicóloga confirma (ya está en el bloque F de decisiones).
4. **Identidad de los commits.** No hay identidad de git configurada en esta máquina; los commits de esta corrida se firman "Fable (agente)" sin tocar la configuración (D-02).

## 7. Arquitectura del programa que se revisa (resumen de la v1)

Todo es **propuesta** salvo lo confirmado en `decisiones.md`.

- **Forma:** Semana 0 de entrada (tamizaje, línea base, bienvenida) + núcleo de **12 semanas** en tres fases de cuatro (Arranque, Construir, Sostener) + Consolidación (S13–S24, coach cada 15 días) + Mantenimiento (meses 7–12, ritual mensual). Dos entradas ("por iniciar", "ya en tratamiento") y una tercera por decidir ("lo dejé / en pausa").
- **Ritmo:** cada lunes el ritual **"Tu lunes"** (revisión, ánimo 0–10, plan, frase si-entonces, mensaje del coach) + una lección; de martes a viernes una lección de ~5 min en tres niveles (una línea / lección / a fondo); fin de semana solo una acción. 60 lecciones en el núcleo, con quiz que no castiga, acción fuera de la app con "versión chica" y cierre.
- **Hilos:** los cuatro verbos del Método Lunes (Entender, Querer, Hacer, Volver) atraviesan todas las semanas.
- **Objetivos:** 23 objetivos medibles de la lista de Carlo (NUT, EJE, MED, PRO) + 5 propuestos (PRO-6 y 4 transversales), cada uno con prueba de dominio, semana en que se enseña y comprueba, técnica y evidencia.
- **Motor de hábitos:** registro diario mínimo (proteína por comida, agua, pasos o minutos, molestias de un toque, dos preguntas en la noche) + peso y ánimo semanales; progresiones (+300 pasos o +5 min al cumplir 5 de 7 días; fuerza 2–3 veces por semana); constancia en positivo ("semanas con tu acción", sin rachas); "Mi plan de regreso"; mapa de antojos.
- **Seguridad:** tamizaje de entrada (conducta alimentaria, ánimo y riesgo, embarazo, enfermedades, medicamentos para diabetes, ruta de movimiento M1/M2/M3, médico tratante); niveles de alerta 0–3; focos rojos del medicamento con la regla "urgencias o 911, no el chat"; bloques "cuándo pedir ayuda" en toda lección emocional o de síntomas; guiones para dudas de dosis.
- **Nutrición y movimiento:** sistema propio "Plato de 4" (Proteína, Fresco, Rendidor, Concentrado) con comida mexicana; plan base en tres tamaños; adaptaciones con GLP-1; rutina de fuerza en casa; escalera de caminata y pasos. Todo para firma de nutrióloga con cédula y revisión médica.
- **Evaluación:** métrica estrella "% que sigue en su plan acordado con su médico a 12 semanas" (meta ≥70 %, propuesta) más conducta, comprensión, carga, seguridad y seguimiento a 6 y 12 meses.

## 8. Plan de esta corrida

**Roles.** Orquestador (planea, reparte, integra, decide, hace commits; no construye). Revisor (un agente por entregable, con el protocolo de `revisiones/00-protocolo-de-revision.md`; aprueba o rechaza con hallazgos numerados). Constructores (un agente por corrección, con alcance acotado al archivo y a los hallazgos).

**Ciclo por bloque:** planear → revisar la v1 del entregable → el constructor corrige → el revisor vuelve a revisar hasta aprobar → commit en español → actualizar `AVANCES.md` → aviso de dos líneas a Carlo → comparar con `encargo.md` y seguir.

| Bloque | Entregables | Qué se revisa además de T1–T8 |
|---|---|---|
| 0 | Este archivo, `decisiones-de-ejecucion.md`, `AVANCES.md`, protocolo del revisor | — |
| 1 | E1 mapa + E2 currículo | Cobertura de los 23 objetivos de Carlo; coherencia mapa ↔ currículo ↔ lecciones |
| 2 | E3 lecciones S00–S02 | Cada afirmación clínica contra la IPP (RG11–RG15) y la síntesis de PubMed; nada de Noom; rutas de seguridad |
| 3 | E4 motor de hábitos + E5 acompañamiento | Progresiones y reenganche coherentes entre sí y con 06 |
| 4 | E6 seguridad + E7 nutrición y movimiento | Tabla de focos rojos contra 4.10 de la síntesis y la IPP; metas de proteína, fibra y agua contra NU02; precauciones de ejercicio contra EJ27/EJ28 |
| 5 | E8 evaluación | Definiciones, denominadores y umbrales fijados antes del primer inscrito |
| 6 | E3 lecciones S03–S12, consolidación, módulos | Misma lista que el bloque 2, en paralelo por semanas |
| 7 | Integración: coherencia entre archivos, E9, `07-trabajo/README.md`, comparación final con `encargo.md` | Cierre: entregables con rutas y cómo cumple cada criterio |

**Qué no hace esta corrida:** no edita `01-` a `06-`; no inventa teléfonos, nombres de profesionales, instrumentos ni cifras; no decide por Carlo lo que `decisiones.md` deja abierto.
