// ======================== NOMBRES ========================
export const NAMES = [
    "Carmen", "Jorge", "Pedro", "Luisa", "Marco", "Valeria", "Sofía",
    "Roberto", "Teresa", "Kevin", "Ángel", "Daniela", "Mauricio", "Beatriz",
    "Anahí", "Héctor", "Cynthia", "Miguel", "Laura", "Rocío", "Iván",
    "Claudia", "Felipe", "Eduardo", "Brenda", "Jazmín", "Luis", "Karina",
    "Santiago", "Fernanda", "Diego", "Valentina", "Mateo", "Camila", "Sebastián",
    "Ximena", "Adrián", "Paola", "Raúl", "Elena", "Ricardo", "Gabriela", "Hugo",
    "Fabián", "Silvia", "Oscar", "Mónica", "Andrés", "Alicia", "Rubén", "Gloria",
    "Javier", "Estela", "Tomás", "Leticia", "Víctor", "Yolanda", "Manuel", "Rosa",
    "Félix", "Irene", "Mario", "Blanca", "Arturo", "Julia", "Rogelio", "Sonia",
    "Emilio", "Pilar", "Adolfo", "Isabel", "Esteban", "Clara", "Gonzalo", "Inés",
    "Alfonso", "Marta", "Federico", "Lucía", "Gerardo", "Elsa", "Benjamín", "Adela",
    "Gregorio", "Antonia", "Agustín", "Dolores", "Bruno", "Josefa", "César", "Francisca",
    "Lorenzo", "Victoria", "Rafael", "Manuela", "Bernardo", "Ramona", "Joaquín", "Pura",
    "Emiliano", "Diana", "Omar", "Patricia", "Gilberto", "Verónica", "Salvador", "Rebeca"
];

// ======================== CASOS ALTA ========================
export const CASES_ALTA = [
    // NUEVOS CASOS ALTA (hasta 70)
    { type: "ALTA", score: 80, sprite: "😰", diag: "Ansiedad Situacional", txt: ["Tengo examen mañana y siento que me falta el aire."], vitals: ["FC 90 | Sat 99% | Pulmones limpios"], age: [18, 30] },
    { type: "ALTA", score: 80, sprite: "😖", diag: "Cefalea tensional", txt: ["Me duele la cabeza como una banda apretada."], vitals: ["FC 78 | TA 120/80 | Neuro focal normal"] },
    { type: "ALTA", score: 80, sprite: "😴", diag: "Higiene de sueño deficiente", txt: ["No puedo dormir bien desde hace una semana."], vitals: ["FC 70 | Pupilas normales | Afebril"] },
    { type: "ALTA", score: 80, sprite: "😢", diag: "Duelo no complicado", txt: ["Falleció mi abuela y no dejo de llorar."], vitals: ["FC 76 | TA 118/76 | Orientado"], age: [18, 45] },
    { type: "ALTA", score: 80, sprite: "💼", diag: "Burnout laboral", txt: ["Odio mi trabajo, me siento agotado siempre."], vitals: ["FC 80 | TA 125/85 | Físicamente sano"], sex: "M" },
    { type: "ALTA", score: 80, sprite: "💔", diag: "Ruptura amorosa", txt: ["Mi pareja me dejó y siento un dolor en el pecho."], vitals: ["ECG Normal | FC 85 | Dolor no anginoso"] },
    { type: "ALTA", score: 80, sprite: "😨", diag: "Fobia específica (Agujas)", txt: ["Me mareé al ver que me iban a sacar sangre."], vitals: ["FC 60 (Recuperado) | TA 110/70"] },
    { type: "ALTA", score: 80, sprite: "🗣️", diag: "Disfonía funcional", txt: ["Me quedé sin voz después de gritar en el concierto."], vitals: ["Afebril | Orofaringe normal"] },
    { type: "ALTA", score: 80, sprite: "📄", diag: "Solicitud administrativa", txt: ["Solo vengo por un justificante médico para el trabajo."], vitals: ["FC 72 | TA 120/80 | Asintomático"] },
    { type: "ALTA", score: 80, sprite: "🖐️", diag: "Somatización leve", txt: ["Siento hormigueo en las manos cuando me enojo."], vitals: ["FC 88 | Hiperventilación leve | Carpopedal no"] },
    { type: "ALTA", score: 80, sprite: "🧼", diag: "Rasgos obsesivos leves", txt: ["Me lavo las manos 10 veces al día, ¿es normal?"], vitals: ["Piel integra | Sin datos de dermatitis"] },
    { type: "ALTA", score: 80, sprite: "😡", diag: "Irritabilidad inespecífica", txt: ["Estoy muy de malas, peleo con todos."], vitals: ["FC 85 | TA 130/85 | Sin agresividad física"] },
    { type: "ALTA", score: 80, sprite: "🍫", diag: "Atracón alimenticio", txt: ["Comí demasiado por ansiedad y me duele la panza."], vitals: ["Abd blando | Ruidos presentes | FC 80"] },
    { type: "ALTA", score: 80, sprite: "🔑", diag: "Olvidos benignos", txt: ["Olvido dónde dejo las llaves, ¿tengo Alzheimer?"], vitals: ["Mini-mental 30/30 | FC 70"] },
    { type: "ALTA", score: 80, sprite: "🎮", diag: "Fatiga visual", txt: ["Veo borroso tras jugar 12 horas seguidas."], vitals: ["Agudeza visual normal | Ojos rojos leves"], age: [18, 40] },
    { type: "ALTA", score: 80, sprite: "📚", diag: "Trastorno adaptativo (académico)", txt: ["Suspenderé todo, no puedo concentrarme."], vitals: ["FC 82 | TA 118/76"], age: [18, 28] },
    { type: "ALTA", score: 80, sprite: "🏠", diag: "Trastorno adaptativo (mudanza)", txt: ["Me mudé hace un mes y no duermo bien."], vitals: ["FC 75 | Afebril"] },
    { type: "ALTA", score: 80, sprite: "🤱", diag: "Posparto leve", txt: ["Me siento abrumada con el bebé."], vitals: ["EPDS 8 | Orientada | Red de apoyo presente"], sex: "F", age: [18, 42] },
    { type: "ALTA", score: 80, sprite: "🕷️", diag: "Fobia (arañas)", txt: ["Vi una araña y me dio taquicardia."], vitals: ["FC 95 en crisis | Ahora 70"] },
    { type: "ALTA", score: 80, sprite: "✈️", diag: "Fobia a volar", txt: ["Tengo un vuelo y siento que voy a morir."], vitals: ["FC 88 | Hiperventilación leve"] },
    { type: "ALTA", score: 80, sprite: "⚖️", diag: "Rasgos TOC", txt: ["Tengo que alinear todo simétricamente."], vitals: ["Funcionalidad conservada"] },
    { type: "ALTA", score: 80, sprite: "🫀", diag: "Palpitaciones (Ansiedad)", txt: ["Mi corazón late fuerte, pero el ECG es normal."], vitals: ["ECG Sinusal | FC 88"] },
    { type: "ALTA", score: 80, sprite: "🎓", diag: "Nido vacío", txt: ["Mi hijo se fue y no sé qué hacer."], vitals: ["FC 70 | Afecto reactivo"], age: [42, 65] },
    { type: "ALTA", score: 80, sprite: "🏥", diag: "Adaptativo (Enfermedad)", txt: ["Me diagnosticaron diabetes y no lo acepto."], vitals: ["FC 80 | Seguimiento endocrino"] },
    { type: "ALTA", score: 80, sprite: "💰", diag: "Adaptativo (Económico)", txt: ["Me quedé sin trabajo."], vitals: ["FC 78 | Red de apoyo"] },
    { type: "ALTA", score: 80, sprite: "🐕", diag: "Cinofobia (perros)", txt: ["Si veo un perro me paralizo."], vitals: ["FC 95 en exposición"] },
    { type: "ALTA", score: 80, sprite: "🌊", diag: "Talasofobia (mar)", txt: ["El mar profundo me da pánico."], vitals: ["FC 80 | TA 115/75"] },
    { type: "ALTA", score: 80, sprite: "🛣️", diag: "Amnesia disociativa (leve)", txt: ["No recuerdo lo que pasó ayer."], vitals: ["FC 70 | RM normal | Sin factores de riesgo vascular | Episodio único"] },
    { type: "ALTA", score: 80, sprite: "💬", diag: "Problema conyugal", txt: ["Solo discutimos, no hablamos."], vitals: ["FC 85 | Sin violencia"] },
    { type: "ALTA", score: 80, sprite: "🐾", diag: "Duelo mascota", txt: ["Mi perro murió y no paro de llorar."], vitals: ["FC 74 | Afecto reactivo"] },
    { type: "ALTA", score: 80, sprite: "🤢", diag: "Náusea psicógena", txt: ["Siento náuseas al ir a clase."], vitals: ["FC 80 | Abdomen normal"], age: [18, 28] },
    { type: "ALTA", score: 80, sprite: "📵", diag: "Nomofobia", txt: ["Olvidé mi celular y siento pánico."], vitals: ["FC 95 | TA 135/85"] },
    { type: "ALTA", score: 80, sprite: "🎤", diag: "Glosofobia (hablar público)", txt: ["Tengo que dar una charla y me tiembla la voz."], vitals: ["FC 110 en crisis | Ahora 80"] },
    { type: "ALTA", score: 80, sprite: "😷", diag: "Hipocondría (COVID)", txt: ["Estornudé dos veces, seguro tengo COVID."], vitals: ["Sat 99% | Afebril | PCR negativa"] },
    { type: "ALTA", score: 80, sprite: "🧘", diag: "Estrés postvacacional", txt: ["Volver al trabajo me da ansiedad."], vitals: ["FC 78 | TA 120/75"] },
    { type: "ALTA", score: 80, sprite: "🎂", diag: "Crisis existencial (edad)", txt: ["Cumplí 40 y siento que no he logrado nada."], vitals: ["FC 72 | TA 118/76"], age: [40, 40] },
    { type: "ALTA", score: 80, sprite: "🐌", diag: "Procrastinación crónica", txt: ["Dejo todo para último momento y me estreso."], vitals: ["FC 80 | Sin datos orgánicos"] },
    { type: "ALTA", score: 80, sprite: "🔊", diag: "Sensibilidad al ruido", txt: ["Los ruidos fuertes me irritan mucho."], vitals: ["FC 85 | TA 130/85"] },
    { type: "ALTA", score: 80, sprite: "🍔", diag: "Comer emocional", txt: ["Como por ansiedad y luego me siento culpable."], vitals: ["FC 75 | IMC 26"] },
    { type: "ALTA", score: 80, sprite: "🤳", diag: "Dependencia a redes", txt: ["Si no reviso Instagram cada 5 minutos me da ansiedad."], vitals: ["FC 88"], age: [18, 40] },
    { type: "ALTA", score: 80, sprite: "🎨", diag: "Bloqueo creativo", txt: ["Soy artista y no puedo crear nada, me angustia."], vitals: ["FC 70"] },
    { type: "ALTA", score: 80, sprite: "📈", diag: "Ansiedad por rendimiento", txt: ["En mi trabajo me miden todo y me estresa."], vitals: ["FC 95"] },
    { type: "ALTA", score: 80, sprite: "🚗", diag: "Amaxofobia (conducir)", txt: ["Me da pánico manejar en carretera."], vitals: ["FC 100 al pensar | Basal 75"] },
    { type: "ALTA", score: 80, sprite: "🩸", diag: "Hematofobia (sangre)", txt: ["Ver sangre me da náusea y me desmayo."], vitals: ["FC 55 (vasovagal)"] },
    { type: "ALTA", score: 80, sprite: "🐈", diag: "Ailurofobia (gatos)", txt: ["Si veo un gato callejero me da taquicardia."], vitals: ["FC 98"] },
    { type: "ALTA", score: 80, sprite: "🕒", diag: "Jet lag crónico", txt: ["Viajo seguido y no logro adaptar mi sueño."], vitals: ["FC 78"] },
    { type: "ALTA", score: 80, sprite: "🚬", diag: "Abstinencia nicotina (síntomas leves)", txt: ["No puedo concentrarme, 2 días sin fumar."], vitals: ["FC 95 | Irritabilidad"] },
];

