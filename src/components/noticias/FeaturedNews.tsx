export default function FeaturedNews() {
  const editions = [
    {
      number: "01",
      title: "La Vueltita de Hoy",
      category: "Actualidad",
      description:
        "Un recorrido por lo que está pasando en Puerto Rico. Historias, lugares y acontecimientos que merecen ser compartidos.",
      color: "from-[#bf0a30] to-[#e04455]",
      icon: "✦",
    },
    {
      number: "02",
      title: "Detrás del Sabor",
      category: "Gastronomía",
      description:
        "Descubre los sabores de nuestra isla, conoce sus protagonistas y explora los lugares que mantienen viva nuestra gastronomía.",
      color: "from-[#e99a20] to-[#f5c15c]",
      icon: "✧",
    },
    {
      number: "03",
      title: "En Ruta",
      category: "Exploración",
      description:
        "Nuevos destinos, rincones especiales y experiencias que nos invitan a descubrir Puerto Rico de una manera diferente.",
      color: "from-[#002868] to-[#3474bd]",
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
    <section
      id="destacadas"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-full w-px bg-tinta/10"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        {/* ENCABEZADO */}
        <div className="grid gap-8 border-b-2 border-tinta pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
              01 — Bienvenido
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.05em] text-tinta sm:text-5xl lg:text-7xl">
              Puerto Rico tiene
              <span className="block font-serif font-normal italic tracking-[-0.02em] text-rojo">
                mucho que contar.
              </span>
            </h2>
          </div>

          <div className="lg:pb-2">
            <p className="max-w-md text-sm leading-7 text-tinta/60 sm:text-base">
              Somos una ventana a nuestra isla. Descubre noticias,
              entretenimiento, gastronomía, destinos e historias que celebran
              todo lo que nos hace únicos.
            </p>

            <div className="mt-5 flex gap-2">
              <span className="h-1.5 w-10 bg-rojo" />
              <span className="h-1.5 w-5 bg-azul" />
            </div>
          </div>
        </div>

        {/* PROMOCIÓN TELEONCE */}
        <div className="mt-16 grid overflow-hidden border-2 border-tinta bg-marfil shadow-[12px_12px_0_0_#12306b] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-2 border-2 border-tinta bg-white px-3 py-1.5">
              <span className="h-2 w-2 bg-rojo" />
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-tinta/70">
                ¡También por televisión!
              </span>
            </div>

            <h3 className="mt-6 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-tinta sm:text-5xl">
              ¡Hola Puerto Rico!
              <span className="mt-2 block font-serif font-normal italic text-rojo">
                Ahora por TeleOnce.
              </span>
            </h3>

            <p className="mt-5 max-w-xl text-sm leading-7 text-tinta/60 sm:text-base">
              Nuestra isla tiene mucho que contar y queremos compartirlo
              contigo. Disfruta de nuestro programa con nuevas historias,
              destinos y experiencias.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <div className="border-2 border-tinta bg-white px-5 py-4">
                <p className="text-[9px] font-black uppercase tracking-[0.18em] text-tinta/40">
                  Todos los sábados
                </p>
                <p className="mt-1 text-3xl font-black tracking-tight text-tinta">
                  9:00 AM
                </p>
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-tinta/40">
                  Sintoniza por
                </p>
                <p className="mt-1 text-2xl font-black tracking-tight text-tinta">
                  TeleOnce
                </p>
                <p className="mt-0.5 text-xs text-tinta/50">
                  Tu cita con Puerto Rico cada semana.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center border-t-2 border-tinta bg-white p-6 sm:p-8 lg:border-l-2 lg:border-t-0">
            <div className="w-full max-w-[380px]">
              <img
                src="/Tele11.webp"
                alt="Logo oficial de TeleOnce"
                className="mx-auto max-h-[220px] w-full object-contain sm:max-h-[250px]"
              />

              <div className="mt-5 border-t-2 border-tinta pt-4 text-center">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-rojo">
                  ¡Hola Puerto Rico!
                </p>
                <p className="mt-1 text-lg font-black text-tinta">
                  Sábados · 9:00 AM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* YOUTUBE */}
        <div className="mt-24">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
                02 — Nuestro contenido digital
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.04em] text-tinta sm:text-4xl">
                Siempre hay algo que descubrir.
              </h3>

              <p className="mt-2 text-sm text-tinta/50">
                Explora nuestras producciones en YouTube.
              </p>
            </div>

            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-tinta/35">
              Hola Puerto Rico TV
            </span>
          </div>

          <div className="overflow-hidden border-2 border-tinta bg-white">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-tinta/10 px-4 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-rojo text-white">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </div>

                <div>
                  <p className="font-black text-tinta">Hola Puerto Rico TV</p>
                  <p className="text-xs text-tinta/50">
                    Nuestro canal oficial de YouTube
                  </p>
                </div>
              </div>

              <span className="border-2 border-tinta px-3 py-1 text-[9px] font-black uppercase tracking-[0.14em] text-tinta">
                Canal oficial
              </span>
            </div>

            <div className="relative aspect-video w-full overflow-hidden bg-black">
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

            <div className="flex flex-col justify-between gap-5 px-4 py-6 sm:flex-row sm:items-center sm:px-6">
              <div>
                <h4 className="text-lg font-black text-tinta">
                  No te pierdas nuestros últimos videos.
                </h4>
                <p className="mt-1 text-sm text-tinta/50">
                  Suscríbete y acompáñanos en cada nueva producción.
                </p>
              </div>

              <a
                href="https://www.youtube.com/@holaprtv?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 border-2 border-tinta bg-rojo px-6 py-3.5 text-[10px] font-black uppercase tracking-[0.14em] text-white shadow-[4px_4px_0_0_#0d1420] transition hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_#0d1420]"
              >
                Suscríbete al canal ↗
              </a>
            </div>
          </div>
        </div>

        {/* EDICIONES ORIGINALES */}
        <div className="mt-24">
          <div className="mb-10 grid gap-6 border-b-2 border-tinta pb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
                03 — Producciones originales
              </p>

              <h3 className="mt-4 text-3xl font-black tracking-[-0.04em] text-tinta sm:text-4xl">
                Nuestras ediciones.
              </h3>
            </div>

            <p className="max-w-xl text-sm leading-7 text-tinta/55 sm:text-base lg:pb-1">
              Diferentes maneras de descubrir, disfrutar y conectar con todo lo
              que hace especial a Puerto Rico.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {editions.map((edition) => (
              <article
                key={edition.number}
                className="group relative overflow-hidden border-2 border-tinta bg-white transition duration-300 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#0d1420]"
              >
                <div
                  className={`h-1.5 w-full bg-gradient-to-r ${edition.color}`}
                />

                <div className="p-7">
                  <div className="flex items-start justify-between">
                    <span className="text-5xl font-black leading-none tracking-tighter text-tinta/10">
                      {edition.number}
                    </span>

                    <span
                      className={`flex h-11 w-11 items-center justify-center bg-gradient-to-br ${edition.color} text-xl text-white`}
                    >
                      {edition.icon}
                    </span>
                  </div>

                  <p className="mt-8 text-[9px] font-black uppercase tracking-[0.2em] text-rojo">
                    {edition.category}
                  </p>

                  <h4 className="mt-2 text-2xl font-black tracking-[-0.02em] text-tinta">
                    {edition.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-tinta/55">
                    {edition.description}
                  </p>

                  <div className="mt-7 border-t-2 border-tinta/10 pt-4 text-[9px] font-black uppercase tracking-[0.14em] text-tinta/35 transition group-hover:text-rojo">
                    Una producción de ¡Hola Puerto Rico!
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* TEMAS */}
        <div className="mt-24 grid gap-10 border-t-2 border-tinta pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
              04 — Nuestra esencia
            </p>

            <h3 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.04em] text-tinta sm:text-5xl">
              Una isla.
              <span className="block font-serif font-normal italic text-rojo">
                Miles de historias.
              </span>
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
                className="group border-2 border-tinta/10 bg-marfil p-6 transition duration-300 hover:-translate-y-1 hover:border-tinta hover:bg-white"
              >
                <span className="text-[10px] font-black tracking-[0.16em] text-rojo">
                  {topic.icon}
                </span>

                <h4 className="mt-4 text-xl font-black text-tinta">
                  {topic.title}
                </h4>

                <p className="mt-2 text-sm leading-7 text-tinta/55">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CIERRE */}
        <div className="relative mt-24 overflow-hidden border-2 border-tinta bg-tinta px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div aria-hidden="true" className="filete-pr absolute inset-x-0 top-0 h-1.5" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-[90px]" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[90px]" />

          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/45">
              ¡Hola Puerto Rico!
            </p>

            <h3 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-[0.98] tracking-[-0.04em] sm:text-5xl">
              Nuestra isla. Nuestras historias.
              <span className="block font-serif font-normal italic text-[#ff8a95]">
                Nuestro orgullo.
              </span>
            </h3>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              Seguimos creando contenido para celebrar, descubrir y compartir
              todo lo que hace único a Puerto Rico.
            </p>

            <div className="mt-10 inline-flex flex-col items-center gap-1 border-2 border-white/20 bg-white/5 px-8 py-5">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white/50">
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
