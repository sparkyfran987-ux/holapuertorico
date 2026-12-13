import Header from "@/components/sitio/Header";
import BreakingNews from "@/components/sitio/BreakingNews";
import BrandHero from "@/components/sitio/BrandHero";
import Footer from "@/components/sitio/Footer";
import FranjaAuspiciadores from "@/components/sitio/FranjaAuspiciadores";
import FeaturedNews from "@/components/noticias/FeaturedNews";
import FacebookFollow from "@/components/sitio/FacebookFollow";
import SponsorCarouselLoader from "@/components/sitio/SponsorCarouselLoader";

import { createClient } from "@/lib/supabase/server";
import type { NewsArticle } from "@/types/noticias";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("news")
    .select(
      `
        id,
        title,
        slug,
        excerpt,
        content,
        image_url,
        category,
        author,
        status,
        featured,
        breaking,
        published_at,
        created_at,
        updated_at
      `
    )
    .eq("status", "published")
    .or("featured.eq.true,breaking.eq.true")
    .order("published_at", { ascending: false });

  if (error) {
    console.error("Error cargando noticias:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
  }

  const noticias = (data ?? []) as NewsArticle[];

  const featuredNews = noticias.filter((article) => article.featured);
  const breakingNews = noticias.find((article) => article.breaking) ?? null;

  return (
    <div className="min-h-screen bg-marfil text-tinta">
      <Header />

      <SponsorCarouselLoader />

      {breakingNews && (
        <BreakingNews
          title={breakingNews.title}
          slug={breakingNews.slug}
        />
      )}

      <main>
        <BrandHero />

        <FeaturedNews />

        <FranjaAuspiciadores />

        <FacebookFollow />

        <section className="border-t-2 border-tinta bg-marfil">
          <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
                  Contacto
                </p>

                <h2 className="mt-4 text-4xl font-black leading-[0.95] tracking-[-0.045em] sm:text-5xl">
                  Hablemos
                  <span className="block font-serif font-normal italic text-rojo">
                    de tu próxima idea.
                  </span>
                </h2>

                <p className="mt-5 max-w-md text-sm leading-7 text-tinta/55">
                  Publicidad, colaboraciones o cualquier pregunta sobre
                  Hola Puerto Rico. Estamos para ayudarte.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href="mailto:luis@medianaranja.agency"
                  className="group border-2 border-tinta bg-white p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#c1121f]"
                >
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-tinta/35">
                    Correo
                  </p>

                  <p className="mt-3 break-all text-sm font-black text-tinta transition group-hover:text-rojo">
                    luis@medianaranja.agency
                  </p>
                </a>

                <a
                  href="tel:+19395399979"
                  className="group border-2 border-tinta bg-white p-6 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#12306b]"
                >
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-tinta/35">
                    Teléfono
                  </p>

                  <p className="mt-3 text-lg font-black text-tinta transition group-hover:text-azul">
                    (939) 539-9979
                  </p>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
