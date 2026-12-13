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
];

export default function Header() {
  return (
    <header className="bg-white">
      <div className="mx-auto flex min-h-[92px] max-w-[1500px] items-center justify-between gap-6 px-5 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label="Hola Puerto Rico+ - Inicio"
        >
          <Image
            src="/logo.png"
            alt="Hola Puerto Rico+"
            width={260}
            height={86}
            priority
            className="h-auto w-[175px] sm:w-[210px] lg:w-[235px]"
          />
        </Link>

        {/* Identidad */}
        <div className="hidden flex-1 text-center lg:block">
          <p className="whitespace-nowrap text-[13px] font-semibold tracking-wide text-gray-700">
            Más contenido • Más Puerto Rico • Siempre contigo
          </p>

          <p className="mt-1 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] text-gray-400">
            Aquí siempre es buena noticia
          </p>
        </div>

        {/* Navegación + Redes */}
        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="/editorial"
            className="rounded-full bg-[#071428] px-4 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-white transition hover:bg-[#bf0a30] sm:px-5 sm:text-[11px]"
          >
            Editorial
          </Link>

          <div className="hidden items-center gap-1 sm:flex">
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
      </div>
    </header>
  );
}
