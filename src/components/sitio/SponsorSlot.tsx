import { createClient } from "@/lib/supabase/server";

import SponsorRotator from "@/components/sitio/SponsorRotator";
import SponsorPlaceholder from "@/components/sitio/SponsorPlaceholder";

interface SponsorSlotProps {
  position: string;
  width: 1456 | 1024 | 320 | 160 | 1000;
  height: 180 | 1024 | 1200 | 600 | 1000;
  className?: string;
}

interface Sponsor {
  id: string;
  name: string;
  image_url: string;
  target_url: string | null;
}

export default async function SponsorSlot({
  position,
  width,
  height,
  className = "",
}: SponsorSlotProps) {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("sponsors")
    .select("id, name, image_url, target_url")
    .eq("position", position)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error cargando auspiciadores:", {
      message: error.message,
      details: error.details,
      hint: error.hint,
      code: error.code,
    });
  }

  const sponsors = (data ?? []) as Sponsor[];

  if (sponsors.length === 0) {
    return (
      <SponsorPlaceholder
        width={width}
        height={height}
        className={className}
      />
    );
  }

  return (
    <SponsorRotator
      sponsors={sponsors}
      width={width}
      height={height}
      className={className}
    />
  );
}