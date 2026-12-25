// Sprites de personas en SVG: el paciente y el Dr. Jaspers. Sin archivos externos (funcionan sin conexión).
const INK = '#1e1b2e';
const stroke = { fill: 'none', stroke: INK, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };

const BACK_HAIR = {
  long: 'M15 30C13 13 22 6 32 6s19 7 17 24l2 22c-8 4-30 4-38 0Z',
  bob: 'M14 30C13 13 22 6 32 6s19 7 18 24v12c-6 3-30 3-36 0Z',
};
const FRONT_HAIR = {
  long: 'M17 30C15 13 23 8 32 8s17 5 15 22c-2-7-6-11-13-13-4 5-13 6-17 13Z',
  bob: 'M17 29C15 13 23 8 32 8s17 5 15 21c-1-4-2-8-4-10-7 3-16 3-22 0-2 2-3 6-4 10Z',
  bun: 'M17 27C15 13 23 9 32 9s17 4 15 18c-3-7-8-10-15-10s-12 3-15 10Z',
  short: 'M17 28C14 12 23 8 33 8s17 6 14 20c-2-5-4-8-8-8-8 1-14-2-18 1-2 1-3 4-4 7Z',
  side: 'M17 28C13 14 22 7 34 8c11 0 16 8 13 20-1-6-4-9-8-11-6 4-15 4-19 5-2 1-2 3-3 6Z',
};
const CURLS = [[18, 20], [22, 13], [29, 9.5], [36, 9.5], [42.5, 13], [46, 20]];

function Face({ mood }) {
  const shut = mood === 'tired';
  const wide = mood === 'shout';
  return (
    <>
      {mood === 'worried' && <path {...stroke} d="M22 26l5-2M42 26l-5-2" />}
      {mood === 'shout' && <path {...stroke} d="M22 23l5 2.5M42 23l-5 2.5" />}
      {(mood === 'calm' || mood === 'absent') && <path {...stroke} d="M22.5 25h5M36.5 25h5" />}
      {mood === 'tired' && <path {...stroke} strokeWidth="1.2" opacity=".5" d="M23 33.500q2.5 1.5 4.5 0M36.5 33.500q2.5 1.5 4.5 0" />}
      {shut ? (
        <path {...stroke} d="M22.5 30h5M36.5 30h5" />
      ) : mood === 'absent' ? (
        <g fill="#fff" stroke={INK} strokeWidth="1.2">
          <circle cx="25" cy="30" r="2.8" /><circle cx="39" cy="30" r="2.8" />
          <circle cx="25" cy="30" r=".7" /><circle cx="39" cy="30" r=".7" />
        </g>
      ) : (
        <g className="avatar-eyes" fill={INK}>
          <circle cx="25" cy="30" r={wide ? 2.5 : 2} /><circle cx="39" cy="30" r={wide ? 2.5 : 2} />
        </g>
      )}
      {mood === 'calm' && <path {...stroke} d="M28.5 39h7" />}
      {mood === 'worried' && <path {...stroke} d="M28 40q4-3.5 8 0" />}
      {mood === 'tired' && <path {...stroke} d="M29 40q3-1.5 6 0" />}
      {mood === 'shout' && <ellipse cx="32" cy="39.5" rx="4" ry="3.5" fill="#5b1a2b" />}
      {mood === 'absent' && <ellipse cx="32" cy="39.5" rx="1.8" ry="1.5" fill="#5b1a2b" />}
    </>
  );
}

