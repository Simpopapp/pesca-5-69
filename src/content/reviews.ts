export type Review = {
  quote: string;
  source: string;
};

/**
 * Síntese dos temas recorrentes em avaliações públicas — não são depoimentos
 * atribuídos a pessoas específicas. A seção precisa deixar isso explícito.
 */
export const REVIEWS: Review[] = [
  {
    quote: "Comida caseira de verdade, feita na hora, com peixe do próprio lago.",
    source: "Tema recorrente nas avaliações",
  },
  {
    quote: "Ambiente tranquilo, área externa ampla e atendimento de família.",
    source: "Tema recorrente nas avaliações",
  },
  {
    quote: "Lago bem cuidado, local limpo e estruturado para levar as crianças.",
    source: "Tema recorrente nas avaliações",
  },
];

export const REPUTATION = {
  googleScore: "4,5",
  googleCount: "cerca de 316 avaliações",
  facebookScore: "94%",
  facebookCount: "de recomendação",
  note: "Indicadores públicos coletados em dezembro de 2026 e sujeitos a mudança.",
} as const;
