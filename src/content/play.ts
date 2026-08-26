export const playPageContent = {
  hero: {
    eyebrow: "Outside work",
    title: "Things I build when nobody has written the requirements.",
    description:
      "Outside software, I own, maintain and continually develop a 1971 MGB GT. It is a different kind of engineering system, but the method is familiar: understand the constraints, isolate the problem, test carefully and improve the whole.",
    image: {
      src: "/images/play/mgb/mgb1.jpg",
      alt: "Finished silver 1971 MGB GT photographed on a ferry deck",
    },
  },
  story: {
    title: "Rebuilding Classics",
    paragraphs: [
      "What began as an interest in classic cars became a long-running exercise in restoration, diagnosis and incremental improvement. The car has undergone a bare-metal respray and substantial mechanical development across its engine, ignition, cooling and drivetrain. It remains something to use, test and improve rather than simply display.",
      "For me, the interesting part is rarely replacing a single component. It is understanding how the whole system behaves: how ignition, fuelling, cooling, gearing and use all interact. That instinct carries directly into software engineering as well.",
    ],
  },
  gallery: [
    {
      src: "/images/play/mgb/mgb1.jpg",
      alt: "Finished silver 1971 MGB GT photographed on a ferry deck",
      caption: "The car as it is today, photographed en route to Le Mans Classic.",
    },
    {
      src: "/images/play/mgb/mgb3.jpg",
      alt: "1971 MGB GT shell during restoration in a workshop with body panels removed",
      caption: "The shell during the early strip-down and restoration phase.",
    },
    {
      src: "/images/play/mgb/mgb2.jpg",
      alt: "Interior shell of a stripped 1971 MGB GT during restoration",
      caption: "A stripped-back interior view showing the starting point of the rebuild.",
    },
    {
      src: "/images/play/mgb/mgb4.jpg",
      alt: "Restored interior shell of the MGB GT with sound deadening installed",
      caption: "Reassembled and refined: painted interior structure with sound deadening in place.",
    },
    {
      src: "/images/play/mgb/mgb5.jpg",
      alt: "Underside of the restored MGB GT on a lift showing chassis and drivetrain components",
      caption: "Underside detail showing restored mechanicals and chassis components.",
    },
    {
      src: "/images/play/mgb/mgb6.jpg",
      alt: "Finished engine bay of the 1971 MGB GT with Oselli engine setup",
      caption: "Finished engine bay featuring the Oselli Stage 2 1950cc setup.",
    },
  ],
  specification: {
    title: "Build specification",
    items: [
      "1971 MGB GT",
      "Oselli Stage 2 1950cc engine",
      "Oselli B271 camshaft",
      "123Tune programmable ignition",
      "Twin SU HS4 carburettors",
      "Four-speed gearbox with overdrive",
      "Alloy radiator and electric cooling fan",
      "Bare-metal respray completed in 2024",
      "Driven to Le Mans Classic in 2026",
    ],
  },
  timeline: {
    title: "Project progression",
    items: [
      "Strip-down and shell restoration",
      "Bare-metal respray",
      "Interior refinement and sound deadening",
      "Mechanical rebuild and development",
      "Road use and ongoing improvement",
      "Le Mans Classic trip in 2026",
    ],
  },
  reflection: {
    title: "Systems thinking, in a different form",
    body: "The interesting part is rarely replacing a single component. It is understanding how ignition, fuelling, cooling, gearing and driver behaviour interact as a system. That same instinct carries into software: observe carefully, identify the real constraint and avoid treating symptoms as isolated problems.",
  },
  instagram: {
    title: "Follow the build",
    body: "I share selected restoration and development updates on Instagram.",
    label: "@rebuildingclassics",
    href: "https://www.instagram.com/rebuildingclassics/",
  },
  otherSystems: {
    title: "Other systems",
    body: "I also enjoy practical projects around home technology, networking and automation - usually anything that involves understanding how several components fit together and making the finished system dependable.",
  },
} as const;
