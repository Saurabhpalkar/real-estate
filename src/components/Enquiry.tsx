/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Phone, CheckCircle2, MessageSquare, Mail, User, ShieldCheck } from "lucide-react";
import { BRAND_CONFIG } from "../data/projectData";

interface EnquiryProps {
  defaultUnit?: string;
}

export default function Enquiry({ defaultUnit }: EnquiryProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [residenceType, setResidenceType] = useState("I'M NOT SURE");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Automatically update active dropdown value when defaultUnit prop changes
  useEffect(() => {
    if (defaultUnit) {
      if (defaultUnit.includes("Signature") || defaultUnit.includes("2 BEDROOM")) {
        setResidenceType("2 BEDROOM");
      } else if (defaultUnit.includes("Grand") || defaultUnit.includes("3 BEDROOM")) {
        setResidenceType("3 BEDROOM");
      } else if (defaultUnit.includes("Penthouse") || defaultUnit.includes("4 BEDROOM")) {
        setResidenceType("PENTHOUSE");
      } else {
        setResidenceType(defaultUnit.toUpperCase());
      }
    }
  }, [defaultUnit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validation
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!phone.trim() || phone.length < 8) {
      setErrorMsg("Please enter a valid phone number.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate high-end backend notification submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  const formattedWhatsAppUrl = `https://wa.me/${BRAND_CONFIG.contactWhatsAppNumber.replace(/[^0-9]/g, "")}?text=I%20am%20interested%20in%20Aurelia%20Heights%20residences.%20My%20name%20is%20${encodeURIComponent(
    name || "Visitor"
  )}.`;

  return (
    <section
      id="enquiry"
      className="py-24 sm:py-32 bg-[#0B0B0A] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Background glow overlay */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[50rem] luxury-glow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side Column: Narrative and Contacts */}
          <div className="lg:col-span-5 text-left flex flex-col gap-8">
            <div>
              <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
                PRIVATE RESERVATIONS
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
                YOUR NEXT <br />
                CHAPTER <br />
                <span className="text-[#B9A47A] italic font-normal">BEGINS HERE.</span>
              </h2>
            </div>

            <p className="font-sans text-sm sm:text-base text-[#9B9890] font-light leading-relaxed tracking-wide">
              Private viewing visits are scheduled strictly by appointment only. Submit your details, and a dedicated private portfolio relationship director from Aurelia Developments will contact you within 2 hours.
            </p>

            {/* Direct Contact info block */}
            <div className="flex flex-col gap-4 border-t border-[#33372F]/30 pt-8 mt-4">
              <div className="flex items-center gap-4 text-xs tracking-wider font-sans font-medium text-[#FAF9F6]/80">
                <Phone className="w-4 h-4 text-[#B9A47A]" />
                <span>HOTLINE: {BRAND_CONFIG.contactPhone}</span>
              </div>
              <div className="flex items-center gap-4 text-xs tracking-wider font-sans font-medium text-[#FAF9F6]/80">
                <Mail className="w-4 h-4 text-[#B9A47A]" />
                <span>CONCIERGE: {BRAND_CONFIG.contactEmail}</span>
              </div>
            </div>
          </div>

          {/* Right Side Column: Interactive Luxury Form Card */}
          <div className="lg:col-span-7">
            <div className="border border-[#33372F]/35 bg-[#141412] p-8 sm:p-12 relative shadow-2xl overflow-hidden min-h-[450px] flex flex-col justify-center">
              
              {/* Corner tech lines */}
              <div className="absolute top-0 right-0 border-r border-t border-[#B9A47A]/30 w-12 h-12 pointer-events-none" />
              <div className="absolute bottom-0 left-0 border-l border-b border-[#B9A47A]/30 w-12 h-12 pointer-events-none" />

              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="enquiry-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-8 text-left"
                  >
                    {errorMsg && (
                      <div className="bg-red-950/40 border border-red-500/30 text-red-400 text-xs tracking-wider py-3 px-4 font-sans font-medium uppercase">
                        {errorMsg}
                      </div>
                    )}

                    {/* NAME Input */}
                    <div className="relative group">
                      <label className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                        YOUR FULL NAME
                      </label>
                      <div className="relative flex items-center">
                        <User className="absolute left-0 w-4 h-4 text-[#9B9890]/40 group-focus-within:text-[#B9A47A] transition-colors" />
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Saurabh Shinde"
                          className="w-full bg-transparent border-b border-[#33372F]/80 focus:border-[#B9A47A] py-2 pl-7 text-sm font-sans tracking-wide text-[#FAF9F6] placeholder-[#9B9890]/30 outline-none transition-colors duration-300 font-light"
                          disabled={isSubmitting}
                        />
                      </div>
                    </div>

                    {/* CONTACTS row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {/* PHONE NUMBER */}
                      <div className="relative group">
                        <label className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                          PHONE NUMBER
                        </label>
                        <div className="relative flex items-center">
                          <Phone className="absolute left-0 w-4 h-4 text-[#9B9890]/40 group-focus-within:text-[#B9A47A] transition-colors" />
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. +91 99999 88888"
                            className="w-full bg-transparent border-b border-[#33372F]/80 focus:border-[#B9A47A] py-2 pl-7 text-sm font-sans tracking-wide text-[#FAF9F6] placeholder-[#9B9890]/30 outline-none transition-colors duration-300 font-light"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>

                      {/* EMAIL */}
                      <div className="relative group">
                        <label className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                          EMAIL ADDRESS
                        </label>
                        <div className="relative flex items-center">
                          <Mail className="absolute left-0 w-4 h-4 text-[#9B9890]/40 group-focus-within:text-[#B9A47A] transition-colors" />
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. concierge@aurelia.com"
                            className="w-full bg-transparent border-b border-[#33372F]/80 focus:border-[#B9A47A] py-2 pl-7 text-sm font-sans tracking-wide text-[#FAF9F6] placeholder-[#9B9890]/30 outline-none transition-colors duration-300 font-light"
                            disabled={isSubmitting}
                          />
                        </div>
                      </div>
                    </div>

                    {/* SELECT RESIDENCE TYPE */}
                    <div className="relative">
                      <label className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans font-semibold uppercase block mb-2">
                        SELECT RESIDENCE CONFIGURATION
                      </label>
                      <select
                        value={residenceType}
                        onChange={(e) => setResidenceType(e.target.value)}
                        className="w-full bg-[#0B0B0A] border border-[#33372F]/60 text-sm font-sans text-[#FAF9F6] p-3 tracking-widest uppercase focus:border-[#B9A47A] outline-none transition-colors duration-300 cursor-pointer rounded-none font-light"
                        disabled={isSubmitting}
                      >
                        <option value="2 BEDROOM">2 BEDROOM RESIDENCE (THE SIGNATURE)</option>
                        <option value="3 BEDROOM">3 BEDROOM RESIDENCE (THE GRAND)</option>
                        <option value="PENTHOUSE">4 BEDROOM DUPLEX (THE PENTHOUSE)</option>
                        <option value="I'M NOT SURE">I'M NOT SURE / WANT TO DISCUSS</option>
                      </select>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <div className="mt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-[#B9A47A] text-[#0B0B0A] hover:bg-[#FAF9F6] hover:text-[#0B0B0A] font-sans text-xs tracking-[0.25em] font-bold uppercase transition-all duration-300 cursor-pointer flex justify-center items-center gap-2 relative border border-[#B9A47A]"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-t-transparent border-[#0B0B0A] rounded-full animate-spin" />
                            SECURING PRIVATE SLOT...
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4" />
                            REQUEST A PRIVATE VIEWING
                          </>
                        )}
                      </button>
                    </div>

                    {/* Trust watermark */}
                    <div className="flex justify-center items-center gap-2 text-[9px] tracking-widest text-[#9B9890]/40 uppercase font-sans font-medium text-center">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>SSL Encrypted Connection · Personal data fully protected</span>
                    </div>
                  </motion.form>
                ) : (
                  /* GORGEOUS SUCCESS STATE SCREEN */
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col text-center items-center justify-center gap-6"
                  >
                    <CheckCircle2 className="w-16 h-16 text-[#B9A47A] mb-2 animate-bounce" />

                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase">
                        RESERVATION CONFIRMED
                      </span>
                      <h3 className="font-serif text-3xl text-[#FAF9F6] tracking-wide uppercase leading-tight">
                        THANK YOU, <br />
                        <span className="italic text-[#B9A47A]">{name.split(" ")[0].toUpperCase()}</span>
                      </h3>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-[#9B9890] font-light leading-relaxed tracking-wide max-w-md mx-auto">
                      Your interest in **Aurelia Heights** {residenceType !== "I'M NOT SURE" ? `(${residenceType} suite)` : ""} has been securely registered. A bespoke concierge representative is matching your portfolio and will call you at **{phone}** shortly.
                    </p>

                    <div className="w-full h-[1px] bg-[#33372F]/50 max-w-sm my-2" />

                    {/* WhatsApp Action button */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mt-2">
                      <a
                        href={formattedWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3 bg-[#25D366] hover:bg-emerald-500 text-[#FAF9F6] font-sans text-[11px] tracking-wider font-semibold uppercase transition-all duration-300 flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4" />
                        MESSAGE ON WHATSAPP
                      </a>

                      <button
                        onClick={() => {
                          setIsSubmitted(false);
                          setName("");
                          setPhone("");
                          setEmail("");
                        }}
                        className="flex-1 py-3 bg-transparent hover:bg-transparent text-[#9B9890] hover:text-[#FAF9F6] border border-[#33372F] font-sans text-[11px] tracking-wider font-semibold uppercase transition-all duration-300"
                      >
                        SUBMIT ANOTHER
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
