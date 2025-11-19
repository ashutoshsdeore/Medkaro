// components/ContactSection.tsx
"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, Variants, useReducedMotion, useInView } from "framer-motion";

export default function ContactSection() {
  // Coordinates for Mumbai
  const lat = 19.0760;
  const lng = 72.8777;

  // iframe embed src (interactive map)
  const embedSrc = `https://www.google.com/maps?q=${lat},${lng}&z=13&output=embed`;

  // open-in-google-maps / directions url
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  // Local uploaded map image path (kept as fallback / placeholder)
  const mapsImageUrl = "/mnt/data/751c41f6-6b9f-4f8e-8ad6-a47a50b421ee.png";

  // animation state
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // in-view for the left form so we can trigger small micro-animations when scrolled into view
  const formRef = useRef<HTMLDivElement | null>(null);

  const formInView = useInView(formRef, { once: true, margin: "-8% 0px" });

  // motion variants
  const containerVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.08, when: "beforeChildren" } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: "easeOut" } },
      };

  const inputVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, x: -8 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.36, ease: "easeOut" } },
      };

  const mapFloat = shouldReduceMotion ? undefined : { y: [0, -6, 0] };

  // simple submit handler (kept as you had it)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder — you can replace with real API call
    // small visual confirmation would be here (toast/modal) if desired
    // console.log("form submitted");
  };

  return (
    <section className="w-full bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Info Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {[
            {
              title: "Email",
              children: (
                <>
                  <a href="mailto:info@medkaro.com" className="hover:underline">info@medkaro.com</a>
                  <br />
                  <a href="mailto:support@medkaro.com" className="hover:underline">support@medkaro.com</a>
                </>
              ),
              icon: (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M3 8.5v7a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="white" fill="white"/>
                  <path d="M21 8.5L12 14 3 8.5" stroke="white" fill="white"/>
                </svg>
              ),
            },
            {
              title: "Phone",
              children: (
                <>
                  <a href="tel:+919876543210" className="hover:underline">+91 98765 43210</a>
                  <br />
                  <a href="tel:+919876543211" className="hover:underline">+91 98765 43211</a>
                </>
              ),
              icon: (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M22 16.92V21a1 1 0 01-1.11 1 19.86 19.86 0 01-8.63-3.07A19.5 19.5 0 013.07 9.74 19.86 19.86 0 01.01 1.11 1 1 0 011 0h4.09a1 1 0 011 .75c.12.62.36 1.94.78 2.87a1 1 0 01-.24 1.02L5.6 6.6a16 16 0 006.8 6.8l1.97-1.97a1 1 0 011.02-.24c.93.42 2.25.66 2.87.78a1 1 0 01.75 1V21z" stroke="white" fill="white"/>
                </svg>
              ),
            },
            {
              title: "Location",
              children: (
                <>
                  Mumbai, Maharashtra
                  <br />
                  India - 400001
                </>
              ),
              icon: (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M12 21s8-4.5 8-11a8 8 0 10-16 0c0 6.5 8 11 8 11z" stroke="white" fill="white"/>
                  <circle cx="12" cy="10" r="2.5" fill="white"/>
                </svg>
              ),
            },
            {
              title: "Working Hours",
              children: (
                <>
                  Mon - Fri: 6AM - 10PM
                  <br />
                  Sat - Sun: 7AM - 8PM
                </>
              ),
              icon: (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                  <path d="M12 1v11" stroke="white" fill="white"/>
                  <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" stroke="white" fill="white"/>
                </svg>
              ),
            },
          ].map((card, i) => (
            <motion.div
              key={i}
              className="bg-white rounded-2xl shadow-sm p-8 text-center border border-white/60"
              variants={cardVariants}
              whileHover={!shouldReduceMotion ? { y: -6, scale: 1.02 } : undefined}
              whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
            >
              <div className="mx-auto w-14 h-14 rounded-full bg-[#0D1A22] flex items-center justify-center mb-4">
                {card.icon}
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">{card.title}</h4>
              <p className="text-sm text-gray-500">{card.children}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Form */}
          <motion.div
            ref={formRef}
            className="animate-section"
            initial="hidden"
            animate={formInView || mounted ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.h2 className="text-3xl font-extrabold text-gray-900 mb-4" variants={cardVariants}>
              Send Us a Message
            </motion.h2>
            <motion.p className="text-gray-600 mb-8 max-w-xl" variants={cardVariants}>
              Have a question or want to learn more about our classes? Fill out the form below and we'll get back to you as soon as possible.
            </motion.p>

            <form className="space-y-6" onSubmit={handleSubmit} aria-label="Contact form">
              <motion.div variants={inputVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EB39C]"
                />
              </motion.div>

              <motion.div variants={inputVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EB39C]"
                />
              </motion.div>

              <motion.div variants={inputVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EB39C]"
                />
              </motion.div>

              <motion.div variants={inputVariants}>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  rows={6}
                  placeholder="Tell us how we can help you..."
                  className="w-full rounded-lg border border-gray-200 px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0EB39C]"
                />
              </motion.div>

              <motion.div variants={cardVariants}>
                {/* <-- changed to motion.button here so Framer props are valid --> */}
                <motion.button
                  type="submit"
                  className="w-full md:w-1/2 bg-[#0D1A22] text-white font-semibold rounded-full px-6 py-4 shadow flex items-center justify-center gap-3"
                  whileHover={!shouldReduceMotion ? { scale: 1.02 } : undefined}
                  whileTap={!shouldReduceMotion ? { scale: 0.98 } : undefined}
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M22 2L11 13" stroke="white" fill="white"/>
                    <path d="M22 2L15 22l-4-9-9-4 18-3z" stroke="white" fill="white"/>
                  </svg>
                  <span>Send Message</span>
                </motion.button>
              </motion.div>
            </form>
          </motion.div>

          {/* Right: Map / Find Us */}
          <motion.div
            className="relative"
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={cardVariants}
          >
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Find Us Here</h2>

            <motion.div
              className="rounded-2xl overflow-hidden shadow-lg border border-white/60"
              animate={mapFloat}
              transition={shouldReduceMotion ? undefined : { duration: 8, ease: "easeInOut", repeat: Infinity }}
              style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
            >
              {/* Interactive Google Maps iframe */}
              <iframe
                title="Mumbai map"
                className="w-full h-[480px] border-0"
                src={embedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                aria-label="Mumbai map"
              />

              {/* Fallback: clickable preview image (will be visible if iframe is blocked / JS disabled) */}
              <div className="hidden">
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-hidden>
                  <Image src={mapsImageUrl} alt="Mumbai map preview" width={800} height={480} style={{ objectFit: "cover" }} />
                </a>
              </div>

              {/* Open in Google Maps button */}
              <div className="p-6 flex justify-end">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#0D1A22] text-white font-semibold rounded-full px-5 py-3 shadow"
                >
                  Open in Google Maps
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
