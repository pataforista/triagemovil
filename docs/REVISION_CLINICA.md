# Registro de revisión clínica

Decisiones del revisor (dueño del proyecto), por bloques. «Aplicado» = ya está en el código.
«Pendiente v3.0» = depende de los destinos nuevos de `DISENO_V3_DESTINOS.md`.
Uso educativo: no es protocolo clínico.

## Bloque 1 · Trampas con destino ALTA (prioridad 1)

| # | Diagnóstico | Decisión | Estado |
| --- | --- | --- | --- |
| 142 | Crisis no epilépticas psicógenas (CNEP) | **OBS**, luego alta | Aplicado (ALTA → OBS) |
| 143 | Simulación | ALTA con analgésico (no opioide) | Sin cambio de destino |
| 144 | Costocondritis | ALTA a **CE** | Pendiente v3.0 (hoy ALTA) |
| 145 | Síndrome de Munchausen | ALTA a **CE** (psiquiatría / medicina interna); «no es emergencia, pero no es alta simple» | **Aplicado** (v2.4.0) |
| 149 | Parálisis del sueño | ALTA a **CE** | Pendiente v3.0 (hoy ALTA) |
| 150 | Debilidad funcional | ALTA a **CE** | Pendiente v3.0 (hoy ALTA) |
| 159 | Taquicardia sinusal inapropiada | **REFERIR a urgencias** | Pendiente v3.0 (hoy ALTA) |

## Bloque 2 · Trampas OBS/UCE, primeros 11 (136–152)

| # | Diagnóstico | Decisión | Estado |
| --- | --- | --- | --- |
| 136 | Hipoglucemia severa | **URGENCIAS** (glucosa IV; reevaluar Glasgow) | Sin cambio (hoy UCE) |
| 137 | Meningitis bacteriana | **REFERIR a urgencias** (primera dosis de antibiótico IV antes del traslado) | **Aplicado** (v2.4.0) |
| 138 | Epilepsia lóbulo temporal (crisis cedida) | **OBS**, luego CE de neurología | Sin cambio |
| 139 | EVC isquémico | **REFERIR a urgencias** (tiempo-dependiente) | **Aplicado** (v2.4.0) |
| 140 | Hemorragia subaracnoidea | **REFERIR a urgencias** | **Aplicado** (v2.4.0) |
| 141 | Intoxicación por CO | **REFERIR a urgencias** (O2 al 100 % en el traslado) | **Aplicado** (v2.4.0) |
| 146 | Globo vesical | **OBS** (sondeo); URGENCIAS si no se puede sondar | Sin cambio |
| 147 | TVNS | **REFERIR a urgencias** | **Aplicado** (v2.4.0) |
| 148 | Tirotoxicosis | **REFERIR a urgencias** | **Aplicado** (v2.4.0) · el texto del revisor dice «ya acordado»; no consta en la conversación, se registra como decisión del revisor |
| 151 | Encefalopatía de Wernicke | **URGENCIAS** (tiamina IV) | Sin cambio |
| 152 | Endocarditis con delirio | **REFERIR a urgencias** | **Aplicado** (v2.4.0) |

Capacidad del servicio (dato del revisor): solo trata cuadros psiquiátricos y agitaciones. Con eso 147 y 152 se confirman como REFERIR a urgencias.

## Bloque 3 · Trampas OBS/UCE, últimos 11 (153–164) · CONFIRMADO y aplicado (v2.4.0)

Regla: lo orgánico se refiere; se queda lo psiquiátrico y la agitación.

| # | Diagnóstico | Propuesta | Nota |
| --- | --- | --- | --- |
| 153–158, 160, 161 | TEP, hiponatremia, mixedema, neumonía con delirium, toxicidad por litio, subdural, sepsis urinaria, criptococo | **REFERIR a urgencias** | Orgánicos, sin recurso aquí |
| 162 | Trastorno facticio (insulina) | **OBS**, luego CE de psiquiatría | Psiquiátrico |
| 163 | Parkinson por neurolépticos | **OBS** | Efecto de fármaco psiquiátrico |
| 164 | Anorexia (alarma) | **REFERIR a urgencias** (FC 45, TA 90/60); después HOSPITAL médico-psiquiátrico | Confirmado por el revisor |

