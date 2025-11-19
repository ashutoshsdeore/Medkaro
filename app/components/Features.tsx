// components/Features.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, Variants, useReducedMotion } from "framer-motion";

type Card = {
  title: string;
  subtitle: string;
  image: string;
};

const cards: Card[] = [
  {
    title: "Improved Flexibility",
    subtitle: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/feature-1.jpg",
  },
  {
    title: "Stress Reduction",
    subtitle: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/feature-2.jpg",
  },
  {
    title: "Improved Flexibility",
    subtitle: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/feature-3.jpg",
  },
];

export default function Features() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Variants
  const listVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12,
            delayChildren: 0.08,
          },
        },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 14, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.48, ease: [0.2, 0.9, 0.2, 1] } },
      };

  return (
    <section className="py-12 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-8 md:mb-10">
          Start Your Journey Today
        </h2>

        <motion.div
          className="flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-10"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={listVariants}
        >
          {cards.map((c, i) => {
            const delayMs = i * 120;

            return (
              <motion.article
                key={i}
                aria-labelledby={`card-${i}-title`}
                className="relative rounded-[32px] overflow-hidden bg-gray-100 shadow-xl"
                style={{ width: "100%", maxWidth: 380 }}
                variants={cardVariants}
                whileHover={!shouldReduceMotion ? { y: -6, scale: 1.01 } : undefined}
                whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
                // subtle draggable nudge (only when motion is enabled)
                drag={!shouldReduceMotion ? "y" : false}
                dragConstraints={{ top: -10, bottom: 10 }}
                dragElastic={0.08}
                data-mounted={mounted ? "true" : "false"}
              >
                {/* responsive height wrapper */}
                <motion.div
                  className={`relative w-full
                    h-[300px] sm:h-[340px] md:h-[380px] lg:h-[420px]`}
                  style={{
                    transition: "height 280ms ease",
                    willChange: "transform, opacity",
                  }}
                  initial={{}}
                  // per-card entrance delay applied to the inner content so text/overlays animate nicely
                  animate={mounted ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: delayMs / 1000 }}
                >
                  {/* image */}
                  <div className="absolute inset-0">
                    <Image
                      src={c.image}
                      alt={c.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 380px"
                    />
                  </div>

                  {/* top-right circular icon */}
                  <motion.div
                    className="absolute top-3 right-3 z-20"
                    aria-hidden
                    initial={{ opacity: 0, y: -6 }}
                    animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.32, delay: delayMs / 1000 }}
                  >
                    <button className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 backdrop-blur-sm border border-white/30 text-white">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </motion.div>

                  {/* frosted bottom panel (inset) */}
                  <motion.div
                    className="absolute left-4 right-4 bottom-4 z-30"
                    initial={{ opacity: 0, y: 12 }}
                    animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                    transition={{ duration: 0.42, delay: delayMs / 1000, ease: [0.2, 0.9, 0.2, 1] }}
                  >
                    <div className="p-4 rounded-2xl bg-white/14 backdrop-blur-[12px] border border-white/18 shadow-lg">
                      <h3 id={`card-${i}-title`} className="text-white text-lg font-semibold">
                        {c.title}
                      </h3>
                      <p className="text-white/90 text-sm leading-snug pt-1">
                        {c.subtitle}
                      </p>
                    </div>
                  </motion.div>

                  {/* soft bottom gradient under panel for stronger contrast */}
                  <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </motion.div>

                {/* Scoped CSS for entrance animation (respects reduced motion) */}
                <style jsx>{`
                  article[data-mounted="true"] {
                    opacity: 1;
                    transform: translateY(0);
                    transition: opacity 420ms ease, transform 420ms cubic-bezier(.2,.9,.2,1);
                  }
                  article[data-mounted="false"] {
                    opacity: 0;
                    transform: translateY(12px);
                  }
                  @media (prefers-reduced-motion: reduce) {
                    article[data-mounted="true"],
                    article[data-mounted="false"] {
                      transition: none !important;
                      transform: none !important;
                      opacity: 1 !important;
                    }
                  }
                `}</style>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
