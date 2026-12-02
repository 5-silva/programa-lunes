# Revisión 4 · Nutrición y movimiento (E7) · 2026-12-02

**Veredicto (primera vuelta): RECHAZADO** (0 bloqueantes · 1 mayor · 7 menores). **Segunda vuelta (2026-12-02): APROBADO**, los 8 hallazgos corregidos; ver el final del archivo.

Estado: `terminado` · Revisor: **orquestador (Fable), por la decisión D-08** (`decisiones-de-ejecucion.md`: los revisores sub-agentes del bloque 4 fallaron cuatro veces por carga del servicio, dos de ellas para este archivo; la revisión y la corrección las hace la misma persona, separadas en el tiempo y con este reporte escrito antes de corregir) · Protocolo: `00-protocolo-de-revision.md` · Entregable revisado: `07-trabajo/07-nutricion-y-movimiento.md`, versión 1 (fecha interna 2026-11-23; 1,124 líneas), leído completo.

Por qué se rechaza: el entregable cubre todo lo que pide el encargo (plan base en 4–5 tiempos con metas de consenso marcadas "valor a validar por nutrióloga", sistema propio "Plato de 4" sin colores ni nombres de Noom, 7 días de menús mexicanos con versión para poca hambre o náusea, 10 recetas, equivalentes con medidas caseras y correspondencia con el SMAE marcada "a verificar", adaptaciones con GLP-1 síntoma por síntoma, las 7 habilidades de nutrición de las notas de Carlo con prueba de dominio, y movimiento con tamizaje primero, pasos, caminata, fuerza en 3 niveles con adaptaciones y precauciones), y todas las cifras que cita coinciden con la síntesis y el índice (33 verificadas; 0 IDs inexistentes; las 2 apariciones de "mg con número" son umbrales de glucosa de EJ28, no dosis). Se rechaza por un solo mayor: dos lugares (F.1 "Mareo o cansancio" y H.9 "Propio del GLP-1") mandan el desmayo a "médico", cuando `06` v2 §3 y §9.3, `04` v2 y las lecciones lo mandan a urgencias o 911, y en seguridad manda `06`. Lo demás son precisiones de redacción, una nota vieja y la voz de las microlecciones.

---

## Fuentes abiertas

| Archivo | Qué se leyó |
|---|---|
| `07-trabajo/revisiones/00-protocolo-de-revision.md`, `rev-4-seguridad-clinica.md` (formato), `decisiones-de-ejecucion.md` (D-05, D-08), `revisiones/pendientes-coherencia.md` | Completos |
| `06-reglas-y-limites/limites.md`; `02-programa-lunes/notas-carlo-2026-11-19.md`; `00-empieza-aqui/encargo.md` (entregable 7 y criterios transversales) | Completos (leídos en el bloque 0; releído el entregable 7) |
| `07-trabajo/07-nutricion-y-movimiento.md` | Completo, en tramos de 120 a 170 líneas |
| `03-evidencia/papers/pubmed-2026-11-20/indice.tsv` | Nivel de los IDs de la tabla de citas (vía auditoría mecánica: 0 tipo ≠ nivel salvo la excepción aceptada NU04) |
| `03-evidencia/investigacion-pubmed-glp1-2026-11-20.md` | Filas de NU01, NU02, NU08, NU09, NU11, NU16, NU21, NU22, NU23, NU24, NU25, NU39, NU40, NU41, NU43, NU44, NU45, NU46, NU47, NU48, NU49, NU51, NU54, EJ01, EJ02, EJ03, EJ11, EJ13, EJ17, EJ18, EJ23, EJ24, EJ25, EJ26, EJ28 (tabla 2.5), EJ31, EJ32, EJ34, CO45, CO46, CO62 (tablas 1.x, 2.2, 2.5, 3.3, 4.3, 4.10 y anexo de fuentes) |
| `03-evidencia/noom/matriz-evidencia-papers-noom.md` | N07 (densidad calórica, observacional) |
| `07-trabajo/04-motor-de-habitos.md` v2 | §2.2 (encendido), §2.9 (registro detallado), §3.2 fila S03, §4.0–4.5 (rutas, pasos, minutos, fuerza R-FUE-8/8b/8c, proteína, agua), §12 (notas que citan a 07) |
| `07-trabajo/06-seguridad-clinica.md` v2 | §2.3 bloque E (rutas M1/M2/M3), §3 (filas dolor de pecho, desmayo, hipoglucemia, obstrucción), §4 (poco apetito, síntomas), §8.1 (tiempos nivel 2), §9.3 |
| `07-trabajo/02-curriculo.md` v3 | Tabla de semanas (NUT-1 a NUT-7, EJE-1 a EJE-5 por semana), S03, S05, S07, S11 |
| `07-trabajo/03-lecciones/README.md` | "Nombres propios vigentes" y "Sistema de comida en las semanas 1–2" |
| `07-trabajo/09-decisiones-para-carlo.md` | A-3, C-1 a C-3, C-6 a C-11, tabla de nombres (líneas 91–95), bloque F |
| Todos los `.md` de `07-trabajo/` (salvo revisiones) | Listado mecánico de cada referencia "07 X.y" para comprobar que la sección existe en 07 (36 secciones referidas, todas existen) |
| Auditoría mecánica (`py 07-trabajo/herramientas/auditoria-citas.py 07-trabajo .`) | `07`: 229 citas, 0 IDs inexistentes, 6 tipo ≠ nivel (todas NU04 "opinión (buena práctica de guía GRADE)", excepción aceptada); términos: noom 4, mg con número 2, semáforo noom 17, kg promesa 2, porcentaje 5 |

