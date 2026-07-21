/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AMENITIES_DATA } from "../data/projectData";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Amenities() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="amenities"
      className="py-24 sm:py-32 bg-[#0B0B0A] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Absolute glow element */}
      <div className="absolute right-0 top-1/2 w-[35rem] h-[35rem] luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#B9A47A] animate-pulse" />
            <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block">
              CURATED AMENITIES
            </span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
            A LIFE <br />
            <span className="text-[#B9A47A] italic font-normal">WELL CURATED.</span>
          </h2>
        </div>

        {/* Desktop Widescreen Selector (Lg screens) */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-stretch min-h-[550px]">
          {/* Left Column: Interactive Nav list */}
          <div className="col-span-5 flex flex-col justify-between border-l border-[#33372F]/40 pr-8">
            <div className="flex flex-col gap-1">
              {AMENITIES_DATA.map((item, idx) => {
                const isActive = activeIdx === idx;
                return (
                  <button
                    key={item.id}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className="group text-left py-4 px-6 relative transition-all duration-300 w-full"
                  >
                    <div
                      className={`absolute left-0 top-0 bottom-0 w-[2px] transition-transform duration-500 ease-out ${
                        isActive ? "bg-[#B9A47A] scale-y-100" : "bg-[#33372F]/20 scale-y-0 group-hover:scale-y-100"
                      }`}
                    />
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-xs tracking-widest transition-colors duration-300 ${
                            isActive ? "text-[#B9A47A]" : "text-[#9B9890]/40 group-hover:text-[#9B9890]"
                          }`}
                        >
                          {item.num.split(" ")[0]}
                        </span>
                        <span
                          className={`font-sans text-sm tracking-[0.2em] uppercase transition-all duration-300 ${
                            isActive
                              ? "text-[#FAF9F6] font-semibold translate-x-1"
                              : "text-[#9B9890] font-light group-hover:text-[#FAF9F6] group-hover:translate-x-1"
                          }`}
                        >
                          {item.name}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 text-[#B9A47A] transition-all duration-300 ${
                          isActive ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-3 group-hover:opacity-60"
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-8 border-t border-[#33372F]/20 max-w-sm ml-6">
              <span className="font-serif text-[#B9A47A] italic text-lg block mb-2">Aurelia Standard</span>
              <p className="font-sans text-xs text-[#9B9890]/70 leading-relaxed font-light">
                Private, restricted resident access designed around tranquility, high acoustics, custom ventilation, and professional staff.
              </p>
            </div>
          </div>

          {/* Right Column: Dynamic visual frame with content cross-fades */}
          <div className="col-span-7">
            <div className="relative overflow-hidden w-full h-full border border-[#33372F]/20 bg-[#141412] p-1 flex flex-col justify-end">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-1"
                >
                  <img
                    src={AMENITIES_DATA[activeIdx].image}
                    alt={AMENITIES_DATA[activeIdx].name}
                    className="w-full h-full object-cover filter brightness-[0.6] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/10 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Foreground Floating Details */}
              <div className="relative z-10 p-8 max-w-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIdx}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <span className="font-mono text-xs text-[#B9A47A] tracking-[0.25em] uppercase font-bold block mb-1">
                      AMENITY {AMENITIES_DATA[activeIdx].num}
                    </span>
                    <h3 className="font-serif text-3xl text-[#FAF9F6] tracking-wide uppercase mb-3">
                      {AMENITIES_DATA[activeIdx].name}
                    </h3>
                    <p className="font-sans text-sm text-[#9B9890] font-light leading-relaxed tracking-wide">
                      {AMENITIES_DATA[activeIdx].description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Layout: Gorgeous cascading cards block */}
        <div className="lg:hidden flex flex-col gap-10">
          {AMENITIES_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="flex flex-col border border-[#33372F]/30 bg-[#141412] p-1"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover filter brightness-[0.7]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-[#0B0B0A]/80 border border-[#B9A47A]/30 px-3 py-1 font-mono text-[10px] text-[#B9A47A] tracking-widest">
                  {item.num}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl sm:text-2xl text-[#FAF9F6] tracking-wide uppercase mb-2">
                  {item.name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#9B9890] font-light leading-relaxed tracking-wide">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
