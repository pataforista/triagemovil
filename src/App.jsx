import { useEffect, useState } from 'react';
import IntroScreen from './components/IntroScreen';
import GameScreen from './components/GameScreen';
import ReportScreen from './components/ReportScreen';
import EndScreen from './components/EndScreen';
import { LEVELS } from './data/levels';
import { RULES, accuracyOf } from './game/rules';

// Progreso guardado en localStorage. Puede fallar (modo privado), por eso el try/catch.
const KEYS = { phase: 'triage_phase', level: 'triage_level_index', score: 'triage_last_score', best: 'triage_best', accuracy: 'triage_last_accuracy' };
const PHASES = ['INTRO', 'GAME', 'REPORT', 'END'];

const load = (key, fallback) => {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => {
  try {
    localStorage.setItem(key, String(value));
  } catch { /* sin almacenamiento: el juego sigue funcionando */ }
};

// Mejor puntaje por guardia: { [id]: puntos }.
const loadBest = () => {
  try {
    const b = JSON.parse(load(KEYS.best, '{}'));
    return b && typeof b === 'object' && !Array.isArray(b) ? b : {};
  } catch {
    return {};
  }
};

const clampLevel = (n) => (Number.isInteger(n) && n >= 0 && n < LEVELS.length ? n : 0);

export default function App() {
  const [phase, setPhase] = useState(() => {
    const p = load(KEYS.phase, 'INTRO');
    return PHASES.includes(p) ? p : 'INTRO';
  });
  const [levelIndex, setLevelIndex] = useState(() => clampLevel(parseInt(load(KEYS.level, '0'), 10)));
  const [lastScore, setLastScore] = useState(() => parseInt(load(KEYS.score, '0'), 10) || 0);
  // Partidas guardadas antes de la 2.14.0 no traen precisión: se respeta su resultado.
  const [lastAccuracy, setLastAccuracy] = useState(() => {
    const a = parseFloat(load(KEYS.accuracy, '1'));
    return Number.isFinite(a) ? a : 1;
  });
  const [best, setBest] = useState(loadBest);
  const [shift, setShift] = useState(null); // detalle de la última guardia (no se guarda)

  useEffect(() => save(KEYS.best, JSON.stringify(best)), [best]);
  useEffect(() => save(KEYS.phase, phase), [phase]);
  useEffect(() => save(KEYS.level, levelIndex), [levelIndex]);
  useEffect(() => save(KEYS.score, lastScore), [lastScore]);

  useEffect(() => save(KEYS.accuracy, lastAccuracy), [lastAccuracy]);

  const level = LEVELS[levelIndex];

  const finishLevel = ({ score, log, bestCombo }) => {
    const previous = best[level.id];
    const accuracy = accuracyOf(log.filter((c) => c.result === 'ok').length, log.length);
    const valid = accuracy >= RULES.minAccuracy; // sin precisión mínima no hay récord
    setShift({ log, bestCombo, record: valid && previous !== undefined && score > previous });
    if (valid && (previous === undefined || score > previous)) setBest({ ...best, [level.id]: score });
    setLastAccuracy(accuracy);
    setLastScore(score);
    setPhase('REPORT');
  };

  const nextLevel = () => {
    if (levelIndex + 1 >= LEVELS.length) {
      setPhase('END');
    } else {
      setLevelIndex((i) => i + 1);
      setPhase('GAME');
    }
  };

  const resetProgress = () => {
    if (!window.confirm('¿Seguro que quieres borrar todo tu progreso?')) return;
    setLevelIndex(0);
    setLastScore(0);
    setBest({});
    setPhase('INTRO');
  };

  return (
    <>
      <div className="app-bg" aria-hidden="true" />
      {phase === 'INTRO' && (
        <IntroScreen
          level={level}
          hasProgress={levelIndex > 0}
          onStart={() => setPhase('GAME')}
          onReset={resetProgress}
        />
      )}
      {phase === 'GAME' && <GameScreen key={level.id} level={level} onFinish={finishLevel} onExit={() => setPhase('INTRO')} />}
      {phase === 'REPORT' && (
        <ReportScreen
          level={level}
          score={lastScore}
          accuracy={lastAccuracy}
          shift={shift}
          isLast={levelIndex === LEVELS.length - 1}
          onNext={nextLevel}
          onRetry={() => setPhase('GAME')}
        />
      )}
      {phase === 'END' && <EndScreen best={best} onRestart={resetProgress} />}
    </>
  );
}
