import Image from "next/image";
import Link from "next/link";

type Props = { tone?: "dark" | "light"; size?: "sm" | "lg"; className?: string };

/** BTL logo: the mark plus the "BONWIRE TECH LAB" wordmark, exactly as exported from Figma. */
export function Logo({ tone = "dark", size = "sm", className = "" }: Props) {
  const suffix = tone === "light" ? "-light" : "";
  const scale = size === "lg" ? 2.4 : 1;

  return (
    <Link
      href="/"
      aria-label="Bonwire Tech Lab — home"
      className={`inline-flex flex-col items-center gap-[10px] ${className}`}
      style={{ width: 83 * scale, gap: 10 * scale }}
    >
      <Image
        src={`/icons/logo-mark${suffix}.svg`}
        alt=""
        width={62.707}
        height={29.647}
        style={{ width: 62.707 * scale, height: 29.647 * scale }}
        unoptimized
      />
      <Image
        src={`/icons/logo-text${suffix}.svg`}
        alt=""
        width={83}
        height={5.569}
        style={{ width: 83 * scale, height: 5.569 * scale }}
        unoptimized
      />
    </Link>
  );
}
