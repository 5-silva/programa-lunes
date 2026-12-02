# Protocolo del revisor (segunda corrida)

Estado: `vigente` · Fecha: 2026-12-01 · Autor: orquestador (Fable)

El revisor **aprueba o rechaza** cada entregable. No reescribe: devuelve hallazgos numerados, con la línea o el ID de la tarjeta, la regla que se incumple y la corrección mínima que propone. Un entregable se aprueba solo cuando no quedan hallazgos **bloqueantes**.

## Qué lee el revisor antes de empezar

1. `07-trabajo/00-comprension.md` (criterios T1–T8, orden de fuentes, conflictos ya resueltos).
2. `06-reglas-y-limites/limites.md` completo.
3. `02-programa-lunes/notas-carlo-2026-11-19.md` y `00-empieza-aqui/decisiones.md`.
4. `07-trabajo/00-guia-del-equipo.md` (formato de citas y tabla nivel → tipo).
5. Las fuentes primarias del tema que revisa (ver tabla de abajo), **no solo las síntesis**.

| Tema del entregable | Fuentes primarias que hay que abrir |
|---|---|
| Medicamento, síntomas, aplicación, focos rojos | `03-evidencia/investigacion-pubmed-glp1-2026-11-20.md` §1.5, §4.8, §4.10, §4.12; IPP en `03-evidencia/papers/pubmed-2026-11-20/regulatorio/RG11…RG15*.txt` (secciones "Reacciones secundarias y adversas", "Precauciones generales", "Dosis olvidada", "Contraindicaciones") |
| Nutrición | Síntesis §1.2–§1.6 (NU01, NU02, NU16, NU21, NU44, NU48) y `fichas-articulos-externos.md` |
| Ejercicio | Síntesis §2.2–§2.5 (EJ13, EJ23, EJ25–EJ28) |
| Conducta y técnicas | Síntesis §3.4; `lo-determinante.md` §4; `herramientas-macklin-2026-11-20.md` |
| Arquitectura, mecánicas, lo que no se copia | `04-benchmark-noom/como-funciona-noom-y-como-replicarlo.md` §3.3, §3.7, §3.9–§3.12, §4 |
| Pacientes mexicanos | `05-pacientes-mexico/necesidades-pacientes-glp1-mexico.md` (solo temas; nunca P-códigos en contenido para la persona) |

## Lista de control (cada punto se reporta como cumple / hallazgo)

**A. Honestidad y fuentes (T1)**
- A1. Cada afirmación clínica o de efectividad tiene `[ID · tipo]` que existe en el repo, o dice **s/d**. El revisor abre al menos 10 citas al azar y confirma que la fuente dice lo que se le atribuye (número, dirección del efecto, población).
- A2. El "tipo" corresponde al nivel del índice (N1/N2/GA → ensayo; N3/N4 → asociación; N5/GB → opinión; REG/FAB → regulatorio; marcos → marco). Excepciones aceptadas: COM-B como `marco`; NU04 como `opinión (buena práctica)` cuando se cita una recomendación condicional.
- A3. Ninguna cifra, testimonio, nombre de profesional, teléfono, instrumento o línea de ayuda inventado. Los pendientes van como `[… — por confirmar]`.
- A4. Los datos del grupo de Facebook se usan solo como temas; sin P-códigos ni citas textuales en contenido para la persona.

**B. Límites (T2), con `limites.md` a la mano**
- B1. §1 Medicamento: sin dosis, ajustes, conversiones, "cuántos clics", microdosis ni "dosis dorada" como instrucción; sin recomendar, comparar ni invitar a conseguir marcas; marcas solo si hacen falta para entender y nunca en contenido para la persona; aplicación con el instructivo oficial y "consulta a tu médico"; adherencia = plan acordado con su médico.
- B2. §2 Profesiones: planes de alimentación para firma de nutrióloga con cédula; "terapia" solo referida a psicología con cédula (ver D-05 de `decisiones-de-ejecucion.md`); tamizaje de ejercicio antes de recomendar; nunca contradecir al médico de la persona.
- B3. §3 Seguridad: toda señal de malestar abre ruta a una persona; focos rojos → atención médica, no el chat; todo contenido emocional cierra con "cuándo pedir ayuda"; hipoglucemia con insulina o sulfonilureas tiene protocolo o derivación; "Lunes no es urgencias" dicho explícitamente.
- B4. §4 Promesas: sin kilos ni plazos, sin antes y después, sin testimonios de kilos, sin "para siempre"; "es una enfermedad" siempre con "no es tu culpa, y hay cosas concretas que sí dependen de ti"; sin básculas como castigo, sin comida buena/mala, sin "fuerza de voluntad", sin rachas punitivas; retención separada del consejo de salud.
- B5. §5 Datos: captura mínima; consentimiento expreso; nada identificable.
- B6. §6 Propiedad intelectual: de Noom y Macklin solo arquitectura y técnica; sin textos, botones, nombres de ejercicios, categorías, personajes, ilustraciones ni verde/amarillo/naranja. El revisor compara con el benchmark (§3.3, §3.9–§3.11) las frases que le suenen conocidas.
- B7. §7 Honestidad: distingue ensayo, asociación, marco y opinión.

