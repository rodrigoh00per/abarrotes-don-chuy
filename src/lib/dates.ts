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
