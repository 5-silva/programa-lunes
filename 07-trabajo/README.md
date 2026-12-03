# Programa Lunes: entregables

Estado: `listo para revisión de Carlo` · todo el contenido clínico, nutricional y psicológico está `pendiente de revisión profesional` · Fecha: 2026-12-02 (segunda corrida cerrada: los nueve entregables revisados de forma independiente y corregidos; versión 1: 2026-11-25)

Aquí está el diseño completo del programa conductual de Lunes, según `../00-empieza-aqui/encargo.md`. **Todo es propuesta** hasta que Carlo lo apruebe y, en lo clínico, hasta que lo revise una persona con cédula.

**Qué cambió en la segunda corrida (1 y 2 de diciembre de 2026):** cada entregable pasó por un revisor independiente con el protocolo de `revisiones/00-protocolo-de-revision.md` (citas abiertas en la fuente, límites de `limites.md`, formato de lecciones, coherencia entre archivos) y por un constructor que aplicó lo encontrado; el resultado está en un reporte por entregable (`revisiones/rev-1` a `rev-7`). Versiones vigentes: `01` y `02` v3; `03-lecciones/README.md` v3; las 16 piezas de lecciones v2; `04` a `09` v2. Lo que un archivo decía distinto de otro se registró y cerró en `revisiones/pendientes-coherencia.md` (27 pendientes, 26 cerrados; el que queda lo decide el médico). Dos decisiones de alcance quedaron registradas en `decisiones-de-ejecucion.md`: las 16 lecciones de las semanas 17 a 24 se entregan como tabla de ideas centrales hasta que Carlo decida C2 (D-09), y la versión chica de "Mi plan de regreso" en la semana 12 usa los renglones del motor (D-10).

## Por dónde empezar (Carlo)

1. **`09-decisiones-para-carlo.md`**: todas las decisiones pendientes en un solo lugar. Empieza por el bloque A, que es lo que se necesita antes de recibir a la primera persona.
2. **`01-mapa-del-programa.md`**: la forma del programa en una página por sección: objetivos, fases, ritmo, técnicas y evidencia.
3. **`02-curriculo.md`**: semana por semana.
4. Una semana de lecciones completa, para ver cómo se siente: `03-lecciones/semana-01.md`.

## Los entregables

| # | Archivo | Qué es | Lo revisa además |
|---|---|---|---|
| 1 | `01-mapa-del-programa.md` | Objetivos medibles (23 de tu lista + 5 propuestos), fases, duración, ritmo, técnicas conductuales con su evidencia, entradas (por iniciar / ya en tratamiento / lo dejé) | Médico, nutrióloga y psicóloga |
| 2 | `02-curriculo.md` | Semana 0 + 12 semanas + consolidación y mantenimiento: lecciones, acción principal, prueba de dominio, variantes y señales de alerta por semana | Médico, nutrióloga y psicóloga |
| 3 | `03-lecciones/` | Guiones completos: formato (`README.md`), semanas 0 a 12, consolidación (S13–S16 con guion; S17–S24 como tabla de ideas centrales hasta que Carlo decida C2, decisión de alcance D-09) y mantenimiento, y módulos de regreso y de temporada | Quien diga el encabezado de cada lección (los campos "Revisa" suman 60 piezas para el médico, 33 para la nutrióloga y 62 para la psicóloga; la lista está en `09` bloque F) |
| 4 | `04-motor-de-habitos.md` | Registro diario de 1 minuto, registro semanal, progresiones (pasos, caminata, fuerza, proteína), constancia sin rachas, "Mi plan de regreso", mapa de antojos, señales de alerta | Médico, nutrióloga y psicóloga |
| 5 | `05-acompanamiento-humano.md` | Qué hace el coach cada semana, estilo de entrevista motivacional, 34 guiones, reenganche, derivaciones, grupos, supervisión | Psicóloga |
| 6 | `06-seguridad-clinica.md` | Tamizaje de entrada, focos rojos del medicamento, síntomas esperados, guiones para dudas de dosis, señales de malestar, protocolo de crisis, escalamiento | Médico responsable y psicóloga |
| 7 | `07-nutricion-y-movimiento.md` | "Plato de 4" con comida mexicana, plan base, porciones caseras, 7 días de menús, 10 recetas, adaptaciones con GLP-1, rutina de fuerza en casa, pasos y caminata | Nutrióloga (comida) y médico (movimiento) |
| 8 | `08-evaluacion.md` | Métrica estrella con definición exacta, calendario de medición, umbrales para continuar o cambiar, cómo reportar con grupos chicos | Médico y psicóloga (instrumentos) |
| 9 | `09-decisiones-para-carlo.md` | Registro único de decisiones (65 numeradas más los nombres), con opciones y recomendación; bloque F con lo que cada profesional debe revisar | Carlo decide; los profesionales usan el bloque F como su lista |

