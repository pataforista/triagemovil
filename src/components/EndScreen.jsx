import { Jaspers } from './Avatar';
import { LEVELS } from '../data/levels';
import { starsFor } from '../game/rules';

export default function EndScreen({ best, onRestart }) {
  // Los récords solo se guardan con la precisión mínima cumplida.
  const stars = LEVELS.reduce((n, l) => n + starsFor(best[l.id] ?? 0, l.goal, 1), 0);

  return (
    <main className="flex-1 flex flex-col items-center justify-center text-center px-6 gap-6 anim-rise">
      <div className="relative">
        <Jaspers mood="COMBO" className="w-32 h-32" />
        <span className="absolute -top-5 left-1/2 -translate-x-1/2 text-6xl" aria-hidden="true">🎓</span>
      </div>
      <h1 className="text-3xl font-black">¡Residencia completada!</h1>
      <p className="text-slate-300 leading-relaxed">
        Sobreviviste a todas las guardias, comiste (a veces) y conservaste la cordura (casi).
      </p>
      <p className="text-2xl font-black text-obs">★ {stars} / {LEVELS.length * 3}</p>
      <p className="panel px-4 py-3 text-sm text-sky-300">Próxima meta: sobrevivir al R2.</p>
      <button onClick={onRestart} className="btn btn-primary w-full">Volver a empezar</button>
    </main>
  );
}
