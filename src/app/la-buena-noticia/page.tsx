
import Image from "next/image";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import Header from "@/components/sitio/Header";
import Footer from "@/components/sitio/Footer";

export const dynamic = "force-dynamic";

interface Noticia {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image_url: string | null;
  category: string;
  author: string;
  published_at: string | null;
  featured: boolean;
  breaking: boolean;
}

function formatearFecha(fecha: string | null) {
  if (!fecha) return "";

  return new Intl.DateTimeFormat("es-PR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(fecha));
}

async function obtenerNoticias(): Promise<Noticia[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("la_buena_noticia")
    .select(
      "id, title, slug, excerpt, image_url, category, author, published_at, featured, breaking"
    )
    .eq("status", "published")
    .not("published_at", "is", null)
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error obteniendo La Buena Noticia:", error);
    return [];
  }

  return (data ?? []) as Noticia[];
}

export default async function LaBuenaNoticiaPage() {
  const noticias = await obtenerNoticias();

  const noticiaPrincipal =
    noticias.find((noticia) => noticia.featured) ?? noticias[0];

  const otrasNoticias = noticias.filter(
    (noticia) => noticia.id !== noticiaPrincipal?.id
  );

  return (
    <div className="min-h-screen bg-[#f5f7fa] text-[#071428]">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#071428] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(65,90,119,0.35),transparent_45%),linear-gradient(120deg,#071428,#102746)]"
          />

          <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
            <div className="max-w-3xl">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-1 w-10 rounded-full bg-[#bf0a30]" />
                <span className="text-xs font-black uppercase tracking-[0.25em] text-white/60">
                  ¡Hola Puerto Rico!
                </span>
              </div>

              <h1 className="text-5xl font-black tracking-[-0.05em] sm:text-6xl lg:text-7xl">
                La Buena
                <span className="block text-[#e0e8f2]">Noticia.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/65 sm:text-lg">
                Historias, acontecimientos y noticias que mantienen a Puerto
                Rico informado. Conoce lo que está pasando.
              </p>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#bf0a30] via-white to-[#002868]" />
        </section>

        {/* CONTENIDO */}
        <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                La Buena Noticia
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">
                Nuestras publicaciones
              </h2>
            </div>

            <p className="text-sm font-medium text-gray-500">
              {noticias.length}{" "}
              {noticias.length === 1
                ? "publicación"
                : "publicaciones"}
            </p>
          </div>

          {noticias.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white px-6 py-20 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#071428] text-2xl text-white">
                !
              </div>

              <h3 className="mt-6 text-2xl font-black">
                Próximamente
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                Estamos preparando nuevas publicaciones para La Buena Noticia.
                Vuelve pronto para conocer las novedades.
              </p>
            </div>
          ) : (
            <>
              {/* PUBLICACIÓN PRINCIPAL */}
              {noticiaPrincipal && (
                <Link
                  href={`/la-buena-noticia/${noticiaPrincipal.slug}`}
                  className="group grid overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-xl lg:grid-cols-2"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#102746] lg:aspect-auto lg:min-h-[430px]">
                    {noticiaPrincipal.image_url ? (
                      <Image
                        src={noticiaPrincipal.image_url}
                        alt={noticiaPrincipal.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xl font-black text-white">
                        ¡Hola Puerto Rico!
                      </div>
                    )}

                    {noticiaPrincipal.breaking && (
                      <span className="absolute left-5 top-5 rounded-full bg-[#bf0a30] px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white">
                        Última hora
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#bf0a30]/10 px-3 py-1.5 text-[10px] font-black uppercase tracking-widest text-[#bf0a30]">
                        {noticiaPrincipal.category}
                      </span>

                      {noticiaPrincipal.featured && (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                          Destacada
                        </span>
                      )}
                    </div>

                    <h3 className="mt-6 text-3xl font-black leading-tight tracking-tight transition group-hover:text-[#bf0a30] sm:text-4xl">
                      {noticiaPrincipal.title}
                    </h3>

                    {noticiaPrincipal.excerpt && (
                      <p className="mt-5 line-clamp-4 text-base leading-8 text-gray-500">
                        {noticiaPrincipal.excerpt}
                      </p>
                    )}

                    <div className="mt-8 border-t border-gray-100 pt-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-bold text-[#071428]">
                            {noticiaPrincipal.author}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {formatearFecha(noticiaPrincipal.published_at)}
                          </p>
                        </div>

                        <span className="text-sm font-black text-[#bf0a30]">
                          Leer publicación →
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* DEMÁS PUBLICACIONES */}
              {otrasNoticias.length > 0 && (
                <div className="mt-16">
                  <div className="mb-7 flex items-center gap-4">
                    <h2 className="text-2xl font-black tracking-tight">
                      Más de La Buena Noticia
                    </h2>
                    <div className="h-px flex-1 bg-gray-200" />
                  </div>

                  <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                    {otrasNoticias.map((noticia) => (
                      <Link
                        key={noticia.id}
                        href={`/la-buena-noticia/${noticia.slug}`}
                        className="group overflow-hidden rounded-xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-[#102746]">
                          {noticia.image_url ? (
                            <Image
                              src={noticia.image_url}
                              alt={noticia.title}
                              fill
                              sizes="(max-width: 768px) 100vw, 33vw"
                              className="object-cover transition duration-700 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-sm font-black text-white">
                              ¡Hola Puerto Rico!
                            </div>
                          )}

                          {noticia.breaking && (
                            <span className="absolute left-4 top-4 rounded-full bg-[#bf0a30] px-3 py-1.5 text-[9px] font-black uppercase tracking-widest text-white">
                              Última hora
                            </span>
                          )}
                        </div>

                        <div className="p-6">
                          <span className="text-[10px] font-black uppercase tracking-widest text-[#bf0a30]">
                            {noticia.category}
                          </span>

                          <h3 className="mt-3 line-clamp-3 text-xl font-black leading-snug transition group-hover:text-[#bf0a30]">
                            {noticia.title}
                          </h3>

                          {noticia.excerpt && (
                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-500">
                              {noticia.excerpt}
                            </p>
                          )}

                          <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                            <span className="text-xs font-semibold text-gray-500">
                              {noticia.author}
                            </span>

                            <span className="text-xs font-bold text-[#bf0a30]">
                              Leer →
                            </span>
                          </div>

                          <p className="mt-2 text-[11px] text-gray-400">
                            {formatearFecha(noticia.published_at)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
