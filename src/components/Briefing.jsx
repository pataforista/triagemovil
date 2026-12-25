import { Jaspers } from './Avatar';
import { LEVELS } from '../data/levels';
import { DEST_INFO, LEVEL_TIPS } from '../data/destinations';
import { RULES, label } from '../game/rules';

/** Presentación antes de cada guardia: solo lo nuevo. El reloj no corre hasta tocar «Empezar». */
export default function Briefing({ level, onStart }) {
  const prev = LEVELS.find((l) => l.id === level.id - 1)?.destinations ?? [];
  const fresh = level.destinations.filter((d) => !prev.includes(d));
  const [tag, title] = level.name.split(': ');

  return (
    <main className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col px-6 py-6 anim-rise">
      <div className="my-auto space-y-5">
        <header className="flex items-center gap-4">
          <Jaspers className="w-20 h-20 shrink-0" />
          <div>
            <p className="eyebrow">{tag}</p>
            <h1 className="text-2xl font-black leading-tight">{title}</h1>
            <p className="mono text-sm text-slate-300 mt-1">Meta ${level.goal} y {RULES.minAccuracy * 100} % de aciertos · {level.duration} s</p>
          </div>
        </header>

        {fresh.length > 0 && (
          <section className="space-y-2">
            <h2 className="eyebrow">{prev.length ? 'Destino nuevo' : 'Tus dos opciones'}</h2>
            {fresh.map((d) => (
              <div key={d} className="panel p-4 flex items-center gap-3">
                <span className="text-3xl leading-none" aria-hidden="true">{DEST_INFO[d].icon}</span>
                <p className="leading-snug">
                  <strong className={`block ${DEST_INFO[d].color}`}>{label(d)}</strong>
                  <span className="text-slate-200">{DEST_INFO[d].hint}</span>
                </p>
              </div>
            ))}
          </section>
        )}

        <p className="text-slate-300 leading-relaxed">{LEVEL_TIPS[level.id]}</p>
        <button onClick={onStart} className="btn btn-primary w-full text-lg">Empezar</button>
      </div>
    </main>
  );
}
