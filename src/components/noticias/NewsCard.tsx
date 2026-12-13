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
    <article className="group flex h-full flex-col border-2 border-tinta/10 bg-white transition duration-300 hover:border-tinta hover:shadow-[8px_8px_0_0_#0d1420]">
      <Link
        href={`/noticias/${article.slug}`}
        className="relative block overflow-hidden border-b-2 border-tinta/10 bg-crema"
        aria-label={article.title}
      >
        <div className="relative aspect-[4/3] w-full">
          {article.image_url ? (
            <Image
              src={article.image_url}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center px-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-tinta/40">
              Hola Puerto Rico+
            </div>
          )}
        </div>

        <div className="absolute left-0 top-3 flex flex-wrap gap-1">
          {article.breaking && (
            <span className="bg-rojo px-2.5 py-1.5 text-[9px] font-black uppercase tracking-[0.12em] text-white">
              Última hora
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.14em]">
          <Link
            href={`/noticias?categoria=${encodeURIComponent(article.category)}`}
            className="text-rojo transition-colors hover:text-tinta"
          >
            {article.category}
          </Link>

          {date && (
            <>
              <span className="text-tinta/20">•</span>
              <span className="font-bold text-tinta/35">{date}</span>
            </>
          )}
        </div>

        <Link href={`/noticias/${article.slug}`}>
          <h3 className="mt-2.5 text-xl font-black leading-[1.15] tracking-[-0.025em] text-tinta transition-colors group-hover:text-rojo">
            {article.title}
          </h3>
        </Link>

        {article.excerpt && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-6 text-tinta/55">
            {article.excerpt}
          </p>
        )}

        <span className="mt-auto flex items-center gap-2 pt-5 text-[9px] font-black uppercase tracking-[0.16em] text-tinta/40 transition group-hover:text-rojo">
          Leer noticia
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </article>
  );
}
