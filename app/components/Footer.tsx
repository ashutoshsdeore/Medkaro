// components/Footer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, useReducedMotion, Variants } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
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

  const itemVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 8 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
      };

  const floatHeading = shouldReduceMotion ? undefined : { y: [0, -6, 0] };
  const floatCTA = shouldReduceMotion ? undefined : { y: [0, -4, 0] };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with real subscription call
    console.log("subscribe:", email);
    setEmail("");
  };

  return (
    <motion.footer
      className="relative text-white"
      initial="hidden"
      animate={mounted ? "visible" : "hidden"}
      variants={containerVariants}
    >
      {/* background image */}
      <div className="absolute inset-0 -z-10">
        <Image src="/footer.jpg" alt="Footer background" fill style={{ objectFit: "cover" }} priority />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/75 to-gray-900/95" />
      </div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-10 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* left big heading */}
          <motion.div className="lg:col-span-7" variants={itemVariants}>
            <motion.p
              className="text-sm text-white/80 mb-2"
              animate={floatHeading}
              transition={shouldReduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              Main Query Efficiency
            </motion.p>

            <motion.h2
              className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold max-w-lg leading-tight"
              animate={floatHeading}
              transition={shouldReduceMotion ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            >
              Your Life For Greater Self
              <br />
              Of Yoga Control
            </motion.h2>
          </motion.div>

          {/* right CTA pill */}
          <motion.div className="lg:col-span-5 flex items-start lg:justify-end" variants={itemVariants}>
            <motion.div className="mt-3 lg:mt-0" animate={floatCTA} transition={shouldReduceMotion ? undefined : { duration: 5, repeat: Infinity, ease: "easeInOut" }}>
              <Link href="#start" aria-label="Start Doing Today" className="inline-block">
                <motion.div
                  className="inline-flex items-center gap-3 rounded-full bg-white text-gray-900 px-5 py-3 font-medium shadow-lg hover:shadow-xl transition"
                  whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}
                  whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
                >
                  <motion.span whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}>Start Doing Today</motion.span>
                  <motion.span whileHover={!shouldReduceMotion ? { x: 2 } : undefined} className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gray-900 text-white">
                    +
                  </motion.span>
                </motion.div>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* middle content: subscription + socials and columns */}
        <motion.div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" variants={itemVariants}>
          <motion.div className="lg:col-span-5" variants={itemVariants}>
            <h3 className="text-sm text-white/80 mb-3">Subscribe to stay updated</h3>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md">
              <label htmlFor="footer-news" className="sr-only">
                Email address
              </label>

              <div className="relative flex-1">
                <input
                  id="footer-news"
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full px-5 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/40"
                />
                <motion.button
                  type="submit"
                  aria-label="Subscribe"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-gray-900 text-white flex items-center justify-center shadow"
                  whileHover={!shouldReduceMotion ? { scale: 1.05 } : undefined}
                  whileTap={!shouldReduceMotion ? { scale: 0.95 } : undefined}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>

            </form>

            <motion.div className="mt-6 flex items-center gap-4 text-gray-300" variants={itemVariants}>
              <motion.a aria-label="facebook" href="#" className="p-2 hover:text-white" whileHover={!shouldReduceMotion ? { scale: 1.06 } : undefined} whileTap={!shouldReduceMotion ? { scale: 0.96 } : undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 10-11.5 9.87v-6.99H8.9v-2.88h1.6V9.8c0-1.57.93-2.44 2.36-2.44.68 0 1.39.12 1.39.12v1.53h-.79c-.78 0-1.02.49-1.02.99v1.18h1.74l-.28 2.88h-1.46V22A10 10 0 0022 12z" /></svg>
              </motion.a>

              <motion.a aria-label="instagram" href="#" className="p-2 hover:text-white" whileHover={!shouldReduceMotion ? { scale: 1.06 } : undefined} whileTap={!shouldReduceMotion ? { scale: 0.96 } : undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 1016.5 13 4.5 4.5 0 0012 8.5zm6.8-2.9a1.2 1.2 0 11-1.2 1.2 1.2 1.2 0 011.2-1.2z" /></svg>
              </motion.a>

              <motion.a aria-label="twitter" href="#" className="p-2 hover:text-white" whileHover={!shouldReduceMotion ? { scale: 1.06 } : undefined} whileTap={!shouldReduceMotion ? { scale: 0.96 } : undefined}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.92a7.17 7.17 0 01-2.05.56 3.6 3.6 0 001.6-2 7.22 7.22 0 01-2.28.88A3.6 3.6 0 0012.2 8.6a10.22 10.22 0 01-7.42-3.76 3.6 3.6 0 001.11 4.8 3.57 3.57 0 01-1.63-.45v.05a3.6 3.6 0 002.88 3.53 3.65 3.65 0 01-1.62.06 3.61 3.61 0 003.37 2.51A7.22 7.22 0 012 19.55 10.2 10.2 0 008.8 21c6.56 0 10.15-5.43 10.15-10.14l-.01-.46A7.23 7.23 0 0022 5.92z" /></svg>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* right columns */}
          <motion.div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6" variants={itemVariants}>
            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Contacts</h4>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>📍 100 Wellness Ave, New York</li>
                <li>📞 +1 (800) 1234 567</li>
                <li>✉️ hello@medkaro.example</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Services</h4>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>Meditation</li>
                <li>About Us</li>
                <li>Mini Classes</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-gray-200 mb-3">Explore</h4>
              <ul className="text-gray-300 text-sm space-y-2">
                <li>
                  <Link href="/about" className="hover:underline">About Us</Link>
                </li>
                <li>
                  <Link href="/sitemap" className="hover:underline">Site map</Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:underline">FAQ</Link>
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* bottom copyright bar */}
      <div className="border-t border-gray-800 mt-12">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <div>
            © {new Date().getFullYear()} MedKaro — Made by{" "}
            <a href="https://leafnywebpack.com/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm text-gray-400">
              Leafny Web Pack
            </a>
          </div>

          <div className="mt-3 md:mt-0">Designed with care • All Rights Reserved</div>
        </div>
      </div>
    </motion.footer>
  );
}
