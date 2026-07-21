/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, BedDouble, Square, Bath, Compass, FileText, CalendarCheck, Check } from "lucide-react";
import { RESIDENCES_DATA } from "../data/projectData";

interface ResidencesProps {
  onEnquireClick: (defaultUnit?: string) => void;
}

export default function Residences({ onEnquireClick }: ResidencesProps) {
  const [selectedResidence, setSelectedResidence] = useState<typeof RESIDENCES_DATA[0] | null>(null);
  const [downloadingBrochureId, setDownloadingBrochureId] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadBrochure = (id: string) => {
    setDownloadingBrochureId(id);
    setDownloadSuccess(false);
    // Simulate luxury premium file generation
    setTimeout(() => {
      setDownloadingBrochureId(null);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1500);
  };

  const handleEnquireFromModal = (unitName: string) => {
    setSelectedResidence(null);
    onEnquireClick(unitName);
  };

  return (
    <section
      id="residences"
      className="py-24 sm:py-32 bg-[#141412] text-[#FAF9F6] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Ambient background decoration */}
      <div className="absolute right-10 bottom-10 w-[40rem] h-[40rem] luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20 text-center sm:text-left">
          <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
            PRIVATE SPACES
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
            DESIGNED AROUND <br className="hidden sm:block" />
            <span className="text-[#B9A47A] italic font-normal">THE WAY YOU LIVE.</span>
          </h2>
        </div>

        {/* Dynamic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 xl:gap-12 items-stretch">
          {RESIDENCES_DATA.map((res, idx) => (
            <motion.div
              key={res.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: idx * 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col justify-between bg-[#0B0B0A] border border-[#33372F]/30 p-1 hover:border-[#B9A47A]/50 transition-all duration-500 hover:shadow-2xl h-full flex-grow relative overflow-hidden"
            >
              <div>
                {/* Card visual aspect ratio frame */}
                <div className="relative overflow-hidden aspect-[4/5] bg-neutral-900">
                  <img
                    src={res.image}
                    alt={res.name}
                    className="w-full h-full object-cover filter brightness-[0.75] group-hover:brightness-[0.9] group-hover:scale-105 transition-all duration-[1.5s] ease-out"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle dark bottom vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A] via-[#0B0B0A]/10 to-transparent pointer-events-none" />

                  {/* Top floating unit count */}
                  <div className="absolute top-6 left-6 font-mono text-xs tracking-widest text-[#B9A47A]">
                    0{idx + 1}
                  </div>
                </div>

                {/* Card Typography Content */}
                <div className="p-6 sm:p-8">
                  <span className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                    {res.type}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF9F6] tracking-wider mb-3 group-hover:text-[#B9A47A] transition-colors duration-300">
                    {res.name}
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-[#9B9890] font-light leading-relaxed tracking-wide mb-6 line-clamp-3">
                    {res.description}
                  </p>
                </div>
              </div>

              {/* Bottom Quick Spec Bar & Trigger Button */}
              <div className="p-6 sm:p-8 pt-0 border-t border-[#33372F]/20 mt-auto">
                <div className="flex justify-between items-center mb-6 text-xs text-[#9B9890] font-light font-sans tracking-wide">
                  <div className="flex items-center gap-1.5">
                    <Square className="w-3.5 h-3.5 text-[#B9A47A]/70" />
                    <span>{res.area}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-[#B9A47A]/70" />
                    <span>{res.bedrooms} BHK</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedResidence(res)}
                  className="w-full py-3 bg-transparent text-[#FAF9F6] border border-[#33372F]/50 group-hover:border-[#B9A47A] group-hover:bg-[#B9A47A] group-hover:text-[#0B0B0A] font-sans text-xs tracking-[0.2em] font-semibold uppercase transition-all duration-300 cursor-pointer text-center block"
                >
                  VIEW RESIDENCE
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Luxury Fullscreen Interactive Detail Modal */}
      <AnimatePresence>
        {selectedResidence && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#0B0B0A]/95 overflow-y-auto px-4 py-8 sm:px-6 md:p-12 flex justify-center items-center"
          >
            {/* Modal Glass Card */}
            <motion.div
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#141412] border border-[#33372F]/40 max-w-6xl w-full p-6 sm:p-10 md:p-12 relative shadow-2xl my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedResidence(null)}
                className="absolute top-6 right-6 p-2 border border-[#33372F]/50 hover:border-[#B9A47A] text-[#FAF9F6] hover:text-[#B9A47A] transition-colors rounded-full z-10"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
                {/* Left Side: Floor Plan / Blueprint Image Display */}
                <div className="flex flex-col gap-6">
                  <div className="border border-[#33372F]/30 p-1 bg-[#0B0B0A] relative aspect-square">
                    <img
                      src={selectedResidence.floorPlan}
                      alt={`${selectedResidence.name} Floor Plan`}
                      className="w-full h-full object-cover filter brightness-[0.7] contrast-125"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141412] via-transparent pointer-events-none" />
                    
                    {/* Architectural stamp overlay */}
                    <div className="absolute bottom-4 right-4 bg-[#B9A47A]/10 border border-[#B9A47A]/30 p-2 sm:p-3 font-mono text-[8px] sm:text-[10px] tracking-wider text-[#B9A47A]/80 uppercase select-none">
                      AURELIA DESIGN OFFICE<br />
                      APPROVED SCHEMATIC PLAN
                    </div>
                  </div>
                  <div className="text-center font-sans text-xs tracking-widest text-[#9B9890] italic">
                    *Above is a stylized schematic layout. Touch and view is subject to custom modifications.
                  </div>
                </div>

                {/* Right Side: Description, Specs & Luxury Features list */}
                <div className="flex flex-col h-full justify-between">
                  <div>
                    <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                      {selectedResidence.type} CONFIGURATION
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6] tracking-wide mb-4">
                      {selectedResidence.name}
                    </h3>
                    <p className="font-sans text-sm text-[#9B9890] font-light leading-relaxed tracking-wide mb-8">
                      {selectedResidence.description}
                    </p>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 gap-6 border-y border-[#33372F]/30 py-6 mb-8">
                      <div className="flex items-center gap-3">
                        <Square className="w-5 h-5 text-[#B9A47A]" />
                        <div>
                          <div className="text-[10px] tracking-wider text-[#9B9890] uppercase font-sans">SUPER AREA</div>
                          <div className="text-sm font-semibold tracking-wide text-[#FAF9F6]">{selectedResidence.area}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <BedDouble className="w-5 h-5 text-[#B9A47A]" />
                        <div>
                          <div className="text-[10px] tracking-wider text-[#9B9890] uppercase font-sans">BEDROOMS</div>
                          <div className="text-sm font-semibold tracking-wide text-[#FAF9F6]">{selectedResidence.bedrooms} Spacious Suites</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Bath className="w-5 h-5 text-[#B9A47A]" />
                        <div>
                          <div className="text-[10px] tracking-wider text-[#9B9890] uppercase font-sans">BATHROOMS</div>
                          <div className="text-sm font-semibold tracking-wide text-[#FAF9F6]">{selectedResidence.bathrooms} Luxury Baths</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Compass className="w-5 h-5 text-[#B9A47A]" />
                        <div>
                          <div className="text-[10px] tracking-wider text-[#9B9890] uppercase font-sans">BALCONY</div>
                          <div className="text-sm font-semibold tracking-wide text-[#FAF9F6]">{selectedResidence.balconies}</div>
                        </div>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="mb-8">
                      <h4 className="text-xs tracking-[0.25em] text-[#FAF9F6] font-sans font-semibold uppercase mb-4">
                        EXCLUSIVE APPOINTMENTS
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {selectedResidence.features.map((feat) => (
                          <div key={feat} className="flex items-center gap-2.5 text-xs text-[#9B9890] font-light font-sans tracking-wide">
                            <span className="w-1.5 h-1.5 bg-[#B9A47A]" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#33372F]/30 mt-auto">
                    {/* Download Brochure Button */}
                    <button
                      onClick={() => handleDownloadBrochure(selectedResidence.id)}
                      disabled={downloadingBrochureId !== null}
                      className="flex-1 py-4 border border-[#33372F] hover:border-[#B9A47A] text-[#FAF9F6] hover:text-[#B9A47A] font-sans text-xs tracking-[0.25em] font-semibold uppercase transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                    >
                      {downloadingBrochureId === selectedResidence.id ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-t-transparent border-[#B9A47A] rounded-full animate-spin" />
                          GENERATING BROCHURE...
                        </>
                      ) : downloadSuccess ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-500" />
                          BROCHURE DOWNLOADED!
                        </>
                      ) : (
                        <>
                          <FileText className="w-4 h-4" />
                          DOWNLOAD BROCHURE
                        </>
                      )}
                    </button>

                    {/* Enquire Button */}
                    <button
                      onClick={() => handleEnquireFromModal(selectedResidence.name)}
                      className="flex-1 py-4 bg-[#B9A47A] hover:bg-[#FAF9F6] text-[#0B0B0A] font-sans text-xs tracking-[0.25em] font-semibold uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      ENQUIRE FOR DETAILS
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
