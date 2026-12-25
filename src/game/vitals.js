// Convierte el texto de signos vitales ("FC 120 | TA 80/50 | Sat 88%") en tarjetas
// con estado normal / warning / danger. Los umbrales son didácticos, no protocolos clínicos.

const num = (s) => {
  const m = s.match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : null;
};

const grade = (v, danger, warning) => (danger(v) ? 'danger' : warning(v) ? 'warning' : 'normal');

const PARSERS = [
  {
    test: (l) => /\bfc\b/.test(l) || /bradicardia|pulso|fa con rvr/.test(l),
    label: 'FC', icon: '🫀',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: raw, status: /inestable|rvr/i.test(raw) ? 'danger' : 'normal' };
      return { value: `${v} lpm`, status: grade(v, (x) => x >= 120 || x < 50, (x) => x >= 100 || x < 60) };
    },
  },
  {
    test: (l) => /\bsat\b|spo2|cianosis/.test(l),
    label: 'SpO₂', icon: '💨',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: raw, status: 'normal' };
      return { value: `${v}%`, status: grade(v, (x) => x < 90, (x) => x < 95) };
    },
  },
  {
    test: (l) => /\bta\b/.test(l) || /hipotensión|tensión/.test(l),
    label: 'TA', icon: '🩸',
    read: (raw) => {
      const m = raw.match(/(\d+)\/(\d+)/);
      if (m) {
        const [sys, dia] = [+m[1], +m[2]];
        return { value: `${m[1]}/${m[2]}`, status: grade(sys, (x) => x >= 180 || x < 90 || dia >= 120, (x) => x > 135 || x < 100) };
      }
      return /hipotensión/i.test(raw) ? { value: 'Hipotensión', status: 'danger' } : { value: raw, status: 'normal' };
    },
  },
  {
    test: (l) => /temp|fiebre|afebril|hipotermia/.test(l),
    label: 'Temp', icon: '🌡️',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: /afebril/i.test(raw) ? 'Afebril' : raw, status: /fiebre/i.test(raw) ? 'warning' : 'normal' };
      return { value: `${v} °C`, status: grade(v, (x) => x >= 38.5 || x < 35, (x) => x >= 37.5 || x < 36) };
    },
  },
  {
    test: (l) => /\bfr(?=\s|$)/.test(l) || /taquipnea|respiratoria/.test(l),
    label: 'FR', icon: '🫁',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: raw, status: 'warning' };
      return { value: `${v} rpm`, status: grade(v, (x) => x < 8 || x > 30, (x) => x < 12 || x > 24) };
    },
  },
  {
    test: (l) => /glu/.test(l),
    label: 'Glucosa', icon: '🍬',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: raw, status: 'normal' };
      return { value: `${v} mg/dL`, status: grade(v, (x) => x < 60 || x > 250, (x) => x < 75 || x > 140) };
    },
  },
  {
    test: (l) => /glasgow/.test(l),
    label: 'Glasgow', icon: '🧠',
    read: (raw) => {
      const v = num(raw);
      if (v === null) return { value: raw, status: 'normal' };
      return { value: `${v}/15`, status: grade(v, (x) => x <= 12, (x) => x <= 14) };
    },
  },
];

// Matiz que acompaña a la cifra y cambia su lectura: «(falsa)», «en crisis», «en reposo»…
const QUALIFIER = /\(([^)]+)\)|\b(en (?:crisis|exposición|reposo)|al pensar|por ansiedad|basal)\b/i;
const qualifier = (raw) => {
  const m = raw.match(QUALIFIER);
  return m ? (m[1] ?? m[2]).toLowerCase() : null;
};

export function parseVitals(text) {
  if (!text) return [];
  return text.split('|').map((part) => {
    const raw = part.trim();
    const lower = raw.toLowerCase();
    const parser = PARSERS.find((p) => p.test(lower));
    if (!parser) return { label: 'Hallazgo', icon: '📋', value: raw, status: 'normal' };
    return { label: parser.label, icon: parser.icon, note: qualifier(raw), ...parser.read(raw) };
  });
}
