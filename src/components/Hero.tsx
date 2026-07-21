/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { BRAND_CONFIG, IMAGES } from "../data/projectData";

export default function Hero() {
  const handleScrollToResidences = () => {
    const target = document.querySelector("#residences");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToIntroduction = () => {
    const target = document.querySelector("#project");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#0B0B0A] select-none">
      {/* Cinematic Background Image with continuous slow scale zoom */}
      <motion.div
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img
          src={IMAGES.hero}
          alt="Aurelia Heights Tower Exterior Sunset"
          className="w-full h-full object-cover object-center scale-105"
          style={{ animation: "slowZoom 40s infinite alternate ease-in-out" }}
          referrerPolicy="no-referrer"
        />
        {/* Cinematic dark overlay filters for text protection */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/55 to-[#0B0B0A]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0A]/40 via-transparent to-[#0B0B0A]/40" />
      </motion.div>

      {/* Vertical grid lines representing architectural guidelines */}
      <div className="absolute inset-0 flex justify-between max-w-7xl mx-auto px-6 md:px-12 pointer-events-none z-10">
        <div className="w-[1px] h-full bg-[#33372F]/10" />
        <div className="w-[1px] h-full bg-[#33372F]/10 hidden sm:block" />
        <div className="w-[1px] h-full bg-[#33372F]/10 hidden md:block" />
        <div className="w-[1px] h-full bg-[#33372F]/10" />
      </div>

      {/* Hero Central Layout */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col justify-center h-full pt-16">
        <div className="max-w-4xl text-left">
          {/* Eyebrow Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-12 h-[1px] bg-[#B9A47A]" />
            <span className="text-xs sm:text-sm tracking-[0.4em] text-[#B9A47A] font-sans font-semibold uppercase">
              {BRAND_CONFIG.location}
            </span>
          </motion.div>

          {/* Majestic Serif Headlines with clip-path slide reveals */}
          <div className="mb-8">
            <div className="clip-text-reveal overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-2xl sm:text-3xl md:text-4xl text-[#B9A47A] tracking-wider mb-2 font-light italic"
              >
                {BRAND_CONFIG.projectName}
              </motion.h2>
            </div>

            <div className="clip-text-reveal overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ delay: 1.6, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-wide text-[#FAF9F6] font-light leading-[1.05] uppercase"
              >
                THE ART OF <br className="sm:hidden" />
                <span className="text-[#FAF9F6]">LIVING ABOVE</span>
              </motion.h1>
            </div>
          </div>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 1.2 }}
            className="text-[#9B9890] font-sans text-sm sm:text-base md:text-lg max-w-xl font-light leading-relaxed mb-10 tracking-wide"
          >
            A collection of thoughts, light, horizons, and architectural masterpieces shaped by coastal skies and the pulse of Mumbai.
          </motion.p>

          {/* Discovery Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2, duration: 1.2 }}
          >
            <button
              onClick={handleScrollToResidences}
              className="px-8 py-4 bg-transparent text-[#FAF9F6] border border-[#B9A47A] hover:bg-[#B9A47A] hover:text-[#0B0B0A] font-sans text-xs sm:text-sm tracking-[0.25em] font-semibold uppercase transition-all duration-500 rounded-none cursor-pointer"
            >
              DISCOVER THE RESIDENCES
            </button>
          </motion.div>
        </div>
      </div>

      {/* Lower Metadata Corners */}
      <div className="absolute bottom-8 left-0 right-0 z-20 max-w-7xl mx-auto px-6 md:px-12 w-full flex justify-between items-end">
        {/* Left Specification Detail */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.4, duration: 1.2 }}
          className="text-left hidden sm:block"
        >
          <div className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans uppercase font-bold mb-1">
            SPECIFICATION
          </div>
          <div className="text-xs tracking-widest text-[#FAF9F6] font-light uppercase font-sans">
            2, 3 & 4 BHK PRIVATE CONDOS
          </div>
          <div className="text-[10px] tracking-widest text-[#9B9890] font-light font-sans">
            ELEVATING WORLI SKYLINE
          </div>
        </motion.div>

        {/* Right Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 2.6,
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 0.2,
          }}
          className="text-right flex flex-col items-center gap-2 cursor-pointer mx-auto sm:mx-0"
          onClick={handleScrollToIntroduction}
        >
          <span className="text-[10px] tracking-[0.3em] text-[#9B9890] font-sans uppercase font-medium">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-4 h-4 text-[#B9A47A]" />
        </motion.div>
      </div>

      {/* Custom slow scale CSS directly inside to avoid layout shift */}
      <style>{`
        @keyframes slowZoom {
          0% { transform: scale(1.02); }
          100% { transform: scale(1.12); }
        }
      `}</style>
    </section>
  );
}