---

## Citas verificadas (ID → qué dice la fuente → coincide)

| ID · tipo (dónde en 07) | Qué dice la fuente en el repo | Coincide |
|---|---|---|
| NU08 · opinión, NU09 · ensayo, NU11 · ensayo (A1, G.1) | Síntesis: "Con GLP-1 se come 16–39 % menos (NU08, NU18; ensayos NU09–NU13)"; NU09 "semaglutida bajó 24 % la energía consumida… menor preferencia por comida alta en grasa"; NU11 "tirzepatida ~525 kcal menos… no cambió la restricción voluntaria" | **Sí** |
| NU02 · opinión (consenso) (A2, C.2 proteína 1.2–1.5 g/kg) | Síntesis tabla 1.x: "1.2–1.5 g/kg de peso actual/día (≈25–30 % de la energía en 1,600 kcal) · NU02 · Consenso Delphi · Otros textos dan 1.0–1.5 g/kg de peso ajustado o 80–120 g/día" | **Sí** (07 reproduce el matiz "no hay una cifra única"; la atribución del "80–120 g/día" también a NU01 no se puede comprobar en la síntesis, que lo deja en "otros textos") |
| NU41, NU47 · ensayo (metaanálisis) (A2) | Síntesis: "Más proteína conserva masa magra y es la única estrategia que ayudó a no recuperar peso (NU41, NU42, NU47)" | **Sí** |
| NU21 · opinión (revisión, débil) (C.2) | Síntesis: "≥1.2 g/kg; hasta 1.6 g/kg sin enfermedad renal; ~0.3–0.4 g/kg por comida (NU21, N5)" | **Sí** |
| NU44 · opinión (revisión, débil) (C.2) | Síntesis: "≥25–30 g por comida (NU44, N5)"; Leidy 2015 | **Sí** |
| NU43 · opinión (consenso) (C.2) | Síntesis: "≥0.8 g/kg/día; adultos mayores ≥1.0–1.2 (NU02, NU43); PROT-AGE: limitar si la filtración renal es <30" | **Sí** |
| NU48 · ensayo (metaanálisis) (C.2 fibra) | Síntesis: "≥25 g mujeres, ≥30 g hombres, ≥35 g con diabetes; el mayor beneficio con 25–29 g/día (NU48)" | **Sí** |
| NU02 (C.2 líquidos; F.3) | Síntesis L52: "Líquidos >2 L/día" (NU02); 07 F.3 "más de 2 litros… 2 L = 8 vasos de 250 mL" | **Sí** (igual que `04` v2 §4.5) |
| NU23 · asociación, NU22, NU24 (C.2 micronutrientes) | Síntesis: "12.7 % con diagnóstico a 6 meses (NU23, N3)"; lista de micronutrientes en riesgo (NU01, NU22, NU24) | **Sí** |
| NU25 · opinión (revisión, débil) (F.6, I-8) | Síntesis: "Proteína en polvo si no se llega a la meta… Revisión narrativa (débil, N5). No recomendar marcas" | **Sí** |
| NU51 · ensayo (metaanálisis) (F.6, I-8) | Síntesis: "Reemplazos de comida: −1.4 kg a 1 año vs otras dietas" (evidencia de pérdida de peso, no de meta de proteína: 07 lo dice así) | **Sí** |
| NU45, NU46, NU49 · ensayo (metaanálisis) (A4) | Síntesis: "Ninguna dieta 'con nombre' gana (NU45, NU46, NU49, N1)"; NU49 "ayuno… no supera a reducir porciones" | **Sí** |
| NU54 · ensayo (metaanálisis) (B.4 bebidas) | Síntesis: "Cambiar refresco por bebida sin calorías o agua: −0.31 IMC (NU54, NU52)" | **Sí** |
| NU39 · asociación, NU40 · ensayo (n=48) (F.4) | Síntesis: "GLP-1 podría reducir el consumo (NU39, NU40), pero esto no es indicación"; NU40 Hendershot 2025, n=48 | **Sí** |
| NU16 · opinión (revisión, débil) (B.4, C.1, F.1, F.2) | Síntesis L52: "porciones pequeñas, comer despacio, evitar grasa, picante, alcohol y gas (NU02, consenso; NU16, débil)"; L119 "comida grasosa, frita o muy condimentada, sobre todo al subir de dosis… (NU02, NU16)" | **Sí** |
| NU01 · opinión (consenso) (A1, C.1, F.5) | Síntesis: evaluación inicial, inseguridad alimentaria, riesgo de comer muy poco y perder músculo. "Comidas pequeñas cada 3–4 horas" y "alarma para comer": no están en la síntesis (NU01 se leyó en texto completo según la propia síntesis) | **Sí** en lo que la síntesis recoge; el detalle de "cada 3–4 horas" **no pude verificar** en el repo (queda como propuesta a validar, como ya lo marca F.5) |
| N07 · asociación (B.1) | Matriz Noom: "Self-Reported Nutritional Factors Are Associated with Weight Loss at 18 Months… Observational Study" | **Sí** (asociación, no causa, como dice 07) |
| EJ13 · ensayo (guía OMS) (H.1, H.2, H.4) | Síntesis: "150–300 min/semana (o 75–150 vigoroso) · EJ13, EJ10, NU02 · Guía OMS"; "algo es mejor que nada" | **Sí** |
| EJ11 · opinión (consenso) (H.2, H.4) | Síntesis: ">250 min/semana se asocia a mejor mantenimiento · EJ11 · Posición ACSM 2009 (observacionales)" | **Sí** |
| EJ25, EJ26 · asociación (H.2, H.3) | Verificadas en rev-3 E4: 6,000–8,000 en ≥60 años, 8,000–10,000 en <60; ~7,000 como meta intermedia. 07 Anexo nota 6 explica por qué usa EJ25 y no el resumen de la síntesis | **Sí** |
| EJ23 · ensayo (metaanálisis) (A3, H.2, H.9) | Síntesis: "La fuerza evita casi la mitad de la pérdida de masa libre de grasa (EJ23, N1)" | **Sí** |
| EJ01, EJ02, EJ03 · ensayo (H.2) | Síntesis: "Ejercicio + GLP-1 conserva mejor el resultado al suspender (EJ01, N2 alto; EJ02, N2 medio). La evidencia directa es casi toda con liraglutida"; EJ03 hueso | **Sí** (07 anota el límite "casi toda con liraglutida y de un mismo grupo") |
| EJ17 · ensayo (metaanálisis) (H.2, H.7) | Síntesis: "El ejercicio casi no aumenta el apetito… sin cambio relevante en lo que se come (EJ17)" | **Sí** |
| EJ18 · ensayo (metaanálisis) (H.8) | Síntesis: "Mejora la calidad de vida, la autoeficacia y la motivación autónoma (EJ18)" | **Sí** |
| EJ28 · opinión (consenso) (H.1, H.5, H.9: glucosa >250 mg/dL con cetonas, >300 sin cetonas) | Síntesis tabla 2.5 L276–277: "Glucosa >250 mg/dL con cetonas: no empezar a ejercitarse · EJ28"; ">300 mg/dL sin cetonas: precaución, hidratarse" | **Sí** (son umbrales de glucosa del consenso, no dosis de medicamento) |
| EJ31 · ensayo (guía), EJ32 · ensayo (metaanálisis) (H.5, H.9) | Síntesis: "Artrosis: ejercicio con recomendación fuerte (EJ31, GA)"; "reduce dolor (EJ32, N1)" | **Sí** |
| EJ34 · opinión (consenso), EJ24 · ensayo (H.5, H.9) | Síntesis: "Adultos mayores u obesidad sarcopénica: prioridad a fuerza y equilibrio (EJ34, EJ24, NU34)"; "el combinado fue el que más mejoró la función física (EJ24)" | **Sí** |
| CO45, CO46 · ensayo (metaanálisis) (G.3, H.8) | Síntesis 4.3: "Si-entonces mejor para agregar (d=0.51) que para quitar (d=0.29) (CO45). Aumentan la actividad física si se refuerzan (CO46)" | **Sí** |
| CO62 · asociación (B.8) | Síntesis 4.10: "Teach-back mejora el conocimiento y… el apego (CO62, N3)" | **Sí** |
| CO18 · ensayo (metaanálisis), CO47 · asociación, N46 · asociación (G.1, G.4) | Síntesis 3.3: comer emocional, la TCC lo más prometedor (CO18); registrar se asocia con bajar de peso (CO47); N46 "no validar una dosis obligatoria de registro" | **Sí** |
| "+300" (H.3) | Citado como ejemplo del encargo y ajuste de Noom de `lo-determinante.md` §5.7, "no es una decisión de Carlo… no está probada como regla"; igual que `04` v2 §4.1 y §12 nota 3 | **Sí** |
| H8, H14 de Macklin (A5, C.1, F.5) | Técnica (moduladores, muchas horas sin comer; el plan que se sostiene), sin texto copiado; citados como opinión | **Sí** |
| NU04 (A4, A5, A8, C.4, H.2, H.6, H.8) | Síntesis y Anexo nota 4 de 07: guía mexicana GRADE; recomendaciones condicionales con certeza baja o muy baja (snacks de ejercicio, dieta de la milpa, plan prescrito por nutrición). 07 lo cita con ese matiz, como "ensayo (guía GRADE; condicional…)" o como "opinión (buena práctica de guía GRADE)" | **Sí** (las dos formas son las aceptadas) |

