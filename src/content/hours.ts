export type Weekday =
  | "Domingo"
  | "Segunda-feira"
  | "Terça-feira"
  | "Quarta-feira"
  | "Quinta-feira"
  | "Sexta-feira"
  | "Sábado";

export type HourEntry = {
  day: Weekday;
  open: string;
  close: string;
  closed: boolean;
};

/** Índice 0 = Domingo, alinhado com Date.prototype.getDay(). */
export const HOURS: HourEntry[] = [
  { day: "Domingo", open: "06:00", close: "18:00", closed: false },
  { day: "Segunda-feira", open: "06:00", close: "18:00", closed: false },
  { day: "Terça-feira", open: "06:00", close: "18:00", closed: false },
  { day: "Quarta-feira", open: "", close: "", closed: true },
  { day: "Quinta-feira", open: "06:00", close: "18:00", closed: false },
  { day: "Sexta-feira", open: "06:00", close: "18:00", closed: false },
  { day: "Sábado", open: "06:00", close: "18:00", closed: false },
];

const FALLBACK: HourEntry = {
  day: "Segunda-feira",
  open: "06:00",
  close: "18:00",
  closed: false,
};

/** Horário do dia. Só deve ser chamado no navegador, depois da hidratação. */
export function todayHours(date: Date = new Date()): HourEntry {
  return HOURS[date.getDay()] ?? FALLBACK;
}

/** "06:00–18:00" ou "Fechado". */
export function formatHours(entry: HourEntry): string {
  return entry.closed ? "Fechado" : `${entry.open}–${entry.close}`;
}

/** Dias na ordem de leitura de uma placa: segunda primeiro. */
export const HOURS_PLATE_ORDER: HourEntry[] = [
  HOURS[1],
  HOURS[2],
  HOURS[3],
  HOURS[4],
  HOURS[5],
  HOURS[6],
  HOURS[0],
].filter((entry): entry is HourEntry => Boolean(entry));
