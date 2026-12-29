export const eventName = "Liga Club Santiago 2027";

export const [home, ...sections] = [
  {
    label: "Inicio",
    path: "/",
    heading: `Próximamente, la ${eventName}`,
    description:
      `Estamos preparando la ${eventName}. Próximamente encontrarás aquí el calendario, los resultados, la tabla de posiciones y las bases.`,
  },
  {
    label: "Calendario",
    path: "/calendario/",
    heading: "Calendario de partidos",
    description:
      "Pronto podrás consultar las fechas de los partidos y quiénes se enfrentarán en cada encuentro.",
  },
  {
    label: "Resultados",
    path: "/resultados/",
    heading: "Resultados",
    description:
      "Publicaremos los resultados a medida que se jueguen los partidos.",
  },
  {
    label: "Posiciones",
    path: "/posiciones/",
    heading: "Tabla de posiciones",
    description:
      "Podrás consultar la clasificación cuando se confirmen los primeros resultados.",
  },
  {
    label: "Bases",
    path: "/bases/",
    heading: "Bases de la competición",
    description:
      "Próximamente publicaremos aquí las bases definitivas de la competición.",
  },
] as const;