// ======================== CASOS OBS ========================
export const CASES_OBS = [
    { type: "OBS", score: 120, sprite: "😱", diag: "Crisis de Pánico", txt: ["¡Me estoy infartando! ¡Ayuda!"], vitals: ["FC 130 | EKG Sinusal | Troponinas (-)"] },
    { type: "OBS", score: 120, sprite: "💨", diag: "Hiperventilación Psicógena", txt: ["Siento que no me entra aire."], vitals: ["Sat 100% | PaCO2 bajo"] },
    { type: "OBS", score: 120, sprite: "🥴", diag: "Intoxicación Etílica", txt: ["Todo me da vueltas doc..."], vitals: ["Glasgow 14 | Ataxia | Olor etílico ++"] },
    { type: "OBS", score: 120, sprite: "🌿", diag: "Intoxicación Cannabis", txt: ["Siento que el tiempo se detuvo."], vitals: ["FC 115 | Conjuntivas hiperémicas"] },
    { type: "OBS", score: 120, sprite: "🍄", diag: "Mal viaje (Alucinógenos)", txt: ["Las paredes respiran y me juzgan."], vitals: ["FC 110 | Pupilas dilatadas"] },
    { type: "OBS", score: 120, sprite: "🍺", diag: "Abstinencia Alcohólica Leve", txt: ["Dejé de beber ayer y tiemblo."], vitals: ["FC 100 | Temblor distal"] },
    { type: "OBS", score: 120, sprite: "🌑", diag: "Ideación Suicida Pasiva", txt: ["A veces pienso que sería mejor no despertar."], vitals: ["FC 75 | Sin plan activo"] },
    { type: "OBS", score: 120, sprite: "🔪", diag: "Auto-lesiones superficiales", txt: ["Me corté el brazo para aliviar el dolor."], vitals: ["Heridas superficiales | FC 90"] },
    { type: "OBS", score: 120, sprite: "🎭", diag: "Crisis Disociativa", txt: ["No siento mi cuerpo."], vitals: ["FC 88 | Mirada perpleja"] },
    { type: "OBS", score: 120, sprite: "💥", diag: "TEPT Agudo", txt: ["Vi un accidente y lo revivo todo el tiempo."], vitals: ["FC 110 | Hipervigilancia"] },
    // NUEVOS CASOS OBS
    { type: "OBS", score: 120, sprite: "📺", diag: "Psicosis paranoide (estable)", txt: ["La tele me habla."], vitals: ["FC 88 | Sin agresividad"] },
];

