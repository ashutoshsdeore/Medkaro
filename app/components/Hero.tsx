// components/Hero.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, Variants, useReducedMotion } from "framer-motion";

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  // lock body scroll on mobile menu open
  useEffect(() => {
    if (typeof window === "undefined") return;
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  // Framer motion variants
  const headerVariant: Variants = {
    hidden: { opacity: 0, y: -12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
  };

  const leftColContainer: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.08,
      },
    },
  };

  const itemVariant: Variants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "circOut" } },
  };

  const ctaVariant: Variants = {
    hidden: { opacity: 0, scale: 0.98, y: 8 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45 } },
  };

  const floatingCardVariant: Variants = {
    hidden: { opacity: 0, y: 12, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // mobile menu variants for AnimatePresence
  const mobileMenuVariant: Variants = {
    hidden: { opacity: 0, height: 0, transition: { duration: 0.28, ease: "easeOut" } },
    visible: { opacity: 1, height: "auto", transition: { duration: 0.32, ease: "easeOut" } },
    exit: { opacity: 0, height: 0, transition: { duration: 0.28, ease: "easeIn" } },
  };

  return (
    <section className="relative min-h-[76vh] lg:min-h-[100vh]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <Image src="/hero.jpg" alt="Meditation background" fill style={{ objectFit: "cover" }} priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/70" />
      </div>

      {/* Fixed glass navbar (centered content, blurred background) */}
      <motion.header
        className="absolute top-4 left-0 right-0 z-50 px-4 sm:px-6"
        initial="hidden"
        animate={mounted ? "visible" : "hidden"}
        variants={shouldReduceMotion ? undefined : headerVariant}
      >
        <div className="max-w-[1280px] mx-auto">
          <motion.div
            className="w-full bg-black/30 backdrop-blur-xl border border-white/12 rounded-2xl px-6 py-3 flex items-center justify-between shadow-lg"
            // small subtle entrance for the glass bar
            initial={{ opacity: 0, y: -6 }}
            animate={mounted ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {/* Left: logo */}
            <Link href="/" className="flex items-center gap-3" aria-label="MedKaro home">
              <div className="w-9 h-9 relative rounded-full overflow-hidden bg-white/10">
                <Image src="/logo.png" alt="MedKaro" fill style={{ objectFit: "contain" }} />
              </div>
              <span className="text-white font-semibold">MedKaro</span>
            </Link>

            {/* Center: nav links */}
            <nav className="hidden lg:flex gap-8 text-sm text-white/90">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/testimonials" className="hover:text-white">
                Testimonials
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </nav>

            {/* Right: CTA + mobile toggle */}
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={!shouldReduceMotion ? { scale: 1.03 } : undefined}
                whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
                className="hidden md:inline-flex rounded-full bg-white text-gray-900 px-5 py-2 font-medium shadow"
              >
                Get Started →
              </motion.button>

              <button
                onClick={() => setMenuOpen((s) => !s)}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-white/10 text-white"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label="Toggle menu"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  {menuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </motion.div>

          {/* Mobile dropdown under the glass bar */}
          <div className="md:hidden mt-3">
            <AnimatePresence initial={false}>
              {menuOpen && (
                <motion.nav
                  id="mobile-nav"
                  role="region"
                  aria-hidden={!menuOpen}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={shouldReduceMotion ? undefined : mobileMenuVariant}
                  className="bg-black/25 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-4 text-white space-y-2 overflow-hidden"
                >
                  <Link href="/" className="block py-2 px-2 rounded hover:bg-white/10">
                    Home
                  </Link>
                  <Link href="/about" className="block py-2 px-2 rounded hover:bg-white/10">
                    About Us
                  </Link>
                  <Link href="/testimonials" className="block py-2 px-2 rounded hover:bg-white/10">
                    Testimonials
                  </Link>
                  <Link href="/contact" className="block py-2 px-2 rounded hover:bg-white/10">
                    Contact Us
                  </Link>
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.header>

      {/* Main content wrapper - constrained width so content stays centered and doesn't touch edges */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-15">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left text column with staggered animation */}
          <motion.div
            className={`lg:col-span-6 pt-16 lg:pt-28`}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={shouldReduceMotion ? undefined : leftColContainer}
          >
            <motion.p className="text-sm text-white/80 mb-3" variants={shouldReduceMotion ? undefined : itemVariant}>
              Daily Fitness Guide
            </motion.p>

            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-white max-w-[720px]"
              variants={shouldReduceMotion ? undefined : itemVariant}
            >
              Meditations change
              <br />
              your lifestyle
            </motion.h1>

            <motion.p className="mt-6 text-white/80 max-w-xl" variants={shouldReduceMotion ? undefined : itemVariant}>
              Curated meditation and yoga programs with expert instructors — find calm, flexibility and focus.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-4" variants={shouldReduceMotion ? undefined : leftColContainer}>
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-3 bg-white text-gray-900 px-5 py-3 rounded-full font-medium shadow"
                variants={shouldReduceMotion ? undefined : ctaVariant}
                whileHover={!shouldReduceMotion ? { y: -2 } : undefined}
              >
                <span>Get In touch</span>
                <span className="inline-block w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center">→</span>
              </motion.a>

              <motion.button
                className="inline-flex items-center gap-2 border border-white/30 text-white px-4 py-2 rounded-full"
                variants={shouldReduceMotion ? undefined : ctaVariant}
                whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}
              >
                Popular Tags
              </motion.button>
            </motion.div>

            {/* Popular tags */}
            <motion.div className="mt-10 flex flex-wrap items-center gap-3" variants={shouldReduceMotion ? undefined : leftColContainer}>
              <motion.span className="text-sm text-white/90 mr-4 hidden sm:inline" variants={shouldReduceMotion ? undefined : itemVariant}>
                Popular Tags
              </motion.span>
              <motion.div className="flex gap-3" variants={shouldReduceMotion ? undefined : leftColContainer}>
                <motion.span className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm" variants={shouldReduceMotion ? undefined : itemVariant}>
                  New Fitness
                </motion.span>
                <motion.span className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm" variants={shouldReduceMotion ? undefined : itemVariant}>
                  Health Goal
                </motion.span>
                <motion.span className="px-4 py-2 rounded-full bg-white/10 text-white/90 text-sm" variants={shouldReduceMotion ? undefined : itemVariant}>
                  Fit Goal
                </motion.span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right column (keeps background visible) */}
          <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[360px]" />

          {/* Floating rating card (hidden on xs) */}
          <AnimatePresence>
            {mounted && (
              <motion.div
                className="absolute right-4 lg:right-20 bottom-12 lg:bottom-24 hidden sm:block"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={shouldReduceMotion ? undefined : floatingCardVariant}
                aria-hidden={!mounted}
              >
                <div className="w-[300px] sm:w-[360px] rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-4 text-white shadow-xl">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex -space-x-3 items-center">
                      <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/40">
                        <Image src="/avatar1.jpg" alt="avatar 1" width={36} height={36} style={{ objectFit: "cover" }} />
                      </div>
                      <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/40">
                        <Image src="/avatar2.jpg" alt="avatar 2" width={36} height={36} style={{ objectFit: "cover" }} />
                      </div>
                      <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/40">
                        <Image src="/avatar3.jpg" alt="avatar 3" width={36} height={36} style={{ objectFit: "cover" }} />
                      </div>
                    </div>

                    <div className="text-sm text-white/80">Plus 2k</div>
                  </div>

                  <p className="mt-3 text-sm text-white/80">The perfect organizer and developer for dream agency.</p>

                  <div className="mt-4 border-t border-white/10 pt-3 flex items-center justify-between">
                    <div>
                      <div className="text-3xl sm:text-4xl font-extrabold">4.9</div>
                      <div className="text-xs text-white/70">(RATING)</div>
                    </div>

                    <div className="text-2xl text-yellow-400">★</div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
