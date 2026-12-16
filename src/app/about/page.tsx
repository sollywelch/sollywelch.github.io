
import { JsonLd } from "@/components/json-ld";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { SectionHeading } from "@/components/section-heading";
import { educationItems } from "@/content/education";
import { experienceItems } from "@/content/experience";
import { biography } from "@/content/profile";
import { absoluteUrl, pageMetadata, person } from "@/lib/seo";

export const metadata = pageMetadata(
  "/about",
  "About",
  "Professional biography and experience overview for Solly Welch, a customer-facing Forward Deployed Engineer building AI systems from discovery to production.",
);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        url: absoluteUrl("/about"),
        mainEntity: { ...person, description: biography.intro },
      }} />
      <Section>
        <FadeIn>
          <SectionHeading as="h1" title="About Solly Welch" />
        </FadeIn>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <FadeIn>
            <div className="space-y-5 text-base leading-8 text-[var(--muted)]">
              <p>{biography.intro}</p>
              {biography.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.08}>
            <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:border-[var(--accent)]">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">What stands out</p>
              <StaggerGroup className="mt-5 space-y-4 text-sm leading-6 text-[var(--text)]">
                {[
                  "Works directly with clients across multiple industries.",
                  "Translates ambiguous needs into working software and technical direction.",
                  "Has contributed to moving a customer AI system from pilot towards production use.",
                  "Brings startup and self-directed consultancy experience alongside IBM delivery work.",
                ].map((item) => (
                  <StaggerItem key={item}>
                    <li className="flex gap-3 list-none">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section className="pt-0">
        <FadeIn>
          <SectionHeading
            eyebrow="Career path"
            title="Experience across consultancy, startup and enterprise customer delivery."
            description="The common thread across each step is responsibility: understanding the actual problem, making sensible trade-offs and building software that can be used rather than merely presented."
          />
        </FadeIn>
        <div className="mt-10">
          <ExperienceTimeline items={experienceItems} />
        </div>
      </Section>

      <Section className="pt-0">
        <FadeIn>
          <SectionHeading eyebrow="Education" title="Formal study alongside practical engineering work." />
        </FadeIn>
        <StaggerGroup className="mt-10 grid gap-5 lg:grid-cols-2">
          {educationItems.map((item) => (
            <StaggerItem key={item.institution}>
              <article className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent)]">
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--accent)]">{item.institution}</p>
                <h2 className="mt-3 text-xl font-semibold tracking-tight text-[var(--text)]">{item.qualification}</h2>
                <p className="mt-2 text-sm text-[var(--muted)]">{item.meta}</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-[var(--text)]">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Section>
    </>
  );
}
