"use client";

import { motion, useReducedMotion, Variants } from "framer-motion";

export default function VisitStudio() {
  const shouldReduce = useReducedMotion();

  const fadeUp: Variants = shouldReduce
    ? {}
    : {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
      };

  const staggerParent: Variants = shouldReduce
    ? {}
    : {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.15, delayChildren: 0.1 },
        },
      };

  // only provide hover/transition when motion is allowed
  const hoverAnim = shouldReduce ? undefined : { scale: 1.05 };
  const hoverTransition = shouldReduce ? undefined : { type: "spring", stiffness: 250, damping: 15 };

  return (
    <section className="w-full py-20 bg-[#0D1A22]">
      <motion.div
        className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerParent}
      >
        {/* Title */}
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold text-white"
          variants={fadeUp}
        >
          Visit Our Studio
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="mt-4 text-white/80 text-lg max-w-3xl mx-auto"
          variants={fadeUp}
        >
          Experience our state-of-the-art facilities and meet our expert
          instructors in person. Drop by for a free trial class!
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="mt-10 flex justify-center gap-6 flex-wrap"
          variants={fadeUp}
        >
          {/* Filled Button (semantic: button). If you need a link, use motion.a instead. */}
          <button
            type="button"
            aria-label="Book a Visit"
            // only pass whileHover/transition when defined
            {...(hoverAnim ? { whileHover: hoverAnim } : {})}
            {...(hoverTransition ? { transition: hoverTransition } : {})}
            className="bg-white text-[#0D1A22] font-semibold px-10 py-4 rounded-full shadow-md hover:bg-gray-200 transition"
          >
            Book a Visit
          </button>

          {/* Outline Button */}
          <button
            type="button"
            aria-label="Schedule a Call"
            {...(hoverAnim ? { whileHover: hoverAnim } : {})}
            {...(hoverTransition ? { transition: hoverTransition } : {})}
            className="border-2 border-white text-white font-semibold px-10 py-4 rounded-full hover:bg-white hover:text-[#0D1A22] transition"
          >
            Schedule a Call
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
