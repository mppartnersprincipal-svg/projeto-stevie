import Image from "next/image";
import Link from "next/link";

export function Logo({
  variant = "full",
  className = "",
  height = 48,
}: {
  variant?: "full" | "mark";
  className?: string;
  height?: number;
}) {
  const isMark = variant === "mark";
  const src = isMark ? "/logo-mark.svg" : "/logo.jpeg";
  const alt = "Noah's Phonics Ark — literacia em inglês para crianças bilíngues";

  return (
    <Link
      href="/"
      aria-label="Noah's Phonics Ark — home"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        width={isMark ? height : height * 2.2}
        height={height}
        priority
        className="object-contain"
        style={{ height, width: "auto" }}
      />
    </Link>
  );
}
