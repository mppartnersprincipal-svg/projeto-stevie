import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "paper2";
  as?: "div" | "article" | "li";
};

export function Card({
  children,
  className = "",
  variant = "default",
  as: Tag = "div",
}: Props) {
  const variantCls =
    variant === "outline"
      ? "bg-paper border border-ink/10"
      : variant === "paper2"
      ? "bg-paper-2 border border-ink/10"
      : "bg-paper-2/60 border border-ink/10";

  return (
    <Tag
      className={`relative rounded-card p-6 sm:p-7 transition-all duration-300 ease-editorial hover:border-ink/20 hover:shadow-editorial-lifted ${variantCls} ${className}`}
    >
      {children}
    </Tag>
  );
}
