// Datos de prueba. Solo se importan desde Server Components:
// aquí vive `cost`, que nunca debe llegar al navegador.
import { io } from "next/cache";
import { addDays, todayInMexicoCity } from "@/lib/dates";
import type { Product } from "@/lib/types";

export async function getProducts(): Promise<Product[]> {
  // Con cacheComponents, `await io()` indica que lo que sigue debe
  // calcularse en cada request. Sin esto, "hoy" quedaría congelado
  // en la fecha del build.
  await io();
  const today = todayInMexicoCity();

  return [
    {
      id: "leche-1l",
      name: "Leche 1L",
      category: "Lácteos",
      unit: "pieza",
      price: 28,
      cost: 22,
      stock: 12,
      expirationDate: addDays(today, 30),
    },
    {
      id: "leche-paquete-6",
      name: "Leche paquete 6",
      category: "Lácteos",
      unit: "pieza",
      price: 120,
      cost: 96,
      stock: 4,
      expirationDate: addDays(today, 30),
    },
    {
      id: "frijol-granel",
      name: "Frijol a granel",
      category: "Granos",
      unit: "kg",
      price: 34,
      cost: 26,
      stock: 7.5,
      expirationDate: addDays(today, 180),
    },
    {
      id: "azucar-granel",
      name: "Azúcar estándar",
      category: "Granos",
      unit: "kg",
      price: 32,
      cost: 27,
      stock: 3.25,
      expirationDate: addDays(today, 270),
    },
    {
      id: "jabon-barra",
      name: "Jabón de barra",
      category: "Limpieza",
      unit: "pieza",
      price: 18,
      cost: 13,
      stock: 20,
      // Sin fecha de caducidad.
    },
    {
      id: "cloro",
      name: "Cloro",
      category: "Limpieza",
      unit: "litro",
      price: 25,
      cost: 17,
      stock: 0,
      expirationDate: addDays(today, 365),
    },
    {
      id: "yogur-natural",
      name: "Yogur natural 1L",
      category: "Lácteos",
      unit: "pieza",
      price: 45,
      cost: 33,
      stock: 6,
      // Fecha pasada: debe verse "Caducado".
      expirationDate: "2026-11-10",
    },
    {
      id: "pan-de-caja",
      name: "Pan de caja",
      category: "Panadería",
      unit: "pieza",
      price: 52,
      cost: 41,
      stock: 8,
      // Caduca hoy (hora de CDMX): todavía NO está caducado.
      expirationDate: today,
    },
  ];
}
