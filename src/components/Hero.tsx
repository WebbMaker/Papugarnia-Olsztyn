/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Sparkles, MapPin } from "lucide-react";

// Import our generated image securely
const heroImage = "/src/assets/images/hero_macaw_1779901045236.png";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLSpanElement>(null);
  const title2Ref = useRef<HTMLSpanElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const metaContainerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Initial State / Entrance Timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Initial scale down of ambient image to create high-fashion breathing
      tl.fromTo(
        bgImageRef.current,
        { scale: 1.15, filter: "brightness(0.3) blur(4px)" },
        { scale: 1.0, filter: "brightness(0.4) blur(0px)", duration: 2.4, ease: "power3.out" }
      );

      // Title character scroll up from mask
      tl.fromTo(
        [title1Ref.current, title2Ref.current],
        { yPercent: 100, rotate: 1 },
        { yPercent: 0, rotate: 0, duration: 1.8, stagger: 0.15, cubicBezier: "cubic-bezier(0.16, 1, 0.3, 1)" },
        "-=2.0"
      );

      // Subtitle & technical details slide-up with fade
      tl.fromTo(
        [subtitleRef.current, metaContainerRef.current],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.4, stagger: 0.1 },
        "-=1.2"
      );

      // 2. ScrollTrigger Parallax Linkage
      // Background slow-zoom and dark fade as client scrolls down
      gsap.to(bgImageRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        scale: 1.08,
        y: 100,
        opacity: 0.2,
      });

      // Split-scroll parallax effect for titles
      gsap.to(title1Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        x: -80,
      });

      gsap.to(title2Ref.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
        x: 80,
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full bg-luxury-dark flex flex-col justify-end overflow-hidden pb-12 pt-24 md:pb-20"
      id="hero-section"
    >
      {/* Background Cinematic Image */}
      <div className="absolute inset-0 z-0 bg-luxury-dark overflow-hidden">
        <img
          ref={bgImageRef}
          src={heroImage}
          alt="Exotic Scarlet Macaw wallpaper Papugarnia Olsztyn"
          className="w-full h-full object-cover origin-center opacity-45 select-none pointer-events-none"
          referrerPolicy="no-referrer"
          id="hero-background-image"
        />
        {/* Soft, luxurious gradient mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-transparent to-luxury-dark/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-dark/40 via-transparent to-luxury-dark/40" />
      </div>

      {/* Modernist Decorative Background Glow elements from Editorial Aesthetic */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#2D4F3C] opacity-15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#C5A267] opacity-10 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Asymmetric Grid Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-end h-full">
        
        {/* Decorative Mini Header */}
        <div className="flex items-center space-x-3 mb-6 font-mono text-[10px] tracking-[0.4em] text-luxury-gold uppercase opacity-80">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>DOSTĘP DO WOLNOŚCI BEZ KLATEK</span>
        </div>

        {/* Cinematic Masked Headings - Editorial Style */}
        <h1 className="flex flex-col mb-8 select-none">
          <div className="overflow-hidden block py-1">
            <span
              ref={title1Ref}
              className="font-serif text-[12vw] sm:text-[9vw] lg:text-[7.5vw] leading-[0.9] font-light italic text-luxury-cream block whitespace-nowrap uppercase tracking-tighter"
            >
              Papugarnia
            </span>
          </div>
          <div className="overflow-hidden block py-1 pl-[15%]">
            <span
              ref={title2Ref}
              className="font-sans text-[12vw] sm:text-[9vw] lg:text-[7.5vw] leading-[0.9] font-black text-outline block whitespace-nowrap uppercase tracking-tighter"
            >
              Olsztyn
            </span>
          </div>
        </h1>

        {/* Asymmetrical Description Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end mt-4">
          <div className="md:col-span-6 lg:col-span-5">
            <p
              ref={subtitleRef}
              className="text-sm md:text-base text-luxury-cream/80 font-light leading-relaxed tracking-wide font-sans border-l-2 border-luxury-gold/50 pl-4 py-1"
            >
              Zanurz się w świecie, w którym nie istnieją tradycyjne klatki. Odkryj intymne, 
              luksusowe spotkanie z egzotyczną naturą w samym sercu Olsztyna. Poczuj majestat 
              dzikiej wolności w bezpiecznej, całkowicie zadaszonej hali botanicznej.
            </p>
          </div>

          <div className="hidden md:block md:col-start-8 md:col-span-5 lg:col-start-9 lg:col-span-4 h-px bg-luxury-gold/20" />
        </div>

        {/* Technical metadata container */}
        <div
          ref={metaContainerRef}
          className="asym-line mt-12 pt-6 flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-12 justify-between items-start text-[10px] font-mono tracking-widest text-[#a8b3ac]"
        >
          <div className="flex items-center space-x-2">
            <span className="text-luxury-gold">[01]</span>
            <span className="uppercase font-medium">Lokalizacja: Lubelska 29C, Olsztyn</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-luxury-gold">[02]</span>
            <span className="uppercase font-medium">Doświadczenie: Całoroczne, pod dachem</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-luxury-gold">[03]</span>
            <span className="uppercase font-medium">Standard opinii: 4.6 ★ (1.2k+ ocen)</span>
          </div>
        </div>

      </div>

      {/* Side Asymmetric Coordinate Accent */}
      <div className="absolute right-6 top-1/2 -rotate-90 origin-right translate-y-1/2 pointer-events-none hidden xl:flex items-center space-x-4 text-[10px] font-mono tracking-[0.5em] text-luxury-cream/20">
        <span>EST. 2026 // BIOPHILIC RETREAT</span>
        <div className="w-12 h-px bg-luxury-cream/10" />
      </div>
    </section>
  );
}
