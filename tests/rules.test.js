// Pruebas de la lógica pura del juego. Ejecutar: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { accuracyOf, chargesAfter, comboBonus, grantsPity, starsFor, BED_AREAS, DECISIONS, FAMILY, LABELS, RULES, admitToBed, correctDestination, evaluateDecision, tickBeds } from '../src/game/rules.js';
import { categoryWeights, generatePatient, trapWeight, NAMES, NAMES_F, NAMES_M, CASES_TRAMPA, CASES_CE, CASES_HOSPITAL, CASES_REF_CE, CASES_REF_URG, CASES_UCE, CASES_ALTA, CASES_OBS } from '../src/data/patients.js';
import { parseVitals } from '../src/game/vitals.js';
import { LEVELS } from '../src/data/levels.js';
import { DEST_INFO, GROUPS, LEVEL_TIPS } from '../src/data/destinations.js';
import { HAIR_STYLES, MOODS, makeLook } from '../src/game/avatar.js';

const patient = (over = {}) => ({ id: 1, name: 'Ana', type: 'OBS', real: null, score: 100, spawnTime: 0, ...over });

test('acierto suma puntos y bono de rapidez', () => {
  assert.equal(evaluateDecision(patient(), 'OBS', 1000).points, 100 + RULES.speedBonus);
  assert.equal(evaluateDecision(patient(), 'OBS', 10_000).points, 100);
});

test('las trampas se evalúan contra su destino real', () => {
  const trap = patient({ type: 'TRAP', real: 'UCE', score: 150 });
  assert.equal(correctDestination(trap), 'UCE');
  assert.equal(evaluateDecision(trap, 'UCE', 10_000).correct, true);
  assert.equal(evaluateDecision(trap, 'OBS', 10_000).correct, false);
});

test('mandar a casa a un paciente de UCE es error crítico', () => {
  const r = evaluateDecision(patient({ type: 'UCE' }), 'ALTA', 10_000);
  assert.equal(r.undertriage, true);
  assert.equal(r.points, -RULES.undertriagePenalty);
  assert.equal(evaluateDecision(patient({ type: 'UCE' }), 'OBS', 10_000).points, -RULES.wrongPenalty);
});

test('camas: ingreso, cama llena y alta automática', () => {
  const beds = admitToBed([null], patient(), 'OBS');
  assert.equal(beds[0].timeLeft, RULES.bedSeconds.OBS);
  assert.equal(admitToBed(beds, patient(), 'OBS'), null);
  let b = beds;
  for (let i = 0; i < RULES.bedSeconds.OBS; i++) b = tickBeds(b);
  assert.deepEqual(b, [null]);
});

test('pesos de categoría suman 1 y respetan la progresión', () => {
  for (const l of LEVELS) {
    const w = categoryWeights(l.id);
    assert.ok(Math.abs(Object.values(w).reduce((a, b) => a + b, 0) - 1) < 1e-9);
    if (l.uce === 0) assert.equal(w.UCE, 0, `nivel ${l.id} sin camas UCE no debe generar UCE`);
  }
  assert.equal(categoryWeights(2).TRAP, 0);
  assert.ok(categoryWeights(3).TRAP > 0);
});

test('los pacientes generados son válidos', () => {
  for (const l of LEVELS) {
    for (let i = 0; i < 200; i++) {
      const p = generatePatient(l.id);
      assert.ok(DECISIONS.includes(correctDestination(p)), `${p.diag} sin destino válido`);
      assert.ok(l.destinations.includes(correctDestination(p)), `${p.diag} (${correctDestination(p)}) no está desbloqueado en la guardia ${l.id}`);
      assert.ok(p.score > 0 && p.name && p.complaint && p.vitals);
    }
  }
  for (const t of CASES_TRAMPA) assert.ok(DECISIONS.includes(t.real), `${t.diag} sin real`);
});

test('signos vitales: rangos de alarma', () => {
  const v = parseVitals('FC 130 | Sat 88% | TA 120/80 | Glasgow 14 | Pulmones limpios');
  assert.deepEqual(v.map((x) => x.status), ['danger', 'danger', 'normal', 'warning', 'normal']);
  assert.equal(v[4].label, 'Hallazgo');
});

// ---- Destinos v3.0 (docs/DISENO_V3_DESTINOS.md) ----
test('todo destino tiene familia y texto; solo OBS y UCE ocupan cama', () => {
  for (const d of DECISIONS) assert.ok(FAMILY[d] && LABELS[d], `${d} sin familia o texto`);
  assert.deepEqual(BED_AREAS, ['OBS', 'UCE']);
  assert.equal(LABELS.UCE, 'URGENCIAS');
});