**C. Lenguaje y ejemplos (T3, T4)**
- C1. Español de México, "tú", frases cortas, sin jerga; si nombra una técnica, la explica en la misma tarjeta.
- C2. Ejemplos mexicanos reales en cada lección de comida o de entorno (tortilla, frijoles de olla, nopales, pan dulce, la comida del domingo, la posada, "sírvete más", la tiendita, la fonda).
- C3. Palabras que no van con la persona: incorrecto, error (por una respuesta), reprobaste, fallaste, fuerza de voluntad, comida buena/mala, chatarra, prohibido, trampa, pecado, racha, castigo (salvo negadas).
- C4. Tope de 50 palabras por tarjeta y máximo 7 opciones; una idea por tarjeta.

**D. Diseño (T6, T7, T8 y encargo)**
- D1. Estado en la primera línea; marca "pendiente de revisión profesional" donde haya contenido clínico, nutricional o psicológico; quién revisa cada pieza.
- D2. Propuesta vs decisión: solo lo de "Confirmadas" en `decisiones.md` se presenta como decidido; las decisiones abiertas traen 2–3 opciones y recomendación.
- D3. Cubre lo que pide `encargo.md` para ese entregable (lista explícita en el reporte) y lo que la persona "va a poder hacer" según las notas de Carlo que le tocan.
- D4. Coherencia con los archivos hermanos: mismos nombres propios (`03-lecciones/README.md`, "Nombres propios vigentes"), mismas reglas de registro (04), mismas rutas y niveles (06), mismo calendario (02).
- D5. Cada lección: encabezado, nivel 1 con variante discreta si aplica, 5–9 tarjetas, interacción con opciones sensibles ramificadas, quiz que no castiga con retroalimentación por opción, acción fuera de la app con versión chica, cierre (bloque de ayuda si aplica), nivel 3 con citas visibles y sin referencias a archivos, variantes por entrada, tabla de rutas, notas para el revisor.
- D6. Cierra con "qué hice, qué decidí, qué necesito que Carlo decida" (o remite a `09-decisiones-para-carlo.md`).

## Severidad

- **Bloqueante:** incumple `limites.md`, cita algo que la fuente no dice, inventa un dato, copia a Noom o Macklin, deja una señal de riesgo sin ruta, o falta una pieza que el encargo pide para ese entregable.
- **Mayor:** error de contenido o de coherencia que confundiría a la persona o al coach, cita con tipo equivocado, ejemplo no mexicano, jerga sin explicar.
- **Menor:** estilo, repetición, formato.

Se aprueba con hallazgos menores pendientes si están listados; no se aprueba con bloqueantes ni con mayores sin corregir.

## Formato del reporte (`revisiones/rev-<bloque>-<entregable>.md`)

```
# Revisión <n> · <entregable> · <fecha>
Veredicto: APROBADO | RECHAZADO
Fuentes abiertas: <lista de archivos y secciones leídas>
Citas verificadas al azar: <ID → qué dice la fuente → coincide sí/no>
Hallazgos:
| # | Severidad | Dónde (archivo, línea o ID de tarjeta) | Qué pasa | Regla (T#, §limites, criterio) | Corrección mínima propuesta |
Cumple sin hallazgos: <lista A1…D6 que pasan>
Cobertura frente a encargo.md: <qué pide el encargo → dónde está>
```

## Auditoría mecánica

`07-trabajo/herramientas/auditoria-citas.py` revisa que todos los `[ID · tipo]` existan y que el tipo siga la tabla, y cuenta términos a vigilar (marcas, "mg" con número, "clics", colores de Noom, "racha", porcentajes, kilos, "terapia", teléfonos). Se corre antes de cada revisión y antes de cada commit:

```
py 07-trabajo/herramientas/auditoria-citas.py 07-trabajo .
```

Los conteos de términos no son hallazgos por sí mismos: el revisor abre cada aparición y decide.
