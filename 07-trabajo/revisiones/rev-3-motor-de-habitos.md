# Revisión 3 · Motor de hábitos (E4) · 2026-12-02

**Veredicto (primera vuelta): RECHAZADO** (0 bloqueantes · 3 mayores · 10 menores). **Segunda vuelta (2026-12-02): APROBADO**, los 13 hallazgos corregidos; ver el final del archivo.

Estado: `terminado` · Revisor: **orquestador (Fable), por la decisión D-08** (`decisiones-de-ejecucion.md`: el servicio de sub-agentes falló cuatro veces seguidas; la revisión y la corrección las hizo la misma persona, separadas en el tiempo y con este reporte escrito antes de corregir). Protocolo: `00-protocolo-de-revision.md`. Entregable revisado: `07-trabajo/04-motor-de-habitos.md`, versión 1 (fecha interna 2026-11-23, 934 líneas), leído completo.

Por qué se rechaza: el motor está bien construido (registro mínimo con tiempos, reglas de progresión exactas, días perdidos sin ningún castigo, plan de recaída de 7 renglones, mapa de antojos, señales con ruta y 11 decisiones para Carlo que coinciden con `09`), pero quedan tres hallazgos mayores: un mensaje automático de seguridad (desmayo) que manda a "médico hoy" cuando lo que la persona lee en AYUDA-S dice "urgencias o 911"; la acción de la semana 3 escrita distinto que en el currículo v3 ya aprobado (cambia el criterio de "semana con tu acción"); y el registro de sueño de S12 que el currículo y el mapa ya piden y el motor no enciende (PC-03). Todos se corrigen con cambios de una o dos líneas.

---

## Fuentes abiertas

| Archivo | Qué se leyó |
|---|---|
| `07-trabajo/revisiones/00-protocolo-de-revision.md`, `00-comprension.md` (T1–T8, C6, C17), `00-guia-del-equipo.md`, `decisiones-de-ejecucion.md` (D-05, D-07, D-08), `revisiones/pendientes-coherencia.md` (PC-03, PC-05) | Completos |
| `06-reglas-y-limites/limites.md`; `02-programa-lunes/notas-carlo-2026-11-19.md`; `00-empieza-aqui/encargo.md` (entregable 4), `decisiones.md` (abiertas 4 y 5) | Completos |
| `07-trabajo/02-curriculo.md` (v3) | "Cómo leer cada semana", "Pasos y caminata", S00, S01, S02, S03 (acción principal y prueba), S04-R, S05, S08-L5, S09 (EJE-1 en S09-R), S10, S12-R, matriz |
| `07-trabajo/01-mapa-del-programa.md` (v3) | §3.2, §4.4, §8, §10; EJE-1, PRO-3 |
| `07-trabajo/03-lecciones/semana-01.md` (S01-R: R1.3, R1.4, R1.4b, R3.2, R3.3, Paso 3b, rutas) y `semana-02.md` (S02-R: R1.5, R3.2, Paso 5) | IDs y textos que citan de `04` |
| `07-trabajo/05-acompanamiento-humano.md` §5.1, §5.3 (escalera, R-0 a R-4), nota 9 | Coherencia del reenganche |
| `07-trabajo/06-seguridad-clinica.md` §3 (filas desmayo, deshidratación, dolor de pecho, hipoglucemia), §6.4 (umbral de ánimo), §8.1 (tiempos por nivel), §8.3 (estados) | Rutas y tiempos |
| `07-trabajo/07-nutricion-y-movimiento.md` F.7, F.8, G.4, H.3, H.4, H.5, I-6 | Pasos, caminata, fuerza, registro detallado |
| `07-trabajo/09-decisiones-para-carlo.md` bloque D (D-7 a D-12), C-1 a C-4, C-12 | Propuesta vs decisión |
| `03-evidencia/papers/pubmed-2026-11-20/indice.tsv` | Nivel de los IDs citados (ver tabla) |
| `03-evidencia/investigacion-pubmed-glp1-2026-11-20.md` §1.2, §2.2, §3.4 | Contenido de CO39, CO45, CO46, CO47, CO48, CO49, CO50, CO51, CO52, CO54, CO55, CO17, CO35, CO37, CO38, CO58, CO59, EJ11, EJ13, EJ17, EJ23, EJ25, EJ26, EJ27, EJ28, NU02, NU44 |
| `03-evidencia/macklin-method/herramientas-macklin-2026-11-20.md` H2, H3, H5, H7, H11, H12 | Técnica vs texto |
| `04-benchmark-noom/como-funciona-noom-y-como-replicarlo.md` §3.4, §3.9, §3.10, §3.12, §4.2 | Lo que no se copia |
| `03-evidencia/noom/matriz-evidencia-papers-noom.md` N15, N18, N46 | Asociaciones |
| Auditoría mecánica (`py 07-trabajo/herramientas/auditoria-citas.py 07-trabajo .`) | `04`: 66 citas, 0 IDs inexistentes, 1 tipo ≠ nivel (CO53 `marco`, excepción aceptada) |

