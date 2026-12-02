# Revisión 4 · Seguridad clínica (E6) · 2026-12-02

**Veredicto (primera vuelta): RECHAZADO** (0 bloqueantes · 3 mayores · 7 menores). **Segunda vuelta (2026-12-02): APROBADO**, los 10 hallazgos corregidos; ver el final del archivo.

Estado: `terminado` · Revisor: **orquestador (Fable), por la decisión D-08** (`decisiones-de-ejecucion.md`: los revisores sub-agentes del bloque 4 fallaron tres veces por carga del servicio; la revisión y la corrección las hace la misma persona, separadas en el tiempo y con este reporte escrito antes de corregir) · Protocolo: `00-protocolo-de-revision.md` · Entregable revisado: `07-trabajo/06-seguridad-clinica.md`, versión 1 (fecha interna 2026-11-23; 763 líneas), leído completo.

Por qué se rechaza: el entregable cubre todo lo que pide el encargo (tamizaje de entrada con 13 bloques y rutas Verde/Amarillo/Rojo, respuestas que activan derivación, 18 focos rojos con mensaje literal, acción, seguimiento y fuente, protocolo de crisis paso a paso, escalamiento con dueño, tiempo y estados, bloque "Cuándo pedir ayuda", privacidad y 13 decisiones para Carlo que coinciden con `09`), y lo regulatorio que afirma está respaldado por las IPP mexicanas del repo (se cotejaron 22 afirmaciones contra RG11, RG13, RG14 y RG19: todas coinciden, incluida la del sobrante de la pluma que en E5 estaba mal atribuida). Se rechaza por tres mayores que ya estaban registrados como pendientes de coherencia y que 06, por ser el archivo que manda, tiene que cerrar: la fila "Desmayo" del §3 manda a "médico hoy" cuando el propio §9.3, las lecciones (AYUDA-S) y `04` v2 dicen "urgencias o 911" (PC-05); el teach-back del §2.2 solo rechaza "le escribo a mi coach" cuando el currículo v3 y S00-C3 también rechazan "le hablo a mi médico" (PC-06); y la regla de S01 "primer ánimo ≤3/10 → el coach pregunta" vive en el currículo y en `05`, pero no en el §6.4 de 06, que es donde debe vivir el protocolo (PC-04). Todo se corrige con cambios de una o dos líneas.

---

## Fuentes abiertas

| Archivo | Qué se leyó |
|---|---|
| `07-trabajo/revisiones/00-protocolo-de-revision.md`, `rev-3-acompanamiento-humano.md` (formato), `decisiones-de-ejecucion.md` (D-05, D-08), `revisiones/pendientes-coherencia.md` (PC-04, PC-05, PC-06, PC-07, PC-12) | Completos |
| `06-reglas-y-limites/limites.md`; `02-programa-lunes/notas-carlo-2026-11-19.md`; `00-empieza-aqui/encargo.md` (entregable 6 y criterios transversales) | Completos (leídos en el bloque 0; releído el entregable 6) |
| `07-trabajo/06-seguridad-clinica.md` | Completo, en tramos de 120 a 170 líneas |
| `03-evidencia/papers/pubmed-2026-11-20/regulatorio/RG11*.txt` (IPP Wegovy), `RG13*.txt` (IPP Saxenda), `RG14*.txt` (IPP Victoza), `RG19*.txt` (Lilly España y Canadá) | Búsqueda por palabra (`IndexOf`) de 35 términos: contraindicaciones, reacciones adversas, almacenamiento, aguja, uso personal, día de aplicación, dosis olvidada, embarazo planeado, insulina, sulfonilurea, sobrante y jeringa |
| `03-evidencia/papers/pubmed-2026-11-20/indice.tsv` | Nivel de RG01–RG20, ME35, ME59, ME64, NU35 (y el Anexo A de 06 contra la auditoría mecánica) |
| `03-evidencia/investigacion-pubmed-glp1-2026-11-20.md` | Filas de ME13, ME35, ME41, ME43, ME46, ME47, ME48, ME49, ME50, ME51, ME52, ME53, ME55, ME56, ME57, ME59, ME60, ME64, ME83, ME85, ME88, ME93, NU08, NU14, NU18, NU23, NU26, NU35, NU37, CO07, CO18, CO19, CO20, ME12 (tablas 3.x, 4.2, 4.5–4.10, 4.12 y anexo de fuentes) |
| `07-trabajo/04-motor-de-habitos.md` v2 | §2.4 (M-RB-05u, M-RB-06, pie fijo), §4.0 y §4.3 (R-FUE-8, 8b, 8c), §6.4, §9 (S-1 a S-13) |
| `07-trabajo/05-acompanamiento-humano.md` v2 | §1.2 (etiqueta de automáticos), §6.1 (definición de urgencias y plazos), §6.2–6.3 |
| `07-trabajo/02-curriculo.md` v3 | S00 (prueba MED-3 y criterio), S01 (regla del primer ánimo), S02 (4 casos), S04/S08/S12 (tamizaje breve) |
| `07-trabajo/03-lecciones/semana-00.md` (S00-C3, tabla de rutas), `semana-02.md` (S02-L3, S02-L4, AYUDA-S), `03-lecciones/README.md` (reglas 7 y 9, marcadores) | Lo que citan de 06 |
| `07-trabajo/09-decisiones-para-carlo.md` | Filas A-1, A-2, A-4, A-5, A-6, A-7, A-8, B-4, B-5, B-6, B-10, B-11, B-12 (las 13 decisiones de 06 §11) |
| Todos los `.md` de `07-trabajo/` (salvo revisiones) | Listado mecánico de cada referencia "06 §x.y" para comprobar que la sección existe en 06 |
| Auditoría mecánica (`py 07-trabajo/herramientas/auditoria-citas.py 07-trabajo .`) | `06`: 219 citas, 0 IDs inexistentes, 0 tipo ≠ nivel; términos: noom 37, clics 5, marca comercial 10, semáforo noom 75, porcentaje 4, terapia 7 |

