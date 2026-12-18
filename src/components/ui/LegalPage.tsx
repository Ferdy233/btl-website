import type { ReactNode } from "react";
import { SectionStack } from "./SectionStack";

/** Simple text page (terms, privacy). The real legal wording still needs to be supplied. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <SectionStack>
      <section className="bg-navy-950 pt-[180px] pb-16 lg:pt-[230px]">
        <div className="container-site">
          <h1 className="text-display">{title}</h1>
        </div>
      </section>
      <section className="text-navy-950">
        <div className="container-site">
          <div className="mx-auto max-w-[900px] space-y-5 text-[17px] leading-[28px] [&_h2]:mt-10 [&_h2]:text-[24px] [&_h2]:font-semibold">
            {children}
          </div>
        </div>
      </section>
    </SectionStack>
  );
}
