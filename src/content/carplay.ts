const slug = "wireless-carplay-adapter";

export const carplayCaseStudy = {
  slug,
  href: `/work/${slug}`,
  title: "Reverse engineering a £25 wireless CarPlay adapter",
  subtitle: "From an obfuscated firmware image to a custom connection screen on embedded Linux.",
  summary: "I reconstructed the factory firmware byte for byte, then redesigned the connection interface and verified automatic CarPlay reconnection on physical hardware.",
  published: "2026-12-16",
  publicationLabel: "16 December 2026",
  category: "Reverse engineering & embedded systems",
  tags: ["Embedded Linux", "ARM Thumb", "SWUpdate", "CPIO", "SquashFS"],
  metrics: [
    { value: "£25", label: "Hardware cost" },
    { value: "256 bytes", label: "Repeating XOR mask" },
    { value: "100%", label: "Byte-for-byte baseline reconstruction" },
    { value: "3", label: "Display resolutions" },
  ],
};