---

## Citas verificadas (ID → qué dice la fuente → coincide)

**Regulatorias (texto de la IPP o del fabricante en el repo):**

| Afirmación de 06 (dónde) | Qué dice la fuente | Coincide |
|---|---|---|
| Embarazo, lactancia y menores de 12 años: contraindicación (C1, C2, §3) [RG11] [RG13] | RG11 "Contraindicaciones: … Embarazo, lactancia y menores de 12 años"; RG13 "No se use en el embarazo o lactancia" | **Sí** |
| Uso con otros agonistas de GLP-1 contraindicado (A6) [RG11] | RG11 "Uso concomitante con otros agonistas del GLP-1" en contraindicaciones | **Sí** |
| Antecedente personal o familiar de cáncer medular de tiroides o MEN 2 (E9) [RG11] | RG11 "Antecedentes personales o familiares de carcinoma medular de tiroides (CMT) o … MEN 2, no deberá ser administrado" | **Sí** |
| Suspender antes de un embarazo planeado (C3) [RG11] | RG11 "el tratamiento se debe interrumpir al menos 2 meses antes de un embarazo planificado" (06 no da el plazo: correcto, lo deja al médico) | **Sí** |
| Más riesgo de hipoglucemia con insulina o sulfonilurea; Wegovy no se evaluó con insulina (D2, D3) [RG11] | RG11 "Los pacientes tratados con semaglutida en combinación con una sulfonilurea o insulina podrían presentar un riesgo mayor de hipoglucemia… La adición de WEGOVY no se ha evaluado en pacientes tratados con insulina" | **Sí** |
| Hipersensibilidad es contraindicación (L1) [RG11] [RG13] | RG11 y RG13: "Hipersensibilidad al principio activo…" | **Sí** |
| Angioedema y anafilaxia en la IPP (§3 alergia) [RG11] | RG11 tabla de reacciones adversas: "Reacción anafiláctica", "Angioedema" | **Sí** |
| Pancreatitis, obstrucción intestinal, colelitiasis, hipotensión e hipotensión ortostática, retinopatía diabética, cefalea, mareo, fatiga, pérdida de cabello, eructos, flatulencia, reflujo, reacciones en la zona de inyección (§3, §4) [RG11] | Todas en la tabla de reacciones adversas de RG11 (texto literal localizado para cada una) | **Sí** |
| Deshidratación y riesgo renal (§3) [RG11] | RG11 "reacciones adversas gastrointestinales que pueden causar deshidratación, que en algunos casos r[esulta en insuficiencia renal]…" | **Sí** |
| Ideas suicidas vigiladas (G2) [RG11] | RG11 "Comportamientos e ideas suicidas: Se han informado … con otros productos para el control del peso" | **Sí** |
| Antes de abrir: refrigerador, no congelar, tapa puesta por la luz (§5.3) [RG11] [RG13] | RG11 "Conservar en el refrigerador (2 a 8 °C)… No congelar. Conservar la pluma… con la tapa puesta… para protegerla de la luz"; RG13 igual | **Sí** |
| Después de abrir: Wegovy 6 semanas; Saxenda 1 mes; Mounjaro 30 días (§5.3, referencia interna) [RG11] [RG13] [RG19] | RG11 "Después del primer uso: 6 semanas"; RG13 "Después del primer uso: Se conserva hasta 1 mes"; RG19 (Lilly Canadá) "discarded … 30 days after its first use" | **Sí** |
| Aguja nueva, quitarla y guardar sin aguja; uso de una sola persona (§5.3) [RG11] [RG14] | RG11 "…guarde la pluma… sin la aguja… se pueden evitar obstrucciones de la aguja, contaminaciones, infecciones, fugas… y errores de administración… La pluma precargada es para uso de una sola persona"; RG14 "Siempre retirar la aguja de inyección después de cada inyección" | **Sí** |
| Dónde se aplica: abdomen, muslo o parte superior del brazo (§5.3) [RG11] | RG11 "inyectar por vía subcutánea en el abdomen, el muslo o la parte superior del brazo" | **Sí** |
| Cuándo: semanales, el mismo día; diarios, misma hora (§5.3) [RG11] [RG13] | RG11 "una vez a la semana a cualquier hora del día"; RG13 "es preferible que SAXENDA sea inyectado a la misma hora del día" (el "mismo día de la semana" es la práctica de la pauta semanal; RG11 no lo dice con esas palabras) | **Sí** (matiz menor, no es hallazgo) |
| Dosis olvidada: la regla depende del producto (§5.2) [RG11]–[RG16] | RG11 "Dosis olvidada: … dentro de los 5 días posteriores…"; RG19 Mounjaro "dentro de los 4 días". 06 no da ninguna regla a la persona: correcto | **Sí** |
| Sobrante de la pluma: el fabricante pide no sacarlo con jeringa (§5.2 "dosis dorada") [RG19 · regulatorio (fabricante)] | RG19 (Lilly Canadá): "Please do not remove any medication from the Mounjaro KwikPen cartridge with a syringe… unsafe practice" y "The leftover volume is not a full dose and is not intended for injection" | **Sí** (bien atribuido al fabricante, no a la IPP mexicana; RG11 y RG13 no mencionan jeringa) |
| El sobrante no es una dosis completa: ficha europea [RG16] | RG16 es un PDF de 4.5 MB; no se abrió en esta revisión. **No pude verificar** (la atribución es plausible y no afecta el mensaje, que ya está cubierto por RG19) | no verificado |

