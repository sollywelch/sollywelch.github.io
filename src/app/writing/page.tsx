import type { Metadata } from "next";

import { PublicationCard } from "@/components/publication-card";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { publications } from "@/content/publications";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical publications and future writing from Solly Welch, covering applied AI, orchestration and engineering implementation.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Writing"
        title="Technical writing that complements product and engineering delivery."
        description="Publishing is part of the same skill set as customer-facing engineering: explain systems clearly, show how the pieces fit together and make implementation decisions legible to others."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {publications.map((publication) => (
          <PublicationCard key={publication.title} publication={publication} />
        ))}
      </div>
    </Section>
  );
}
