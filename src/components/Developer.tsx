/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { DEVELOPER_STATS, BRAND_CONFIG } from "../data/projectData";
import { ShieldAlert, Award, Landmark } from "lucide-react";

export default function Developer() {
  return (
    <section
      id="developer"
      className="py-24 sm:py-32 bg-[#141412] text-[#FAF9F6] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Background glow accent */}
      <div className="absolute left-0 bottom-0 w-[30rem] h-[30rem] luxury-glow-subtle pointer-events-none" />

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
              THE VISIONARY BRAND
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-[1.1] text-[#FAF9F6]"
            >
              BUILT ON A <br />
              <span className="text-[#B9A47A] italic font-normal">FOUNDATION OF TRUST.</span>
            </motion.h2>
          </div>

          <div className="lg:col-span-5 lg:pt-8 text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3, duration: 1 }}
              className="font-sans text-sm sm:text-base text-[#9B9890] font-light leading-relaxed tracking-wide mb-6"
            >
              {BRAND_CONFIG.developerName} creates spaces designed to endure — in architectural aesthetics, in everyday sensory experience, and in long-term legacy value.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.4, duration: 1 }}
              className="font-sans text-sm text-[#9B9890]/80 font-light leading-relaxed tracking-wide"
            >
              Every landmark is shaped by a relentless commitment to thoughtful engineering, lasting craftsmanship, and the deep belief that where you live should ultimately elevate how you live.
            </motion.p>
          </div>
        </div>

        {/* Milestone stats blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12 border-t border-[#33372F]/30 pt-16">
          {DEVELOPER_STATS.map((stat, idx) => {
            // Curate beautiful corresponding icon indicators
            const icons = [
              <Award className="w-5 h-5 text-[#B9A47A]" />,
              <Landmark className="w-5 h-5 text-[#B9A47A]" />,
              <ShieldAlert className="w-5 h-5 text-[#B9A47A]" />,
            ];

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: idx * 0.15, duration: 0.8 }}
                className="flex flex-col bg-[#0B0B0A] border border-[#33372F]/30 p-8 text-left relative overflow-hidden group hover:border-[#B9A47A]/30 transition-colors duration-300"
              >
                {/* Floating graphic corner line */}
                <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-[#33372F]/40 group-hover:border-[#B9A47A]/30 transition-colors" />

                <div className="mb-6 bg-[#141412] p-3 w-fit border border-[#33372F]/50">
                  {icons[idx]}
                </div>

                <span className="font-serif text-4xl sm:text-5xl text-[#B9A47A] font-light tracking-tight leading-none mb-3">
                  {stat.value}
                </span>

                <span className="text-[10px] sm:text-xs tracking-[0.25em] text-[#9B9890] font-sans font-semibold uppercase leading-normal">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
