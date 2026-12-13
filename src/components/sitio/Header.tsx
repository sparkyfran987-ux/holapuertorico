import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/holapuertoricotv",
    icon: (
      <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.5 1.6-1.5H17V4.2C16.7 4.1 15.6 4 14.4 4c-2.4 0-4 1.5-4 4.2v2.4H7.5v3.2h2.9V22h3.1Z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/holapuertorico1/",
    icon: (
      <path d="M12 7.2a4.8 4.8 0 1 0 0 9.6 4.8 4.8 0 0 0 0-9.6Zm0 7.9a3.1 3.1 0 1 1 0-6.2 3.1 3.1 0 0 1 0 6.2Zm6.1-8.1a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM19.8 3H4.2A1.2 1.2 0 0 0 3 4.2v15.6A1.2 1.2 0 0 0 4.2 21h15.6a1.2 1.2 0 0 0 1.2-1.2V4.2A1.2 1.2 0 0 0 19.8 3Zm-1.3 15.5H5.5V5.5h13v13Z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@holaprtv",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    ),
  },
];

export default function Header() {
  return (
    <header
      id="inicio"
      className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
          aria-label="Hola Puerto Rico+ - Inicio"
        >
          <Image
            src="/logo.png"
            alt="Hola Puerto Rico+"
            width={260}
            height={86}
            priority
            className="h-auto w-[128px] sm:w-[155px] lg:w-[170px]"
          />
        </Link>

        {/* Lema */}
        <p className="hidden flex-1 text-center text-[11px] font-semibold tracking-wide text-tinta/45 lg:block">
          Más contenido · Más Puerto Rico · Siempre contigo
        </p>

        {/* Acciones */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-1.5 sm:flex">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="grid h-9 w-9 place-items-center rounded-full text-tinta/40 transition hover:bg-humo hover:text-tinta"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
                  {social.icon}
                </svg>
              </a>
            ))}
          </div>

          <span aria-hidden="true" className="hidden h-6 w-px bg-black/10 sm:block" />

          <Link
            href="/editorial"
            className="rounded-full bg-tinta px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm transition hover:bg-rojo hover:shadow-lg sm:px-5 sm:text-[11px]"
          >
            Editorial
          </Link>
        </div>
      </div>
    </header>
  );
}
