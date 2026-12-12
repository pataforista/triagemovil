import { useEffect } from 'react';
import { RULES, label } from '../game/rules';

const AREAS = [
  { key: 'ALTA', color: 'text-alta', desc: 'Leves o "quejosos". Se van a casa.', ex: 'Resfriado, ansiedad situacional, receta.' },
  { key: 'OBS', color: 'text-obs', desc: 'Urgencia real pero estable. Ocupa cama.', ex: 'Dolor abdominal, asma leve, intoxicación estable.' },
  { key: 'CE', color: 'text-alta', desc: 'Se va a casa estable, pero con cita de seguimiento. (Desde la guardia 3.)', ex: 'Costocondritis, parálisis del sueño, Munchausen.' },
  { key: 'UCE', color: 'text-uce', desc: 'Riesgo vital o agresividad. Ocupa cama.', ex: 'Infarto, sepsis, Glasgow bajo, psicosis agresiva.' },
  { key: 'REF_URG', color: 'text-sky-300', desc: 'Lo que el servicio no puede tratar (solo hay psiquiatría y agitación). Se refiere. (Desde la guardia 4.)', ex: 'Ictus, hemorragia subaracnoidea, meningitis, TEP.' },
  { key: 'HOSPITAL', color: 'text-uce', desc: 'Tratamiento largo, con sujeción o TEC. No ocupa cama. (Desde la guardia 5.)', ex: 'Psicosis resistente, depresión grave.' },
];

export default function TutorialModal({ onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-3"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-title"
    >
      <div
        className="panel bg-slate-950/95 w-full max-w-md max-h-[88dvh] overflow-y-auto no-scrollbar p-5 anim-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="tutorial-title" className="text-xl font-black mb-4">Manual del residente</h2>

        <section className="space-y-2 mb-5">
          <h3 className="eyebrow">1 · Destinos</h3>
          {AREAS.map((a) => (
            <div key={a.key} className="rounded-xl border border-white/10 p-3">
              <p><strong className={a.color}>{label(a.key)}</strong> <span className="text-slate-300">{a.desc}</span></p>
              <p className="text-xs text-slate-400 mt-1">Ej.: {a.ex}</p>
            </div>
          ))}
        </section>

        <section className="mb-5">
          <h3 className="eyebrow mb-2">2 · Trampas clínicas</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Desde la guardia 3 aparecen casos que parecen psiquiátricos o banales pero no lo son (y al revés).
            Lee los <strong>signos vitales</strong>: los valores en ámbar o rojo están fuera de rango.
          </p>
        </section>

        <section className="mb-5">
          <h3 className="eyebrow mb-2">3 · Módulo B (pedir ayuda)</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Desde la guardia {RULES.helpFromLevel}, cuando dudes, pide ayuda al Módulo B: descarta destinos incorrectos del
            primer paciente y el tiempo corre al {RULES.helpSlowFactor * 100} % durante {RULES.helpSlowSeconds} s.
            Ganas un uso cada {RULES.helpEvery} casos (máximo {RULES.helpMax}). Acertar con ayuda vale {RULES.helpScoreShare * 100} %
            y no da bono de rapidez, pero no rompe tu racha.
          </p>
        </section>

        <section className="mb-6">
          <h3 className="eyebrow mb-2">4 · Puntuación</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li>Acierto: puntos del caso; +{RULES.speedBonus} si decides en menos de {RULES.speedBonusMs / 1000} s.</li>
            <li>Error: −{RULES.wrongPenalty}. Mandar a casa a un paciente de URGENCIAS: −{RULES.undertriagePenalty}.</li>
            <li>Sin cama libre: −{RULES.fullObsPenalty} (OBS) o −{RULES.fullUcePenalty} (URGENCIAS).</li>
            <li>{RULES.pityErrors} errores seguidos te regalan +{RULES.pitySeconds} s para respirar.</li>
            <li>Si no llegas a la meta, cenas galletas saladas.</li>
          </ul>
        </section>

        <p className="text-[11px] leading-snug text-slate-400 mb-4">
          Juego educativo. Los casos, destinos y umbrales son didácticos y no sustituyen protocolos clínicos ni el criterio médico.
        </p>

        <button onClick={onClose} className="btn btn-primary w-full">¡Entendido, doc!</button>
      </div>
    </div>
  );
}
