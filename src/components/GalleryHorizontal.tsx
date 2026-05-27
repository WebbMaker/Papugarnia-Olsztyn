/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Compass, Volume2, Shield } from "lucide-react";

// Securely import our custom generated high-fashion photos
const kakaduImage = "/src/assets/images/kakadu_crested_1779901064943.png";
const handpanImage = "/src/assets/images/handpan_experience_1779901085756.png";

export default function GalleryHorizontal() {
  const outerSectionRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outerSectionRef.current || !scrollContainerRef.current) return;

    const ctx = gsap.context(() => {
      const scrollWidth = scrollContainerRef.current!.scrollWidth;
      
      // Pin outer layout and move the inner container horizontally
      gsap.fromTo(
        scrollContainerRef.current,
        { x: 0 },
        {
          x: () => -(scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: outerSectionRef.current,
            pin: true,
            scrub: 1.2,
            start: "top top",
            end: () => `+=${scrollWidth - window.innerWidth}`,
            invalidateOnRefresh: true,
          },
        }
      );

      // Paragraph elements slide in gently
      gsap.fromTo(
        ".gallery-slide-text",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.1,
          duration: 1.2,
          scrollTrigger: {
            trigger: outerSectionRef.current,
            start: "top top",
            toggleActions: "play none none none",
          },
        }
      );
    }, outerSectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={outerSectionRef}
      className="relative hidden md:block select-none overflow-hidden bg-luxury-dark h-screen w-full"
      id="species"
    >
      {/* Absolute Header Overlay */}
      <div className="absolute top-12 left-12 z-20 pointer-events-none">
        <span className="font-mono text-[10px] tracking-[0.4em] text-luxury-gold uppercase block mb-1">
          [ ROZDZIAŁ DUCHOWY ]
        </span>
        <h3 className="font-serif text-3xl font-light text-luxury-cream">
          Mieszkańcy Naszego <span className="italic text-luxury-gold">Sanktuarium</span>
        </h3>
      </div>

      {/* Internal Track wrapper */}
      <div
        ref={scrollContainerRef}
        className="flex h-full items-center pl-12 pr-48"
        style={{ width: "fit-content", willChange: "transform" }}
      >
        
        {/* PANEL 1: Editorial Introduction Title */}
        <div className="w-[85vw] flex-shrink-0 h-[65vh] flex flex-col justify-end pr-24 border-r border-luxury-gold/10 relative">
          <span className="font-mono text-[115px] lg:text-[145px] font-thin text-luxury-gold/5 leading-none absolute -top-10 left-0">
            01
          </span>
          <div className="max-w-md ml-auto text-right">
            <span className="font-mono text-[9px] tracking-[0.6em] text-luxury-gold uppercase block mb-4">
              INTERAKTYWNY ATLAS GATUNKÓW
            </span>
            <h4 className="font-serif text-4xl lg:text-5xl font-light text-luxury-cream mb-6 leading-tight">
              Królewskie kolory, <br />
              dworska <span className="italic text-luxury-gold">elegancja</span>
            </h4>
            <p className="text-xs text-[#a8b3ac] font-light leading-relaxed tracking-wider">
              Nasz ekosystem gromadzi setki niezwykłych, egzotycznych ptaków reprezentujących 
              gatunki z Ameryki Południowej, Azji, Afryki i Australii. Zobacz z bliska, jak ich 
              upierzenie lśni dziesiątkami barw bez ograniczających ich klatek.
            </p>
            <div className="flex justify-end items-center mt-6 text-[10px] text-luxury-gold tracking-widest font-mono">
              <span>PRZEWIJAJ DALEJ ABY POZNAĆ</span>
              <ArrowRight className="w-3.5 h-3.5 ml-2 animate-bounce-horizontal" />
            </div>
          </div>
        </div>

        {/* PANEL 2: Kakadu (Portrait image left, technical data table right) */}
        <div className="w-[100vw] flex-shrink-0 h-[70vh] flex flex-row items-center justify-between px-16 border-r border-luxury-gold/10">
          <div className="w-[40%] h-full overflow-hidden relative group rounded-sm border border-luxury-gold/15">
            <img
              src={kakaduImage}
              alt="White Cockatoo Kakadu closeup portrait"
              className="w-full h-full object-cover transition-transform duration-700 ease-out scale-102 group-hover:scale-106"
              referrerPolicy="no-referrer"
              id="kakadu-showcase-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/70 via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-6 left-6">
              <span className="font-mono text-[9px] tracking-widest text-[#a8b3ac] uppercase block">PORTRET</span>
              <h5 className="font-serif text-lg text-luxury-cream font-medium">Kakadu Żółtoczuba</h5>
            </div>
          </div>

          <div className="w-[50%] flex flex-col justify-center space-y-6">
            <span className="font-mono text-[9px] tracking-[0.6em] text-luxury-gold uppercase block">
              Mieszkańcy dżungli
            </span>
            <h4 className="font-serif text-3xl font-light text-luxury-cream mb-2 leading-none">
              Arystokratyczna <span className="italic text-luxury-gold">Biel</span>
            </h4>
            <p className="text-xs text-[#a8b3ac] leading-relaxed tracking-wide font-light max-w-lg">
              Kakadu to prawdziwe pieszczochy naszego sanktuarium. Charakteryzują się niesamowitym, 
              śnieżnobiałym ubarwieniem i luksusowym pióropuszem, który dumnie stawiają, 
              gdy witają naszych gości. Wykazują wysoki poziom inteligencji oraz uwielbiają wszelkie 
              błyszczące elementy strojów czy guziki.
            </p>
            
            <div className="border-t border-luxury-gold/15 pt-4 grid grid-cols-2 gap-4 text-[10px] font-mono tracking-widest text-[#a8b3ac]">
              <div>
                <span className="text-luxury-gold font-light block">[ WIELKOŚĆ ]</span>
                <span className="text-luxury-cream mt-1 block uppercase">Duża (do 50 cm)</span>
              </div>
              <div>
                <span className="text-luxury-gold font-light block">[ SPECYFIKA ]</span>
                <span className="text-luxury-cream mt-1 block uppercase">Sprytny ulubieniec</span>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 3: Playful Little Parrots & Lovebirds */}
        <div className="w-[90vw] flex-shrink-0 h-[70vh] flex flex-row items-center justify-between px-16 border-r border-luxury-gold/10">
          <div className="w-[45%] flex flex-col space-y-6">
            <span className="font-mono text-[9px] tracking-[0.6em] text-luxury-gold uppercase block">
              Zwinny mikrokosmos
            </span>
            <h4 className="font-serif text-3xl font-light text-luxury-cream leading-none">
              Papużki Faliste & <br />
              <span className="italic text-luxury-gold font-normal">Nierozłączki</span>
            </h4>
            <p className="text-xs text-[#a8b3ac] leading-relaxed tracking-wide font-light">
              Mniejsze, niezwykle dynamiczne okazy, które wprawiają całe sanktuarium w radosny 
              szum skrzydeł. Latają całymi stadami, mieniąc się barwami soczystej zieleni, błękitu i słońca. 
              Są niesamowicie odważne – najchętniej całymi chmarami obsiadają dłonie zwiedzających, 
              którzy częstują je bezpieczną karmą przygotowaną przez nasz personel.
            </p>

            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-[10px] font-mono text-luxury-gold">
                <Shield className="w-3.5 h-3.5" />
                <span className="uppercase">IDEALNE DLA NAJMŁODSZYCH DZIECI</span>
              </div>
            </div>
          </div>

          <div className="w-[45%] grid grid-cols-2 gap-4 h-[55vh]">
            <div className="bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm p-6 flex flex-col justify-between">
              <span className="text-luxury-gold font-mono text-[9px]">[ 01. CHARAKTER ]</span>
              <div>
                <h6 className="font-serif text-base text-luxury-cream mb-1">Ciekawe świata</h6>
                <p className="text-[10px] text-luxury-cream/60 leading-relaxed">
                  Zawsze pierwsze podlatują do nowych gości i badają ich aparaty fotograficzne.
                </p>
              </div>
            </div>

            <div className="bg-luxury-slate/30 border border-luxury-gold/15 rounded-sm p-6 flex flex-col justify-between">
              <span className="text-luxury-gold font-mono text-[9px]">[ 02. EDUKACJA ]</span>
              <div>
                <h6 className="font-serif text-base text-luxury-cream mb-1">Radość nauki</h6>
                <p className="text-[10px] text-luxury-cream/60 leading-relaxed">
                  Interaktywne obcowanie kształci w dzieciach wrażliwość na świat przyrody.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* PANEL 4: Handpan frequency relaxation */}
        <div className="w-[95vw] flex-shrink-0 h-[70vh] flex flex-row items-center justify-between px-16">
          <div className="w-[40%] h-[55vh] overflow-hidden rounded-sm border border-luxury-gold/15 relative group">
            <img
              src={handpanImage}
              alt="Handpan steel drum resting on lush green leaves with little bird"
              className="w-full h-full object-cover transition-transform duration-700 ease-out scale-102 group-hover:scale-106"
              referrerPolicy="no-referrer"
              id="handpan-showcase-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark/70 via-transparent to-transparent opacity-85" />
            <div className="absolute bottom-6 left-6">
              <span className="font-mono text-[9px] tracking-widest text-[#a8b3ac] uppercase block">AKUSTYKA</span>
              <h5 className="font-serif text-lg text-luxury-cream font-medium">Uzdrawiający Dźwięk</h5>
            </div>
          </div>

          <div className="w-[50%] flex flex-col space-y-6">
            <div className="flex items-center space-x-2">
              <Volume2 className="w-4 h-4 text-luxury-gold" />
              <span className="font-mono text-[9px] tracking-[0.5em] text-luxury-gold uppercase">
                Harmonia dźwięku
              </span>
            </div>
            <h4 className="font-serif text-3xl font-light text-luxury-cream leading-tight">
              Relaks przy dźwiękach <br />
              bębnów <span className="italic text-luxury-gold">Handpan</span>
            </h4>
            <p className="text-xs text-[#a8b3ac] leading-relaxed tracking-wide font-light max-w-lg">
              Papugi to niezwykle zmysłowe stworzenia, które reagują na wibracje akustyczne. 
              Nasze ptaki uwielbiają odpoczywać przy kojących wibracjach bębnów handpan. 
              Głęboki rezonans tych ekscentrycznych instrumentów stalowych działa uspokajająco, 
              wprowadzając ptaki oraz zwiedzających w stan głębokiego relaksu i medytacji.
            </p>

            <div className="asym-line py-1" />

            <div className="text-[10px] font-mono tracking-widest text-luxury-cream/80 max-w-md">
              <span className="text-luxury-gold">CZY WIESZ?</span> Ptaki potrafią poruszać się w rytmie, a dźwięki handpanu obniżają poziom stresu, wspierając ich długowieczność i doskonały humor.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
