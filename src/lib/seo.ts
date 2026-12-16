import type { Metadata } from "next";

import { siteConfig } from "@/content/profile";

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.siteUrl).href;
}

export const person = {
  "@type": "Person",
  "@id": absoluteUrl("/about#solly-welch"),
  name: siteConfig.name,
  url: absoluteUrl("/about"),
  jobTitle: siteConfig.role,
  sameAs: [siteConfig.linkedinUrl, siteConfig.githubUrl],
};

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const socialTitle = path === "/" ? title : `${title} | ${siteConfig.name}`;

  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: absoluteUrl(path),
      title: socialTitle,
      description,
      siteName: siteConfig.name,
      locale: "en_GB",
      images: [{ url: siteConfig.socialImage, width: 1200, height: 630, alt: siteConfig.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [siteConfig.socialImage],
    },
  };
}
