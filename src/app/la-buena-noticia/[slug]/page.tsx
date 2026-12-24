
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import Header from "@/components/sitio/Header";
import Footer from "@/components/sitio/Footer";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

interface Noticia {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  image_url: string | null;
  category: string;
  author: string;
  status: string;
  published_at: string | null;
  content: string | null;
  facebook_url: string | null;
}

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

async function obtenerNoticia(slug: string): Promise<Noticia | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("la_buena_noticia")
    .select(
      "id, title, slug, excerpt, image_url, category, author, status, published_at, content, facebook_url"
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Error cargando La Buena Noticia:", error);
    return null;
  }

  return (data ?? null) as Noticia | null;
}

function formatearFecha(fecha: string | null) {
  if (!fecha) return null;

  return new Intl.DateTimeFormat("es-PR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(fecha));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const noticia = await obtenerNoticia(slug);

  if (!noticia) {
    return {
      title: "Noticia no encontrada | Hola Puerto Rico",
    };
  }

  return {
    title: `${noticia.title} | Hola Puerto Rico`,
    description:
      noticia.excerpt ??
      `Lee esta noticia en ¡Hola Puerto Rico!: ${noticia.title}`,
    openGraph: {
      title: noticia.title,
      description: noticia.excerpt ?? noticia.title,
      images: noticia.image_url ? [noticia.image_url] : [],
      type: "article",
    },
  };
}

export default async function NoticiaPage({ params }: PageProps) {
  const { slug } = await params;
  const noticia = await obtenerNoticia(slug);

  if (!noticia) {
    notFound();
  }

  const fecha = formatearFecha(noticia.published_at);

  return (
    <div className="min-h-screen bg-white text-[#071428]">
      <Header />

      <main>
        <section className="relative overflow-hidden bg-[#071428] text-white">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(115deg,#071428_0%,#0b1f4a_60%,#162d4c_100%)]"
          />

          <div className="relative mx-auto max-w-[1000px] px-5 py-12 sm:px-8 sm:py-16">
            <Link
              href="/la-buena-noticia"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/65 transition hover:text-white"
            >
              <span aria-hidden="true">←</span>
              Volver a La Buena Noticia
            </Link>

            <div className="mt-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-[#bf0a30] px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.16em] text-white">
                  La Buena Noticia
                </span>

                <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/55">
                  {noticia.category}
                </span>
              </div>

              <h1 className="mt-7 max-w-4xl text-4xl font-black leading-[1.08] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                {noticia.title}
              </h1>

              {noticia.excerpt && (
                <p className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
                  {noticia.excerpt}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
                    Escrito por
                  </span>
                  <span className="mt-1 block font-bold text-white">
                    {noticia.author}
                  </span>
                </div>

                {fecha && (
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
                      Publicado el
                    </span>
                    <span className="mt-1 block font-semibold text-white">
                      {fecha}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#bf0a30] via-white to-[#002868]" />
        </section>

        <article className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16">
          {noticia.image_url ? (
            <div className="relative mb-10 w-full overflow-hidden rounded-2xl bg-gray-100 shadow-sm">
              <Image
                src={noticia.image_url}
                alt={noticia.title}
                width={1920}
                height={1080}
                priority
                sizes="(max-width: 900px) 100vw, 900px"
                className="block h-auto w-full object-contain"
              />
            </div>
          ) : (
            <div className="mb-10 flex aspect-[16/9] items-center justify-center rounded-2xl bg-[#071428] text-white">
              <span className="text-xl font-black">
                ¡Hola Puerto Rico!
              </span>
            </div>
          )}

          <div className="mx-auto max-w-[760px]">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-[#bf0a30]" />
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#bf0a30]">
                La Buena Noticia
              </p>
            </div>

            {noticia.content ? (
              <div className="whitespace-pre-line break-words text-[16px] leading-[2] text-[#263449] sm:text-[17px]">
                {noticia.content}
              </div>
            ) : (
              <p className="text-base leading-8 text-gray-500">
                El contenido de esta noticia estará disponible próximamente.
              </p>
            )}

            {noticia.facebook_url && (
              <div className="mt-12 border-t border-gray-200 pt-8">
                <a
                  href={noticia.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#1877F2] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#1266d5]"
                >
                  Compartir en Facebook
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}

            <div className="mt-14 border-t border-gray-200 pt-8">
              <Link
                href="/la-buena-noticia"
                className="inline-flex items-center gap-3 rounded-lg bg-[#071428] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#bf0a30]"
              >
                <span aria-hidden="true">←</span>
                Volver a La Buena Noticia
              </Link>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