export default function Avatar({ look, className = 'w-16 h-16' }) {
  const { skin, shade, hair, style, shirt, glasses, beard, old, mood } = look;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" data-sprite="patient">
      {BACK_HAIR[style] && <path d={BACK_HAIR[style]} fill={hair} />}
      {style === 'bun' && <circle cx="32" cy="7" r="6" fill={hair} />}
      <path d="M7 64c0-13 11-17 25-17s25 4 25 17Z" fill={shirt} />
      <path d="M27 40h10v8q-5 5-10 0Z" fill={shade} />
      <circle cx="17.5" cy="31" r="3.5" fill={shade} /><circle cx="46.5" cy="31" r="3.5" fill={shade} />
      <rect x="18" y="13" width="28" height="32" rx="13" fill={skin} />
      {beard && <path d="M18 32c1 4 3 3 7 3 4-2 10-2 14 0 4 0 6 1 7-3 1 10-6 15-14 15s-15-5-14-15Z" fill={hair} opacity=".85" />}
      {FRONT_HAIR[style] && <path d={FRONT_HAIR[style]} fill={hair} />}
      {style === 'curly' && CURLS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="5.5" fill={hair} />)}
      {style === 'bald' && <path d="M17 31c-2-5-1-9 1-11l2 6ZM47 31c2-5 1-9-1-11l-2 6Z" fill={hair} />}
      {old && <path {...stroke} strokeWidth="1" stroke={shade} d="M27 21.500h10M20.5 33l2-1M43.5 33l-2-1" />}
      <path d="M32 31v4.500h-2" {...stroke} stroke={shade} />
      {beard && <ellipse cx="32" cy="39.5" rx="5.5" ry="4" fill={skin} />}
      <Face mood={mood} />
      {glasses && <path {...stroke} strokeWidth="1.4" stroke="#475569" d="M20.5 27h9v6h-9ZM34.5 27h9v6h-9ZM29.5 29h5" />}
    </svg>
  );
}

/** Dr. Jaspers. `mood`: START | GOOD | COMBO | BAD. */
export function Jaspers({ mood = 'START', className = 'w-12 h-12' }) {
  const bad = mood === 'BAD';
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" data-sprite="jaspers">
      <path d="M6 64c0-13 11-17 26-17s26 4 26 17Z" fill="#f1f5f9" />
      <path d="M25 47l7 12 7-12Z" fill="#475569" /><path d="M30.5 50h3l1.5 9-3 4-3-4Z" fill="#38bdf8" />
      <path d="M27 40h10v8q-5 5-10 0Z" fill="#cf9c78" />
      <circle cx="17.5" cy="31" r="3.5" fill="#cf9c78" /><circle cx="46.5" cy="31" r="3.5" fill="#cf9c78" />
      <rect x="18" y="12" width="28" height="33" rx="13" fill={bad ? '#ef9a86' : '#ecc09c'} />
      <path d="M18 32c-5-3-5-11-1-13 0-4 4-5 5-3-2 5-3 9-4 16ZM46 32c5-3 5-11 1-13 0-4-4-5-5-3 2 5 3 9 4 16Z" fill="#cbd5e1" />
      <path d="M24 38.500c2-3 6-3 8-1 2-2 6-2 8 1-3 1.5-6 1.5-8 0-2 1.5-5 1.5-8 0Z" fill="#cbd5e1" />
      {mood === 'COMBO' ? (
        <path d="M19 26h26v3c0 6-10 6-11.5 0h-3C29 35 19 35 19 29Z" fill={INK} />
      ) : (
        <>
          <g fill={INK}><circle cx="25" cy="30" r="1.8" /><circle cx="39" cy="30" r="1.8" /></g>
          <g {...stroke} strokeWidth="1.3" stroke="#475569"><circle cx="25" cy="30" r="4.8" /><circle cx="39" cy="30" r="4.8" /><path d="M29.8 30h4.4" /></g>
          <path {...stroke} strokeWidth="2.2" stroke="#94a3b8" d={bad ? 'M20 21l8 3.500M44 21l-8 3.5' : mood === 'GOOD' ? 'M20.5 23h7.500M36 20.500q4-2 8 .5' : 'M20.5 23h7.500M36 23h7.5'} />
        </>
      )}
      {bad ? <ellipse cx="32" cy="42" rx="3" ry="1.5" fill="#5b1a2b" /> : <path {...stroke} strokeWidth="1.5" d={mood === 'START' ? 'M29.5 42h5' : 'M29 41.500q3 2 6 0'} />}
    </svg>
  );
}
