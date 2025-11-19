// components/CommonQuestions.tsx
"use client";

import Image from "next/image";
import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion, Variants } from "framer-motion";

const FAQS = [
  {
    q: "What is new cluster housing?",
    a: `Our clustered-housing mechanism is one of the fastest growing and most
        used urban models to deliver your accommodation and urgent solutions
        to where problem. Communities are built proper through the
        architecture and process so our customers is safe and.`,
  },
  {
    q: "What is the difference between a real estate agent and a real estate broker?",
    a: `A real estate broker typically has more training and licensing than an
        agent and can work independently. Agents work under brokers and help
        clients buy, sell or rent properties.`,
  },
  {
    q: "What is a homeowner's association (HOA)?",
    a: `A homeowners association is an organization in many planned
        communities that creates and enforces rules, collects dues, and
        manages shared amenities.`,
  },
  {
    q: "These are just a few common real estate FAQs, and the specifics can vary based on your location?",
    a: `Yes — laws and procedures differ by city and country; always consult a
        local professional for legal or financial advice related to property.`,
  },
];

export default function CommonQuestions() {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // open first by default
  const shouldReduceMotion = useReducedMotion();

  const listVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 6 },
        visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.06, when: "beforeChildren" } },
      };

  const itemVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 6 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
      };

  const contentVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, height: 0 },
        visible: { opacity: 1, height: "auto", transition: { duration: 0.36, ease: "easeOut" } },
        exit: { opacity: 0, height: 0, transition: { duration: 0.28, ease: "easeIn" } },
      };

  const iconVariants: Variants = shouldReduceMotion
    ? { closed: {}, open: {} }
    : {
        closed: { rotate: 0 },
        open: { rotate: 180, transition: { duration: 0.25, ease: "easeOut" } },
      };

  const floatY = shouldReduceMotion ? 0 : [0, -6, 0];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-2xl md:text-3xl font-extrabold text-gray-900 mb-8">
          Common Questions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left image card */}
          <motion.div
            className="relative rounded-2xl overflow-hidden shadow-lg"
            initial="hidden"
            animate="visible"
            variants={listVariants}
          >
            <motion.div
              className="relative h-[320px] sm:h-[380px]"
              animate={shouldReduceMotion ? undefined : { y: floatY }}
              transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
              style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
            >
              <Image
                src="/faq-left.jpg"
                alt="yoga help"
                fill
                style={{ objectFit: "cover" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />

              {/* dark gradient overlay for legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-transparent" />

              {/* content inside overlay */}
              <div className="absolute left-6 bottom-6 right-6 z-20">
                <h3 className="text-white text-xl sm:text-2xl font-semibold leading-tight">
                  Need any help? Don't hesitate to join us.
                </h3>

                <p className="mt-3 text-sm text-white/90 max-w-md">
                  Learn how our programs can support your daily habit and help
                  build a calm practice.
                </p>

                <div className="mt-5 flex items-center gap-3">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-3 bg-white text-gray-900 px-4 py-2.5 rounded-full font-medium shadow-lg"
                  >
                    Get in touch
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-900 text-white">
                      →
                    </span>
                  </a>
                </div>
              </div>

              {/* small frosted CTA at top-left (optional visual) */}
              <div className="absolute left-4 top-4">
                <motion.div
                  className="p-2 rounded-full bg-white/8 backdrop-blur-sm border border-white/10 cursor-grab"
                  drag={!shouldReduceMotion ? true : false}
                  dragConstraints={{ top: -24, bottom: 24, left: -24, right: 24 }}
                  dragElastic={0.12}
                  whileTap={!shouldReduceMotion ? { scale: 0.96 } : undefined}
                  aria-hidden
                  title="Movable accent"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Right accordion */}
          <motion.div
            className=""
            initial="hidden"
            animate="visible"
            variants={listVariants}
          >
            <div className="space-y-4">
              {FAQS.map((f, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <motion.div
                    key={idx}
                    className="group bg-gray-50 rounded-xl border border-gray-100 shadow-sm overflow-hidden"
                    variants={itemVariants}
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full text-left flex items-center justify-between gap-4 p-4 md:p-5 text-sm md:text-base font-medium text-gray-800 bg-transparent"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${idx}`}
                    >
                      <span>{f.q}</span>

                      <motion.span
                        className="flex-shrink-0"
                        variants={iconVariants}
                        initial={isOpen ? "open" : "closed"}
                        animate={isOpen ? "open" : "closed"}
                        aria-hidden
                      >
                        <svg
                          className="w-5 h-5 text-gray-500"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
                        </svg>
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-${idx}`}
                          key="content"
                          className="px-4 md:px-5 pb-4 md:pb-5 pt-0 text-sm text-gray-600"
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          variants={contentVariants}
                        >
                          <div>{f.a}</div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* accessibility/style fallback for browsers */}
      <style jsx>{`
        button {
          border: 0;
          background: transparent;
        }
      `}</style>
    </section>
  );
}