---

## Hallazgos

| # | Severidad | Dónde | Qué pasa | Regla | Corrección mínima propuesta |
|---|---|---|---|---|---|
| 1 | **Mayor** | F.1, fila "**Mareo o cansancio**" (L~620): "Desmayo, confusión → médico/urgencias"; H.9, fila "**Propio del GLP-1**" (L~1056): "Mareo o desmayo → médico" | `06` v2 §3 (fila "Desmayo", corregida en este bloque) y §9.3 mandan el **desmayo a urgencias o 911**; `04` v2 M-RB-05u y R-FUE-8b igual; H.5 de este mismo archivo también dice "si te desmayas… llama al 911 o ve a urgencias". Dos filas de 07 dejan el desmayo en "médico" o en una disyuntiva. En seguridad manda `06` (encabezado de 07: "manda la ruta de seguridad"). | B3; D4 (coherencia con `06` v2 §3, `04` v2 y H.5); `limites.md` §3 | F.1: "Desmayo → **urgencias o 911** (`06` §3); confusión → **urgencias**; mareo fuerte sin desmayo → médico el mismo día. Con insulina o sulfonilureas: protocolo de hipoglucemia (06)". H.9: "Mareo fuerte → médico el mismo día; **desmayo → urgencias o 911** (`06` §3) y ruta M3 hasta el visto bueno de su médico (`04` R-FUE-8b)". |
| 2 | Menor | F.9, fila "Dolor u opresión en el pecho, falta de aire que no se quita al parar" (L~701) | La lista de focos rojos debe decir lo mismo que `06` v2 §3 y la regla 7 del README: "en reposo o con poco esfuerzo, o que empieza con el ejercicio y no se quita al parar". Tal como está, se puede leer que el dolor de pecho en reposo tiene que "no quitarse al parar". | D4; README regla 7 | "Dolor u opresión en el pecho, o falta de aire, en reposo o con poco esfuerzo, o que empieza con el ejercicio y no se quita al parar → **Urgencias o 911** (`06` §3)". |
| 3 | Menor | B.8, tabla de microlecciones y tarjeta 4/4 de P4-1 (L~270–290): "mándame foto", "dime qué piezas ves", "Mañana te pregunto cómo te fue", "Desarma tu comida del día y dime…" | Las microlecciones y sus tarjetas son contenido del sistema, no del coach: la regla de `05` §1.2 (un automático nunca habla como el coach) y el README de lecciones (voz "nosotros") piden primera persona del plural. Las lecciones reales de S02 y S05 (`03-lecciones`) ya usan "nosotros". | D4 (coherencia con `05` §1.2 y README de lecciones); C1 | "mándanos foto", "dinos qué piezas ves", "Mañana te preguntamos cómo te fue", "Desarma tu comida del día y dinos qué pieza pusiste primero". |
| 4 | Menor | F.8, título "Mini registro 'qué comí → cómo me cayó'" (L~676) y menciones "mini registro" en C.5, F.7, G.7 | El nombre que la persona ve desde el currículo v3 y S02-L5 es **"Tu registro 'qué comí → cómo me cayó'"** (PC-08 lo fija para `semana-08`); `04` v2 lo llama "registro detallado 'qué comí → cómo me cayó'". "Mini registro" es un tercer nombre para la misma pieza. | D4 (nombres propios) | Título de F.8: "F.8 Tu registro 'qué comí → cómo me cayó' (registro detallado de molestias)"; en C.5, F.7 y G.7 cambiar "mini registro" por "tu registro 'qué comí → cómo me cayó'" o "registro detallado (F.8)". |
| 5 | Menor | H.3, nota inicial (L~884): "Debe coincidir con `04-motor-de-habitos.md`." | Ya coincide con `04` v2 §4.1 (línea base S00–S01, +300 desde S02, ≥5 de 7, 3–4 días igual, ≤2 dos semanas → coach, techos 8,000/10,000, pausa congela) y `04` §12 nota 3 ya marca resuelto el origen del "+300". La nota suena a pendiente. | D1 (nota desactualizada) | "Coincide con `04-motor-de-habitos.md` v2 §4.1 (R-PAS-1 a R-PAS-10), verificado el 2026-12-02." |
| 6 | Menor | Resumen para Carlo: "Necesito que decidas 9 cosas (sección I)" | La sección I tiene I-1 a I-9 más I-1b (cómo se ven las piezas), que `09` recoge aparte como C-7b. | D2 (precisión) | "Necesito que decidas 9 cosas (sección I, I-1 a I-9; I-1b, cómo se ven las piezas, va con I-1)". |
| 7 | Menor | Estado (línea 3): "Fecha: 2026-11-23", sin número de versión | Igual que rev-3 y rev-4 E6. | T8 | "Fecha: 2026-12-02 (versión 2, con los cambios de la revisión de la segunda corrida; versión 1: 2026-11-23)". |
| 8 | Menor | G.1, "Ojo, esto no es hambre" (L~745): "Si pasa seguido, es fuerte o no se quita → avisa a tu coach y a tu médico" | Con insulina o sulfonilureas, sudor frío, temblor o confusión son el foco rojo de hipoglucemia de `06` §3 (protocolo del médico; 911 si hay confusión o no mejora). El párrafo lo dice al final ("sigue tu plan para bajas de azúcar") pero sin la salida de urgencias. | B3; D4 (coherencia con `06` §3) | Agregar al final: "…sigue tu plan para bajas de azúcar; si no tienes ese plan, no mejoras o te sientes {confundida\|confundido}, llama al 911 (`06` §3)". |

