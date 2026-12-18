export type MenuItem = {
  name: string;
  note: string;
  price?: string;
};

export type MenuSection = {
  title: string;
  blurb: string;
  items: MenuItem[];
};

/**
 * Itens citados em avaliações públicas. O cardápio oficial completo não foi
 * localizado, então nada aqui tem preço fixo — a ressalva é obrigatória.
 */
export const MENU_SECTIONS: MenuSection[] = [
  {
    title: "Do lago",
    blurb: "O que sai da água vira prato na cozinha do pesqueiro.",
    items: [
      { name: "Filé de tilápia", note: "Empanado, com arroz e salada" },
      { name: "Tilápia frita", note: "Inteira, crocante, com limão" },
      { name: "Costela de pacu", note: "Assenta na brasa e serve bem duas pessoas" },
      { name: "Lambari", note: "Frito, de petisco, com farinha" },
    ],
  },
  {
    title: "Da cozinha",
    blurb: "Comida caseira feita no dia, no fogão de sempre.",
    items: [
      { name: "Frango a passarinho", note: "Com alho e louro" },
      { name: "Torresmo de rolo", note: "Pururuca, com limão" },
      { name: "Cebola empanada", note: "Porção para dividir" },
      { name: "Arroz e feijão", note: "Acompanhamento do almoço" },
    ],
  },
  {
    title: "Para beber",
    blurb: "Gelado, porque o sol da margem não perdoa.",
    items: [
      { name: "Cerveja gelada", note: "Chopps e latas" },
      { name: "Refrigerantes", note: "Linha completa" },
      { name: "Sucos naturais", note: "Da estação" },
      { name: "Água", note: "Com e sem gás" },
    ],
  },
];

export const MENU_NOTE =
  "Itens mais pedidos nas avaliações públicas. O cardápio e os valores do dia são confirmados por telefone.";
