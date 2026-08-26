import { contentStatus } from "@/content/profile";

export type Publication = {
  title: string;
  outlet: string;
  summary: string;
  href: string;
  status?: string;
};

export const publications: Publication[] = [
  {
    title: "Integrate Crew AI agents with watsonx Orchestrate",
    outlet: "IBM Developer",
    summary:
      "Shows how agent-based AI software can be integrated with watsonx Orchestrate, with a focus on clear architecture and implementation guidance for developers.",
    href: contentStatus.articleUrl,
    status: "Published",
  },
  {
    title: "Future technical writing",
    outlet: "Planned",
    summary:
      "Future articles, implementation notes or engineering essays coming soon.",
    href: "/writing",
    status: "Planned",
  },
];
