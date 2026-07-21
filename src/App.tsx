/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Introduction from "./components/Introduction";
import Architecture from "./components/Architecture";
import Residences from "./components/Residences";
import Amenities from "./components/Amenities";
import Lifestyle from "./components/Lifestyle";
import Gallery from "./components/Gallery";
import MasterPlan from "./components/MasterPlan";
import Location from "./components/Location";
import Developer from "./components/Developer";
import Enquiry from "./components/Enquiry";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedUnitForEnquiry, setSelectedUnitForEnquiry] = useState<string>("");

  const handleEnquireScroll = (defaultUnit?: string) => {
    if (defaultUnit) {
      setSelectedUnitForEnquiry(defaultUnit);
    }
    const enquirySection = document.querySelector("#enquiry");
    if (enquirySection) {
      enquirySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0B0B0A] text-[#FAF9F6] selection:bg-[#B9A47A] selection:text-[#0B0B0A] overflow-x-hidden">
      {/* Cinematic Loader Overlay */}
      <Preloader onComplete={() => setIsLoading(false)} />

      {/* Main Luxury Grid Layout */}
      {!isLoading && (
        <div className="relative animate-fade-in">
          {/* Subtle Global Luxury Noise Overlay for depth */}
          <div className="noise-overlay pointer-events-none" />

          {/* Sticky Luxury Navbar */}
          <Navbar onEnquireClick={() => handleEnquireScroll()} />

          {/* Core Content Vistas Section Blocks */}
          <main>
            <Hero />
            <Introduction />
            <Architecture />
            <Residences onEnquireClick={(unit) => handleEnquireScroll(unit)} />
            <Amenities />
            <Lifestyle />
            <Gallery />
            <MasterPlan />
            <Location />
            <Developer />
            <Enquiry defaultUnit={selectedUnitForEnquiry} />
          </main>

          {/* Minimal Brand Footer */}
          <Footer />

          {/* Non-obtrusive Floating WhatsApp Quick Contact Action */}
          <WhatsAppButton />
        </div>
      )}

      {/* Embedded CSS utility helper directly in JSX for layout safety */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
