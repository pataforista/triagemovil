import { useEffect, useState } from 'react';

// Dr. Jaspers, el adscrito sarcástico. Reacciona a cada decisión del jugador.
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

const FACES = { START: '👨‍⚕️', GOOD: '👨‍⚕️', COMBO: '😎', BAD: '😡' };
const TONE = { START: 'border-l-sky-400', GOOD: 'border-l-alta', COMBO: 'border-l-alta', BAD: 'border-l-uce' };

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/** Se muestra en la cabecera (entre pausa y reloj): nunca sobre la tarjeta del paciente ni sobre sus botones.
 * El padre lo monta con `key` distinta en cada evento, así cada reacción reinicia el componente. */
export default function Supervisor({ mood }) {
  const [quote] = useState(() => pick(QUOTES[mood] ?? QUOTES.START));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 3800);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`pointer-events-none absolute top-1.5 left-[4.25rem] right-[5.5rem] z-30 ${mood === 'BAD' ? 'anim-shake' : 'anim-rise'}`}
      role="status"
    >
      <p className={`panel bg-slate-950/95 border-l-4 ${TONE[mood]} rounded-xl px-2.5 py-1.5 text-xs leading-snug text-slate-200 flex items-center gap-2`}>
        <span className="text-xl leading-none" aria-hidden="true">{FACES[mood]}</span>
        <span>
          <span className="font-black uppercase tracking-wider text-slate-400">Dr. Jaspers · </span>
          {quote}
        </span>
      </p>
    </div>
  );
}
