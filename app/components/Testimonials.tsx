// components/Testimonials.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, Variants, useReducedMotion } from "framer-motion";

type Testimonial = {
  title: string;
  body: string;
  author: string;
  role?: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    title: "Sign me up !",
    body:
      "Our certified yoga instructors bring years of experience and a passion for teaching. They're dedicated to helping you deepen your practice, no matter your level. These heartfelt changes.",
    author: "Olivia K",
    role: "Instructor",
  },
  {
    title: "Superb Results",
    body:
      "Our certified yoga instructors bring years of experience and a passion for teaching. They're dedicated to helping you deepen your practice, no matter your level. These heartfelt changes.",
    author: "Olivia R",
    role: "Wellness",
  },
  {
    title: "Can't Compare",
    body:
      "Our certified yoga instructors bring years of experience and a passion for teaching. They're dedicated to helping you deepen your practice, no matter your level. These heartfelt changes.",
    author: "Olivia K",
    role: "Instructor",
  },
];

export default function Testimonials() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const listVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.12, when: "beforeChildren" } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 14, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.2, 0.9, 0.2, 1] } },
      };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header: title + action pill */}
        <div className="flex items-start justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Meet Expert Instructor
          </h2>

          <div className="flex items-center gap-3">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-3 bg-gray-900 text-white px-4 py-2 rounded-full shadow hover:bg-black/90"
              aria-label="View all reviews"
            >
              <span>View All Reviews</span>
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-gray-900">
                +
              </span>
            </Link>
          </div>
        </div>

        {/* Cards grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={listVariants}
        >
          {TESTIMONIALS.map((t, idx) => (
            <motion.article
              key={idx}
              className="relative bg-gray-50 rounded-2xl p-6 shadow-sm border border-gray-100"
              aria-labelledby={`testi-${idx}-title`}
              variants={cardVariants}
              whileHover={!shouldReduceMotion ? { y: -6, scale: 1.02 } : undefined}
              whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
            >
              {/* Quote icon */}
              <div className="rounded-md inline-flex items-center justify-center w-10 h-10 bg-white/80 text-gray-800 shadow-sm mb-4">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M7 7h3v6H7z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M14 7h3v6h-3z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              <h3 id={`testi-${idx}-title`} className="text-lg font-semibold text-gray-900 mb-3">
                {t.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                {t.body}
              </p>

              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium text-gray-900">{t.author}</div>
                  {t.role && <div className="text-xs text-gray-500">{t.role}</div>}
                </div>
                <div className="text-2xl text-gray-300">“</div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
