# Pendientes: sprites para todo el juego

Inventario tomado del código (v2.13.0). Al terminar uno, marca su casilla. Resumen: **201 dibujos** como máximo.

| Etapa | Qué incluye | Dibujos | Por qué en este orden |
| --- | --- | --- | --- |
| 1 | Destinos, signos vitales y controles | 30 | Se ven en cada paciente |
| 2 | Personajes, comidas y premios | 25 | Dan personalidad y recompensa |
| 3 | Íconos de diagnóstico (repaso) | 134 | Solo se ven al fallar; es el bloque más largo |
| 4 | Escenas de fondo | 12 | Ambiente; opcional |

**Ya hechos (SVG):** retratos de pacientes con 5 gestos, Dr. Jaspers con 4 gestos, trazo de ECG de la portada e íconos de la app (PNG).

## Reglas para dibujar

- SVG en código, sin archivos externos ni red. `viewBox` 64×64 para personas; 24×24 para íconos, legibles a 16 px.
- Mismo estilo que `Avatar.jsx`: relleno plano, trazo redondeado, tinta `#1e1b2e`.
- **Antes de decidir, nada delata la respuesta.** Los íconos de diagnóstico van solo en el repaso; los de signos vitales no cambian según el caso.
- La ropa y los objetos de la tarjeta no usan los colores de triage (`alta`, `obs`, `uce`).
- Los decorativos llevan `aria-hidden`; el botón conserva su texto o `aria-label`.
- Fondos estáticos: sin animación infinita (batería).

## Etapa 0 · Base técnica

- [ ] Crear `src/components/Icon.jsx` con un registro `nombre → SVG`.
- [ ] Cambiar `icon` de emoji a nombre en `destinations.js` y `vitals.js`.
- [ ] Separar emoji y texto de `meal` y `premio` en `levels.js`.
- [ ] Quitar los emojis incluidos en los mensajes de texto de `GameScreen.jsx` (⚡, 🍽️, 🆘).
- [ ] Prueba: todo nombre usado existe en el registro.

## Etapa 1 · Se ve en cada paciente (30)

### Destinos (8) · `destinations.js`
- [ ] 🏠 ALTA (también botón del grupo)
- [ ] 📅 ALTA A CE
- [ ] 👁️ OBS
- [ ] 💉 URGENCIAS: IV
- [ ] 🏥 HOSPITAL
- [ ] 🚑 REFERIR A URGENCIAS (también botón del grupo)
- [ ] 📋 REFERIR A CE
- [ ] 🚨 Botón del grupo URGENCIAS

### Signos vitales (7) · `vitals.js`
- [ ] 🫀 FC
- [ ] 💨 SpO₂
- [ ] 🩸 TA
- [ ] 🌡️ Temperatura
- [ ] 🫁 FR
- [ ] 🍬 Glucosa
- [ ] 🧠 Glasgow

### Controles y avisos (15) · `src/components/`
- [ ] ❚❚ Pausar
- [ ] ▶ Reanudar
- [ ] ← Volver a los destinos
- [ ] 🔊 Sonido activado
- [ ] 🔇 Silencio
- [ ] 🆘 Módulo B
- [ ] 🐢 Tiempo lento
- [ ] 🔥 Racha
- [ ] ⚡ Bono de rapidez
- [ ] 🍽️ Meta alcanzada
- [ ] ★ Estrella (llena y vacía)
- [ ] ✓ Destino correcto, en el repaso
- [ ] 🔍 Repasar casos
- [ ] 📚 Manual del residente
- [ ] 🛏️ Cama vacía

## Etapa 2 · Personalidad y recompensa (25)

### Dr. Jaspers: gestos nuevos (4)
- [ ] Bebe café (espera, sala vacía)
- [ ] Celebra (meta alcanzada)
- [ ] Alarma (error crítico)
- [ ] Sello en mano (reporte)

### Pacientes (3)
El alivio o la molestia aparecen **después** de decidir.
- [ ] Acostado, para las camas
- [ ] Gesto de alivio al salir (acierto)
- [ ] Gesto de molestia al salir (error)

