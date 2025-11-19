// components/CallToActionAndShare.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, Variants, useReducedMotion } from "framer-motion";

export default function CallToActionAndShare() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const container: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };

  const item: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: "easeOut" } } };

  const imgFloat = shouldReduceMotion ? undefined : { y: [0, -6, 0] };

  return (
    <section className="w-full">
      {/* READY SECTION */}
      <motion.div
        className="bg-[#0D1A22] py-20"
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
        variants={container}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* LEFT TEXT */}
          <motion.div variants={item}>
            <motion.h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6">
              Ready to Start Your Journey?
            </motion.h2>

            <motion.p className="text-gray-300 text-lg max-w-xl leading-relaxed mb-8" variants={item}>
              Join thousands of satisfied students who have transformed their lives through meditation and yoga.
              Your journey to wellness starts here.
            </motion.p>

            <motion.button
              className="px-10 py-4 bg-gray-800 transition text-white font-semibold rounded-full text-lg shadow-lg"
              whileHover={!shouldReduceMotion ? { scale: 1.03, y: -2 } : undefined}
              whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
              aria-label="Get Started Today"
              variants={item}
            >
              Get Started Today
            </motion.button>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            className="rounded-2xl overflow-hidden shadow-xl"
            variants={item}
            aria-hidden
          >
            <motion.div
              className="relative"
              animate={mounted && !shouldReduceMotion ? imgFloat : undefined}
              transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
              style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
            >
              <Image
                src="/group2.jpg"
                alt="Meditation bird nature image"
                width={800}
                height={500}
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* SHARE YOUR STORY */}
      <motion.div
        className="w-full bg-white py-20 text-center"
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
        variants={container}
      >
        <motion.h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900" variants={item}>
          Share Your Story
        </motion.h2>

        <motion.p className="mt-4 text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed" variants={item}>
          Have you experienced transformation with MedKaro? We'd love to hear about your journey and 
          share it with our community.
        </motion.p>

        <motion.button
          className="mt-10 px-10 py-4 bg-[#0D1A22] transition text-white font-semibold rounded-full text-lg shadow-lg"
          whileHover={!shouldReduceMotion ? { scale: 1.03, y: -2 } : undefined}
          whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
          aria-label="Submit Your Testimonial"
          variants={item}
        >
          Submit Your Testimonial
        </motion.button>
      </motion.div>
    </section>
  );
}