test('casi acierto: misma familia, otra variante → mitad de puntos, sin castigo', () => {
  const ce = patient({ type: 'CE', score: 90 });
  const r = evaluateDecision(ce, 'ALTA', 10_000);
  assert.equal(r.correct, false);
  assert.equal(r.partial, true);
  assert.equal(r.points, 45);
  assert.equal(evaluateDecision(patient({ type: 'REF_URG', score: 180 }), 'REF_CE', 10_000).points, 90);
  assert.equal(evaluateDecision(patient({ type: 'UCE', score: 200 }), 'HOSPITAL', 10_000).partial, true);
});

test('acierto de los destinos nuevos y bono de rapidez', () => {
  for (const d of ['CE', 'HOSPITAL', 'REF_URG', 'REF_CE']) {
    const r = evaluateDecision(patient({ type: d, score: 100 }), d, 1000);
    assert.equal(r.correct, true);
    assert.equal(r.points, 100 + RULES.speedBonus);
  }
});

test('error crítico: mandar a casa (ALTA o CE) un caso de URGENCIAS, HOSPITAL o REFERIR a urgencias', () => {
  for (const exp of ['UCE', 'HOSPITAL', 'REF_URG']) {
    for (const dec of ['ALTA', 'CE']) {
      const r = evaluateDecision(patient({ type: exp }), dec, 10_000);
      if (FAMILY[dec] === FAMILY[exp]) continue;
      assert.equal(r.undertriage, true, `${exp} → ${dec}`);
      assert.equal(r.points, -RULES.undertriagePenalty);
    }
  }
});

test('REFERIR equivocado cuesta más que un error normal', () => {
  const r = evaluateDecision(patient({ type: 'ALTA', score: 80 }), 'REF_CE', 10_000);
  assert.equal(r.points, -RULES.wrongReferralPenalty);
  assert.ok(RULES.wrongReferralPenalty > RULES.wrongPenalty);
});

test('los niveles solo ofrecen destinos conocidos', () => {
  for (const l of LEVELS) for (const d of l.destinations) assert.ok(DECISIONS.includes(d), `nivel ${l.id}: ${d}`);
});

test('progresión: cada guardia solo suma destinos y nunca quita', () => {
  for (let i = 1; i < LEVELS.length; i++) {
    for (const d of LEVELS[i - 1].destinations) assert.ok(LEVELS[i].destinations.includes(d), `guardia ${i + 1} perdió ${d}`);
  }
  assert.deepEqual(LEVELS[0].destinations, ['ALTA', 'OBS']);
  assert.ok(LEVELS[2].destinations.includes('CE') && !LEVELS[2].destinations.includes('REF_URG'));
  assert.ok(LEVELS[3].destinations.includes('REF_URG') && !LEVELS[3].destinations.includes('HOSPITAL'));
  assert.ok(LEVELS[4].destinations.includes('HOSPITAL') && !LEVELS[4].destinations.includes('REF_CE'));
  assert.ok(LEVELS[5].destinations.includes('REF_CE'));
  for (let i = 1; i < LEVELS.length; i++) assert.ok(LEVELS[i].destinations.length - LEVELS[i - 1].destinations.length <= 1, `guardia ${i + 1}: más de un destino nuevo`);
});

test('revisión clínica: destinos decididos por el revisor', () => {
  const real = (d) => CASES_TRAMPA.find((t) => t.diag.startsWith(d)).real;
  assert.equal(real('Crisis funcionales'), 'OBS');
  for (const d of ['Trastorno facticio impuesto', 'Parálisis del sueño', 'Debilidad funcional']) assert.equal(real(d), 'CE');
  for (const d of ['Meningitis bacteriana', 'EVC isquémico', 'Hemorragia subaracnoidea', 'TVNS', 'Tirotoxicosis', 'TEP masivo', 'Hematoma subdural', 'Anorexia']) assert.equal(real(d), 'REF_URG', d);
  assert.equal(real('Hipoglucemia severa'), 'UCE');
  assert.equal(real('Encefalopatía de Wernicke'), 'UCE');
  assert.equal(CASES_TRAMPA.length, 38);
  for (const [d, r] of [['Experiencia de presencia', 'ALTA'], ['Palpitaciones por energizantes', 'ALTA'], ['Pensamientos intrusivos perinatales', 'CE'], ['Pseudodemencia', 'CE'], ['Acatisia', 'OBS'], ['Síndrome serotoninérgico', 'REF_URG'], ['Abstinencia de benzodiacepinas', 'OBS'], ['Calma súbita', 'HOSPITAL']]) assert.equal(real(d), r, d);
  assert.equal(real('Anorexia Extrema'), 'REF_URG');
  for (const d of ['Epilepsia lóbulo temporal', 'Globo vesical']) assert.equal(real(d), 'REF_URG', d);
  for (const d of ['Costocondritis', 'Taquicardia sinusal']) assert.equal(real(d), 'REF_CE', d);
});