---

## Citas verificadas (ID → qué dice la fuente → coincide)

| ID · tipo (dónde en 04) | Qué dice la fuente en el repo | Coincide |
|---|---|---|
| CO39 · ensayo (P6, §3.3) | Keller 2021, N2: señal de rutina = señal de hora; mediana de 59 días para la automaticidad | **Sí** |
| CO48 · ensayo (P1, MH3) | Madigan 2015, N1: pesarse dentro de un programa suma (−1.7 kg); diario o semanal da igual; mejor con alguien a quien rendir cuentas | **Sí** |
| CO49 · asociación, CO50 · ensayo (MH3) | Benn 2016 (N3): pesarse no se asocia a malestar; Steinberg 2014 (N2): pesarse a diario es seguro | **Sí** |
| CO52 · ensayo (MH3) | Wing 2006, N2: autorregulación y pesaje diario reducen el rebote en mantenimiento | **Sí** |
| CO45 · ensayo (P7) | Adriaanse 2011, N1: si-entonces mejor para agregar (d=0.51) que para quitar (d=0.29) | **Sí** |
| CO46 · ensayo (§4.7) | Silva 2018, N1: si-entonces aumentan la actividad física | **Sí** |
| CO47 · asociación (P1) | Burke 2011, N3: registrar se asocia con perder peso | **Sí** |
| CO51 · ensayo (P1) | Chew 2023, N1: app + coach −2.2 kg | **Sí** |
| CO03 · opinión (P1) | Wadden 2023, N5: con los fármacos nuevos, menos "contar", más calidad, actividad y mantenimiento | **Sí** |
| N46 · asociación (P1) | Matriz: adherencia a registros y peso; "no validar una dosis obligatoria de registro" | **Sí** |
| CO54 · ensayo (P2, §2.2, §8.3) | Samdal 2017, N1: metas, automonitoreo, retroalimentación, tareas graduales | **Sí** |
| CO35 · ensayo, CO30 · ensayo (P6) | Cleo 2020 (N1): programas de hábitos −1.4 kg; Kliemann 2017 (N2): autorregulación y automaticidad median el efecto | **Sí** |
| CO37 · opinión, CO38 · opinión (P6, §7) | Gardner 2021 y 2015, N5: los hábitos viejos persisten y regresan con el contexto | **Sí** |
| CO55 · ensayo, CO17 · ensayo (P11, §6) | Preuhs 2026 (N1): técnicas ayudan a bajar, sin efecto en mantener; Cooper 2010 (N2): TCC contra el rebote no lo evitó a 3 años | **Sí** |
| CO58 · asociación, CO59 · asociación (§6) | Varkevisser 2019 y Paixão 2020, N3: qué predice mantener; la actividad física es lo más constante | **Sí** |
| EJ25 · asociación, EJ26 · asociación (R-PAS-8) | Paluch 2022 (N3): 6,000–8,000 pasos en ≥60 años, 8,000–10,000 en <60; Ding 2025 (N3): ~7,000 pasos −47 % de mortalidad vs 2,000 | **Sí** (techos por edad y meta intermedia correctos) |
| EJ11 · opinión (consenso) (R-MIN-4) | ACSM 2009, GB: >250 min/semana se asocia a mejor mantenimiento | **Sí** |
| EJ13 · ensayo (guía) (R-MIN-3) | OMS 2020, GA: 150–300 min/semana + fuerza | **Sí** |
| EJ17 · ensayo (§2.10) | Beaulieu 2021, N1: el ejercicio casi no cambia lo que se come | **Sí** |
| EJ23 · ensayo (§3.3) | Deller 2026, N1: el ejercicio evita ~46 % de la pérdida de masa libre de grasa | **Sí** |
| EJ27, EJ28 · opinión (consenso) (§4.0) | ACSM 2015 y 2022, GB: tamizaje antes de empezar; precauciones por complicación | **Sí** |
| NU02 · opinión (consenso) (§4.5) | Sievenpiper 2026, GB: líquidos >2 L/día; más con diarrea, vómito, ejercicio o calor | **Sí** (ver menor #10 sobre "8 vasos = más de 2 L") |
| NU01 · opinión (consenso) (P8) | Mozaffarian 2025, GB: con GLP-1, riesgo de comer muy poco y perder músculo | **Sí** |
| N18 · asociación (§5.5) | Matriz: trayectorias a 16 semanas y registro temprano; "clústeres descriptivos… no causalidad"; cribado de resumen. El motor lo dice así y marca como no verificable el detalle "semana 2" del benchmark | **Sí** |
| N15 · asociación (§2.3) | Matriz: apreciación corporal y autocompasión mejoran, un brazo, sin control | **Sí** |
| CO67 · asociación, CO56 · asociación, CO57 · ensayo, CO65 · opinión (P10, §8.3) | Baykoca 2026 (N3); Teixeira 2015 (N3); Ntoumanis 2021 (N1); Teixeira 2012 (N5) | **Sí** |
| "+300" (§4 encabezado, R-PAS-2) | Citado como [encargo.md · opinión (ejemplo del encargo)] [lo-determinante §5.7 · opinión], "no es una decisión de Carlo… no está probada como regla"; coincide con `07` H.3 | **Sí** |
| H2, H3, H5, H7, H11, H12 (§6, §7) | Técnica de Macklin con preguntas y textos propios: las dos preguntas de la noche son redacción de Lunes; el mapa usa preguntas propias (hora, dónde, con quién, haciendo qué, desde cuándo); las preguntas tras un tropiezo son las de Lunes; H12 sin opinar sobre dosis | **Sí** (sin copia) |
| Noom (§5.1, §8.2, P4) | No hay NoomCoin, Semillas, niveles "×posibilidades", rachas, "Me comprometo", plan SOS ni congelación de racha; se toma solo el tope diario, la acción fuera de la app y la progresión al cumplir; el reporte semanal no se condiciona a registrar (al revés que Noom §3.12 #5) | **Sí** (sin copia) |

---

## Hallazgos

| # | Severidad | Dónde | Qué pasa | Regla | Corrección mínima propuesta |
|---|---|---|---|---|---|
| 1 | **Mayor** | §2.4, M-RB-05u, opción "Me desmayé" (y §9 S-1 no lo lista) | El mensaje automático dice "si te desmayaste, habla hoy con tu médico. Si te golpeaste… ve a urgencias". Lo que la persona lee en AYUDA-S (`06` §9.3, S00-C3, S02-L3) dice "te desmayas → **urgencias o 911**". `06` tiene las dos versiones (§3 vs §9.3); el orquestador decidió en PC-05 que manda §9.3 (la más conservadora, `06` §1.4). Un mensaje automático de seguridad no puede decir algo distinto de la tarjeta que la persona ya leyó. | B3 (`limites.md` §3); D4 (coherencia con `06` §9.3); PC-05 | "**Me desmayé** → 'Mensaje automático de Lunes: si te desmayaste, ve a urgencias o llama al 911 ahora. Que alguien te acompañe.' (Igual que `06` §9.3; `06` §3 se alinea en PC-05.)" Agregar "desmayo" a la lista de S-1. |
| 2 | **Mayor** | §3.2, fila S03, "Acción estándar" ("Proteína un escalón arriba de su punto de partida, 5 días") y §4.4 | El currículo v3 (aprobado) fija la acción principal de S03 como **"proteína en cada comida 5 días (se marca sí/no en el registro base)"** y la prueba NUT-6 pide proteína en al menos 3 tiempos (o lo que marque su plan). El motor pone como estándar "un escalón arriba", así que el coach tendría dos criterios para decidir si la semana cuenta como "semana con tu acción". La escalera de §4.4 es buena para quien parte de 0–1 comidas, pero debe ser la versión chica, no la estándar. | D4 (coherencia con `02` v3, que manda); T8 | S03, estándar: "Proteína en las 3 comidas principales, 5 días (currículo S03); se marca sí/no en RB-1". Chica: "Un escalón arriba de su punto de partida (§4.4), 5 días; cuenta igual". En §4.4, antes de la tabla: "La escalera es para quien parte de 0 o 1 comidas con proteína: fija su versión chica de cada semana. La acción estándar del currículo es llegar a las 3 comidas (escalón 3)". |
| 3 | **Mayor** | §2.2 (fila S12), §2.6 RS-4 (nota), §3.2 (fila S12, "Qué se registra") | El currículo v3 (S12-R) y el mapa (PRO-3) ya piden **registro de sueño de 7 días en S12**, con la misma pregunta que S10, para que el tablero S00 vs S12 tenga el cambio de sueño que Carlo pidió registrar. El motor solo lo enciende en S10 (**PC-03**). | D3 (progreso integral de las notas de Carlo); D4; PC-03 | §2.2 S12: "Cintura · **sueño 7 días (misma pregunta que S10)** · tablero S00 vs S12 · Mi plan de regreso completo". RS-4 nota: "En S10 **y S12**, registro de 7 días (horas y cómo despertó)". §3.2 S12, "Qué se registra": "Mi plan de regreso; sueño 7 días". Cerrar PC-03. |
| 4 | Menor | Encabezado (archivos hermanos): "usa las reglas de reenganche del §5.4" | Las reglas RE-1…RE-8 están en **§5.5**; §5.4 es la escalera de mensajes. Las lecciones citan "RE-1 de `04` §5.5". | D4 (referencias exactas) | "usa las reglas de reenganche del §5.5". |
| 5 | Menor | §2.3, nota final ("El currículo S01 se está corrigiendo para usar esta misma redacción"); §12, párrafo inicial ("el currículo se está corrigiendo") | Notas desactualizadas: el currículo v3 (S01-R) ya usa las dos preguntas con esta redacción. | D1 | Quitar la frase de §2.3; en §12 cambiar por "el currículo v3 ya usa esta redacción (2026-12-01)". |
| 6 | Menor | §2.2, fila S01 ("Primer registro semanal (peso, ánimo…, medicamento)") | S01-R hace **cada semana** la pregunta de cuidado (RS-7, conducta alimentaria), como dice la propia tabla RS-7 ("Cada semana") y `semana-01.md` R1.4. La fila S01 la omite. | D4 (coherencia interna y con S01-R) | "…(peso, **ánimo de 0 a 10**, medicamento según su plan y **pregunta de cuidado RS-7**, cada semana desde aquí)". |
| 7 | Menor | §2.4, M-RB-09, "Pie fijo, una vez por semana" | La lista corta de focos rojos del pie no incluye dolor u opresión en el pecho ni falta de aire; la regla sistémica 7 del README de lecciones pide que toda lista de focos rojos los traiga. | B3; README regla 7 | "…Si un día tienes dolor u opresión en el pecho o falta de aire, dolor muy fuerte de panza, vómito que no para o te sientes {confundida\|confundido}, no esperes este mensaje: ve a urgencias o llama al 911." |
| 8 | Menor | §2.4, cierre de "toda rama emocional"; §6.2, cierre fijo de la plantilla | El marcador dice "[línea de crisis — por confirmar, `06` D4]": una referencia a archivo dentro de un texto que llega a la persona si no se sustituye. El README fija el marcador como "[línea de crisis — por confirmar]". | README regla 9 y "Pendientes que no se inventan" | Usar "[línea de crisis — por confirmar]" en ambos; la referencia a D4 va en una nota interna. |
| 9 | Menor | §3.3 (fila Fase 2: "se comprueba en S08 (EJE-1)"); §4.3 ("Criterio de EJE-1 (currículo S08)") | El currículo v3 y el mapa comprueban EJE-1 en **S09-R** (S08 no ha terminado ese lunes), con el criterio "≥2 sesiones/semana en 3 de las 4 semanas S05–S08". | D4 | "se comprueba en S09-R (EJE-1)"; "Criterio de EJE-1 (se anota en S09-R, currículo S09)". |
| 10 | Menor | §4.5, meta por defecto "8 vasos (más de 2 litros)" | Ocho vasos de 250 mL son 2 litros, no "más de"; NU02 pide >2 L/día. La nutrióloga fija vasos y tamaño. | A1 (precisión); pendiente de nutrióloga | "8 vasos de unos 250 mL (≈2 litros; el consenso pide más de 2 L al día, así que la nutrióloga fija el número y el tamaño de vaso) [NU02 · opinión (consenso)]". |
| 11 | Menor | "Resumen para Carlo" y §9 S-1: "dolor u opresión en el pecho o falta de aire **que no se quita al parar**" | Esa redacción es la del ejercicio (R-FUE-8). Para el registro general y las listas de focos rojos la regla es "en reposo o con poco esfuerzo → 911" (`06` §3, README regla 7). Tal como está, alguien con dolor de pecho en reposo podría leer que debe "esperar a que se quite". | B3; D4 | Resumen y S-1: "dolor u opresión en el pecho, o falta de aire en reposo o con poco esfuerzo (o que no se quita al parar, si estaba haciendo ejercicio) → urgencias o 911, siempre". |
| 12 | Menor | §12, nota 1 ("`07` G.4 pone la práctica de 3 días en semana 3 o 4") | Ya no es cierto: `07` G.4 dice "Todos, en S05". La nota quedó vieja. | D1 | Cambiar a "Resuelto: `07` G.4 ya pone la práctica en S05, igual que el mapa y el currículo". |
| 13 | Menor | Estado (línea 3) | Fecha 2026-11-23, sin número de versión. | T8 | "Fecha: 2026-12-02 (versión 2, con cambios de la revisión de la segunda corrida)". |

**Nota que no es hallazgo de 04:** §5.4 y `05` §5.3 coinciden (tarjeta automática + **R-1 del coach** el día 3; R-2, R-3, R-4 a los 7, 14 y 30; máximo 4 mensajes del coach). `09` D-7 lo resume como "tarjeta automática el día 3 y coach a los 7, 14 y 30 días, como máximo 4 mensajes", que se puede leer como 3 mensajes del coach. Se registra como pendiente de coherencia para `09` (bloque 7).

---

## Cumple sin hallazgos

- **A1/A2.** 66 citas con ID real y tipo según nivel (CO53 `marco`, excepción aceptada); las 28 verificadas arriba dicen lo que se les atribuye; lo sin fuente va como s/d (tiempos de respuesta, umbral de baja rápida, procedimiento de cintura, instrumento de automaticidad, "puedes hablar pero no cantar", recompensa inmediata, modelo de Marlatt).
- **A3.** Nada inventado: sin teléfonos, nombres ni instrumentos; marcadores "[por confirmar]"; el ejemplo de la plantilla de regreso se declara "persona inventada para ilustrar".
- **A4.** Sin P-códigos.
- **B1.** Sin dosis, presentación, cantidad, clics ni marcas (de medicamentos, alimentos, apps o aparatos); RS-6 nunca pregunta la dosis; la ruta de costo o abasto nunca dice dónde conseguirlo; "¿entonces me subo la dosis?" se devuelve al médico con el guion de `06` §5.2; adherencia = plan acordado con su médico, y un cambio o pausa indicado congela metas y se celebra como apego.
- **B2.** Proteína, agua, registro detallado y escalera para la nutrióloga; umbrales y reglas de movimiento para el médico; ánimo, preguntas nocturnas, plan de regreso y mapa para la psicóloga; el motor no "resuelve" ánimo bajo ni atracón con mensajes: abre ruta.
- **B3 (salvo #1, #7, #11).** Toda señal tiene ruta y nivel de `06` con tiempo coherente con §8.1 (nivel 3: coach ≤15 min, médico ≤1 h; nivel 2: ≤4 h; nivel 1: ≤24 h); "Algo urgente" interrumpe el registro y manda el mensaje de `06` §3 en ese momento; hipoglucemia con insulina o sulfonilureas tiene su mensaje (R-FUE-8c, M-RB-05u); con alerta abierta se apagan los automáticos (P9).
- **B4.** Nada castiga: sin rachas, puntos, monedas, niveles, huecos ni "fallaste"; la versión chica cuenta igual; días congelados y sin dato no cuentan en contra; nunca se baja una meta de forma automática; el peso no mueve metas; "comiste poco", "subiste" y "no caminaste" nunca aparecen como reproche; no se celebra comer "casi nada" ni los kilos; sin "no te rindas" ni mención de pagos en el reenganche; la escalera se detiene a los 30 días y "ALTO" se respeta.
- **B5.** §10: dato por código, mínimo necesario, qué no se pide por WhatsApp (dosis, fotos del cuerpo, laboratorios, domicilio), vista previa discreta, consentimiento aparte para evaluación.
- **B6.** Sin textos ni mecánicas con nombre de Noom ni de Macklin (ver tabla de citas).
- **B7.** Distingue ensayo, asociación, opinión y marco; las reglas se declaran "opinión (parámetros de diseño)".
- **C1–C3.** Español de México, "tú", frases cortas; ejemplos mexicanos (huevo con salsa, frijoles con queso, pan dulce frente a la tele, la tiendita, la posada, la comida del domingo, "sírvete más", el mercado, el garrafón); palabras vetadas solo negadas ("no es un error", "no hay rachas", "sin castigo").
- **D1.** Estado en la primera línea; "pendiente de revisión profesional" por sección y por profesional.
- **D2.** "Todo es PROPUESTA"; MH1–MH11 con 2–4 opciones y recomendación; coinciden con `09` (D-7 a D-12, C-1 a C-4, C-12) en opciones y recomendación.
- **D6.** Cierra con §11 "Decisiones para Carlo" y "lo que necesito de cada profesional", y §12 con errores de fuente para el registro.

---

## Cobertura frente a `encargo.md` (entregable 4)

| Qué pide el encargo | Dónde está | Estado |
|---|---|---|
| Acciones diarias y semanales | §3.1 (tres tamaños; la chica cuenta igual), §3.2 catálogo S00–S12 y consolidación (estándar · chica · "si ya lo dominas" · fin de semana · qué se registra), §3.3 conducta ancla por fase con frase si-entonces | Cubierto (alinear S03: #2) |
| Registro mínimo | §2.1 (tres capas y tiempos: <1 min diario, ~3 min semanal, ~5 min el detallado), §2.2 encendido gradual, §2.3 campos exactos RB-1…RB-8, §2.6 RS-1…RS-9, §2.7 si pesa, §2.8 cómo baja en consolidación, §2.9 registro detallado temporal de macros y kcal (habilidad, no contador), §2.10 ejercicio | Cubierto (PC-03: #3) |
| Reglas de progresión (p. ej. pasos +300 al cumplir) | §4: reglas comunes (días congelados y sin dato), §4.0 ruta de movimiento M1/M2/M3 antes que cualquier meta, §4.1 pasos (R-PAS-1…10, +300 al cumplir ≥5 de 7, techo por edad), §4.2 minutos (+5 desde S04, 30 min × 5 en el núcleo, 40 min en mantenimiento), §4.3 fuerza (niveles y R-FUE-0…9 con parada y ruta), §4.4 proteína (escalera), §4.5 agua, §4.6 lo que nunca hacen las reglas | Cubierto |
| Cómo se manejan los días perdidos sin castigo | §2.5 (no contesta esa noche), §4.7 (no cumplir 1, 2, 3 semanas con COM-B), §5.1 (lo que no existe), §5.2 (constancia que solo sube), §5.3 (pausas), §5.4 (1, 3, 7, 14, 30 días: qué ve la persona, qué hace el coach, se detiene), §5.5 (RE-1…RE-8) | Cubierto |
| Plan de recaída | §6: definición en palabras de la persona, plantilla de 7 renglones, qué renglón se llena en S01, S04, S08, S12 (coincide con currículo v3), palabra REGRESO, qué detecta el sistema (§6.4), respuesta escalonada SOS-0…SOS-3 | Cubierto |
| Criterios transversales | Ver "Cumple sin hallazgos" y hallazgos #1–#13 | Cumple salvo lo listado |

## Cobertura de las notas de Carlo (funciones y progreso integral)

| Punto de Carlo | Pieza del motor | Estado |
|---|---|---|
| Monitoreo de macros y agua | Agua: RB-2 diario en vasos (rangos) + escalera §4.5. Macros y kcal: registro detallado temporal §2.9 (3 días en S05, 1 en S11, luego opcional) con devolución de la nutrióloga; presentado como decisión C-1/MH8 a Carlo, no decidido en silencio (C6) | Cubierto |
| Dieta, recetas, equivalentes | Remite a `07` (plan base, B.4, D.1–D.2, SMAE "a verificar"); el motor solo registra | Cubierto por remisión explícita |
| Reporte de síntomas con las comidas | RB-4 diario de un toque + registro detallado "qué comí → cómo me cayó" (`07` F.8) con calendario; listas "Me cae bien / Para probar distinto"; rutas S-1…S-3 | Cubierto |
| Plan de despensa semanal | §3.2 S07 (armar la despensa y comprar con lista; en Tu lunes desde S07) | Cubierto (el formato de la plantilla es de `07`) |
| Registrar peso | RS-1 semanal (diario opcional, MH3); tablero con tendencia | Cubierto |
| Registrar composición corporal | RS-2 cintura (S00, S09, S12, S24, 12 meses); composición con equipo solo si su médico lo tiene (`08`) | Cubierto en lo que el repo permite (procedimiento casero s/d) |
| Registrar sueño | RS-4 semanal + 7 días en S10; **falta S12** (#3) | Cubierto tras #3 |
| Registrar ánimo | RS-3 semanal desde S01 + 7 días en S10; umbrales de `06` §6.4 | Cubierto |
| Registrar calidad de vida | Instrumento en `08` (S00, S09, S12); el motor lo nombra en el tablero ("lo que no es kilos") | Cubierto por remisión |
| Ejercicio: fuerza 2–3/semana, caminar, medir pasos, registrar tipo y kcal | RB-5 y §4.3; §4.2; RB-3 y §4.1; §2.10 (kcal como "estimación", nunca para "ganar" comida: C17) | Cubierto |

---

## Notas de coordinación para el orquestador

1. **`06` §3, fila "Desmayo":** alinear a "urgencias o 911" (PC-05, ya abierto). El motor se corrige ahora (#1).
2. **`09` D-7:** precisar "tarjeta automática + R-1 del coach el día 3; R-2, R-3 y R-4 a los 7, 14 y 30 días; máximo 4 mensajes del coach", como dicen `04` §5.4 y `05` §5.3 (nuevo pendiente para el bloque 7).
3. **`07` H.3:** ya cita el "+300" como ejemplo del encargo (resuelto desde la v1; la nota 3 de `04` §12 puede marcarse como resuelta).
4. **`08`:** confirmar que el instrumento de sueño de S12 es el mismo de S10 (el currículo v3 ya lo dice).

---

## Segunda vuelta · 2026-12-02

**Veredicto: APROBADO** (0 bloqueantes · 0 mayores · 0 menores abiertos). Revisor de la segunda vuelta: orquestador (Fable), por D-08. Las correcciones las aplicó el orquestador, con el reporte de la primera vuelta ya escrito; cada hallazgo se verificó releyendo la línea corregida y, donde aplica, la fuente con la que debe coincidir.

| # | Corregido | Cómo quedó (verificado en `04` v2) |
|---|---|---|
| 1 | Sí | M-RB-05u, "Me desmayé" → "si te desmayaste, ve a urgencias o llama al 911 ahora. Que alguien te acompañe." con nota de que iguala `06` §9.3 y que `06` §3 se alinea en PC-05. §9 S-1 ahora lista "desmayo". |
| 2 | Sí | §3.2 S03 estándar: "Proteína en las 3 comidas principales, 5 días (currículo S03; se marca sí/no en RB-1)"; chica: "Un escalón arriba de su punto de partida (§4.4), 5 días; cuenta igual". §4.4 abre con el párrafo que explica que la escalera fija la versión chica y que el estándar del currículo es el escalón 3. Coincide con `02` v3 S03. |
| 3 | Sí | §2.2 fila S12 enciende "sueño 7 días (misma pregunta que S10, para el tablero)"; RS-4 dice "En S10 y S12"; §3.2 S12 "Qué se registra" incluye "sueño 7 días (como en S10)". Coincide con `02` v3 S12-R y mapa PRO-3. **PC-03 cerrado.** |
| 4 | Sí | Encabezado: "usa las reglas de reenganche del §5.5". |
| 5 | Sí | §2.3: "El currículo S01 (`02` v3) y la lección S01-L5 usan esta misma redacción." §12: "el currículo (`02` v3, 2026-12-01) ya quedó alineado con este motor…". |
| 6 | Sí | §2.2 fila S01 agrega "pregunta de cuidado sobre conducta alimentaria RS-7, cada semana desde aquí" y cita `06` §6.4. |
| 7 | Sí | Pie fijo semanal de M-RB-09 incluye "dolor u opresión en el pecho, falta de aire", con la nota "(lista de `06` §3)". |
| 8 | Sí | §2.4 y §6.2 usan "[línea de crisis — por confirmar]"; la referencia (`06` D4 y §9.1, `09` A-5) va en nota interna en cursiva, fuera del texto que llega a la persona. Se corrigió además el destino: la decisión de la línea de crisis es `09` **A-5** (A-4 es el horario y la guardia). |
| 9 | Sí | §3.3: "EJE-1 se anota en S09-R con el registro de S05–S08 (currículo S08)"; §4.3: "Criterio de EJE-1 (definido en el currículo S08, se anota en S09-R porque S08 no ha terminado ese lunes)". Coincide con `02` v3 S08 y S09. |
| 10 | Sí | §4.5: "8 vasos de unos 250 mL (≈2 litros; el consenso pide más de 2 L al día, y la nutrióloga fija el número y el tamaño del vaso de cada persona) [NU02 · opinión (consenso)]". Coincide con `07` F.3 (2 L = 8 vasos de 250 mL; meta >2 L). |
| 11 | Sí | Resumen para Carlo y §9 S-1: "dolor u opresión en el pecho, o falta de aire en reposo o con poco esfuerzo (o que no se quita al parar, si estaba haciendo ejercicio) → urgencias o 911". |
| 12 | Sí | §12 nota 1: "Resuelto: `07` G.4 ya pone la práctica de 3 días en S05, igual que el mapa (§10), el currículo (S05) y este motor (§2.9)". De paso, la nota 3 (+300) también se marca como resuelta, como pedía la nota de coordinación 3. |
| 13 | Sí | Estado: "Fecha: 2026-12-02 (versión 2, con los cambios de la revisión de la segunda corrida; versión 1: 2026-11-23)". |

**Auditoría mecánica tras corregir:** 34 archivos, 1,977 citas, 0 IDs inexistentes, 21 tipo ≠ nivel (todas excepciones aceptadas: CO53 `marco`, NU04 `opinión (buena práctica de guía)`). `04`: 66 citas, 0 IDs inexistentes, 1 tipo ≠ nivel (CO53).

**Qué no se tocó a propósito:** la escalera de mensajes de §5.4 (ya coincide con `05` §5.3); las 11 decisiones MH1–MH11 (coinciden con `09`); el ejemplo de "+300" (ya citado como ejemplo del encargo). Lo que sigue abierto es de otros archivos: PC-05 (`06` §3 desmayo), PC-09 (`09` D-7), nota 4 de coordinación (`08`, instrumento de sueño en S12).
