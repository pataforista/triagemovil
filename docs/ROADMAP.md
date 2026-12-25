# Triage Tycoon · Roadmap y mapa del sistema

> **Regla de mantenimiento (obligatoria).** Este archivo es la fuente de verdad sobre cómo funciona la app.
> Cualquier cambio en código, datos, estilos, configuración o despliegue **debe** venir acompañado de:
> 1. la actualización de la sección afectada, y
> 2. una entrada nueva en [Bitácora de cambios](#11-bitácora-de-cambios).
>
> La regla se hace cumplir de tres formas (ver [§9](#9-calidad-y-cumplimiento-del-roadmap)):
> la CI falla si cambia la app sin que cambie este archivo, un hook de Claude Code impide cerrar una sesión
> en el mismo caso, y `CLAUDE.md` lo exige como primera instrucción.

Última actualización: **2026-12-25** · versión `2.16.1`

---

## 1. Qué es

Juego móvil (PWA) de triage en urgencias para residentes de primer año. El jugador recibe pacientes con
queja principal y signos vitales y decide su destino entre siete opciones (cuatro botones; ALTA, URGENCIAS y REFERIR abren una segunda fila):
**ALTA**, **ALTA a CE** (consulta externa), **OBS** (observación), **URGENCIAS** (id `UCE`; camas y medicación IV), **HOSPITAL**
(tratamiento largo con sujeción y TEC), **REFERIR a urgencias** y **REFERIR a CE** (ver §3 y `docs/DISENO_V3_DESTINOS.md`).
Los destinos se desbloquean por guardia y el Módulo B ofrece una ayuda limitada.

**Regla de decisión (del revisor).** El servicio solo trata lo psiquiátrico y la agitación, y sus camas son limitadas (OBS libera en 6 s y URGENCIAS en 12 s; llenarlas
penaliza). Por eso: lo **médico no psiquiátrico**, aunque sea urgente, se **refiere a urgencias de otra institución** (salvo maniobras básicas de estabilización:
glucosa, tiamina, naloxona, benzodiacepinas IV); lo **psiquiátrico sin riesgo** va a **CE**; lo **psiquiátrico con riesgo** pasa a **observación**; el que necesita
medicación IV o contención activa va a **URGENCIAS** y el de tratamiento largo (sujeción, TEC) a **HOSPITAL**. El Módulo B solo da más tiempo (reloj, llegadas y camas al 50 % durante 8 s); no da pistas. Ocho guardias de dificultad creciente; si llega a la meta de
puntos, "cena".

Uso educativo y lúdico. **Prioridad del dueño: diversión y reflexión, no exhaustividad;** quien quiera profundizar tendrá que leer aparte. Los umbrales y casos son didácticos; **no** son un protocolo clínico.

## 2. Comandos

| Comando | Qué hace |
| --- | --- |
| `npm ci` | Instala dependencias exactas del `package-lock.json` |
| `npm run dev` | Servidor de desarrollo (Vite) |
| `npm run build` | Build de producción en `dist/` (usa `BASE_PATH` si existe) |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run lint` | ESLint (incluye reglas de hooks de React) |
| `npm test` | Pruebas de la lógica pura (`node --test`, sin dependencias extra) |
| `npm run check:roadmap` | Falla si cambió la app y este archivo no |
| `npm run simulate` | Simula las 8 guardias con jugadores artificiales (precisión y tiempo de reacción fijos) para revisar las metas |
| `npm run generate-icons` | Regenera los íconos PWA desde `public/logo.jpg` |

Node 20+ (`.node-version` = 20; la CI usa 22).

## 3. Arquitectura

Stack: **React 19 + Vite 7 + Tailwind 3 + vite-plugin-pwa**. Sin router, sin estado global, sin backend.

```
src/
├── main.jsx                 Punto de entrada (StrictMode)
├── App.jsx                  Máquina de fases + progreso en localStorage
├── index.css                Tokens de color, componentes CSS (.panel, .btn…), animaciones
├── game/
│   ├── rules.js             Reglas PURAS: puntuación, racha, estrellas, penalizaciones, camas  ← lógica del juego
│   ├── avatar.js            Rasgos del retrato (sexo, edad, queja visible); nunca recibe el destino
│   └── vitals.js            Texto de signos vitales → tarjetas con estado normal/warning/danger
├── data/
│   ├── levels.js            Las 8 guardias (duración, ritmo, camas, meta, comida, premio)
│   ├── destinations.js      Texto e ícono de cada destino, grupos de botones y consejo por guardia
│   └── patients.js          Casos clínicos + generador de pacientes por nivel
├── components/
│   ├── IntroScreen.jsx      Portada, continuar / reiniciar
│   ├── Avatar.jsx           Sprites SVG: pacientes (con gesto) y Dr. Jaspers (4 gestos)
│   ├── Briefing.jsx         Presentación de la guardia: solo lo nuevo; el reloj espera
│   ├── TutorialModal.jsx    Manual (lee los números de RULES, nunca los duplica)
│   ├── GameScreen.jsx       Bucle de juego: reloj, llegadas, decisiones, pausa
│   ├── PatientCard.jsx      Tarjeta del paciente que se atiende (retrato, queja, signos, hallazgos)
│   ├── DecisionBar.jsx      Botones de destino, fijos abajo; la variante reemplaza a la fila principal
│   ├── Ward.jsx             Camas OBS / UCE con el retrato de quien las ocupa
│   ├── Supervisor.jsx       Franja única de retroalimentación: Dr. Jaspers + resultado
│   ├── SoundToggle.jsx      Botón 🔊/🔇 (portada y pausa); guarda la preferencia
│   ├── ReportScreen.jsx     Resultado, sello, estrellas, récord, repaso de fallos, repetir / siguiente
│   └── EndScreen.jsx        Fin de la residencia
└── utils/
    ├── audio.js             Motor de sonido sintetizado (Web Audio, sin archivos) + silencio
    └── haptics.js           Vibración (navigator.vibrate)
tests/rules.test.js          Pruebas de rules.js, vitals.js y el generador
scripts/check-roadmap.mjs    Verificador de este documento (CI + hook)
scripts/simulate.mjs         Simulador de guardias (balance de metas)
docs/DISENO_V3_DESTINOS.md   Propuesta v3.0 (no implementada): destinos nuevos y Módulo B
docs/PENDIENTES_SPRITES.md   Lista de sprites por dibujar, por etapas
docs/REVISION_CLINICA.md     Registro de decisiones del revisor, por bloques
```

**Principio de diseño:** la lógica que decide puntos vive en `src/game/` como funciones puras y probadas.
Los componentes solo orquestan estado y pintan. Si una regla cambia, se cambia en `rules.js` y la UI
(incluido el manual) la refleja sola.

## 4. Flujo de la app

```
INTRO ──Iniciar──▶ GAME ──tiempo = 0──▶ REPORT ──Siguiente──▶ GAME (nivel+1) … ──▶ END
                     ▲                    │
                     └────Repetir─────────┘  (si no tiene 3 estrellas)
```

- `App.jsx` guarda en `localStorage`: `triage_phase`, `triage_level_index`, `triage_last_score`,
  `triage_best` (mejor puntaje por guardia, solo con la precisión mínima) y `triage_last_accuracy`. El detalle para el repaso no se guarda: se pierde al recargar.
  `audio.js` guarda `triage_muted` (`'1'` = silencio).
  Todo acceso va en `try/catch` (modo privado no rompe el juego). Valores inválidos vuelven a `INTRO` / nivel 0.
- Reprobar **no** bloquea el avance: el jugador puede seguir o repetir la guardia.
- `GameScreen` se monta con `key={level.id}`; cambiar de nivel o repetir reinicia todo su estado.

### Bucle de juego (`GameScreen.jsx`)

- Empieza con la **presentación** (`Briefing`): destino nuevo y un consejo. El reloj arranca con «Empezar».
- **Un paciente a la vez.** La tarjeta muestra al más antiguo; los demás esperan en una fila de retratos y se puede
  tocar uno para atenderlo antes. Los botones no cambian de lugar.
- Un `setInterval` de 1 s descuenta el reloj y el tiempo de cada cama ocupada.
- Otro `setInterval` (cada `level.spawnRate` ms) agrega pacientes; máximo `RULES.maxWaiting` (6, contando al que se atiende).
- Con la sala vacía, el siguiente llega en `RULES.refillMs` (0.7 s): sin tiempos muertos.
- Pausa manual o **automática** al ocultarse la app (`visibilitychange`). En pausa se detienen reloj,
  llegadas, pitidos de monitor y botones; el botón de silencio aparece en la pausa, junto a «Salir al menú».
- Al llegar a 0 s suena el silbato y, 700 ms después, se llama `onFinish({ score, log, bestCombo })` una sola vez (guardado por `useRef`).
- Al decidir, la tarjeta se marca `exiting` (anima su salida) y se retira a los 300 ms; no cuenta para el tope. Mientras sale, los botones se bloquean
  (un doble toque no decide por el siguiente paciente).

## 5. Reglas del juego

Todas en `src/game/rules.js` → objeto `RULES`.

| Regla | Valor |
| --- | --- |
| Acierto | `score` del caso: ALTA 80 · OBS 120 · UCE 200 · trampa 150 |
| Bono de rapidez | +10 si decide en < 5 s desde que el paciente está enfrente |
| Error | −10 |
| Error crítico (sub-triage) | −20 si el destino correcto era **UCE** y se eligió **ALTA** |
| OBS llena | −5 y se rompe la racha |
| UCE llena | −10 y se rompe la racha |
| Racha | desde el 3.er acierto seguido, +20 por cada uno |
| Aprobar | Llegar a la meta **y** acertar ≥ 50 % de los casos (`minAccuracy`). Los casi aciertos no cuentan como acierto |
| Estrellas | 0 si no aprueba · 1 = meta · 2 = 1.6 × meta · 3 = 2.4 × meta |
| Piedad | 3 errores seguidos → +15 s, máximo 2 veces por guardia (`pityMax`) |
| Estancia en cama | OBS 6 s, UCE 12 s |
| Módulo B (guardia 2+) | Botón «pedir ayuda»: pone reloj, llegadas y camas al 50 % durante 8 s. No toca al paciente ni da pistas; la puntuación no cambia. No se puede reactivar mientras dura. Empieza con 1 uso; +1 cada 5 casos atendidos (máx. 2) |
| Casi acierto (v3.0) | Misma familia, otra variante (ALTA↔CE, UCE↔HOSPITAL, REF_URG↔REF_CE): 50 % de los puntos del caso, sin castigo y sin romper la racha |
| REFERIR equivocado (v3.0) | −15 |
| Error crítico (v3.0) | Mandar a ALTA o CE un caso de UCE, HOSPITAL o REF_URG: −20 |

**Destinos (v3.0, etapas 1 y 2: activos).** `DECISIONS` = ALTA, CE, OBS, UCE, HOSPITAL, REF_URG, REF_CE; en pantalla
`UCE` se llama **URGENCIAS** (`LABELS`; el id interno no cambia). Solo OBS y UCE ocupan cama (`BED_AREAS`). Cada
guardia declara `destinations` en `levels.js`: son los botones disponibles **y** los destinos que el generador puede
producir (`generatePatient` descarta casos cuyo destino correcto aún no está desbloqueado). Capacidad real del
servicio: solo trata cuadros psiquiátricos y agitaciones, por eso **todo caso orgánico se refiere a urgencias**
(`REF_URG`). Diseño completo en `docs/DISENO_V3_DESTINOS.md`; decisiones del revisor en `docs/REVISION_CLINICA.md`.

## 6. Pacientes y dificultad

`generatePatient(levelId)` elige **primero la categoría** con pesos por nivel y **después** un caso al azar
dentro de ella, evitando repetir los últimos 40 diagnósticos. Así, tener 47 casos ALTA y 16 UCE no sesga la
mezcla.

| Guardia | Duración | Llegada cada | Camas OBS | Camas UCE | Meta | ALTA / OBS / UCE / Trampa (%) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 75 s | 4.2 s | 3 | 0 | $400 | 60 / 40 / 0 / 0 |
| 2 | 95 s | 3.8 s | 3 | 2 | $800 | 40 / 30 / 30 / 0 |
| 3 | 115 s | 3.4 s | 3 | 2 | $1100 | 38 / 28 / 28 / 5 |
| 4 | 130 s | 4 s | 4 | 3 | $1500 | 36 / 27 / 27 / 10 |
| 5 | 145 s | 4 s | 4 | 4 | $1900 | 34 / 26 / 26 / 15 |
| 6 | 160 s | 3.8 s | 5 | 5 | $2500 | 32 / 24 / 24 / 20 |
| 7 | 180 s | 3.6 s | 5 | 6 | $3000 | 30 / 22 / 22 / 25 |
| 8 | 220 s | 3.4 s | 6 | 8 | $3900 | 28 / 21 / 21 / 30 |

Fórmula: guardia 1 fija; desde la 2, trampa = `min(5 % × (nivel − 2), 30 %)` y el resto se reparte 40/30/30.

Inventario actual de casos (195): ALTA 47 · OBS 11 · UCE 16 · CE 42 · HOSPITAL 13 · REF_CE 11 · REF_URG 17 · Trampa 38 (ALTA 3, CE 5, OBS 5, UCE 2, HOSPITAL 1, REF_CE 2, REF_URG 20).
El reparto de la tabla vale para las categorías clásicas; los destinos nuevos toman parte de lo que no es trampa: **CE 10 % desde la guardia 3, REF_URG 10 % en la 4 y la 5 y 3 % desde la 6, HOSPITAL 10 % desde la 5, REF_CE 7 % desde la 6** (`NEW_SHARE` en `patients.js`). REF_URG también sale como trampa (18 casos). **Vigilar:** en la guardia 8 REF_URG llega a ~21 % de los pacientes (la categoría más frecuente, junto a ALTA).

Destinos por guardia (desbloqueo): 1 ALTA, OBS · 2 + URGENCIAS · 3 + CE · 4 + REFERIR A URGENCIAS · 5 + HOSPITAL · 6-8 + REFERIR A CE. **Regla: un destino nuevo por guardia, como máximo.**

### Agregar un caso
Campo opcional `nota`: texto del repaso al final de la guardia, para fallos y casi aciertos (criterio de escalamiento); úsalo cuando el destino depende de un dato que cambia la decisión.
En `src/data/patients.js`, dentro del arreglo de su categoría:
```js
{ type: "OBS", score: 120, sprite: "🤢", diag: "Nombre único", txt: ["Queja 1", "Queja 2"], vitals: ["FC 110 | TA 100/60"] }
```
- `sprite` es el **ícono del diagnóstico** (un solo emoji, Unicode 13 o anterior). Solo aparece en el repaso, después de decidir:
  en la tarjeta delataba la respuesta. El retrato se genera solo.
- `diag` debe ser único (lo usa el filtro anti-repetición).
- Opcionales: `sex: "F" | "M"` y `age: [mín, máx]` cuando el texto del caso lo exige (posparto, «anciano», adjetivos con género); sin ellos, nombre y edad (18–85) son al azar.
- Signos vitales separados por `|`. `vitals.js` reconoce FC, Sat/SpO₂, TA, Temp, FR, Glu, Glasgow; lo demás
  se muestra como "Hallazgo". Conserva el matiz junto a la cifra: «(falsa)», «en crisis», «en reposo», «basal».
- Trampa: `type: "TRAP"` y `real` con cualquier destino (`ALTA`, `CE`, `OBS`, `UCE`, `REF_URG`…).
- Puntos por tipo: ALTA 80 · CE 90 · REF_CE 100 · OBS 120 · REF_URG 180 · HOSPITAL 190 · UCE 200 · trampa 150.
- **Tono:** texto corto, sin estigma y neutro en género salvo motivo biológico. La nota invita a pensar en una idea; el estudio va fuera del juego.
- `npm test` valida que todo caso tenga un destino válido.

### Agregar o ajustar una guardia
Editar `src/data/levels.js`. Si `uce: 0`, `categoryWeights` debe dar 0 % de UCE (la prueba lo verifica).
Actualizar la tabla de arriba.

## 7. Diseño visual

Dirección: **monitor clínico nocturno**. Fondo azul muy oscuro, superficies translúcidas, un solo acento
(azul cielo) y los tres colores de triage reservados para su significado.

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#050b18` | Fondo, `theme_color` de la PWA |
| `--accent` / sky-400 | `#38bdf8` | Botón principal, foco, marca |
| `alta` | `#2dd4bf` | ALTA, aciertos |
| `obs` | `#fbbf24` | OBS, valores en alerta |
| `uce` | `#fb7185` | UCE, valores peligrosos, errores |

Los colores de triage están en `:root` (`index.css`) **y** en `tailwind.config.js` (`text-alta`, `bg-obs/10`…).
Si cambias uno, cambia ambos.

Componentes CSS (`@layer components` en `index.css`): `.panel`, `.btn` + `.btn-primary | -ghost | -alta |
-obs | -uce`, `.eyebrow`, `.mono`.

### Sprites

Todo es SVG en `Avatar.jsx`, sin archivos ni red. Pacientes: 5 tonos de piel, 7 peinados (canas desde los 60 años), lentes, barba y
5 gestos. El gesto sale de la queja visible: `¡…!` o «grita» → grita; «(…)» → ausente; el resto, al azar entre tranquilo, preocupado y cansado.
El retrato se repite en tarjeta, fila de espera y camas. La ropa evita los colores de triage. Dr. Jaspers: `START`, `GOOD`, `COMBO`, `BAD`.

### Carga cognitiva

- Un paciente, una pregunta: signos con cifra en cuadros (3 por fila) y hallazgos en lista.
- **Un solo canal de respuesta**: la franja de Jaspers, de alto fijo. No hay avisos flotantes sobre la tarjeta. Jaspers solo habla al
  empezar, cada 3 aciertos en racha y en error crítico.
- Durante la guardia, un fallo dice solo el destino correcto y el diagnóstico; la nota clínica se lee en el repaso, sin reloj.
- Cada guardia presenta únicamente lo que se desbloquea.

### Animaciones (`index.css`)

Curvas compartidas: `--ease-out` y `--ease-spring`. Todas duran < 0.5 s salvo el confeti y los bucles indicados.

| Clase | Dónde | Qué hace |
| --- | --- | --- |
| `anim-card-in` | `PatientCard` | El paciente entra desde la derecha con leve rebote |
| `card-exit-ALTA / -OBS / -UCE` | `PatientCard` | Salida según la decisión: ALTA a la izquierda, OBS hacia abajo, UCE con halo rojo. Dura `EXIT_MS` (300 ms) en `GameScreen` |
| `screen-flash-ok / -bad` | `GameScreen` | Destello de borde verde o rojo tras cada decisión |
| `anim-shake` | Cabecera del juego, Dr. Jaspers | Temblor en cada error |
| `urgent-vignette` | `GameScreen` | Viñeta roja que late en los últimos 10 s (`URGENT_SECONDS`) |
| `anim-bump` | Marcador, reloj urgente | Rebote al cambiar el número |
| `float-points` | Marcador | Los puntos ganados o perdidos suben y se desvanecen |
| `bar-goal` | Barra de progreso | Brillo dorado en bucle al alcanzar la meta |
| `anim-pop` | Camas, racha, comida del reporte | Aparición con rebote |
| `anim-stamp` | Reporte | Sello APROBADO / REPROBADO con desenfoque inicial |
| `confetti` | Reporte (solo si aprueba) | 36 piezas con posición, giro y retraso aleatorios |
| `anim-ecg` | Portada | Trazo de ECG que se dibuja en bucle |
| `anim-rise` | Pantallas | Entrada suave |
| `avatar-eyes` | `PatientCard` | Parpadeo del paciente que se atiende (no en fila ni camas) |

Reglas: las claves (`key`) que fuerzan reinicio de animación llevan prefijo (`hdr-`, `sup-`, `score-`…).
Dos hermanos con la misma `key` hacen que React duplique elementos.

### Sonido (`src/utils/audio.js`)

Todo es síntesis con Web Audio: osciladores y ruido filtrado. Pasa por un bus maestro (ganancia + compresor)
que también aplica el silencio.

| Función | Cuándo suena | Carácter |
| --- | --- | --- |
| `playArrival` | Llega un paciente | "Ding-dong" muy suave |
| `playMonitor(urgent)` | Cada 2 s; cada 1 s y más agudo en los últimos 10 s | Pitido de monitor cardíaco |
| `playCorrect(combo)` | Acierto | Dos notas ascendentes; sube medio tono por acierto en racha (tope: una octava) |
| `playError` | Error | Zumbido grave que cae |
| `playCritical` | Mandar a casa a un paciente de UCE | Alarma de tres pitidos |
| `playBlocked` | Cama llena | Golpe sordo |
| `playBreath` | Regalo de +15 s | Suspiro con "whoosh" |
| `playGoal` | Se alcanza la meta | Arpegio brillante |
| `playWhistle` | Se acaba el tiempo | Silbato (el reporte aparece 700 ms después) |
| `playTick`, `playStamp` | Reporte | Contador tipo caja registradora y golpe del sello |
| `playSuccess` / `playFail` | Reporte | Fanfarria o "wah-wah" de trombón triste |
| `playPop` | Botones de interfaz | Clic corto |

El sonido de fondo continuo (zumbido de 65 Hz) se eliminó: cansaba y gastaba batería.

Reglas de diseño que no se negocian:
- **La tarjeta del paciente es neutra.** Ningún color, borde o icono puede delatar la respuesta.
- Texto mínimo 11 px; botones táctiles ≥ 44–48 px.
- Sin canvas ni animaciones infinitas de fondo (batería). `prefers-reduced-motion` anula animaciones.
- No se bloquea el zoom del usuario (`touch-action: manipulation` evita solo el doble toque).
- Fuentes: Outfit (texto) y JetBrains Mono (números), cargadas con `<link>` + `preconnect` en `index.html`.

## 8. PWA y despliegue

- `vite.config.js` → `vite-plugin-pwa` con `registerType: 'autoUpdate'`. Precachea JS, CSS, HTML e íconos
  (~300 KB). `logo.jpg` se excluye: solo sirve para previsualizaciones en redes.
- `start_url` y `scope` son `'.'` (relativos al manifest).
- `public/_headers`: reglas de caché para Cloudflare Pages (SW y manifest sin caché; `/assets/*` inmutable).

**Sitio oficial: Cloudflare Pages → https://triagemoviljuego.pages.dev/** (confirmado por el dueño el 2026-10-18).

- Cloudflare construye desde el repo con `npm run build` y publica `dist/` (`wrangler.toml`). Base `/`.
- `index.html` (canonical, Open Graph, Twitter), `public/sitemap.xml`, `public/robots.txt` y
  `package.json#homepage` apuntan a esa URL. Si el dominio cambia, se actualizan los cinco a la vez.
- GitHub Pages ya no se usa: se eliminó `.github/workflows/deploy.yml`.
- `BASE_PATH` sigue soportado en `vite.config.js` por si algún día se publica bajo una subruta.
- `wrangler.toml` usa `name = "triagemovil"` y el proyecto vive en `triagemoviljuego`. Insufficient data
  sobre si importa: con la integración de Git, Cloudflare toma el proyecto del panel. Revisar si falla un build.

## 9. Calidad y cumplimiento del roadmap

| Mecanismo | Dónde | Qué hace |
| --- | --- | --- |
| CI | `.github/workflows/ci.yml` | En cada PR y push (excepto `main`): lint, test, build y `check:roadmap` |
| Hook de Claude Code | `.claude/settings.json` → `Stop` | Al terminar una sesión, si hay cambios de la app sin tocar este archivo, Claude no puede cerrar y recibe la instrucción de actualizarlo |
| Instrucción | `CLAUDE.md` | Primera regla: leer este archivo antes de trabajar y actualizarlo después |
| Plantilla de PR | `.github/pull_request_template.md` | Casilla explícita de roadmap actualizado |

`check-roadmap.mjs` vigila `src/`, `public/`, `tests/`, `scripts/`, `.github/`, `index.html`,
`package.json`, `*.config.js` y `wrangler.toml`, comparando contra `origin/main` (o `BASE_REF`).

Limitación conocida: compara la rama entera contra `main`. Si el roadmap ya se tocó en esa rama, cambios
posteriores de la misma rama no vuelven a disparar el aviso. Por eso la instrucción de `CLAUDE.md` y la
plantilla de PR siguen siendo necesarias.

## 10. Pendientes y próximos pasos

Prioridad alta
- [ ] Hacer que el espacio de camas presione de verdad (hoy casi no se llenan con juego perfecto); decidirlo con el tiempo real de decisión.
- [ ] Medir el tiempo real de decisión de un jugador y ajustar las metas con `npm run simulate`.
- [x] Revisión clínica de los 186 casos completa (v2.9.0). El proyecto tiene **un solo revisor** (el dueño) y no hay segunda validación independiente: el contenido clínico es didáctico y no está auditado.

Prioridad media
- [ ] Sprites propios para todo lo que sigue siendo emoji: lista por etapas en `docs/PENDIENTES_SPRITES.md`.
- [x] Visto bueno clínico a las 8 trampas nuevas (v2.10.1; 6 sin cambios y 2 resueltas con literatura).
- [ ] Control de volumen (además de silencio) y vibración desactivable.
- [x] Récord por guardia y repaso final de los casos fallados (v2.13.0).
- [ ] Pantalla de estadísticas (aciertos por categoría, trampas).
- [ ] Balancear metas con datos reales de partidas (hoy son estimaciones).

Prioridad baja
- [x] (v2.13.0) Distinguir por icono o forma los destinos de la segunda fila (URGENCIAS/HOSPITAL y ALTA/ALTA a CE comparten color).
- [ ] Autohospedar fuentes (eliminar dependencia de Google Fonts y mejorar offline en primera visita).
- [ ] Pruebas de componentes (p. ej. Vitest + Testing Library) para el bucle de `GameScreen`.
- [ ] Modo práctica sin reloj.

## 11. Bitácora de cambios

Formato: fecha · versión · resumen. La entrada más reciente va arriba.

### 2026-12-25 · 2.16.1 · Guardia 4 más tranquila

- Llegadas de la guardia 4: 3 → 4 s, para que no sea la más apurada justo cuando estrena REFERIR. La meta no cambia.

### 2026-12-25 · 2.16.0 · Menos carga: un destino por guardia y fila más tranquila

- REFERIR A CE pasa de la guardia 4 a la 6: cada guardia estrena un destino como máximo (prueba nueva).
- En las guardias 4 y 5, REF_URG toma la parte de REF_CE (10 %), para que el botón nuevo se practique.
- Llegadas de las guardias 5 a 8: 2.5 / 2.4 / 2.2 / 2 s → 4 / 3.8 / 3.6 / 3.4 s. La guardia 4 sigue en 3 s y queda como la de llegadas más rápidas.
- Las metas no cambian. Consejos de las guardias 5 y 6 y orden del manual actualizados.
- Pantallas de hasta 660 px de alto: camas más bajas, para que la tarjeta quepa sin deslizar cuando hay dos filas (guardias 6 a 8).

### 2026-12-25 · 2.15.0 · Revisión clínica aplicada

- Aplicadas las 15 decisiones de prioridad y los cambios de lenguaje del resumen de revisión, que el dueño dio por revisado. Detalle y fuentes en `docs/REVISION_CLINICA.md` (bloque 2.15.0).
- Único cambio de destino: taquicardia sinusal inapropiada pasa de REFERIR A URGENCIAS a REFERIR A CE.
- Umbrales: FC en rojo desde 120 y ámbar desde 100; TA en rojo desde 180 sistólica o 120 diastólica.
- HOSPITAL deja de describirse con «sujeción»; URGENCIAS pone primero la palabra. ALTA admite molestias médicas menores.
- El repaso abre con una pregunta de reflexión. Prueba que impide volver a los términos retirados.
- El Excel revisado no se recibió: los textos los redactó Claude a partir del resumen y los casos que este no menciona quedaron igual.

### 2026-12-25 · 2.14.0 · Mínimo de 50 % de aciertos para aprobar

- Aprobar exige la meta de puntos y al menos la mitad de los casos acertados. Los casi aciertos siguen dando medio puntaje, pero no cuentan como acierto. Decisión del dueño.
- Se avisa en la presentación, en el manual y, solo si ya hay puntos pero falta precisión, junto al marcador. El reporte dice qué faltó.
- Sin la precisión mínima no hay estrellas, récord ni aviso de meta. El simulador incluye un jugador a ciegas.

### 2026-12-25 · 2.13.1 · La guardia siempre termina

- La piedad (+15 s cada 3 errores seguidos) no tenía tope: fallando rápido, el reloj subía y la guardia no acababa. Ahora se regala como máximo 2 veces.
- Recorridas en navegador las 8 guardias seguidas, de la portada a la graduación, con decisiones a ciegas.

### 2026-12-25 · documentación · Lista de sprites pendientes

- Nuevo `docs/PENDIENTES_SPRITES.md`: inventario de 201 dibujos en cuatro etapas, con reglas de estilo. Sin cambios en la app.

### 2026-12-25 · 2.13.0 · Sprites de personas, un paciente a la vez y repaso final

- **Sprites:** los pacientes eran emojis de objetos (32 de 195 con dos o tres emojis) y varios delataban el diagnóstico. Ahora son retratos SVG en tarjeta, fila y camas; Dr. Jaspers también. El emoji pasa al repaso.
- **Carga cognitiva:** una tarjeta en vez de hasta 10 apiladas, botones fijos abajo, un solo canal de respuesta, notas clínicas fuera del tiempo de juego, presentación por guardia y sala con tope de 6.
- **Diversión:** la racha paga +20, estrellas y récord por guardia, repetir aunque se apruebe, siguiente paciente inmediato si la sala está vacía, salir al menú desde la pausa.
- **Balance** (simulador, 200 partidas): con 85 % de aciertos y 6 s por caso, la guardia 8 pasa de 0 % a 94 % de aprobación, y la 7 de 0 % a 95 %. Nuevas metas, llegadas de las guardias 6-8 y bono de rapidez (3 s → 5 s). Son jugadores artificiales, no datos reales.
- **Errores corregidos en signos vitales:** «PaCO2 bajo» salía como «SpO₂ 2 %» en rojo, «Piel fría» como FR, «Sat 98% (falsa)» perdía «falsa»; «FC inestable», «FA con RVR» y «Fiebre central» salían como normales.
- **Datos:** edad acorde al texto en 9 casos (nido vacío, «cumplí 40»…) y sexo en Catatonia. Ningún destino clínico cambió.
- Probado en navegador a 390×844, 360×640 y 320×568: sin errores, sin recortes de botones y sin tarjetas con desplazamiento en las muestras jugadas. No se probó en teléfono físico ni con jugadores reales.

### 2026-12-12 · 2.12.2 · Psicosis paranoide (estable) vuelve a OBS

- Por decisión del revisor, el caso conserva OBS (120 pts): hay síntomas psicóticos activos. Los otros cinco casos movidos en 2.11.2 siguen en CE. Inventario: OBS 11 · CE 42. Pruebas actualizadas.

### 2026-12-12 · 2.12.1 · Revisión del flujo completo (animaciones, sonidos, pantallas)

- Revisión en navegador (390×844): portada, manual, juego, decisión, pausa, Módulo B, reportes de las guardias 1 a 3 y recorrido completo de 8 guardias (506 pacientes, 0 errores de consola) acertando y fallando; también con `prefers-reduced-motion`.
- Sonido: con un `AudioContext` instrumentado se confirma que suenan el manual, el inicio de guardia, las decisiones, la pausa y las vibraciones de acierto y error. El botón de silencio sigue funcionando.
- Corrección: el globo del supervisor dejaba ver el título de la guardia a través del fondo semitransparente; ahora el fondo es opaco (`Supervisor.jsx`).
- Sin otros hallazgos. Limitación: el reloj falso de Playwright congela las animaciones CSS, así que las capturas de movimiento se hicieron con movimiento reducido o en tiempo real; el *ritmo* de las animaciones no se midió.

### 2026-12-12 · 2.12.0 · Módulo B: solo tiempo

- Por decisión del revisor, el Módulo B ya no descarta destinos: solo enlentece el reloj, las llegadas y las camas al 50 % durante 8 s. No se puede usar de nuevo mientras dura el tiempo lento.
- Se eliminan `eliminateOptions`, `helpScoreShare` y la marca `helped`/`eliminated` del paciente. Un acierto con Módulo B vale lo mismo que sin él (con bono de rapidez si aplica). Las pruebas de la pista y del 75 % se sustituyen por una de puntuación sin cambios.
- Manual actualizado. Sustituye lo descrito en 2.6.0.

### 2026-12-12 · 2.11.2 · Seis casos de OBS pasan a CE (psiquiátrico sin riesgo)

- Por la regla del revisor, pasan de OBS a CE (90 pts): TOC (limpieza severo), Fuga disociativa, Hipomanía creativa, Psicosis paranoide (estable), TOC de cotejo y Crisis de ira contenida. Aprobado por el revisor («Crisis de ira a CE si no hay riesgo»).
- Crisis de ira contenida: signos vitales calmados (FC 90, TA 125/80) y «Sin ideas de agredir ni de hacerse daño», para que la tarjeta no contradiga el destino.
- Inventario: OBS 10 · CE 43. Pruebas actualizadas. El resto de conflictos de la auditoría 2.11.1 se queda como está (§10).

### 2026-12-12 · 2.11.1 · La regla de decisión entra al manual del juego

- Auditoría completa de los 195 casos contra la regla del revisor. Hasta ahora solo se habían verificado los casos nuevos y tres trampas.
- Manual (`TutorialModal`): nueva «Regla de oro» (médico no psiquiátrico → referir; psiquiátrico sin riesgo → CE; con riesgo → OBS; excepción: maniobra básica en URGENCIAS). Se corrigen ejemplos viejos (costocondritis en CE, infarto y sepsis en URGENCIAS, dolor abdominal y asma en OBS, resfriado en ALTA) y se añade REF_CE.
- **Sin cambios en los casos**: los conflictos detectados quedan pendientes de decisión del revisor (§10).

### 2026-12-12 · 2.11.0 · Tres trampas médicas a referir y correcciones de interfaz
- **Epilepsia de lóbulo temporal** (OBS → REFERIR a urgencias), **globo vesical** (OBS → REFERIR a urgencias) y **costocondritis** (CE → REFERIR a CE), por la regla «médico no psiquiátrico se refiere». Cada una con nota educativa.
- Trampas por destino: ALTA 3 · CE 5 · OBS 5 · UCE 2 · HOSPITAL 1 · REF_CE 1 · REF_URG 21. Con 21 trampas REF_URG el peso baja de 0.65 a **0.5**; REF_URG en la guardia 8: 13.6 %.
- **Botones principales:** «URGENCIAS» se recortaba a 360 px (3 px) y 320 px (8 px). Ahora no hay recortes a 390, 360 y 320; bajo 340 px los cuatro botones pasan a 2×2 y el texto no lleva interletraje extra.
- **Globo del supervisor:** tapaba el nombre del paciente (y, con tarjetas altas, sus botones). Pasa a la cabecera, entre pausa y reloj, sin capturar toques.
- **Nombre, sexo y edad:** nuevos campos opcionales `sex` y `age` por caso. 22 casos fijados (posparto/puerperales y tres «ancianos» con 65–85 años; mujeres con nombre femenino; adjetivos masculinos con nombre masculino). `NAMES_F` y `NAMES_M`; prueba que lo verifica con 3000 pacientes.
- **Legibilidad:** etiquetas de 11 px a 12 px (signos vitales, eyebrow, avisos), y contraste de «/meta», camas sin uso y «Sin camas esta guardia» sobre 4.5:1 (números de cama: 7:1).
- Medido en navegador a 390×844, 360×640 y 320×568: 0 botones recortados, 0 solapes del globo, 0 textos < 12 px, 0 objetivos táctiles < 44 px.
- Pendiente: la segunda fila de botones usa el mismo color para URGENCIAS/HOSPITAL y ALTA/ALTA a CE (coherente con «el color no delata», pero no se distinguen a golpe de vista).

### 2026-12-12 · 2.10.3 · Revisión desde el juego: pistas coherentes con la regla de decisión
- Criterio nuevo: una tarjeta debe poder resolverse con las reglas del manual; una pista que contradice la regla (p. ej. «sin riesgo» en un caso de observación) es injusta aunque la clínica sea correcta.
- **Acatisia (OBS):** decía «Sin ideación suicida», lo que por la regla llevaba a CE. Ahora trae el dato de riesgo («preferiría estar muerto antes que seguir así»).
- **Abstinencia de benzodiacepinas (OBS):** se quita «Sin crisis convulsiva aún» y «Hipersensible»; se añade la dosis y la suspensión brusca (clonazepam 3 mg/día), FC 104 y TA 140/90, para que quede por debajo de «Abstinencia moderada (CIWA 15)» y arriba de la leve.
- **Pensamientos intrusivos perinatales (CE) y psicosis puerperal estable (HOSPITAL):** ahora se distinguen por el mismo dato de contraste: «Insight conservado» frente a «Sin juicio de realidad».
- Hallazgo sin cambio de código: con juego perfecto las camas casi no se llenan (0 eventos de la guardia 4 en adelante; duplicar estancias y bajar a 3/3 camas deja < 1 penalización por guardia). El límite real es la velocidad del jugador, no el espacio. Se decide junto con la medición del tiempo real de decisión.

### 2026-12-12 · 2.10.2 · Trampas nuevas ajustadas a la regla de decisión del revisor
- Se documenta en §1 la regla: médico no psiquiátrico → REFERIR a urgencias; psiquiátrico sin riesgo → CE; con riesgo → observación; IV o contención activa → URGENCIAS; tratamiento largo → HOSPITAL.
- **Síndrome serotoninérgico: URGENCIAS → REFERIR a urgencias** (es toxicidad médica, no psiquiátrica; la nota indica estabilizar mientras se traslada).
- **Abstinencia de benzodiacepinas: URGENCIAS → OBS** (psiquiátrico con riesgo de crisis; reinstaurar la benzodiacepina y vigilar; la literatura sitúa la mayoría en manejo no hospitalario). Libera camas de URGENCIAS.
- Calma súbita tras plan suicida se queda en HOSPITAL: mantiene el gradiente ya aprobado (ideación pasiva → OBS; plan estructurado → HOSPITAL; plan letal inminente → URGENCIAS).
- Trampas por destino real: ALTA 3 · CE 6 · OBS 7 · UCE 2 · HOSPITAL 1 · REF_URG 19. REF_URG en la guardia 8: 13.9 % (peso 0.65 sin cambio).
- Pendiente de decisión del revisor (aprobados antes, chocan con la regla): epilepsia de lóbulo temporal, globo vesical y costocondritis (médicos no psiquiátricos que hoy son OBS, OBS y CE).

### 2026-12-12 · 2.10.1 · Notas de las trampas contrastadas con la literatura (Consensus)
- Síndrome serotoninérgico y abstinencia de benzodiacepinas **se quedan en URGENCIAS** (id `UCE`; es el mismo destino que el delirium tremens). Objeción resuelta: la ciproheptadina no es indispensable (evidencia limitada; el pilar es suspender el agente y dar benzodiacepinas; se refiere si hay hipertermia con rigidez). La abstinencia de benzodiacepinas no se suspende de golpe; se refiere si hay convulsión refractaria, delirium o antecedente de abstinencia complicada.
- Calma súbita: la nota se apoya en lo mejor documentado (preparar los asuntos y regalar pertenencias, en estudios controlados); la mejoría súbita sale de estudios cualitativos y se presenta como signo a no malinterpretar, no como predictor probado.
- Pensamientos intrusivos perinatales: la nota añade el tratamiento (exposición y prevención de respuesta o ISRS, sin separar del bebé).
- Coherencia: la nota de «Abstinencia moderada (CIWA 15)» decía referir ante cualquier convulsión o delirium tremens franco, lo que contradecía los casos de delirium tremens en URGENCIAS; ahora dice «si la convulsión no cede o hay inestabilidad».
- Sin cambios de destinos ni de puntos.

### 2026-12-12 · 2.10.0 · Ocho trampas nuevas y confirmación del pánico situacional
- El revisor confirma el caso 33 «Pánico situacional (sin riesgo)» en **CE**.
- 8 trampas nuevas (30 → 38), redactadas por Claude; **pendientes del visto bueno clínico del revisor**:
  ALTA: experiencia de presencia en el duelo (ve al difunto, sabe que no es real) y palpitaciones por energizantes (EKG sinusal, FC 104);
  CE: pensamientos intrusivos perinatales (egodistónicos, sin delirio ni intención) y pseudodemencia depresiva;
  OBS: acatisia por antipsicótico;
  UCE: síndrome serotoninérgico (tramadol + sertralina) y abstinencia de benzodiacepinas (riesgo de crisis);
  HOSPITAL: calma súbita tras plan suicida (desde la guardia 5).
- Con más trampas de otros destinos, el peso de las trampas REF_URG sube de 0.4 a **0.65** para conservar su proporción (≈ 37 % de las trampas): REF_URG en la guardia 8 queda en 13.2 % (con 0.4 habría bajado a 10 %). Cada trampa no-REF_URG aparece menos (la única trampa ALTA previa pasa de 5.2 % a ~3 % de las trampas con los dos casos ALTA nuevos).
- Reparto por guardia 4 → 8, REF_URG: 6.5 / 8.1 / 9.8 / 11.5 / 13.2 %. Pruebas: 38 trampas y destino real de cada trampa nueva.

### 2026-12-12 · 2.9.4 · Auditoría final y limpieza de documentación
- Partida automática de las 8 guardias en el navegador (390×844, reloj simulado, 506 pacientes, respuestas correctas): las 8 aprobadas, los 7 destinos ejercitados, 0 quejas sin destino conocido, 0 errores de consola. Ruta de fallo (REPROBADO, «Repetir esta guardia») verificada.
- Auditoría de datos (187 casos): diagnósticos únicos, `type` y puntos coherentes con cada pool, trampas con `real`, sin destino ni diagnóstico escritos en la queja o los signos, cada destino desbloqueado con ≥ 5 casos. Sin hallazgos.
- Documentación corregida: §1 (siete destinos y URGENCIAS), §6 (casos por categoría), guía de casos (puntos por tipo y `real` de las trampas) y README.
- Sin cambios de código ni de reglas.

### 2026-12-12 · 2.9.3 · Balance de REF_URG en guardias altas
- Las trampas con destino REF_URG (18 de 30) pesan 0.4 frente a 1 de las demás al elegir una trampa (`TRAP_REF_URG_WEIGHT` en `patients.js`). No se borra ninguna.
- Reparto del destino correcto (%), guardias 4 → 8: REF_URG 8.7 / 11.6 / 14.4 / 17.2 / **20.1** antes; 6.4 / 8.2 / 9.9 / 11.6 / **13.4** ahora. En la guardia 8 deja de ser la categoría más frecuente (OBS 22.5, ALTA 21.2, UCE 17.8, CE 13.2, HOSPITAL 7.0, REF_CE 4.9).
- Prueba nueva: REF_URG < 17 % en la guardia 8 con 4000 pacientes simulados.
- Resuelto el pendiente «peso de REF_URG»; queda medir el tiempo real de decisión antes de tocar las metas.

### 2026-12-12 · 2.9.2 · Ajuste de la nota de psicosis puerperal estable
- TEC solo «si no responde a antipsicóticos» (no es primera línea) y el bebé queda «con la familia, con contacto supervisado» mientras el delirio no ceda. Sin cambios en el destino ni en los números.

### 2026-12-12 · 2.9.1 · Caso nuevo: psicosis puerperal estable → HOSPITAL
- Caso 187: puérpera día 12, delirio de sustitución del bebé, orientada, afebril, sin ideación de daño y acompañada. Contrasta con los dos casos puerperales de URGENCIAS (ideación de daño al bebé) y con la depresión posparto moderada (CE).
- Nota educativa: ingreso con vigilancia y valoración de TEC; si aparece ideación de daño, desorganización grave o fiebre, URGENCIAS.
- Inventario: HOSPITAL 13 (total 187). Resuelto el pendiente «psicosis puerperal estable».

### 2026-12-12 · 2.9.0 · Revisión de ALTA completa (72 casos) · los 186 casos revisados
- Se quedan en ALTA (47): situacionales y autolimitados, fobias específicas, reaseguro tras datos normales y posparto leve (EPDS 8, con red de apoyo).
- A CE (21): psiquiátricos persistentes que piden seguimiento (distimia, TAG ×3, ortorexia, trastorno de apego, desamor crónico, TOC de orden, despersonalización,
  conductas compulsivas, acumulación, pesadillas, hipocondría, duelo por divorcio, rumiación, cardiofobia, retraso de fase, síndrome de la cabaña, resurtido de
  sertralina) y **pánico situacional**, que el revisor no vio en la tabla (se me había omitido); confirmado por el revisor en CE en la v2.10.0.
- A REFERIR a CE (4): piernas inquietas, tic de parpadeo, vértigo posicional benigno y terrores nocturnos (nota: «Descartar causa orgánica del sueño; si es primario y esporádico, ALTA con higiene del sueño»).
- Inventario: ALTA 47 · OBS 16 · UCE 16 · CE 37 · HOSPITAL 12 · REF_CE 11 · REF_URG 17 · Trampa 30 = 186. Pruebas actualizadas (CE 37, REF_CE 11, ALTA 47).
- Efecto en el juego: el peso de cada categoría no cambia, pero ALTA tiene menos casos distintos (47) y CE más (37).
- Pendiente: caso de psicosis puerperal estable → HOSPITAL; peso de REF_URG en guardias altas; medir tiempo real de decisión antes de tocar las metas.

### 2026-12-12 · 2.8.0 · Revisión de OBS completa (28 casos)
- Se quedan en OBS (16): crisis de pánico, hiperventilación, intoxicación etílica y por cannabis, mal viaje, abstinencia alcohólica leve, ideación suicida pasiva,
  autolesiones, crisis y fuga disociativas, TEPT agudo, TOC de limpieza y de cotejo, ira contenida, psicosis paranoide estable, hipomanía creativa.
- A HOSPITAL (4): hipomanía con debut maníaco, depresión agitada, hipomanía sexual, psicosis breve.
- A REFERIR a urgencias (3): amnesia global transitoria, Capgras (nota: requiere imagen), intoxicación por benzodiacepinas.
- A REFERIR a CE (1): síndrome pseudobulbar (neurología ambulatoria). A CE (4): desmayo funcional, alucinaciones no imperativas, ataxia y mareo psicógenos.
- Pendiente de revisión: solo los 72 casos de ALTA.

### 2026-12-12 · 2.7.2 · Revisión de UCE cerrada
- Los 10 UCE psiquiátricos y de agitación quedan confirmados en URGENCIAS sin cambios (101, 102, 105, 109, 110, 114, 115, 119, 123, 128).
  102 y 115 (intoxicaciones) llevan nota: «Benzodiacepinas IV; si hay dolor torácico, TA refractaria o hipertermia: referir a urgencias».
- Los 30 casos UCE originales quedan así: 16 en URGENCIAS y 14 en REFERIR a urgencias. **Revisión de UCE completa.**
- Corrección de conteo: los UCE sin revisar eran 10 (no 12); sin revisar quedan 100 (ALTA 72, OBS 28).
- Nuevo pendiente de contenido: escribir una psicosis puerperal estable, sin ideación de daño, con destino HOSPITAL (109, 119 y 128 son
  variantes del mismo cuadro, las tres con riesgo para el bebé, y van a URGENCIAS).

### 2026-12-12 · 2.7.1 · Revisión de UCE, bloque 2: casos de frontera psiquiátrico/médico
- Se quedan en URGENCIAS (con nota de escalamiento): delirium tremens (106), delirium tremens con convulsión (127) y catatonia maligna (108).
- Pasan a REFERIR a urgencias: delirium tremens con arritmia (116), síndrome neuroléptico maligno (107), catatonía maligna con hipotensión (118)
  y encefalitis anti-NMDA (113). Criterio: inestabilidad hemodinámica o falta de recurso. Frontera 108/118: la hipotensión (TA 80/50).
- UCE 16 casos, REF_URG 14 propios. Aprobado por el revisor reenviando la tabla sin cambios.
- Pendiente: 112 casos clásicos sin revisar (ALTA 72, OBS 28, UCE 12). Sigue pendiente decidir el peso de REF_URG en la guardia 8 (~21 %).

### 2026-12-12 · 2.7.0 · Revisión de UCE, bloque 1: 10 casos médicos pasan a REFERIR a urgencias
- Nuevo grupo `CASES_REF_URG` (180 puntos): sobredosis, intento suicida violento, tricíclicos, ahorcamiento frustrado, suicidio frustrado (arma),
  broncoaspiración, hemorragia digestiva, insuficiencia respiratoria, hiponatremia sintomática y golpe de calor.
- 121 (opioides) y 122 (status epiléptico) se quedan en URGENCIAS por ser maniobras básicas (naloxona IV, benzodiacepina IV); llevan nota.
- UCE queda en 20 casos. Peso de REF_URG: 3 % del reparto desde la guardia 4 (con 6 % llegaba a 21 % en la 8 y desplazaba a ALTA).
- Pendiente: 7 casos frontera (106, 107, 108, 113, 116, 118, 127) y 129 casos clásicos sin revisar (ahora 119: ALTA 72, OBS 28, UCE 19).

### 2026-12-12 · 2.6.3 · Aviso educativo en la app
- Texto «Juego educativo… no sustituyen protocolos clínicos ni el criterio médico» en la portada (`IntroScreen`) y al final del manual (`TutorialModal`), 11 px.
  Motivo: el contenido clínico lo valida un solo revisor, sin segunda validación independiente (ver §10).

### 2026-12-12 · 2.6.2 · Aclaración sobre la revisión clínica (solo documentación)
- No existe un segundo revisor médico: el dueño es el único revisor. Se corrige el pendiente de §10 y se deja constancia de que no hay validación independiente.

### 2026-12-12 · 2.6.1 · Revisión clínica: confirmación de los 6 casos decididos por el asistente
- El revisor confirma 88, TDAH inatento, tricotilomanía, duelo, postparto y 118 (ver `docs/REVISION_CLINICA.md`, bloque 5).
- Notas: 88 aclara que convulsión o delirium tremens se refieren a otra institución; postparto añade «si hay ideación de daño: HOSPITAL o URGENCIAS».
- Costocondritis se mantiene en CE. Quedan 129 casos clásicos sin revisar.

### 2026-12-12 · 2.6.0 · Módulo B (etapa 3 del diseño v3.0)
- Comodín «pedir ayuda» desde la guardia 2: pista que descarta destinos incorrectos + tiempo lento (50 % durante 8 s).
  Recarga +1 cada 5 casos atendidos, máximo 2 guardados; empieza con 1. Acierto con ayuda: 75 %, sin bono de rapidez, sin romper racha.
- Reglas puras en `rules.js` (`RULES.help*`, `chargesAfter`, `eliminateOptions`); 3 pruebas nuevas (22 en total).
- UI: botón con usos y cuenta regresiva en `GameScreen`; la tarjeta tacha los destinos descartados y lo dice (`PatientCard`); manual actualizado.
- Verificado en navegador (guardia 4): el reloj bajó 3 s en 6 s con tiempo lento y 4 s en 4 s sin él; la recarga llegó tras 5 casos.
- El simulador (`npm run simulate`) **no** modela el Módulo B; sus resultados son un piso.

### 2026-12-12 · 2.5.1 · Revisión clínica: solapamientos y casos pendientes
- A **CE**: «TDAH inatento», «Duelo complicado», «Tricotilomanía» (antes ALTA) y «Depresión postparto moderada» (antes OBS); 90 puntos.
  Así «TDAH inatento» y «TDAH del adulto» ya no se contradicen.
- «Abstinencia moderada (CIWA 15)»: OBS → **URGENCIAS** (alucinaciones, riesgo de delirium; benzodiacepinas IV); con nota.
- «Anorexia extrema (crítica)»: UCE → trampa con destino **REF_URG** (FC 35, TA 60/40, K 1.8); con nota.
- «Rasgos TOC» (ALTA) y «TOC leve» (CE) se conservan: el primero es un rasgo sin diagnóstico, el segundo trae Y-BOCS 14 y pérdida de tiempo.
- Inventario: ALTA 72, OBS 28, UCE 30, CE 12, HOSPITAL 8, REF_CE 6, trampa 30. 19 pruebas.

### 2026-12-12 · 2.5.0 · 22 casos nuevos, notas didácticas y simulador
- 22 casos aprobados por el revisor: CE 8, HOSPITAL 8, REF_CE 6 (`CASES_CE`, `CASES_HOSPITAL`, `CASES_REF_CE`); ya no hay botones sin casos.
  Dataset: 186 casos. El generador reparte por categorías nuevas (`NEW_SHARE`).
- Puntos: HOSPITAL 190 (antes 220 en el diseño): debe valer menos que URGENCIAS (200) para no enseñar que ingresar es más grave.
- Campo `nota` en 11 casos (3 con condición del revisor + 145, 162, 163, 164 y otros); se muestra al fallar, con aviso de 6 s.
- `npm run simulate`: ver §2. Resultado: con tiempo de reacción de 2-3 s las metas son triviales; con 6-8 s las guardias 6-8 son
  casi imposibles. **No se tocaron las metas**: falta medir cuánto tarda un jugador real en decidir.
- Señalado y resuelto en 2.5.1: solapamientos TDAH y TOC.

### 2026-12-12 · 2.4.0 · Destinos v3.0, etapa 2 (casos y progresión) · activos
- Destinos desbloqueados por guardia (`levels.js`); `generatePatient` solo produce casos de destinos ya desbloqueados.
  Aviso «Nuevo destino» al iniciar la guardia. Manual con CE, REFERIR a urgencias y HOSPITAL.
- Revisión clínica aplicada: 145, 144, 149, 150 → CE; 159, 137, 139, 140, 141, 147, 148, 152, 153-158, 160, 161, 164
  → REF_URG (21 casos). Trampas: ALTA 1, CE 4, OBS 5, UCE 2, REF_URG 17. 15 pruebas.
- Observado: en la guardia 4 el 6 % de los pacientes son REF_URG, en la 8 el 18 %; CE solo 1-2 % (pocos casos).
- Pendiente: etapa 3 (Módulo B).

### 2026-12-12 · 2.3.2 · Capacidad del servicio y bloque 3 propuesto (solo documentación)
- Dato del dueño: el servicio solo trata cuadros psiquiátricos y agitaciones. Regla de referencia: todo caso
  orgánico se refiere a urgencias. Confirma 147 y 152 como REFERIR; bloque 3 (153–164) propuesto, sin confirmar.

### 2026-12-12 · 2.3.1 · Revisión clínica, bloque 2 (solo documentación)
- `docs/REVISION_CLINICA.md`: decisiones de los casos 136–152 y del 145 (ALTA a CE). Siete casos pasan a REFERIR a
  urgencias (137, 139, 140, 141, 147, 148, 152) en la etapa 2; los demás conservan su destino. Sin cambios en datos.

### 2026-12-12 · 2.3.0 · Destinos v3.0, etapa 1 (motor y botones)
- `rules.js`: destinos CE, HOSPITAL, REF_URG y REF_CE; `FAMILY`, `LABELS`, `BED_AREAS`; casi acierto (50 %),
  REFERIR equivocado (−15) y error crítico ampliado (ALTA/CE ← UCE/HOSPITAL/REF_URG). 6 pruebas nuevas (13 en total).
- `PatientCard`: cuatro botones (ALTA · OBS · URGENCIAS · REFERIR); ALTA, URGENCIAS y REFERIR abren una segunda
  fila de dos opciones. `GameScreen` entiende el casi acierto y que solo OBS/UCE ocupan cama.
- «UCE» se muestra como «URGENCIAS» (botón, camas, manual, portada).
- `levels.js`: campo `destinations` por guardia. **Apagado** (solo ALTA/OBS/UCE): el juego no cambia para el jugador
  salvo el nombre. Desviación del diseño: mandar a OBS un caso de urgencias sigue siendo error normal (−10), no crítico.
- Pendiente: etapa 2 (reasignar casos 144/149/150/159 y generar solo casos de destinos desbloqueados) y etapa 3 (Módulo B).

### 2026-12-12 · 2.2.3 · Revisión clínica, bloque 1
- Caso 142 (CNEP): destino real ALTA → **OBS** por decisión del revisor. Trampas: ALTA 6, OBS 10, UCE 13.
- Nuevo `docs/REVISION_CLINICA.md`: registro de decisiones por bloques. Las que requieren CE o REFERIR
  (144, 149, 150, 159) quedan pendientes de la v3.0. El pendiente de revisión clínica de §10 sigue abierto (1 de 8 bloques).

### 2026-12-12 · 2.2.2 · Diseño v3.0 de destinos y Módulo B (solo documentación)
- Nuevo `docs/DISENO_V3_DESTINOS.md`: servicios (qué ofrece y qué no cada destino), nuevos destinos (CE, HOSPITAL,
  REFERIR a urgencias / a CE), Módulo B como comodín (pista que descarta un destino + tiempo al 50 % durante 8 s,
  +1 uso cada 5 casos), puntuación, progresión por guardia e interfaz. **Propuesta, no implementada.**

### 2026-12-12 · 2.2.1 · Revisión clínica: primeros ajustes
- Caso 142: «Pseudocrisis psicógena» → «Crisis no epilépticas psicógenas (CNEP)» (término vigente; destino sin cambio: ALTA).
- Revisión clínica en curso por el dueño, por bloques; hoja de trabajo `revision_clinica_triage.xlsx` (no versionada). El pendiente de §10 sigue abierto.
- En evaluación (sin implementar): nuevos destinos «ALTA a consulta externa» y «Referencia a otra institución» (urgencias / consulta externa). Cambia la mecánica, no solo la etiqueta.

### 2026-10-18 · 2.2.0 · Animaciones, sonido y despliegue en Cloudflare
**Despliegue**
- Sitio oficial: Cloudflare Pages (`triagemoviljuego.pages.dev`). Canonical, OG, sitemap, robots y `homepage` actualizados.
- Eliminado `deploy.yml` (GitHub Pages). Resuelto el pendiente "confirmar destino oficial".

**Sonido** (§7, "Sonido")
- Motor nuevo con bus maestro y compresor; ruido filtrado para golpes.
- 14 efectos con intención clínica o de juego: llegada, monitor, acierto con tono ascendente por racha, error,
  error crítico, cama llena, piedad, meta, silbato, contador, sello, fanfarria y trombón triste.
- Botón de silencio persistente (`SoundToggle`, `triage_muted`) en portada y pausa. Resuelto el pendiente.
- Eliminado el zumbido de fondo continuo.

**Animaciones** (§7, "Animaciones")
- Entrada y salida de tarjetas según la decisión, destello verde/rojo, temblor de cabecera en errores,
  puntos flotantes, rebote del marcador, viñeta de urgencia en los últimos 10 s, brillo de barra al llegar a
  la meta, pop de camas, trazo de ECG en portada, sello con desenfoque y confeti al aprobar.
- La meta alcanzada se anuncia durante la guardia (aviso, sonido y vibración).
- El reporte aparece 700 ms después del silbato.

**Bugs**
- Claves duplicadas entre la cabecera y Dr. Jaspers apilaban cabeceras; ahora todas llevan prefijo.
- El aviso se movió abajo; ya no lo tapa la burbuja del supervisor.

### 2026-10-18 · 2.1.0 · Optimización, rediseño y roadmap
**Bugs corregidos**
- El reloj leía `level.time` (inexistente; el campo es `duration`): mostraba `NaN` y la guardia nunca terminaba.
- Los casos trampa se comparaban contra `type: "TRAP"`, así que **siempre** contaban como error. Ahora se usa `real`.
- El color del borde de la tarjeta delataba la respuesta correcta.
- `ID-NaN` en las tarjetas (`Math.floor` sobre un UUID).
- La guardia 1 solo generaba casos ALTA pese a tener 3 camas OBS; ahora mezcla ALTA (60 %) y OBS (40 %).
- `crypto.randomUUID` fallaba fuera de HTTPS (pruebas en red local); ahora IDs incrementales.
- Penalización de "error crítico" mal definida: ahora es sub-triage UCE → ALTA.

**Optimización**
- Eliminados: `references/` (prototipo HTML y borrador), `src/App.css`, `src/assets/`, `public/vite.svg`,
  componentes decorativos `ui/` (canvas animado, orbe, borde eléctrico), utilidades sin uso y el reporte
  de revisión anterior (sus hallazgos están en §8).
- `logo.png` (JPEG de 387 KB con extensión equivocada) → `logo.jpg` de 15 KB, fuera del precache.
- Precache PWA 724 KB → 303 KB; CSS 43.6 KB → 18 KB.
- Fuentes con `<link>` + `preconnect` en lugar de `@import` en CSS.
- Lógica extraída a `src/game/` con 7 pruebas.

**Diseño**
- Nuevo sistema visual (§7): paleta única, componentes CSS, texto ≥ 11 px, botones de 48 px.
- Layout en columna (cabecera / lista / camas) en lugar de pie absoluto.
- Barra de progreso hacia la meta, reloj grande, aviso con diagnóstico real al fallar.
- Pausa automática al salir de la app; botón "Repetir esta guardia" al reprobar.
- Manual alimentado por `RULES`.

**Despliegue**
- `deploy.yml`: `npm ci` y `BASE_PATH=/triagemovil/` (antes se publicaba con base `/` y la página quedaba en blanco).
- Manifest con `start_url`/`scope` relativos.
- Nuevos: `ci.yml`, `check-roadmap.mjs`, hook de Claude Code, plantilla de PR, `CLAUDE.md`.

### Historial anterior (resumen de commits hasta 2026-10-11)
- Revisión clínica: reclasificación de disposiciones, hipoglucemia facticia, signos vitales.
- Limpieza de ESLint; mejoras de compatibilidad móvil y animaciones.
- Tema "Vibrant Modern", vibración háptica, soporte de base dinámica para Cloudflare.
- Migración del prototipo HTML monolítico a React + Vite.
