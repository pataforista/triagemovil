import Avatar from './Avatar';
import { label } from '../game/rules';

const THEME = {
  OBS: { text: 'text-obs', bar: 'bg-obs', fill: 'border-obs/60 bg-obs/10' },
  UCE: { text: 'text-uce', bar: 'bg-uce', fill: 'border-uce/60 bg-uce/10' },
};

/** Camas de un área (OBS o UCE): cada ocupada muestra al paciente y cuánto le queda. */
export default function Ward({ area, beds }) {
  const t = THEME[area];
  const used = beds.filter(Boolean).length;

  return (
    <section className="flex-1 min-w-0" aria-label={`Camas ${label(area)}: ${used} de ${beds.length} ocupadas`}>
      <p className={`text-xs font-bold mb-1 ${t.text}`}>
        {label(area)} <span className="mono text-slate-400 font-medium">{used}/{beds.length}</span>
      </p>
      <div className="flex flex-wrap gap-1 [@media(max-height:600px)]:hidden">
        {beds.map((b, i) => (
          <div key={i} className={`relative w-9 h-8 [@media(max-height:660px)]:h-6 rounded-lg border flex items-end justify-center overflow-hidden ${b ? t.fill : 'border-dashed border-white/15'}`}>
            {b ? (
              <>
                <span key={b.id} className="anim-pop"><Avatar look={b.look} className="w-7 h-7 [@media(max-height:660px)]:w-6 [@media(max-height:660px)]:h-6 block" /></span>
                <span
                  className={`absolute bottom-0 left-0 h-1 ${t.bar} transition-[width] duration-1000 ease-linear`}
                  style={{ width: `${(b.timeLeft / b.maxTime) * 100}%` }}
                />
              </>
            ) : (
              <span className="text-xs opacity-30 self-center" aria-hidden="true">🛏️</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
