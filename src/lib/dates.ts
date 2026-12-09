const MEXICO_CITY_DATE = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Mexico_City",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Fecha de hoy en Ciudad de México, como "YYYY-MM-DD" (sin hora). */
export function todayInMexicoCity(now: Date = new Date()): string {
  const parts = MEXICO_CITY_DATE.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/**
 * Suma (o resta, si es negativo) días a una fecha "YYYY-MM-DD".
 * Trabaja en UTC solo para hacer la cuenta del calendario:
 * así no influyen la hora ni los cambios de horario.
 */
export function addDays(isoDate: string, days: number): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return date.toISOString().slice(0, 10);
}

/**
 * Caducado = la fecha ya pasó. Si caduca hoy, todavía NO está caducado.
 * Compara textos "YYYY-MM-DD": ese formato ordena igual que el calendario
 * y no tiene hora. `today` debe venir de todayInMexicoCity().
 */
export function isExpired(
  expirationDate: string | undefined,
  today: string,
): boolean {
  if (!expirationDate) return false;
  return expirationDate < today;
}

/** "YYYY-MM-DD" → "dd/mm/aaaa". Sin fecha → "—". */
export function formatDate(isoDate: string | undefined): string {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}
