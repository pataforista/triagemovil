# Triage Tycoon: Resident Life

Juego móvil (PWA) de triage en urgencias para residentes: decide el destino de cada paciente (**ALTA**,
**ALTA a CE**, **OBS**, **URGENCIAS**, **HOSPITAL** o **REFERIR**) leyendo su queja y sus signos vitales, sobrevive 8 guardias y gánate la cena.

React + Vite + Tailwind. Sin backend.

```bash
npm ci
npm run dev      # desarrollo
npm test         # pruebas de la lógica
npm run build    # producción en dist/
```

**Documentación completa: [`docs/ROADMAP.md`](docs/ROADMAP.md)**: arquitectura, reglas del juego,
cómo agregar casos y niveles, diseño, despliegue, pendientes y bitácora de cambios.
Todo cambio a la app debe actualizar ese archivo (lo verifica la CI).
