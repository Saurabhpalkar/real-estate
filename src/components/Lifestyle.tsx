/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { IMAGES } from "../data/projectData";

export default function Lifestyle() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax animation scroll triggers
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section
      id="lifestyle"
      ref={containerRef}
      className="relative h-[80vh] sm:h-screen w-full overflow-hidden flex items-center justify-center bg-[#0B0B0A]"
    >
      {/* Parallax Background Frame */}
      <motion.div
        style={{ y: yBg }}
        className="absolute inset-0 z-0 h-[124%] w-full"
      >
        <img
          src={IMAGES.lifestyle}
          alt="Luxury high-rise residential lifestyle balcony overlooking skyline"
          className="w-full h-full object-cover filter brightness-[0.55]"
          referrerPolicy="no-referrer"
        />
        {/* Soft elegant gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0A] via-transparent to-[#0B0B0A]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/40 via-transparent to-[#0B0B0A]/40" />
      </motion.div>

      {/* Grid line motif */}
      <div className="absolute inset-0 flex justify-between max-w-7xl mx-auto px-6 md:px-12 pointer-events-none z-10">
        <div className="w-[1px] h-full bg-[#33372F]/5" />
        <div className="w-[1px] h-full bg-[#33372F]/5 hidden md:block" />
        <div className="w-[1px] h-full bg-[#33372F]/5" />
      </div>

      {/* Cinematic Copywriting Overlays */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-xs tracking-[0.4em] text-[#B9A47A] font-sans font-bold uppercase block mb-4"
        >
          CURATED LIFESTYLE
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6] mb-8"
        >
          MORE THAN A <br />
          <span className="text-[#B9A47A] italic font-normal">RESIDENCE.</span>
        </motion.h2>

        {/* Poetic Narrative Columns */}
        <div className="flex flex-col gap-3 max-w-2xl mx-auto border-t border-[#B9A47A]/30 pt-8">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="font-serif text-xl sm:text-2xl md:text-3xl text-[#FAF9F6] font-light italic tracking-wide"
          >
            "Mornings begin with quiet marine light."
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-serif text-xl sm:text-2xl md:text-3xl text-[#FAF9F6] font-light italic tracking-wide"
          >
            "Evenings open to the glowing city skyline."
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif text-xl sm:text-2xl md:text-3xl text-[#B9A47A] font-normal italic tracking-wide"
          >
            "And everything in between is designed to feel effortless."
          </motion.p>
        </div>
      </div>
    </section>
  );
}
