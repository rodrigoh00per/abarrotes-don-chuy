import type { Unit } from "@/lib/types";

const MXN = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 28 → "$28", 120 → "$120", 18.5 → "$18.5". */
export function formatPrice(price: number): string {
  return MXN.format(price);
}

const PLURAL: Record<Unit, string> = {
  pieza: "piezas",
  litro: "litros",
  kg: "kg",
};

/**
 * Stock siempre con su unidad. Si es uno solo, singular ("1 pieza",
 * "1 litro"); si son varios, plural ("12 piezas", "0 litros").
 */
export function formatStock(stock: number, unit: Unit): string {
  return `${stock} ${stock === 1 ? unit : PLURAL[unit]}`;
}
