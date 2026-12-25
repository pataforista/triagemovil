import { useState } from 'react';
import { DEST_INFO, GROUPS } from '../data/destinations';

const COLS = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' };

/** Botones de destino, siempre en el mismo lugar (zona del pulgar). `full` = áreas sin cama libre.
 * El padre lo monta con `key` por paciente: la segunda fila se cierra al cambiar de paciente. */
export default function DecisionBar({ destinations, full, disabled, onDecide }) {
  const [open, setOpen] = useState(null);
  const groups = GROUPS.map((g) => ({ ...g, options: g.options.filter((o) => destinations.includes(o)) })).filter((g) => g.options.length);
  const group = groups.find((g) => g.key === open);
  const base = 'btn w-full px-0 max-[339px]:tracking-tighter min-h-[60px] text-[12px] tracking-normal leading-tight flex-col gap-0.5 disabled:opacity-40';

  if (group) {
    return (
      <div className="grid grid-cols-[48px_1fr_1fr] gap-2" role="group" aria-label={`Opciones de ${group.title}`}>
        <button onClick={() => setOpen(null)} className="btn btn-ghost px-0 min-h-[60px] text-lg" aria-label="Volver a los destinos">←</button>
        {group.options.map((o) => (
          <button key={o} disabled={disabled} onClick={() => onDecide(o)} className={`${base} text-[13px] ${group.className}`}>
            <span className="text-lg leading-none" aria-hidden="true">{DEST_INFO[o].icon}</span>
            {DEST_INFO[o].short}
            {full.includes(o) && <span className="text-xs font-medium">sin camas</span>}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`grid gap-2 max-[339px]:gap-1 ${COLS[groups.length] ?? 'grid-cols-1'}`}>
      {groups.map((g) => {
        const direct = g.options.length === 1;
        return (
          <button
            key={g.key}
            disabled={disabled}
            aria-expanded={direct ? undefined : false}
            onClick={() => (direct ? onDecide(g.options[0]) : setOpen(g.key))}
            className={`${base} ${g.className}`}
          >
            <span className="text-lg leading-none" aria-hidden="true">{g.icon}</span>
            {g.title}
            {direct && full.includes(g.options[0]) && <span className="text-xs font-medium">sin camas</span>}
          </button>
        );
      })}
    </div>
  );
}
