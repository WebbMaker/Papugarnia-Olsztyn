/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Eye, Compass, Info } from "lucide-react";
import { RuleCard } from "../types";

const ritualCards: RuleCard[] = [
  {
    id: "rule-feed",
    number: "01",
    title: "Ekskluzywna Karma",
    subtitle: "Rytuał Dokarmiania",
    description: "Nie oferujemy dań dla ludzi – naszą jedyną kulinarną pasją jest dobrostan naszych podopiecznych. Na miejscu możesz zakupić specjalną, standaryzowaną, w 100% bezpieczną karmę bogatą w ziarna i minerały. Ptaki chętnie siadają na wyciągniętej dłoni, jedząc bezpośrednio z Twoich rąk.",
    highlightText: "KARMA BEZPIECZNA DLA GATUNKU"
  },
  {
    id: "rule-jewelry",
    number: "02",
    title: "Ochrona Błyskotek",
    subtitle: "Ściąganie Biżuterii",
    description: "Nasi mieszkańcy to ciekawskie spryciarze, którzy uwielbiają badać wszystko, co lśni – od kolczyków, przez naszyjniki, aż po błyszczące guziki. Aby zapewnić im pełne bezpieczeństwo przed połknięciem drobnych elementów, przed wejściem na halę poprosimy Cię o zdjęcie wszelkiej biżuterii.",
    highlightText: "BEZPIECZEŃSTWO ZWIERZĄT KOCHAJĄCYCH BŁYSK"
  },
  {
    id: "rule-guide",
    number: "03",
    title: "Przewodnictwo i Edukacja",
    subtitle: "Dedykowana Opieka Personelu",
    description: "Nasz profesjonalny personel stale czuwa nad komfortem gości i zwierząt. Przy wejściu otrzymasz krótką instrukcję poprawnego zachowania i dowiesz się, jak obchodzić się z ptakami w sposób ciepły i bezstresowy. To doskonała lekcja empatii i żywej biologii.",
    highlightText: "DOŚWIADCZENI ZOOPEDAGODZY NA HALI"
  },
  {
    id: "rule-climate",
    number: "04",
    title: "Ochrona przed Warunkami",
    subtitle: "Zadaszona Hala Całoroczna",
    description: "Oaza jest w pełni kryta, zintegrowana z systemem całorocznej mikroklimatyzacji. Niezależnie od deszczu, ulew czy zimowego mrozu, wnętrze Papugarni Olsztyn zawsze wita gości stabilną, tropikalną atmosferą, czyniąc to miejsce idealnym celem podróży na każdą niepogodę.",
    highlightText: "100% CAŁOROCZNA OAZA BOTANICZNA"
  }
];

export default function RulesStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Soft fade animation for individual card headers as they enter viewport
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".card-sticky-inner",
        { opacity: 0.8, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: ".card-sticky-container",
            start: "top center",
            end: "bottom bottom",
            scrub: true,
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-luxury-emerald py-24 md:py-36 border-t border-luxury-gold/10"
      id="rules"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
          <div className="max-w-xl">
            <span className="font-mono text-[9px] tracking-[0.5em] text-luxury-gold uppercase block mb-3">
              [ RYTUAŁY & ETYKA OBCOWANIA ]
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-luxury-cream leading-none">
              Sztuka świadomego <br />
              <span className="italic text-luxury-gold font-normal">obcowania</span> z naturą
            </h2>
          </div>
          <div>
            <p className="text-xs text-[#a8b3ac] font-mono tracking-widest uppercase leading-relaxed max-w-sm">
              Wyrusz do świata bez barier. Zapoznaj się z zasadami, które sprawiają, że nasza papugarnia jest bezpiecznym domem dla ptaków i czystą radością dla ludzi.
            </p>
          </div>
        </div>

        {/* Sticky Cards Stacking Container */}
        <div className="card-sticky-container relative flex flex-col space-y-12 md:space-y-24">
          {ritualCards.map((card, idx) => (
            <div
              key={card.id}
              className="sticky top-[120px] w-full"
              style={{
                zIndex: idx + 10,
              }}
            >
              <div className="card-sticky-inner bg-luxury-slate border border-luxury-gold/20 rounded-sm p-6 sm:p-10 md:p-16 shadow-2xl flex flex-col md:flex-row justify-between items-stretch gap-8 min-h-[350px] lg:min-h-[400px] backdrop-blur-md transition-all duration-300">
                
                {/* Left card metadata/number */}
                <div className="flex flex-col justify-between md:w-[45%]">
                  <div>
                    <span className="font-mono text-3xl font-light text-luxury-gold block mb-6">
                      [{card.number}]
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.4em] text-luxury-gold uppercase block mb-2">
                      {card.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-luxury-cream tracking-tight leading-tight">
                      {card.title}
                    </h3>
                  </div>

                  <div className="mt-8 md:mt-0 flex items-center space-x-2 text-[10px] font-mono text-luxury-gold/80">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span className="uppercase tracking-widest">{card.highlightText}</span>
                  </div>
                </div>

                {/* Vertical Divider for desktop */}
                <div className="hidden md:block w-[1px] bg-gradient-to-b from-luxury-gold/30 via-luxury-gold/5 to-transparent self-stretch" />

                {/* Right card rich description */}
                <div className="flex flex-col justify-between md:w-[45%]">
                  <p className="text-xs sm:text-sm text-luxury-cream/80 font-light leading-relaxed tracking-wide font-sans pt-1">
                    {card.description}
                  </p>

                  <div className="mt-6 md:mt-0 bg-luxury-emerald-light/40 border border-luxury-gold/10 p-4 rounded-sm flex items-start space-x-3">
                    <Info className="w-4 h-4 text-luxury-gold shrink-0 mt-0.5" />
                    <span className="text-[10px] font-mono text-[#a8b3ac] leading-normal tracking-wide">
                      Zasady te chronią zdrowie wyjątkowo uroczych i rzadkich gatunków ptaków w Olstynie. Dziękujemy za wyrozumiałość.
                    </span>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