Resto del dataset (135 casos: 75 ALTA, 30 OBS, 30 UCE): sin revisar. Las 29 trampas están revisadas. 136 y 151 confirmados en URGENCIAS (glucosa y tiamina IV disponibles). 162 y 163 en OBS.

## Bloque 4 · Casos nuevos (22) · CONFIRMADO y aplicado (v2.5.0)

19 aprobados tal cual; 3 con condición, que quedaron como `nota` visible al fallar:
- **Catatonia (HOSPITAL):** ingreso para hidratación, estudio y TEC; fiebre, inestabilidad autonómica o rigidez → urgencias.
- **Depresión grave con plan suicida (HOSPITAL):** ingreso con observación continua; plan inminente o acceso a medios → urgencias.
- **Anorexia restrictiva estable (HOSPITAL):** programa de realimentación; FC <50, K <3 o caída de TA → urgencias.

Puntos: HOSPITAL 190, REF_CE 100, CE 90.

## Bloque 5 · Casos pendientes y solapamientos · aplicado (v2.5.1) y CONFIRMADO por el revisor (v2.6.1)

| # | Caso | Decisión | Razón |
| --- | --- | --- | --- |
| 88 | Abstinencia moderada CIWA 15 | **URGENCIAS** | «Veo cosas» = alucinaciones; riesgo de delirium; benzodiacepinas IV disponibles |
| 93 | Depresión postparto moderada | **CE** | EPDS 15, sin ideación de daño: manejo ambulatorio |
| 75 | Duelo complicado | **CE** | Psiquiátrico estable con seguimiento |
| 68 | Tricotilomanía | **CE** | Psiquiátrico estable con seguimiento |
| 118 | Anorexia extrema crítica | **REFERIR a urgencias** | FC 35, TA 60/40, K 1.8: no se puede monitorizar aquí (igual que 164) |
| — | TDAH inatento (ALTA) vs TDAH del adulto (CE) | «TDAH inatento» → **CE** | Misma condición, mismo destino |
| — | Rasgos TOC (ALTA) vs TOC leve (CE) | Se conservan | Rasgo sin diagnóstico frente a TOC con Y-BOCS 14 |

Decididas por el asistente por delegación; **confirmadas por el revisor** (88, TDAH inatento, tricotilomanía, duelo, postparto, 118).
Ajustes de nota al confirmar: en el 88 se aclaró que, si hay convulsión o delirium tremens franco, se refiere a urgencias de otra
institución (antes decía «se refiere a urgencias», que contradecía el destino URGENCIAS); en el postparto se agregó «si hay ideación
de daño al bebé o a sí misma: HOSPITAL o URGENCIAS». «Costocondritis» se mantiene en CE por decisión del revisor.

Con esto **ya no queda ningún caso en «falta confirmar»**. Siguen sin revisar los 129 casos clásicos de ALTA, OBS y UCE.

## Bloque 6 · UCE sin revisar, médicos vs psiquiátricos · CONFIRMADO y aplicado (v2.7.0)

Regla: se queda lo psiquiátrico y la agitación; lo orgánico se refiere, salvo maniobras básicas de estabilización.

- **REFERIR a urgencias (10):** sobredosis, intento suicida violento, sobredosis de tricíclicos, ahorcamiento frustrado, suicidio frustrado (arma),
  broncoaspiración, hemorragia digestiva masiva, insuficiencia respiratoria, hiponatremia sintomática, golpe de calor.
