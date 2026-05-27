/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Compass, UserCheck, ShieldAlert } from "lucide-react";

export default function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textLeftRef = useRef<HTMLDivElement>(null);
  const textRightRef = useRef<HTMLDivElement>(null);
  const gridLinesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Line horizontal scroll sweep
      gsap.fromTo(
        ".manifesto-line",
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none none",
          },
        }
      );

      // Paragraph animation with modular delay
      gsap.fromTo(
        [textLeftRef.current, textRightRef.current],
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // Individual metric values counting up or easing in
      gsap.fromTo(
        ".manifesto-stat",
        { opacity: 0, scale: 0.9, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
            toggleActions: "play none none none",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-luxury-dark py-24 md:py-36 overflow-hidden flex items-center border-t border-luxury-gold/10"
      id="manifesto"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Side: Editorial Typography Statement */}
        <div ref={textLeftRef} className="lg:col-span-6 flex flex-col space-y-8">
          <div className="flex items-center space-x-2 font-mono text-[9px] tracking-[0.5em] text-luxury-gold uppercase">
            <span>[ FILOZOFIA BEZPOŚREDNIEGO KONTAKTU ]</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-luxury-cream leading-[1.1] tracking-tight">
            Przełamując <br />
            <span className="italic text-luxury-gold font-normal">granice</span> sztucznej bariery.
          </h2>

          <div className="manifesto-line asym-line my-2" />

          <p className="text-sm md:text-base text-luxury-cream/70 font-light leading-relaxed tracking-wide font-sans max-w-lg">
            W Papugarni Olsztyn odrzucamy klasyczny model klatek i siatek zabezpieczających. 
            Nasza filozofia opiera się na stworzeniu otwartego biomu, w którym egzotyczne 
            stworzenia latają całkowicie swobodnie nad głowami zwiedzających. 
            To nie jest zwykła wizyta w zoo – to głębokie, zmysłowe zanurzenie w bogactwie 
            dzikiej flory i fauny.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
            <div className="flex items-start space-x-3">
              <UserCheck className="w-5 h-5 text-luxury-gold mt-1 shrink-0" />
              <div>
                <h4 className="font-serif text-base text-luxury-cream font-medium">Interakcja 1:1</h4>
                <p className="text-xs text-luxury-cream/65 font-light leading-normal mt-1">
                  Ptaki chętnie decydują się na kontakt, siadając na ramionach, głowach i dłoniach, by skosztować karmy.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <ShieldAlert className="w-5 h-5 text-luxury-gold mt-1 shrink-0" />
              <div>
                <h4 className="font-serif text-base text-luxury-cream font-medium">Brak biżuterii</h4>
                <p className="text-xs text-luxury-cream/65 font-light leading-normal mt-1">
                  Błyszczące przedmioty fascynują naszych małych ulubieńców. Prosimy o zdjęcie ozdób przed lotem.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Visual Metrics & Asymmetrical Descriptions */}
        <div ref={textRightRef} className="lg:col-span-6 flex flex-col space-y-12 lg:pl-12 lg:border-l lg:border-luxury-gold/10">
          <div className="flex items-center space-x-2 font-mono text-[9px] tracking-[0.5em] text-luxury-gold uppercase">
            <span>[ ATRAKCJA CAŁOROCZNA ]</span>
          </div>

          <p className="text-lg md:text-xl text-luxury-cream-dark/95 font-serif font-light leading-relaxed tracking-normal">
            „Czyste, bezpieczne, zadaszone środowisko o stałej temperaturze zapewnia pełen komfort wizyty niezależnie od kaprysów pogody za oknem.”
          </p>

          {/* Luxury Metric Bento Rows */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            <div className="manifesto-stat bg-luxury-slate/35 hover:bg-luxury-slate/50 border border-luxury-gold/15 p-6 rounded-sm transition-all duration-500">
              <span className="font-serif text-3xl md:text-4xl font-light text-luxury-gold block mb-1">
                4.6 <span className="text-xs font-mono text-luxury-cream/50">/ 5</span>
              </span>
              <span className="font-mono text-[10px] tracking-widest text-[#a8b3ac] uppercase block mb-3">Google Maps Rating</span>
              <div className="h-px bg-luxury-gold/20 w-8 mb-3" />
              <p className="text-[11px] text-luxury-cream/75 font-light leading-relaxed">
                Opieramy się na ponad 1200 autentycznych recenzjach turystów, rodzin i szkół z całego kraju.
              </p>
            </div>

            <div className="manifesto-stat bg-luxury-slate/35 hover:bg-luxury-slate/50 border border-luxury-gold/15 p-6 rounded-sm transition-all duration-500">
              <span className="font-serif text-3xl md:text-4xl font-light text-luxury-gold block mb-1">
                Klimat <span className="text-xs font-mono text-luxury-cream/50">100%</span>
              </span>
              <span className="font-mono text-[10px] tracking-widest text-[#a8b3ac] uppercase block mb-3">All weather</span>
              <div className="h-px bg-luxury-gold/20 w-8 mb-3" />
              <p className="text-[11px] text-luxury-cream/75 font-light leading-relaxed">
                Nasz obiekt jest całkowicie zadaszony, oferując tropikalną oazę ciepła nawet w środku mroźnej zimy.
              </p>
            </div>
          </div>

          {/* Small botanical notice */}
          <div className="font-mono text-[10px] text-[#a8b3ac] flex items-center space-x-2 pt-4">
            <span className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-ping" />
            <span>AKTYWNY PROGRAM EDUKACJI PRZYRODNICZEJ DLA WYCIECZEK SZKOLNYCH</span>
          </div>
        </div>

      </div>

      {/* Background Decorative Frame Line */}
      <div className="absolute left-1/2 bottom-0 w-px h-24 bg-gradient-to-b from-luxury-gold/10 to-transparent" />
    </section>
  );
}
