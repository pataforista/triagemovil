// Simulador de guardias: un jugador artificial con precisión y tiempo de reacción fijos.
// Sirve para balancear las metas de puntos. Uso: npm run simulate [-- --runs 300]
// No es un jugador real: no modela fatiga, lectura ni el Módulo B.
import { LEVELS } from '../src/data/levels.js';
import { generatePatient, resetPatientHistory } from '../src/data/patients.js';
import { BED_AREAS, RULES, accuracyOf, admitToBed, comboBonus, evaluateDecision, grantsPity, starsFor, tickBeds } from '../src/game/rules.js';

const runs = Number(process.argv[process.argv.indexOf('--runs') + 1]) || 300;
const pick = (a) => a[Math.floor(Math.random() * a.length)];

function playLevel(level, accuracy, reactionSec) {
  resetPatientHistory();
  let end = level.duration; // segundos; la piedad lo alarga
  let score = 0;
  let errorStreak = 0;
  let combo = 0;
  let pity = 0;
  let hits = 0;
  let total = 0;
  const beds = { OBS: Array(level.beds).fill(null), UCE: Array(level.uce).fill(null) };
  const queue = [];
  const spawn = (t) => {
    const p = generatePatient(level.id);
    p.spawnTime = t * 1000;
    p.name = p.name || 'X';
    queue.push(p);
  };
  spawn(0);
  let nextArrival = level.spawnRate / 1000;
  let nextTick = 1;
  let free = 0; // cuándo queda libre el jugador

  for (;;) {
    // próximo evento: llegada, tick de camas o decisión
    const decideAt = queue.length ? Math.max(free, queue[0].spawnTime / 1000) + reactionSec : Infinity;
    const t = Math.min(nextArrival, nextTick, decideAt);
    if (t >= end) break;
    if (t === nextTick) {
      beds.OBS = tickBeds(beds.OBS);
      beds.UCE = tickBeds(beds.UCE);
      nextTick += 1;
    } else if (t === nextArrival) {
      if (queue.length < RULES.maxWaiting) spawn(t);
      nextArrival += level.spawnRate / 1000;
    } else {
      const p = queue.shift();
      free = t;
      const correct = p.real ?? p.type;
      const wrongs = level.destinations.filter((d) => d !== correct);
      const decision = Math.random() < accuracy ? correct : pick(wrongs);
      const r = evaluateDecision({ ...p, spawnTime: 0 }, decision, reactionSec * 1000);
      if (!r.partial) combo = r.correct ? combo + 1 : 0;
      total++;
      if (r.correct) hits++;
      let pts = r.points + (r.correct ? comboBonus(combo) : 0);
      if (r.correct || r.partial) errorStreak = r.correct ? 0 : errorStreak;
      else if (grantsPity(++errorStreak, pity)) { pity++; end += RULES.pitySeconds; errorStreak = 0; }
      if (BED_AREAS.includes(decision)) {
        const next = admitToBed(beds[decision], { id: p.id, name: 'X' }, decision);
        if (next) beds[decision] = next;
        else { combo = 0; pts -= decision === 'OBS' ? RULES.fullObsPenalty : RULES.fullUcePenalty; }
      }
      score += pts;
      if (!queue.length) spawn(t + RULES.refillMs / 1000); // sala vacía: el siguiente llega enseguida
    }
  }
  return { score, pass: starsFor(score, level.goal, accuracyOf(hits, total)) > 0 };
}

const profiles = [
  { name: 'a ciegas (25 %, 1.5 s)', acc: 0.25, rt: 1.5 },
  { name: 'lento    (75 %, 8 s)', acc: 0.75, rt: 8 },
  { name: 'lector   (85 %, 6 s)', acc: 0.85, rt: 6 },
  { name: 'novato   (70 %, 4 s)', acc: 0.7, rt: 4 },
  { name: 'regular  (80 %, 3 s)', acc: 0.8, rt: 3 },
  { name: 'bueno    (90 %, 2.5 s)', acc: 0.9, rt: 2.5 },
  { name: 'experto  (95 %, 2 s)', acc: 0.95, rt: 2 },
];

console.log(`Simulación: ${runs} partidas por celda. Celda = % que aprueba, meta y precisión mínima (puntaje medio).\n`);
console.log('Guardia  Meta   ' + profiles.map((p) => p.name.padEnd(26)).join(''));
for (const level of LEVELS) {
  let line = `${String(level.id).padEnd(8)} ${('$' + level.goal).padEnd(6)} `;
  for (const p of profiles) {
    let pass = 0;
    let sum = 0;
    for (let i = 0; i < runs; i++) {
      const s = playLevel(level, p.acc, p.rt);
      sum += s.score;
      if (s.pass) pass++;
    }
    line += `${Math.round((pass / runs) * 100)}% (${Math.round(sum / runs)})`.padEnd(26);
  }
  console.log(line);
}
