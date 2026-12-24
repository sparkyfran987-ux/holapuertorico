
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
      className="relative overflow-hidden bg-[#f7f8fc] py-20 sm:py-28"
    >
      {/* Fondos decorativos */}
      <div className="pointer-events-none absolute -right-48 top-20 h-[500px] w-[500px] rounded-full bg-red-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -left-48 top-[45%] h-[500px] w-[500px] rounded-full bg-blue-100/60 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* ENCABEZADO */}
        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-gray-200 bg-white px-5 py-2.5 shadow-sm">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-600" />
            <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#bf0a30]">
              Bienvenido a ¡Hola Puerto Rico!
            </span>
          </div>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-[1.05] tracking-[-0.055em] text-[#071428] sm:text-6xl lg:text-7xl">
            Puerto Rico tiene
            <span className="block bg-gradient-to-r from-[#bf0a30] via-[#d21d40] to-[#002868] bg-clip-text text-transparent">
              mucho que contar.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
            Somos una ventana a nuestra isla. Descubre noticias,
            entretenimiento, gastronomía, destinos e historias
            que celebran todo lo que nos hace únicos.
          </p>
        </div>

        {/* PROMOCIÓN TELEONCE */}
        <div className="relative mb-24 overflow-hidden rounded-[30px] bg-[#071428] shadow-[0_25px_70px_rgba(7,20,40,0.18)]">
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-red-600/20 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-600/20 blur-[80px]" />

          <div className="relative grid items-center gap-10 p-7 sm:p-12 lg:grid-cols-[1.1fr_0.9fr] lg:px-16 lg:py-14">

            {/* Información del programa */}
            <div className="text-center lg:text-left">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/80">
                  ¡También por televisión!
                </span>
              </div>

              <h3 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                ¡Hola Puerto Rico!
                <span className="mt-2 block text-red-400">
                  Ahora por TeleOnce.
                </span>
              </h3>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base lg:mx-0">
                Nuestra isla tiene mucho que contar y queremos
                compartirlo contigo. Disfruta de nuestro programa
                con nuevas historias, destinos y experiencias.
              </p>

              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">

                {/* HORARIO */}
                <div className="rounded-2xl bg-white px-6 py-4 text-center shadow-lg">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-gray-400">
                    Todos los sábados
                  </p>
                  <p className="mt-1 text-3xl font-black tracking-tight text-[#071428]">
                    9:00 AM
                  </p>
                </div>

                {/* TELEONCE */}
                <div className="text-center sm:text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-white/50">
                    Sintoniza por
                  </p>
                  <p className="mt-1 text-3xl font-black tracking-tight text-white">
                    TeleOnce
                  </p>
                  <p className="mt-1 text-xs text-white/50">
                    Tu cita con Puerto Rico cada semana.
                  </p>
                </div>

                {/* VER EN VIVO */}
                <a
                  href="https://bit.ly/holaprtvenvivo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-2xl bg-[#bf0a30] px-7 py-5 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:bg-[#d21d40]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  VER EN VIVO ↗
                </a>

              </div>
            </div>

            {/* Logo oficial de TeleOnce */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-full max-w-[420px] overflow-hidden rounded-[28px] border border-white/15 bg-white p-5 shadow-2xl sm:p-8">
                <div className="flex min-h-[190px] items-center justify-center sm:min-h-[240px]">
                  <img
                    src="/Tele11.webp"
                    alt="Logo oficial de TeleOnce"
                    className="max-h-[220px] w-full object-contain sm:max-h-[270px]"
                  />
                </div>

                <div className="mt-4 border-t border-gray-100 pt-5 text-center">
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                    ¡Hola Puerto Rico!
                  </p>
                  <p className="mt-2 text-lg font-black text-[#071428]">
                    Sábados · 9:00 AM
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* YOUTUBE */}
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                Nuestro contenido digital
              </p>

              <h3 className="mt-3 text-3xl font-black tracking-tight text-[#071428] sm:text-4xl">
                Siempre hay algo que descubrir.
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Explora nuestras producciones en YouTube.
              </p>
            </div>

            <span className="text-xs font-black uppercase tracking-widest text-gray-400">
              HOLA PUERTO RICO TV
            </span>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-gray-200 bg-white p-2 shadow-[0_20px_60px_rgba(7,20,40,0.10)] sm:p-4">

            {/* Encabezado del canal */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-3 py-4 sm:px-5 sm:py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white shadow-lg shadow-red-600/20">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
                  </svg>
                </div>

                <div>
                  <p className="font-black text-[#071428]">
                    Hola Puerto Rico TV
                  </p>
                  <p className="text-xs text-gray-500">
                    Nuestro canal oficial de YouTube
                  </p>
                </div>
              </div>

              <span className="rounded-full bg-red-50 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-red-600">
                Canal oficial
              </span>
            </div>

            {/* Reproductor de YouTube */}
            <div className="relative aspect-video w-full overflow-hidden rounded-[20px] bg-black">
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

            {/* Información y suscripción */}
            <div className="flex flex-col justify-between gap-5 px-3 py-6 sm:flex-row sm:items-center sm:px-5 sm:py-7">
              <div>
                <h4 className="text-xl font-black text-[#071428]">
                  No te pierdas nuestros últimos videos.
                </h4>
                <p className="mt-1 text-sm text-gray-500">
                  Suscríbete y acompáñanos en cada nueva producción.
                </p>
              </div>

              <a
                href="https://www.youtube.com/@holaprtv?sub_confirmation=1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#bf0a30] px-7 py-4 text-xs font-black tracking-wider text-white shadow-lg shadow-red-600/20 transition hover:-translate-y-1 hover:bg-[#a00828]"
              >
                SUSCRÍBETE AL CANAL ↗
              </a>
            </div>
          </div>
        </div>

        {/* EDICIONES ORIGINALES */}
        <div className="mt-28">
          <div className="mb-10">
            <div className="flex gap-2">
              <span className="h-1.5 w-10 rounded-full bg-[#bf0a30]" />
              <span className="h-1.5 w-5 rounded-full bg-[#002868]" />
            </div>

            <p className="mt-6 text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
              Producciones originales
            </p>

            <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h3 className="text-3xl font-black tracking-tight text-[#071428] sm:text-4xl">
                  Nuestras ediciones.
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-7 text-gray-500">
                  Diferentes maneras de descubrir, disfrutar y conectar
                  con todo lo que hace especial a Puerto Rico.
                </p>
              </div>

              <span className="text-xs font-black tracking-widest text-gray-400">
                ORIGINAL DE HOLA PUERTO RICO
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {editions.map((edition) => (
              <article
                key={edition.number}
                className="group relative overflow-hidden rounded-[26px] border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${edition.color}`}
                />

                <div className="flex items-center justify-between">
                  <span className="text-4xl font-black tracking-tighter text-gray-100">
                    {edition.number}
                  </span>

                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${edition.color} text-2xl text-white shadow-lg`}
                  >
                    {edition.icon}
                  </span>
                </div>

                <p className="mt-8 text-[10px] font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                  {edition.category}
                </p>

                <h4 className="mt-3 text-2xl font-black tracking-tight text-[#071428]">
                  {edition.title}
                </h4>

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {edition.description}
                </p>

                <div className="mt-8 border-t border-gray-100 pt-5 text-[10px] font-black uppercase tracking-wider text-gray-400 transition group-hover:text-[#bf0a30]">
                  Una producción de ¡Hola Puerto Rico!
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* TEMAS */}
        <div className="mt-28 grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
              Nuestra esencia
            </p>

            <h3 className="mt-4 text-4xl font-black leading-tight tracking-tight text-[#071428] sm:text-5xl">
              Una isla.
              <span className="block text-[#bf0a30]">
                Miles de historias.
              </span>
            </h3>

            <p className="mt-5 text-base leading-8 text-gray-500">
              Somos una plataforma de comunicación y entretenimiento
              dedicada a compartir lo que sucede, lo que nos apasiona
              y lo que nos representa como puertorriqueños.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {topics.map((topic) => (
              <div
                key={topic.title}
                className="group rounded-[22px] border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-sm font-black text-[#bf0a30]">
                  {topic.icon}
                </span>

                <h4 className="mt-5 text-xl font-black text-[#071428]">
                  {topic.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {topic.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CIERRE */}
        <div className="relative mt-28 overflow-hidden rounded-[30px] bg-[#071428] px-6 py-16 text-center text-white shadow-2xl sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-red-600/20 blur-[90px]" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-blue-600/20 blur-[90px]" />

          <div className="relative">
            <div className="mx-auto mb-6 h-1 w-16 rounded-full bg-[#bf0a30]" />

            <p className="text-xs font-black uppercase tracking-[0.25em] text-red-400">
              ¡Hola Puerto Rico!
            </p>

            <h3 className="mx-auto mt-5 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">
              Nuestra isla. Nuestras historias. Nuestro orgullo.
            </h3>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/60 sm:text-base">
              Seguimos creando contenido para celebrar, descubrir
              y compartir todo lo que hace único a Puerto Rico.
            </p>

            <div className="mt-10 inline-flex flex-col items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-8 py-5">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">
                Nos vemos en televisión
              </span>

              <span className="text-xl font-black text-white">
                Sábados · 9:00 AM · TeleOnce
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