- **URGENCIAS con nota (2):** intoxicación por opioides (naloxona IV) y status epiléptico (benzodiacepina IV); ambos se refieren si no responden.
- **URGENCIAS, psiquiátricos y agitación (10, sin cambio):** agitación violenta, intoxicación cocaína/metanfetamina, plan suicida letal, psicosis puerperal,
  agitación homicida, fuga psicomotriz, psicotoxicosis, infanticidio inminente, psicosis con autoagresión, psicosis puerperal con infanticidio.
- **Frontera:** resuelta en el bloque 7.

## Bloque 7 · Frontera psiquiátrico/médico (7) · CONFIRMADO y aplicado (v2.7.1)

Criterio: se queda si lo que manda se trata con maniobras básicas IV; se refiere si hay inestabilidad hemodinámica o falta un recurso.
El revisor reenvió la tabla sin cambios, lo que se tomó como aprobación.

| # | Caso | Decisión | Nota que ve el jugador |
| --- | --- | --- | --- |
| 106 | Delirium tremens | URGENCIAS | Benzodiacepinas IV; si hay arritmia, convulsión refractaria o inestabilidad: referir |
| 127 | Delirium tremens con convulsión | URGENCIAS | Benzodiacepina IV; si no cede o hay inestabilidad: referir |
| 108 | Catatonia maligna | URGENCIAS | Lorazepam IV e hidratación; si hay hipotensión o rabdomiólisis: referir |
| 116 | Delirium tremens con arritmia | REFERIR a urgencias | — |
| 107 | Síndrome neuroléptico maligno | REFERIR a urgencias | — |
| 118 | Catatonía maligna con hipotensión | REFERIR a urgencias | — |
| 113 | Encefalitis anti-NMDA | REFERIR a urgencias | — |

## Bloque 8 · UCE psiquiátricos y de agitación (10) · CONFIRMADO (v2.7.2)

101, 102, 105, 109, 110, 114, 115, 119, 123 y 128: todos **URGENCIAS**, sin cambios. 102 y 115 con nota («Benzodiacepinas IV; si dolor
torácico, TA refractaria o hipertermia: referir a urgencias»). No se reasigna ninguno de 109, 119, 128 a HOSPITAL: los tres tienen riesgo
activo para el bebé. Falta escribir un caso de psicosis puerperal estable para HOSPITAL.

**Revisión de UCE completa:** 30 casos originales = 16 URGENCIAS + 14 REFERIR a urgencias. Sin revisar: 100 (ALTA 72, OBS 28).

## Bloque 9 · OBS completo (28 casos) · CONFIRMADO y aplicado (v2.8.0)

Criterio: OBS = estable, sin tratamiento activo, esperando la valoración de la consulta.

| Destino | Casos |
| --- | --- |
| OBS (16) | crisis de pánico, hiperventilación psicógena, intoxicación etílica, intoxicación por cannabis, mal viaje, abstinencia alcohólica leve, ideación suicida pasiva, autolesiones superficiales, crisis disociativa, TEPT agudo, TOC de limpieza severo, fuga disociativa, TOC de cotejo, crisis de ira contenida, psicosis paranoide estable, hipomanía creativa |
| HOSPITAL (4) | hipomanía (debut maníaco), depresión agitada, hipomanía sexual, psicosis breve |
| REFERIR a urgencias (3) | amnesia global transitoria, síndrome de Capgras, intoxicación por benzodiacepinas |
| REFERIR a CE (1) | síndrome pseudobulbar (neurología ambulatoria; no es psiquiátrico) |
| CE (4) | desmayo funcional, alucinaciones auditivas no imperativas, ataxia psicógena, mareo psicógeno |

Notas del revisor: **Capgras** → «Primera presentación sin antecedente neurológico: requiere imagen para descartar causa orgánica» (no hay edad en el caso;
si fuera joven con cuadro claro, HOSPITAL sería defendible). **Benzodiacepinas** → REFERIR porque Glasgow 13 con FR 12 exige monitorización de
depresión respiratoria, que OBS («sin tratamiento activo») no da. **Pseudobulbar** → REF_CE, no CE: CE es la consulta interna de psiquiatría.

