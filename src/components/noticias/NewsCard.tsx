import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/types/noticias";

interface NewsCardProps {
  article: NewsArticle;
}

export default function NewsCard({ article }: NewsCardProps) {
  const date = article.published_at
    ? new Date(article.published_at).toLocaleDateString("es-PR", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-26px_rgba(10,16,32,0.4)]">
      <Link
        href={`/noticias/${article.slug}`}
        className="relative block overflow-hidden bg-humo"
        aria-label={article.title}
      >
        <div className="relative aspect-[4/3] w-full">
          {article.image_url ? (
            <Image
              src={article.image_url}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-4 text-center text-[10px] font-bold uppercase tracking-[0.18em] text-tinta/35">
              Hola Puerto Rico+
            </div>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/25 to-transparent" />

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-tinta shadow-sm backdrop-blur">
          {article.category}
        </span>

        {article.breaking && (
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-rojo px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-white shadow-sm shadow-red-600/30">
            <span className="h-1 w-1 rounded-full bg-white" />
            Última hora
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.12em]">
          <Link
            href={`/noticias?categoria=${encodeURIComponent(article.category)}`}
            className="text-rojo transition-colors hover:text-[#a8151f]"
          >
            {article.category}
          </Link>

          {date && (
            <>
              <span className="text-tinta/20">•</span>
              <span className="text-tinta/35">{date}</span>
            </>
          )}
        </div>

        <Link href={`/noticias/${article.slug}`}>
          <h3 className="mt-2 text-lg font-black leading-[1.2] tracking-[-0.02em] text-tinta transition-colors group-hover:text-rojo">
            {article.title}
          </h3>
        </Link>

        {article.excerpt && (
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-tinta/50">
            {article.excerpt}
          </p>
        )}

        <span className="mt-auto flex items-center gap-1.5 pt-4 text-[9px] font-bold uppercase tracking-[0.14em] text-tinta/35 transition group-hover:text-rojo">
          Leer noticia
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
