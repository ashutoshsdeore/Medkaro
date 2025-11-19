// components/Testimonials.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { motion, Variants, useReducedMotion } from "framer-motion";

type Testimonial = {
  name: string;
  role: string;
  text: string;
  avatar: string;
  rating?: number;
};

const testimonials: Testimonial[] = [
  {
    name: "Priya Sharma",
    role: "Software Engineer",
    text:
      "MedKaro has completely transformed my life. The meditation practices have helped me manage stress better, and I feel more focused at work. The instructors are incredibly knowledgeable and supportive.",
    avatar: "/profile1.jpg",
    rating: 5,
  },
  {
    name: "Rajesh Kumar",
    role: "Business Owner",
    text:
      "I was skeptical at first, but after just a few weeks with MedKaro, I noticed significant improvements in my flexibility and mental clarity. The yoga sessions are perfectly structured for beginners like me.",
    avatar: "/profile4.jpg",
    rating: 5,
  },
  {
    name: "Anita Desai",
    role: "Teacher",
    text:
      "The community at MedKaro is amazing! Everyone is so welcoming and encouraging. I've made lifelong friends while improving my physical and mental health. Best decision ever!",
    avatar: "/profiles2.jpg",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Marketing Manager",
    text:
      "As someone with a hectic schedule, I appreciate how flexible MedKaro is. The variety of classes means I can always find something that fits my needs and schedule. Highly recommended!",
    avatar: "/profiles5.jpg",
    rating: 5,
  },
  {
    name: "Meera Patel",
    role: "Doctor",
    text:
      "The holistic approach at MedKaro addresses both mind and body. I've seen remarkable improvements in my patients who I've referred here. The instructors truly care about each individual's journey.",
    avatar: "/profile3.jpg",
    rating: 5,
  },
  {
    name: "Arjun Reddy",
    role: "Student",
    text:
      "MedKaro helped me during my exam stress. The breathing techniques and meditation practices have been invaluable. I'm now more calm, focused, and my grades have improved significantly!",
    avatar: "/avatar2.jpg",
    rating: 5,
  },
];

export default function Testimonials() {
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

  const statVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 12, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: [0.2, 0.9, 0.2, 1] } },
      };

  const hoverAnim = shouldReduceMotion ? undefined : { y: -6, scale: 1.02 };

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Stats */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={containerVariants}
        >
          <motion.div className="rounded-2xl bg-gradient-to-b from-gray to-gray px-8 py-10 text-center shadow-sm" variants={statVariants}>
            <div className="text-4xl md:text-5xl font-extrabold text-gray-700">98%</div>
            <div className="mt-3 text-gray-600">Satisfaction Rate</div>
          </motion.div>

          <motion.div className="rounded-2xl bg-gradient-to-b from-gray to-gray px-8 py-10 text-center shadow-sm" variants={statVariants}>
            <div className="text-4xl md:text-5xl font-extrabold text-gray-700">10k+</div>
            <div className="mt-3 text-gray-600">Happy Students</div>
          </motion.div>

          <motion.div className="rounded-2xl bg-gradient-to-b from-gray to-gray px-8 py-10 text-center shadow-sm" variants={statVariants}>
            <div className="text-4xl md:text-5xl font-extrabold text-gray-700">4.9</div>
            <div className="mt-3 text-gray-600">Average Rating</div>
          </motion.div>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {testimonials.map((t, idx) => (
            <motion.article
              key={idx}
              className="bg-white rounded-2xl p-8 shadow-lg border border-white/60"
              variants={cardVariants}
              whileHover={hoverAnim}
              whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
              aria-labelledby={`testi-${idx}-title`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={`${t.name} avatar`}
                    width={56}
                    height={56}
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div>
                  <div id={`testi-${idx}-title`} className="text-lg font-semibold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">{t.role}</div>
                </div>
              </div>

              {/* stars */}
              <div className="flex items-center mb-4" aria-hidden>
                {Array.from({ length: t.rating ?? 5 }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 mr-1" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.455a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.989 2.381c-.784.57-1.838-.197-1.539-1.118l1.286-3.955a1 1 0 00-.364-1.118L2.025 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69L9.05 2.927z" />
                  </svg>
                ))}
              </div>

              {/* quote icon */}
              <div className="text-[#9fe9e0] text-3xl mb-4">“</div>

              <p className="text-gray-700 leading-relaxed">{t.text}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
