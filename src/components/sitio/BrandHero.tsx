import Image from "next/image";
import Link from "next/link";

export default function BrandHero() {
  return (
    <section className="relative isolate overflow-hidden bg-marfil text-tinta">
      {/* Fondos decorativos */}
      <div
        aria-hidden="true"
        className="textura-papel pointer-events-none absolute inset-0"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 -top-40 h-[460px] w-[460px] rounded-full border-[48px] border-tinta/[0.05]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rotate-12 bg-rojo/10 blur-2xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-azul/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid items-start gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Bienvenida */}
          <div className="min-w-0">
            <p className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-tinta/50">
              <span className="h-2 w-2 bg-rojo" />
              Medio digital de Puerto Rico
            </p>

            <h1 className="mt-6 text-[clamp(3rem,9vw,6.4rem)] font-black leading-[0.85] tracking-[-0.055em]">
              Hola,
              <span className="block text-rojo">Puerto Rico</span>
              <span className="mt-4 block max-w-xl font-serif text-[clamp(1.3rem,2.6vw,2.05rem)] font-normal italic leading-tight tracking-[-0.01em] text-tinta/55">
                noticias con sabor de isla.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-tinta/65 sm:text-lg">
              Noticias locales, cultura, entretenimiento y lo que mueve a la
              isla. Claro, cercano y siempre contigo.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#destacadas"
                className="inline-flex items-center gap-2 border-2 border-tinta bg-tinta px-6 py-3.5 text-sm font-black text-white shadow-[4px_4px_0_0_#c1121f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#c1121f]"
              >
                Ver destacadas
                <span aria-hidden="true">↓</span>
              </Link>

              <a
                href="https://www.facebook.com/holapuertoricotv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-tinta bg-transparent px-6 py-3.5 text-sm font-black text-tinta transition hover:bg-tinta hover:text-white"
              >
                Síguenos en Facebook ↗
              </a>
            </div>

            {/* Datos de la marca */}
            <div className="mt-11 grid max-w-lg grid-cols-3 divide-x-2 divide-tinta/10 border-y-2 border-tinta/10 py-5">
              <div className="pr-4">
                <p className="text-2xl font-black tracking-tight">8</p>
                <p className="mt-1 text-[9px] font-black uppercase tracking-[0.16em] text-tinta/45">
                  Secciones
                </p>
              </div>

              <div className="px-4">
                <p className="text-2xl font-black tracking-tight">24/7</p>
                <p className="mt-1 text-[9px] font-black uppercase tracking-[0.16em] text-tinta/45">
                  Actualidad
                </p>
              </div>

              <div className="pl-4">
                <p className="text-2xl font-black tracking-tight">PR</p>
                <p className="mt-1 text-[9px] font-black uppercase tracking-[0.16em] text-tinta/45">
                  De aquí
                </p>
              </div>
            </div>

            {/* Identidad de marca */}
            <div className="mt-10 hidden items-center gap-4 sm:flex">
              <Image
                src="/logo.png"
                alt="Hola Puerto Rico"
                width={180}
                height={60}
                className="h-auto w-[130px] opacity-80"
              />

              <div className="h-9 w-px bg-tinta/15" />

              <p className="max-w-[220px] text-xs leading-5 text-tinta/45">
                Aquí siempre es buena noticia.
                <span className="mt-1 block">
                  Más contenido • Más Puerto Rico • Siempre contigo
                </span>
              </p>
            </div>
          </div>

          {/* Publicaciones de Facebook */}
          <div className="relative mx-auto w-full min-w-0 max-w-[520px] lg:mx-0 lg:ml-auto">
            <div className="mb-3 flex items-end justify-between gap-4 border-b-2 border-tinta pb-2">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-tinta/55">
                En vivo desde Facebook
              </p>

              <a
                href="https://www.facebook.com/holapuertoricotv"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-black uppercase tracking-[0.14em] text-rojo transition hover:text-tinta"
              >
                @holapuertoricotv ↗
              </a>
            </div>

            <div className="relative overflow-hidden border-2 border-tinta bg-white p-2 shadow-[10px_10px_0_0_#c1121f]">
              <div className="hidden md:block">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fholapuertoricotv&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                  title="Publicaciones de Facebook de Hola Puerto Rico"
                  width="500"
                  height="600"
                  style={{
                    border: "none",
                    overflow: "hidden",
                    width: "100%",
                    maxWidth: "100%",
                    height: "600px",
                    display: "block",
                  }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                />
              </div>

              <div className="flex flex-col items-center gap-4 px-6 py-10 text-center md:hidden">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1877F2] text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-8 w-8" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.5 1.6-1.5H17V4.2C16.7 4.1 15.6 4 14.4 4c-2.4 0-4 1.5-4 4.2v2.4H7.5v3.2h2.9V22h3.1Z" />
                  </svg>
                </div>

                <div>
                  <p className="text-lg font-black text-tinta">Hola Puerto Rico</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.16em] text-tinta/40">
                    144K seguidores
                  </p>
                </div>

                <p className="max-w-[240px] text-sm leading-6 text-tinta/55">
                  Noticias, publicaciones y lo que pasa en Puerto Rico.
                </p>

                <a
                  href="https://www.facebook.com/holapuertoricotv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 border-2 border-tinta bg-tinta px-5 py-3 text-[10px] font-black uppercase tracking-[0.14em] text-white shadow-[3px_3px_0_0_#c1121f] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0_0_#c1121f]"
                >
                  Visitar página ↗
                </a>
              </div>

              <span
                aria-hidden="true"
                className="absolute -right-5 -top-6 hidden h-24 w-24 rotate-6 place-items-center rounded-full border-2 border-tinta bg-oro text-center text-[9px] font-black uppercase leading-tight text-tinta shadow-[3px_3px_0_0_#0d1420] md:grid"
              >
                Síguenos
                <br />
                en redes
              </span>
            </div>

            <p className="mt-4 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-tinta/40">
              Aquí siempre es buena noticia
            </p>
          </div>
        </div>
      </div>

      {/* Colores de Puerto Rico */}
      <div aria-hidden="true" className="filete-pr h-1.5 w-full" />
    </section>
  );
}
