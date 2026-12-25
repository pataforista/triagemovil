import { useState } from 'react';
import { Jaspers } from './Avatar';

// Dr. Jaspers, el adscrito sarcástico. Gesticula en cada decisión; solo habla en momentos clave.
const QUOTES = {
  START: [
    '¿Ya terminaste tu café? Los pacientes no se curan solos.',
    'Mira, un residente nuevo. A ver cuánto duras.',
    'La medicina es simple: entra aire, sale aire. No lo arruines.',
  ],
  GOOD: ['No estuvo mal. Para ser tú.', 'Aceptable. Siguiente.', '¿Por fin leíste un libro?', 'Mmm. ¿Suerte de principiante?'],
  BAD: [
    '¿Intentas reducir la población mundial?',
    'Eso fue vergonzoso. Incluso para un R1.',
    'Mis plantas tienen mejor criterio clínico.',
    '¿Tu título venía en una caja de cereal?',
  ],
  COMBO: ['Estás en racha. No te emociones.', 'Vaya, parece que sabes lo que haces.', 'Casi pareces un doctor de verdad.'],
};

const TONE = { ok: 'text-alta', bad: 'text-uce', info: 'text-sky-300' };
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Franja única de retroalimentación: la cara de Jaspers, el resultado y, solo a veces, un comentario.
 * Tiene alto fijo y vive fuera de la tarjeta: nada tapa al paciente ni mueve los botones.
 * El padre lo monta con `key` distinta en cada evento, así cada reacción reinicia el componente. */
export default function Supervisor({ mood, speaks, msg, tone }) {
  const [quote] = useState(() => (speaks ? pick(QUOTES[mood] ?? QUOTES.START) : null));

  return (
    <div className={`flex items-center gap-2 h-14 ${mood === 'BAD' ? 'anim-shake' : ''}`} role="status">
      <span key={mood} className="anim-pop shrink-0"><Jaspers mood={mood} className="w-12 h-12 block" /></span>
      <div className="min-w-0 text-sm leading-tight">
        {msg && <p className={`font-bold ${quote ? 'line-clamp-1' : 'line-clamp-2'} ${TONE[tone]}`}>{msg}</p>}
        {quote && <p className="text-slate-300 line-clamp-2">«{quote}»</p>}
      </div>
    </div>
  );
}
