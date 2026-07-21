/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MessageSquare } from "lucide-react";
import { BRAND_CONFIG } from "../data/projectData";

export default function WhatsAppButton() {
  const formattedWhatsAppUrl = `https://wa.me/${BRAND_CONFIG.contactWhatsAppNumber.replace(/[^0-9]/g, "")}?text=I%20am%20interested%20in%20Aurelia%20Heights.%20Please%20share%20the%20digital%20brochure%20and%20pricing%20details.`;

  return (
    <motion.a
      id="whatsapp-button"
      href={formattedWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 p-4 bg-[#B9A47A] text-[#0B0B0A] hover:bg-[#FAF9F6] hover:text-[#0B0B0A] shadow-2xl transition-colors duration-300 flex items-center justify-center border border-[#B9A47A] group"
      aria-label="Contact Concierge on WhatsApp"
    >
      <div className="relative">
        {/* Pulsing ring */}
        <span className="absolute -inset-2 bg-[#B9A47A]/30 rounded-full animate-ping group-hover:bg-[#FAF9F6]/20" />
        <MessageSquare className="w-5 h-5 relative z-10" />
      </div>

      {/* Slide-out helper tooltip */}
      <span className="absolute right-14 bg-[#0B0B0A] text-[#FAF9F6] text-[10px] tracking-widest font-sans uppercase px-3 py-1.5 border border-[#B9A47A]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
        WHATSAPP CONCIERGE
      </span>
    </motion.a>
  );
}
