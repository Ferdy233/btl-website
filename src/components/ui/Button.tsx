import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "navy" | "white" | "outline-white" | "outline-navy" | "cream";

const variants: Record<Variant, string> = {
  navy: "bg-navy-950 text-white hover:bg-navy-800",
  white: "bg-white text-brand hover:bg-cream",
  "outline-white": "border-2 border-white text-white hover:bg-white hover:text-navy-950",
  "outline-navy": "border-2 border-navy-950 text-navy-900 hover:bg-navy-950 hover:text-white",
  cream: "bg-cream text-brand hover:bg-white",
};

const base =
  "max-sm:w-full inline-flex h-[60px] min-w-[200px] items-center justify-center gap-2.5 rounded-btn px-7 text-center text-[16px] leading-[20px] font-semibold transition-colors sm:leading-[15px] sm:whitespace-nowrap duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:h-[70px] sm:min-w-[250px]";

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function ButtonLink({
  href,
  variant = "navy",
  arrow = false,
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = {
  variant?: Variant;
  arrow?: boolean;
} & ComponentProps<"button">;

export function Button({ variant = "navy", arrow = false, className = "", children, ...rest }: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} cursor-pointer ${className}`} {...rest}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}

function Arrow() {
  return (
    <span aria-hidden className="font-inter text-[14px] leading-[1.5] font-semibold">
      →
    </span>
  );
}
