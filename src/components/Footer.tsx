/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Flame, Facebook, MessageSquare, Compass, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-luxury-dark text-luxury-cream border-t border-luxury-gold/15 pt-20 pb-12 overflow-hidden select-none">
      
      {/* Decorative vertical lines and subtle grids matching Louis Ansa style */}
      <div className="absolute left-[10%] top-0 w-px h-full bg-gradient-to-b from-luxury-gold/5 via-luxury-gold/10 to-transparent pointer-events-none" />
      <div className="absolute right-[10%] top-0 w-px h-full bg-gradient-to-b from-luxury-gold/5 via-luxury-gold/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16">
          
          {/* Logo Brand Descriptor (col-span-4) */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-serif text-3xl sm:text-4xl tracking-[0.2em] font-light text-luxury-cream uppercase block leading-none">
                Papugarnia
              </span>
              <span className="font-mono text-[9px] tracking-[0.6em] text-luxury-gold uppercase mt-2.5 block pl-1">
                Olsztyn // Tropical Sanctuary
              </span>
            </div>
            
            <p className="text-xs text-[#a8b3ac] font-light tracking-wide max-w-sm leading-relaxed">
              Profesjonalny azyl i minizoo dla pasjonatów ornitologii, biologii oraz rodzin szukających żywego, głębokiego kontaktu z wolną, egzotyczną naturą we dnie oraz w niepogodę.
            </p>
          </div>

          {/* Contact Details (col-span-4) */}
          <div className="md:col-span-4 space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-luxury-gold uppercase block">
              [ ŁĄCZNOŚĆ SANKTUARIUM ]
            </span>
            <div className="space-y-3 font-mono text-xs text-luxury-cream/80">
              <p className="flex items-center space-x-2">
                <span className="text-luxury-gold font-light">[TEL]</span>
                <a href="tel:+48896726056" className="hover:text-luxury-gold transition-colors font-sans">
                  +48 89 672 60 56
                </a>
              </p>
              <p className="flex items-baseline space-x-2">
                <span className="text-luxury-gold font-light">[LOC]</span>
                <span className="font-sans leading-relaxed text-xs">
                  ul. Lubelska 29C,<br />
                  10-406 Olsztyn
                </span>
              </p>
              <p className="flex items-center space-x-2">
                <span className="text-luxury-gold font-light">[REG]</span>
                <span className="font-sans text-xs">Woj. warmińsko-mazurskie, PL</span>
              </p>
            </div>
          </div>

          {/* Social connections (col-span-3) */}
          <div className="md:col-span-3 space-y-6">
            <span className="font-mono text-[10px] tracking-widest text-luxury-gold uppercase block">
              [ CYFROWY ŚWIAT ]
            </span>
            
            <p className="text-xs text-[#a8b3ac] font-light leading-relaxed">
              Odwiedź naszą oficjalną społeczność na Facebooku, gdzie celebrujemy święta kalendarzowe, dzielimy się życiem naszych uroczych ptaków oraz udzielamy sprawnie informacji.
            </p>

            <div className="pt-2">
              <a
                href="https://www.facebook.com/profile.php?id=100057271954848"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-3 px-6 py-2.5 border border-luxury-gold/30 hover:border-luxury-gold bg-luxury-slate/30 text-luxury-cream font-mono text-[9px] tracking-widest uppercase transition-all duration-500 rounded-sm hover:text-luxury-gold text-center"
              >
                <Facebook className="w-3.5 h-3.5 shrink-0" />
                <span>OBSERWUJ NA FACEBOOKU</span>
              </a>
            </div>
          </div>

        </div>

        {/* Footer bottom bar */}
        <div className="asym-line my-6" />

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0 text-[10px] font-mono tracking-widest text-[#a8b3ac]/80 select-all">
          <div>
            &copy; {currentYear} PAPUGARNIA OLSZTYN. WSZELKIE PRAWA ZASTRZEŻONE.
          </div>
          <div className="flex space-x-6">
            <span className="hover:text-luxury-gold cursor-help uppercase">[ BIOPHILIC COMFORT ]</span>
            <span className="hover:text-luxury-gold cursor-help uppercase">[ INDOOR DOMESTIC SANCTUARY ]</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
