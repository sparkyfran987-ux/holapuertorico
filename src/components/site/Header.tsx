"use client";

import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/holapuertoricotv",
    path: "M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.5 1.6-1.5H17V4.2C16.7 4.1 15.6 4 14.4 4c-2.4 0-4 1.5-4 4.2v2.4H7.5v3.2h2.9V22h3.1Z",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/holapuertorico1/",
    path: "M12 7.9a4.1 4.1 0 1 0 0 8.2 4.1 4.1 0 0 0 0-8.2Zm0 6.8a2.7 2.7 0 1 1 0-5.4 2.7 2.7 0 0 1 0 5.4Zm5.2-7a1 1 0 1 1-1.9 0 1 1 0 0 1 1.9 0ZM19.8 3H4.2A1.2 1.2 0 0 0 3 4.2v15.6A1.2 1.2 0 0 0 4.2 21h15.6a1.2 1.2 0 0 0 1.2-1.2V4.2A1.2 1.2 0 0 0 19.8 3Zm-1.3 15.5H5.5V5.5h13v13Z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@holaprtv",
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@holapuertoricotv",
    path: "M19.6 6.1a5.4 5.4 0 0 1-3.2-3.5V2h-4.1v13.7a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V8.7a7 7 0 1 0 6.1 6.9V9a9.4 9.4 0 0 0 5.1 1.5V6.4a5.4 5.4 0 0 1-1.9-.3Z",
  },
];

const navigationLinks = [
  { label: "Inicio", href: "/" },
  { label: "Editoriales", href: "/editorial" },
  { label: "La Buena Noticia", href: "/la-buena-noticia" },
];

export default function Header() {
  return (
    <header className="relative z-50 w-full bg-white">
      {/* ENCABEZADO */}
      <div className="relative mx-auto flex min-h-[76px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:min-h-[92px] sm:px-5 lg:gap-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          className="shrink-0"
          aria-label="Hola Puerto Rico+ - Inicio"
        >
          <Image
            src="/logo.png"
            alt="Hola Puerto Rico+"
            width={260}
            height={86}
            priority
            className="h-auto w-[155px] sm:w-[210px] lg:w-[235px]"
          />
        </Link>

        {/* IDENTIDAD */}
        <div className="hidden flex-1 text-center lg:block">
          <p className="whitespace-nowrap text-[13px] font-semibold tracking-wide text-gray-700">
            Más contenido • Más Puerto Rico • Siempre contigo
          </p>

          <p className="mt-1 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400">
            Aquí siempre es buena noticia
          </p>
        </div>

        {/* NAVEGACIÓN ESCRITORIO */}
        <div className="hidden shrink-0 items-center gap-3 sm:flex lg:gap-4">
          <Link
            href="/editorial"
            className="rounded-full bg-[#071428] px-4 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#bf0a30] sm:px-5 sm:text-[11px]"
          >
            Editorial
          </Link>

          <div className="flex items-center gap-1">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="grid h-8 w-8 place-items-center rounded-full text-gray-500 transition-colors hover:bg-gray-100 hover:text-[#071428] sm:h-9 sm:w-9"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
                >
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* MENÚ MÓVIL NATIVO: NO DEPENDE DE REACT */}
        <details className="group absolute right-4 top-1/2 z-[60] -translate-y-1/2 sm:hidden">

          <summary
            aria-label="Abrir o cerrar menú"
            className="flex h-12 w-12 cursor-pointer list-none touch-manipulation select-none items-center justify-center rounded-xl bg-[#071428] text-white transition-colors group-open:bg-[#bf0a30] [&::-webkit-details-marker]:hidden"
          >
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="absolute h-0.5 w-5 -translate-y-1.5 rounded-full bg-white transition-transform group-open:translate-y-0 group-open:rotate-45" />
              <span className="absolute h-0.5 w-5 rounded-full bg-white transition-opacity group-open:opacity-0" />
              <span className="absolute h-0.5 w-5 translate-y-1.5 rounded-full bg-white transition-transform group-open:translate-y-0 group-open:-rotate-45" />
            </span>
          </summary>

          {/* PANEL DEL MENÚ */}
          <div className="absolute right-[-16px] top-[calc(100%+14px)] w-screen border-t border-gray-200 bg-white shadow-xl">

            <div className="mx-auto w-full max-w-[1500px] px-5 pb-6 pt-5">

              <div className="mb-4">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                  Navegación
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  Descubre todo lo que tenemos para ti.
                </p>
              </div>

              {/* ENLACES */}
              <nav className="flex flex-col gap-1">
                {navigationLinks.map((link, index) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="flex min-h-[58px] items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#f2f5f9] active:bg-gray-100"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#071428] text-xs font-bold text-white">
                        0{index + 1}
                      </span>

                      <span className="text-sm font-bold text-[#071428]">
                        {link.label}
                      </span>
                    </span>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="h-4 w-4 text-gray-400"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </a>
                ))}
              </nav>

              {/* REDES SOCIALES */}
              <div className="mt-5 border-t border-gray-100 pt-5">
                <p className="mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                  Síguenos en nuestras redes
                </p>

                <div className="grid grid-cols-4 gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex flex-col items-center gap-2 rounded-xl bg-[#f2f5f9] py-3 text-[#071428] transition-colors hover:bg-[#071428] hover:text-white active:bg-[#bf0a30]"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="h-5 w-5"
                      >
                        <path d={social.path} />
                      </svg>

                      <span className="text-[10px] font-semibold">
                        {social.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* IDENTIDAD */}
              <div className="mt-5 rounded-xl bg-[#071428] px-4 py-3 text-center">
                <p className="text-xs font-semibold text-white">
                  Más contenido • Más Puerto Rico
                </p>

                <p className="mt-1 text-[9px] uppercase tracking-widest text-gray-300">
                  Aquí siempre es buena noticia
                </p>
              </div>

            </div>
          </div>
        </details>
      </div>
    </header>
  );
}
