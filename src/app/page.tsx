import Link from "next/link";
import { PageShell } from "@/components/PageShell";

const routes = [
  { href: "/login", label: "Iniciar sesión" },
  { href: "/register", label: "Registrarse" },
  { href: "/dashboard", label: "Panel" },
  { href: "/party", label: "Grupo" },
  { href: "/character", label: "Personaje" },
  { href: "/sessions", label: "Sesiones" },
  { href: "/inventory", label: "Inventario" },
  { href: "/magic", label: "Magia" },
  { href: "/library", label: "Biblioteca" },
  { href: "/settings", label: "Configuración" },
] as const;

export default function HomePage() {
  return (
    <PageShell
      title="Calabozos y Dragones"
      description="Gestión de campañas, personajes y sesiones."
    >
      <nav>
        <ul className="grid gap-2 sm:grid-cols-2">
          {routes.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="block rounded-lg border border-zinc-200 px-4 py-3 text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageShell>
  );
}
