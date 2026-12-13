import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/holapuertoricotv",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/holapuertorico1/",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@holaprtv",
  },
];

export default function Header() {
  return (
    <header id="inicio" className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex min-h-[92px] max-w-[1500px] items-center justify-between gap-5 px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label="Hola Puerto Rico+ - Inicio"
        >
          <Image
            src="/logo.png"
            alt="Hola Puerto Rico+"
            width={280}
            height={92}
            priority
            className="h-auto w-[165px] sm:w-[205px] lg:w-[235px]"
          />
        </Link>

        {/* Identidad */}
        <div className="hidden flex-1 flex-col items-center text-center md:flex">
          <p className="text-[13px] font-bold tracking-wide text-tinta/70">
            Más contenido • Más Puerto Rico • Siempre contigo
          </p>

          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-azul">
            Aquí siempre es buena noticia
          </p>
        </div>

        {/* Navegación + Redes */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="/editorial"
            className="rounded-full bg-azul px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-sm transition hover:bg-rojo sm:px-5 sm:text-[11px]"
          >
            Editorial
          </Link>

          <div className="hidden items-center gap-3 lg:flex">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold uppercase tracking-[0.12em] text-tinta/45 transition-colors hover:text-azul sm:text-[11px]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="h-1 w-full bg-gradient-to-r from-[#d21f2c] via-[#f1f5fb] to-[#0d2f6b]" />
    </header>
  );
}
