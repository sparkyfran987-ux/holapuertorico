import Link from "next/link";

import Header from "@/components/sitio/Header";
import Navbar from "@/components/sitio/Navbar";
import BreakingNews from "@/components/sitio/BreakingNews";
import Footer from "@/components/sitio/Footer";
import SponsorSlot from "@/components/sitio/SponsorSlot";
import NewsCard from "@/components/noticias/NewsCard";

import { createClient } from "@/lib/supabase/server";
import type { NewsArticle, NewsCategory } from "@/types/noticias";

export const dynamic = "force-dynamic";

interface NoticiasPageProps {
  searchParams: Promise<{
    categoria?: string;
  }>;
}

const categories: NewsCategory[] = [
  "Noticias Locales",
  "Entretenimiento",
  "Cultura y Turismo",
  "Política y Gobierno",
  "Internacional",
  "Deportes",
  "Economía y Comercio",
  "Naturaleza y Medio Ambiente",
];

export default async function NoticiasPage({
  searchParams,
}: NoticiasPageProps) {
  const { categoria } = await searchParams;

  const supabase = await createClient();

  let query = supabase
    .from("news")
    .select(
      "id, title, slug, excerpt, content, image_url, category, author, status, featured, breaking, published_at, created_at, updated_at"
    )
    .eq("status", "published")
    .order("published_at", { ascending: false });

  const activeCategory =
    categoria && categories.includes(categoria as NewsCategory)
      ? categoria
      : null;

  if (activeCategory) {
    query = query.eq("category", activeCategory);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error cargando noticias:", error);
  }

  const news = (data ?? []) as NewsArticle[];

  const breakingArticle =
    news.find((article) => article.breaking) ?? null;

  return (
    <div className="min-h-screen bg-white text-tinta">
      <Header />

      <Navbar active="Noticias" />

      {breakingArticle && (
        <BreakingNews
          title={breakingArticle.title}
          slug={breakingArticle.slug}
        />
      )}

      <main>
        {/* BANNER SUPERIOR */}
        <section className="mx-auto max-w-[1500px] px-4 pt-6 sm:px-6 lg:px-8">
          <SponsorSlot
            position="Noticias - Banner"
            width={1456}
            height={180}
          />
        </section>

        {/* ENCABEZADO */}
        <section className="mx-auto max-w-[1500px] px-4 pb-6 pt-10 sm:px-6 lg:px-8">
          <div className="border-b border-black/5 pb-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-humo px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-rojo">
              <span className="h-1.5 w-1.5 rounded-full bg-rojo" />
              Hola Puerto Rico+
            </span>

            <h1 className="mt-4 text-4xl font-black tracking-[-0.045em] text-tinta sm:text-5xl lg:text-6xl">
              Noticias
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-tinta/50 sm:text-base">
              Más contenido • Más Puerto Rico • Siempre contigo
            </p>
          </div>
        </section>

        {/* CATEGORÍAS */}
        <section className="mx-auto max-w-[1500px] px-4 pb-10 sm:px-6 lg:px-8">
          <div className="border-b border-black/5 pb-5">
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.18em] text-tinta/35">
              Explora por categoría
            </p>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/noticias"
                className={`rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition ${
                  !activeCategory
                    ? "bg-rojo text-white shadow-sm shadow-red-600/20"
                    : "bg-humo text-tinta/55 hover:bg-white hover:text-tinta hover:shadow-sm"
                }`}
              >
                Todas
              </Link>

              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <Link
                    key={category}
                    href={`/noticias?categoria=${encodeURIComponent(
                      category
                    )}`}
                    className={`rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] transition ${
                      isActive
                        ? "bg-rojo text-white shadow-sm shadow-red-600/20"
                        : "bg-humo text-tinta/55 hover:bg-white hover:text-tinta hover:shadow-sm"
                    }`}
                  >
                    {category}
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* LISTADO DE NOTICIAS */}
        <section className="mx-auto max-w-[1500px] px-4 pb-16 sm:px-6 lg:px-8">
          {news.length === 0 ? (
            <div className="rounded-3xl border border-black/5 bg-humo py-20 text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-tinta/35">
                {activeCategory
                  ? `Sin noticias en ${activeCategory}`
                  : "No hay noticias publicadas"}
              </p>

              <h2 className="mt-3 text-2xl font-black tracking-[-0.03em] text-tinta">
                Todavía no hay contenido
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-tinta/50">
                Las noticias publicadas desde el administrador aparecerán
                automáticamente aquí.
              </p>

              {activeCategory && (
                <Link
                  href="/noticias"
                  className="mt-6 inline-flex rounded-full bg-tinta px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-rojo"
                >
                  Ver todas las noticias
                </Link>
              )}
            </div>
          ) : (
            <>
              <div className="mb-8 flex items-end justify-between border-b border-black/5 pb-4">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-rojo">
                    {activeCategory
                      ? activeCategory
                      : "Actualidad"}
                  </p>

                  <h2 className="mt-1 text-2xl font-black tracking-[-0.03em] text-tinta sm:text-3xl">
                    {activeCategory
                      ? `Noticias de ${activeCategory}`
                      : "Últimas noticias"}
                  </h2>
                </div>

                <span className="text-[10px] font-bold text-tinta/35">
                  {news.length}{" "}
                  {news.length === 1 ? "noticia" : "noticias"}
                </span>
              </div>

              <div className="grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {news.map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* BANNER INFERIOR */}
        <section className="mx-auto max-w-[1500px] px-4 pb-12 sm:px-6 lg:px-8">
          <SponsorSlot
            position="Noticias - Banner"
            width={1456}
            height={180}
          />
        </section>
      </main>

      <Footer />
    </div>
  );
 }