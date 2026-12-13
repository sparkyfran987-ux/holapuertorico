"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface NavbarProps {
  active?: string;
}

const navigation = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Noticias Locales",
    href: "/noticias?categoria=Noticias%20Locales",
  },
  {
    label: "Entretenimiento",
    href: "/noticias?categoria=Entretenimiento",
  },
  {
    label: "Cultura y Turismo",
    href: "/noticias?categoria=Cultura%20y%20Turismo",
  },
  {
    label: "Política y Gobierno",
    href: "/noticias?categoria=Pol%C3%ADtica%20y%20Gobierno",
  },
  {
    label: "Internacional",
    href: "/noticias?categoria=Internacional",
  },
  {
    label: "Deportes",
    href: "/noticias?categoria=Deportes",
  },
  {
    label: "Economía y Comercio",
    href: "/noticias?categoria=Econom%C3%ADa%20y%20Comercio",
  },
  {
    label: "Naturaleza y Medio Ambiente",
    href: "/noticias?categoria=Naturaleza%20y%20Medio%20Ambiente",
  },
];

export default function Navbar({ active }: NavbarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function isActive(label: string, href: string) {
    if (active) {
      return active === label;
    }

    if (label === "Inicio") {
      return pathname === "/";
    }

    if (label === "Noticias") {
      return pathname === "/noticias" && !searchParams.get("categoria");
    }

    if (href.startsWith("/noticias?categoria=")) {
      const category = decodeURIComponent(href.split("categoria=")[1] || "");

      return pathname === "/noticias" && searchParams.get("categoria") === category;
    }

    return pathname === href;
  }

  return (
    <nav className="border-b border-black/5 bg-white">
      <div className="mx-auto flex max-w-[1500px] items-center gap-2 px-4 py-2.5 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 pr-1 text-[9px] font-bold uppercase tracking-[0.2em] text-azul/50 lg:block">
          Secciones
        </span>

        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide">
          {navigation.map((item) => {
            const selected = isActive(item.label, item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition sm:px-4 sm:text-[11px] ${
                  selected
                    ? "bg-azul text-white shadow-sm shadow-blue-900/20"
                    : "text-tinta/55 hover:bg-humo hover:text-tinta"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
