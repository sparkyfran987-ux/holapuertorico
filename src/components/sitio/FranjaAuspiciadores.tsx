import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function FranjaAuspiciadores() {
  const supabase = await createClient();

  const { data: sponsors, error } = await supabase
    .from("sponsors")
    .select("id, name, image_url, target_url")
    .eq("is_active", true)
    .eq("position", "Inicio - Cintillo de sponsors")
    .order("created_at", { ascending: true })
    .limit(6);

  if (error) {
    console.error("Error cargando auspiciadores:", error.message);
    return null;
  }

  if (!sponsors || sponsors.length === 0) {
    return null;
  }

  return (
    <section className="border-y-2 border-tinta bg-marfil py-12">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="mb-8 flex items-end justify-between gap-4 border-b-2 border-tinta/10 pb-4">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rojo">
              Auspiciadores
            </p>

            <h2 className="mt-2 text-2xl font-black tracking-[-0.03em] text-tinta">
              Quienes hacen esto posible
            </h2>
          </div>

          <span className="hidden text-[9px] font-black uppercase tracking-[0.2em] text-tinta/35 sm:block">
            Hola Puerto Rico+
          </span>
        </div>

        <div className="grid grid-cols-2 items-start gap-4 sm:grid-cols-3 lg:gap-5">
          {sponsors.map((sponsor) => {
            const content = (
              <div className="group mx-auto flex aspect-square w-full max-w-[320px] items-center justify-center overflow-hidden border-2 border-tinta/10 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:border-tinta hover:shadow-[6px_6px_0_0_#0d1420] sm:p-5">
                <img
                  src={sponsor.image_url}
                  alt={sponsor.name}
                  loading="lazy"
                  className="h-full w-full object-contain transition duration-200 group-hover:scale-[1.03]"
                />
              </div>
            );

            if (sponsor.target_url) {
              return (
                <Link
                  key={sponsor.id}
                  href={sponsor.target_url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  aria-label={`Visitar ${sponsor.name}`}
                  className="block w-full"
                >
                  {content}
                </Link>
              );
            }

            return (
              <div key={sponsor.id} className="w-full">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}