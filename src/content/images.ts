/**
 * Fonte única de caminhos de imagem. Nenhuma seção escreve caminho solto:
 * tudo passa por aqui, para a troca de imagem ser um ponto só.
 */
export const IMG = {
  heroLake: "/img/hero-lake.jpg",
  dock: "/img/dock.jpg",
  tilapiaDish: "/img/tilapia-dish.jpg",
  familyDay: "/img/family-day.jpg",
  grill: "/img/grill.jpg",
  liveMusic: "/img/live-music.jpg",
  eventTable: "/img/event-table.jpg",
  gallery1: "/img/gallery-1.jpg",
  gallery2: "/img/gallery-2.jpg",
  gallery3: "/img/gallery-3.jpg",
  gallery4: "/img/gallery-4.jpg",
  gallery5: "/img/gallery-5.jpg",

  /* project2 — imagens ilustrativas dos blocos hoje sem foto */
  morningMist: "/img/morning-mist.jpg",
  handsRod: "/img/hands-rod.jpg",
  woodStove: "/img/wood-stove.jpg",
  childBank: "/img/child-bank.jpg",
  sunsetWater: "/img/sunset-water.jpg",
  coffeeTable: "/img/coffee-table.jpg",
  dockBoat: "/img/dock-boat.jpg",
  treesPath: "/img/trees-path.jpg",
} as const;

export type ImageKey = keyof typeof IMG;
