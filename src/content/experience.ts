export type ExperienceItem = {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string;
  emphasis?: "primary" | "secondary";
  summary: string;
  points: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    company: "IBM",
    role: "AI Forward Deployed Engineer",
    location: "London, UK",
    start: "August 2026",
    end: "Present",
    emphasis: "primary",
    summary:
      "Deploys AI systems directly alongside customers, owning the full lifecycle from problem definition through to production and ongoing iteration.",
    points: [
      "Works embedded with customers to identify high-value AI opportunities and translate them into production systems.",
      "Owns end-to-end delivery across discovery, architecture, implementation, deployment and iteration.",
      "Builds and ships full-stack AI applications using Python, TypeScript, React and Node.js with LLM, retrieval and orchestration components.",
      "Acts as the primary technical contact for customers, communicating trade-offs and progress to both technical and non-technical stakeholders.",
      "Develops reusable AI patterns, tooling and accelerators that reduce time-to-value on future engagements.",
      "Mentors engineers and contributes to the broader IBM AI engineering practice.",
    ],
  },
  {
    company: "IBM",
    role: "Platform Engineer / Build Lead",
    location: "London, UK",
    start: "August 2024",
    end: "August 2026",
    summary:
      "Led customer-facing technical builds involving generative AI, automation and cloud-native systems within IBM Client Engineering.",
    points: [
      "Worked directly with customers to understand workflows, constraints and desired business outcomes.",
      "Helped define technical problems where requirements began incomplete or ambiguous.",
      "Owned delivery across discovery, architecture, implementation, deployment and iteration.",
      "Built applications using Python, TypeScript, JavaScript, React and Node.js, alongside AI services and integrations.",
      "Developed retrieval, orchestration, API and integration components for customer-facing systems.",
      "Communicated architectural decisions and technical trade-offs to both technical and non-technical stakeholders.",
      "Coordinated multidisciplinary delivery while continuing to write code.",
      "Mentored early-career engineers and contributed reusable patterns and engineering practices.",
    ],
  },
  {
    company: "IBM",
    role: "Technology Engineer / Degree Apprentice",
    location: "London, UK",
    start: "September 2022",
    end: "August 2024",
    summary:
      "Built full-stack prototypes and minimum viable products for enterprise customers across cloud and AI use cases.",
    points: [
      "Developed Python, Node.js and React applications in rapid customer delivery cycles.",
      "Built and deployed containerised workloads using Docker, Kubernetes, Red Hat OpenShift and IBM cloud platforms.",
      "Integrated enterprise data, APIs, retrieval systems and AI model endpoints.",
      "Participated in customer workshops, technical discovery and solution validation.",
      "Contributed to cloud architecture, AI deployment and technical enablement.",
    ],
  },
  {
    company: "Rowlands Computing",
    role: "Founder / Engineer",
    start: "August 2020",
    end: "September 2022",
    summary:
      "Founded and operated a small IT support and consultancy business serving local customers.",
    points: [
      "Acquired and retained customers through direct service and practical problem-solving.",
      "Diagnosed customer issues and translated them into clear technical solutions.",
      "Owned scoping, delivery, customer communication and ongoing support.",
    ],
  },
  {
    company: "AcuiQ",
    role: "Software Engineer, part-time",
    location: "United Kingdom",
    start: "June 2020",
    end: "August 2022",
    summary:
      "Worked with an early-stage AI healthcare startup in a fast-moving and ambiguous environment.",
    points: [
      "Developed web application functionality using Python and Flask.",
      "Contributed to frontend functionality and product iteration.",
      "Implemented smart-contract and decentralised payment integrations using Solidity.",
      "Worked closely with a founding team where priorities evolved quickly.",
    ],
  },
];
