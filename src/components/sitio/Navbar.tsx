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
    <nav className="border-b-2 border-tinta bg-tinta text-white">
      <div className="mx-auto flex max-w-[1500px] items-stretch px-4 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center border-r border-white/15 pr-5 text-[9px] font-black uppercase tracking-[0.24em] text-white/40 lg:flex">
          Secciones
        </span>

        <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide">
          {navigation.map((item) => {
            const selected = isActive(item.label, item.href);

            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative shrink-0 px-4 py-4 text-[10px] font-black uppercase tracking-[0.13em] transition-colors sm:px-5 ${
                  selected
                    ? "bg-white/5 text-white"
                    : "text-white/55 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}

                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[3px] transition-colors ${
                    selected ? "bg-oro" : "bg-transparent"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
