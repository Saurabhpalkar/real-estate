/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ARCHITECTURE_TABS } from "../data/projectData";
import { ArrowUpRight } from "lucide-react";

export default function Architecture() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="architecture"
      className="py-24 sm:py-32 bg-[#0B0B0A] border-t border-[#33372F]/20 relative overflow-hidden"
    >
      {/* Background glow overlay */}
      <div className="absolute left-10 bottom-0 w-[30rem] h-[30rem] luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20">
          <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
            DESIGN PHILOSOPHY
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
            ARCHITECTURE <br />
            <span className="text-[#B9A47A] italic font-normal">AS EXPERIENCE.</span>
          </h2>
        </div>

        {/* Dual-column split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Interactive Tab Navigation & Content Descriptions */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {/* Nav List */}
            <div className="flex flex-col border-l border-[#33372F]/50">
              {ARCHITECTURE_TABS.map((tab, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(idx)}
                    className="group text-left py-6 px-6 relative transition-all duration-300 overflow-hidden w-full"
                  >
                    {/* Active gold background marker */}
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-[2px] transition-transform duration-500 ease-out ${
                        isActive ? "bg-[#B9A47A] scale-y-100" : "bg-[#33372F]/20 scale-y-0 group-hover:scale-y-100"
                      }`}
                    />

                    <div className="flex items-center gap-4">
                      {/* Numeric indicator */}
                      <span
                        className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                          isActive ? "text-[#B9A47A]" : "text-[#9B9890]/40 group-hover:text-[#9B9890]/80"
                        }`}
                      >
                        0{idx + 1}
                      </span>

                      {/* Tab Name */}
                      <span
                        className={`font-sans text-sm sm:text-base tracking-[0.25em] transition-all duration-300 ${
                          isActive
                            ? "text-[#FAF9F6] font-semibold translate-x-1"
                            : "text-[#9B9890] font-light hover:text-[#FAF9F6] group-hover:translate-x-1"
                        }`}
                      >
                        {tab.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Animate Description Box */}
            <div className="min-h-[160px] pl-6 relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.5 }}
                >
                  <h3 className="font-serif text-xl sm:text-2xl text-[#B9A47A] tracking-wider mb-3">
                    {ARCHITECTURE_TABS[activeTab].subtitle}
                  </h3>
                  <p className="font-sans text-sm text-[#9B9890] font-light leading-relaxed tracking-wide">
                    {ARCHITECTURE_TABS[activeTab].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Interactive Cinematic Image Display Container */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden aspect-[16/10] bg-[#141412] p-1 border border-[#33372F]/20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full relative"
                >
                  <img
                    src={ARCHITECTURE_TABS[activeTab].image}
                    alt={ARCHITECTURE_TABS[activeTab].title}
                    className="w-full h-full object-cover filter brightness-[0.8]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle vignette frame shadow overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/70 via-transparent to-[#0B0B0A]/30 pointer-events-none" />

                  {/* Corner indicator details */}
                  <div className="absolute bottom-4 left-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#B9A47A] animate-pulse" />
                    <span className="text-[10px] tracking-widest text-[#FAF9F6] uppercase font-sans font-medium">
                      Aurelia Heights Structure Spec 0{activeTab + 1}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
