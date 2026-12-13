import Link from "next/link";

const datos = [
  { valor: "8", etiqueta: "Secciones" },
  { valor: "24/7", etiqueta: "Actualidad" },
  { valor: "PR", etiqueta: "De aquí" },
];

export default function BrandHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071428] text-white">
      {/* Fondo azul marino con acentos */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(120deg,#061021_0%,#0b2352_40%,#0f3a80_75%,#0d2f6b_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 [background-image:repeating-linear-gradient(90deg,transparent,transparent_78px,rgba(255,255,255,0.05)_78px,rgba(255,255,255,0.05)_79px)]"
      />

      <div
        aria-hidden="true"
        className="absolute -left-32 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full border-[52px] border-white/[0.06]"
      />

      <div
        aria-hidden="true"
        className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#d21f2c]/12 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#3d78d1]/30 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Texto */}
          <div className="aparecer min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff8a95]" />
              Medio digital de Puerto Rico
            </span>

            <h1 className="mt-6 text-[clamp(2.8rem,7.4vw,5.6rem)] font-black leading-[0.92] tracking-[-0.05em]">
              Hola,
              <span className="block bg-gradient-to-r from-[#ff7b88] via-[#ffd7dc] to-[#a9c7ff] bg-clip-text text-transparent">
                Puerto Rico
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Noticias locales, cultura, entretenimiento y lo que mueve a la
              isla. Claro, cercano y siempre contigo.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#destacadas"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#071428] shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#dbe7ff]"
              >
                Ver destacadas
                <span aria-hidden="true">↓</span>
              </Link>

              <a
                href="https://www.facebook.com/holapuertoricotv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                Síguenos en Facebook
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* Datos */}
            <div className="mt-11 grid max-w-md grid-cols-3 gap-3">
              {datos.map((dato) => (
                <div
                  key={dato.etiqueta}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3.5 backdrop-blur"
                >
                  <p className="text-xl font-black tracking-tight text-white">
                    {dato.valor}
                  </p>
                  <p className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white/45">
                    {dato.etiqueta}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Facebook */}
          <div className="relative mx-auto w-full min-w-0 max-w-[500px] lg:mx-0 lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 -bottom-6 h-24 rounded-[2rem] bg-[#d21f2c]/35 blur-2xl"
            />

            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-white p-2.5 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.7)]">
              <div className="mb-2 flex items-center justify-between gap-3 px-2 pt-1">
                <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-tinta/40">
                  En vivo desde Facebook
                </p>

                <a
                  href="https://www.facebook.com/holapuertoricotv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#1877F2]/10 px-2.5 py-1 text-[9px] font-bold text-[#1877F2] transition hover:bg-[#1877F2] hover:text-white"
                >
                  @holapuertoricotv
                </a>
              </div>

              <div className="hidden overflow-hidden rounded-[1.25rem] md:block">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fholapuertoricotv&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                  title="Publicaciones de Facebook de Hola Puerto Rico"
                  className="block w-full"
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

              <div className="flex flex-col items-center gap-4 rounded-[1.25rem] bg-humo px-6 py-10 text-center md:hidden">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[#1877F2] text-white shadow-lg shadow-blue-600/25">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.5 1.6-1.5H17V4.2C16.7 4.1 15.6 4 14.4 4c-2.4 0-4 1.5-4 4.2v2.4H7.5v3.2h2.9V22h3.1Z" />
                  </svg>
                </div>

                <div>
                  <p className="text-lg font-black text-tinta">Hola Puerto Rico</p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-tinta/40">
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
                  className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#1877F2] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-md shadow-blue-600/25 transition hover:bg-[#0f63cc]"
                >
                  Visitar página ↗
                </a>
              </div>
            </div>

            <p className="mt-3 text-center text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
              Aquí siempre es buena noticia
            </p>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#d21f2c] via-white/80 to-[#0d2f6b]"
      />
    </section>
  );
}
