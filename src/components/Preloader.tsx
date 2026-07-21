/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Elegant incremental loading simulation
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800); // Allow exit animation to finish
          }, 300);
          return 100;
        }
        // Slightly random increases for natural, expensive organic feel
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 bg-[#0B0B0A] z-[9999] flex flex-col justify-between p-8 sm:p-12 md:p-16 select-none"
        >
          {/* Subtle noise overlay specifically for depth */}
          <div className="absolute inset-0 bg-radial-gradient(circle at center, rgba(185,164,122,0.04) 0%, transparent 80%) pointer-events-none" />
          
          {/* Top header decoration */}
          <div className="flex justify-between items-center text-xs tracking-[0.25em] text-[#9B9890] uppercase font-sans">
            <div>AURELIA DEVELOPMENTS</div>
            <div className="hidden sm:block">MUMBAI · MAHARASHTRA</div>
          </div>

          {/* Centered Brand Reveal */}
          <div className="flex flex-col items-center justify-center my-auto">
            <div className="clip-text-reveal overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[0.15em] text-[#FAF9F6] text-center font-light leading-none"
              >
                AURELIA
              </motion.h1>
            </div>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-xs sm:text-sm tracking-[0.4em] text-[#B9A47A] uppercase font-sans mt-4 text-center font-light"
            >
              THE ART OF LIVING ABOVE
            </motion.p>
          </div>

          {/* Bottom Loading Progress Bar */}
          <div className="w-full flex flex-col sm:flex-row justify-between items-end gap-4 font-sans text-[#9B9890]">
            <div className="text-left max-w-xs text-xs tracking-wider leading-relaxed text-[#9B9890]/60 font-light font-sans hidden sm:block">
              Curating architectural lines, light vistas, coastal wind barriers, and elevated sky systems.
            </div>

            <div className="flex flex-col items-end w-full sm:w-64 gap-2">
              <div className="flex justify-between w-full text-xs font-mono tracking-widest text-[#B9A47A] font-light">
                <span>ESTABLISHING VISTAS</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-[1px] bg-[#33372F] relative overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 bottom-0 bg-[#B9A47A]"
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