**Evidencia (síntesis PubMed e índice):**

| ID · tipo (dónde en 06) | Qué dice la fuente en el repo | Coincide |
|---|---|---|
| ME43 · ensayo (§3 pancreatitis, E9) | Síntesis: "La pancreatitis es rara (ME43)"; N1 | **Sí** |
| ME41 · ensayo (§3 vesícula, §4 reflujo "+4 por 1,000") | Síntesis 4.8: "Reflujo +4 por 1,000; cálculos en la vesícula +2 por 1,000 (ME41, N1)" | **Sí** |
| NU35 · ensayo (§3 vesícula) | Zeng 2023, metaanálisis de 9 ensayos sobre pancreatitis y vesícula con tirzepatida; N1 | **Sí** |
| NU26 · asociación (§3 Wernicke, I2) | Síntesis: "casos raros de Wernicke (NU22, NU23, NU26)"; N4 | **Sí** |
| ME48, ME49 · asociación (§3 pérdida de la vista) | Síntesis 4.8: NAION "muy rara e incierta; foco rojo"; N3 | **Sí** |
| ME35 · asociación (§3 desmayo, §4 mareo) | Síntesis 4.8 L630: "Otros asociados en cohorte: hipotensión, síncope, cálculos renales, nefritis intersticial (ME35, N3)" | **Sí** |
| ME50, ME51, CO07 · (G2, §3) | Síntesis: "No hay aumento de suicidio (ME50, ME51)"; CO07 "en personas sin enfermedad psiquiátrica conocida… no aumentó la ideación suicida" (06 lo anota) | **Sí** |
| ME52 · ensayo, ME53 · asociación (D6, §3) | Síntesis 4.8: "Empeoramiento temprano [de retinopatía] cuando la glucosa baja rápido en quien ya tiene retinopatía" | **Sí** |
| ME55 · asociación (§4 pelo) | Síntesis: "Caída temporal (efluvio telógeno), sobre todo con pérdida rápida" N4 | **Sí** |
| ME56, ME57 · asociación (C1, §3) | Síntesis: "Exposición temprana sin señal consistente de malformaciones; datos limitados" N3 | **Sí** |
| ME60–ME62 · asociación (K1, §3, §5.2) | Síntesis: "Los productos no regulados son un riesgo propio (ME60–ME62)" | **Sí** |
| ME83 · opinión (§5.2 clics) | Síntesis 4.12: "Ningún fabricante, autoridad sanitaria… las respalda. La evidencia es anecdótica (ME83, N5)… No hay ensayos" | **Sí** |
| ME85, ME88, ME89 · asociación (§3 se aplicó de más, §5.2) | Síntesis 4.12: viales y jeringas, errores de 10 veces la dosis (ME85); centros toxicológicos, 69–80 % errores no intencionales (ME88, ME89) | **Sí** |
| ME93 · asociación (§5.3) | Síntesis 4.12: "La capacitación reduce los errores… (ME93)" | **Sí** |
| NU23 · asociación (I2, §4) | Síntesis: "12.7 % con diagnóstico [de deficiencia] a 6 meses (NU23, N3)"; cohorte de 461 mil. El detalle "(en personas con diabetes tipo 2)" de I2 no está en la síntesis: **no pude verificar** ese matiz (es una restricción, no una ampliación; se deja para el médico) | **Sí** (matiz s/d) |
| NU37 · opinión (consenso) (J1, §3) | Síntesis: "Antes de cirugía o sedación: decirle al equipo que usa GLP-1 (NU37)" | **Sí** |
| ME12 · asociación, ME10 · opinión (C4, C5) | Síntesis: "La tirzepatida bajó la absorción de anticonceptivos orales. La semaglutida oral cambió la exposición a levotiroxina (ME10, ME12)" | **Sí** |
| NU14 · asociación (F2, nota de F) | Síntesis: "Conducta alimentaria: en la mayoría mejora o queda igual. Los atracones bajan… pocos datos sobre TCA (NU14)" | **Sí** |
| NU08 · opinión, NU18 · asociación (H4, §4) | Síntesis: "Con GLP-1 se come 16–39 % menos (NU08, NU18)" | **Sí** |
| ME13 · ensayo, ME64 · opinión (consenso) (A5, §4) | Síntesis 4.8: "Náusea, vómito, diarrea, estreñimiento: los más comunes; leves a moderados, sobre todo al subir de dosis (ME13, ME17, ME64)" | **Sí** |
| ME46 · asociación, ME47 · ensayo (E9, §3 tiroides) | Síntesis: "Ensayos sin aumento (ME47); un estudio francés sí lo asoció (ME46). Incierto" | **Sí** |
| CO18, CO19, CO20 · ensayo (F1, §6.2) | Síntesis 3.3: comer emocional, la TCC lo más prometedor (CO18); atracón, la TCC aumenta la abstinencia (CO19); programa de peso + solución de problemas mejoró IMC y depresión (CO20) | **Sí** |
| ME59 · opinión (§3, §4) | Long 2024, revisión narrativa para urgencias, N5; síntesis 4.8 "Lesión renal casi siempre por deshidratación (NU01, ME59, ME64)" | **Sí** |
| Anexo A completo | Los 60 IDs del anexo coinciden en nivel con `indice.tsv` (la auditoría mecánica da 0 tipo ≠ nivel); los cuatro sin ID (AHRQ, Luppino 2010, Spiegel 2004, Yau y Potenza 2013) se declaran s/d | **Sí** |

