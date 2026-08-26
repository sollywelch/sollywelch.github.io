"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { credibilityItems } from "@/content/profile";

const SEPARATOR = "·";
const loopedItems = [...credibilityItems, ...credibilityItems];

// -------------------------------------------------------------------
// Word-level animated item
// -------------------------------------------------------------------
function CredibilityItem({
  text,
  index,
  isVisible,
}: {
  text: string;
  index: number;
  isVisible: boolean;
}) {
  const words = text.split(" ");

  return (
    <span className="flex shrink-0 items-center">
      <span className="mx-5 flex items-baseline gap-[0.22em] whitespace-nowrap text-sm font-medium tracking-wide">
        {words.map((word, wi) => (
          <motion.span
            key={wi}
            className="inline-block text-[var(--muted)]"
            initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
            animate={
              isVisible
                ? { opacity: 1, y: 0, filter: "blur(0px)" }
                : { opacity: 0, y: 8, filter: "blur(3px)" }
            }
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
              delay: index * 0.08 + wi * 0.04,
            }}
          >
            {word}
          </motion.span>
        ))}
      </span>
      <motion.span
        className="text-lg font-light text-[var(--border)]"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: isVisible ? 0.5 : 0 }}
        transition={{ duration: 0.3, delay: index * 0.08 + 0.28 }}
      >
        {SEPARATOR}
      </motion.span>
    </span>
  );
}

// -------------------------------------------------------------------
// Main strip
// -------------------------------------------------------------------
export function CredibilityStrip() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [marqueeReady, setMarqueeReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          const assembleMs = credibilityItems.length * 80 + 650;
          setTimeout(() => setMarqueeReady(true), assembleMs);
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          // Scrolled back above - reset so assembly replays on re-entry
          setHasEntered(false);
          setMarqueeReady(false);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Exit: pure opacity only, starting only once the strip's TOP edge
  // reaches the viewport top (offset "start start") through to when it's gone.
  // No Y movement - that was causing the glitch sensation.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const exitOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);

  // --- Reduced motion fallback ---
  if (prefersReducedMotion) {
    return (
      <section
        aria-label="Credibility highlights"
        className="border-y border-[var(--border)] bg-[var(--surface)]/60"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-3 px-5 py-5 sm:grid-cols-2 sm:px-6 lg:grid-cols-6 lg:px-8">
          {credibilityItems.map((item) => (
            <div
              key={item}
              className="flex min-h-16 items-center justify-center rounded-full border border-[var(--border)] px-4 py-3 text-center text-sm leading-5 text-[var(--muted)]"
            >
              {item}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      aria-label="Credibility highlights"
      className="relative overflow-hidden border-y border-[var(--border)] bg-[var(--surface)]/60 py-5"
    >
      {/* Edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[var(--surface)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[var(--surface)] to-transparent"
      />

      {/* Screen-reader list */}
      <ul className="sr-only">
        {credibilityItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {/* Exit wrapper - opacity only, no Y */}
      <motion.div aria-hidden="true" style={{ opacity: exitOpacity }}>

        {/*
          Fixed-height container - both phases live here simultaneously so the
          section never reflows when the assembly unmounts and the marquee mounts.
          Height matches one line of text (20px) + the py-5 padding accounts for
          the rest. overflow-hidden clips the marquee's overflowing track.
        */}
        <div className="relative h-5 overflow-hidden">

          {/* Phase 1 - word-by-word assembly, absolutely positioned */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: marqueeReady ? 0 : 1 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {credibilityItems.map((item, i) => (
              <CredibilityItem
                key={item}
                text={item}
                index={i}
                isVisible={hasEntered && !marqueeReady}
              />
            ))}
          </motion.div>

          {/* Phase 2 - marquee, absolutely positioned, crossfades in */}
          <motion.div
            className="absolute inset-0 flex items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: marqueeReady ? 1 : 0 }}
            transition={{ duration: 0.45, ease: "easeIn" }}
          >
            <motion.div
              className="flex w-max select-none"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 30, ease: "linear", repeat: Infinity }}
            >
              {loopedItems.map((item, i) => (
                <span key={`${item}-${i}`} className="flex shrink-0 items-center">
                  <span className="mx-5 whitespace-nowrap text-sm font-medium tracking-wide text-[var(--muted)]">
                    {item}
                  </span>
                  <span className="text-lg font-light text-[var(--border)]" aria-hidden="true">
                    {SEPARATOR}
                  </span>
                </span>
              ))}
            </motion.div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}
