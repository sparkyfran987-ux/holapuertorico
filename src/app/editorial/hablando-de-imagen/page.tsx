
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

type Editorial = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image_url: string | null;
  author: string;
  published_at: string | null;
};

export default async function HablandoDeImagenPage() {
  const supabase = await createClient();

  const { data: editorials, error } = await supabase
    .from("editorials")
    .select(
      "id, title, slug, excerpt, image_url, author, published_at"
    )
    .eq("status", "published")
    .eq("section", "hablando-de-imagen")
    .order("published_at", { ascending: false });

  const posts = (editorials ?? []) as Editorial[];

  return (
    <main className="min-h-screen bg-[#f5f7fb] text-[#071428]">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071428] via-[#102b50] to-[#002868]">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#bf0a30]/20 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-8 sm:py-24">
          <Link
            href="/editorial"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-white/75 transition hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Volver a Editoriales
          </Link>

          <div className="max-w-3xl">
            <span className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              Colección editorial
            </span>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
              Hablando de <span className="text-[#ff536f]">Imagen.</span>
            </h1>

            <div className="mt-6 h-1.5 w-20 rounded-full bg-[#bf0a30]" />

            <p className="mt-6 text-lg leading-relaxed text-white/75 sm:text-xl">
            Un espacio dedicado a conversar sobre salud, bienestar y prevención, abordando temas que nos ayudan a comprender mejor nuestro cuerpo y cuidar nuestra calidad de vida.
            </p>

            <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-white">
              Por Dr. Héctor Galloza
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 sm:px-8 sm:py-20">
        <div className="mb-10 flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#bf0a30]">
              Las publicaciones
            </p>
            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#071428] sm:text-4xl">
              Todos los artículos
            </h2>
          </div>

          <p className="text-sm text-slate-500">
            {posts.length} {posts.length === 1 ? "publicación" : "publicaciones"}
          </p>
        </div>

        {error ? (
          <div className="rounded-2xl border border-red-200 bg-white p-8 text-center shadow-sm">
            <h3 className="text-xl font-bold text-[#071428]">
              No se pudieron cargar las publicaciones
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              Intenta nuevamente más tarde.
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              ✦
            </div>
            <h3 className="mt-6 text-2xl font-black text-[#071428]">
              Próximamente
            </h3>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-slate-500">
              Todavía no hay publicaciones disponibles en Hablando de Imagen.
              Vuelve pronto para descubrir los próximos artículos.
            </p>
            <Link
              href="/editorial"
              className="mt-7 inline-flex rounded-full bg-[#bf0a30] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#970824]"
            >
              Explorar Editoriales
            </Link>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/editorial/${post.slug}`}
                  className="block"
                  aria-label={`Leer ${post.title}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#071428] to-[#31547c]">
                    {post.image_url ? (
                      <img
                        src={post.image_url}
                        alt={post.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className="text-5xl font-black text-white/20">
                          HP
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#071428]/50 to-transparent" />
                    <span className="absolute bottom-4 left-4 rounded-full bg-[#bf0a30] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      Hablando de Imagen
                    </span>
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {post.published_at
                        ? new Date(post.published_at).toLocaleDateString(
                            "es-PR",
                            {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                              timeZone: "America/Puerto_Rico",
                            }
                          )
                        : "Hola! Puerto Rico"}
                    </p>

                    <h3 className="mt-3 line-clamp-2 text-xl font-black leading-snug text-[#071428] transition group-hover:text-[#bf0a30]">
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-500">
                        {post.excerpt}
                      </p>
                    )}

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-semibold text-slate-500">
                        {post.author || "Dr. Héctor Galloza"}
                      </span>
                      <span className="text-sm font-bold text-[#bf0a30]">
                        Leer artículo →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="mt-14 border-t border-slate-200 pt-8">
          <Link
            href="/editorial"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#071428] transition hover:text-[#bf0a30]"
          >
            ← Regresar a todas las editoriales
          </Link>
        </div>
      </section>
    </main>
  );
}
