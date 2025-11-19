// components/ApproachStats.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, Variants, useReducedMotion, useInView } from "framer-motion";

/**
 * Count-up hook:
 * - target: final number
 * - duration: milliseconds
 * - play: when true, start animating; when false, stay at 0 or immediate value (reduced motion)
 *
 * Returns the formatted string (with separators) and the raw number (for flexibility).
 */
function useCountUpFormatted(target: number, duration = 900, play = true, locale = "en-US") {
  const [value, setValue] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!play) {
      setValue(target);
      return;
    }

    let start: number | null = null;
    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = easeOutCubic(progress);
      const current = Math.round(eased * target);
      setValue(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, play]);

  const formatter = new Intl.NumberFormat(locale);

  return {
    value,
    formatted: formatter.format(value) + (target >= 1000 ? "+" : ""),
  };
}

// simple cubic easing out
function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function ApproachStats() {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  // ref & inView for the stats area — counts only start when visible
  const statsRef = useRef<HTMLElement | null>(null);
  const inView = useInView(statsRef, { once: true, margin: "-10% 0px" }); // trigger slightly before fully visible

  useEffect(() => {
    // we'll still keep mounted to gate other small animations
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Only play animated counts if not reduced-motion and the stats area is in view
  const playCounts = !shouldReduceMotion && inView;

  // use count-up hook with formatted output
  const active = useCountUpFormatted(10000, 1200, playCounts);
  const classes = useCountUpFormatted(500, 1000, playCounts);
  const instructors = useCountUpFormatted(50, 900, playCounts);
  const years = useCountUpFormatted(15, 800, playCounts);

  // framer-motion variants
  const statsContainer: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, when: "beforeChildren" } },
      };

  const statItem: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
      };

  const approachVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
      };

  const listItem: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, x: -8 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
      };

  // SVG check path animation variants
  const checkPathVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { pathLength: 0, opacity: 0 },
        visible: { pathLength: 1, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } },
      };

  const imgFloat = shouldReduceMotion ? undefined : { y: [0, -8, 0] };

  const formattedOrStatic = (fmt: { formatted: string; value: number }, fallback: string) =>
    shouldReduceMotion ? fallback : fmt.formatted;

  return (
    <div className="w-full" ref={statsRef as any}>
      {/* STATS BAR */}
      <section className="w-full bg-[#0D1A22] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center"
            initial="hidden"
            animate={mounted && inView ? "visible" : "hidden"}
            variants={statsContainer}
          >
            <motion.div variants={statItem}>
              <div className="text-4xl md:text-5xl font-extrabold">
                {formattedOrStatic(active, "10k+")}
              </div>
              <div className="mt-2 text-sm md:text-base text-white/85">Active Members</div>
            </motion.div>

            <motion.div variants={statItem}>
              <div className="text-4xl md:text-5xl font-extrabold">
                {formattedOrStatic(classes, "500+")}
              </div>
              <div className="mt-2 text-sm md:text-base text-white/85">Classes Monthly</div>
            </motion.div>

            <motion.div variants={statItem}>
              <div className="text-4xl md:text-5xl font-extrabold">
                {formattedOrStatic(instructors, "50+")}
              </div>
              <div className="mt-2 text-sm md:text-base text-white/85">Expert Instructors</div>
            </motion.div>

            <motion.div variants={statItem}>
              <div className="text-4xl md:text-5xl font-extrabold">
                {shouldReduceMotion ? "15+" : `${years.value}+`}
              </div>
              <div className="mt-2 text-sm md:text-base text-white/85">Years Experience</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="w-full bg-white py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={approachVariants}
          >
            {/* Image */}
            <motion.div className="flex justify-center lg:justify-start" variants={statItem}>
              <div className="w-full max-w-[640px] rounded-2xl overflow-hidden shadow-2xl">
                <motion.div
                  className="relative aspect-[4/3] w-full"
                  animate={mounted && !shouldReduceMotion ? imgFloat : undefined}
                  transition={shouldReduceMotion ? undefined : { duration: 8, ease: "easeInOut", repeat: Infinity }}
                  style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
                >
                  <Image
                    src="/aboutpage2.webp"
                    alt="Yoga class"
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                  />
                </motion.div>
              </div>
            </motion.div>

            {/* Text */}
            <motion.div variants={statItem}>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Our Approach</h2>

              <p className="text-gray-600 text-lg mb-8 max-w-[680px]">
                At MedKaro, we believe that wellness is a journey, not a destination. Our holistic approach combines:
              </p>

              <motion.ul className="space-y-5 max-w-[680px]" variants={approachVariants}>
                {[
                  "Traditional meditation techniques passed down through generations",
                  "Modern yoga practices adapted for contemporary lifestyles",
                  "Mindfulness training for stress reduction and mental clarity",
                  "Community support to keep you motivated and inspired",
                  "Personalized guidance from expert instructors",
                ].map((text, i) => (
                  <motion.li key={i} className="flex items-start gap-4" variants={listItem}>
                    <span className="mt-1 flex-shrink-0 w-9 h-9 rounded-full bg-[#0D1A22] inline-flex items-center justify-center shadow">
                      {/* animated check SVG */}
                      <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <motion.path
                          d="M20 6L9 17l-5-5"
                          stroke="white"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial="hidden"
                          animate={mounted && !shouldReduceMotion ? "visible" : "hidden"}
                          variants={checkPathVariants}
                          style={{ pathLength: 0 }}
                        />
                      </svg>
                    </span>
                    <span className="text-gray-700 text-lg">{text}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
