/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Info, Compass } from "lucide-react";
import { MASTER_PLAN_HOTSPOTS, IMAGES } from "../data/projectData";

export default function MasterPlan() {
  const [activeSpot, setActiveSpot] = useState(MASTER_PLAN_HOTSPOTS[0]);

  return (
    <section
      id="master-plan"
      className="py-24 sm:py-32 bg-[#141412] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Ambient background accent */}
      <div className="absolute left-1/2 top-1/2 w-[35rem] h-[35rem] -translate-x-1/2 -translate-y-1/2 luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
              SITE MAP & ARCHITECTURAL GRID
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
              MASTER <br className="hidden md:block" />
              <span className="text-[#B9A47A] italic font-normal">LAYOUT PLAN.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 bg-[#0B0B0A] border border-[#33372F]/50 px-4 py-2.5 max-w-sm text-left mx-auto md:mx-0">
            <Compass className="w-5 h-5 text-[#B9A47A] shrink-0" />
            <span className="text-[10px] tracking-widest text-[#9B9890] font-sans uppercase">
              NORTH FACING ORIENTATION COMPLIANT
            </span>
          </div>
        </div>

        {/* Layout Grid: Blueprint Plot on the left, Console reader on the right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Interactive Plot (Left Col) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="relative border border-[#33372F]/50 bg-[#0B0B0A] p-1.5 aspect-[16/10] overflow-hidden select-none">
              {/* Backing Blueprint map schematic visual */}
              <img
                src={IMAGES.masterPlan}
                alt="Aurelia Heights site blueprint schematic drawing"
                className="w-full h-full object-cover opacity-35 filter grayscale invert"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-transparent pointer-events-none" />

              {/* Grid decorative guides */}
              <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="border-[0.5px] border-[#33372F]/10" />
                ))}
              </div>

              {/* Hotspot Markers Overlay */}
              {MASTER_PLAN_HOTSPOTS.map((spot) => {
                const isActive = activeSpot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveSpot(spot)}
                    className="absolute group z-20"
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Hotspot: ${spot.title}`}
                  >
                    <div className="relative flex items-center justify-center">
                      {/* Pulse rings */}
                      <span
                        className={`absolute inline-flex h-8 w-8 rounded-full bg-[#B9A47A]/30 transition-all duration-1000 ${
                          isActive ? "animate-ping opacity-100" : "scale-50 opacity-0 group-hover:opacity-100 group-hover:scale-100"
                        }`}
                      />
                      <span
                        className={`relative inline-flex rounded-full p-2 border transition-all duration-300 ${
                          isActive
                            ? "bg-[#B9A47A] text-[#0B0B0A] border-[#FAF9F6] shadow-xl scale-110"
                            : "bg-[#0B0B0A]/90 text-[#FAF9F6] border-[#33372F] hover:bg-[#B9A47A] hover:text-[#0B0B0A] hover:border-[#B9A47A]"
                        }`}
                      >
                        <MapPin className="w-4 h-4" />
                      </span>

                      {/* Micro floating title on hover */}
                      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0B0B0A] border border-[#B9A47A]/40 text-[#FAF9F6] text-[10px] tracking-widest px-3 py-1 font-sans opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 shadow-md uppercase">
                        {spot.title.split(" & ")[0]}
                      </div>
                    </div>
                  </button>
                );
              })}

              {/* Legend overlay */}
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <Info className="w-3.5 h-3.5 text-[#B9A47A]" />
                <span className="text-[9px] tracking-widest text-[#9B9890] font-sans uppercase">
                  Touch on the glowing gold coordinates to focus zone layouts
                </span>
              </div>
            </div>
          </div>

          {/* Console Reader (Right Col) */}
          <div className="lg:col-span-4 flex flex-col h-full justify-between lg:py-4">
            <div className="border border-[#33372F]/30 p-8 bg-[#0B0B0A] relative flex flex-col justify-between min-h-[300px]">
              {/* Technical layout framing details */}
              <div className="absolute top-0 right-0 border-r border-t border-[#B9A47A]/30 w-8 h-8 pointer-events-none" />
              <div className="absolute bottom-0 left-0 border-l border-b border-[#B9A47A]/30 w-8 h-8 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSpot.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col gap-4 text-left"
                >
                  <span className="font-mono text-[10px] text-[#B9A47A] tracking-[0.3em] uppercase block font-semibold">
                    STRUCTURAL COORDINATE SPECIFICATION
                  </span>
                  
                  <div className="h-[1px] bg-[#33372F]/50 w-full mb-2" />

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] tracking-wide uppercase leading-tight">
                    {activeSpot.title}
                  </h3>

                  <p className="font-sans text-sm text-[#9B9890] font-light leading-relaxed tracking-wide">
                    {activeSpot.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Developer Stamp logo inside reader */}
              <div className="mt-8 pt-6 border-t border-[#33372F]/40 flex justify-between items-center text-[10px] font-mono tracking-widest text-[#B9A47A]/50">
                <span>SECTOR: 0{MASTER_PLAN_HOTSPOTS.indexOf(activeSpot) + 1} // AURELIA-Z</span>
                <span>SECURE DEVELOPMENT</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
