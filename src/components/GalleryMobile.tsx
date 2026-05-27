/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Sparkles, Heart, HelpCircle, Volume2 } from "lucide-react";

// Import our beautiful high-fashion photos
const kakaduImage = "/src/assets/images/kakadu_crested_1779901064943.png";
const handpanImage = "/src/assets/images/handpan_experience_1779901085756.png";

export default function GalleryMobile() {
  return (
    <div className="block md:hidden bg-luxury-dark py-16 px-6 relative border-t border-luxury-gold/10" id="species-mobile">
      
      {/* Small Header */}
      <div className="mb-10">
        <span className="font-mono text-[9px] tracking-[0.4em] text-luxury-gold uppercase block mb-1">
          [ ROZDZIAŁ PORTRETÓW ]
        </span>
        <h3 className="font-serif text-3xl font-light text-luxury-cream">
          Mieszkańcy <span className="italic text-luxury-gold">Sanktuarium</span>
        </h3>
      </div>

      {/* Vertical cards stack for compact viewports */}
      <div className="flex flex-col space-y-12">
        
        {/* CARD 1: White Kakadu */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-luxury-slate border border-luxury-gold/15 rounded-sm p-5 flex flex-col space-y-4"
        >
          <div className="aspect-[3/4] w-full overflow-hidden rounded-sm relative">
            <img 
              src={kakaduImage} 
              alt="Kakadu żóltoczuba" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              id="kakadu-mobile-img"
            />
            <div className="absolute top-4 right-4 bg-luxury-dark/60 text-luxury-gold p-2 rounded-full border border-luxury-gold/30">
              <Heart className="w-4 h-4 text-luxury-gold" />
            </div>
          </div>
          <div>
            <span className="font-mono text-[9px] tracking-widest text-luxury-gold block mb-1">[ 01 ]</span>
            <h4 className="font-serif text-xl text-luxury-cream font-medium">Kakadu Żółtoczuba</h4>
            <p className="text-xs text-[#a8b3ac] mt-2 leading-relaxed">
              Prawdziwe pieszczochy naszego sanktuarium. Posiadają piękny naturalny pióropusz podnoszący się na powitanie gości. Bardzo lubią bezpośredni kontakt i siadają na ramieniu.
            </p>
          </div>
        </motion.div>

        {/* CARD 2: Small Parrots (Parrots in nature) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-luxury-slate border border-luxury-gold/15 rounded-sm p-5 flex flex-col space-y-4"
        >
          <div className="aspect-[4/3] w-full bg-luxury-emerald-light/60 border border-luxury-gold/10 p-6 rounded-sm flex flex-col justify-between">
            <span className="text-luxury-gold font-mono text-[10px] uppercase">[ 02 // Sprytne stadko ]</span>
            <h4 className="font-serif text-2xl text-luxury-cream font-light leading-snug">
              Niewielkie <span className="italic text-luxury-gold">papużki faliste</span> i urocze nierozłączki
            </h4>
            <div className="h-px bg-luxury-gold/30 my-2" />
            <p className="text-xs text-[#a8b3ac] leading-relaxed">
              Zwinne stada latające swobodnie po hali. Są niesamowicie odważne i chętne do konsumpcji ziaren prosto z Twojej rączki.
            </p>
          </div>
        </motion.div>

        {/* CARD 3: Acoustic Handpan Healing */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-luxury-slate border border-luxury-gold/15 rounded-sm p-5 flex flex-col space-y-4"
        >
          <div className="aspect-[3/2] w-full overflow-hidden rounded-sm">
            <img 
              src={handpanImage} 
              alt="Instrument Handpan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              id="handpan-mobile-img"
            />
          </div>
          <div>
            <div className="flex items-center space-x-2 text-luxury-gold mb-1">
              <Volume2 className="w-3.5 h-3.5" />
              <span className="font-mono text-[9px] tracking-widest">[ 03 // RELAKSACJA ]</span>
            </div>
            <h4 className="font-serif text-xl text-luxury-cream font-medium">Bębny Handpan</h4>
            <p className="text-xs text-[#a8b3ac] mt-2 leading-relaxed">
              Ptaki kochają głębokie wibracje metalicznych instrumentów muzycznych. Pomaga to im uspokoić zmysły i nawiązać harmonijny nastrój obcowania z dziećmi.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
