// Guardias del juego. `duration` en segundos, `spawnRate` en ms entre pacientes,
// `destinations` = botones disponibles y destinos que el generador puede producir (se desbloquean por guardia).
// `beds` = camas de OBS, `uce` = camas de UCE, `goal` = puntaje para aprobar.
export const LEVELS = [
  {
    id: 1,
    destinations: ["ALTA", "OBS"],
    name: "Guardia 1: El Taco de Tripa y la NOC",
    duration: 75,
    spawnRate: 4200,
    beds: 3,
    uce: 0,
    goal: 400,
    meal: "🌮 Tres tacos de canasta de frijol (sudados)",
    premio: "🎁 Un bote de pomada de la campana + un vale para un café de olla"
  },
  {
    id: 2,
    destinations: ["ALTA", "OBS", "UCE"],
    name: "Guardia 2: El Pico de Influenza",
    duration: 95,
    spawnRate: 3800,
    beds: 3,
    uce: 2,
    goal: 800,
    meal: "🫔 Tortas de tamal con atole de fresa",
    premio: "💊 Una caja de naproxeno genérico y un estetoscopio que sí sirve"
  },
  {
    id: 3,
    destinations: ["ALTA", "CE", "OBS", "UCE"],
    name: "Guardia 3: Suturas en Vela (y sin café)",
    duration: 115,
    spawnRate: 3400,
    beds: 3,
    uce: 2,
    goal: 1100,
    meal: "🍲 Pozole rojo con tostadas y cueritos",
    premio: "🖊️ Un paquete de plumas Bic que no se pierden"
  },
  {
    id: 4,
    destinations: ["ALTA", "CE", "OBS", "UCE", "REF_URG", "REF_CE"],
    name: "Guardia 4: El Dr. Simi y la Receta Mágica",
    duration: 130,
    spawnRate: 3000,
    beds: 4,
    uce: 3,
    goal: 1500,
    meal: "🍛 Chilaquiles verdes con pollo y frijoles",
    premio: "🩺 Un martillo de reflejos que no es de juguete"
  },
  {
    id: 5,
    destinations: ["ALTA", "CE", "OBS", "UCE", "HOSPITAL", "REF_URG", "REF_CE"],
    name: "Guardia 5: Código Infarto (área de choque cerrada)",
    duration: 145,
    spawnRate: 2500,
    beds: 4,
    uce: 4,
    goal: 1900,
    meal: "🌯 Burrito de machaca con salsa roja bien picosita",
    premio: "🩹 Una dotación de parches para ojeras de R1"
  },
  {
    id: 6,
    destinations: ["ALTA", "CE", "OBS", "UCE", "HOSPITAL", "REF_URG", "REF_CE"],
    name: "Guardia 6: La Noche de las Episiotomías",
    duration: 160,
    spawnRate: 2400,
    beds: 5,
    uce: 5,
    goal: 2500,
    meal: "🥘 Barbacoa de borrego con consomé y cebollitas",
    premio: "🎒 Una mochila con compartimiento térmico para tu torta"
  },
  {
    id: 7,
    destinations: ["ALTA", "CE", "OBS", "UCE", "HOSPITAL", "REF_URG", "REF_CE"],
    name: "Guardia 7: La Auditoría",
    duration: 180,
    spawnRate: 2200,
    beds: 5,
    uce: 6,
    goal: 3000,
    meal: "🦀 Enchiladas de jaiba con crema y queso fresco",
    premio: "🧴 Un kit de skin-care para ocultar el cansancio"
  },
  {
    id: 8,
    destinations: ["ALTA", "CE", "OBS", "UCE", "HOSPITAL", "REF_URG", "REF_CE"],
    name: "Final: El Director General y su Caja de Seguros",
    duration: 220,
    spawnRate: 2000,
    beds: 6,
    uce: 8,
    goal: 3900,
    meal: "🍗 Mole poblano con arroz y mezcal artesanal",
    premio: "🏆 Título de Especialista y el respeto de las enfermeras"
  },
];

/** Primer "palabra" de la comida (su emoji), para mostrarlo grande en el reporte. */
export const mealEmoji = (meal) => meal.split(' ')[0];
