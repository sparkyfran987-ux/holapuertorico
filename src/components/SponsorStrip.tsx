
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Sponsor = {
  id: string;
  name: string;
  image_url: string;
  target_url: string | null;
  sort_order: number;
};

const VISIBLE_SPONSORS = 6;

export default function SponsorStrip() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function loadSponsors() {
      const { data, error } = await supabase
        .from("sponsor_carousel")
        .select("id, name, image_url, target_url, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (!active) return;

      if (error) {
        console.error("Error cargando auspiciadores:", error.message);
        setSponsors([]);
      } else {
        setSponsors((data ?? []) as Sponsor[]);
      }

      setLoading(false);
    }

    void loadSponsors();

    return () => {
      active = false;
    };
  }, []);

  const totalPages = Math.ceil(sponsors.length / VISIBLE_SPONSORS);

  const visibleSponsors = sponsors.slice(
    currentPage * VISIBLE_SPONSORS,
    currentPage * VISIBLE_SPONSORS + VISIBLE_SPONSORS
  );

  function previousPage() {
    setCurrentPage((page) => Math.max(0, page - 1));
  }

  function nextPage() {
    setCurrentPage((page) => Math.min(totalPages - 1, page + 1));
  }

  if (loading || sponsors.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-gray-200 bg-[#f6f8fc] py-12 sm:py-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#bf0a30]">
              Auspiciadores
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-[#071428] sm:text-3xl">
              Quienes hacen esto posible
            </h2>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <span className="mr-1 text-xs font-semibold text-gray-500">
                {currentPage + 1} / {totalPages}
              </span>

              <button
                type="button"
                onClick={previousPage}
                disabled={currentPage === 0}
                aria-label="Auspiciadores anteriores"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 bg-white text-[#071428] transition hover:border-[#bf0a30] hover:bg-[#bf0a30] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={nextPage}
                disabled={currentPage >= totalPages - 1}
                aria-label="Próximos auspiciadores"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#071428] bg-[#071428] text-white transition hover:border-[#bf0a30] hover:bg-[#bf0a30] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          )}
        </div>

        <div
          className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-5"
          aria-live="polite"
        >
          {visibleSponsors.map((sponsor) => {
            const content = (
              <div className="group flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#002868]/30 hover:shadow-lg sm:p-5">
                <img
                  src={sponsor.image_url}
                  alt={sponsor.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-200 group-hover:scale-[1.04]"
                />
              </div>
            );

            return sponsor.target_url ? (
              <Link
                key={sponsor.id}
                href={sponsor.target_url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                aria-label={`Visitar ${sponsor.name}`}
                className="block min-w-0"
              >
                {content}
              </Link>
            ) : (
              <div key={sponsor.id} className="min-w-0">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
