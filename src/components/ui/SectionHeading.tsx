import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
};

/** Eyebrow + large heading + intro paragraph — the pattern that opens almost every section in the design. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className = "",
  as: Heading = "h2",
}: Props) {
  const centered = align === "center";
  const color = tone === "light" ? "text-white" : "text-navy-950";

  return (
    <div
      className={`flex flex-col gap-[30px] ${centered ? "mx-auto items-center text-center" : "items-start text-left"} ${color} ${className}`}
    >
      <p className="text-eyebrow">{eyebrow}</p>
      <Heading className={`text-h2 max-w-[706px] text-balance`}>{title}</Heading>
      {description && (
        <p className="max-w-[650px] text-[16px] leading-[20px] font-medium">{description}</p>
      )}
    </div>
  );
}
