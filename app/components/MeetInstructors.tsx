// components/MeetInstructors.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, Variants, useReducedMotion } from "framer-motion";

type Instructor = {
  name: string;
  desc: string;
  image: string;
};

const instructors: Instructor[] = [
  {
    name: "Brooklyn Simmons",
    desc: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/instructor-1.jpg",
  },
  {
    name: "Leslie Alexander",
    desc: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/instructor-2.jpg",
  },
  {
    name: "Ronald Richards",
    desc: "All the Lorem Ipsum generators on the Internet tend to repeat predefined",
    image: "/instructor-3.jpg",
  },
];

export default function MeetInstructors() {
  const [mounted, setMounted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  const listVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.06 } },
      };

  const cardVariants: Variants = shouldReduceMotion
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 12, scale: 0.995 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.2, 0.9, 0.2, 1] } },
      };

  const imgFloat = shouldReduceMotion ? undefined : { y: [0, -6, 0] };

  return (
    <section className="py-14 md:py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + right text */}
        <div className="flex items-start justify-between mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
            Meet Expert Instructor
          </h2>

          <p className="hidden md:block text-sm text-gray-500 max-w-sm leading-relaxed">
            It’s a way of life. Whether you're a beginner or an experienced yogi,
            our welcoming community is here to support you.
          </p>
        </div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          initial="hidden"
          animate={mounted ? "visible" : "hidden"}
          variants={listVariants}
        >
          {instructors.map((i, idx) => (
            <motion.article
              key={idx}
              className="relative rounded-[32px] overflow-hidden shadow-lg"
              variants={cardVariants}
              whileHover={!shouldReduceMotion ? { y: -6, scale: 1.02 } : undefined}
              whileTap={!shouldReduceMotion ? { scale: 0.995 } : undefined}
              drag={!shouldReduceMotion ? "y" : false}
              dragConstraints={{ top: -8, bottom: 8 }}
              dragElastic={0.08}
              style={{ cursor: shouldReduceMotion ? "default" : "grab" }}
            >
              {/* IMAGE */}
              <motion.div
                className="relative w-full h-[360px] md:h-[420px]"
                animate={imgFloat}
                transition={shouldReduceMotion ? undefined : { duration: 6, ease: "easeInOut", repeat: Infinity }}
                style={{ willChange: shouldReduceMotion ? undefined : "transform" }}
              >
                <Image
                  src={i.image}
                  alt={i.name}
                  fill
                  className="object-cover"
                  priority
                />

                {/* TOP RIGHT ICON */}
                <button
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/30 backdrop-blur-md border border-white/40 flex items-center justify-center text-white hover:bg-white/40 transition"
                  aria-label="Open"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>

                {/* EXACT SAME GRADIENT AS GIVEN IMAGE */}
                <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
              </motion.div>

              {/* TEXT INSIDE GRADIENT (BLURRED BOTTOM CONTENT BOX) */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <div className="p-4 rounded-2xl bg-white/15 backdrop-blur-[14px] border border-white/20 shadow-lg w-full">
                  <h3 className="text-lg text-white font-semibold">{i.name}</h3>
                  <p className="text-sm text-white/90 mt-1 leading-snug">
                    {i.desc}
                  </p>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    <Link href={`/instructors/${i.name.replace(/\s+/g, "-").toLowerCase()}`} className="text-sm text-white/90 hover:underline">
                      View profile
                    </Link>

                    <button
                      className="inline-flex items-center gap-2 rounded-full bg-white text-gray-900 px-3 py-1 text-sm shadow"
                      aria-label={`Book session with ${i.name}`}
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
