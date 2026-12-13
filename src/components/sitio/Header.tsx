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
  const fecha = new Intl.DateTimeFormat("es-PR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "America/Puerto_Rico",
  }).format(new Date());

  return (
    <header id="inicio" className="bg-marfil">
      <div aria-hidden="true" className="filete-pr h-1.5 w-full" />

      <div className="border-b-2 border-tinta">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-4 px-5 py-4 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0 transition-opacity hover:opacity-85"
            aria-label="Hola Puerto Rico+ - Inicio"
          >
            <Image
              src="/logo.png"
              alt="Hola Puerto Rico+"
              width={260}
              height={86}
              priority
              className="h-auto w-[145px] sm:w-[180px] lg:w-[205px]"
            />
          </Link>

          {/* Identidad */}
          <div className="hidden flex-1 flex-col items-center gap-1.5 md:flex">
            <p className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.32em] text-tinta/45">
              <span className="h-px w-8 bg-tinta/25" />
              Edición digital
              <span className="h-px w-8 bg-tinta/25" />
            </p>

            <p className="text-[12px] font-bold tracking-wide text-tinta/75">
              Más contenido • Más Puerto Rico • Siempre contigo
            </p>

            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-tinta/40">
              {fecha}
            </p>
          </div>

          {/* Navegación + Redes */}
          <div className="flex shrink-0 items-center gap-4 sm:gap-5">
            <Link
              href="/editorial"
              className="border-2 border-tinta bg-rojo px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.14em] text-white shadow-[3px_3px_0_0_#0d1420] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#0d1420] sm:px-5 sm:text-[11px]"
            >
              Editorial
            </Link>

            <div className="hidden items-center gap-4 lg:flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-black uppercase tracking-[0.14em] text-tinta/55 transition-colors hover:text-rojo"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
