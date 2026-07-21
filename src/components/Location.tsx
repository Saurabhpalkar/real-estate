/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Navigation, Clock } from "lucide-react";
import { LOCATION_LANDMARKS, BRAND_CONFIG } from "../data/projectData";

export default function Location() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="location"
      className="py-24 sm:py-32 bg-[#0B0B0A] border-t border-[#33372F]/10 relative overflow-hidden"
    >
      {/* Background glow accent */}
      <div className="absolute right-10 bottom-1/4 w-[35rem] h-[35rem] luxury-glow-subtle pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20 text-center sm:text-left">
          <span className="text-xs tracking-[0.3em] text-[#B9A47A] font-sans font-semibold uppercase block mb-3">
            CONNECTED LANDSCAPE
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-wide uppercase leading-tight text-[#FAF9F6]">
            CONNECTED TO EVERYTHING <br />
            <span className="text-[#B9A47A] italic font-normal">THAT MATTERS.</span>
          </h2>
        </div>

        {/* Dual Column Layout: Landmark Lists on Left, Abstract map schematic on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Landmarks Row List */}
          <div className="lg:col-span-5 flex flex-col gap-1.5">
            {LOCATION_LANDMARKS.map((landmark, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={landmark.name}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className="group text-left py-5 px-6 relative transition-all duration-300 w-full flex gap-4 items-start"
                >
                  {/* Left accent marker border */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-[2px] transition-transform duration-500 ease-out ${
                      isActive ? "bg-[#B9A47A] scale-y-100" : "bg-[#33372F]/10 scale-y-0"
                    }`}
                  />

                  {/* Travel time count badge */}
                  <div
                    className={`font-serif text-lg sm:text-xl shrink-0 tracking-widest font-light transition-colors duration-300 ${
                      isActive ? "text-[#B9A47A]" : "text-[#9B9890]/50 group-hover:text-[#9B9890]"
                    }`}
                  >
                    {landmark.time}
                  </div>

                  <div className="flex flex-col text-left">
                    <h3
                      className={`font-sans text-xs sm:text-sm tracking-[0.15em] font-semibold uppercase transition-colors duration-300 ${
                        isActive ? "text-[#FAF9F6]" : "text-[#9B9890]/80 group-hover:text-[#FAF9F6]"
                      }`}
                    >
                      {landmark.name}
                    </h3>
                    <p className="font-sans text-xs text-[#9B9890]/60 font-light mt-1 group-hover:text-[#9B9890] transition-colors">
                      {landmark.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Abstract Minimalist Coastal Map Display */}
          <div className="lg:col-span-7">
            <div className="border border-[#33372F]/30 bg-[#141412] p-6 relative aspect-square md:aspect-[4/3] lg:aspect-square flex flex-col justify-between overflow-hidden">
              {/* Outer map schematic border markings */}
              <div className="absolute top-4 left-4 text-[#9B9890]/25 font-mono text-[9px] tracking-wider uppercase">
                LAT: 19.0176° N // LON: 72.8164° E
              </div>
              <div className="absolute top-4 right-4 text-[#9B9890]/25 font-mono text-[9px] tracking-wider uppercase flex items-center gap-1">
                <Navigation className="w-3 h-3 text-[#B9A47A]/30" />
                WORLI DIVISION
              </div>

              {/* Abstract Map Canvas SVG */}
              <div className="absolute inset-0 z-0 flex items-center justify-center p-8 opacity-90 select-none">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full text-[#33372F]/20 stroke-current stroke-[0.75] fill-none"
                >
                  {/* Coastal outlines representing Worli Seaface bay curve */}
                  <path
                    d="M 20,380 C 120,340 160,260 140,160 C 130,110 90,60 120,20"
                    className="stroke-[#33372F]/30 stroke-dashed"
                  />
                  <path
                    d="M 120,20 C 180,50 250,110 260,180 C 270,250 310,320 380,350"
                    className="stroke-[#B9A47A]/10 stroke-[2.5]"
                  />

                  {/* Bandra-Worli Sea Link connection path bridge line */}
                  <path
                    d="M 120,20 Q 200,10 280,30"
                    className="stroke-[#9B9890]/15 stroke-[1.5]"
                  />

                  {/* Grid lines representing road connectivity pathways */}
                  <line x1="260" y1="180" x2="300" y2="40" className="stroke-[#33372F]/15" />
                  <line x1="260" y1="180" x2="150" y2="280" className="stroke-[#33372F]/15" />
                  <line x1="140" y1="160" x2="260" y2="180" className="stroke-[#33372F]/15" />
                  <line x1="260" y1="180" x2="350" y2="260" className="stroke-[#33372F]/15" />
                  <line x1="260" y1="180" x2="360" y2="120" className="stroke-[#33372F]/15" />
                  <line x1="140" y1="160" x2="60" y2="110" className="stroke-[#33372F]/15" />

                  {/* Connecting Node: Metropolitan landmarks (Linked to Active List item) */}
                  {[
                    { x: 280, y: 30, label: "Airport Link" },     // Airport
                    { x: 300, y: 40, label: "Metro Terminal" },   // Metro
                    { x: 360, y: 120, label: "BKC Hub" },         // BKC
                    { x: 350, y: 260, label: "School Dist" },     // Schools
                    { x: 150, y: 280, label: "Seaface walk" },    // Seaface
                    { x: 60, y: 110, label: "Luxury Mall" },      // Mall
                  ].map((node, i) => {
                    const isLinked = activeIdx === i;
                    return (
                      <g key={node.label}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isLinked ? 6 : 3}
                          className={`transition-all duration-300 ${
                            isLinked ? "fill-[#B9A47A]" : "fill-[#33372F]/40 hover:fill-[#B9A47A]/50"
                          }`}
                        />
                        {isLinked && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="12"
                            className="stroke-[#B9A47A] fill-none animate-ping opacity-65"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Primary Landmark: Aurelia Heights (Centered glowing golden coordinate) */}
                  <g transform="translate(260, 180)">
                    <circle cx="0" cy="0" r="8" className="fill-[#B9A47A]" />
                    <circle cx="0" cy="0" r="18" className="stroke-[#B9A47A] stroke-[1] fill-none animate-pulse" />
                    <circle cx="0" cy="0" r="28" className="stroke-[#B9A47A]/30 stroke-[0.5] fill-none animate-ping" />
                  </g>
                </svg>
              </div>

              {/* Floating Active Details overlay */}
              <div className="relative z-10 p-4 border border-[#B9A47A]/20 bg-[#0B0B0A]/90 backdrop-blur-md max-w-sm mt-auto text-left flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#B9A47A] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[10px] tracking-[0.25em] text-[#B9A47A] font-sans uppercase font-bold">
                    {BRAND_CONFIG.projectName}
                  </div>
                  <div className="text-xs font-semibold tracking-wide text-[#FAF9F6] uppercase font-sans mt-0.5">
                    WORLI SEAFACE JUNCTION, MUMBAI
                  </div>
                  <div className="text-[10px] tracking-wide text-[#9B9890] font-light mt-1">
                    Central coordinate allowing effortless reach over Bandra Kurla bypass & downtown clubs.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
