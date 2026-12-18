export const SITE = {
  name: "Pesqueiro São Francisco",
  tagline: "Pesca, comida caseira e tempo de sobra.",
  intro:
    "Um pesqueiro de verdade em Campinas: lago, fogão a lenha e conversa que não tem pressa.",
  phone: "(19) 3025-1704",
  phoneHref: "tel:+551930251704",
  whatsappNumber: "551930251704",
  address:
    "Estrada Municipal Adelina Segantini Cerqueira Leite, s/n — Chácara São Rafael, Campinas/SP",
  addressShort: "Estr. Mun. Adelina Segantini Cerqueira Leite, s/n — Campinas/SP",
  cep: "13098-035",
  coords: { lat: -22.8314071, lng: -47.0136312 },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=-22.8314071,-47.0136312",
  instagram: "https://www.instagram.com/pesqsaofrancisco/",
  facebook: "https://www.facebook.com/pesqueirosaofrancisco/",
  hoursNote: "Horários sujeitos a alteração em feriados e eventos.",
  priceNote:
    "Valores de referência — confirme disponibilidade e preço por telefone antes de ir.",
  traditionLine: "Mais de duas décadas de pescaria no mesmo lugar.",
} as const;

/** Monta um link wa.me com a mensagem já codificada. */
export function whatsapp(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Mensagens prontas por contexto de contato. */
export const WHATSAPP_MESSAGES = {
  pesca: "Olá! Gostaria de saber como funciona a pesca no Pesqueiro São Francisco.",
  cardapio: "Olá! Gostaria de saber o cardápio e os valores de hoje.",
  eventos:
    "Olá! Gostaria de organizar um evento ou confraternização no Pesqueiro São Francisco.",
  reserva: "Olá! Gostaria de reservar um lugar no Pesqueiro São Francisco.",
  geral: "Olá! Tenho uma dúvida sobre o Pesqueiro São Francisco.",
} as const;
