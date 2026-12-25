import { useEffect, useRef, useState } from 'react';
import Avatar from './Avatar';
import Briefing from './Briefing';
import DecisionBar from './DecisionBar';
import PatientCard from './PatientCard';
import Supervisor from './Supervisor';
import SoundToggle from './SoundToggle';
import Ward from './Ward';
import { generatePatient, resetPatientHistory } from '../data/patients';
import { BED_AREAS, RULES, accuracyOf, admitToBed, chargesAfter, comboBonus, evaluateDecision, grantsPity, label, starsFor, tickBeds } from '../game/rules';
import {
  playArrival,
  playBlocked,
  playBreath,
  playCorrect,
  playCritical,
  playError,
  playGoal,
  playMonitor,
  playPop,
  playWhistle,
} from '../utils/audio';
import { vibrateError, vibratePop, vibrateSuccess } from '../utils/haptics';

const EXIT_MS = 300; // duración de la animación de salida de la tarjeta
const URGENT_SECONDS = 10;

export default function GameScreen({ level, onFinish, onExit }) {
  const [timeLeft, setTimeLeft] = useState(level.duration);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false); // false = presentación de la guardia, sin reloj
  const [waiting, setWaiting] = useState([]);
  const [activeId, setActiveId] = useState(null); // paciente elegido en la fila; si no hay, el más antiguo
  const [beds, setBeds] = useState(() => ({
    OBS: Array(level.beds).fill(null),
    UCE: Array(level.uce).fill(null),
  }));
  const [combo, setCombo] = useState(0);
  const [errorStreak, setErrorStreak] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reaction, setReaction] = useState({ id: 0, mood: 'START', speaks: true, msg: null, tone: 'info' });
  const [delta, setDelta] = useState(null); // { id, value } puntos flotantes
  const [celebrated, setCelebrated] = useState(false); // el aviso de meta suena una sola vez
  // Módulo B: usos disponibles, casos atendidos y segundos de tiempo lento que quedan.
  const hasHelp = level.id >= RULES.helpFromLevel;
  const [decided, setDecided] = useState(0);
  const [hits, setHits] = useState(0);
  const [charges, setCharges] = useState(hasHelp ? 1 : 0);
  const [slowLeft, setSlowLeft] = useState(0);
  const slowRef = useRef(false);
  const skipTick = useRef(false);
  const skipArrival = useRef(false);

  const over = timeLeft <= 0;
  const running = started && !paused && !over;
  const urgent = running && timeLeft <= URGENT_SECONDS;
  // Pacientes que siguen en espera (sin contar las tarjetas que están saliendo).
  const queue = waiting.filter((p) => !p.exiting);
  const leaving = waiting.find((p) => p.exiting);
  const active = leaving ?? queue.find((p) => p.id === activeId) ?? queue[0] ?? null;
  const seenAt = useRef(0); // cuándo quedó enfrente el paciente actual (para el bono de rapidez)
  const activeKey = active?.id;
  useEffect(() => {
    seenAt.current = Date.now();
  }, [activeKey]);
  const log = useRef([]); // decisiones de la guardia, para el repaso del reporte
  const bestCombo = useRef(0);
  const pityGiven = useRef(0); // regalos de tiempo ya dados
  const queueSize = useRef(queue.length);
  useEffect(() => {
    queueSize.current = queue.length;
  });

  // Reloj: 1 tick por segundo para la guardia y las camas.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (slowRef.current) { // tiempo lento: solo la mitad de los ticks avanzan reloj y camas
        skipTick.current = !skipTick.current;
        if (skipTick.current) return;
      }
      setTimeLeft((t) => Math.max(0, t - 1));
      setBeds((b) => ({ OBS: tickBeds(b.OBS), UCE: tickBeds(b.UCE) }));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  // Pitido de monitor: tenue cada 2 s; agudo cada segundo en los últimos 10 s.
  useEffect(() => {
    if (!running) return;
    if (timeLeft <= URGENT_SECONDS) playMonitor(true);
    else if (timeLeft % 2 === 0) playMonitor(false);
  }, [timeLeft, running]);

  // Llegada de pacientes.
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (slowRef.current) { // tiempo lento: llega la mitad de los pacientes
        skipArrival.current = !skipArrival.current;
        if (skipArrival.current) return;
      }
      if (queueSize.current >= RULES.maxWaiting) return;
      const patient = generatePatient(level.id);
      queueSize.current += 1;
      playArrival();
      setWaiting((w) => [...w, patient]);
    }, level.spawnRate);
    return () => clearInterval(id);
  }, [running, level.id, level.spawnRate]);

  // Sala vacía: el siguiente llega enseguida. Así el ritmo lo pone el jugador y no hay tiempos muertos.
  const empty = waiting.length === 0;
  useEffect(() => {
    if (!running || !empty) return;
    const id = setTimeout(() => {
      const patient = generatePatient(level.id);
      queueSize.current += 1;
      playArrival();
      setWaiting((w) => [...w, patient]);
    }, RULES.refillMs);
    return () => clearTimeout(id);
  }, [running, empty, level.id]);

  // Tiempo lento del Módulo B: la bandera para los intervalos y la cuenta atrás de sus segundos.
  const slowing = slowLeft > 0;
  useEffect(() => {
    slowRef.current = slowing;
  }, [slowing]);
  useEffect(() => {
    if (!running || !slowing) return;
    const id = setInterval(() => setSlowLeft((n) => Math.max(0, n - 1)), 1000);
    return () => clearInterval(id);
  }, [running, slowing]);

  // Fin de la guardia: silbato y aviso al padre una sola vez (con una pausa breve para el efecto).
  const finished = useRef(false);
  useEffect(() => {
    if (!over || finished.current) return;
    finished.current = true;
    playWhistle();
    const t = setTimeout(() => onFinish({ score, log: log.current, bestCombo: bestCombo.current }), 700);
    return () => clearTimeout(t);
  }, [over, score, onFinish]);

  // Pausa automática si el usuario cambia de app o bloquea el teléfono.
  useEffect(() => {
    const onHide = () => document.hidden && setPaused(true);
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  }, []);

  const handleAssign = (patient, decision) => {
    if (!running || !patient || leaving) return;

    setActiveId(null);
    // La tarjeta se marca como "saliendo" para animarla y se retira al terminar.
    setWaiting((w) => w.map((p) => (p.id === patient.id ? { ...p, exiting: decision } : p)));
    setTimeout(() => setWaiting((w) => w.filter((p) => p.id !== patient.id)), EXIT_MS);

    const r = evaluateDecision({ ...patient, spawnTime: seenAt.current }, decision);
    let points = r.points;
    let nextCombo = 0;
    const messages = [];
    let mood = 'GOOD';
    let speaks = false; // Jaspers habla poco: cada 3 de racha, error crítico o tercer error seguido

    if (r.partial) {
      // Casi acierto: puntos parciales, la racha y el contador de errores se quedan como están.
      nextCombo = combo;
      playPop();
      vibratePop();
      messages.push(`Casi: era ${label(r.expected)} (+${r.points})`);
    } else if (r.correct) {
      nextCombo = combo + 1;
      playCorrect(nextCombo);
      vibratePop();
      setErrorStreak(0);
      points += comboBonus(nextCombo);
      bestCombo.current = Math.max(bestCombo.current, nextCombo);
      if (nextCombo >= RULES.comboThreshold) mood = 'COMBO';
      speaks = nextCombo % RULES.comboThreshold === 0;
      messages.push(`${mood === 'COMBO' ? `Racha x${nextCombo}` : 'Acierto'} +${points}${r.fast ? ' ⚡' : ''}`);
    } else {
      (r.undertriage ? playCritical : playError)();
      vibrateError();
      messages.push(`Era ${label(r.expected)}: ${patient.diag}`);
      mood = 'BAD';
      speaks = r.undertriage;
      const streak = errorStreak + 1;
      if (grantsPity(streak, pityGiven.current)) {
        pityGiven.current += 1;
        setTimeLeft((t) => t + RULES.pitySeconds);
        setTimeout(playBreath, 350);
        messages.push(`+${RULES.pitySeconds} s para respirar`);
        setErrorStreak(0);
      } else {
        setErrorStreak(streak);
      }
    }

    if (BED_AREAS.includes(decision)) {
      const next = admitToBed(beds[decision], patient, decision);
      if (next) {
        setBeds((b) => ({ ...b, [decision]: next }));
      } else {
        const penalty = decision === 'OBS' ? RULES.fullObsPenalty : RULES.fullUcePenalty;
        points -= penalty;
        nextCombo = 0;
        setTimeout(playBlocked, 120);
        messages.push(`${label(decision)} llena (−${penalty})`);
      }
    }

    log.current.push({
      id: patient.id, diag: patient.diag, sprite: patient.sprite, complaint: patient.complaint, nota: patient.nota,
      chosen: decision, expected: r.expected, result: r.correct ? 'ok' : r.partial ? 'partial' : 'bad',
    });

    const nd = decided + 1;
    const nh = hits + (r.correct ? 1 : 0);
    setDecided(nd);
    setHits(nh);
    if (hasHelp && chargesAfter(nd, charges) > charges) messages.push('+1 🆘');
    if (hasHelp) setCharges((c) => chargesAfter(nd, c));

    const newScore = score + points;
    if (!celebrated && starsFor(newScore, level.goal, accuracyOf(nh, nd)) > 0) {
      setCelebrated(true);
      vibrateSuccess();
      setTimeout(playGoal, 250);
      messages.unshift('¡Meta alcanzada! 🍽️');
    }

    setScore(newScore);
    setDelta({ id: Date.now(), value: points });
    setCombo(nextCombo);
    setReaction((s) => ({ id: s.id + 1, mood, speaks, msg: messages.join(' · '), tone: mood === 'BAD' ? 'bad' : 'ok' }));
  };

  // Módulo B: solo enlentece el tiempo (reloj, llegadas y camas); no toca al paciente ni da pistas.
  const canHelp = running && charges > 0 && !slowing;
  const askHelp = () => {
    if (!canHelp) return;
    setCharges((c) => c - 1);
    setSlowLeft(RULES.helpSlowSeconds);
    playBreath();
  };

  const togglePause = () => {
    playPop();
    setPaused((p) => !p);
  };

  if (!started) {
    return <Briefing level={level} onStart={() => { playPop(); resetPatientHistory(); setStarted(true); }} />;
  }

  const full = BED_AREAS.filter((a) => beds[a].length > 0 && !beds[a].includes(null));
  const others = queue.filter((p) => p !== active);
  const accuracy = accuracyOf(hits, decided);
  const goalReached = starsFor(score, level.goal, accuracy) > 0;
  const lowAccuracy = score >= level.goal && !goalReached; // tiene los puntos, le falta precisión
  const progress = Math.max(0, Math.min((score / level.goal) * 100, 100));
  const [levelTag, levelTitle] = level.name.split(': ');

  return (
    <div className={`flex-1 flex flex-col min-h-0 relative ${slowing ? 'ring-2 ring-inset ring-sky-400/40' : ''}`}>
      {/* La cabecera tiembla en cada error (se remonta con otra key; no tiene estado propio). */}
      <header
        key={reaction.mood === 'BAD' ? `hdr-${reaction.id}` : 'hdr'}
        className={`px-4 pt-3 pb-3 border-b border-white/5 bg-slate-950/70 backdrop-blur-md z-20 ${reaction.mood === 'BAD' ? 'anim-shake' : ''}`}
      >
        <div className="flex items-center gap-2">
          <button onClick={togglePause} className="btn btn-ghost w-11 min-h-[44px] px-0" aria-label={paused ? 'Reanudar' : 'Pausar'}>
            {paused ? '▶' : '❚❚'}
          </button>
          <div className="min-w-0 flex-1">
            <p className="eyebrow">{levelTag}</p>
            <h1 className="font-extrabold leading-tight truncate">{levelTitle}</h1>
          </div>
          <div
            key={urgent ? `t-${timeLeft}` : "t"}
            className={`mono text-2xl font-bold tabular-nums ${urgent ? 'text-uce anim-bump' : 'text-slate-100'}`}
          >
            {timeLeft}s
          </div>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={score} aria-valuemax={level.goal}>
            <div
              className={`h-full transition-[width] duration-500 ease-out ${goalReached ? 'bar-goal' : 'bg-gradient-to-r from-sky-500 to-alta'}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="relative mono text-sm font-bold tabular-nums">
            <span key={`score-${score}`} className={score ? 'anim-bump' : ''}>${score}</span>
            <span className="text-slate-400">/{level.goal}</span>
            {delta && (
              <span key={`delta-${delta.id}`} className={`float-points text-sm ${delta.value >= 0 ? 'text-alta' : 'text-uce'}`}>
                {delta.value >= 0 ? `+${delta.value}` : delta.value}
              </span>
            )}
          </span>
          {lowAccuracy && (
            <span className="text-xs font-bold text-uce whitespace-nowrap">{Math.floor(accuracy * 100)} % aciertos</span>
          )}
          {combo > 1 && (
            <span key={`combo-${combo}`} className="text-sm font-black text-orange-400 anim-pop">🔥x{combo}</span>
          )}
        </div>
      </header>

      {reaction.id > 0 && (
        <div key={`flash-${reaction.id}`} className={`screen-flash ${reaction.mood === 'BAD' ? 'screen-flash-bad' : 'screen-flash-ok'}`} />
      )}
      {urgent && <div className="urgent-vignette" />}

      <div className="px-4 pt-2">
        <Supervisor key={`sup-${reaction.id}`} {...reaction} />
      </div>

      <main className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar px-4 pt-1 pb-2">
        {active ? (
          <PatientCard key={active.id} patient={active} />
        ) : (
          <p className="text-center text-slate-400 py-16 anim-rise">Sala vacía. Disfruta el silencio… dura poco.</p>
        )}
      </main>

      <footer className="px-3 max-[339px]:px-2 pt-2 pb-3 space-y-2 border-t border-white/5 bg-slate-950/80">
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0 flex gap-1 overflow-x-auto no-scrollbar" role="group" aria-label={`Sala de espera: ${others.length}`}>
            {others.length === 0 && <span className="text-xs text-slate-400 h-11 flex items-center">Nadie más en espera</span>}
            {others.map((p) => (
              <button
                key={p.id}
                disabled={!running || Boolean(leaving)}
                onClick={() => { playPop(); setActiveId(p.id); }}
                className="w-11 h-11 shrink-0 rounded-xl border border-white/10 bg-slate-700/30 overflow-hidden flex items-end justify-center anim-pop"
                aria-label={`Atender a ${p.name}, ${p.age} años`}
              >
                <Avatar look={p.look} className="w-10 h-10 block" />
              </button>
            ))}
          </div>
          {hasHelp && (
            <button
              onClick={askHelp}
              disabled={!canHelp}
              className={`btn btn-ghost shrink-0 min-h-[44px] px-3 text-sm ${canHelp || slowing ? '' : 'opacity-40'}`}
              aria-label={slowing ? `Tiempo lento: ${slowLeft} s` : `Módulo B, tiempo lento: ${charges} ${charges === 1 ? 'uso' : 'usos'}`}
            >
              {slowing ? `🐢 ${slowLeft} s` : `🆘 ×${charges}`}
            </button>
          )}
        </div>
        <div className="flex gap-3">
          {BED_AREAS.filter((a) => beds[a].length > 0).map((a) => <Ward key={a} area={a} beds={beds[a]} />)}
        </div>
        <DecisionBar
          key={`dec-${active?.id}`}
          destinations={level.destinations}
          full={full}
          disabled={!running || !active || Boolean(leaving)}
          onDecide={(d) => handleAssign(active, d)}
        />
      </footer>

      {paused && (
        <div className="absolute inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center gap-4 px-8 anim-rise">
          <h2 className="text-3xl font-black tracking-widest">EN PAUSA</h2>
          <p className="text-slate-400 text-sm">La sala de espera también se detuvo.</p>
          <button onClick={togglePause} className="btn btn-primary w-full max-w-xs">Reanudar guardia</button>
          <SoundToggle />
          <button onClick={onExit} className="btn btn-ghost w-full max-w-xs text-sm">Salir al menú (se pierde esta guardia)</button>
        </div>
      )}
    </div>
  );
}
