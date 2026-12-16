import { PublicationCard } from "@/components/publication-card";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { publications } from "@/content/publications";

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(
  "/writing",
  "Technical writing",
  "Read Solly Welch’s engineering case studies and tutorials on embedded firmware, wireless CarPlay, crewAI and IBM watsonx Orchestrate.",
);

export default function WritingPage() {
  return (
    <Section>
      <SectionHeading
        as="h1"
        title="Technical writing"
        description="Case studies and tutorials on firmware reverse engineering, applied AI and multi-agent orchestration."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {publications.map((publication) => (
          <PublicationCard key={publication.title} publication={publication} />
        ))}
      </div>
    </Section>
  );
}