test('los destinos nuevos tienen casos y su destino coincide con su categoría', () => {
  assert.equal(CASES_HOSPITAL.length, 13);
  assert.equal(CASES_REF_CE.length, 11);
  assert.equal(CASES_ALTA.length, 47);
  assert.equal(CASES_CE.length, 42);
  assert.equal(CASES_REF_URG.length, 17);
  assert.ok(CASES_REF_URG.every((c) => c.type === 'REF_URG' && c.score === 180));
  for (const [dest, pool] of [['HOSPITAL', CASES_HOSPITAL], ['REF_CE', CASES_REF_CE], ['CE', CASES_CE]]) {
    for (const c of pool) assert.equal(c.type, dest, `${c.diag} no es ${dest}`);
  }
  assert.ok(CASES_HOSPITAL.every((c) => c.score < 200), 'HOSPITAL no debe valer más que URGENCIAS');
});

test('los diagnósticos de todos los casos son únicos', () => {
  const all = [...CASES_ALTA, ...CASES_OBS, ...CASES_CE, ...CASES_HOSPITAL, ...CASES_REF_CE, ...CASES_REF_URG, ...CASES_TRAMPA, ...CASES_UCE];
  const names = all.map((c) => c.diag);
  assert.equal(new Set(names).size, names.length);
});

test('los pesos activan cada destino nuevo en su guardia', () => {
  assert.equal(categoryWeights(2).CE, 0);
  assert.ok(categoryWeights(3).CE > 0 && categoryWeights(3).REF_CE === 0);
  assert.ok(categoryWeights(5).REF_CE === 0 && categoryWeights(6).REF_CE > 0 && categoryWeights(4).REF_URG > categoryWeights(6).REF_URG && categoryWeights(4).HOSPITAL === 0);
  assert.equal(categoryWeights(3).REF_URG, 0);
  assert.ok(categoryWeights(5).HOSPITAL > 0);
});

test('casos reubicados por la revisión: TDAH, duelo, tricotilomanía y postparto → CE; CIWA 15 → URGENCIAS', () => {
  const ce = CASES_CE.map((c) => c.diag);
  for (const d of ['TDAH inatento', 'Duelo complicado (6 meses)', 'Tricotilomanía', 'Depresión Postparto Moderada']) assert.ok(ce.includes(d), d);
  assert.ok(CASES_UCE.some((c) => c.diag.startsWith('Abstinencia Moderada') && c.type === 'UCE' && c.score === 200));
  assert.ok(CASES_CE.every((c) => c.score === 90));
});

// ---- Módulo B ----
test('Módulo B: +1 uso cada 5 casos, con tope de 2', () => {
  assert.equal(chargesAfter(4, 0), 0);
  assert.equal(chargesAfter(5, 0), 1);
  assert.equal(chargesAfter(10, 1), 2);
  assert.equal(chargesAfter(15, 2), 2);
  assert.equal(chargesAfter(0, 0), 0);
});

test('Módulo B solo da tiempo: la puntuación de un acierto no cambia', () => {
  assert.equal(RULES.helpScoreShare, undefined);
  const p = patient({ type: 'OBS', score: 120 });
  assert.equal(evaluateDecision(p, 'OBS', 1000).points, 120 + RULES.speedBonus);
  assert.equal(evaluateDecision(p, 'ALTA', 1000).points, -RULES.wrongPenalty);
});

test('revisión de UCE: 121 y 122 se quedan (maniobras básicas); los médicos se refieren', () => {
  const uce = Object.fromEntries(CASES_UCE.map((c) => [c.diag, c]));
  assert.ok(uce['Intoxicación por opioides (coma)'].nota.includes('Naloxona'));
  assert.ok(uce['Status epiléptico'].nota.includes('Benzodiacepina'));
  const ref = CASES_REF_URG.map((c) => c.diag);
  for (const d of ['Sobredosis', 'Golpe de calor', 'Hemorragia digestiva masiva', 'Hiponatremia sintomática']) assert.ok(ref.includes(d), d);
  assert.ok(!CASES_UCE.some((c) => ref.includes(c.diag)));
  assert.equal(CASES_UCE.length, 16);
});

