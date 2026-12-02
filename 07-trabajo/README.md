# Programa Lunes: entregables

Estado: `listo para revisión de Carlo` · todo el contenido clínico, nutricional y psicológico está `pendiente de revisión profesional` · Fecha: 2026-11-25

Aquí está el diseño completo del programa conductual de Lunes, según `../00-empieza-aqui/encargo.md`. **Todo es propuesta** hasta que Carlo lo apruebe y, en lo clínico, hasta que lo revise una persona con cédula.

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
| 3 | `03-lecciones/` | Guiones completos: formato (`README.md`), semanas 0 a 12, consolidación y mantenimiento, y módulos de regreso y de temporada | Quien diga el encabezado de cada lección |
| 4 | `04-motor-de-habitos.md` | Registro diario de 1 minuto, registro semanal, progresiones (pasos, caminata, fuerza, proteína), constancia sin rachas, "Mi plan de regreso", mapa de antojos, señales de alerta | Médico, nutrióloga y psicóloga |
| 5 | `05-acompanamiento-humano.md` | Qué hace el coach cada semana, estilo de entrevista motivacional, 34 guiones, reenganche, derivaciones, grupos, supervisión | Psicóloga |
| 6 | `06-seguridad-clinica.md` | Tamizaje de entrada, focos rojos del medicamento, síntomas esperados, guiones para dudas de dosis, señales de malestar, protocolo de crisis, escalamiento | Médico responsable y psicóloga |
| 7 | `07-nutricion-y-movimiento.md` | "Plato de 4" con comida mexicana, plan base, porciones caseras, 7 días de menús, 10 recetas, adaptaciones con GLP-1, rutina de fuerza en casa, pasos y caminata | Nutrióloga (comida) y médico (movimiento) |
| 8 | `08-evaluacion.md` | Métrica estrella con definición exacta, calendario de medición, umbrales para continuar o cambiar, cómo reportar con grupos chicos | Médico y psicóloga (instrumentos) |
| 9 | `09-decisiones-para-carlo.md` | Registro único de decisiones, con opciones y recomendación | — |

**Archivos de apoyo:**

- `preguntas-y-decisiones.md`: registro vivo de errores y huecos que se encontraron en las fuentes (rutas rotas, cifras sin fuente, contradicciones).
- `00-guia-del-equipo.md`: cómo trabajaron los agentes, cómo se cita la evidencia y la lista de control del revisor.
- `00-comprension.md` (segunda corrida): alcance, criterio de terminado, orden de fuentes, conflictos resueltos y dudas abiertas.
- `decisiones-de-ejecucion.md` (segunda corrida): decisiones que el orquestador tomó para poder seguir, con la forma de revertirlas.
- `revisiones/`: protocolo del revisor y un reporte por entregable revisado.
- `herramientas/auditoria-citas.py`: comprueba que cada `[ID · tipo]` exista en el repo y cuenta términos a vigilar.
- `../AVANCES.md`: registro corto de avances para Carlo.

## Cómo se hizo

**Primera versión (23–25 nov 2026):**

- Un agente **orquestador** repartió el trabajo y fijó los criterios comunes.
- Varios agentes **constructores** escribieron cada entregable.
- Un agente **revisor** revisó cada entregable contra las reglas: dosis, marcas, kilos, citas verificadas en el índice, rutas a una persona, nada copiado de Noom ni de Macklin y español de México. Lo que encontró se corrigió antes de entregarlo.
- Al final hubo dos pasos de **coherencia** para que todos los archivos usen los mismos nombres, reglas y calendario.

**Segunda corrida (desde el 1-dic-2026):** un orquestador distinto leyó todo el repositorio, trajo la primera versión a `main` como borrador y la está revisando de forma independiente, entregable por entregable, con el protocolo de `revisiones/00-protocolo-de-revision.md`. Cada revisión deja un reporte y cada corrección un commit en español.

## Convenciones

- **Estado de cada archivo:** `borrador` · `listo para revisión de Carlo` · `aprobado` · `pendiente de revisión profesional`.
- **Citas:** `[ID · tipo]`. El ID está en `../03-evidencia/papers/pubmed-2026-11-20/indice.tsv`, en la matriz de Noom o en las fichas. El tipo es `ensayo`, `asociación`, `marco`, `opinión` o `regulatorio`. Lo que no tiene fuente dice **s/d**.
- **Semanas:** S00 es la entrada; S01–S12, el núcleo; S13–S24, consolidación.