### Objetos (1)
- [ ] 🎓 Birrete (final y botón «Graduación»)

### Comidas (9) · `levels.js`
- [ ] 🌮 Tres tacos de canasta de frijol (sudados)
- [ ] 🫔 Tortas de tamal con atole de fresa
- [ ] 🍲 Pozole rojo con tostadas y cueritos
- [ ] 🍛 Chilaquiles verdes con pollo y frijoles
- [ ] 🌯 Burrito de machaca con salsa roja bien picosita
- [ ] 🥘 Barbacoa de borrego con consomé y cebollitas
- [ ] 🦀 Enchiladas de jaiba con crema y queso fresco
- [ ] 🍗 Mole poblano con arroz y mezcal artesanal
- [ ] 🍘 Galletas saladas (reprobado)

### Premios (8) · `levels.js`
- [ ] 🎁 Un bote de pomada de la campana + un vale para un café de olla
- [ ] 💊 Una caja de naproxeno genérico y un estetoscopio que sí sirve
- [ ] 🖊️ Un paquete de plumas Bic que no se pierden
- [ ] 🩺 Un martillo de reflejos que no es de juguete
- [ ] 🩹 Una dotación de parches para ojeras de R1
- [ ] 🎒 Una mochila con compartimiento térmico para tu torta
- [ ] 🧴 Un kit de skin-care para ocultar el cansancio
- [ ] 🏆 Título de Especialista y el respeto de las enfermeras

## Etapa 3 · Íconos de diagnóstico (134, para 195 casos) · `patients.js`

Empezar por los compartidos: 33 dibujos cubren 94 casos.

### Compartidos (33)
Revisar si conviene separar los que hoy unen diagnósticos sin relación (p. ej. ⚡).
- [ ] 🧠 Status epiléptico · Epilepsia lóbulo temporal (crisis resuelta) · EVC isquémico · Hemorragia subaracnoidea · Encefalopatía de Wernicke · Hematoma subdural · Primera crisis convulsiva (resuelta) · Encefalitis anti-NMDA · Amnesia global transitoria
- [ ] 🤱 Posparto leve · Psicosis Puerperal · Infanticidio Inminente · Psicosis puerperal con infanticidio · Depresión Postparto Moderada · Psicosis puerperal estable
- [ ] 🩸 Hematofobia (sangre) · Endocarditis con delirio · Sepsis de foco urinario · Intento Suicida Violento · Hemorragia digestiva masiva
- [ ] 💊 Abstinencia de benzodiacepinas · Resurtido de receta · Sobredosis · Sobredosis Tricíclicos · Intoxicación por benzodiazepinas
- [ ] 🫀 Palpitaciones (Ansiedad) · TVNS (Taquicardia ventricular no sostenida) · Taquicardia sinusal inapropiada · Delirium Tremens Arritmia
- [ ] 🍺 Abstinencia Alcohólica Leve · Delirium tremens (convulsión) · Abstinencia Moderada (CIWA 15) · Trastorno por consumo de alcohol (sin abstinencia)
- [ ] ⚡ Intox. Cocaína/Met · Costocondritis · Síndrome de la cabaña · Manía con síntomas psicóticos
- [ ] 😴 Higiene de sueño deficiente · Parálisis del sueño · Apnea obstructiva del sueño (sospecha)
- [ ] 💔 Ruptura amorosa · Desamor crónico · Cardiofobia
- [ ] 🫁 Neumonía con delirium · Broncoaspiración · Insuficiencia respiratoria (hipoxia)
- [ ] 🌡️ Meningoencefalitis por criptococo · Golpe de calor · SNM (Síndrome Neuroléptico Maligno)
- [ ] 🌙 Insomnio crónico · Trastorno de pesadillas · Terrores nocturnos
- [ ] 🗣️ Disfonía funcional · Síndrome de pseudobulbar
- [ ] 🧼 Rasgos obsesivos leves · TOC grave
- [ ] 🏠 Trastorno adaptativo (mudanza) · Trastorno de acumulación
- [ ] 🌊 Talasofobia (mar) · Mareo psicógeno
- [ ] 🎨 Bloqueo creativo · Hipomanía creativa
- [ ] 🚗 Amaxofobia (conducir) · Fuga psicomotriz extrema
- [ ] 💨 Hiperventilación Psicógena · Trastorno de pánico (crisis cedida)
- [ ] 🍄 Mal viaje (Alucinógenos) · Psicotoxicosis (Hongos)
- [ ] 🌑 Ideación Suicida Pasiva · Depresión mayor psicótica
- [ ] 🎭 Crisis Disociativa · Crisis no epilépticas psicógenas (CNEP)
- [ ] 🗿 Catatonia Maligna · Catatonia
- [ ] 💉 Intoxicación por opioides (coma) · Trastorno facticio (autoinyección insulina)
- [ ] 🚽 Globo vesical · Síndrome de intestino irritable
- [ ] 🦋 Tirotoxicosis · Hipotiroidismo leve
- [ ] 🩺 TEP masivo · Hipertensión arterial (hallazgo)
- [ ] 🧂 Hiponatremia severa · Hiponatremia sintomática
- [ ] 🔋 Toxicidad por litio · Trastorno bipolar estable
- [ ] 🎯 TDAH del adulto · TAG - Perfeccionismo
- [ ] 😵 Desmayo funcional · Vértigo postural benigno
- [ ] 🎢 Trastorno bipolar, episodio mixto · Hipomanía
- [ ] 👁️ Psicosis Breve · Tic (parpadeo)

