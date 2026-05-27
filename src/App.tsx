/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import LenisScroll from "./components/LenisScroll";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Manifesto from "./components/Manifesto";
import GalleryHorizontal from "./components/GalleryHorizontal";
import GalleryMobile from "./components/GalleryMobile";
import RulesStack from "./components/RulesStack";
import InfoBento from "./components/InfoBento";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="relative min-h-screen bg-luxury-dark w-full overflow-hidden text-luxury-cream font-sans selection:bg-luxury-gold selection:text-luxury-dark">
      {/* 1. Global Lenis smooth scroll and ticker initialization */}
      <LenisScroll />

      {/* 2. Film grain cinematic physical effect layer overlay */}
      <div className="grain-overlay" />

      {/* Editorial Aesthetic Structural Grid Guide Lines spanning vertically */}
      <div className="fixed top-0 bottom-0 left-[80px] w-px bg-white/[0.03] pointer-events-none z-45 hidden lg:block" />
      <div className="fixed top-0 bottom-0 left-[50%] w-px bg-white/[0.02] pointer-events-none z-45 hidden lg:block" />
      <div className="fixed top-0 bottom-0 right-[120px] w-px bg-white/[0.03] pointer-events-none z-45 hidden lg:block" />

      {/* 3. Luxury boutique brand identity header */}
      <Header />

      {/* 4. Core Hero Mask entrance with slow-motion backdrops */}
      <Hero />

      {/* 5. Conceptual raw editorial Brand Manifesto */}
      <Manifesto />

      {/* 6. Dual dynamic Gallery layout (Horizontal pinning on Desktop, Vertical on Mobile) */}
      <GalleryHorizontal />
      <GalleryMobile />

      {/* 7. Interactive overlapping sticky cards detailing bird welfare rituals */}
      <RulesStack />

      {/* 8. Logistical structural info Bento Grid */}
      <InfoBento />

      {/* 9. High-contrast fine-serif footer summary */}
      <Footer />
    </main>
  );
}
