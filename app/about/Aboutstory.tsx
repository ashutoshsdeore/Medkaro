// components/AboutStory.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

export default function AboutStory() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const containerVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
      };

  const textVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.56, ease: "easeOut" } },
      };

  const imageFloat = shouldReduceMotion ? undefined : { y: [0, -8, 0] };

  return (
    <section className="w-full py-20">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {/* LEFT TEXT AREA */}
          <motion.div className="text-left" variants={textVariants}>
            <motion.h2
              className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6"
              variants={textVariants}
            >
              Our Story
            </motion.h2>

            <motion.p className="text-gray-700 text-lg leading-relaxed mb-6" variants={textVariants}>
              MedKaro was founded with a simple vision: to make the transformative
              practices of meditation and yoga accessible to everyone, regardless of
              their experience level or background.
            </motion.p>

            <motion.p className="text-gray-700 text-lg leading-relaxed mb-6" variants={textVariants}>
              What started as a small community gathering has grown into a thriving
              platform that serves thousands of practitioners worldwide. Our journey
              has been guided by the belief that inner peace and physical wellness
              are fundamental rights, not luxuries.
            </motion.p>

            <motion.p className="text-gray-700 text-lg leading-relaxed" variants={textVariants}>
              Today, we continue to honor the ancient traditions while embracing
              modern approaches to wellness, creating a unique blend that resonates
              with contemporary lifestyles.
            </motion.p>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="relative w-full h-[700px] rounded-2xl overflow-hidden shadow-xl"
            animate={mounted && !shouldReduceMotion ? imageFloat : undefined}
            transition={shouldReduceMotion ? undefined : { duration: 8, ease: "easeInOut", repeat: Infinity }}
            style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
            variants={shouldReduceMotion ? undefined : textVariants}
          >
            <Image src="/story1.jpeg" alt="Yoga session" fill style={{ objectFit: "cover" }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
