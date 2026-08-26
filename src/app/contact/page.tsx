import type { Metadata } from "next";

import { FadeIn } from "@/components/motion";
import { ContactPanel } from "@/components/contact-panel";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Solly Welch about Forward Deployed Engineer opportunies, applied AI and customer-facing technical roles in London, remote UK or Europe.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Section>
      <FadeIn>
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch about roles where product judgement and engineering depth both matter."
          description="Solly is interested in London, remote UK and customer-facing roles that involve UK or European travel, especially at companies building ambitious AI products and developer platforms."
        />
      </FadeIn>
      <FadeIn delay={0.1} className="mt-10">
        <ContactPanel />
      </FadeIn>
    </Section>
  );
}
