// components/AboutPreview.tsx
"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion, Variants } from "framer-motion";

type Feature = {
  title: string;
  text: string;
  colorClass: string; // tailwind bg color for icon pill
  icon: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "Expert Instructors",
    text: "It’s a way of life. Whether you’re a beginner or an experienced yogi, our welcoming community is here to support you.",
    colorClass: "bg-violet-200",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-violet-700">
        <path d="M12 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M4 10c0 4 4 7 8 7s8-3 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Transformative Power of Yoga",
    text: "Structured programs designed to deliver long-term benefits and transform your daily life through mindful practice.",
    colorClass: "bg-green-200",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-green-700">
        <path d="M12 2c1.5 2 3 3 6 4-1 3-2 5-6 7S8 17 6 20c-2-3-1-6 0-9S10 5 12 2z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    title: "Welcoming Community",
    text: "Join a supportive group and attend live sessions — we welcome everyone, from first-timers to long-time practitioners.",
    colorClass: "bg-teal-200",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-teal-700">
        <path d="M12 12c2.5 0 4-2 4-4s-1.5-4-4-4-4 2-4 4 1.5 4 4 4z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 18c1-3 5-4 6-4s5 1 6 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
];

export default function AboutPreview({ showFull = false }: { showFull?: boolean }) {
  // client-only hook — this component must be a "use client" component (added above)
  const shouldReduceMotion = useReducedMotion();

  // Variants typed to avoid TS errors. For reduced motion we provide simple no-op variants.
  const containerVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.06 } } };

  const featureVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0, y: 8, scale: 0.995 }, visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.48, ease: "easeOut" } } };

  const floatY = shouldReduceMotion ? 0 : [0, -6, 0]; // gentle up-down float

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Fixed-width centered layout to match design */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center max-w-[1280px] mx-auto">
          {/* Left column - fixed width so all feature rows are identical width */}
          <div className="w-full max-w-[520px]">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-8">
              Your Life For Greater
              <br />
              Self Of Yoga
            </h2>

            <motion.div initial="hidden" animate="visible" variants={containerVariants} className="space-y-6">
              {features.map((f, idx) => (
                <motion.div
                  key={idx}
                  className="pb-6"
                  variants={featureVariants}
                  whileHover={!shouldReduceMotion ? { y: -6, scale: 1.01 } : undefined}
                  whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
                  drag={!shouldReduceMotion ? "y" : false}
                  dragConstraints={{ top: -8, bottom: 8 }}
                  dragElastic={0.12}
                >
                  <div className="flex items-start gap-4">
                    {/* icon pill */}
                    <div className={`${f.colorClass} rounded-xl w-12 h-12 flex items-center justify-center flex-shrink-0`}>
                      {f.icon}
                    </div>

                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
                      <p className="mt-2 text-sm text-gray-500">{f.text}</p>
                    </div>
                  </div>

                  {/* separator line like design */}
                  {idx < features.length - 1 && <div className="mt-6 border-t border-gray-200/60" />}
                </motion.div>
              ))}
            </motion.div>

            {!showFull && (
              <div className="mt-6">
                <a href="/about" className="inline-block mt-4 px-5 py-3 rounded-full bg-gray-900 text-white shadow">
                  Read More
                </a>
              </div>
            )}
          </div>

          {/* Right column - larger image (keeps visual match to reference) */}
          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-lg">
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: floatY }}
                transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
                className="relative w-full h-[420px] sm:h-[480px] md:h-[520px]"
                style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
              >
                <Image
                  src="/about-1.jpg"
                  alt="yoga pose"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 480px"
                />
              </motion.div>
            </div>

            {/* frosted play card bottom-right - draggable "movable" micro-interaction */}
            <div className="absolute right-6 bottom-6">
              <AnimatePresence>
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.35 }}
                  drag={!shouldReduceMotion ? true : false}
                  dragConstraints={{ top: -40, bottom: 40, left: -40, right: 40 }}
                  dragElastic={0.16}
                  whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}
                  whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
                  role="button"
                  aria-label="Drag to reposition play card"
                >
                  <div className="rounded-xl bg-white/12 backdrop-blur-md border border-white/20 p-4 flex items-center gap-4 shadow-lg min-w-[220px]">
                    <div>
                      <div className="text-sm text-white/90 font-semibold">View Patient</div>
                      <div className="text-sm text-white/90">Stories</div>
                      <svg className="mt-2 w-20 h-8" viewBox="0 0 100 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 10 L10 10 L14 6 L20 14 L26 10 L30 10 L34 4 L40 16 L46 10 L50 10 L54 8 L60 12 L66 10 L70 10 L74 12 L80 8 L84 10 L90 10 L100 10" stroke="white" strokeOpacity="0.8" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>

                    {/* circular play button */}
                    <button aria-label="Play stories" className="w-12 h-12 rounded-full bg-white text-gray-900 flex items-center justify-center shadow-md">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 4l15 8-15 8V4z" fill="currentColor" />
                      </svg>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
