interface SponsorPlaceholderProps {
  width: 1456 | 1024 | 320 | 160 | 1000;
  height: 180 | 1024 | 1200 | 600 | 1000;
  className?: string;
}

export default function SponsorPlaceholder({
  width,
  height,
  className = "",
}: SponsorPlaceholderProps) {
  return (
    <div
      className={`flex w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-black/10 bg-humo ${className}`}
      style={{
        maxWidth: `${width}px`,
        aspectRatio: `${width} / ${height}`,
      }}
    >
      <div className="px-4 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-tinta/30">
          Espacio para auspiciador
        </p>

        <p className="mt-1 text-[9px] font-medium text-tinta/25">
          {width} × {height}
        </p>
      </div>
    </div>
  );
}