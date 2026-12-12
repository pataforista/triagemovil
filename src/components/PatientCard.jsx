import { useState } from 'react';
import { label } from '../game/rules';
import { parseVitals } from '../game/vitals';

const STATUS = {
  danger: 'border-uce/40 bg-uce/10 text-uce',
  warning: 'border-obs/40 bg-obs/10 text-obs',
  normal: 'border-white/10 bg-white/[0.03] text-slate-300',
};

// Botones principales. Un grupo con una sola opción activa decide al tocar; con dos abre una segunda fila.
const GROUPS = [
  { key: 'ALTA', title: 'ALTA', icon: '🏠', className: 'btn-alta', options: ['ALTA', 'CE'] },
  { key: 'OBS', title: 'OBS', icon: '👁️', className: 'btn-obs', options: ['OBS'] },
  { key: 'UCE', title: 'URGENCIAS', icon: '🚨', className: 'btn-uce', options: ['UCE', 'HOSPITAL'] },
  { key: 'REF', title: 'REFERIR', icon: '🚑', className: 'btn-ghost', options: ['REF_URG', 'REF_CE'] },
];
// Con cuatro botones, en pantallas de menos de 340 px pasan a 2×2 para que «URGENCIAS» no se recorte.
const GRID_COLS = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4 max-[339px]:grid-cols-2' };
const DEFAULT_DESTINATIONS = ['ALTA', 'OBS', 'UCE'];
// La animación de salida se elige por familia (los destinos nuevos reutilizan las existentes).
const EXIT_CLASS = { ALTA: 'ALTA', CE: 'ALTA', REF_URG: 'ALTA', REF_CE: 'ALTA', OBS: 'OBS', UCE: 'UCE', HOSPITAL: 'UCE' };

// El estilo de la tarjeta es neutro a propósito: el color nunca debe delatar la respuesta.
export default function PatientCard({ patient, onAssign, disabled, destinations = DEFAULT_DESTINATIONS }) {
  const vitals = parseVitals(patient.vitals);
  const [open, setOpen] = useState(null); // grupo con segunda fila abierta
  const out = patient.eliminated ?? []; // destinos descartados por el Módulo B
  const groups = GROUPS.map((g) => ({ ...g, options: g.options.filter((o) => destinations.includes(o)) })).filter((g) => g.options.length);
  const blocked = disabled || Boolean(patient.exiting);
  const groupOut = (g) => g.options.every((o) => out.includes(o));
  const pick = (g) => (g.options.length === 1 ? onAssign(patient, g.options[0]) : setOpen(open === g.key ? null : g.key));
  const openGroup = groups.find((g) => g.key === open);

  return (
    <article className={`panel p-4 mb-3 ${patient.exiting ? `card-exit card-exit-${EXIT_CLASS[patient.exiting]}` : 'anim-card-in'}`}>
      <header className="flex items-start gap-3">
        <div className="text-4xl leading-none" aria-hidden="true">{patient.sprite}</div>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-extrabold leading-tight">
            {patient.name} <span className="text-slate-400 font-medium text-base">· {patient.age} a</span>
          </h3>
          <p className="text-sm text-sky-100/90 italic mt-1 leading-snug">“{patient.complaint}”</p>
        </div>
      </header>

      <dl className="grid grid-cols-2 gap-2 mt-3">
        {vitals.map((v, i) => (
          <div key={i} className={`rounded-xl border px-2.5 py-2 ${STATUS[v.status]} ${v.label === 'Hallazgo' ? 'col-span-2' : ''}`}>
            <dt className="text-xs font-bold uppercase tracking-wider opacity-80">
              <span aria-hidden="true">{v.icon}</span> {v.label}
            </dt>
            <dd className="mono text-sm font-bold text-slate-50 mt-0.5 break-words">{v.value}</dd>
          </div>
        ))}
      </dl>

      {out.length > 0 && (
        <p className="mt-3 text-xs font-bold text-sky-300" role="status">
          🆘 Módulo B descartó: {out.map(label).join(' · ')}
        </p>
      )}

      <div className={`grid gap-2 mt-4 ${GRID_COLS[groups.length] ?? 'grid-cols-4'}`}>
        {groups.map((g) => (
          <button
            key={g.key}
            disabled={blocked || groupOut(g)}
            aria-expanded={g.options.length > 1 ? open === g.key : undefined}
            onClick={() => pick(g)}
            className={`btn ${g.className} px-0 text-[12px] tracking-normal leading-tight flex-col gap-0.5 disabled:opacity-40 ${groupOut(g) ? 'line-through' : ''} ${open === g.key ? 'ring-2 ring-sky-300' : ''}`}
          >
            <span aria-hidden="true">{g.icon}</span>
            {g.title}
          </button>
        ))}
      </div>

      {openGroup && (
        <div className="grid grid-cols-2 gap-2 mt-2 anim-rise" role="group" aria-label={`Opciones de ${openGroup.title}`}>
          {openGroup.options.map((o) => (
            <button
              key={o}
              disabled={blocked || out.includes(o)}
              onClick={() => { setOpen(null); onAssign(patient, o); }}
              className={`btn ${openGroup.className} px-1 text-[12px] leading-tight disabled:opacity-40 ${out.includes(o) ? 'line-through' : ''}`}
            >
              {label(o)}
            </button>
          ))}
        </div>
      )}
    </article>
  );
}
