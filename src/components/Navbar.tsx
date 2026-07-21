/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight } from "lucide-react";
import { BRAND_CONFIG, NAVIGATION_LINKS } from "../data/projectData";

interface NavbarProps {
  onEnquireClick: () => void;
}

export default function Navbar({ onEnquireClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#0B0B0A]/90 backdrop-blur-md border-b border-[#33372F]/30 py-4 shadow-xl"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex flex-col select-none group"
          >
            <span className="font-serif text-2xl tracking-[0.2em] text-[#FAF9F6] font-light leading-tight group-hover:text-[#B9A47A] transition-colors duration-300">
              AURELIA
            </span>
            <span className="text-[8px] tracking-[0.35em] text-[#B9A47A] font-sans font-semibold uppercase leading-none">
              HEIGHTS
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8 xl:gap-12">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-xs tracking-[0.25em] text-[#9B9890] hover:text-[#FAF9F6] transition-colors duration-300 relative py-1 overflow-hidden group uppercase font-medium"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#B9A47A] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              </a>
            ))}
          </div>

          {/* Desktop Call to Action */}
          <div className="hidden lg:block">
            <button
              onClick={onEnquireClick}
              className="px-6 py-2.5 bg-[#B9A47A] text-[#0B0B0A] hover:bg-[#FAF9F6] hover:text-[#0B0B0A] font-sans text-xs tracking-[0.2em] font-semibold uppercase transition-all duration-300 flex items-center gap-2 group border border-[#B9A47A] hover:border-[#FAF9F6]"
            >
              ENQUIRE NOW
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Mobile Hamburguer Trigger */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={onEnquireClick}
              className="px-4 py-2 bg-[#B9A47A] text-[#0B0B0A] text-[10px] tracking-[0.15em] font-bold uppercase transition-colors duration-300"
            >
              ENQUIRE
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="text-[#FAF9F6] hover:text-[#B9A47A] transition-colors p-1"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] bg-[#0B0B0A] flex flex-col justify-between p-8"
          >
            {/* Background luxury gradient decoration */}
            <div className="absolute inset-0 bg-radial-gradient(circle at top right, rgba(185,164,122,0.06) 0%, transparent 60%) pointer-events-none" />

            {/* Top Navigation */}
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="font-serif text-2xl tracking-[0.2em] text-[#FAF9F6] font-light">AURELIA</span>
                <span className="text-[8px] tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase">HEIGHTS</span>
              </div>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-[#FAF9F6] hover:text-[#B9A47A] transition-colors p-2 border border-[#33372F]/40 rounded-full"
                aria-label="Close Menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex flex-col gap-6 my-auto pl-4">
              {NAVIGATION_LINKS.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="font-serif text-3xl sm:text-4xl tracking-widest text-[#FAF9F6] hover:text-[#B9A47A] transition-colors duration-300 block uppercase"
                  >
                    {link.label}
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Bottom Contacts & Actions */}
            <div className="flex flex-col gap-6 border-t border-[#33372F]/50 pt-8 pl-4">
              <div className="flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <div className="text-[10px] tracking-widest text-[#9B9890] uppercase font-semibold mb-1">RESERVATIONS</div>
                  <div className="text-sm text-[#FAF9F6] font-light tracking-wide">{BRAND_CONFIG.contactPhone}</div>
                  <div className="text-sm text-[#B9A47A] font-light tracking-wide">{BRAND_CONFIG.contactEmail}</div>
                </div>
                <div>
                  <div className="text-[10px] tracking-widest text-[#9B9890] uppercase font-semibold mb-1">DEVELOPER</div>
                  <div className="text-sm text-[#FAF9F6] font-light tracking-wide">{BRAND_CONFIG.developerName}</div>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onEnquireClick();
                }}
                className="w-full py-4 bg-[#B9A47A] text-[#0B0B0A] font-semibold tracking-[0.2em] text-xs uppercase hover:bg-[#FAF9F6] transition-colors duration-300 flex justify-center items-center gap-2"
              >
                REQUEST A PRIVATE VIEWING
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
