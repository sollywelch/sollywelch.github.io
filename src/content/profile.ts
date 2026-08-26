export const contentStatus = {
  email: "sollywelch@rocketmail.com",
  githubUrl: "https://github.com/sollywelch",
  articleUrl: "https://developer.ibm.com/tutorials/integrate-crew-ai-agents-watsonx-orchestrate/",
  socialImage: "/og/solly-welch-og.svg",
  caseStudyArchitecture: "",
} as const;

export const siteConfig = {
  name: "Solly Welch",
  shortName: "Solly Welch",
  title: "Solly Welch - Engineer building AI systems",
  description:
    "Forward Deployed Engineer at IBM building AI systems from discovery and architecture through production deployment.",
  siteUrl: "https://www.sollywelch.com",
  location: "Hampshire, United Kingdom",
  role: "AI Forward Deployed Engineer at IBM",
  workPreference:
    "London, remote UK and roles involving UK or European customer travel",
  linkedinUrl: "https://linkedin.com/in/sollywelch",
  githubUrl: contentStatus.githubUrl,
  email: contentStatus.email,
  cvUrl: "/solly-welch-cv.pdf",
  socialImage: contentStatus.socialImage,
  availability:
    "Based in the UK. Open to London, remote and customer-facing roles across Europe.",
  footerNote:
    "Views and work presented here are my own. Customer and implementation details are limited where required by confidentiality.",
} as const;

export const heroContent = {
  eyebrow: "Forward Deployed Engineering · Applied AI · Customer delivery",
  headline: "I turn ambiguous problems into AI products people actually use.",
  supportingCopy:
    "I’m Solly Welch, a customer-facing Forward Deployed Engineer at IBM. I work from first conversation through architecture, implementation and production, building full-stack AI systems around real users, data and operational constraints.",
  primaryCta: {
    label: "View selected work",
    href: "/#selected-work",
  },
  secondaryCta: {
    label: "Download CV",
    href: siteConfig.cvUrl,
  },
  smallText: siteConfig.availability,
} as const;

export const credibilityItems = [
  "4+ years building software",
  "Production enterprise AI",
  "5,000+ interactions on flagship deployment",
  "Supported cross-sector engagements",
  "First-Class Honours",
  "IBM Developer Author",
] as const;

export const howIWorkStages = [
  {
    name: "Discover",
    description:
      "Work directly with users and stakeholders to understand workflows, constraints and the actual problem behind the request.",
  },
  {
    name: "Define",
    description:
      "Turn ambiguity into a clear technical direction, prioritised scope and testable product hypothesis.",
  },
  {
    name: "Build",
    description:
      "Work across interfaces, APIs, AI systems, retrieval, integrations and infrastructure to produce usable software.",
  },
  {
    name: "Ship and iterate",
    description:
      "Deploy into real environments, gather feedback, improve reliability and identify patterns that should become reusable product capabilities.",
  },
] as const;

export const recognitionItems = [
  "Finalist, UK Government London Apprentice of the Year, 2025",
  "UK and Ireland Platform Engineering Community Lead at IBM",
  "Mentor to early-career engineers",
  "IBM Developer Author",
  "First-Class Honours graduate",
] as const;

export const biography = {
  intro:
    "Solly Welch is a customer-facing AI engineer with experience across IBM, an early-stage AI startup and an independently operated IT consultancy. His work sits at the point where product definition, software engineering and stakeholder communication meet.",
  body: [
    "He currently works at IBM as an AI Forward Deployed Engineer, deploying AI systems directly alongside customers - owning the full cycle from initial problem definition through architecture, implementation and production. Before that he was a Platform Engineer and Build Lead in IBM Client Engineering, where the same habits took shape: start with the user, reduce ambiguity early, then ship software that can stand up in the real world.",
    "Across IBM engagements, Solly has worked on generative AI systems, retrieval-based applications, APIs, integrations and cloud-native deployments. He writes frontend and backend code, explains technical trade-offs to technical and non-technical stakeholders, and keeps delivery moving when requirements are still evolving.",
    "Before IBM, he worked part-time at an AI healthcare startup and ran his own small IT consultancy. Those earlier roles reinforced habits that still define his work now: high ownership, direct customer communication and comfort operating without a perfect brief.",
    "Outside work, he maintains and improves a 1971 MGB GT - a very different kind of engineering system, but another exercise in understanding how components, constraints and trade-offs fit together.",
  ],
} as const;

export const opportunityCopy =
  "I’m particularly interested in AI and engineering roles, Forward Deployed Engineer, AI Engineer, Solutions Architect and founding-stage technical builder roles - especially where the work involves customer interaction, ambiguous problem spaces and shipping AI products into real environments.";

export const contactLinks = [
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    value: siteConfig.email,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedinUrl,
    value: "linkedin.com/in/sollywelch",
  },
  {
    label: "GitHub",
    href: siteConfig.githubUrl,
    value: siteConfig.githubUrl,
  },
  {
    label: "Download CV",
    href: siteConfig.cvUrl,
    value: "PDF résumé",
  },
] as const;

export const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Play", href: "/play" },
  { label: "About", href: "/about" },
  { label: "Writing", href: "/writing" },
  { label: "Contact", href: "/contact" },
] as const;

export const keywords = [
  "Solly Welch",
  "Forward Deployed Engineer",
  "Forward Deployed Engineer",
  "AI Engineer",
  "Solutions Architect",
  "Customer-facing engineer",
  "Generative AI",
  "RAG",
  "Full-stack AI systems",
] as const;
