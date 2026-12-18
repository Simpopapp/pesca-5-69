export type Species = {
  name: string;
  note: string;
};

/** Espécies citadas em guias especializados — disponibilidade a confirmar. */
export const SPECIES: Species[] = [
  { name: "Tambaqui", note: "O gigante do lago. Briga longa na linha." },
  { name: "Tilápia", note: "A mais pedida — e a mais comum no prato." },
  { name: "Catfish", note: "Procura a sombra da margem no fim do dia." },
  { name: "Pintado", note: "O cavaleiro do São Francisco." },
  { name: "Pacu", note: "Frugívoro: aceita isca doce." },
  { name: "Dourado", note: "Aparece quando o sol bate na superfície." },
];

export const SPECIES_NOTE =
  "Espécies presentes no lago. A disponibilidade do dia muda com o repovoamento — confirme por telefone.";
