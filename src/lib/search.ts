/**
 * Prepara un texto para comparar: quita espacios al inicio y al final,
 * pasa a minúsculas y quita acentos ("  Frijól " → "frijol").
 * NFD separa cada letra de su acento, y \p{Diacritic} borra los acentos.
 */
export function normalize(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

/** Filtra por nombre. Si la búsqueda queda vacía, regresa todo. */
export function filterByName<T extends { name: string }>(
  items: T[],
  query: string,
): T[] {
  const q = normalize(query);
  if (q === "") return items;
  return items.filter((item) => normalize(item.name).includes(q));
}