---

## Hallazgos

| # | Severidad | Dónde | Qué pasa | Regla | Corrección mínima propuesta |
|---|---|---|---|---|---|
| 1 | **Mayor** | §3, fila "**Desmayo**, mareo fuerte al pararse" (L~307): mensaje "Si te desmayaste, habla hoy con tu médico. Si te golpeaste, estás {confundida\|confundido} o tienes dolor de pecho, ve a urgencias."; acción "Médico el mismo día; urgencias según síntomas" | El propio 06 §9.3 (bloque que la persona lee en toda lección de síntomas) pone "te desmayas" entre lo que va a **urgencias o 911**; las lecciones (S02-L3 AYUDA-S, S00-C3) y `04` v2 (M-RB-05u "Me desmayé" → "ve a urgencias o llama al 911 ahora") ya siguen §9.3. Dos criterios dentro del mismo archivo para la misma señal; el orquestador decidió en PC-05 que manda §9.3 (lo más conservador, §1.4). | §1.4; D4 (coherencia interna y con `04`, lecciones); PC-05 | Mensaje: "Si te desmayaste, ve a urgencias o llama al 911 ahora, y que alguien te acompañe. Si solo fue un mareo fuerte al pararte y ya se te quitó, levántate despacio, toma líquidos y habla hoy con tu médico; si además tienes dolor de pecho o estás {confundida\|confundido}, ve a urgencias." Acción: "**Urgencias** si hubo desmayo · **médico el mismo día** si solo fue mareo fuerte sin desmayo". Seguimiento: "Desmayo: aviso al médico responsable ≤1 h · coach escribe a las 24 h · si pasó haciendo ejercicio, ruta M3 (`04` R-FUE-8b). Mareo sin desmayo: coach confirma ≤24 h". Fuente: agregar "criterio conservador (§1.4), igual que §9.3 y `04` M-RB-05u". |
| 2 | **Mayor** | §2.2, teach-back (L~95): "Si contesta 'le escribo a mi coach', se le explica otra vez y se vuelve a preguntar." | El currículo v3 (S00, prueba MED-3) y la lección S00-C3 (aprobada en el bloque 2) dicen: "'Le hablo a mi médico' o 'le escribo a mi coach' no se aprueba… ese dolor es Urgencias en la tabla de 06 §3". 06 solo nombra una de las dos respuestas, y es el archivo que define la prueba. | D4 (coherencia con `02` v3 y S00-C3); PC-06 | "Si contesta 'le hablo a mi médico' o 'le escribo a mi coach' (o esperar, o tomar algo y ver cómo amanece), se le explica otra vez y se vuelve a preguntar: ese dolor es **Urgencias** en la tabla del §3. No avanza hasta que lo diga con sus palabras." |
| 3 | **Mayor** | §6.4, fila "Ritual 'Tu lunes'" (L~450): "Ánimo ≤3/10 dos semanas seguidas, o una caída de 4 puntos → nivel 1–2" | En S01 no hay semana previa con qué comparar; el currículo v3 (S01, "Señales → persona") y `05` v2 (fila S01) ya aplican "primer ánimo ≤3/10 → el coach pregunta (nivel 1, umbral conservador)", y los dos citan a 06 como dueño del protocolo. El protocolo debe vivir aquí (`limites.md` §3: toda señal con ruta). | D4; `limites.md` §3; PC-04 | Agregar en esa celda, antes del umbral normal: "**S01 (primer registro de ánimo, sin comparación previa): ánimo ≤3/10 → el coach pregunta esa semana (nivel 1; umbral conservador porque aún no hay con qué comparar).** Desde S02: ánimo ≤3/10 dos semanas seguidas, o una caída de 4 puntos → nivel 1–2 (umbral propuesto, s/d)." |
| 4 | Menor | §7.5, los dos textos automáticos (L~537 y L~541); §3 "Regla para el coach" (L~288); §9.2 "versión corta cuando va en… mensaje automático" (L~627) | `05` §1.2 fija que **todo** mensaje que manda el sistema empieza con "Mensaje automático de Lunes:" (o "Mensaje automático:" si la persona pidió vista previa discreta, CON-1) y nunca habla como el coach; `04` §2.4 adoptó la regla. Los textos de §7.5 no llevan la etiqueta, y §3 no dice qué pasa cuando el mensaje de foco rojo lo manda el sistema desde el registro (`04` M-RB-05u). Decisión del orquestador (PC-12): la etiqueta se antepone en 06. | D4 (una regla, no dos); PC-12 | §7.5: anteponer "Mensaje automático de Lunes: " a los dos textos y agregar la nota "(o 'Mensaje automático:' si la persona pidió vista previa discreta, CON-1; regla de `05` §1.2)". §3, después de "Regla para el coach": "**Quién lo manda:** si la señal llega por el registro (`04` M-RB-05u) o fuera de horario, el mensaje modelo sale automático y antepuesto con 'Mensaje automático de Lunes:' (regla de `05` §1.2); si lo escribe el coach, va sin etiqueta. El contenido es el mismo." §9.2: agregar "(antepuesta la etiqueta 'Mensaje automático de Lunes:' cuando lo manda el sistema)". |
| 5 | Menor | §3, fila "**Dolor de pecho o falta de aire** en reposo o al hacer poco esfuerzo" (L~309) | `04` v2 R-FUE-8 y M-RB-06 (que citan a 06 §3) mandan a urgencias también el dolor u opresión en el pecho o la falta de aire **que empieza con el ejercicio y no se quita al parar**, y después pasan a la persona a ruta M3. La fila de 06 solo nombra "en reposo o al hacer poco esfuerzo"; el caso del ejercicio queda implícito en E3. | D4 (coherencia con `04` R-FUE-8; README regla 7) | Señal: "Dolor u opresión en el pecho, o falta de aire, en reposo o al hacer poco esfuerzo, **o que empieza con el ejercicio y no se quita al parar**". Seguimiento: agregar "si pasó con ejercicio: ruta de movimiento M3 hasta el visto bueno de su médico (`04` R-FUE-8); si el dolor se quitó al parar: médico el mismo día y M3 (E3)". |
| 6 | Menor | §7.5, dentro de los dos textos que llegan a la persona: "[línea de crisis — por confirmar por psicología/Carlo — s/d en el repo]" y "[… por confirmar por psicología/Carlo, s/d en el repo]" | El README de lecciones (regla 9) fija el marcador "[línea de crisis — por confirmar]" sin notas internas dentro del texto para la persona; §7.6 ya trae la nota completa. | README regla 9; D4 | Usar "[línea de crisis — por confirmar]" en los dos textos; la aclaración "por psicología/Carlo, s/d en el repo" se queda en §7.6, donde ya está. |
| 7 | Menor | §11, D3, recomendación: "…(§1.1, M3)" | El bloque de consentimiento se renombró de M1–M4 a CON-1…CON-4 (§2.3 lo dice); "M3" hoy es la ruta de movimiento "visto bueno médico primero". §1.1 ya dice "CON-3". | D4 (referencias exactas) | "(§1.1, CON-3)". |
| 8 | Menor | Resumen para Carlo, "Lo que necesito que decidas": "12 puntos en el §11" | §11 tiene 13 decisiones (D1 a D13); las 13 están en `09` (A-1, A-2, A-4, A-5, A-6, A-7, A-8, B-4, B-5, B-6, B-10, B-11, B-12). | D2 | "13 puntos en el §11 (D1 a D13)". |
| 9 | Menor | Estado (línea 3): "Fecha: 2026-11-23", sin número de versión | Igual que rev-3 #13: hace falta la versión para saber qué revisó quién. | T8 | "Fecha: 2026-12-02 (versión 2, con los cambios de la revisión de la segunda corrida; versión 1: 2026-11-23)". |
| 10 | Menor | §5.3, fila "Después de abrir", paréntesis "(Referencia para el coach: Wegovy y Ozempic 6 semanas; Saxenda y Victoza 1 mes; Mounjaro 30 días…)" | Es información correcta (verificada en RG11, RG13 y RG19) y está marcada como referencia interna, pero va dentro de la columna "Qué se puede decir", que es el texto que el coach puede compartir; una lectura rápida podría llevarla a la persona con nombres de marca (`limites.md` §1 y README de lecciones: nada de marcas en texto para la persona). | B1 (prevención); C3 | Mover el paréntesis a la columna "Fuente" como nota interna: "Referencia interna para el coach, no se manda a la persona: …" y dejar en "Qué se puede decir" solo "Cada producto tiene un tiempo de uso después del primer uso; pasado ese tiempo se desecha aunque quede líquido. El coach siempre remite al instructivo del producto de la persona." |

