import Link from "next/link";

interface BreakingNewsProps {
  title?: string;
  slug?: string;
}

export default function BreakingNews({ title, slug }: BreakingNewsProps) {
  if (!title) return null;

  const content = (
    <>
      <span className="flex shrink-0 items-center gap-2 bg-rojo px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.16em] text-white">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
        Última hora
      </span>

      <span className="truncate text-[13px] font-semibold text-tinta/80">
        {title}
      </span>

      <span
        aria-hidden="true"
        className="ml-auto hidden shrink-0 text-[11px] font-black text-rojo sm:block"
      >
        →
      </span>
    </>
  );

  return (
    <div className="border-b-2 border-tinta bg-crema">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-5 py-2.5 lg:px-8">
        {slug ? (
          <Link
            href={`/noticias/${slug}`}
            className="flex min-w-0 flex-1 items-center gap-3 transition-opacity hover:opacity-80"
          >
            {content}
          </Link>
        ) : (
          <div className="flex min-w-0 flex-1 items-center gap-3">{content}</div>
        )}
      </div>
    </div>
  );
}
