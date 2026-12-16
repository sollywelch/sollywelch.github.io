import { carplayCaseStudy } from "@/content/carplay";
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
    title: carplayCaseStudy.title,
    outlet: "Engineering case study",
    summary: carplayCaseStudy.summary,
    href: carplayCaseStudy.href,
  },
  {
    title: "Integrate crewAI multi-agent framework into IBM watsonx Orchestrate",
    outlet: "IBM Developer",
    summary:
      "Shows how agent-based AI software can be integrated with watsonx Orchestrate, with a focus on clear architecture and implementation guidance for developers.",
    href: contentStatus.articleUrl,
    status: "Published",
  },
];
