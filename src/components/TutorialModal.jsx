import { useEffect } from 'react';
import { DEST_INFO } from '../data/destinations';
import { RULES, label } from '../game/rules';

const ORDER = ['ALTA', 'CE', 'OBS', 'UCE', 'REF_URG', 'HOSPITAL', 'REF_CE'];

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
          <p className="text-sm text-slate-300 leading-relaxed">
            Regla de oro: lo médico no psiquiátrico se <strong>refiere</strong>, aunque sea urgente. Lo psiquiátrico sin riesgo
            va a <strong>consulta externa</strong>; con riesgo, a <strong>observación</strong>. Excepción: si basta una maniobra
            básica (glucosa, tiamina, naloxona, benzodiacepinas IV), se estabiliza en URGENCIAS.
          </p>
          {ORDER.map((d) => (
            <div key={d} className="rounded-xl border border-white/10 p-3">
              <p>
                <span aria-hidden="true">{DEST_INFO[d].icon} </span>
                <strong className={DEST_INFO[d].color}>{label(d)}</strong> <span className="text-slate-300">{DEST_INFO[d].desc}</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">Ej.: {DEST_INFO[d].ex}</p>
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
            Desde la guardia {RULES.helpFromLevel}, cuando dudes, pide ayuda al Módulo B: el reloj, las llegadas y las camas
            corren al {RULES.helpSlowFactor * 100} % durante {RULES.helpSlowSeconds} s. Te da tiempo para pensar, no la respuesta.
            Ganas un uso cada {RULES.helpEvery} casos (máximo {RULES.helpMax}).
          </p>
        </section>

        <section className="mb-6">
          <h3 className="eyebrow mb-2">4 · Puntuación</h3>
          <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
            <li>Acierto: puntos del caso; +{RULES.speedBonus} si decides en menos de {RULES.speedBonusMs / 1000} s.</li>
            <li>Racha: desde el acierto {RULES.comboThreshold} seguido, +{RULES.comboBonus} por cada uno.</li>
            <li>Familia correcta, variante equivocada (p. ej. ALTA en vez de CE): mitad de puntos.</li>
            <li>Error: −{RULES.wrongPenalty}. Referir sin necesidad: −{RULES.wrongReferralPenalty}. Mandar a casa a un paciente grave: −{RULES.undertriagePenalty}.</li>
            <li>Sin cama libre: −{RULES.fullObsPenalty} (OBS) o −{RULES.fullUcePenalty} (URGENCIAS).</li>
            <li>{RULES.pityErrors} errores seguidos te regalan +{RULES.pitySeconds} s para respirar (máximo {RULES.pityMax} por guardia).</li>
            <li>Para aprobar: llegar a la meta y acertar al menos {RULES.minAccuracy * 100} % de los casos.</li>
            <li>La meta da una estrella; {RULES.starShare[1]} veces la meta, dos; {RULES.starShare[2]} veces, tres.</li>
            <li>Si repruebas, cenas galletas saladas.</li>
          </ul>
        </section>

        <p className="text-xs leading-snug text-slate-400 mb-4">
          Juego educativo. Los casos, destinos y umbrales son didácticos y no sustituyen protocolos clínicos ni el criterio médico.
        </p>

        <button onClick={onClose} className="btn btn-primary w-full">¡Entendido, doc!</button>
      </div>
    </div>
  );
}