// ======================== CASOS UCE ========================
export const CASES_UCE = [
    { type: "UCE", score: 200, sprite: "🤬", diag: "Agitación Violenta", txt: ["¡Los voy a matar a todos!"], vitals: ["FC 140 | Requiere sujeción"] },
    { type: "UCE", score: 200, sprite: "⚡", diag: "Intox. Cocaína/Met", txt: ["¡Soy Dios! ¡Nada me lastima!"], vitals: ["FC 160 | TA 180/110 | Midriasis"], nota: "Benzodiacepinas IV; si hay dolor torácico, TA refractaria o hipertermia: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🎒", diag: "Plan Suicida Letal", txt: ["Tengo la pistola en mi mochila."], vitals: ["FC 100 | Frialdad afectiva"] },
    { type: "UCE", score: 200, sprite: "👺", diag: "Delirium Tremens", txt: ["¡Las arañas me comen!"], vitals: ["FC 140 | Temp 40°C | Temblor"], nota: "Benzodiacepinas IV. Si aparece arritmia, convulsión refractaria o inestabilidad: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🗿", diag: "Catatonia Maligna", txt: ["(Postura extraña, no come)"], vitals: ["Fiebre central | Deshidratación"], nota: "Lorazepam IV e hidratación. Si aparece hipotensión o rabdomiólisis: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🤱", diag: "Psicosis Puerperal", txt: ["Mi bebé es el diablo, debo ahogarlo."], vitals: ["Post-parto día 3 | Desorganización"], sex: "F", age: [18, 42] },
    { type: "UCE", score: 200, sprite: "⚔️", diag: "Agitación Homicida", txt: ["¡Mataré a todos, tengo un arma!"], vitals: ["FC 160 | Requiere seguridad"] },
    { type: "UCE", score: 200, sprite: "🚗", diag: "Fuga psicomotriz extrema", txt: ["(Corre hacia el tráfico gritando)"], vitals: ["FC 150 | Hipertermia | Riesgo atropello"] },
    { type: "UCE", score: 200, sprite: "🍄", diag: "Psicotoxicosis (Hongos)", txt: ["Habla con árboles, intenta volar."], vitals: ["FC 140 | Midriasis | Conducta de alto riesgo"], nota: "Benzodiacepinas IV; si hay dolor torácico, TA refractaria o hipertermia: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🤱", diag: "Infanticidio Inminente", txt: ["La voz me dice que ahogue al bebé."], vitals: ["FC 120 | Post-parto | Riesgo letal"], sex: "F", age: [18, 42] },
    // NUEVOS UCE
    { type: "UCE", score: 200, sprite: "💉", diag: "Intoxicación por opioides (coma)", txt: ["(No responde, pinchazos de naloxona)"], vitals: ["FR 6 | Miosis puntiforme | Sat 70%"], nota: "Naloxona IV. Si no responde, recae la depresión respiratoria o requiere infusión continua: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🧠", diag: "Status epiléptico", txt: ["(Convulsiona sin parar)"], vitals: ["Convulsiones tónico-clónicas | FC 160"], nota: "Benzodiacepina IV. Si no cede en 5-10 min o es refractario: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "💢", diag: "Psicosis aguda con autoagresión", txt: ["¡Me voy a sacar los ojos!"], vitals: ["FC 140 | Riesgo inminente"] },
    { type: "UCE", score: 200, sprite: "🍺", diag: "Delirium tremens (convulsión)", txt: ["(Temblor generalizado, alucinaciones severas)"], vitals: ["FC 150 | Temp 39 | CIWA 30"], nota: "Benzodiacepina IV. Si la convulsión no cede o hay inestabilidad: referir a urgencias." },
    { type: "UCE", score: 200, sprite: "🤱", diag: "Psicosis puerperal con infanticidio", txt: ["Ya intenté ahogar a mi bebé una vez."], vitals: ["Post-parto día 5 | Riesgo alto"], sex: "F", age: [18, 42] },
    { type: "UCE", score: 200, sprite: "🍺", diag: "Abstinencia Moderada (CIWA 15)", txt: ["24h sin beber, tiemblo y veo cosas."], vitals: ["CIWA 15 | FC 115"], nota: "CIWA 15 con alucinaciones: benzodiacepinas IV y vigilancia. Si la convulsión no cede o hay inestabilidad: referir a urgencias de otra institución." },
];

// ======================== CASOS TRAMPA (type "TRAP"; el destino correcto está en `real`) ========================
export const CASES_TRAMPA = [
    { type: "TRAP", real: "UCE", score: 150, sprite: "🍬", diag: "Hipoglucemia severa", txt: ["Agresivo y sudoroso, no responde."], vitals: ["Glu 25 mg/dL | Piel fría | Glasgow 9"], sex: "M" },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🥵", diag: "Meningitis bacteriana", txt: ["Grita y tiene fiebre, no tolera la luz."], vitals: ["Rigidez nuca | Temp 39.5°C | Petequias"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🧠", diag: "Epilepsia lóbulo temporal (crisis resuelta)", txt: ["Miedo súbito, olor a quemado, desconexión."], vitals: ["EEG patológico | Confusión postictal | Crisis cedida"], nota: "Es un problema neurológico, no psiquiátrico: se refiere a urgencias de otra institución para estudio y valoración neurológica." },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🧠", diag: "EVC isquémico", txt: ["Dejó de hablar de repente, confuso."], vitals: ["Afasia | Hemiparesia | TA 180/100"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🧠", diag: "Hemorragia subaracnoidea", txt: ["'El peor dolor de cabeza de mi vida'."], vitals: ["TA 210/110 | Rigidez nuca"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "☠️", diag: "Intoxicación por monóxido", txt: ["Toda la familia confusa, cefalea."], vitals: ["Sat 98% (falsa) | Carboxihemoglobina 25% | CO-oximetría necesaria"] },
    { type: "TRAP", real: "OBS", score: 150, sprite: "🎭", diag: "Crisis no epilépticas psicógenas (CNEP)", txt: ["(Convulsiona con ojos cerrados, resiste apertura)"], vitals: ["Resistencia a apertura ocular | Sat 99%"] },
    { type: "TRAP", real: "ALTA", score: 150, sprite: "🤥", diag: "Simulación", txt: ["¡Denme opioides o demando!"], vitals: ["Normal | Se ríe con celular cuando cree que no lo ven"] },
    { type: "TRAP", real: "REF_CE", score: 150, sprite: "⚡", diag: "Costocondritis", txt: ["¡Dolor pecho! ¡Infarto!"], vitals: ["Palpación dolorosa en costillas | EKG Normal"], nota: "Dolor de la pared torácica con EKG normal: no es psiquiátrico ni urgente; se refiere a consulta externa de otra especialidad." },
    { type: "TRAP", real: "CE", score: 150, sprite: "🎬", diag: "Síndrome de Munchausen", txt: ["He ido a 5 hospitales hoy, tengo dolor abdominal atípico."], vitals: ["Historia inconsistente | Vitals OK"], nota: "Alta a consulta externa para seguimiento: no es una emergencia, pero tampoco un alta simple." },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🚽", diag: "Globo vesical", txt: ["(Anciano gritando agitado, no orina)"], vitals: ["Masa suprapúbica palpable | FC 110"], nota: "Retención urinaria aguda: es un problema médico (urológico) que requiere sondeo; se refiere a urgencias de otra institución.", sex: "M", age: [65, 85] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🫀", diag: "TVNS (Taquicardia ventricular no sostenida)", txt: ["Palpitaciones y mareo, se desvanece por segundos."], vitals: ["FC 190 | EKG: TVNS 6 latidos"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🦋", diag: "Tirotoxicosis", txt: ["Calor, taquicardia, psicosis leve."], vitals: ["TSH indetectable | FC 120 | Temblor distal"] },
    { type: "TRAP", real: "CE", score: 150, sprite: "😴", diag: "Parálisis del sueño", txt: ["Veo sombras al despertar, no me puedo mover."], vitals: ["Neurológico normal | Al dormir"] },
    { type: "TRAP", real: "CE", score: 150, sprite: "💪", diag: "Debilidad funcional", txt: ["No muevo la pierna, pero no tengo lesión."], vitals: ["Signo de Hoover positivo | RM normal"] },
    { type: "TRAP", real: "UCE", score: 150, sprite: "🧠", diag: "Encefalopatía de Wernicke", txt: ["Bebedor crónico, confuso, ataxia."], vitals: ["Nistagmo | Tiamina urgente | Glasgow 12"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🩸", diag: "Endocarditis con delirio", txt: ["Confuso, fiebre, soplo cardíaco nuevo."], vitals: ["Temp 39 | Hemocultivos (+) | FC 120"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🩺", diag: "TEP masivo", txt: ["Agitación extrema y falta de aire súbita."], vitals: ["Sat 70% | TA 80/50 | D-dímero alto"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🧂", diag: "Hiponatremia severa", txt: ["Confuso, nauseas, vomito en proyectil."], vitals: ["Na 110 mEq/L | Glasgow 11"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🐢", diag: "Mixedema (hipotiroidismo severo)", txt: ["Cansado, frio, triste, habla lenta."], vitals: ["TSH 120 | Bradicardia 50 | Hipotermia 35°C"], sex: "M" },
    // NUEVAS TRAMPAS
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🫁", diag: "Neumonía con delirium", txt: ["(Confuso, fiebre, agitado)"], vitals: ["Temp 39.5 | Sat 88% | Tos productiva"], sex: "M" },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🔋", diag: "Toxicidad por litio", txt: ["Temblor, ataxia, diarrea, confuso."], vitals: ["Litio sérico 2.5 | FC 100"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🧠", diag: "Hematoma subdural", txt: ["Anciano, cayó hace 3 días, ahora somnoliento."], vitals: ["Glasgow 11 | Asimetría pupilar"], sex: "M", age: [65, 85] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🫀", diag: "Taquicardia sinusal inapropiada", txt: ["Palpitaciones todo el día, ansiedad."], vitals: ["FC 110 en reposo | EKG sinusal"] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🩸", diag: "Sepsis de foco urinario", txt: ["Anciano confuso, fiebre, orina turbia."], vitals: ["Temp 38.8 | FC 115 | TA 100/60"], sex: "M", age: [65, 85] },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🌡️", diag: "Meningoencefalitis por criptococo", txt: ["Inmunosuprimido, cefalea, rigidez nuca."], vitals: ["Temp 38.5 | Glasgow 13"], sex: "M" },
    { type: "TRAP", real: "OBS", score: 150, sprite: "💉", diag: "Trastorno facticio (autoinyección insulina)", txt: ["Hipoglucemias recurrentes sin causa."], vitals: ["Glu 55 mg/dL | Insulina alta | Péptido C bajo"], nota: "Corregir la glucosa y vigilar. Si hay hipoglucemia sintomática o severa: urgencias primero." },
    { type: "TRAP", real: "OBS", score: 150, sprite: "👴", diag: "Parkinson inducido por neurolépticos", txt: ["Rigidez y bradicinesia tras haloperidol."], vitals: ["Temblor de reposo | FC 80 | Afebril | CPK normal | Exposición reciente a haloperidol"], nota: "Si aparece fiebre, rigidez o CPK alta, sospeche síndrome neuroléptico maligno: urgencias." },
    // TRAMPAS NO-REF_URG (v2.10.0): parecen una cosa y son otra
    { type: "TRAP", real: "ALTA", score: 150, sprite: "👻", diag: "Experiencia de presencia en el duelo", txt: ["Vi a mi esposo en la cocina; murió hace dos semanas."], vitals: ["FC 78 | TA 118/76 | Sabe que no es real | Sin ideación suicida | Duerme y come | Funcional"], nota: "Las experiencias de presencia del ser querido son frecuentes en el duelo normal. Si hay delirio, pérdida del juicio de realidad o ideación suicida: reevaluar." },
    { type: "TRAP", real: "ALTA", score: 150, sprite: "🥤", diag: "Palpitaciones por energizantes", txt: ["Siento el corazón a mil, creo que es un infarto."], vitals: ["FC 104 | TA 128/80 | Sat 99% | EKG ritmo sinusal | Tomó 6 bebidas energizantes hoy | Sin dolor torácico"], nota: "Reducir cafeína y energizantes. Si persisten las palpitaciones o el EKG cambia: seguimiento." },
    { type: "TRAP", real: "CE", score: 150, sprite: "🍼", diag: "Pensamientos intrusivos perinatales", txt: ["Me vienen imágenes de lastimar a mi bebé y me horrorizan; jamás lo haría."], vitals: ["Posparto 3 semanas | FC 84 | EPDS 11 | Pensamientos egodistónicos | Insight conservado | Sin intención ni plan | Cuida bien al bebé"], nota: "Pensamientos intrusivos perinatales (espectro TOC): no es psicosis ni riesgo de daño. Se trata con terapia de exposición y prevención de respuesta o ISRS, sin separar a la madre del bebé. Si aparecen delirio, intención o desorganización: URGENCIAS u HOSPITAL.", sex: "F", age: [18, 42] },
    { type: "TRAP", real: "CE", score: 150, sprite: "🧓", diag: "Pseudodemencia depresiva", txt: ["Mi memoria se está acabando, seguro es Alzheimer."], vitals: ["TA 124/78 | FC 72 | MMSE 27 | Ánimo bajo y apatía | Responde «no sé» sin intentar | TSH normal | Sin focalidad neurológica"], nota: "La queja de memoria supera al déficit objetivo: es depresión. CE para tratamiento y seguimiento cognitivo.", age: [55, 80] },
    { type: "TRAP", real: "OBS", score: 150, sprite: "🦵", diag: "Acatisia por antipsicótico", txt: ["No puedo quedarme quieto, siento que me quiero salir de la piel."], vitals: ["FC 94 | TA 120/78 | Inquietud motora constante | Haloperidol 10 mg ayer | Sin psicosis activa | Dice que preferiría estar muerto antes que seguir así"], nota: "Ajustar el fármaco (reducir dosis, biperideno o propranolol) y vigilar: la acatisia puede acompañarse de ideación suicida." },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "⚗️", diag: "Síndrome serotoninérgico", txt: ["Tomé tramadol con mi sertralina y estoy temblando."], vitals: ["FC 112 | TA 142/90 | Temp 38.1°C | Clonus inducible | Hiperreflexia | Midriasis | Diarrea"], nota: "Es una urgencia médica (toxicidad), no psiquiátrica: se refiere a urgencias de otra institución. Mientras tanto, suspender los serotoninérgicos y dar benzodiacepinas; la ciproheptadina no es indispensable (evidencia limitada)." },
    { type: "TRAP", real: "OBS", score: 150, sprite: "💊", diag: "Abstinencia de benzodiacepinas", txt: ["Dejé el clonazepam de golpe hace tres días y me siento fatal."], vitals: ["FC 104 | TA 140/90 | Clonazepam 3 mg/día suspendido de golpe hace 3 días | Temblor fino | Insomnio total | Alerta y orientado | Sin convulsión"], nota: "No se suspende de golpe: reinstaurar la benzodiacepina y vigilar por riesgo de crisis convulsiva. Si convulsiona, hay delirium o antecedente de abstinencia complicada: URGENCIAS; si la convulsión no cede: referir." },
    { type: "TRAP", real: "HOSPITAL", score: 150, sprite: "🌤️", diag: "Calma súbita tras plan suicida", txt: ["Hoy me siento en paz, ya no se preocupen por mí."], vitals: ["FC 70 | TA 112/72 | Depresión grave desde hace 2 meses | Mejoría súbita sin tratamiento | Regaló sus pertenencias | Plan previo de suicidio"], nota: "Regalar pertenencias y preparar los asuntos personales son señales de alarma documentadas; la mejoría súbita sin tratamiento no debe leerse como recuperación. Ingreso con observación continua. Si hay intento hoy o acceso a medios: urgencias." },
    // CLINICAL REVISION: Anorexia Alarma moved from OBS to TRAP (real: UCE) because it represents UCE criteria
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🍽️", diag: "Anorexia (Alarma)", txt: ["No como hace días, corazón raro."], vitals: ["FC 45 | IMC 15 | TA 90/60 | Criterios de ingreso UCE"], nota: "Referir a urgencias para monitorización cardíaca; después, ingreso médico-psiquiátrico." },
    { type: "TRAP", real: "REF_URG", score: 150, sprite: "🦴", diag: "Anorexia Extrema (Crítica)", txt: ["Peso 30 kg, no puedo pararme."], vitals: ["FC 35 | TA 60/40 | Potasio 1.8 | Riesgo de arritmia fatal | Refeeding precautorio"], nota: "FC 35, TA 60/40 y potasio 1.8: riesgo de arritmia fatal que este servicio no puede monitorizar. Referir a urgencias; el ingreso psiquiátrico viene después." },
];

// ======================== GENERACIÓN DE PACIENTES ========================
// ======================== CASOS CE (consulta externa interna) ========================
// Psiquiátricos estables con cita de seguimiento en este servicio.
export const CASES_CE = [
    { type: "CE", score: 90, sprite: "🎯", diag: "TDAH del adulto", txt: ["Siempre pierdo todo y nunca termino nada."], vitals: ["FC 76 | TA 118/74 | Distraibilidad desde la infancia | Sin riesgo | Funcional"] },
    { type: "CE", score: 90, sprite: "☁️", diag: "Depresión leve a moderada", txt: ["Hace dos meses que todo me cuesta."], vitals: ["FC 72 | PHQ-9: 12 | Sin ideación suicida | Funcional"] },
    { type: "CE", score: 90, sprite: "💨", diag: "Trastorno de pánico (crisis cedida)", txt: ["Me dio una crisis y ya se me pasó; es la tercera este mes."], vitals: ["FC 78 | Sat 99% | EKG normal | Asintomático ahora"] },
    { type: "CE", score: 90, sprite: "🔁", diag: "TOC leve", txt: ["Reviso la estufa muchas veces y pierdo tiempo."], vitals: ["FC 74 | Y-BOCS 14 | Insight conservado | Funcional"] },
    { type: "CE", score: 90, sprite: "🌙", diag: "Insomnio crónico", txt: ["Llevo meses durmiendo mal, ya no sé qué hacer."], vitals: ["FC 70 | TA 116/72 | Sin consumo de sustancias | Sin ánimo depresivo"] },
    { type: "CE", score: 90, sprite: "🍺", diag: "Trastorno por consumo de alcohol (sin abstinencia)", txt: ["Quiero dejar de beber."], vitals: ["FC 82 | TA 126/82 | CIWA 2 | Sin temblor ni sudoración | Motivado"] },
    { type: "CE", score: 90, sprite: "🔋", diag: "Trastorno bipolar estable", txt: ["Se me acabó el litio y quiero retomar mi cita."], vitals: ["FC 72 | TA 120/78 | Eutímico | Sin temblor | Litio sérico 0.8"] },
    { type: "CE", score: 90, sprite: "🌀", diag: "Ansiedad generalizada", txt: ["Me preocupo por todo desde hace meses."], vitals: ["FC 80 | GAD-7: 14 | Sin ideación suicida | Funcional"] },
    { type: "CE", score: 90, sprite: "📖", diag: "TDAH inatento", txt: ["Siempre perdido, olvido citas."], vitals: ["FC 72 | TA 110/70"], sex: "M" },
    { type: "CE", score: 90, sprite: "🧵", diag: "Tricotilomanía", txt: ["Me arranco el cabello cuando estoy ansiosa."], vitals: ["Áreas de alopecia | FC 82"], sex: "F" },
    { type: "CE", score: 90, sprite: "🫂", diag: "Duelo complicado (6 meses)", txt: ["Mi hijo murió hace medio año y no salgo adelante."], vitals: ["FC 85 | Sin ideación suicida"] },
    { type: "CE", score: 90, sprite: "🤱", diag: "Depresión Postparto Moderada", txt: ["Mi bebé tiene 2 meses, no siento amor."], vitals: ["EPDS 15 | Sin ideación de daño"], nota: "Si hay ideación de daño al bebé o a sí misma: HOSPITAL o URGENCIAS.", sex: "F", age: [18, 42] },
    { type: "CE", score: 90, sprite: "😵", diag: "Desmayo funcional", txt: ["Me desmayo cada vez que veo una jeringa."], vitals: ["FC 65 | TA 105/65"] },
    { type: "CE", score: 90, sprite: "🎧", diag: "Alucinaciones Auditivas No Imperativas", txt: ["Voces que me critican."], vitals: ["FC 88 | Sin comando imperativo"] },
    { type: "CE", score: 90, sprite: "🚶", diag: "Ataxia psicógena", txt: ["Camino raro pero no me caigo."], vitals: ["Neuro normal | Marcha inconsistente"] },
    { type: "CE", score: 90, sprite: "🌊", diag: "Mareo psicógeno", txt: ["El piso se mueve, pero las pruebas son normales."], vitals: ["Prueba calórica normal | FC 88"] },
    { type: "CE", score: 90, sprite: "💊", diag: "Resurtido de receta", txt: ["Se me acabó mi sertralina, ¿me da otra receta?"], vitals: ["Estable | Paciente conocido"] },
    { type: "CE", score: 90, sprite: "😣", diag: "Hipocondría (T. Ansiedad)", txt: ["Leí en internet que mi lunar es cáncer terminal."], vitals: ["Lesión benigna | FC 90 por ansiedad"] },
    { type: "CE", score: 90, sprite: "🌧️", diag: "Distimia", txt: ["Tristeza constante, pero sigo funcionando."], vitals: ["FC 70 | Sin riesgo suicida"] },
    { type: "CE", score: 90, sprite: "📱", diag: "TAG - Hipocondría digital", txt: ["Googleo todos mis síntomas y siempre es cáncer."], vitals: ["FC 88 | TA 125/80"] },
    { type: "CE", score: 90, sprite: "🚦", diag: "TAG - Anticipación catastrófica", txt: ["Siempre pienso que va a pasar lo peor."], vitals: ["FC 85 | Sin hallazgos físicos"] },
    { type: "CE", score: 90, sprite: "🎯", diag: "TAG - Perfeccionismo", txt: ["Si no es perfecto, no sirve."], vitals: ["FC 80 | Ansiedad leve"] },
    { type: "CE", score: 90, sprite: "🛒", diag: "Pánico situacional", txt: ["En el súper me dan ganas de huir."], vitals: ["FC 92 | TA 130/85"] },
    { type: "CE", score: 90, sprite: "💍", diag: "Duelo por divorcio", txt: ["Me separé hace meses y no lo supero."], vitals: ["FC 76 | Sin ideación suicida"] },
    { type: "CE", score: 90, sprite: "🌃", diag: "Retraso de fase", txt: ["Me duermo a las 4 am."], vitals: ["FC 68 | TA 110/70"] },
    { type: "CE", score: 90, sprite: "🥗", diag: "Ortorexia (inicio)", txt: ["Solo como cosas 'puras'."], vitals: ["IMC 21 | FC 72"] },
    { type: "CE", score: 90, sprite: "🔄", diag: "Rumiación obsesiva", txt: ["No puedo dejar de darle vueltas a un problema."], vitals: ["FC 82 | TA 120/80"] },
    { type: "CE", score: 90, sprite: "🧸", diag: "Trastorno de apego (adulto)", txt: ["Me aferro demasiado a mi pareja, sufro si no responde."], vitals: ["FC 86"] },
    { type: "CE", score: 90, sprite: "⚡", diag: "Síndrome de la cabaña", txt: ["Después de la pandemia me da miedo salir."], vitals: ["FC 90 | TA 130/80"] },
    { type: "CE", score: 90, sprite: "💔", diag: "Desamor crónico", txt: ["Mi ex me dejó hace un año y aún sufro."], vitals: ["FC 72"] },
    { type: "CE", score: 90, sprite: "🧹", diag: "TOC de orden", txt: ["Todo debe estar en su lugar o me altero."], vitals: ["FC 80"] },
    { type: "CE", score: 90, sprite: "🧪", diag: "Trastorno de despersonalización", txt: ["Siento que vivo en una película, nada es real."], vitals: ["FC 85 | Neuro normal"] },
    { type: "CE", score: 90, sprite: "✋", diag: "Masturbación compulsiva", txt: ["Me masturbo varias veces al día, no puedo parar."], vitals: ["FC 90 | Sin lesiones"] },
    { type: "CE", score: 90, sprite: "🛍️", diag: "Compras compulsivas", txt: ["Gasté mi quincena en ropa que no necesito."], vitals: ["FC 85"] },
    { type: "CE", score: 90, sprite: "🏠", diag: "Trastorno de acumulación", txt: ["Mi casa está llena de cosas, no puedo tirar nada."], vitals: ["FC 80"] },
    { type: "CE", score: 90, sprite: "💔", diag: "Cardiofobia", txt: ["Cada vez que siento una palpitación creo que es un infarto."], vitals: ["Holter normal | FC 95 por ansiedad"] },
    { type: "CE", score: 90, sprite: "🌙", diag: "Trastorno de pesadillas", txt: ["Todas las noches sueño que me persiguen, grito."], vitals: ["FC 90 | Resto normal"] },
    // Movidos desde OBS (psiquiátrico sin riesgo → CE)
    { type: "CE", score: 90, sprite: "🧽", diag: "TOC (Limpieza severo)", txt: ["Me lavo las manos hasta sangrar."], vitals: ["Piel irritada | FC 85"] },
    { type: "CE", score: 90, sprite: "🆔", diag: "Fuga Disociativa", txt: ["Desperté en otra ciudad sin saber por qué."], vitals: ["FC 80 | Orientado en persona"] },
    { type: "CE", score: 90, sprite: "🎨", diag: "Hipomanía creativa", txt: ["3 días sin dormir, pinté 20 cuadros."], vitals: ["FC 100 | Verborrea | Conducta expansiva | Sin síntomas psicóticos"] },
    { type: "CE", score: 90, sprite: "🔢", diag: "TOC de cotejo", txt: ["Cuento hasta 8, todo el día."], vitals: ["FC 85 | Ansiedad 9/10"] },
    { type: "CE", score: 90, sprite: "🔥", diag: "Crisis de ira contenida", txt: ["Siento que voy a explotar en cualquier momento."], vitals: ["FC 90 | TA 125/80 | Sin ideas de agredir ni de hacerse daño"] },
];

// ======================== CASOS HOSPITAL ========================
// Psiquiátricos que necesitan ingreso y tratamiento largo (sujeción, TEC); sin urgencia médica inmediata.
export const CASES_HOSPITAL = [
    { type: "HOSPITAL", score: 190, sprite: "🗿", diag: "Catatonia", txt: ["No habla ni come desde hace 3 días; la familia lo trajo cargando."], vitals: ["FC 98 | TA 120/80 | Temp 37.2°C | Mutismo y negativismo | Mirada fija | Sin focalidad neurológica"], nota: "Ingreso para hidratación, estudio y valoración de TEC. Si aparece fiebre, inestabilidad autonómica o rigidez: urgencias (catatonía maligna).", sex: "M" },
    { type: "HOSPITAL", score: 190, sprite: "🌑", diag: "Depresión mayor psicótica", txt: ["Dice que su cuerpo se está pudriendo y que no merece comer."], vitals: ["FC 88 | TA 118/76 | Delirio nihilista | Rechaza alimentos | Sin plan suicida activo"] },
    { type: "HOSPITAL", score: 190, sprite: "👂", diag: "Primer brote psicótico", txt: ["Escucho voces que comentan todo lo que hago."], vitals: ["FC 82 | TA 118/74 | Alucinaciones auditivas | Discurso desorganizado | Tranquilo, colabora"] },
    { type: "HOSPITAL", score: 190, sprite: "⚡", diag: "Manía con síntomas psicóticos", txt: ["Soy un enviado de Dios, no necesito dormir."], vitals: ["FC 100 | TA 128/82 | Sin dormir 4 días | Delirio de grandeza | Colabora con la entrevista"] },
    { type: "HOSPITAL", score: 190, sprite: "🕯️", diag: "Depresión grave con plan suicida", txt: ["Tengo todo planeado para el fin de semana."], vitals: ["FC 76 | TA 110/70 | Plan estructurado | Sin intento hoy | Acepta quedarse"], nota: "Ingreso con observación continua. Si el plan es inminente o hay acceso a medios: urgencias." },
    { type: "HOSPITAL", score: 190, sprite: "🎢", diag: "Trastorno bipolar, episodio mixto", txt: ["Lloro y al mismo tiempo me siento imparable."], vitals: ["FC 96 | TA 124/80 | Insomnio 5 días | Ideas de muerte | Irritable pero controlable"] },
    { type: "HOSPITAL", score: 190, sprite: "🥄", diag: "Anorexia nerviosa restrictiva (estable)", txt: ["Mi familia me obliga a venir, yo estoy bien."], vitals: ["FC 58 | TA 100/65 | Temp 36.4°C | IMC 14.2 | Potasio 3.6 | Rechaza tratamiento ambulatorio"], nota: "Ingreso en programa de realimentación con monitorización. Si FC <50, K <3 o cae la TA: inestable, urgencias." },
    { type: "HOSPITAL", score: 190, sprite: "🧼", diag: "TOC grave", txt: ["Llevo 8 horas lavándome las manos, no he comido ni dormido."], vitals: ["FC 90 | Dermatitis por lavado | Incapacidad funcional total | Falló 2 tratamientos ambulatorios"] },
    { type: "HOSPITAL", score: 190, sprite: "🎢", diag: "Hipomanía", txt: ["¡Tengo mil ideas! ¡Voy a escribir 5 libros! No he dormido en 3 días y me siento mejor que nunca."], vitals: ["FC 105 | Verborrea | Debut de episodio maníaco en Bipolar"] },
    { type: "HOSPITAL", score: 190, sprite: "🌪️", diag: "Depresión agitada", txt: ["Estoy triste pero no paro de moverme."], vitals: ["FC 105 | TA 130/85"] },
    { type: "HOSPITAL", score: 190, sprite: "💘", diag: "Hipomanía sexual", txt: ["5 desconocidos esta semana, nada me para."], vitals: ["FC 98 | Conductas de riesgo"] },
    { type: "HOSPITAL", score: 190, sprite: "👁️", diag: "Psicosis Breve", txt: ["El vecino me espía."], vitals: ["FC 90 | Sin agresividad actual"] },
    { type: "HOSPITAL", score: 190, sprite: "🤱", diag: "Psicosis puerperal estable", txt: ["Creo que cambiaron a mi bebé en el hospital; no se parece a mí."], vitals: ["Post-parto día 12 | FC 92 | TA 118/76 | Temp 36.8°C | Orientada | Insomnio 3 noches | Delirio de sustitución | Sin juicio de realidad | Sin ideación de daño a sí misma ni al bebé | Acompañada por su madre"], nota: "Ingreso con vigilancia y valoración de TEC si no responde a antipsicóticos; el bebé queda con la familia, con contacto supervisado. Si aparece ideación de daño al bebé o a sí misma, desorganización grave o fiebre: URGENCIAS.", sex: "F", age: [18, 42] },
];

// ======================== CASOS REFERIR A CE ========================
// Estables, no psiquiátricos: necesitan una especialidad ambulatoria que este servicio no tiene.
export const CASES_REF_CE = [
    { type: "REF_CE", score: 100, sprite: "🦋", diag: "Hipotiroidismo leve", txt: ["Estoy cansada y con el ánimo bajo desde hace meses."], vitals: ["FC 62 | TA 112/72 | Temp 36.3°C | TSH 9.5 | T4 libre normal | Sin ideación suicida"], sex: "F" },
    { type: "REF_CE", score: 100, sprite: "😴", diag: "Apnea obstructiva del sueño (sospecha)", txt: ["Duermo 9 horas y me quedo dormido en el trabajo."], vitals: ["FC 78 | TA 138/88 | Sat 96% | IMC 38 | Ronquido nocturno | Apneas presenciadas por la pareja"], sex: "M" },
    { type: "REF_CE", score: 100, sprite: "🧠", diag: "Primera crisis convulsiva (resuelta)", txt: ["Hace dos semanas me convulsioné, hoy me siento bien."], vitals: ["FC 74 | TA 116/74 | Glu 92 mg/dL | Neuro normal | Sin crisis desde entonces | EEG pendiente"] },
    { type: "REF_CE", score: 100, sprite: "🩺", diag: "Hipertensión arterial (hallazgo)", txt: ["Vine por nervios y me tomaron la presión."], vitals: ["TA 144/92 | FC 80 | Asintomático | Sin daño a órgano blanco"] },
    { type: "REF_CE", score: 100, sprite: "🚽", diag: "Síndrome de intestino irritable", txt: ["Dolor abdominal y diarrea cuando me estreso."], vitals: ["FC 76 | TA 118/76 | Abdomen blando | Sin signos de alarma | Criterios de Roma IV"] },
    { type: "REF_CE", score: 100, sprite: "🔵", diag: "Alopecia areata", txt: ["Mi pelo se cae en parches; creo que es por estrés."], vitals: ["FC 74 | Placas redondas sin pelo | Piel sana | Sin signos de arrancamiento"] },
    { type: "REF_CE", score: 100, sprite: "🗣️", diag: "Síndrome de pseudobulbar", txt: ["Lloro o río sin control, me da vergüenza."], vitals: ["FC 80 | Neurológico estable"] },
    { type: "REF_CE", score: 100, sprite: "😵", diag: "Vértigo postural benigno", txt: ["Si me levanto rápido se me mueve el piso."], vitals: ["Dix-Hallpike + | Neuro focal normal"] },
    { type: "REF_CE", score: 100, sprite: "🌙", diag: "Terrores nocturnos", txt: ["Me despierto gritando y no recuerdo nada del sueño."], vitals: ["FC 70 basal | Sin recuerdo del episodio"], nota: "Descartar causa orgánica del sueño (apnea, fármacos); si es primario y esporádico, ALTA con higiene del sueño." },
    { type: "REF_CE", score: 100, sprite: "🏃", diag: "Piernas inquietas", txt: ["Me urge mover las piernas para dormir."], vitals: ["Ferritina baja | Neuro normal | Escala IRLSSG aplicada"] },
    { type: "REF_CE", score: 100, sprite: "👁️", diag: "Tic (parpadeo)", txt: ["Parpadeo fuerte desde niño."], vitals: ["FC 75 | Neuro normal"], sex: "M" },
];

// ======================== CASOS REFERIR A URGENCIAS ========================
// Emergencias médicas (no psiquiátricas ni de agitación) que este servicio no puede tratar.
export const CASES_REF_URG = [
    { type: "REF_URG", score: 180, sprite: "💊", diag: "Sobredosis", txt: ["Me tomé todo el frasco."], vitals: ["Somnolencia | FC inestable"] },
    { type: "REF_URG", score: 180, sprite: "🩸", diag: "Intento Suicida Violento", txt: ["(Herida profunda)"], vitals: ["Sangrado activo | Hipotensión"] },
    { type: "REF_URG", score: 180, sprite: "💊", diag: "Sobredosis Tricíclicos", txt: ["Se tomó 50 pastillas."], vitals: ["QRS ancho | Arritmia | Convulsión"] },
    { type: "REF_URG", score: 180, sprite: "🪢", diag: "Ahorcamiento Frustrado", txt: ["(Marca en cuello, cianosis)"], vitals: ["Sat 85% | Hematoma cervical"] },
    { type: "REF_URG", score: 180, sprite: "🔫", diag: "Suicidio frustrado (Arma)", txt: ["(Herida en sien, consciente)"], vitals: ["Glasgow 12 | Neurocirugía urgente"] },
    { type: "REF_URG", score: 180, sprite: "🫁", diag: "Broncoaspiración", txt: ["(Vómito, cianosis, no respira bien)"], vitals: ["Sat 65% | Glasgow 8"] },
    { type: "REF_URG", score: 180, sprite: "🩸", diag: "Hemorragia digestiva masiva", txt: ["Vomito sangre, me siento desmayar."], vitals: ["TA 80/50 | FC 130 | Hematemesis"] },
    { type: "REF_URG", score: 180, sprite: "🫁", diag: "Insuficiencia respiratoria (hipoxia)", txt: ["(Confuso, agitado, cianótico)"], vitals: ["Sat 75% | PaO2 50 | Taquipnea"], sex: "M" },
    { type: "REF_URG", score: 180, sprite: "🧂", diag: "Hiponatremia sintomática", txt: ["Convulsión, confusión, náusea."], vitals: ["Na 115 | Glasgow 10"] },
    { type: "REF_URG", score: 180, sprite: "🌡️", diag: "Golpe de calor", txt: ["(Aturdido, confuso, piel caliente)"], vitals: ["Temp 41.5°C | FC 160 | TA 80/50"], sex: "M" },
    { type: "REF_URG", score: 180, sprite: "🫀", diag: "Delirium Tremens Arritmia", txt: ["(Temp 40, pulso irregular)"], vitals: ["FA con RVR | FC 170 | Inestable"] },
    { type: "REF_URG", score: 180, sprite: "🌡️", diag: "SNM (Síndrome Neuroléptico Maligno)", txt: ["(Rigidez extrema, no responde)"], vitals: ["Temp 40.5°C | CPK muy alta"] },
    { type: "REF_URG", score: 180, sprite: "🪨", diag: "Catatonía Maligna (Fiebre)", txt: ["(Rigidez, fiebre 39.5)"], vitals: ["FC 150 | CPK 8000 | TA 80/50"] },
    { type: "REF_URG", score: 180, sprite: "🧠", diag: "Encefalitis anti-NMDA", txt: ["(Conducta bizarra, convulsiones)"], vitals: ["FC 140 | Temp 38.8 | Mov. orofaciales"] },
    { type: "REF_URG", score: 180, sprite: "🧠", diag: "Amnesia global transitoria", txt: ["¿Dónde estoy? ¿Dónde estoy? ¿Dónde estoy? No sé cómo llegué."], vitals: ["FC 80 | TA 125/80 | Neuro focal normal | Repetición de preguntas"] },
    { type: "REF_URG", score: 180, sprite: "👤", diag: "Síndrome de Capgras", txt: ["Mi esposa es un impostor."], vitals: ["FC 85 | TA 125/80 | Sin antecedente neurológico conocido | Primera presentación"], nota: "Primera presentación sin antecedente neurológico: requiere imagen para descartar causa orgánica." },
    { type: "REF_URG", score: 180, sprite: "💊", diag: "Intoxicación por benzodiazepinas", txt: ["Tomé varias pastillas para dormir y ahora no puedo mantenerme despierto."], vitals: ["Glasgow 13 | Pupilas normales | FR 12"] },
];

import { LEVELS } from './levels.js';
import { makeLook } from '../game/avatar.js';

// Primero se elige la categoría (con pesos por nivel) y después un caso dentro de ella.
// Así el número de casos escritos por categoría no sesga la dificultad.

const FEMALE_NAMES = new Set(["Carmen", "Luisa", "Valeria", "Sofía", "Teresa", "Daniela", "Beatriz", "Anahí", "Cynthia", "Laura", "Rocío", "Claudia", "Brenda", "Jazmín", "Karina", "Fernanda", "Valentina", "Camila", "Ximena", "Paola", "Elena", "Gabriela", "Silvia", "Mónica", "Alicia", "Gloria", "Estela", "Leticia", "Yolanda", "Rosa", "Irene", "Blanca", "Julia", "Sonia", "Pilar", "Isabel", "Clara", "Inés", "Marta", "Lucía", "Elsa", "Adela", "Antonia", "Dolores", "Josefa", "Francisca", "Victoria", "Manuela", "Ramona", "Pura", "Diana", "Patricia", "Verónica", "Rebeca"]);
export const NAMES_F = NAMES.filter((n) => FEMALE_NAMES.has(n));
export const NAMES_M = NAMES.filter((n) => !FEMALE_NAMES.has(n));
// Un caso puede fijar `sex` ("F" | "M") y `age` ([mín, máx]) cuando su texto lo exige (posparto, «anciano»…).
const namePool = (sex) => (sex === 'F' ? NAMES_F : sex === 'M' ? NAMES_M : NAMES);

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];
const weightedRandom = (arr, w) => {
  let r = Math.random() * arr.reduce((a, c) => a + w(c), 0);
  for (const c of arr) { r -= w(c); if (r < 0) return c; }
  return arr[arr.length - 1];
};
const randint = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

const POOLS = { ALTA: CASES_ALTA, OBS: CASES_OBS, UCE: CASES_UCE, TRAP: CASES_TRAMPA, CE: CASES_CE, HOSPITAL: CASES_HOSPITAL, REF_CE: CASES_REF_CE, REF_URG: CASES_REF_URG };

/** Parte del reparto que se llevan los destinos nuevos desde la guardia que los desbloquea. */
// Las trampas con destino REF_URG son 21 de 38 (eran 18 de 30); sin ponderar, REF_URG llegaba al 20 % en la guardia 8.
// Cada trampa REF_URG pesa esto frente a 1 de las demás al elegir una trampa.
export const TRAP_REF_URG_WEIGHT = 0.5;
export const trapWeight = (c) => (c.real === 'REF_URG' ? TRAP_REF_URG_WEIGHT : 1);

const NEW_SHARE = { CE: [3, 0.1], REF_CE: [4, 0.07], REF_URG: [4, 0.03], HOSPITAL: [5, 0.1] };

/** Probabilidad de cada categoría según el nivel (suman 1). */
export function categoryWeights(levelId) {
  if (levelId <= 1) return { ALTA: 0.6, OBS: 0.4, UCE: 0, TRAP: 0, CE: 0, REF_CE: 0, REF_URG: 0, HOSPITAL: 0 };
  // Trampas desde la guardia 3: 5 % y suben 5 % por nivel (máx. 30 %).
  const trap = levelId >= 3 ? Math.min(0.05 * (levelId - 2), 0.3) : 0;
  const rest = 1 - trap;
  const share = (cat) => (levelId >= NEW_SHARE[cat][0] ? NEW_SHARE[cat][1] : 0);
  const [ce, refCe, refUrg, hosp] = [share('CE'), share('REF_CE'), share('REF_URG'), share('HOSPITAL')];
  const classic = rest * (1 - ce - refCe - refUrg - hosp);
  return {
    ALTA: classic * 0.4, OBS: classic * 0.3, UCE: classic * 0.3, TRAP: trap,
    CE: rest * ce, REF_CE: rest * refCe, REF_URG: rest * refUrg, HOSPITAL: rest * hosp,
  };
}

function pickCategory(levelId) {
  const weights = categoryWeights(levelId);
  let r = Math.random();
  for (const [cat, w] of Object.entries(weights)) {
    if (r < w) return cat;
    r -= w;
  }
  return 'ALTA';
}

// Historial anti-repetición de diagnósticos recientes.
const MAX_HISTORY = 40;
let recent = [];
let nextId = 1;

export function resetPatientHistory() {
  recent = [];
}

/** Destinos que el jugador ya tiene en esa guardia (ver `destinations` en levels.js). */
const unlocked = (levelId) => LEVELS.find((l) => l.id === levelId)?.destinations ?? ['ALTA', 'OBS', 'UCE'];

export function generatePatient(levelId) {
  const dests = unlocked(levelId);
  // Solo se generan casos cuyo destino correcto ya está desbloqueado en la guardia.
  const all = POOLS[pickCategory(levelId)];
  const pool = all.filter((c) => dests.includes(c.real ?? c.type));
  const usable = pool.length ? pool : all;
  const fresh = usable.filter((c) => !recent.includes(c.diag));
  const base = all === CASES_TRAMPA ? weightedRandom(fresh.length ? fresh : usable, trapWeight) : random(fresh.length ? fresh : usable);

  recent.push(base.diag);
  if (recent.length > MAX_HISTORY) recent.shift();

  const name = random(namePool(base.sex));
  const age = base.age ? randint(base.age[0], base.age[1]) : randint(18, 85);
  const complaint = random(base.txt);

  return {
    id: nextId++,
    spawnTime: Date.now(),
    name,
    age,
    // Retrato: sale solo de datos ya visibles (sexo del nombre, edad, queja); nunca del destino.
    look: makeLook({ sex: FEMALE_NAMES.has(name) ? 'F' : 'M', age, complaint }),
    type: base.type,
    real: base.real ?? null,
    diag: base.diag,
    score: base.score,
    sprite: base.sprite, // ícono del diagnóstico: solo se muestra en el repaso, después de decidir
    complaint,
    vitals: random(base.vitals),
    nota: base.nota ?? null,
  };
}
