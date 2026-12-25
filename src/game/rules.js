// Reglas de puntuación y camas. Funciones puras: no tocan React ni el DOM.
// Cualquier cambio aquí debe reflejarse en docs/ROADMAP.md (sección "Reglas del juego").

// Destinos. Los tres primeros son los clásicos; el resto son los de la v3.0 (docs/DISENO_V3_DESTINOS.md).
export const DECISIONS = ['ALTA', 'CE', 'OBS', 'UCE', 'HOSPITAL', 'REF_URG', 'REF_CE'];

/** Texto que ve el jugador. El id interno `UCE` se conserva; en pantalla es URGENCIAS. */
export const LABELS = {
  ALTA: 'ALTA',
  CE: 'ALTA A CE',
  OBS: 'OBS',
  UCE: 'URGENCIAS',
  HOSPITAL: 'HOSPITAL',
  REF_URG: 'REFERIR A URGENCIAS',
  REF_CE: 'REFERIR A CE',
};
export const label = (d) => LABELS[d] ?? d;

/** Familias: acertar la familia pero no la variante es un «casi acierto». */
export const FAMILY = { ALTA: 'ALTA', CE: 'ALTA', OBS: 'OBS', UCE: 'UCE', HOSPITAL: 'UCE', REF_URG: 'REF', REF_CE: 'REF' };

/** Destinos de riesgo alto: mandar a casa (ALTA o CE) a uno de ellos es error crítico. */
const HIGH = ['UCE', 'HOSPITAL', 'REF_URG'];
const HOME = ['ALTA', 'CE'];

/** Solo estos destinos ocupan una cama del servicio; los demás pacientes salen. */
export const BED_AREAS = ['OBS', 'UCE'];

export const RULES = {
  speedBonusMs: 5000,     // decidir en menos de 5 s desde que el paciente está enfrente (da tiempo a leer)
  speedBonus: 10,
  wrongPenalty: 10,       // decisión incorrecta
  wrongReferralPenalty: 15, // REFERIR equivocado (evita usarlo para salir del paso)
  partialShare: 0.5,      // «casi acierto»: fracción de los puntos del caso
  undertriagePenalty: 20, // mandar a ALTA a un paciente de UCE
  fullObsPenalty: 5,
  fullUcePenalty: 10,
  pityErrors: 3,          // errores seguidos que regalan tiempo
  pitySeconds: 15,
  pityMax: 2,             // regalos por guardia (sin tope, fallar rápido la volvía infinita)
  comboThreshold: 3,
  comboBonus: 20,         // extra por cada acierto a partir de `comboThreshold` seguidos
  maxWaiting: 6,          // pacientes en sala, contando al que se atiende
  refillMs: 700,          // sala vacía: el siguiente llega en este tiempo (sin tiempos muertos)
  minAccuracy: 0.5,       // fracción mínima de aciertos para aprobar (adivinar no basta)
  starShare: [1, 1.6, 2.4], // fracción de la meta que da 1, 2 y 3 estrellas
  bedSeconds: { OBS: 6, UCE: 12 },
  // Módulo B (pedir ayuda): solo da tiempo; no revela la respuesta.
  helpFromLevel: 2,       // primera guardia con Módulo B
  helpEvery: 5,           // +1 uso cada 5 casos atendidos
  helpMax: 2,             // usos que se pueden guardar
  helpSlowSeconds: 8,     // duración del tiempo lento (segundos reales)
  helpSlowFactor: 0.5,    // reloj, llegadas y camas al 50 %
};

/** Destino clínicamente correcto. Las trampas guardan su destino real en `real`. */
export const correctDestination = (patient) => patient.real ?? patient.type;

/**
 * Evalúa una decisión de triage.
 * @returns {{ correct: boolean, partial: boolean, points: number, expected: string, fast: boolean, undertriage: boolean }}
 */
export function evaluateDecision(patient, decision, now = Date.now()) {
  const expected = correctDestination(patient);
  const fast = now - patient.spawnTime < RULES.speedBonusMs;

  if (decision === expected) {
    const points = patient.score + (fast ? RULES.speedBonus : 0);
    return { correct: true, partial: false, points, expected, fast, undertriage: false };
  }

  // Casi acierto: misma familia, otra variante. Medio puntaje, sin castigo y sin romper la racha.
  if (FAMILY[decision] && FAMILY[decision] === FAMILY[expected]) {
    return { correct: false, partial: true, points: Math.round(patient.score * RULES.partialShare), expected, fast, undertriage: false };
  }

  const undertriage = HIGH.includes(expected) && HOME.includes(decision);
  const wrong = decision === 'REF_URG' || decision === 'REF_CE' ? RULES.wrongReferralPenalty : RULES.wrongPenalty;
  return {
    correct: false,
    partial: false,
    points: -(undertriage ? RULES.undertriagePenalty : wrong),
    expected,
    fast,
    undertriage,
  };
}

/** ¿Toca regalar tiempo? `streak` = errores seguidos; `given` = regalos ya dados en la guardia. */
export const grantsPity = (streak, given) => streak >= RULES.pityErrors && given < RULES.pityMax;

/** Puntos extra por racha para el acierto número `streak` seguido. */
export const comboBonus = (streak) => (streak >= RULES.comboThreshold ? RULES.comboBonus : 0);

/** Fracción de aciertos plenos; los casi aciertos no cuentan. Sin decisiones, 0. */
export const accuracyOf = (hits, total) => (total > 0 ? hits / total : 0);

/** Estrellas de la guardia (0 a 3). Sin la precisión mínima no hay ninguna; con una o más, se aprueba. */
export const starsFor = (score, goal, accuracy) => (accuracy < RULES.minAccuracy ? [] : RULES.starShare).filter((k) => score >= goal * k).length;

/** Coloca al paciente en la primera cama libre. Devuelve las camas nuevas o null si no hay lugar. */
export function admitToBed(beds, patient, area) {
  const idx = beds.indexOf(null);
  if (idx === -1) return null;
  const seconds = RULES.bedSeconds[area];
  const next = [...beds];
  next[idx] = { id: patient.id, name: patient.name, look: patient.look, timeLeft: seconds, maxTime: seconds };
  return next;
}

/** Avanza un segundo el reloj de las camas y libera las que llegan a cero. */
export const tickBeds = (beds) =>
  beds.map((b) => (b && b.timeLeft > 1 ? { ...b, timeLeft: b.timeLeft - 1 } : null));

/** Usos de Módulo B después de atender `decided` casos (+1 cada `helpEvery`, con tope). */
export const chargesAfter = (decided, charges) =>
  decided > 0 && decided % RULES.helpEvery === 0 ? Math.min(RULES.helpMax, charges + 1) : charges;
