import Link from "next/link";

// Server Component: no tiene estado ni eventos, así que no necesita
// "use client". <Link> funciona igual desde un Server Component.
const links = [
  { href: "/", label: "Inicio" },
  { href: "/products", label: "Productos" },
];

export default function NavBar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3"
      >
        <span className="truncate font-semibold text-zinc-900">
          Abarrotes don Chuy
        </span>
        <ul className="flex shrink-0 gap-1">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