### De un solo caso (101)
- [ ] 😰 Ansiedad Situacional
- [ ] 😖 Cefalea tensional
- [ ] 😢 Duelo no complicado
- [ ] 💼 Burnout laboral
- [ ] 😨 Fobia específica (Agujas)
- [ ] 📄 Solicitud administrativa
- [ ] 🖐️ Somatización leve
- [ ] 😡 Irritabilidad inespecífica
- [ ] 🍫 Atracón alimenticio
- [ ] 🔑 Olvidos benignos
- [ ] 🎮 Fatiga visual
- [ ] 📚 Trastorno adaptativo (académico)
- [ ] 🕷️ Fobia (arañas)
- [ ] ✈️ Fobia a volar
- [ ] ⚖️ Rasgos TOC
- [ ] 🎓 Nido vacío
- [ ] 🏥 Adaptativo (Enfermedad)
- [ ] 💰 Adaptativo (Económico)
- [ ] 🐕 Cinofobia (perros)
- [ ] 🛣️ Amnesia disociativa (leve)
- [ ] 💬 Problema conyugal
- [ ] 🐾 Duelo mascota
- [ ] 🤢 Náusea psicógena
- [ ] 📵 Nomofobia
- [ ] 🎤 Glosofobia (hablar público)
- [ ] 😷 Hipocondría (COVID)
- [ ] 🧘 Estrés postvacacional
- [ ] 🎂 Crisis existencial (edad)
- [ ] 🐌 Procrastinación crónica
- [ ] 🔊 Sensibilidad al ruido
- [ ] 🍔 Comer emocional
- [ ] 🤳 Dependencia a redes
- [ ] 📈 Ansiedad por rendimiento
- [ ] 🐈 Ailurofobia (gatos)
- [ ] 🕒 Jet lag crónico
- [ ] 🚬 Abstinencia nicotina (síntomas leves)
- [ ] 😱 Crisis de Pánico
- [ ] 🥴 Intoxicación Etílica
- [ ] 🌿 Intoxicación Cannabis
- [ ] 🔪 Auto-lesiones superficiales
- [ ] 💥 TEPT Agudo
- [ ] 📺 Psicosis paranoide (estable)
- [ ] 🤬 Agitación Violenta
- [ ] 🎒 Plan Suicida Letal
- [ ] 👺 Delirium Tremens
- [ ] ⚔️ Agitación Homicida
- [ ] 💢 Psicosis aguda con autoagresión
- [ ] 🍬 Hipoglucemia severa
- [ ] 🥵 Meningitis bacteriana
- [ ] ☠️ Intoxicación por monóxido
- [ ] 🤥 Simulación
- [ ] 🎬 Síndrome de Munchausen
- [ ] 💪 Debilidad funcional
- [ ] 🐢 Mixedema (hipotiroidismo severo)
- [ ] 👴 Parkinson inducido por neurolépticos
- [ ] 👻 Experiencia de presencia en el duelo
- [ ] 🥤 Palpitaciones por energizantes
- [ ] 🍼 Pensamientos intrusivos perinatales
- [ ] 🧓 Pseudodemencia depresiva
- [ ] 🦵 Acatisia por antipsicótico
- [ ] ⚗️ Síndrome serotoninérgico
- [ ] 🌤️ Calma súbita tras plan suicida
- [ ] 🍽️ Anorexia (Alarma)
- [ ] 🦴 Anorexia Extrema (Crítica)
- [ ] ☁️ Depresión leve a moderada
- [ ] 🔁 TOC leve
- [ ] 🌀 Ansiedad generalizada
- [ ] 📖 TDAH inatento
- [ ] 🧵 Tricotilomanía
- [ ] 🫂 Duelo complicado (6 meses)
- [ ] 🎧 Alucinaciones Auditivas No Imperativas
- [ ] 🚶 Ataxia psicógena
- [ ] 😣 Hipocondría (T. Ansiedad)
- [ ] 🌧️ Distimia
- [ ] 📱 TAG - Hipocondría digital
- [ ] 🚦 TAG - Anticipación catastrófica
- [ ] 🛒 Pánico situacional
- [ ] 💍 Duelo por divorcio
- [ ] 🌃 Retraso de fase
- [ ] 🥗 Ortorexia (inicio)
- [ ] 🔄 Rumiación obsesiva
- [ ] 🧸 Trastorno de apego (adulto)
- [ ] 🧹 TOC de orden
- [ ] 🧪 Trastorno de despersonalización
- [ ] ✋ Masturbación compulsiva
- [ ] 🛍️ Compras compulsivas
- [ ] 🧽 TOC (Limpieza severo)
- [ ] 🆔 Fuga Disociativa
- [ ] 🔢 TOC de cotejo
- [ ] 🔥 Crisis de ira contenida
- [ ] 👂 Primer brote psicótico
- [ ] 🕯️ Depresión grave con plan suicida
- [ ] 🥄 Anorexia nerviosa restrictiva (estable)
- [ ] 🌪️ Depresión agitada
- [ ] 💘 Hipomanía sexual
- [ ] 🔵 Alopecia areata
- [ ] 🏃 Piernas inquietas
- [ ] 🪢 Ahorcamiento Frustrado
- [ ] 🔫 Suicidio frustrado (Arma)
- [ ] 🪨 Catatonía Maligna (Fiebre)
- [ ] 👤 Síndrome de Capgras

## Etapa 4 · Escenas (12, opcional)

- [ ] Portada: entrada de urgencias
- [ ] Sala vacía
- [ ] Comedor (guardia reprobada)
- [ ] Graduación
- [ ] Viñeta de presentación · Guardia 1: El Taco de Tripa y la NOC
- [ ] Viñeta de presentación · Guardia 2: El Pico de Influenza
- [ ] Viñeta de presentación · Guardia 3: Suturas en Vela (y sin café)
- [ ] Viñeta de presentación · Guardia 4: El Dr. Simi y la Receta Mágica
- [ ] Viñeta de presentación · Guardia 5: Código Infarto (área de choque cerrada)
- [ ] Viñeta de presentación · Guardia 6: La Noche de las Episiotomías
- [ ] Viñeta de presentación · Guardia 7: La Auditoría
- [ ] Viñeta de presentación · Final: El Director General y su Caja de Seguros
