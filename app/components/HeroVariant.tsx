// components/HeroVariant.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

export default function HeroVariant() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // Variants
  const contentVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 12, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.2, 0.9, 0.2, 1] } },
      };

  const floatLoop = shouldReduceMotion ? undefined : { y: [0, -6, 0] };

  return (
    <section className="relative min-h-[66vh] lg:min-h-[90vh]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero-2.jpg"
          alt="Meditation Hero"
          fill
          style={{ objectFit: "cover" }}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
      </div>

      {/* Main wrapper same width as previous components */}
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-20 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-6">

          {/* LEFT CONTENT */}
          <motion.div
            className={`lg:col-span-6 z-20`}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={contentVariants}
          >
            <motion.p
              className="text-xs sm:text-sm text-white/75 mb-3"
              animate={floatLoop}
              transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
            >
              Main Query Efficiency
            </motion.p>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-[40px] lg:text-[46px] font-extrabold leading-tight text-white max-w-[520px]"
              initial={{ opacity: 0, y: 6 }}
              animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
              transition={{ duration: 0.7, delay: 0.06, ease: "easeOut" }}
            >
              Where Sustainability
              <br />
              Meets Meditation.
            </motion.h1>

            <div className="mt-9">
              <motion.div whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined} whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}>
                <Link
                  href="#start"
                  className="inline-flex items-center gap-3 rounded-full bg-white text-gray-900 px-5 py-3 shadow-lg text-sm"
                >
                  Start Doing Today
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-900 text-white">
                    +
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT BALANCER */}
          <div className="lg:col-span-6 relative min-h-[250px]" />

          {/* LEFT FROSTED CARD */}
          <motion.div
            className={`absolute left-6 sm:left-10 lg:left-42 bottom-16 lg:bottom-8 z-30
              w-[260px] sm:w-[300px] md:w-[320px] rounded-2xl`}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={cardVariants}
            style={{ transitionDelay: mounted ? "120ms" : "0ms" }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 text-white shadow-xl"
              animate={floatLoop}
              transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
              style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
            >
              <div className="flex items-center gap-3">
                <div className="flex -space-x-3 items-center">
                  {["avatar1", "avatar2", "avatar3"].map((a) => (
                    <div
                      key={a}
                      className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/30"
                    >
                      <Image
                        src={`/${a}.jpg`}
                        alt={a}
                        width={36}
                        height={36}
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                  ))}
                </div>
                <div className="ml-auto text-sm text-white/80">Plus 2k</div>
              </div>

              <p className="mt-3 text-sm text-white/80">
                The perfect organizer and developer for dream agency.
              </p>

              <div className="mt-4 border-t border-white/10 pt-3 flex items-center justify-between">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold">4.9</div>
                  <div className="text-xs text-white/70">(RATING)</div>
                </div>

                <div className="text-xl text-yellow-400">★</div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT FROSTED SMALL CARD (draggable) */}
          <motion.div
            className={`absolute right-6 sm:right-10 lg:right-20 bottom-2 lg:bottom-14 z-30
              w-[200px] sm:w-[250px] md:w-[280px] rounded-2xl`}
            initial={{ opacity: 0, y: 10 }}
            animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            drag={!shouldReduceMotion ? true : false}
            dragConstraints={{ top: -40, bottom: 40, left: -40, right: 40 }}
            dragElastic={0.12}
            whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}
            whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3 text-white shadow-md flex gap-3">
              <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src="/thumb.jpg"
                  alt="thumb"
                  width={56}
                  height={56}
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className="flex-1">
                <div className="text-sm font-semibold">
                  Experience the future of meditation
                </div>
                <p className="text-xs text-white/80 mt-1">
                  Breathe deeply & practice with healing visual recordings.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