test('frontera psiquiátrico/médico: DT, catatonia y NMDA', () => {
  const uce = CASES_UCE.map((c) => c.diag);
  const ref = CASES_REF_URG.map((c) => c.diag);
  for (const d of ['Delirium Tremens', 'Delirium tremens (convulsión)', 'Catatonía aguda con fiebre']) assert.ok(uce.includes(d), d);
  for (const d of ['Delirium Tremens Arritmia', 'SNM (Síndrome Neuroléptico Maligno)', 'Catatonía maligna con inestabilidad autonómica', 'Encefalitis anti-NMDA']) assert.ok(ref.includes(d), d);
});

test('UCE cerrado: los dos casos tóxicos llevan nota de escalamiento', () => {
  for (const d of ['Intoxicación por estimulantes', 'Psicotoxicosis (Hongos)']) {
    const c = CASES_UCE.find((x) => x.diag === d);
    assert.ok(c && c.nota.includes('referir'), d);
  }
});

test('revisión de OBS: 28 casos repartidos', () => {
  assert.equal(CASES_OBS.length, 11);
  // Regla del revisor: psiquiátrico sin riesgo → CE (la psicosis paranoide estable se queda en OBS)
  for (const d of ['TOC moderado (limpieza)', 'Fuga disociativa (ya estudiada)', 'Episodio hipomaníaco', 'TOC de cotejo', 'Crisis de ira contenida']) assert.ok(CASES_CE.some((c) => c.diag === d), d);
  const has = (pool, d) => pool.some((c) => c.diag === d);
  for (const d of ['Episodio maníaco', 'Depresión agitada', 'Episodio maníaco con conductas sexuales de riesgo', 'Psicosis aguda sin red de apoyo']) assert.ok(has(CASES_HOSPITAL, d), d);
  for (const d of ['Amnesia global transitoria', 'Síndrome de Capgras', 'Intoxicación por benzodiazepinas']) assert.ok(has(CASES_REF_URG, d), d);
  assert.ok(has(CASES_REF_CE, 'Síndrome de pseudobulbar'));
  for (const d of ['Fobia a inyecciones con evitación médica', 'Voces residuales (paciente estable)', 'Trastorno funcional de la marcha', 'Mareo funcional']) assert.ok(has(CASES_CE, d), d);
  assert.ok(CASES_REF_URG.find((c) => c.diag === 'Síndrome de Capgras').nota.includes('imagen'));
});

test('las trampas REF_URG pesan menos y REF_URG no domina la guardia 8', () => {
  assert.ok(trapWeight({ real: 'REF_URG' }) < trapWeight({ real: 'OBS' }));
  let ref = 0;
  const n = 4000;
  for (let i = 0; i < n; i++) {
    const p = generatePatient(8);
    if ((p.real ?? p.type) === 'REF_URG') ref++;
  }
  // Esperado ~13 %; antes de ponderar era ~20 %.
  assert.ok(ref / n < 0.17, `REF_URG ${(100 * ref / n).toFixed(1)} %`);
});

test('nombre, sexo y edad concuerdan con el caso', () => {
  assert.equal(NAMES_F.length + NAMES_M.length, NAMES.length);
  assert.ok(NAMES_F.length > 30 && NAMES_M.length > 30);
  const all = [...CASES_ALTA, ...CASES_OBS, ...CASES_CE, ...CASES_HOSPITAL, ...CASES_REF_CE, ...CASES_REF_URG, ...CASES_TRAMPA, ...CASES_UCE];
  const flagged = all.filter((c) => c.sex || c.age);
  assert.ok(flagged.length >= 20, 'faltan casos con sexo o edad fijados');
  assert.ok(all.filter((c) => /pos-?t?parto|puerperal|perinatal/i.test(c.diag)).every((c) => c.sex === 'F' && c.age?.[1] <= 45), 'los casos perinatales deben ser mujeres en edad fértil');
  for (let i = 0; i < 3000; i++) {
    const p = generatePatient(8);
    const c = all.find((x) => x.diag === p.diag);
    if (c.sex === 'F') assert.ok(NAMES_F.includes(p.name), `${c.diag} con ${p.name}`);
    if (c.sex === 'M') assert.ok(NAMES_M.includes(p.name), `${c.diag} con ${p.name}`);
    if (c.age) assert.ok(p.age >= c.age[0] && p.age <= c.age[1], `${c.diag} edad ${p.age}`);
  }
});

// ---- Sprites, lectura de signos y juego (v2.13.0) ----
const ALL = [...CASES_ALTA, ...CASES_OBS, ...CASES_CE, ...CASES_HOSPITAL, ...CASES_REF_CE, ...CASES_REF_URG, ...CASES_TRAMPA, ...CASES_UCE];

