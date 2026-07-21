/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BRAND_CONFIG, NAVIGATION_LINKS } from "../data/projectData";
import { Instagram, Facebook, Linkedin, MessageSquare, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-[#0B0B0A] text-[#9B9890] border-t border-[#33372F]/30 pt-20 pb-12 relative overflow-hidden">
      {/* Footer Grid container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start mb-16">
          {/* Logo brand column */}
          <div className="md:col-span-4 flex flex-col gap-4 text-left">
            <a href="#" onClick={handleScrollToTop} className="flex flex-col select-none">
              <span className="font-serif text-3xl tracking-[0.2em] text-[#FAF9F6] font-light leading-tight">
                AURELIA
              </span>
              <span className="text-[10px] tracking-[0.35em] text-[#B9A47A] font-sans font-semibold uppercase leading-none">
                DEVELOPMENTS
              </span>
            </a>
            <p className="font-serif italic text-[#B9A47A] text-sm tracking-wide mt-1">
              "{BRAND_CONFIG.tagline.toLowerCase()}"
            </p>
            <p className="font-sans text-xs text-[#9B9890]/50 font-light leading-relaxed max-w-sm">
              Crafting premium luxury architectural marvels designed around light, horizontal coastal vistas, and timeless elegance.
            </p>
          </div>

          {/* Quick Menu Links column */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-[10px] tracking-[0.3em] text-[#FAF9F6] font-sans font-bold uppercase mb-6">
              NAVIGATION
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {NAVIGATION_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="font-sans text-xs tracking-widest text-[#9B9890] hover:text-[#B9A47A] transition-colors duration-300 uppercase font-light"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#enquiry"
                onClick={(e) => handleLinkClick(e, "#enquiry")}
                className="font-sans text-xs tracking-widest text-[#9B9890] hover:text-[#B9A47A] transition-colors duration-300 uppercase font-light"
              >
                ENQUIRE NOW
              </a>
            </div>
          </div>

          {/* Contact Details column */}
          <div className="md:col-span-4 text-left">
            <h4 className="text-[10px] tracking-[0.3em] text-[#FAF9F6] font-sans font-bold uppercase mb-6">
              PORTFOLIO GALLERIES & OFFICE
            </h4>
            <p className="font-sans text-xs font-light leading-relaxed mb-4 max-w-xs">
              {BRAND_CONFIG.officeAddress}
            </p>
            <div className="flex flex-col gap-2 font-sans text-xs font-light">
              <div>
                <span className="text-[#FAF9F6]/40 uppercase tracking-widest text-[9px] block">HOTLINE PHONE</span>
                <span className="text-[#FAF9F6] tracking-wider">{BRAND_CONFIG.contactPhone}</span>
              </div>
              <div>
                <span className="text-[#FAF9F6]/40 uppercase tracking-widest text-[9px] block">CONCIERGE MAIL</span>
                <span className="text-[#B9A47A] tracking-wider">{BRAND_CONFIG.contactEmail}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Separator line with back to top button */}
        <div className="relative flex justify-center items-center my-8">
          <div className="w-full h-[1px] bg-[#33372F]/30" />
          <button
            onClick={handleScrollToTop}
            className="absolute p-3 bg-[#0B0B0A] hover:bg-[#B9A47A] border border-[#33372F]/60 hover:border-[#B9A47A] text-[#9B9890] hover:text-[#0B0B0A] transition-all duration-300 rounded-full cursor-pointer group"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Bottom Socials & Disclaimer Legal Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-[#9B9890]/40 font-sans tracking-wide">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div>
              © {currentYear} {BRAND_CONFIG.developerName}. All rights reserved.
            </div>
            {/* MahaRERA Realism disclaimer */}
            <div className="text-[9px] text-[#9B9890]/35 max-w-xl text-center md:text-left leading-relaxed">
              MahaRERA Registration No: P51900088888 (Tower A) & P51900099999 (Tower B). Available on website maharera.maharashtra.gov.in under registered projects list.
            </div>
          </div>

          {/* Social Icons row */}
          <div className="flex gap-5 items-center">
            {[
              { icon: <Instagram className="w-4 h-4" />, href: "https://instagram.com" },
              { icon: <Facebook className="w-4 h-4" />, href: "https://facebook.com" },
              { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com" },
              { icon: <MessageSquare className="w-4 h-4" />, href: `https://wa.me/${BRAND_CONFIG.contactWhatsAppNumber}` },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B9890]/50 hover:text-[#B9A47A] transition-colors duration-300 p-2 border border-[#33372F]/30 hover:border-[#B9A47A]/30"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
