// Textos e íconos de cada destino. Los usan los botones, la presentación de la guardia, el manual y el repaso.
import { RULES } from '../game/rules.js';

export const DEST_INFO = {
  ALTA: { icon: '🏠', color: 'text-alta', short: 'A casa', hint: 'Leve o situacional, sin riesgo.', desc: 'Leve o situacional, sin riesgo. Se va a casa. Incluye molestias médicas menores que se quitan solas.', ex: 'Ansiedad situacional, duelo no complicado, fobia específica.' },
  CE: { icon: '📅', color: 'text-alta', short: 'Casa + cita (CE)', hint: 'Psiquiátrico sin riesgo que necesita seguimiento.', desc: 'Psiquiátrico sin riesgo que necesita seguimiento. Cita en consulta externa. (Desde la guardia 3.)', ex: 'Depresión leve, TDAH, insomnio crónico, TOC leve.' },
  OBS: { icon: '👁️', color: 'text-obs', short: 'Observación', hint: 'Psiquiátrico con riesgo o en crisis. Ocupa cama.', desc: 'Psiquiátrico con riesgo, o crisis aguda que espera valoración. Ocupa cama.', ex: 'Ideación suicida pasiva, autolesiones, intoxicación estable.' },
  UCE: { icon: '💉', color: 'text-uce', short: 'Urgencias: IV', hint: 'Agitación o riesgo inminente: calmar con la palabra y, si no basta, medicación IV. Ocupa cama.', desc: 'Agitación o riesgo inminente: calmar con la palabra y, si no basta, medicación IV. Ocupa cama.', ex: 'Agitación violenta, plan suicida con acceso a un arma, delirium tremens.' },
  REF_URG: { icon: '🚑', color: 'text-sky-300', short: 'A otras urgencias', hint: 'Problema médico (no psiquiátrico) urgente.', desc: 'Problema médico no psiquiátrico y urgente: el servicio solo trata psiquiatría y agitación. (Desde la guardia 4.)', ex: 'Ictus, TEP, meningitis, sepsis, hemorragia subaracnoidea.' },
  REF_CE: { icon: '📋', color: 'text-sky-300', short: 'A otra consulta', hint: 'Problema médico (no psiquiátrico) sin prisa.', desc: 'Problema médico no psiquiátrico y no urgente: va a la consulta de otra especialidad. (Desde la guardia 6.)', ex: 'Hipotiroidismo leve, intestino irritable, vértigo postural.' },
  HOSPITAL: { icon: '🏥', color: 'text-uce', short: 'Hospitalizar', hint: 'Psiquiátrico grave que necesita ingreso largo. No ocupa cama.', desc: 'Psiquiátrico grave que necesita ingreso y tratamiento largo (p. ej. TEC). No ocupa cama. (Desde la guardia 5.)', ex: 'Primer episodio psicótico, manía, depresión con plan suicida.' },
};

/** Botones principales. Con una sola opción activa, tocar decide; con dos, se elige la variante. */
export const GROUPS = [
  { key: 'ALTA', title: 'ALTA', icon: '🏠', className: 'btn-alta', options: ['ALTA', 'CE'] },
  { key: 'OBS', title: 'OBS', icon: '👁️', className: 'btn-obs', options: ['OBS'] },
  { key: 'UCE', title: 'URGENCIAS', icon: '🚨', className: 'btn-uce', options: ['UCE', 'HOSPITAL'] },
  { key: 'REF', title: 'REFERIR', icon: '🚑', className: 'btn-ghost', options: ['REF_URG', 'REF_CE'] },
];

/** Una idea extra por guardia, además de los destinos nuevos. */
export const LEVEL_TIPS = {
  1: 'Atiendes a un paciente a la vez. El reloj arranca cuando tú digas.',
  2: `¿Muy rápido? El botón 🆘 (Módulo B) hace más lento el tiempo durante ${RULES.helpSlowSeconds} s.`,
  3: 'Aparecen las primeras trampas: antes de decidir, mira lo que está en rojo.',
  4: 'Pregúntate primero: ¿es psiquiátrico o es médico? Lo médico se refiere.',
  5: 'URGENCIAS ahora tiene dos opciones. Si aciertas la familia pero no la variante, ganas la mitad.',
  6: 'Último destino nuevo: lo médico sin prisa también se refiere, pero a consulta.',
  7: 'Mismas reglas, más trampas. Cuida la racha: cada acierto seguido paga extra.',
  8: 'Última guardia. Todo lo que ya sabes, durante más tiempo.',
};
