"use client";

// ¿Por qué "use client"? Este componente guarda lo que escribes (useState)
// y reacciona a cada tecla (onChange) para filtrar sin recargar la página.
// Estado y eventos solo existen en el navegador, así que debe ser un
// Client Component. Es el ÚNICO de la app.
//
// Seguridad: sus props son PublicProduct[], que no tiene `cost`. Todo lo
// que llega aquí viaja al navegador, por eso el costo se quita antes,
// en el servidor (app/products/page.tsx).

import { useId, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { filterByName } from "@/lib/search";
import type { PublicProduct } from "@/lib/types";

export default function ProductSearch({
  products,
}: {
  products: PublicProduct[];
}) {
  const [query, setQuery] = useState("");
  const inputId = useId();
  const results = filterByName(products, query);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <label htmlFor={inputId} className="text-sm font-medium text-zinc-700">
          Buscar por nombre
        </label>
        {/* text-base (16px) evita que iPhone haga zoom al enfocar. */}
        <input
          id={inputId}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej. leche"
          autoComplete="off"
          className="block w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-base placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900"
        />
      </div>

      <p aria-live="polite" className="text-sm text-zinc-500">
        {results.length === 0
          ? "No se encontraron productos"
          : `${results.length} de ${products.length} productos`}
      </p>

      {results.length > 0 && (
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((product) => (
            <li key={product.id} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
