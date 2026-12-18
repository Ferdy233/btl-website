import type { ReactNode } from "react";

/**
 * In the Figma pages every section frame is separated by a 100px band of the page
 * background (white). This wrapper reproduces that rhythm in one place — change
 * the gap/background here to restyle every page at once.
 */
export function SectionStack({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-[50px] bg-white pb-[50px] lg:gap-[100px] lg:pb-[100px]">{children}</div>;
}
