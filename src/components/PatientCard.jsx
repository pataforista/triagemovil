import Avatar from './Avatar';
import { parseVitals } from '../game/vitals';

const STATUS = {
  danger: 'border-uce/40 bg-uce/10 text-uce',
  warning: 'border-obs/40 bg-obs/10 text-obs',
  normal: 'border-white/10 bg-white/[0.03] text-slate-300',
};
// La animación de salida se elige por familia (los destinos nuevos reutilizan las existentes).
const EXIT_CLASS = { ALTA: 'ALTA', CE: 'ALTA', REF_URG: 'ALTA', REF_CE: 'ALTA', OBS: 'OBS', UCE: 'UCE', HOSPITAL: 'UCE' };

// El estilo de la tarjeta es neutro a propósito: ni el color ni el retrato deben delatar la respuesta.
export default function PatientCard({ patient }) {
  const all = parseVitals(patient.vitals);
  const vitals = all.filter((v) => v.label !== 'Hallazgo');
  const findings = all.filter((v) => v.label === 'Hallazgo');

  return (
    <article className={`panel p-4 ${patient.exiting ? `card-exit card-exit-${EXIT_CLASS[patient.exiting]}` : 'anim-card-in'}`}>
      <header className="flex items-center gap-3">
        <div className="shrink-0 rounded-2xl bg-slate-700/40 overflow-hidden">
          <Avatar look={patient.look} className="w-20 h-20 block" />
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-extrabold leading-tight">
            {patient.name} <span className="text-slate-400 font-medium">· {patient.age} años</span>
          </h2>
          <p className="text-[17px] text-slate-50 mt-1 leading-snug">“{patient.complaint}”</p>
        </div>
      </header>

      {vitals.length > 0 && (
        <dl className="grid grid-cols-3 gap-2 mt-3">
          {vitals.map((v, i) => (
            <div key={i} className={`rounded-xl border px-2 py-1.5 ${STATUS[v.status]}`}>
              <dt className="text-xs font-bold opacity-80 whitespace-nowrap">
                <span aria-hidden="true">{v.icon}</span> {v.label}
              </dt>
              <dd className="mono text-sm font-bold text-slate-50 leading-tight break-words">
                {v.value}
                {v.note && <span className="block text-xs font-medium text-slate-300">{v.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {findings.length > 0 && (
        <ul className="mt-3 space-y-1 text-[15px] leading-snug text-slate-200" aria-label="Hallazgos">
          {findings.map((f, i) => (
            <li key={i} className="flex gap-2"><span className="text-slate-500" aria-hidden="true">•</span>{f.value}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
