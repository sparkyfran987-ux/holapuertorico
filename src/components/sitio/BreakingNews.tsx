import Link from "next/link";

interface BreakingNewsProps {
  title?: string;
  slug?: string;
}

export default function BreakingNews({ title, slug }: BreakingNewsProps) {
  if (!title) return null;

  const content = (
    <>
      <span className="flex shrink-0 items-center gap-2 rounded-full bg-rojo px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white shadow-sm shadow-red-600/25">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
        </span>
        Última hora
      </span>

      <span className="truncate text-[13px] font-semibold text-tinta/75">
        {title}
      </span>
    </>
  );

  return (
    <div className="border-b border-black/5 bg-gradient-to-r from-red-50/70 via-white to-white">
      <div className="mx-auto flex max-w-[1500px] items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {slug ? (
          <Link
            href={`/noticias/${slug}`}
            className="flex min-w-0 flex-1 items-center gap-3 transition hover:opacity-80"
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