**Términos vigilados:** "mg con número" (2): H.9 "Glucosa >250 mg/dL con cetonas" y ">300 mg/dL sin cetonas", umbrales de glucosa de la tabla 2.5 de la síntesis [EJ28 · opinión (consenso)], para el médico; no son dosis de medicamento: **no es bloqueante ni hallazgo**. "kg promesa" (2): L329 es el ejemplo de cálculo de proteína para la nutrióloga ("una persona de 100 kg… 120–150 g/día"), L824 es "1 kg de frijol" en la despensa: ninguna promesa de kilos. "Semáforo noom" (17, la auditoría cuenta "verde", "amarillo", "naranja" y "semáforo"): L68 y L72 niegan el semáforo; L1118 es la nota del anexo sobre el benchmark; las demás son comida ("salsa verde", "tomate verde", "naranja", "pozole verde", "enchiladas verdes"): ninguna clasificación por colores. "Noom" (4) y "Macklin" (2): solo en negaciones, en la lista de fuentes y en la nota del anexo. Marcas comerciales: ninguna (E.1 "Sin marcas"; F.6 "sin marcas"; A11). "Terapia": 0 (la TCC de G.1 va como cita interna).

---

## Cumple sin hallazgos

- **A1/A2.** 229 citas con ID real y tipo igual al nivel (la única variación, NU04 "opinión (buena práctica de guía GRADE)", es la excepción aceptada); las 33 verificadas dicen lo que 07 les atribuye, con los matices que 07 anota (asociación vs causa en N07; liraglutida y un mismo grupo en EJ01–EJ03; recomendaciones condicionales de NU04; no hay cifra única de proteína). Lo sin fuente va como s/d: umbrales de densidad, validez de las medidas con la mano, precisión de las kcal de aparatos, "puedes hablar pero no cantar", precios, apoyos sociales, series y repeticiones, umbral de dominio.
- **A3.** Nada inventado: SMAE y NOM-051 "no están en el repo, a verificar"; energía mínima s/d (el número de NU02 queda en el anexo como nota de fuente y no se usa); gramos, kcal y equivalentes "valor a validar por nutrióloga" en cada fila de D.2; el "Plato de 4" se declara diseño propio no probado.
- **A4.** Sin P-códigos; `05-pacientes-mexico/` solo como tema (eructos, F.1).
- **B1.** Sin dosis, marcas ni promesas de kilos (A11); F.7 habla de "los días que tu médico te indicó un cambio" y nunca sugiere pedir, adelantar, retrasar ni saltar un cambio; la proteína en polvo y los reemplazos solo con indicación de nutrióloga o médico, sin marcas ni cantidades (F.6, I-8); el ejercicio nunca "gana" comida (H.7).
- **B2.** Todo plan, porción, menú y receta "pendiente de revisión y firma de nutrióloga con cédula"; todo movimiento y precaución, del médico; A7 "nunca contradecir al nutriólogo o médico que la persona ya tenga"; F.2 y F.5 dejan las tensiones de la evidencia a la nutrióloga en vez de resolverlas por su cuenta.
- **B3 (salvo #1, #2, #8).** Toda sección de comida y movimiento tiene salida (F.1, F.9, G.1 ruta, G.4 ruta, H.5 reglas, H.9); los tiempos de F.1 y F.9 son los de `06` §8.1 nivel 2 y coinciden con `04` v2 S-4 (nutrióloga ≤24 h con riesgo alto); ruta M3 sin fuerza ni snacks vigorosos hasta el visto bueno; H.5 manda a urgencias el dolor de pecho que no se quita al parar y el desmayo; hipoglucemia solo con insulina o sulfonilureas.
- **B4.** Sin comida buena ni mala (A6; "Para probar distinto" en vez de prohibidos; "se disfruta, se decide cuándo y cuánto"); sin castigo en pasos ("sin mensaje de fracaso", "nunca castigo"); sin dieta con nombre; sin comparar cuerpos.
- **B5.** El registro pide foto del plato o 3 palabras, nunca fotos del cuerpo; nivel detallado solo para quien lo pida y sin señales de conducta alimentaria alterada.
- **B6.** Noom y Macklin solo como arquitectura o como negación: sin colores, "Semillas", conteo obligatorio ni textos; H8 y H14 como técnica; el anexo documenta que el semáforo del benchmark no se usó.
- **B7.** Distingue consenso, revisión débil, metaanálisis, guía GRADE con grado de certeza, asociación y s/d; las reglas operativas se declaran "opinión" o "propuesta".
- **C1–C3.** Español de México, "tú"; comida real de México en cada tabla (nopales, tlacoyos, pozole, barbacoa, guajolota, fonda, tianguis, tiendita, garrafón, "sírveme poquito, porfa"); medidas caseras (palma, puño, pulgar, puñito, tortilla); palabras vetadas solo negadas.
- **D1 (salvo #5, #7).** Estado en la primera línea; "Pendiente de revisión de nutrióloga con cédula" o "del médico" al inicio de cada sección.
- **D2.** "Todo lo de este archivo es PROPUESTA"; I-1 a I-9 (más I-1b) con opciones y recomendación; las 10 coinciden en opciones y recomendación con `09` (C-1, C-2, C-3, C-6, C-7, C-7b, C-8, C-9, C-10 y la tabla de nombres de la línea 91).
- **D4 (salvo #1–#6).** Las 36 secciones de 07 que citan los demás entregables existen (comprobación mecánica); calendario de B.8 igual al currículo v3 (proteína primero en S02–S03, Plato de 4 en S05, repaso en S11); F.8 igual a `04` §2.2 y `02` S02-R (4 días en S02, S03 con molestia, después a demanda; intensidad 1–3/4–6/7–10); G.4 igual a `04` §2.9 (3 días en S05); F.3 igual a `04` §4.5; H.3 y H.4 iguales a `04` §4.1–4.2; H.5 "primera sesión en S04, nivel 1, rutas M1 y M2" igual a `04` §4.3 y al currículo S04; nombres "Plato de 4", piezas, "Me cae bien / Para probar distinto" iguales al README.
- **D6.** Abre con "Resumen para Carlo" y cierra con la sección I (decisiones, lo que necesita de la nutrióloga y del médico) y el anexo de notas de fuentes (9 puntos para `preguntas-y-decisiones.md`).

---

## Cobertura frente a `encargo.md` (entregable 7) y a las notas de Carlo

| Qué pide | Dónde está en 07 | Estado |
|---|---|---|
| Plan base | C.1 estructura del día (4–5 tiempos con horario orientativo); C.2 metas de proteína, fibra, líquidos, grasa, alcohol y micronutrientes (todas a validar); C.3 traducción a palmas sin gramos; C.4 tres tamaños con nutrióloga (opción B); C.5 flujo con la nutrióloga | Cubierto |
| Ejemplos con comida mexicana | B.4 tabla de alimentos mexicanos por pieza; B.5 veinte platillos "desarmados"; E.1 siete días (casa, fonda, tacos, sin carne, oficina y cervezas, mercado, domingo familiar); E.2 diez recetas; G.6 despensa de mercado y tiendita | Cubierto |
| Adaptaciones con GLP-1: poca hambre, náusea, proteína, fuerza | F.1 síntoma por síntoma; B.7 plato chico; F.5 regla de las 4 horas; F.6 proteína cuando no cabe la comida; F.7 semana de cambio indicado por el médico; A2–A3 proteína primero y fuerza; H.5 fuerza en casa; H.9 precauciones propias del GLP-1 | Cubierto (alinear desmayo: #1) |
| Todo marcado "para revisión de nutrióloga con cédula" | Encabezado, A, B, C, D, E (cada sección) y cada cifra ("valor a validar por nutrióloga"); movimiento marcado para el médico | Cubierto |
| Notas de Carlo: dieta, recetas, gramos y equivalentes | C, E.2, D.1–D.4 (medidas caseras + correspondencia SMAE a verificar) | Cubierto (gramos exactos a validar, no inventados) |
| Macros y agua; control de macros y kcal | G.4 tres niveles (base, práctica de 3 días en S05, detallado opcional); F.3 agua en vasos | Cubierto |
| Plan de despensa semanal | G.6 lista modelo por piezas y rutina de compra | Cubierto |
| Reporte de síntomas con las comidas; reconocer qué le cae bien | F.8 registro "qué comí → cómo me cayó" con listas "Me cae bien / Para probar distinto" | Cubierto (nombre: #4) |
| Ejercicio: fuerza 2–3/semana, caminar (40 min por definir), medir pasos, registrar tipo y kcal, deporte que le guste | H.5 (3 niveles, adaptaciones); H.4 (escalera hasta 40 min, decisión I-3); H.3 (pasos +300, techos); H.7 (registro con kcal como "estimación", decisión I-5); H.8 ("4 semanas, 4 pruebas") | Cubierto |
| Criterios transversales | Ver "Cumple sin hallazgos" y hallazgos #1 a #8 | Cumple salvo lo listado |

---

## Notas de coordinación para el orquestador

1. **`08` (bloque 5):** confirmar que los umbrales que mide `08` (proteína por comida sí/no, vasos de agua, pasos con techo 8,000/10,000, minutos 150–300, fuerza 2–3/semana, prueba de sentarse y pararse) son los de 07 C.2, F.3, H.2–H.5.
2. **Anexo de 07 (9 notas de fuentes)** debe pasar a `preguntas-y-decisiones.md` en el bloque 7; verificar que ya estén (la v1 pudo haberlas registrado). La nota 5 (EJ28 "PDF: no" y "7 documentos" que lista 8) es un error de la síntesis, no de 07.
3. **`03-lecciones/semana-05.md` (bloque 6):** las microlecciones P4-1 a P4-8 de B.8 son la base de S05; al revisar S05 comprobar voz "nosotros" y que la prueba de dominio sea la de B.8 (Proteína + 3 de 4 piezas).
4. **PC-08 (bloque 6):** la corrección #4 de 07 usa el mismo nombre que PC-08 fija para `semana-08` ("Tu registro 'qué comí → cómo me cayó'"); cerrar los dos con la misma redacción.

---

## Segunda vuelta · 2026-12-02

**Veredicto: APROBADO** (0 bloqueantes · 0 mayores · 0 menores abiertos). Revisor de la segunda vuelta: orquestador (Fable), por D-08; las correcciones las aplicó el orquestador con el reporte de la primera vuelta ya escrito. Cada hallazgo se verificó releyendo la línea corregida.

| # | Corregido | Cómo quedó (verificado en `07` v2) |
|---|---|---|
| 1 | Sí | F.1 "Mareo o cansancio": "Desmayo → **urgencias o 911** (`06` §3); confusión → **urgencias**; mareo fuerte sin desmayo → médico el mismo día. Con insulina o sulfonilureas: protocolo de hipoglucemia (06)". H.9 "Propio del GLP-1": "Mareo fuerte → médico el mismo día; **desmayo → urgencias o 911** (`06` §3) y ruta M3 hasta el visto bueno de su médico (`04` R-FUE-8b)". Coincide con `06` v2 §3 y §9.3, `04` v2 R-FUE-8b y H.5. |
| 2 | Sí | F.9: "Dolor u opresión en el pecho, o falta de aire, en reposo o con poco esfuerzo, o que empieza con el ejercicio y no se quita al parar → Urgencias o 911 (`06` §3)". Misma redacción que `06` v2 §3. |
| 3 | Sí | B.8: "mándanos foto", "dinos qué piezas ves", "dinos qué pieza pusiste primero", "Mañana te preguntamos cómo te fue". Grep de "mándame", "dime ", "te pregunto": 0. |
| 4 | Sí | F.8 se titula "Tu registro 'qué comí → cómo me cayó' (registro detallado de molestias)"; C.5, F.7 y G.7 dicen "tu registro / registro 'qué comí → cómo me cayó' (F.8)". Grep de "mini registro": 0. |
| 5 | Sí | H.3: "Coincide con `04-motor-de-habitos.md` v2 §4.1 (R-PAS-1 a R-PAS-10), verificado el 2026-12-02." |
| 6 | Sí | Resumen: "Necesito que decidas 9 cosas (sección I, I-1 a I-9; I-1b, cómo se ven las piezas, va con I-1)". |
| 7 | Sí | Estado: "Fecha: 2026-12-02 (versión 2, con los cambios de la revisión de la segunda corrida; versión 1: 2026-11-23) · Entregable 7 de `00-empieza-aqui/encargo.md`". |
| 8 | Sí | G.1: "…sigue tu plan para bajas de azúcar; si no tienes ese plan, no mejoras o te sientes {confundida\|confundido}, llama al 911 (`06` §3)". Igual que la fila de hipoglucemia de `06` §3. |

**Auditoría mecánica tras corregir:** 37 archivos, 1,999 citas, 0 IDs inexistentes, 21 tipo ≠ nivel (las mismas excepciones aceptadas). `07`: 229 citas, 0 IDs inexistentes, 6 tipo ≠ nivel (todas NU04, excepción aceptada). Grep de las cadenas viejas ("médico/urgencias", "Mareo o desmayo → médico", "Debe coincidir con", "mini registro", "mándame"): 0 apariciones.

**Qué no se tocó a propósito:** las cifras nutricionales (todas a validar por la nutrióloga); los umbrales de glucosa de H.9 (EJ28, para el médico); el anexo de notas de fuentes (pasa a `preguntas-y-decisiones.md` en el bloque 7); las decisiones I-1 a I-9 (coinciden con `09`).