**Archivos de apoyo:**

- `preguntas-y-decisiones.md`: registro vivo de errores y huecos que se encontraron en las fuentes (rutas rotas, cifras sin fuente, contradicciones) y de las preguntas para Carlo que no son decisiones de diseño; es el lugar único de los hallazgos sobre las fuentes (los anexos de `04`, `06`, `07` y `08` quedan referenciados ahí).
- `00-guia-del-equipo.md`: cómo trabajaron los agentes, cómo se cita la evidencia y la lista de control del revisor.
- `00-comprension.md` (segunda corrida): alcance, criterio de terminado, orden de fuentes, conflictos resueltos y dudas abiertas.
- `decisiones-de-ejecucion.md` (segunda corrida): decisiones que el orquestador tomó para poder seguir, con la forma de revertirlas.
- `revisiones/`: protocolo del revisor, un reporte por entregable revisado (`rev-1` mapa y currículo; `rev-2` lecciones S00–S02; `rev-3` motor y acompañamiento; `rev-4` seguridad clínica y nutrición y movimiento; `rev-5` evaluación; `rev-6` lecciones S03–S12, consolidación y módulos, en cuatro tramos; `rev-7` decisiones para Carlo y coherencia final) y `pendientes-coherencia.md`, el registro de lo que un archivo decía distinto de otro y dónde se cerró.
- `herramientas/auditoria-citas.py`: comprueba que cada `[ID · tipo]` exista en el repo y cuenta términos a vigilar.
- `../AVANCES.md`: registro corto de avances para Carlo.

## Cómo se hizo

**Primera versión (23–25 nov 2026):**

- Un agente **orquestador** repartió el trabajo y fijó los criterios comunes.
- Varios agentes **constructores** escribieron cada entregable.
- Un agente **revisor** revisó cada entregable contra las reglas: dosis, marcas, kilos, citas verificadas en el índice, rutas a una persona, nada copiado de Noom ni de Macklin y español de México. Lo que encontró se corrigió antes de entregarlo.
- Al final hubo dos pasos de **coherencia** para que todos los archivos usen los mismos nombres, reglas y calendario.

**Segunda corrida (1 y 2 de diciembre de 2026):** un orquestador distinto leyó todo el repositorio, trajo la primera versión a `main` como borrador y la revisó de forma independiente, entregable por entregable, con el protocolo de `revisiones/00-protocolo-de-revision.md`: en cada bloque, un revisor abrió las citas en la fuente y cotejó límites, formato y coherencia; un constructor distinto aplicó los hallazgos; un revisor de segunda vuelta verificó las correcciones. Cuando el servicio de sub-agentes falló (bloques 3, 4 y la segunda vuelta del 7), el orquestador revisó o verificó él mismo y lo dejó escrito en cada reporte (decisión D-08). Cada revisión dejó un reporte y cada corrección un commit en español. Las decisiones que el orquestador tomó para poder seguir están en `decisiones-de-ejecucion.md` (D-01 a D-10), todas reversibles.

## Convenciones

- **Estado de cada archivo:** `borrador` · `listo para revisión de Carlo` · `aprobado` · `pendiente de revisión profesional`.
- **Citas:** `[ID · tipo]`. El ID está en `../03-evidencia/papers/pubmed-2026-11-20/indice.tsv`, en la matriz de Noom o en las fichas. El tipo es `ensayo`, `asociación`, `marco`, `opinión` o `regulatorio`. Lo que no tiene fuente dice **s/d**.
- **Semanas:** S00 es la entrada; S01–S12, el núcleo; S13–S24, consolidación.
