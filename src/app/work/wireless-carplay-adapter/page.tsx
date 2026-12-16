import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { MetricCard } from "@/components/metric-card";
import { Section } from "@/components/section";
import { carplayCaseStudy as study } from "@/content/carplay";
import { siteConfig } from "@/content/profile";
import { absoluteUrl, person } from "@/lib/seo";
import { ShareButton } from "./share-button";

const url = absoluteUrl(study.href);
const socialImage = "/og/wireless-carplay-adapter.png";

export const metadata: Metadata = {
  title: study.title,
  description: study.summary,
  alternates: { canonical: study.href },
  authors: [{ name: siteConfig.name, url: person.url }],
  openGraph: {
    type: "article",
    title: study.title,
    description: study.summary,
    url,
    siteName: siteConfig.name,
    locale: "en_GB",
    publishedTime: study.published,
    section: study.category,
    tags: study.tags,
    images: [{ url: socialImage, width: 1200, height: 630, alt: study.title }],
  },
  twitter: {
    card: "summary_large_image",
    title: study.title,
    description: study.summary,
    images: [{ url: socialImage, alt: study.title }],
  },
};

const sections = [
  ["context", "The brief"],
  ["architecture", "Firmware architecture"],
  ["workflow", "Engineering workflow"],
  ["interface", "Connection interface"],
  ["validation", "Deployment and validation"],
  ["lessons", "Engineering judgement"],
] as const;

const workflow = [
  ["Acquire", "Collect the vendor update image for the 7117 firmware family."],
  ["Deobfuscate", "Identify the outer encoding and inspect the decoded package."],
  ["Extract", "Separate the update manifest, kernel and customer filesystem."],
  ["Analyse", "Trace the display assets and identify which overlays are rendered at runtime."],
  ["Modify", "Replace three image assets, update wireless names and narrow the overlay changes to the renderer."],
  ["Reconstruct", "Repack the modified customer partition after verifying the unmodified baseline."],
  ["Deploy", "Install the rebuilt image on the adapter and observe the reboot."],
  ["Validate on hardware", "Check the display, wireless identities and automatic CarPlay reconnection."],
];

const platform = [
  ["Platform", "AXERA AX520 · ARMv7"],
  ["Operating system", "Embedded Linux 4.9.337"],
  ["Update package", "SWUpdate · CPIO CRC"],
  ["Customer filesystem", "SquashFS · XZ compression"],
  ["Display assets", "1024 × 480 · 800 × 480 · 768 × 884"],
];

const releases = [
  ["V2B · 24 October 2026", "Verified on hardware", "Reboot, updated Wi-Fi and Bluetooth identities, removal of both overlays and automatic wireless CarPlay reconnection."],
  ["V3.0 · 24 October 2026", "Flashed to the adapter", "Refined the artwork and retained the V2B overlay and identity changes. Post-flash reconnection and rendering gains remain unverified in the project record."],
];

const screenArtwork = [
  {
    file: "factory-pairing.png",
    title: "Factory pairing artwork",
    alt: "Three illustrated steps for connecting the adapter over USB and pairing a phone over Bluetooth and Wi-Fi.",
    caption: "The 1024 × 480 image extracted from the factory firmware. The renderer added the Bluetooth name and firmware version separately.",
  },
  {
    file: "v2b-connection.png",
    title: "V2B hardware test artwork",
    alt: "A black screen with a monochrome play icon, an Apple CarPlay connection message and a small B marker in the lower left.",
    caption: "The diagnostic marker identified which image the adapter loaded during testing.",
  },
  {
    file: "v3-connection.png",
    title: "V3.0 release artwork",
    alt: "A black screen with a slightly larger play icon and the text Apple CarPlay, Connecting to iPhone.",
    caption: "The final preview shows the larger icon and text with the diagnostic marker removed.",
  },
];

function StudySection({ index, children }: { index: number; children: ReactNode }) {
  const [id, title] = sections[index];
  return (
    <section id={id} className="scroll-mt-28 space-y-5">
      <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">{title}</h2>
      {children}
    </section>
  );
}

