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
  speedBonusMs: 3000,     // triage en menos de 3 s
  speedBonus: 10,
  wrongPenalty: 10,       // decisión incorrecta
  wrongReferralPenalty: 15, // REFERIR equivocado (evita usarlo para salir del paso)
  partialShare: 0.5,      // «casi acierto»: fracción de los puntos del caso
  undertriagePenalty: 20, // mandar a ALTA a un paciente de UCE
  fullObsPenalty: 5,
  fullUcePenalty: 10,
  pityErrors: 3,          // errores seguidos que regalan tiempo
  pitySeconds: 15,
  comboThreshold: 3,
  bedSeconds: { OBS: 6, UCE: 12 },
  // Módulo B (pedir ayuda): pista que descarta destinos y enlentece el tiempo.
  helpFromLevel: 2,       // primera guardia con Módulo B
  helpEvery: 5,           // +1 uso cada 5 casos atendidos
  helpMax: 2,             // usos que se pueden guardar
  helpSlowSeconds: 8,     // duración del tiempo lento (segundos reales)
  helpSlowFactor: 0.5,    // reloj, llegadas y camas al 50 %
  helpScoreShare: 0.75,   // un acierto con ayuda vale 75 % y no da bono de rapidez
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
    const points = patient.helped
      ? Math.round(patient.score * RULES.helpScoreShare)
      : patient.score + (fast ? RULES.speedBonus : 0);
    return { correct: true, partial: false, points, expected, fast: fast && !patient.helped, undertriage: false };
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

/** Coloca al paciente en la primera cama libre. Devuelve las camas nuevas o null si no hay lugar. */
export function admitToBed(beds, patient, area) {
  const idx = beds.indexOf(null);
  if (idx === -1) return null;
  const seconds = RULES.bedSeconds[area];
  const next = [...beds];
  next[idx] = { id: patient.id, initial: patient.name.charAt(0), timeLeft: seconds, maxTime: seconds };
  return next;
}

/** Avanza un segundo el reloj de las camas y libera las que llegan a cero. */
export const tickBeds = (beds) =>
  beds.map((b) => (b && b.timeLeft > 1 ? { ...b, timeLeft: b.timeLeft - 1 } : null));

/** Usos de Módulo B después de atender `decided` casos (+1 cada `helpEvery`, con tope). */
export const chargesAfter = (decided, charges) =>
  decided > 0 && decided % RULES.helpEvery === 0 ? Math.min(RULES.helpMax, charges + 1) : charges;

/**
 * Pista del Módulo B: elige destinos INCORRECTOS para descartar. Nunca el correcto.
 * Descarta 1 de cada 3 opciones (mínimo 1): con 3 destinos quita 1; con 7 quita 2.
 */
export function eliminateOptions(destinations, correct, rng = Math.random) {
  const wrong = destinations.filter((d) => d !== correct);
  const count = Math.min(wrong.length, Math.max(1, Math.floor(destinations.length / 3)));
  const pool = [...wrong];
  const out = [];
  while (out.length < count) out.push(pool.splice(Math.floor(rng() * pool.length), 1)[0]);
  return out;
}
