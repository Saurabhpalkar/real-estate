/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "../data/projectData";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredImages, setFilteredImages] = useState(GALLERY_IMAGES);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Filter gallery items
  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredImages(GALLERY_IMAGES);
    } else {
      setFilteredImages(GALLERY_IMAGES.filter((img) => img.category === activeCategory));
    }
  }, [activeCategory]);

  const handleOpenLightbox = (imgId: number) => {
    // Find the index in our CURRENT filtered images list
    const index = filteredImages.findIndex((img) => img.id === imgId);
    if (index !== -1) {
      setLightboxIdx(index);
    }
  };

  const handleNext = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((prev) => (prev! + 1) % filteredImages.length);
    }
  }, [lightboxIdx, filteredImages.length]);

  const handlePrev = useCallback(() => {
    if (lightboxIdx !== null) {
      setLightboxIdx((prev) => (prev! - 1 + filteredImages.length) % filteredImages.length);
    }
  }, [lightboxIdx, filteredImages.length]);

  const handleClose = useCallback(() => {
    setLightboxIdx(null);
  }, []);

  // Bind keyboard navigation keys
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIdx, handleNext, handlePrev, handleClose]);

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#0B0B0A] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading & Category Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 md:mb-20">
          <div>
            <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
              VISUAL JOURNAL
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
              AURELIA <br />
              <span className="text-[#B9A47A] italic font-normal">PORTFOLIO.</span>
            </h2>
          </div>

          {/* Elegant Category Tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-[#33372F]/30 pb-4">
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`text-xs tracking-[0.25em] font-semibold uppercase font-sans py-1 relative transition-colors duration-300 ${
                    isActive ? "text-[#B9A47A]" : "text-[#9B9890] hover:text-[#FAF9F6]"
                  }`}
                >
                  {cat.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBorder"
                      className="absolute -bottom-[17px] left-0 right-0 h-[2px] bg-[#B9A47A]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid (Masonry look with standard responsive column ratios) */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img) => (
              <motion.div
                layout
                key={img.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5 }}
                onClick={() => handleOpenLightbox(img.id)}
                className="group relative cursor-pointer overflow-hidden border border-[#33372F]/20 p-1 bg-[#141412] aspect-square"
              >
                <div className="w-full h-full overflow-hidden relative">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover filter brightness-[0.75] group-hover:brightness-[0.9] group-hover:scale-105 transition-all duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0A]/80 via-[#0B0B0A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Info Overlay (Visible on Hover) */}
                <div className="absolute inset-x-6 bottom-6 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 z-10 pointer-events-none">
                  <div className="max-w-[80%] text-left">
                    <span className="text-[9px] tracking-widest text-[#B9A47A] font-sans uppercase block mb-1">
                      {img.category}
                    </span>
                    <h3 className="font-serif text-sm text-[#FAF9F6] tracking-wide leading-snug">
                      {img.title}
                    </h3>
                  </div>
                  <div className="p-2 border border-[#B9A47A]/30 bg-[#0B0B0A]/80 text-[#B9A47A]">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Premium Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] bg-[#0B0B0A] flex flex-col justify-between p-6 sm:p-8 select-none"
          >
            {/* Lightbox Header Controls */}
            <div className="flex justify-between items-center relative z-20">
              <div className="flex flex-col text-left">
                <span className="text-[10px] tracking-widest text-[#B9A47A] font-sans uppercase font-bold">
                  {filteredImages[lightboxIdx].category}
                </span>
                <span className="font-serif text-[#FAF9F6] tracking-wider text-base sm:text-lg">
                  {filteredImages[lightboxIdx].title}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="font-mono text-xs text-[#9B9890]/60 tracking-widest">
                  {lightboxIdx + 1} / {filteredImages.length}
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 border border-[#33372F]/50 hover:border-[#B9A47A] text-[#FAF9F6] hover:text-[#B9A47A] transition-all rounded-full cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Main Image Canvas with Navigation buttons */}
            <div className="my-auto relative flex items-center justify-center w-full h-[70vh] max-w-5xl mx-auto">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute left-0 sm:-left-12 p-3 border border-[#33372F]/30 hover:border-[#B9A47A] text-[#FAF9F6]/40 hover:text-[#B9A47A] bg-[#141412]/40 backdrop-blur-md rounded-full transition-all duration-300 z-10 cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Main Image Frame with animation trigger */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIdx}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full p-2 border border-[#33372F]/30 bg-[#141412] flex items-center justify-center max-h-full"
                >
                  <img
                    src={filteredImages[lightboxIdx].src}
                    alt={filteredImages[lightboxIdx].alt}
                    className="max-w-full max-h-full object-contain filter brightness-[0.85] contrast-[1.05]"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute right-0 sm:-right-12 p-3 border border-[#33372F]/30 hover:border-[#B9A47A] text-[#FAF9F6]/40 hover:text-[#B9A47A] bg-[#141412]/40 backdrop-blur-md rounded-full transition-all duration-300 z-10 cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Lightbox Footer text banner */}
            <div className="text-center text-[10px] tracking-widest text-[#9B9890]/40 font-sans uppercase relative z-20 pb-4">
              Use keyboard arrows ← and → to navigate, Esc to close.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