test('cada caso tiene un solo ícono de diagnóstico', () => {
  const seg = new Intl.Segmenter('es', { granularity: 'grapheme' });
  for (const c of ALL) assert.equal([...seg.segment(c.sprite ?? '')].length, 1, `${c.diag}: ${c.sprite}`);
});

test('todo paciente trae retrato completo y el gesto sale de la queja, no del destino', () => {
  for (let i = 0; i < 2000; i++) {
    const p = generatePatient(8);
    const sex = NAMES_F.includes(p.name) ? 'F' : 'M';
    for (const k of ['skin', 'shade', 'hair', 'shirt']) assert.match(p.look[k], /^#/);
    assert.ok(HAIR_STYLES[sex].includes(p.look.style) && MOODS.includes(p.look.mood));
    assert.equal(p.look.old, p.age >= 60);
    if (p.complaint.startsWith('(')) assert.equal(p.look.mood, 'absent');
  }
  // Misma queja visible y mismo azar → mismo retrato, sea cual sea el caso.
  const seen = { sex: 'F', age: 30, complaint: 'Me siento mal.' };
  assert.deepEqual(makeLook({ ...seen, type: 'UCE', real: 'UCE' }, () => 0.3), makeLook({ ...seen, type: 'ALTA' }, () => 0.3));
});

test('signos vitales: no inventa cifras ni pierde el matiz que cambia la lectura', () => {
  const one = (t) => parseVitals(t)[0];
  assert.deepEqual([one('PaCO2 bajo').label, one('PaCO2 bajo').value], ['Hallazgo', 'PaCO2 bajo']); // antes: SpO₂ 2 %
  assert.equal(one('Piel fría').label, 'Hallazgo'); // antes: frecuencia respiratoria
  assert.equal(one('Sat 98% (falsa)').note, 'falsa');
  assert.equal(one('FC 110 en crisis').note, 'en crisis');
  assert.equal(one('FR 6').status, 'danger');
  // Umbrales de la revisión clínica: rojo desde FC 120 y TA sistólica 180.
  assert.deepEqual(['FC 95', 'FC 110', 'FC 120', 'TA 160/90', 'TA 180/100', 'TA 150/120'].map((x) => one(x).status), ['normal', 'warning', 'danger', 'warning', 'danger', 'danger']);
  assert.equal(one('FC inestable').status, 'danger');
  assert.equal(one('Fiebre central').status, 'warning');
});

test('racha y estrellas', () => {
  assert.equal(comboBonus(RULES.comboThreshold - 1), 0);
  assert.equal(comboBonus(RULES.comboThreshold), RULES.comboBonus);
  assert.deepEqual([999, 1000, 1600, 2400].map((s) => starsFor(s, 1000, 1)), [0, 1, 2, 3]);
});

test('cada destino y guardia tienen texto e ícono; los botones cubren todos los destinos', () => {
  for (const d of DECISIONS) assert.ok(DEST_INFO[d].icon && DEST_INFO[d].short && DEST_INFO[d].hint, d);
  assert.equal(new Set(DECISIONS.map((d) => DEST_INFO[d].icon)).size, DECISIONS.length, 'íconos repetidos');
  assert.deepEqual(GROUPS.flatMap((g) => g.options).sort(), [...DECISIONS].sort());
  for (const l of LEVELS) assert.ok(LEVEL_TIPS[l.id], `guardia ${l.id}`);
});

test('piedad: tiene tope por guardia, así la guardia siempre termina', () => {
  assert.equal(grantsPity(RULES.pityErrors - 1, 0), false);
  assert.equal(grantsPity(RULES.pityErrors, 0), true);
  assert.equal(grantsPity(RULES.pityErrors, RULES.pityMax), false);
});

test('precisión mínima: sin 50 % de aciertos no se aprueba, por muchos puntos que haya', () => {
  assert.equal(RULES.minAccuracy, 0.5);
  assert.equal(accuracyOf(0, 0), 0);
  assert.equal(starsFor(99_999, 1000, accuracyOf(49, 100)), 0);
  assert.equal(starsFor(1000, 1000, accuracyOf(50, 100)), 1);
  assert.equal(starsFor(999, 1000, 1), 0);
});

test('lenguaje: los casos no usan términos estigmatizantes retirados en la revisión', () => {
  const banned = /frustrado|infanticidio|psicógen|hipocondr|munchausen|bizarr|bebedor|\banciano|frialdad/i;
  for (const c of ALL) assert.doesNotMatch([c.diag, ...c.txt, ...c.vitals, c.nota ?? ''].join(' '), banned, c.diag);
});
