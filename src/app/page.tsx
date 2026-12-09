import Link from "next/link";

export default function Home() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Inventario</h1>
      <p className="text-zinc-600">
        Consulta los productos de la tienda: precio, existencias y caducidad.
      </p>
      <Link
        href="/products"
        className="inline-block rounded-md bg-zinc-900 px-4 py-2 font-medium text-white hover:bg-zinc-700"
      >
        Ver productos
      </Link>
    </section>
  );
}
