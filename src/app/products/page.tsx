import { Suspense } from "react";
import ProductSearch from "@/components/ProductSearch";
import { getProducts } from "@/data/products";
import { formatDate, isExpired, todayInMexicoCity } from "@/lib/dates";
import type { PublicProduct } from "@/lib/types";

export const metadata = { title: "Productos · Abarrotes don Chuy" };

export default function ProductsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Productos</h1>
      {/* Con cacheComponents, lo que se calcula en cada request (la fecha
          de hoy) debe ir dentro de un <Suspense>. El título sale de inmediato
          y la lista llega en cuanto el servidor la termina. */}
      <Suspense fallback={<p className="text-zinc-500">Cargando productos…</p>}>
        <ProductList />
      </Suspense>
    </section>
  );
}

async function ProductList() {
  // getProducts() hace `await io()`, así que "hoy" es el día de este request.
  const products = await getProducts();
  const today = todayInMexicoCity();

  // AQUÍ se quita `cost`, en el servidor. Se copian solo los campos
  // permitidos (lista blanca): si mañana Product gana otro campo privado,
  // tampoco se filtra. TypeScript marca error si alguien agrega `cost`,
  // porque PublicProduct no lo tiene.
  const publicProducts: PublicProduct[] = products.map((product) => ({
    id: product.id,
    name: product.name,
    category: product.category,
    unit: product.unit,
    price: product.price,
    stock: product.stock,
    expirationDate: product.expirationDate,
    expirationLabel: formatDate(product.expirationDate),
    isExpired: isExpired(product.expirationDate, today),
  }));

  // Al buscador (Client Component) solo le llega la lista sin `cost`.
  return <ProductSearch products={publicProducts} />;
}