function Contents() {
  return (
    <nav aria-label="On this page" className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">On this page</p>
      <ol className="mt-3 grid gap-2 text-sm leading-6 sm:grid-cols-2 lg:grid-cols-1">
        {sections.map(([id, title]) => (
          <li key={id}><a className="inline-block text-[var(--muted)] hover:text-[var(--text)] hover:underline" href={`#${id}`}>{title}</a></li>
        ))}
      </ol>
    </nav>
  );
}

function Architecture() {
  return (
    <figure className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <figcaption className="mb-5 text-sm font-semibold">Firmware package structure</figcaption>
      <div className="grid justify-items-center gap-3 text-center">
        <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
          <code>Firmware image (.img)</code>
          <p className="text-sm text-[var(--muted)]">Outer layer obfuscated with a repeating XOR mask</p>
        </div>
        <ArrowDown className="size-4 text-[var(--accent)]" aria-hidden="true" />
        <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-4">
          <p className="font-medium">SWUpdate bundle</p>
          <p className="text-sm text-[var(--muted)]">CPIO CRC archive · <code>070702</code></p>
        </div>
        <ArrowDown className="size-4 text-[var(--accent)]" aria-hidden="true" />
        <ul aria-label="Archive contents" className="grid w-full gap-2 sm:grid-cols-3">
          {[
            ["sw-description", "Update manifest"],
            ["kernel", "Linux kernel payload"],
            ["customer", "SquashFS with XZ · assets, configuration and libraries"],
          ].map(([name, label]) => (
            <li key={name} className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
              <code className="break-all text-sm">{name}</code>
              <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function Workflow() {
  return (
    <figure className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
      <figcaption className="mb-5 text-sm font-semibold">From factory image to hardware verification</figcaption>
      <ol className="grid gap-2">
        {workflow.map(([title, detail], index) => (
          <li key={title}>
            <div className="flex gap-3 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3">
            <span aria-hidden="true" className="font-mono text-xs leading-6 text-[var(--accent)]">{String(index + 1).padStart(2, "0")}</span>
            <div>
              <p className="text-sm font-semibold leading-6">{title}</p>
              <p className="text-sm leading-5 text-[var(--muted)]">{detail}</p>
            </div>
            </div>
            {index < workflow.length - 1 && <ArrowDown className="mx-auto mt-2 size-4 text-[var(--accent)]" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </figure>
  );
}

function Comparison() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:[&>figure:first-child]:col-span-2">
      {screenArtwork.map(({ file, title, alt, caption }) => (
        <figure key={file} className="overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)]">
          <Image
            src={`/images/work/carplay/${file}`}
            alt={alt}
            width={1024}
            height={480}
            className="h-auto w-full"
          />
          <figcaption className="space-y-1 p-4 text-sm text-[var(--muted)]">
            <p className="font-semibold text-[var(--text)]">{title}</p>
            <p>{caption}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

const cell = "px-4 py-3 align-top";
const table = "w-full border-collapse text-left text-sm leading-6";
const row = "border-t border-[var(--border)]";

export default function CarPlayCaseStudyPage() {
  return (
    <article>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Article",
        mainEntityOfPage: url,
        headline: study.title,
        description: study.summary,
        datePublished: study.published,
        image: absoluteUrl(socialImage),
        author: person,
      }} />
      <Section className="space-y-6">
        <Link href="/work" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:underline">
          <ArrowLeft className="size-4" aria-hidden="true" /> All work
        </Link>
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          <span>{study.category}</span><time dateTime={study.published}>{study.publicationLabel}</time>
        </p>
        <h1 className="max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">{study.title}</h1>
        <p className="max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">{study.subtitle}</p>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {study.tags.map((tag) => <li key={tag} className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">{tag}</li>)}
        </ul>
        <p className="text-sm text-[var(--muted)]">By <Link className="hover:underline" href="/about">{siteConfig.name}</Link></p>
        <ShareButton title={study.title} url={url} />
        <div aria-label="Engineering metrics" className="grid gap-3 pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:[&>div]:h-full">
          {study.metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
        </div>
      </Section>

      <Section className="grid gap-10 pt-0 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14 lg:pt-0">
        <div className="self-start lg:sticky lg:top-24"><Contents /></div>
        <div className="min-w-0 max-w-4xl space-y-14 [&_p]:leading-relaxed">
          <StudySection index={0}>
            <p className="text-lg text-[var(--muted)]">I bought a £25 aftermarket adapter to add wireless CarPlay to an existing wired infotainment system. It connected automatically, but every connection began with a generic pairing screen that displayed the Bluetooth name and firmware version. I wanted the startup screen to show just enough to explain what was happening.</p>
            <p className="text-[var(--muted)]">The adapter had no documented customisation interface, firmware development kit or public source code. Changing the screen meant understanding how the update was packaged, where the interface lived and which parts the software drew at runtime.</p>
          </StudySection>

          <StudySection index={1}>
            <p className="text-[var(--muted)]">The vendor image used a repeating 256-byte XOR mask. Beneath it was an SWUpdate package in CPIO CRC format. Its <code>sw-description</code> manifest identified the update payloads, including the kernel and the XZ-compressed <code>customer</code> filesystem.</p>
            <Architecture />
            <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
              <table className={table}>
                <caption className="sr-only">Identified firmware components and display assets</caption>
                <thead className="bg-[var(--surface)]">
                  <tr><th scope="col" className={cell}>Component</th><th scope="col" className={cell}>Identification</th></tr>
                </thead>
                <tbody>
                  {platform.map(([name, detail]) => <tr key={name} className={row}><th scope="row" className={`${cell} font-medium`}>{name}</th><td className={`${cell} text-[var(--muted)]`}>{detail}</td></tr>)}
                </tbody>
              </table>
            </div>
          </StudySection>

          <StudySection index={2}>
            <p className="text-[var(--muted)]">Before changing the firmware, I round-tripped the unmodified update package through extraction and reconstruction. A binary comparison and matching SHA-256 digests confirmed a byte-for-byte match. That established a reference for the archive and its integrity fields before I introduced application changes.</p>
            <Workflow />
            <p className="text-[var(--muted)]">I confined the customisation to the customer partition. The three images lived under <code>/app/logo/</code>. The Bluetooth name and firmware version were drawn separately by the renderer, so new PNGs alone left both labels visible. I used a targeted ARM Thumb patch in <code>liblyx264.so</code> to suppress those overlays, with a check against the expected original bytes before applying any change. The kernel and H.264 encoder were outside the scope of the modification.</p>
          </StudySection>

          <StudySection index={3}>
            <p className="text-[var(--muted)]">The final direction kept the screen dark and used a monochrome icon, a divider and a short connection message. I used indexed PNGs with a palette of up to 128 colours after gradients in earlier artwork showed visible colour degradation. Three asset sizes covered the display modes identified in the firmware.</p>
            <Comparison />
          </StudySection>

          <StudySection index={4}>
            <p className="text-[var(--muted)]">Upload acceptance was the first checkpoint. The evidence came after the reboot, when the adapter returned to normal operation, presented the updated wireless identities and handed control back to CarPlay. V2B reported <code>00000000.7117.2</code> after the update.</p>
            <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
              <table className={table}>
                <caption className="sr-only">Firmware release deployment and hardware verification</caption>
                <thead className="bg-[var(--surface)]">
                  <tr><th scope="col" className={cell}>Release</th><th scope="col" className={cell}>Recorded outcome</th></tr>
                </thead>
                <tbody>
                  {releases.map(([name, status, evidence]) => (
                    <tr key={name} className={row}>
                      <th scope="row" className={`${cell} font-medium`}>{name}</th>
                      <td className={cell}><strong className="block">{status}</strong><span className="text-[var(--muted)]">{evidence}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[var(--muted)]">V3.0 enlarged the graphical composition and removed diagnostic markings. The encoder settings were still unknown, so the refinement stayed at the artwork level.</p>
          </StudySection>

          <StudySection index={5}>
            <p className="text-[var(--muted)]">AI helped me interpret binary and filesystem findings, develop reconstruction tooling and iterate on the analysis. I used byte comparisons to verify the package, checked the affected binary before changing it and tested behaviour on the adapter itself.</p>
            <p className="text-[var(--muted)]">The biggest gap was recovery. I had no proven software rollback if the adapter became unbootable. For a repeat of the project, I would establish a recovery path before flashing the first modified image.</p>
          </StudySection>
        </div>
      </Section>
    </article>
  );
}