**Pendientes de coherencia PC-04, PC-05, PC-06, PC-07, PC-12:** PC-04 abierto → se cierra con #3. PC-05 abierto → se cierra con #1. PC-06 abierto → se cierra con #2. PC-12 abierto → se cierra con #4. **PC-07 (informativo, no se cambia sin el médico):** la fila "Dolor en la parte alta derecha de la panza, fiebre, piel u ojos amarillos" es clara tal como está ("Esto lo tiene que ver un médico hoy. Si tienes fiebre o te ves {amarilla\|amarillo}, ve a urgencias ahora. Si no, llama hoy a tu médico."); S02-L3/T6 la copia fiel. Queda como pregunta para el médico responsable (simplificar o no), sin cambio en esta vuelta.

**Terapia (D-05) y términos vigilados:** "terapia" aparece 7 veces (L47, L52, L75, L406, L414, L435, L510); las 7 cumplen D-05: L52 es la fórmula exacta ("'Terapia' solo la da psicología con cédula"); L47, L406 y L510 son negaciones ("no da terapia"); L75 es la psicóloga ("da terapia si corresponde"); L414 y L435 son frases de la persona ("creo que necesito terapia", "pide terapia"). Ninguna nombra una técnica como "terapia X" en texto para la persona. "Marca comercial" (10): L158 y L239 van en la columna Fuente (IPP y alertas de COFEPRIS), L389 es la referencia interna de §5.3 (hallazgo #10, se mueve de columna), L758 y L760 están en el Anexo B (errores de fuentes, interno): ninguna en texto para la persona. "Clics" (5): L350 es la regla "nunca… clics" y L371 es la pregunta de la persona y la respuesta que **no** explica cómo contarlos; cumplen. "Semáforo" (75 según la auditoría, que cuenta "Verde", "Amarillo" y "Rojo"): son las rutas de triaje interno del tamizaje; §23 dice de forma explícita que la persona nunca ve un color y que no tiene relación con clasificar comida; cumple `limites.md` §6. "Noom" (37): referencias internas al informe y al benchmark (§5, §6, §7), ninguna en mensaje para la persona. "Porcentaje" (4): 12.7 % (NU23), 16–39 % (NU08, NU18), 100 % (indicador del informe Noom), "+4 por 1,000": todas con cita.

---

## Cumple sin hallazgos

- **A1/A2.** 219 citas con ID real y tipo igual al nivel del índice (0 tipo ≠ nivel); las 22 afirmaciones regulatorias cotejadas con el texto de la IPP coinciden, y las 25 de evidencia también; lo sin fuente va como s/d o "[por confirmar]" (tiempos de respuesta, umbrales de horas y días, teach-back AHRQ, Luppino, Spiegel, "no dar nada por boca", procedimiento de denuncia). El Anexo B registra seis errores o huecos de las fuentes para `preguntas-y-decisiones.md`.
- **A3.** Nada inventado: el 911 se marca como dato general a confirmar; línea de crisis, apoyo por violencia, psicóloga, médico responsable y horario van como "[por confirmar]"; los ítems de SCOFF, BES y PHQ no se reproducen y se dice que no están en el repo; las frases de §6.1 se declaran redacción propia.
- **A4.** Sin P-códigos; `05-pacientes-mexico/` solo como tema (menstruación, §4).
- **B1 (salvo #10).** Sin dosis, ajustes, conversiones ni marcas en texto para la persona; A5 pregunta la etapa y nunca la dosis; el guion de §5 devuelve toda pregunta de dosis al médico sin opinar; "clics" solo para negarlo; dosis dorada atribuida al fabricante (RG19) y no a la IPP mexicana; la ruta de costo prohíbe sugerir marcas, farmacias o descuentos; Lunes no receta ni recomienda médicos concretos.
- **B2.** Cada decisión clínica tiene dueño en §1.7; el coach "no diagnostica, no interpreta estudios, no opina de dosis"; instrumentos y crisis son de psicología; proteína y líquidos con enfermedad renal los pone el médico.
- **B3 (salvo #1, #5).** Toda señal tiene mensaje literal, acción, dueño, tiempo y fuente; los tiempos de §8.1 son los que `04` v2 y `05` v2 citan (nivel 1 ≤24 h hábiles; nivel 2 coach ≤4 h, derivación el mismo día, profesional ≤24 h o ≤72 h; nivel 3 automático en segundos, coach ≤15 min, aviso ≤1 h); §1.4 "ante la duda se sube"; §8.3 alarma si el profesional no confirma recepción; §8.4 pausa el reclutamiento ante un incidente grave; la hipoglucemia solo con insulina o sulfonilureas y con el plan del médico.
- **B4.** Sin retención disfrazada: §1.6 apaga los automáticos de "¡no te rindas!" y los de cobro con una alerta abierta; el mensaje Rojo no es "un no para siempre"; el producto no regulado se trata "sin regañar"; adherencia = plan acordado con su médico.
- **B5.** §10: datos sensibles con consentimiento expreso y por escrito, cinco consentimientos separados, mínimo necesario (etapa y no dosis), registro por código, qué no se pide por WhatsApp, cuenta de trabajo del coach, vista previa discreta, "¿es seguro que te escriba por aquí?" en violencia.
- **B6.** Noom solo como arquitectura (criterios de inclusión del informe §5, escalamiento §6, indicadores §7) y como hueco a cubrir (§3.9, §3.10, §3.12 #6); Macklin H7, H8, H12, H13 como técnica, sin texto copiado.
- **B7.** Distingue ensayo, asociación, opinión, consenso y regulatorio, y marca "s/d" lo operativo.
- **C1–C3.** Español de México, "tú", frases cortas, "por qué te preguntamos" en cada ítem del tamizaje; ejemplos locales (farmacia, tianguis, "compuesto", frijoles de olla, nopales, caldo de pollo); palabras vetadas solo negadas.
- **D1 (salvo #9).** Estado en la primera línea; "pendiente de revisión" por sección y por profesional (médico, psicóloga, nutrióloga en §4, abogado en §10).
- **D2.** "Todo este documento es PROPUESTA"; D1 a D13 con 2–3 opciones y recomendación; las 13 coinciden en opciones y recomendación con `09` (ver tabla de fuentes).
- **D4 (salvo #1–#8).** Las 46 referencias "06 §x.y" que hacen los demás entregables apuntan a secciones que existen (comprobación mecánica); las preguntas del tamizaje que cita el currículo S00 y las lecciones S00–S02 existen con ese texto; CON-1…CON-4 renombrados de forma consistente salvo #7.
- **D6.** Abre con "Resumen para Carlo" y cierra con §11 y los Anexos A y B.

---

## Cobertura frente a `encargo.md` (entregable 6)

| Qué pide el encargo | Dónde está en 06 | Estado |
|---|---|---|
| Tamizaje de entrada | §2.1 cómo se aplica (formulario web, revisión humana, respuesta inmediata al riesgo, repetición en S04/S08/S12, llamada de bienvenida); §2.2 teach-back; §2.3 trece bloques (CON, A–L) con pregunta, "por qué te preguntamos", ruta y fuente; §2.4 rutas Verde/Amarillo/Rojo con mensaje modelo; §2.5 criterios de inclusión y exclusión | Cubierto (alinear el teach-back: #2) |
| Respuestas que activan derivación | §2.3 columna "Qué ruta activa" en cada ítem; §6.1 frases y nivel mínimo; §6.2 niveles 0–3 con lo que hace el sistema, el coach y a quién deriva; §6.4 dónde se detecta (lecciones, quizzes, ritual, chat, registro, grupos); §8.3 estados de la derivación | Cubierto (regla de S01: #3) |
| Focos rojos del medicamento y qué se le dice a la persona | §3: 18 señales con mensaje modelo literal, tipo de acción (urgencias / médico el mismo día / próxima consulta), seguimiento con quién y cuándo, y fuente; §4 síntomas esperados con qué puede hacer la persona y cuándo pasa a una persona; §5 preguntas de dosis sin dar dosis; §9.3 bloque "Cuándo pedir ayuda" para lecciones de síntomas | Cubierto (desmayo: #1; dolor de pecho con ejercicio: #5; etiqueta de automáticos: #4) |
| Protocolo de crisis | §7.1 pasos del coach con riesgo inmediato y sin riesgo inmediato; plan de seguridad mínimo de 5 puntos; §7.2 frases modelo; §7.3 qué no hacer; §7.4 registro del incidente; §7.5 fuera de horario y respuesta automática de crisis; §7.6 líneas de ayuda (marcadas por confirmar) | Cubierto (marcadores: #6; etiqueta: #4) |
| Criterios transversales | Ver "Cumple sin hallazgos" y hallazgos #1 a #10 | Cumple salvo lo listado |

**Notas de Carlo que le tocan a 06:** "síntomas esperados y focos rojos" (§3 y §4); "aplicarse correctamente" (§5.3, lo que sí se puede compartir según el instructivo, y la derivación de la técnica al médico); "qué pasa al dejar el medicamento" (§5.2 "Quiero dejarlo", con el rebote citado); registro de ánimo y conducta alimentaria (§6.4, umbrales que `04` y `08` usan).

---

## Notas de coordinación para el orquestador

1. **PC-04, PC-05, PC-06, PC-12** se cierran en esta misma vuelta con #3, #1, #2 y #4. PC-07 queda abierto como pregunta para el médico responsable (no cambia nada).
2. **`04` v2 M-RB-05u:** cuando #1 quede aplicado, la nota "(… `06` §3 se alinea en PC-05)" del motor queda vieja; cambiarla en el bloque 7 a "(igual que `06` §3 y §9.3)". Registrar como PC-15.
3. **`07` H (movimiento):** al revisar E7 en este bloque, confirmar que la regla de dolor de pecho durante el ejercicio dice lo mismo que `04` R-FUE-8 y que la fila corregida de 06 §3 (#5).
4. **`09` A-4 (horario y guardia):** 06 D3 y 09 A-4 coinciden; cuando Carlo decida, la frase de §1.1 "Fuera de nuestro horario nadie de Lunes lee los mensajes" solo se publica si elige la opción sin guardia.
5. **Anexo B de 06** (seis errores o huecos de fuentes) debe pasar a `preguntas-y-decisiones.md` en el bloque 7; verificar que ya estén (la v1 los pudo haber registrado).
6. **`08`:** 06 §6.4 fija los umbrales de ánimo (≤3/10 dos semanas o caída de 4 puntos; S01 con la regla nueva) y los tamizajes en S04, S08, S12; confirmar en el bloque 5 que `08` usa los mismos.

---

## Segunda vuelta · 2026-12-02

**Veredicto: APROBADO** (0 bloqueantes · 0 mayores · 0 menores abiertos). Revisor de la segunda vuelta: orquestador (Fable), por D-08; las correcciones las aplicó el orquestador con el reporte de la primera vuelta ya escrito. Cada hallazgo se verificó releyendo la línea corregida y, donde aplica, la fuente con la que debe coincidir (RG12 y RG14 se abrieron además para el #10).

| # | Corregido | Cómo quedó (verificado en `06` v2) |
|---|---|---|
| 1 | Sí | §3 fila "Desmayo": mensaje "Si te desmayaste, ve a urgencias o llama al 911 ahora, y que alguien te acompañe. Si solo fue un mareo fuerte al pararte y ya se te quitó, levántate despacio, toma líquidos y habla hoy con tu médico; si además tienes dolor de pecho o estás {confundida\|confundido}, ve a urgencias."; acción "Urgencias si hubo desmayo · médico el mismo día si solo fue mareo fuerte sin desmayo"; seguimiento con aviso ≤1 h, ruta M3 si fue con ejercicio (`04` R-FUE-8b) y nota "Criterio conservador (§1.4), igual que §9.3 y `04` M-RB-05u". Coincide con §9.3, S02-L3 AYUDA-S y `04` v2. **PC-05 cerrado.** |
| 2 | Sí | §2.2: "Si contesta 'le hablo a mi médico' o 'le escribo a mi coach' (o esperar, o tomar algo y ver cómo amanece), se le explica otra vez y se vuelve a preguntar: ese dolor es **Urgencias** en la tabla del §3. No avanza hasta que lo diga con sus palabras." Coincide con `02` v3 S00 y S00-C3. **PC-06 cerrado.** |
| 3 | Sí | §6.4 fila Ritual: "**S01 (primer registro de ánimo, sin comparación previa): ánimo ≤3/10 → el coach pregunta esa semana (nivel 1; umbral conservador porque aún no hay con qué comparar).** Desde S02: ánimo ≤3/10 dos semanas seguidas, o una caída de 4 puntos → nivel 1–2…". Coincide con `02` v3 S01 y `05` v2 fila S01. **PC-04 cerrado.** |
| 4 | Sí | §3 párrafo nuevo "Quién lo manda" (automático con "Mensaje automático de Lunes:" o "Mensaje automático:" con CON-1; del coach sin etiqueta; mismo contenido). §7.5: los dos textos empiezan con "Mensaje automático de Lunes:" y la nota explica la variante CON-1 y cita `05` §1.2 y `04` §2.4. §9.2: la versión corta automática lleva la etiqueta antepuesta. **PC-12 cerrado.** |
| 5 | Sí | §3 fila dolor de pecho: señal "Dolor u opresión en el pecho, o falta de aire, en reposo o al hacer poco esfuerzo, **o que empieza con el ejercicio y no se quita al parar**"; seguimiento con ruta M3 (`04` R-FUE-8) y el caso "se quitó al parar → médico el mismo día y M3 (E3)". Coincide con `04` R-FUE-8, M-RB-06 y README regla 7. |
| 6 | Sí | §7.5: ambos textos usan "[línea de crisis — por confirmar]"; la aclaración queda en la nota en cursiva y en §7.6. |
| 7 | Sí | §11 D3: "(§1.1, CON-3)". |
| 8 | Sí | Resumen para Carlo: "13 puntos en el §11 (D1 a D13)". |
| 9 | Sí | Estado: "Fecha: 2026-12-02 (versión 2, con los cambios de la revisión de la segunda corrida; versión 1: 2026-11-23)". |
| 10 | Sí | §5.3 fila "Después de abrir": la columna "Qué se puede decir" quedó sin marcas; la referencia pasó a la columna Fuente como nota interna por molécula ("semaglutida inyectable 6 semanas (RG11, RG12); liraglutida 1 mes (RG13, RG14); tirzepatida 30 días (RG19, IPP mexicana s/d)"), con la frase "no se manda a la persona ni se nombran marcas en el chat". Verificado en las IPP: RG12 "se conserva hasta 6 semanas", RG14 "puede almacenarse por 1 mes". Ya no queda ninguna marca comercial fuera de las columnas Fuente y del Anexo B. |

**Auditoría mecánica tras corregir:** 36 archivos, 1,998 citas, 0 IDs inexistentes, 21 tipo ≠ nivel (las mismas excepciones aceptadas: CO53 `marco`, NU04 `opinión (buena práctica de guía)`). `06`: 219 citas, 0 IDs inexistentes, 0 tipo ≠ nivel. Grep de las cadenas viejas ("habla hoy con tu médico. Si te golpeaste", "§1.1, M3)", "12 puntos", "por confirmar por psicología/Carlo", "Wegovy y Ozempic 6"): 0 apariciones. La etiqueta "Mensaje automático de Lunes" aparece en §3, §7.5 (×2) y §9.2.

**Qué no se tocó a propósito:** la fila "Dolor en la parte alta derecha de la panza" (PC-07, pregunta para el médico responsable); los tiempos de respuesta (ya coinciden con `04` y `05`); las 13 decisiones (coinciden con `09`); el Anexo B (pasa a `preguntas-y-decisiones.md` en el bloque 7). Lo que sigue abierto es de otros archivos: nota de coordinación 2 (`04` M-RB-05u, nota vieja sobre PC-05 → PC-15), 3 (`07` H, se revisa en este bloque), 5 y 6 (`08`, bloque 5).
