import { formatPrice, formatStock } from "@/lib/format";
import type { PublicProduct } from "@/lib/types";

// Solo presentación: recibe un PublicProduct (sin `cost`) y lo dibuja.
// No tiene "use client"; en el paso 6 el buscador lo va a usar en el
// navegador, y ahí sigue recibiendo solo PublicProduct.
export default function ProductCard({ product }: { product: PublicProduct }) {
  const soldOut = product.stock === 0;

  return (
    <article className="flex min-w-0 flex-col gap-3 rounded-lg border border-zinc-200 bg-white p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="font-semibold wrap-break-word">{product.name}</h2>
          <p className="text-sm text-zinc-500">{product.category}</p>
        </div>
        <p className="shrink-0 text-lg font-semibold">
          {formatPrice(product.price)}
        </p>
      </div>

      {(soldOut || product.isExpired) && (
        <div className="flex flex-wrap gap-2">
          {soldOut && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
              Agotado
            </span>
          )}
          {product.isExpired && (
            <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-900">
              Caducado
            </span>
          )}
        </div>
      )}

      <dl className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-zinc-500">Existencia</dt>
          <dd className="font-medium">
            {formatStock(product.stock, product.unit)}
          </dd>
        </div>
        <div>
          <dt className="text-zinc-500">Caducidad</dt>
          <dd className="font-medium">{product.expirationLabel}</dd>
        </div>
      </dl>
    </article>
  );
}
