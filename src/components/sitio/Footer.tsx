import Image from "next/image";
import Link from "next/link";

const enlaces = [
  { label: "Inicio", href: "/" },
  { label: "Noticias", href: "/noticias" },
  { label: "Editorial", href: "/editorial" },
];

const redes = [
  { label: "Facebook", href: "https://www.facebook.com/holapuertoricotv" },
  { label: "Instagram", href: "https://www.instagram.com/holapuertorico1/" },
  { label: "YouTube", href: "https://www.youtube.com/@holaprtv" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-tinta text-white">
      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#0d2f6b]/50 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="Hola Puerto Rico+, inicio">
              <Image
                src="/logo.png"
                alt="Hola Puerto Rico+"
                width={150}
                height={50}
                className="h-auto w-[125px] brightness-0 invert"
              />
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/45">
              Más contenido · Más Puerto Rico · Siempre contigo.
              <span className="mt-1 block">Aquí siempre es buena noticia.</span>
            </p>
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
              Secciones
            </p>

            <ul className="mt-4 space-y-2.5">
              {enlaces.map((enlace) => (
                <li key={enlace.label}>
                  <Link
                    href={enlace.href}
                    className="text-sm font-semibold text-white/60 transition hover:text-white"
                  >
                    {enlace.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/30">
              Síguenos
            </p>

            <ul className="mt-4 space-y-2.5">
              {redes.map((red) => (
                <li key={red.label}>
                  <a
                    href={red.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white/60 transition hover:text-white"
                  >
                    {red.label} ↗
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="mailto:luis@medianaranja.agency"
              className="mt-5 inline-block border-b border-white/15 pb-0.5 text-xs text-white/40 transition hover:border-white/60 hover:text-white"
            >
              luis@medianaranja.agency
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-[11px] text-white/30">
            © {new Date().getFullYear()} Hola Puerto Rico+. Todos los derechos
            reservados.
          </p>

          <a
            href="#inicio"
            className="rounded-full border border-white/10 px-3.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white/45 transition hover:border-white/30 hover:text-white"
          >
            Volver al inicio ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