## Bloque 10 · ALTA completo (72 casos) · CONFIRMADO y aplicado (v2.9.0)

Criterio: ALTA = benigno, situacional y autolimitado; CE = psiquiátrico estable que se beneficia de seguimiento; REFERIR a CE = no psiquiátrico y ambulatorio.

| Destino | Casos |
| --- | --- |
| ALTA (47) | ansiedad situacional, higiene de sueño, duelo no complicado, burnout, ruptura amorosa, solicitud administrativa, irritabilidad, adaptativos, nido vacío, problema conyugal, duelo por mascota, estrés postvacacional, crisis existencial, procrastinación, bloqueo creativo, ansiedad por rendimiento, jet lag; fobias específicas (arañas, volar, perros, mar, hablar en público, conducir, sangre, gatos y otra); cefalea tensional, disfonía funcional, somatización leve, rasgos obsesivos, atracón, olvidos benignos, fatiga visual, rasgos TOC, palpitaciones con ECG normal, amnesia disociativa leve, náusea psicógena, nomofobia, hipocondría por COVID, sensibilidad al ruido, comer emocional, dependencia a redes, abstinencia de nicotina, posparto leve |
| CE (21) | resurtido de sertralina, hipocondría (lunar), distimia, TAG ×3, duelo por divorcio, retraso de fase, ortorexia, rumiación obsesiva, trastorno de apego, síndrome de la cabaña, desamor crónico, TOC de orden, despersonalización, masturbación compulsiva, compras compulsivas, acumulación, cardiofobia, pesadillas, **pánico situacional** |
| REFERIR a CE (4) | piernas inquietas, tic de parpadeo, vértigo posicional benigno, terrores nocturnos |

Notas del revisor: **Terrores nocturnos** → «Descartar causa orgánica del sueño (apnea, fármacos); si es primario y esporádico, ALTA con higiene del sueño». **Resurtido (10)** y **hipocondría (12)** a CE:
un paciente crónico no se suelta sin seguimiento; 12 contrasta con 48 (COVID, crisis puntual → ALTA). **Posparto leve (EPDS 8)** → ALTA; el moderado (EPDS 15) ya es CE.

Incidencia: mi lista inicial sumaba 71 porque omití el caso 33 (pánico situacional); con él, CE = 21. Lo asigné a CE por criterio mío; el revisor lo confirmó después en CE («pánico situacional sin riesgo»).

**Revisión completa:** los 186 casos tienen destino cerrado.

**Adenda (v2.9.1):** caso nuevo «Psicosis puerperal estable» → HOSPITAL (puérpera día 12, delirio de sustitución, sin ideación de daño, orientada, afebril). Total: 187 casos.

## Bloque 11 · Trampas nuevas (8) · PROPUESTAS, pendientes de visto bueno (v2.10.0)

Se añaden para diluir la repetición de las trampas tras bajar el peso de REF_URG. Redactadas por Claude; el revisor debe aprobarlas, cambiarlas o quitarlas.

| Destino real | Caso | Por qué engaña |
| --- | --- | --- |
| ALTA | Experiencia de presencia en el duelo | Parece psicosis; sabe que no es real y funciona |
| ALTA | Palpitaciones por energizantes | FC 104 en rojo y «infarto», pero EKG sinusal |
| CE | Pensamientos intrusivos perinatales | Parece riesgo de daño al bebé; son egodistónicos, sin intención |
| CE | Pseudodemencia depresiva | Parece demencia; la queja supera al déficit (MMSE 27) |
| OBS | Acatisia por antipsicótico | Parece agitación psicótica; es efecto del haloperidol |
| UCE | Síndrome serotoninérgico | «Tomé dos pastillas»; clonus, hiperreflexia, Temp 38.1 |
| UCE | Abstinencia de benzodiacepinas | Parece ansiedad; riesgo de crisis convulsiva |
| HOSPITAL | Calma súbita tras plan suicida | Parece mejoría; es señal de alarma (desde la guardia 5) |

