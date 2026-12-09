export type Unit = "pieza" | "kg" | "litro";

/** Modelo completo. Incluye `cost`: solo debe existir en el servidor. */
export type Product = {
  id: string;
  name: string;
  category: string;
  unit: Unit;
  price: number;
  cost: number;
  /** Puede ser decimal, ej. 7.5 kg. */
  stock: number;
  /** Fecha sin hora, formato "YYYY-MM-DD". */
  expirationDate?: string;
};

/**
 * Lo único que puede llegar a un Client Component: sin `cost`
 * y con la caducidad ya calculada en el servidor.
 */
export type PublicProduct = Omit<Product, "cost"> & {
  /** "dd/mm/aaaa" o "—" si no tiene fecha. */
  expirationLabel: string;
  isExpired: boolean;
};
