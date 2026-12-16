import type { MetadataRoute } from "next";

import { carplayCaseStudy } from "@/content/carplay";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/about", "/work", "/work/mitsubishi-intelligent-companion", "/play", "/writing", "/contact"];

  return [
    ...routes.map((route) => ({ url: absoluteUrl(route) })),
    { url: absoluteUrl(carplayCaseStudy.href), lastModified: carplayCaseStudy.published },
  ];
}
