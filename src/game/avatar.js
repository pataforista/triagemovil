// Rasgos del retrato de cada paciente. Función pura (el azar se inyecta) que solo usa datos que
// el jugador ya ve en la tarjeta: nunca recibe el diagnóstico ni el destino, para no delatar la respuesta.

const SKIN = [['#f3c9a5', '#dba880'], ['#e0ac7e', '#c58f61'], ['#c98d5d', '#ab7145'], ['#a56a40', '#87522e'], ['#7a4a2b', '#5f371e']];
const HAIR = ['#1f1a17', '#2f211a', '#4a2f1f', '#6b4226', '#2b2430'];
const GRAY = ['#cbd5e1', '#94a3b8', '#e2e8f0'];
// Ropa en tonos ajenos a los colores de triage (verde azulado, ámbar, rosa).
const SHIRT = ['#6366f1', '#7c83a8', '#8b5cf6', '#64748b', '#5b7fb5', '#a78bfa'];
export const HAIR_STYLES = { F: ['long', 'bun', 'bob', 'curly'], M: ['short', 'side', 'curly', 'bald'] };
export const MOODS = ['calm', 'worried', 'tired', 'shout', 'absent'];

/** Gesto: gritos (¡…!) y pacientes que no hablan «(…)» se leen en la queja; el resto es al azar. */
export function moodFor(complaint, rnd = Math.random) {
  if (complaint.startsWith('(')) return 'absent';
  if (/¡|grita/i.test(complaint)) return 'shout';
  return MOODS[Math.floor(rnd() * 3)];
}

export function makeLook({ sex, age, complaint }, rnd = Math.random) {
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const [skin, shade] = pick(SKIN);
  const old = age >= 60;
  return {
    skin,
    shade,
    old,
    hair: pick(old ? GRAY : HAIR),
    style: pick(HAIR_STYLES[sex].filter((s) => s !== 'bald' || age >= 35)),
    shirt: pick(SHIRT),
    glasses: rnd() < (old ? 0.5 : 0.2),
    beard: sex === 'M' && rnd() < 0.35,
    mood: moodFor(complaint, rnd),
  };
}
