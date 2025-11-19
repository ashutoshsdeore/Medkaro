// components/MissionValues.tsx
"use client";

import React, { useEffect, useState } from "react";

import { motion, Variants, useReducedMotion } from "framer-motion";

export default function MissionValues() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const containerVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.08, when: "beforeChildren" } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
      };

  const hoverAnim = shouldReduceMotion ? undefined : { y: -6, scale: 1.02 };

  return (
    <motion.section
      className="w-full py-20 bg-[#f8f9fa]"
      initial="hidden"
      animate={mounted ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div className="text-center mb-14" variants={cardVariants}>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Our Mission & Values
          </h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to creating a space where wellness, mindfulness, and community come together
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-10" variants={containerVariants}>
          {/* Card 1 */}
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-md"
            variants={cardVariants}
            whileHover={hoverAnim}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
            role="article"
            aria-label="Passionate Community"
          >
            <div className="w-14 h-14 rounded-xl bg-[#0D1A22] flex items-center justify-center mb-6 shadow-sm">
              <svg className="w-7 h-7 text-white" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Passionate Community</h3>
            <p className="text-gray-600">
              We believe in creating a supportive and welcoming environment where everyone can grow and thrive on their wellness journey.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-md"
            variants={cardVariants}
            whileHover={hoverAnim}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
            role="article"
            aria-label="Goal-Oriented Approach"
          >
            <div className="w-14 h-14 rounded-xl bg-[#0D1A22] flex items-center justify-center mb-6 shadow-sm">
              <svg className="w-7 h-7 text-white" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="3" fill="white" />
                <circle cx="12" cy="12" r="8" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Goal-Oriented Approach</h3>
            <p className="text-gray-600">
              Our structured programs are designed to help you achieve your meditation and yoga goals, step by step.
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-md"
            variants={cardVariants}
            whileHover={hoverAnim}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
            role="article"
            aria-label="Expert Guidance"
          >
            <div className="w-14 h-14 rounded-xl bg-[#0D1A22] flex items-center justify-center mb-6 shadow-sm">
              <svg className="w-7 h-7 text-white" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M12 4a4 4 0 00-4 4v6a4 4 0 008 0V8a4 4 0 00-4-4z" fill="white" />
                <path d="M8 17l-2 4 6-3 6 3-2-4" fill="white" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Expert Guidance</h3>
            <p className="text-gray-600">
              Learn from certified instructors with years of experience in meditation, yoga, and holistic wellness practices.
            </p>
          </motion.div>

          {/* Card 4 */}
          <motion.div
            className="bg-white rounded-3xl p-10 shadow-md"
            variants={cardVariants}
            whileHover={hoverAnim}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
            role="article"
            aria-label="Inclusive Community"
          >
            <div className="w-14 h-14 rounded-xl bg-[#0D1A22] flex items-center justify-center mb-6 shadow-sm">
              <svg className="w-7 h-7 text-white" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
                <circle cx="12" cy="7" r="4" fill="white" />
                <path d="M4 20c0-4 4-7 8-7s8 3 8 7v1H4v-1z" fill="white" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Inclusive Community</h3>
            <p className="text-gray-600">
              Join a diverse community of practitioners from all walks of life, united by the desire for inner peace and wellness.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
