type Props = {
  items: string[];
  className?: string;
  durationSeconds?: number;
};

export function Marquee({ items, className = "", durationSeconds = 28 }: Props) {
  // Duplicate the list so the translateX(-50%) loop is seamless.
  const doubled = [...items, ...items];

  return (
    <div
      className={`relative w-full overflow-hidden border-y border-ink/10 bg-paper py-5 ${className}`}
      aria-hidden="true"
    >
      <div
        className="flex w-max gap-12 will-change-transform"
        style={{
          animation: `npa-marquee ${durationSeconds}s linear infinite`,
        }}
      >
        {doubled.map((it, i) => (
          <span
            key={`${it}-${i}`}
            className="font-serif text-lg sm:text-xl text-ink/70 whitespace-nowrap inline-flex items-center gap-12"
          >
            {it}
            <span aria-hidden className="text-sage">
              ·
            </span>
          </span>
        ))}
      </div>

      {/* edge fades pra esconder o "salto" da bordas */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-paper to-transparent" />
    </div>
  );
}
