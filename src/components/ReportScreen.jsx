import { useEffect, useState } from 'react';
import { Jaspers } from './Avatar';
import { DEST_INFO } from '../data/destinations';
import { RULES, label, starsFor } from '../game/rules';
import { mealEmoji } from '../data/levels';
import { playFail, playStamp, playSuccess, playTick } from '../utils/audio';
import { vibrateError, vibrateSuccess } from '../utils/haptics';

const TICK_MS = 1100;
const CONFETTI_COLORS = ['#2dd4bf', '#fbbf24', '#fb7185', '#38bdf8', '#a78bfa', '#f8fafc'];

export default function ReportScreen({ level, score, accuracy, shift, isLast, onNext, onRetry }) {
  const stars = starsFor(score, level.goal, accuracy);
  const success = stars > 0;
  const enoughPoints = score >= level.goal;
  const enoughHits = accuracy >= RULES.minAccuracy;
  const minPct = RULES.minAccuracy * 100;
  const [shown, setShown] = useState(0);
  const [stamped, setStamped] = useState(false);

  // Confeti solo si aprobó. Posiciones aleatorias fijadas al montar.
  const [confetti] = useState(() =>
    success
      ? Array.from({ length: 36 }, (_, i) => ({
          left: Math.random() * 100,
          dx: `${(Math.random() - 0.5) * 120}px`,
          rot: `${Math.random() * 720 - 360}deg`,
          dur: `${2.2 + Math.random() * 1.6}s`,
          delay: `${TICK_MS / 1000 + 0.3 + Math.random() * 0.5}s`,
          color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        }))
      : [],
  );

  // Contador animado del puntaje con "tic" de caja registradora; después, sello y fanfarria.
  useEffect(() => {
    let raf;
    let lastTick = 0;
    const timers = [];
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min((now - t0) / TICK_MS, 1);
      const eased = 1 - (1 - k) ** 3;
      setShown(Math.round(eased * Math.max(score, 0)));
      if (now - lastTick > 70 && k < 1) {
        playTick();
        lastTick = now;
      }
      if (k < 1) {
        raf = requestAnimationFrame(step);
      } else {
        timers.push(
          setTimeout(() => {
            setStamped(true);
            playStamp();
            (success ? vibrateSuccess : vibrateError)();
          }, 150),
          setTimeout(success ? playSuccess : playFail, 450),
        );
      }
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [score, success]);

  const log = shift?.log ?? [];
  const missed = log.filter((c) => c.result !== 'ok');
  const [levelTag, levelTitle] = level.name.split(': ');

  return (
    <main className="flex-1 min-h-0 overflow-y-auto no-scrollbar flex flex-col px-6 py-6 gap-5 anim-rise before:content-[''] before:mt-auto after:content-[''] after:mb-auto">
      <header className="text-center">
        <p className="eyebrow">{levelTag} · Reporte</p>
        <h1 className="text-2xl font-black mt-1">{levelTitle}</h1>
      </header>

      <section className="panel p-5">
        <dl className="mono text-sm space-y-2 pb-4 border-b border-white/10">
          <div className="flex justify-between">
            <dt className="text-slate-400">Balance</dt>
            <dd className={`font-bold ${enoughPoints ? 'text-alta' : 'text-uce'}`}>${score < 0 ? score : shown}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-400">Meta</dt>
            <dd className="font-bold text-obs">${level.goal}</dd>
          </div>
          {log.length > 0 && (
            <div className="flex justify-between">
              <dt className="text-slate-400">Aciertos · racha</dt>
              <dd className="font-bold">
                <span className={enoughHits ? 'text-alta' : 'text-uce'}>{log.length - missed.length}/{log.length} ({Math.floor(accuracy * 100)} %)</span> · x{shift.bestCombo}
              </dd>
            </div>
          )}
        </dl>

        <div className="text-center pt-5 min-h-[190px]">
          <span
            className={`mono inline-block text-base font-black tracking-[0.2em] px-3 py-1 mb-4 border-[3px] rounded-lg -rotate-6 ${
              success ? 'text-alta border-alta' : 'text-uce border-uce'
            } ${stamped ? 'anim-stamp' : 'invisible'}`}
          >
            {success ? 'APROBADO' : 'REPROBADO'}
          </span>
          <p className={`text-3xl tracking-widest mb-2 ${stamped ? 'anim-pop' : 'opacity-0'}`} role="img" aria-label={`${stars} de 3 estrellas`}>
            <span className="text-obs">{'★'.repeat(stars)}</span><span className="text-slate-600">{'★'.repeat(3 - stars)}</span>
          </p>
          {shift?.record && stamped && <p className="text-sm font-bold text-sky-300 mb-2">¡Nuevo récord!</p>}
          {success ? (
            <>
              <div className={`text-6xl mb-3 ${stamped ? 'anim-pop' : 'opacity-0'}`}>{mealEmoji(level.meal)}</div>
              <p className="font-extrabold text-lg">{level.meal.replace(/^\S+\s/, '')}</p>
              <p className="text-xs text-obs mt-3 rounded-lg bg-obs/10 border border-obs/30 px-3 py-2 inline-block">{level.premio}</p>
            </>
          ) : (
            <>
              <div className="flex items-end justify-center gap-2 mb-3">
                <Jaspers mood="BAD" className="w-20 h-20" />
                <span className="text-5xl" aria-hidden="true">🍘</span>
              </div>
              <p className="font-extrabold text-lg text-slate-300">Galletas saladas</p>
              <p className="text-sm text-slate-400 mt-2">
                {enoughPoints
                  ? `Juntaste los puntos, pero acertaste menos del ${minPct} % de los casos. Lee con calma: hay tiempo.`
                  : enoughHits
                    ? 'Acertaste lo suficiente, pero no alcanzaste la meta de puntos.'
                    : `Faltaron puntos y aciertos (mínimo ${minPct} %).`}
              </p>
            </>
          )}
        </div>

      </section>

      {missed.length > 0 && (
        <details className="panel p-4">
          <summary className="font-bold cursor-pointer min-h-[28px]">🔍 Repasar {missed.length} {missed.length === 1 ? 'caso' : 'casos'}</summary>
          <p className="mt-2 text-sm text-sky-300">¿Qué dato te habría hecho decidir distinto?</p>
          <ul className="mt-3 space-y-3">
            {missed.map((c) => (
              <li key={c.id} className="flex gap-3 border-t border-white/10 pt-3 text-sm leading-snug">
                <span className="text-2xl leading-none" aria-hidden="true">{c.sprite}</span>
                <div className="min-w-0">
                  <p className="font-bold">{c.diag}</p>
                  <p className="text-slate-400">“{c.complaint}”</p>
                  <p className="mt-1">
                    <span className={DEST_INFO[c.expected].color}>✓ {label(c.expected)}</span>
                    <span className="text-slate-400"> · elegiste {label(c.chosen)}</span>
                  </p>
                  <p className="text-slate-300 mt-1">{c.nota ?? DEST_INFO[c.expected].hint}</p>
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}

      {confetti.map((c, i) => (
        <span
          key={i}
          className="confetti"
          aria-hidden="true"
          style={{ left: `${c.left}%`, background: c.color, '--dx': c.dx, '--rot': c.rot, '--dur': c.dur, '--delay': c.delay }}
        />
      ))}

      <div className="space-y-3">
        <button onClick={onNext} className="btn btn-primary w-full text-lg">
          {isLast ? 'Graduación 🎓' : 'Siguiente guardia'}
        </button>
        {stars < 3 && (
          <button onClick={onRetry} className="btn btn-ghost w-full text-sm">
            {success ? 'Repetir por 3 estrellas' : 'Repetir esta guardia'}
          </button>
        )}
      </div>
    </main>
  );
}
