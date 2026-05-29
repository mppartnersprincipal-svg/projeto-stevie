export function Eyebrow({
  children,
  className = "",
  tone = "warm",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "warm" | "sage" | "paper";
}) {
  const toneClass =
    tone === "paper"
      ? "text-terracotta-soft"
      : tone === "sage"
      ? "text-sage-deep"
      : "text-terracotta-deep";

  const lineClass =
    tone === "paper"
      ? "bg-terracotta-soft/55"
      : tone === "sage"
      ? "bg-sage/60"
      : "bg-terracotta/55";

  return (
    <span
      className={`eyebrow inline-flex items-center gap-3 ${toneClass} ${className}`}
    >
      <span aria-hidden className={`h-px w-8 ${lineClass}`} />
      {children}
    </span>
  );
}
