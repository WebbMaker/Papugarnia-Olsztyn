/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Clock, Phone, MapPin, ExternalLink, Calendar, Star, Users, MessageSquare } from "lucide-react";

export default function InfoBento() {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText("ul. Lubelska 29C, 10-406 Olsztyn");
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 3000);
  };

  return (
    <section className="relative bg-luxury-dark py-24 md:py-36 border-t border-luxury-gold/10" id="bento-details">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Block */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <span className="font-mono text-[9px] tracking-[0.5em] text-luxury-gold uppercase block mb-3">
            [ PLANOWANIE WIZYTY ]
          </span>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-luxury-cream leading-tight">
            Przewodnik po <br />
            <span className="italic text-luxury-gold font-normal">przestrzeni</span> sanktuarium
          </h2>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* BOX 1: Operating Hours (col-span-4) */}
          <div className="lg:col-span-4 bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm p-8 flex flex-col justify-between hover:border-luxury-gold/40 transition-all duration-500 min-h-[300px]">
            <div>
              <div className="flex items-center space-x-3 text-luxury-gold mb-6">
                <Clock className="w-5 h-5" />
                <span className="font-mono text-[10px] tracking-widest uppercase">Godziny Otwarcia</span>
              </div>
              <h3 className="font-serif text-3xl font-light text-luxury-cream leading-tight mb-2">
                Stały radosny <br />
                <span className="italic text-luxury-gold">rytuał</span>
              </h3>
              <p className="text-[11px] text-[#a8b3ac] font-mono tracking-widest uppercase mb-6">
                OTWARTE CODZIENNIE POD DACHEM
              </p>
            </div>
            
            <div className="space-y-3 font-mono text-xs border-t border-luxury-gold/10 pt-6">
              <div className="flex justify-between items-center text-luxury-cream">
                <span>PONIEDZIAŁEK - NIEDZIELA</span>
                <span className="text-luxury-gold">10:00 - 19:00</span>
              </div>
              <div className="flex justify-between items-center text-[#a8b3ac]/80 text-[10px]">
                <span>Ostatnie wejście</span>
                <span>18:30</span>
              </div>
            </div>
          </div>

          {/* BOX 2: Maps Location & Quick Copy (col-span-8) */}
          <div className="lg:col-span-8 bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm hover:border-luxury-gold/40 transition-all duration-500 overflow-hidden flex flex-col justify-between lg:flex-row relative min-h-[300px]">
            <div className="p-8 flex flex-col justify-between lg:w-[45%]">
              <div>
                <div className="flex items-center space-x-3 text-luxury-gold mb-6">
                  <MapPin className="w-5 h-5" />
                  <span className="font-mono text-[10px] tracking-widest uppercase">Adres i Dojazd</span>
                </div>
                <h3 className="font-serif text-3xl font-light text-luxury-cream leading-none mb-4">
                  Serce <br />
                  <span className="italic text-luxury-gold">Warmii</span>
                </h3>
                <p className="text-xs text-[#a8b3ac] leading-relaxed font-light mb-6">
                  Znajdziesz nas w bezpiecznym, zadaszonym pawilonie przy <strong>ul. Lubelskiej 29C</strong> w Olsztynie. Idealne położenie zapewnia wygodny dojazd z każdego krańca województwa warmińsko-mazurskiego.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={handleCopyAddress}
                  className="w-full text-center px-4 py-2 bg-luxury-emerald-light/50 border border-luxury-gold/30 hover:bg-luxury-gold hover:text-luxury-dark text-luxury-cream font-mono text-[10px] tracking-widest uppercase rounded-sm transition-all duration-500 cursor-pointer"
                  id="copy-address-btn"
                >
                  {copySuccess ? "SKOPIOWANO ADRES" : "SKOPIUJ PEŁNY ADRES"}
                </button>
              </div>
            </div>

            {/* Embedded maps iframe directly */}
            <div className="lg:w-[55%] h-[240px] lg:h-auto border-t lg:border-t-0 lg:border-l border-luxury-gold/15 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2358.8260477028574!2d20.50505167732386!3d53.75708897251145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46e27ecfbf88523b%3A0xc6cb5a2b8e3ea955!2sLubelska%2029C%2C%2010-406%20Olsztyn!5e0!3m2!1spl!2spl!4v1700000000000"
                className="w-full h-full grayscale opacity-80 contrast-125 saturate-50 hover:grayscale-0 transition-all duration-750 border-none min-h-[240px]"
                allowFullScreen
                loading="lazy"
                title="Lokalizacja Papugarni Olsztyn"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* BOX 3: School tours & Edu Booking (col-span-6) */}
          <div className="lg:col-span-6 bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm p-8 flex flex-col justify-between hover:border-luxury-gold/40 transition-all duration-500 min-h-[320px]">
            <div>
              <div className="flex items-center space-x-3 text-luxury-gold mb-6">
                <Users className="w-5 h-5" />
                <span className="font-mono text-[10px] tracking-widest uppercase">Edukacja i grupy</span>
              </div>
              <h3 className="font-serif text-3xl font-light text-luxury-cream leading-tight mb-4">
                Wycieczki <br />
                <span className="italic text-luxury-gold">szkolne</span> i grupy zorganizowane
              </h3>
              <p className="text-xs text-[#a8b3ac] leading-relaxed font-light">
                Papugarnia Olsztyn to niezwykle cenny punkt na mapie edukacji ekologicznej uczniów. 
                Organizujemy dedykowane wejścia dla grup szkolnych oraz przedszkolnych. 
                Dzieci uczą się bezpośredniej interakcji ze stworzeniami, poznają kraje pochodzenia ptaków 
                i spędzają niezwykły czas w wesołej, edukacyjnej atmosferze.
              </p>
            </div>

            <div className="mt-8">
              <a
                href="tel:+48896726056"
                className="inline-flex items-center space-x-2 text-[10px] font-mono tracking-[0.2em] text-luxury-gold hover:text-[#f3ebde] transition-colors"
              >
                <span>REZERWUJ TERMIN GRUPOWY (+48 89 672 60 56)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* BOX 4: Reviews & Google Star rating container (col-span-6) */}
          <div className="lg:col-span-6 bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm p-8 flex flex-col justify-between hover:border-luxury-gold/40 transition-all duration-500 min-h-[320px]">
            <div>
              <div className="flex items-center space-x-3 text-luxury-gold mb-6">
                <Star className="w-5 h-5 fill-luxury-gold" />
                <span className="font-mono text-[10px] tracking-widest uppercase">Zaufanie Zwiedzających</span>
              </div>
              <h3 className="font-serif text-3xl font-light text-luxury-cream leading-tight mb-4">
                Ponad <span className="italic text-luxury-gold">1200 opinii</span> w sieci
              </h3>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>
                <span className="font-mono text-lg font-semibold text-luxury-cream">4.6 / 5.0</span>
              </div>
              
              <p className="text-xs text-[#a8b3ac] leading-relaxed font-light italic">
                „Niesamowite wrażenia i przeżycia. Ptaki latają całkiem wolno, siadają na ramieniu, dłoni do karmy. Personel bardzo dokładnie tłumaczy jak się zachować, dba o bezpieczeństwo zwierząt i nasze. Niezbędna wizyta dla każdego fana biologii!”
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-luxury-gold/10 flex justify-between items-center text-[10px] font-mono text-[#a8b3ac]">
              <span>ŚREDNIA GOOGLE MAPS: 4.6</span>
              <a 
                href="https://www.facebook.com/profile.php?id=100057271954848" // Typical representation or official page of Papugarnia Olsztyn
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-1 hover:text-luxury-gold text-luxury-gold"
              >
                <span>ODWIEDŹ NASZ FACEBOOK</span>
                <MessageSquare className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
