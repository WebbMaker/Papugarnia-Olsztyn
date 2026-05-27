/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Compass } from "lucide-react";

export default function Header() {
  const [isOpenState, setIsOpenState] = useState(true);

  useEffect(() => {
    // Current opening hours are 10:00 to 19:00 local time
    const checkOpenStatus = () => {
      const now = new Date();
      const hours = now.getHours();
      if (hours >= 10 && hours < 19) {
        setIsOpenState(true);
      } else {
        setIsOpenState(false);
      }
    };
    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 mix-blend-difference px-6 py-6 md:px-12 md:py-8 flex justify-between items-center select-none" id="main-header">
      {/* Brand Identity */}
      <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="font-serif text-2xl md:text-3xl tracking-[0.25em] font-light text-luxury-cream hover:text-luxury-gold transition-colors duration-500 uppercase leading-none">
          Papugarnia
        </span>
        <span className="font-mono text-[9px] md:text-[10px] tracking-[0.5em] text-luxury-gold uppercase mt-1 pl-1">
          Olsztyn // Sanctuary
        </span>
      </div>

      {/* Real-time boutique indicator */}
      <div className="hidden lg:flex items-center space-x-8 text-[11px] font-mono tracking-widest text-[#a8b3ac]">
        <div className="flex items-center space-x-2">
          <MapPin className="w-3.5 h-3.5 text-luxury-gold" />
          <span>LUBELSKA 29C, PL</span>
        </div>
        <div className="flex items-center space-x-2">
          <Compass className="w-3.5 h-3.5 text-luxury-gold animate-spin-slow" />
          <span>53°46'N 20°29'E</span>
        </div>
        <div className="flex items-center space-x-2 bg-luxury-emerald-light/50 border border-luxury-gold/25 px-2.5 py-1 rounded-sm">
          <span className={`w-1.5 h-1.5 rounded-full ${isOpenState ? "bg-emerald-500 animate-pulse" : "bg-amber-600"}`}></span>
          <span className="text-luxury-cream text-[9px]">
            {isOpenState ? "TERAZ OTWARTE [10:00 - 19:00]" : "ZAMKNIĘTE (ZAPRASZAMY 10-19)"}
          </span>
        </div>
      </div>

      {/* Action CTA */}
      <div className="flex items-center space-x-4 md:space-x-8">
        <nav className="hidden md:flex items-center space-x-6 text-[11px] font-mono tracking-widest uppercase">
          <button 
            onClick={() => handleScrollToSection("manifesto")} 
            className="text-luxury-cream hover:text-luxury-gold transition-colors block cursor-pointer"
          >
            Filozofia
          </button>
          <button 
            onClick={() => handleScrollToSection("species")} 
            className="text-luxury-cream hover:text-luxury-gold transition-colors block cursor-pointer"
          >
            Mieszkańcy
          </button>
          <button 
            onClick={() => handleScrollToSection("rules")} 
            className="text-luxury-cream hover:text-luxury-gold transition-colors block cursor-pointer"
          >
            Rytuały
          </button>
          <button 
            onClick={() => handleScrollToSection("bento-details")} 
            className="text-luxury-cream hover:text-luxury-gold transition-colors block cursor-pointer"
          >
            Wizyta
          </button>
        </nav>

        <a 
          href="tel:+48896726056"
          className="flex items-center space-x-2 px-4 py-2 border border-luxury-gold/50 bg-luxury-dark/30 hover:bg-luxury-gold hover:text-luxury-dark text-luxury-cream transition-all duration-500 rounded-sm text-xs font-mono tracking-widest"
          id="header-cta-phone"
        >
          <Phone className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">POŁĄCZ</span>
        </a>
      </div>
    </header>
  );
}
