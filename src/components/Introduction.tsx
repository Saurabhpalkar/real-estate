/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { INTRO_STATS, IMAGES, BRAND_CONFIG } from "../data/projectData";

export default function Introduction() {
  return (
    <section
      id="project"
      className="relative py-24 sm:py-32 bg-[#141412] text-[#FAF9F6] overflow-hidden"
    >
      {/* Decorative luxury gradient glow */}
      <div className="absolute right-0 top-1/4 w-[40rem] h-[40rem] luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Editorial Layout Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start mb-20">
          <div className="lg:col-span-7">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3"
            >
              PROJECT OVERVIEW
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-[1.1] text-[#FAF9F6]"
            >
              A HOME ABOVE <br />
              <span className="text-[#B9A47A] italic font-normal">THE ORDINARY.</span>
            </motion.h2>
          </div>

          <div className="lg:col-span-5 lg:pt-8">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-sans text-sm sm:text-base text-[#9B9890] font-light leading-relaxed tracking-wide mb-6"
            >
              {BRAND_CONFIG.projectName} is designed for those who seek more than an address. Rising gracefully over the Mumbai horizon, this tower is a statement of architectural harmony, sculpted lines, and quiet luxury.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 1 }}
              className="font-sans text-sm text-[#9B9890]/80 font-light leading-relaxed tracking-wide"
            >
              Here, architecture opens itself to infinite sky. Landscaped podium gardens offer moments of complete pause. Every residence is meticulously crafted around the ethos that luxury is not loud excess — it is the freedom to live beautifully in light and space.
            </motion.p>
          </div>
        </div>

        {/* Visual & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Large Architectural Portrait */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 1.05 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden aspect-[4/3] group bg-[#0B0B0A]"
            >
              <img
                src={IMAGES.intro}
                alt="Aurelia Heights Tower architecture crop"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2s] ease-out filter brightness-[0.85] hover:brightness-[0.95]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/40 to-transparent pointer-events-none" />
            </motion.div>
          </div>

          {/* Luxury Stats Columns */}
          <div className="lg:col-span-5 flex flex-col justify-center h-full">
            <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:gap-y-16">
              {INTRO_STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col border-t border-[#33372F]/50 pt-6"
                >
                  <span className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#B9A47A] font-light tracking-tight leading-none mb-3">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-xs tracking-[0.25em] text-[#9B9890] font-sans font-semibold uppercase leading-tight">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
