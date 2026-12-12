# Diseño v3.0 · Destinos, servicios y Módulo B

> **Estado: etapas 1, 2 y 3 implementadas y activas** (v2.6.0): destinos, botones, puntuación, progresión, casos y Módulo B.
> Desviaciones: mandar a OBS un caso de urgencias sigue siendo error normal (−10); HOSPITAL vale 190; el Módulo B arranca en la guardia 2 con 1 uso y la pista descarta 1 de cada 3 opciones.
> Las reglas de gamificación de abajo las fijó Claude por delegación del dueño; el dueño puede vetarlas.
> Lo marcado **[CLÍNICO]** lo decide la revisión médica de los 164 casos, no este documento.
> Uso educativo: no es protocolo clínico.

## 1. Servicios: qué ofrecen y qué no

**Capacidad real del servicio (dato del dueño):** solo puede tratar **cuadros psiquiátricos y agitaciones**; no
tiene casi ningún otro recurso. **Regla de referencia:** se refiere lo que el servicio no puede tratar de ningún
modo, es decir, **todo caso orgánico**, salvo maniobras básicas de estabilización (p. ej. glucosa o tiamina IV).
El medicamento IV de URGENCIAS se entiende como el de sedación y manejo psiquiátrico.

| Destino | Qué ofrece | Qué NO ofrece |
| --- | --- | --- |
| **ALTA** (a casa) | Regreso a casa con indicaciones y datos de alarma. | Vigilancia, tratamiento o cita. |
| **CE** (consulta externa) | Alta a casa **estable** con cita programada en esta institución (salud mental, medicina interna). | Atención inmediata; no sirve si el paciente puede deteriorarse antes de la cita. |
| **OBS** | Lugar donde el paciente **espera la valoración de la consulta**. | Tratamiento activo, medicación IV. |
| **URGENCIAS** (hoy «UCE») | **Camas y medicamento intravenoso**; manejo del cuadro agudo. | Tratamiento prolongado, sujeción sostenida, TEC. |
| **HOSPITAL** | **Tratamiento más largo**, con **sujeción** y **TEC**. | Resolver lo inmediato. |
| **REFERIR a urgencias** (otra institución) | Recurso de urgencia que este servicio no tiene. **Los casos orgánicos se refieren aquí.** | Nada: es la salida al llegar al límite del servicio. |
| **REFERIR a CE** (otra institución) | Recurso ambulatorio que este servicio no tiene, paciente estable. | Urgencias. |

Regla fija: **referir no sustituye a estabilizar.** Regla de estabilidad: un paciente **inestable** (algún
signo vital en `danger` según `vitals.js`) no puede ir a ALTA, CE ni OBS: **primero urgencias.**

## 2. Módulo B (comodín «pedir ayuda»)

Es una mecánica del juego. Sin nombres de personas en la interfaz ni en las notas.

| Parámetro | Valor propuesto | Por qué (gamificación) |
| --- | --- | --- |
| Recarga | +1 uso cada **5 casos atendidos** (se cuentan decisiones, no aciertos) | Recompensa constancia; no hay bola de nieve para quien ya acierta. |
| Acumulación | Máximo **2** usos guardados | Permite una decisión táctica sin volver trivial el juego. |
| Efecto en el tiempo | Reloj, llegadas y estancia en camas a **50 %** durante **8 s** | Alivio de presión sin pausar: sigue habiendo tensión. |
| Pista | **Descarta un destino incorrecto** (calculado, sin redactar 164 pistas) | Reduce incertidumbre sin regalar la respuesta. |
| Costo | El acierto de ese paciente vale **75 %** y no da bono de rapidez; **no** rompe la racha | Cuesta algo, pero no castiga el uso. |
| Disponibilidad | Visible desde la guardia 2; en la 1 es tutorial gratuito | Introducción gradual. |
| Tarjeta | Sigue sin revelar nada; la pista aparece solo al pedirla | Respeta la regla del proyecto. |

## 3. Reglas de puntuación nuevas

Se mantienen: bono de rapidez +10 (< 3 s), error −10, racha desde 3, piedad (3 errores → +15 s).

| Destino correcto | Puntos de acierto | Notas |
| --- | --- | --- |
| ALTA | 80 | Sin cambio. |
| CE | 90 | Ligeramente más que ALTA: exige distinguir seguimiento. |
| OBS | 120 | Sin cambio. |
| URGENCIAS | 200 | Sin cambio. |
| HOSPITAL | 190 | Por debajo de URGENCIAS (200): ingresar no es más grave que reanimar. |
| REFERIR a CE | 100 | Sin cama. |
| REFERIR a urgencias | 180 | Sin cama. |
| Trampa | 150 | Sin cambio. |

- **Casi acierto** (familia correcta, variante errada: p. ej. ALTA en vez de CE, o REFERIR a CE en vez de a
  urgencias): **mitad de puntos, sin penalización y sin romper la racha.** Premia entender el problema.
- **Error crítico (−20):** mandar a ALTA / CE / OBS a un paciente inestable o de URGENCIAS / HOSPITAL / REFERIR a urgencias.
- **REFERIR equivocado: −15**, para que no sea un botón «para salir del paso».
- REFERIR y HOSPITAL **no ocupan cama** del servicio (el paciente sale). URGENCIAS y OBS siguen ocupándola.

## 4. Progresión (que el jugador aprenda un concepto a la vez)

| Guardia | Se desbloquea | Aviso |
| --- | --- | --- |
| 1 | ALTA, OBS | — |
| 2 | URGENCIAS (antes «UCE») y Módulo B | Aviso de «nuevo destino» |
| 3 | CE | Aviso + reacción del supervisor |
| 4 | REFERIR (a urgencias / a CE) | Aviso |
| 5 | HOSPITAL | Aviso |
| 6–8 | Todos; más casos trampa orgánicos | — |

`generatePatient` solo produce casos cuyo destino correcto ya está desbloqueado.

## 5. Interfaz

Cuatro botones principales de ≥ 48 px: **ALTA · OBS · URGENCIAS · REFERIR**. Los que tienen variante abren una
segunda fila con dos opciones (ALTA: casa / CE; URGENCIAS: tratar aquí / hospital; REFERIR: urgencias / CE).
El bono de rapidez cuenta hasta la confirmación final. El Módulo B es un quinto botón con contador de usos.

## 6. Cambios de datos que dependen de la revisión clínica

- **[CLÍNICO]** Los 13 casos trampa con destino UCE y los demás **casos orgánicos**: propuesta de partida →
  REFERIR a urgencias. Los psiquiátricos agudos se quedan en URGENCIAS.
- **[CLÍNICO]** Casos que pasan a **HOSPITAL** (tratamiento largo, sujeción, TEC): los define el revisor.
- **[CLÍNICO]** Casos que pasan a **CE** o **REFERIR a CE** (p. ej. Munchausen).
- Renombrar «UCE» a «URGENCIAS» en la interfaz; el id interno `UCE` se conserva.

## 7. Pendientes antes de implementar

1. Veto o ajuste del dueño a este documento.
2. Terminar la revisión clínica de los 164 casos (la hoja ya existe).
3. Decidir si la referencia a otra institución usa siempre una sola institución (afecta solo al texto).