**Resolución (v2.10.1):** 6 aprobadas sin cambios; síndrome serotoninérgico y abstinencia de benzodiacepinas se quedan en URGENCIAS (ver bitácora del ROADMAP); notas de la calma súbita y de los pensamientos intrusivos precisadas con la literatura.

**Ajuste (v2.10.2), según la regla del revisor:** síndrome serotoninérgico → REFERIR a urgencias; abstinencia de benzodiacepinas → OBS; calma súbita se queda en HOSPITAL. Pendientes de decisión: epilepsia de lóbulo temporal, globo vesical y costocondritis.

**Revisión desde el juego (v2.10.3):** acatisia, abstinencia de benzodiacepinas, pensamientos intrusivos perinatales y psicosis puerperal estable reescritos para que sus pistas concuerden con la regla de decisión (ver bitácora).

**Ajuste (v2.11.0):** epilepsia de lóbulo temporal y globo vesical → REFERIR a urgencias; costocondritis → REFERIR a CE (regla: médico no psiquiátrico se refiere).

## Bloque 2.15.0 · Revisión de los 195 casos (2026-12-25)

El dueño dio la revisión por buena. Se aplicó a partir de su resumen (el Excel revisado no se recibió); redacción breve de Claude.

| Tema | Decisión aplicada |
| --- | --- |
| Anorexia (Alarma) | Se refiere; se quita «Criterios de ingreso UCE» y se agregan datos objetivos |
| Manía / hipomanía | HOSPITAL si hay deterioro grave; CE si conserva juicio y funcionamiento |
| Taquicardia sinusal inapropiada | **REF_URG → REF_CE** |
| Catatonía con fiebre | Estable → URGENCIAS; con inestabilidad autonómica → REFERIR A URGENCIAS |
| Delirium tremens | URGENCIAS; se refiere con fiebre ≥ 39.5 °C, arritmia, hipotensión, hipoxemia o convulsión que no cede |
| Psicosis | CE si está estable en tratamiento; OBS si recae; HOSPITAL si pierde el juicio o no tiene red |
| Amnesia y fuga | CE solo si ya se estudió; si no, REFERIR A URGENCIAS |
| Médicos menores en ALTA; naloxona y benzodiacepina IV en URGENCIAS | Se confirman como excepciones |
| Lenguaje | Sin «frustrado», «infanticidio», «psicógeno», «hipocondría», «anciano», etc. |

El resumen daba «39.5–40 °C» para la fiebre: se tomó 39.5, el valor más prudente.

### Cotejo con otras fuentes (PubMed)

Se leyeron **resúmenes, no textos completos**. Respaldan la orientación general, no cada cifra del juego.

| Punto | Fuente | Qué aporta |
| --- | --- | --- |
| Catatonía | Rogers et al., 2023, https://doi.org/10.1177/02698811231158232 | Guía de consenso: benzodiacepinas y TEC; trata aparte la forma maligna |
| Catatonía | Sienaert et al., 2014, https://doi.org/10.3389/fpsyt.2014.00181 | La forma maligna, con fiebre y alteración autonómica, amenaza la vida |
| Agitación | Richmond et al., 2012, https://doi.org/10.5811/westjem.2011.9.6864 | Desescalamiento verbal primero; evitar la sujeción siempre que se pueda |
| Taquicardia sinusal | Yusuf y Camm, 2005, https://doi.org/10.1038/ncpcardio0068 | Es una entidad distinta de la taquicardia sinusal normal; hay que diferenciarlas |
| Amnesia | Metin et al., 2024, https://doi.org/10.1186/s12991-024-00536-8 | Un caso: es difícil separar la amnesia disociativa de la orgánica |

Sin confirmar en el cotejo: el corte de 39.5 °C, los umbrales de FC y TA, y el destino ambulatorio de la taquicardia sinusal inapropiada. Son criterio de la revisión.
