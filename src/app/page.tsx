
import Link from "next/link";

const adminSections = [
  {
    category: "Contenido",
    title: "Editoriales",
    description:
      "Crea, edita, publica y administra los editoriales de Hola Puerto Rico+.",
    href: "/admin/editoriales",
    action: "Administrar editoriales",
    icon: "✍️",
    color: "#071428",
    number: "01",
  },
  {
    category: "Publicidad",
    title: "Auspiciadores",
    description:
      "Administra los logos, enlaces, orden y visibilidad de los auspiciadores de la franja.",
    href: "/admin/auspiciadores-franja",
    action: "Administrar auspiciadores",
    icon: "📢",
    color: "#bf0a30",
    number: "02",
  },
  {
    category: "Página principal",
    title: "La Buena Noticia",
    description:
      "Administra el logo del patrocinador que aparece debajo del botón de La Buena Noticia en el hero.",
    href: "/admin/la-buena-noticia",
    action: "Administrar patrocinador",
    icon: "⭐",
    color: "#002868",
    number: "03",
  },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#f5f6f8]">
      {/* Encabezado */}
      <header className="relative overflow-hidden bg-[#071428] text-white">
        <div className="absolute inset-0 opacity-[0.06]">
          <div className="absolute -right-24 -top-40 h-[420px] w-[420px] rounded-full border-[70px] border-white" />
          <div className="absolute -right-5 -top-20 h-[280px] w-[280px] rounded-full border border-white" />
        </div>

        <div className="relative mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="flex items-center gap-3">
            <span className="h-1 w-10 rounded-full bg-[#bf0a30]" />
            <p className="text-xs font-black uppercase tracking-[0.24em] text-white/65">
              Hola Puerto Rico+
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
                Administración
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/60 sm:text-base">
                Bienvenido al centro de administración. Selecciona el área
                que deseas gestionar.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:border-white/50 hover:bg-white/10"
            >
              <span>←</span>
              Volver al sitio
            </Link>
          </div>
        </div>

        <div className="h-1 w-full bg-gradient-to-r from-[#002868] via-[#bf0a30] to-[#002868]" />
      </header>

      {/* Contenido */}
      <section className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
            Panel de control
          </p>
          <h2 className="mt-2 text-2xl font-black tracking-tight text-[#071428]">
            ¿Qué deseas administrar?
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {adminSections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl sm:p-8"
            >
              {/* Número decorativo */}
              <span className="absolute right-6 top-5 text-5xl font-black tracking-tighter text-gray-100 transition group-hover:text-gray-200">
                {section.number}
              </span>

              {/* Icono */}
              <div
                className="relative flex h-14 w-14 items-center justify-center rounded-xl text-2xl text-white shadow-sm"
                style={{ backgroundColor: section.color }}
              >
                {section.icon}
              </div>

              {/* Información */}
              <div className="relative mt-7">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                  {section.category}
                </p>

                <h3 className="mt-2 text-2xl font-black tracking-tight text-[#071428]">
                  {section.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {section.description}
                </p>
              </div>

              {/* Acción */}
              <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-6">
                <span className="text-sm font-bold text-[#071428] transition group-hover:text-[#bf0a30]">
                  {section.action}
                </span>

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-lg text-[#071428] transition group-hover:bg-[#071428] group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Pie */}
        <div className="mt-12 border-t border-gray-200 pt-6">
          <p className="text-center text-xs font-medium text-gray-400">
            Hola Puerto Rico+ · Panel de Administración
          </p>
        </div>
      </section>
    </main>
  );
}
