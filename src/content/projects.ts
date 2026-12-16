import { carplayCaseStudy } from "@/content/carplay";
import { contentStatus } from "@/content/profile";

export type ProjectCategory =
  | "Production AI"
  | "Enterprise prototypes"
  | "Full-stack systems"
  | "Technical writing"
  | "Personal projects";

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  year?: string;
  status?: "Delivered" | "Published" | "Planned";
  href: string;
  featured?: boolean;
  metrics?: { label: string; value: string }[];
  tags: string[];
  confidentiality?: boolean;
};

export const projects: Project[] = [
  {
    slug: "mitsubishi-intelligent-companion",
    title: "Mitsubishi Motors Canada - Intelligent Companion",
    category: "Production AI",
    summary:
      "watsonx-powered generative AI solution that moved from pilot towards production, with Solly contributing customer-facing discovery and core full-stack AI implementation.",
    description:
      "Built frontend and backend AI components, retrieval and model integrations, and iterated with stakeholders as part of a wider IBM and customer team.",
    year: "2024",
    status: "Delivered",
    href: "/work/mitsubishi-intelligent-companion",
    featured: true,
    confidentiality: true,
    metrics: [
      { label: "Interactions recorded", value: "5,000+" },
      { label: "External recognition", value: "Featured by the Financial Times" },
    ],
    tags: [
      "Generative AI",
      "Full-stack engineering",
      "Retrieval",
      "Customer delivery",
      "Production path",
    ],
  },
  {
    slug: carplayCaseStudy.slug,
    title: carplayCaseStudy.title,
    category: "Personal projects",
    summary: carplayCaseStudy.summary,
    description: carplayCaseStudy.subtitle,
    year: "2026",
    status: "Delivered",
    href: carplayCaseStudy.href,
    featured: true,
    tags: carplayCaseStudy.tags,
  },
  {
    slug: "enterprise-ai-prototypes",
    title: "Enterprise AI prototypes",
    category: "Enterprise prototypes",
    summary:
      "Rapid customer builds across retrieval, agentic workflows, APIs and React interfaces used to test product direction with enterprise stakeholders.",
    description:
      "Anonymous customer-facing prototypes spanning RAG, authentication, enterprise data integration and containerised deployment for organisations including financial services, automotive, retail and geospatial technology contexts where approved.",
    status: "Delivered",
    href: "/work",
    confidentiality: true,
    tags: [
      "RAG",
      "Agentic workflows",
      "React",
      "Python APIs",
      "Containerised deployment",
    ],
  },
  {
    slug: "crewai-watsonx-orchestrate",
    title: "Integrate Crew AI agents with watsonx Orchestrate",
    category: "Technical writing",
    summary:
      "IBM Developer article showing how agent-based AI software can be integrated with watsonx Orchestrate for a developer audience.",
    description:
      "Demonstrates technical communication alongside engineering ability, translating architecture and implementation decisions into clear practical guidance.",
    status: "Published",
    href: contentStatus.articleUrl,
    tags: ["IBM Developer", "CrewAI", "watsonx Orchestrate", "Technical writing"],
  },
  {
    slug: "multimodal-ai-application",
    title: "Multimodal AI application",
    category: "Personal projects",
    summary:
      "Planned personal project exploring image or video generation workflows through a polished product experience.",
    description:
      "Planned work intended to demonstrate multimodal product thinking, interface design and applied model integration once a public repository and demo are ready.",
    status: "Planned",
    href: "/work",
    tags: ["Planned project", "Multimodal AI", "Product design"],
  },
  {
    slug: "production-style-ai-system",
    title: "Production-style AI system",
    category: "Personal projects",
    summary:
      "Planned AI system focused on asynchronous jobs, retries, observability and a polished user interface.",
    description:
      "Planned work intended to show production-minded engineering patterns in a public, inspectable project rather than a prototype-only demo.",
    status: "Planned",
    href: "/work",
    tags: ["Planned project", "Async jobs", "Observability", "Reliability"],
  },
];

export const mitsubishiCaseStudy = {
  title: "Mitsubishi Motors Canada - Intelligent Companion",
  strapline:
    "Customer-facing Forward Deployed Engineering for a watsonx-powered generative AI solution progressing from pilot towards production use.",
  confidentialityNote:
    "Selected implementation details have been omitted to respect customer confidentiality.",
  metrics: [
    { label: "Interactions", value: "5,000+" },
    { label: "Recognition", value: "Featured by the Financial Times" },
  ],
  sections: [
    {
      title: "Context",
      body:
        "Mitsubishi Motors Canada worked with IBM on an intelligent companion experience powered by watsonx. Solly contributed within a wider IBM and customer team, with the project becoming the strongest example of his customer-facing AI product delivery work to date.",
    },
    {
      title: "Customer challenge",
      body:
        "The goal was to build a useful generative AI experience around real user needs rather than a demo in search of a problem. That meant balancing user-facing product quality with the realities of enterprise delivery, integration and stakeholder alignment.",
    },
    {
      title: "Constraints and ambiguity",
      body:
        "As with many applied AI engagements, requirements evolved through discovery, feedback and validation. Solly worked in an environment where the exact shape of the solution needed to be clarified through collaboration, iteration and technical judgement rather than handed over as a complete specification.",
    },
    {
      title: "Solly’s role",
      body:
        "Solly supported customer-facing technical discovery, built core frontend and backend AI components, worked on retrieval and model integration, and helped iterate the system based on stakeholder and user feedback. He did this as part of a wider team and does not claim sole authorship of the full product.",
    },
    {
      title: "Technical approach",
      body:
        `The solution combined user-facing interface work with backend AI orchestration, retrieval and integration layers. Solly engineered core full-stack components and helped shape how the experience connected model outputs to practical user workflows. ${contentStatus.caseStudyArchitecture}`,
    },
    {
      title: "Delivery process",
      body:
        "The work moved through customer conversations, iterative implementation, stakeholder review and production-minded refinement. Solly’s contribution included translating feedback into product and engineering changes while keeping both technical feasibility and user value in view.",
    },
    {
      title: "Outcome",
      body:
        "The solution progressed from pilot towards production use and recorded more than 5,000 interactions. It also received external recognition through coverage by the Financial Times.",
    },
    {
      title: "Lessons and engineering judgement",
      body:
        "The project reinforced the value of combining discovery, product judgement and full-stack execution in one role. In ambiguous AI work, the hard part is rarely just connecting a model endpoint, it is deciding what should be built, how it fits the user journey, and how to iterate it responsibly inside enterprise constraints.",
    },
  ],
  owned: [
    "Customer-facing discovery and problem clarification",
    "Core frontend AI experience implementation",
    "Core backend AI component engineering",
    "Retrieval and model integration",
    "Iteration based on stakeholder and user feedback",
    "Productionisation considerations and cross-functional coordination",
  ],
  decisions: [
    "Keep the case study grounded in approved facts rather than inferred architecture details.",
    "Show engineering scope across frontend, backend and AI integration without implying sole ownership.",
    "Use a structured system diagram instead of fabricated screenshots.",
  ],
} as const;
