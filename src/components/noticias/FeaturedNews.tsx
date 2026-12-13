export default function FeaturedNews() {
  const editions = [
    {
      number: "01",
      title: "La Vueltita de Hoy",
      category: "Actualidad",
      description:
        "Un recorrido por lo que está pasando en Puerto Rico. Historias, lugares y acontecimientos que merecen ser compartidos.",
      color: "from-[#d21f2c] to-[#f2636d]",
      icon: "✦",
    },
    {
      number: "02",
      title: "Detrás del Sabor",
      category: "Gastronomía",
      description:
        "Descubre los sabores de nuestra isla, conoce sus protagonistas y explora los lugares que mantienen viva nuestra gastronomía.",
      color: "from-[#e99a20] to-[#f7c96b]",
      icon: "✧",
    },
    {
      number: "03",
      title: "En Ruta",
      category: "Exploración",
      description:
        "Nuevos destinos, rincones especiales y experiencias que nos invitan a descubrir Puerto Rico de una manera diferente.",
      color: "from-[#0d2f6b] to-[#3d78d1]",
      icon: "✦",
    },
  ];

  const topics = [
    {
      title: "Noticias",
      description: "Lo que sucede en Puerto Rico y sus comunidades.",
      icon: "01",
    },
    {
      title: "Entretenimiento",
      description: "Artistas, música, espectáculos y cultura popular.",
      icon: "02",
    },
    {
      title: "Deportes",
      description: "Eventos, resultados y protagonistas del deporte.",
      icon: "03",
    },
    {
      title: "Comunidad",
      description: "Historias, iniciativas y contenido de nuestra gente.",
      icon: "04",
    },
  ];

  return (
    <section id="destacadas" className="relative overflow-hidden bg-humo py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-red-100/60 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[420px] w-[420px] rounded-full bg-blue-100/70 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* Encabezado */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-rojo shadow-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rojo opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rojo" />
            </span>
            Bienvenido a ¡Hola Puerto Rico!
          </span>

          <h2 className="mt-6 text-[clamp(2.2rem,5.5vw,4.2rem)] font-black leading-[1.02] tracking-[-0.05em] text-tinta">
            Puerto Rico tiene
            <span className="block bg-gradient-to-r from-[#d21f2c] via-[#e5484d] to-[#0d2f6b] bg-clip-text text-transparent">
              mucho que contar.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-tinta/55 sm:text-lg">
            Somos una ventana a nuestra isla. Descubre noticias,
            entretenimiento, gastronomía, destinos e historias que celebran todo
            lo que nos hace únicos.
          </p>
        </div>

        {/* TeleOnce */}
        <div className="relative mt-14 overflow-hidden rounded-[2rem] bg-tinta shadow-[0_30px_80px_-30px_rgba(10,16,32,0.55)]">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#d21f2c]/25 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#0d2f6b]/40 blur-[100px]"
          />

          <div className="relative grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-14 lg:py-12">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/70 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                ¡También por televisión!
              </span>

              <h3 className="mt-6 text-3xl font-black leading-[1.04] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                ¡Hola Puerto Rico!
                <span className="mt-1.5 block text-[#ff8a95]">
                  Ahora por TeleOnce.
                </span>
              </h3>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
                Nuestra isla tiene mucho que contar y queremos compartirlo
                contigo. Disfruta de nuestro programa con nuevas historias,
                destinos y experiencias.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <div className="rounded-2xl bg-white px-5 py-4 shadow-lg">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-tinta/40">
                    Todos los sábados
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-tinta">
                    9:00 AM
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/40">
                    Sintoniza por
                  </p>
                  <p className="mt-1 text-2xl font-black tracking-tight text-white">
                    TeleOnce
                  </p>
                  <p className="mt-0.5 text-xs text-white/40">
                    Tu cita con Puerto Rico cada semana.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-[360px] overflow-hidden rounded-[1.75rem] border border-white/10 bg-white p-5 shadow-2xl sm:p-7">
                <div className="flex min-h-[160px] items-center justify-center sm:min-h-[190px]">
                  <img
                    src="/Tele11.webp"
                    alt="Logo oficial de TeleOnce"
                    className="max-h-[180px] w-full object-contain sm:max-h-[210px]"
                  />
                </div>

                <div className="mt-4 border-t border-black/5 pt-4 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-rojo">
                    ¡Hola Puerto Rico!
                  </p>
                  <p className="mt-1 text-base font-black text-tinta">
                    Sábados · 9:00 AM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* YouTube */}
        <div className="mt-20">
          <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-azul">
                Nuestro contenido digital
              </p>

              <h3 className="mt-3 text-2xl font-black tracking-[-0.03em] text-tinta sm:text-3xl">
                Siempre hay algo que descubrir.
              </h3>

              <p className="mt-1.5 text-sm text-tinta/50">
                Explora nuestras producciones en YouTube.
              </p>
            </div>

            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-tinta/30">
              Hola Puerto Rico TV
            </span>
          </div>

          <div className="overflow-hidden rounded-[1.75rem] border border-black/5 bg-white p-2 shadow-[0_20px_60px_-30px_rgba(10,16,32,0.3)] sm:p-3">
            <div className="flex flex-wrap items-center justify-between gap-4 px-3 py-3.5 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-600 text-white shadow-lg shadow-red-600/25">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </div>

                <div>
                  <p className="font-bold text-tinta">Hola Puerto Rico TV</p>
                  <p className="text-xs text-tinta/45">
                    Nuestro canal oficial de YouTube
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-red-50 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-red-600">
                Canal oficial
              </span>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-[1.25rem] bg-black">
              <iframe
                src="https://www.youtube.com/embed?listType=playlist&list=UU1eYBIuG7c9ruG4TDgEHw4w"
                title="Hola Puerto Rico TV - Canal oficial"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col justify-between gap-5 px-3 py-5 sm:flex-row sm:items-center sm:px-5">
              <div>
                <h4 className="text-lg font-black text-tinta">
                  No te pierdas nuestros últimos videos.
                </h4>
                <p className="mt-1 text-sm text-tinta/45">
                  Suscríbete y acompáñanos en cada nueva producción.
                </p>
              </div>

              <a
                href="https://www.youtube.com/@holaprtv?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-rojo px-6 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-lg shadow-red-600/25 transition hover:-translate-y-0.5 hover:bg-[#b81a25]"
              >
                Suscríbete al canal
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Ediciones */}
        <div className="mt-20">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex gap-1.5">
                <span className="h-1 w-8 rounded-full bg-rojo" />
                <span className="h-1 w-4 rounded-full bg-azul" />
              </div>

              <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.2em] text-azul">
                Producciones originales
              </p>

              <h3 className="mt-2 text-2xl font-black tracking-[-0.03em] text-tinta sm:text-3xl">
                Nuestras ediciones.
              </h3>
            </div>

            <p className="max-w-md text-sm leading-7 text-tinta/50 sm:text-right">
              Diferentes maneras de descubrir, disfrutar y conectar con todo lo
              que hace especial a Puerto Rico.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {editions.map((edition) => (
              <article
                key={edition.number}
                className="group relative overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(10,16,32,0.35)]"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${edition.color}`}
                />

                <div className="p-7">
                  <div className="flex items-start justify-between">
                    <span className="text-4xl font-black leading-none tracking-tighter text-tinta/10">
                      {edition.number}
                    </span>

                    <span
                      className={`grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br ${edition.color} text-xl text-white shadow-lg`}
                    >
                      {edition.icon}
                    </span>
                  </div>

                  <p className="mt-7 text-[9px] font-bold uppercase tracking-[0.18em] text-rojo">
                    {edition.category}
                  </p>

                  <h4 className="mt-2 text-xl font-black tracking-[-0.02em] text-tinta">
                    {edition.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-tinta/50">
                    {edition.description}
                  </p>

                  <div className="mt-6 border-t border-black/5 pt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-tinta/30 transition group-hover:text-rojo">
                    Una producción de ¡Hola Puerto Rico!
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Esencia */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-azul">
              Nuestra esencia
            </p>

            <h3 className="mt-3 text-3xl font-black leading-[1.05] tracking-[-0.04em] text-tinta sm:text-4xl">
              Una isla.
              <span className="block text-rojo">Miles de historias.</span>
            </h3>

            <p className="mt-5 max-w-md text-base leading-8 text-tinta/55">
              Somos una plataforma de comunicación y entretenimiento dedicada a
              compartir lo que sucede, lo que nos apasiona y lo que nos
              representa como puertorriqueños.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <div
                key={topic.title}
                className="group rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-[10px] font-black tracking-[0.14em] text-rojo">
                  {topic.icon}
                </span>

                <h4 className="mt-4 text-lg font-black text-tinta">
                  {topic.title}
                </h4>

                <p className="mt-2 text-sm leading-7 text-tinta/50">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cierre */}
        <div className="relative mt-20 overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#071428_0%,#0b2352_55%,#0d2f6b_100%)] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#d21f2c]/25 blur-[90px]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#d21f2c]/25 blur-[90px]"
          />

          <div className="relative">
            <div className="mx-auto mb-6 h-1 w-14 rounded-full bg-gradient-to-r from-[#d21f2c] to-[#3d78d1]" />

            <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#9db9ef]">
              ¡Hola Puerto Rico!
            </p>

            <h3 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-[1.06] tracking-[-0.03em] sm:text-4xl lg:text-5xl">
              Nuestra isla. Nuestras historias. Nuestro orgullo.
            </h3>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/55 sm:text-base">
              Seguimos creando contenido para celebrar, descubrir y compartir
              todo lo que hace único a Puerto Rico.
            </p>

            <div className="mt-9 inline-flex flex-col items-center gap-1 rounded-2xl border border-white/10 bg-white/[0.06] px-8 py-5 backdrop-blur">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-white/45">
                Nos vemos en televisión
              </span>

              <span className="text-lg font-black text-white sm:text-xl">
                Sábados · 9:00 AM · TeleOnce
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
