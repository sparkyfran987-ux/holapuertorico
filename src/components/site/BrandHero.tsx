
import Image from "next/image";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import {
  LA_BUENA_NOTICIA_POSITION,
  type HeroSponsor,
} from "@/lib/laBuenaNoticia";

export default async function BrandHero() {
  const supabase = await createClient();

  const [
    { data: sponsorData, error: sponsorError },
    { data: newsData, error: newsError },
  ] = await Promise.all([
    supabase
      .from("sponsors")
      .select("name, image_url, target_url")
      .eq("position", LA_BUENA_NOTICIA_POSITION)
      .eq("is_active", true)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),

    supabase
      .from("la_buena_noticia")
      .select("slug")
      .eq("status", "published")
      .not("published_at", "is", null)
      .order("published_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  if (sponsorError) {
    console.error(
      "Error cargando patrocinador de La Buena Noticia:",
      sponsorError
    );
  }

  if (newsError) {
    console.error(
      "Error cargando la noticia más reciente:",
      newsError
    );
  }

  const patrocinador = (sponsorData ?? null) as HeroSponsor | null;
  const noticiaReciente = newsData ?? null;

  const enlaceBuenaNoticia = noticiaReciente?.slug
    ? `/la-buena-noticia/${noticiaReciente.slug}`
    : "/la-buena-noticia";

  return (
    <section className="relative isolate overflow-hidden bg-[#071428] text-white">
      {/* Fondo */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(120deg,#071428_0%,#102b4c_55%,#071428_100%)]"
      />

      <div
        aria-hidden="true"
        className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#244d78]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          {/* IZQUIERDA */}
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-9 rounded-full bg-[#bf0a30]" />

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">
                Medio digital de Puerto Rico
              </p>
            </div>

            <h1 className="mt-8 text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[86px]">
              Hola
              <span className="mt-2 block text-[#e8edf5]">
                Puerto Rico<span className="text-[#bf0a30]">.</span>
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
              Noticias locales, cultura, entretenimiento y todo lo que
              mueve a nuestra isla. Claro, cercano y siempre contigo.
            </p>

            {/* Acciones */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={enlaceBuenaNoticia}
                className="inline-flex items-center gap-3 rounded-lg bg-[#bf0a30] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#d20b36]"
              >
                La Buena Noticia
                <span aria-hidden="true">→</span>
              </Link>

              <a
                href="https://www.facebook.com/holapuertoricotv"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white/5"
              >
                Síguenos en Facebook
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {/* PATROCINADOR */}
            {patrocinador && (
              <div className="mt-9 max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#bf0a30]" />

                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/55">
                    La Buena Noticia es presentada por
                  </p>
                </div>

                <div className="mt-4 flex min-h-[100px] w-fit max-w-full items-center rounded-xl border border-white/10 bg-white/[0.07] px-7 py-5 shadow-lg backdrop-blur-sm transition hover:border-white/20 hover:bg-white/[0.10]">
                  {patrocinador.target_url ? (
                    <a
                      href={patrocinador.target_url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      aria-label={`Visitar ${patrocinador.name}`}
                      className="flex items-center justify-center"
                    >
                      <img
                        src={patrocinador.image_url}
                        alt={patrocinador.name}
                        className="block max-h-[72px] w-auto max-w-[260px] object-contain"
                      />
                    </a>
                  ) : (
                    <img
                      src={patrocinador.image_url}
                      alt={patrocinador.name}
                      className="block max-h-[72px] w-auto max-w-[260px] object-contain"
                    />
                  )}
                </div>
              </div>
            )}

            {/* IDENTIDAD DE MARCA */}
            <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-7">
              <Image
                src="/logo.png"
                alt="Hola Puerto Rico"
                width={150}
                height={60}
                priority
                className="h-auto w-[115px] object-contain brightness-0 invert"
              />

              <div className="h-10 w-px bg-white/20" />

              <p className="text-xs leading-5 text-white/50">
                Aquí siempre es buena noticia.
                <span className="block">
                  Más contenido • Más Puerto Rico
                </span>
              </p>
            </div>
          </div>

          {/* DERECHA: FACEBOOK */}
          <div className="min-w-0">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ff647f]">
                  Nuestra comunidad
                </p>

                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                  Síguenos en Facebook
                </h2>

                <p className="mt-2 text-sm text-white/55">
                  Descubre nuestras publicaciones y novedades.
                </p>
              </div>

              <a
                href="https://www.facebook.com/holapuertoricotv"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-sm font-bold text-white/80 transition hover:text-white"
              >
                Ver página ↗
              </a>
            </div>

            <div className="mx-auto w-full max-w-[500px] overflow-hidden rounded-xl bg-white p-2 shadow-[0_15px_45px_rgba(0,0,0,0.22)]">
              <iframe
                src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fholapuertoricotv&tabs=timeline&width=500&height=600&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=true"
                title="Publicaciones de Facebook de Hola Puerto Rico"
                width="500"
                height="600"
                style={{
                  border: "none",
                  overflow: "hidden",
                  width: "100%",
                  height: "600px",
                  display: "block",
                  margin: "0 auto",
                }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              />
            </div>

            <p className="mt-4 text-center text-xs text-white/40">
              Conectando con Puerto Rico.
            </p>
          </div>
        </div>
      </div>

      {/* Bandera de Puerto Rico */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/3 bg-[#bf0a30]" />
        <div className="w-1/3 bg-white" />
        <div className="w-1/3 bg-[#002868]" />
      </div>
    </section>
  );
}
