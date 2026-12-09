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

/** Stock siempre con su unidad: "12 pieza", "7.5 kg". */
export function formatStock(stock: number, unit: Unit): string {
  return `${stock} ${unit}`;
}
