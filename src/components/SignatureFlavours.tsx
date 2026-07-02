/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Flame, Wine, Droplet, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { SIGNATURE_FLAVOURS, FlavourCard } from "../types";

export default function SignatureFlavours() {
  const [activeFlavour, setActiveFlavour] = useState<string | null>(null);

  return (
    <section id="flavours" className="py-24 bg-white relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,107,0,0.02),transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/60 border border-orange-200/40 text-xs font-semibold text-[#FF6B00] mb-4"
          >
            <Sparkles size={12} className="text-[#FFC107]" />
            <span className="font-mono uppercase tracking-widest font-bold">Cold-Pressed Waters</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-6">
            Signature Flavoured Waters.
          </h2>
          
          <p className="text-gray-500 font-sans leading-relaxed">
            We serve five distinct, freshly blended herbal waters. Pour them individually, or mix them to find your perfect culinary sweet spot. Every blend is made using premium spices and clean ice-chilled RO water.
          </p>
        </div>

        {/* Floating Glassmorphic Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {SIGNATURE_FLAVOURS.map((f, i) => {
            const isHovered = activeFlavour === f.id;

            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onMouseEnter={() => setActiveFlavour(f.id)}
                onMouseLeave={() => setActiveFlavour(null)}
                className="relative rounded-3xl p-6 bg-[#FFF8F0]/40 border border-gray-100 backdrop-blur-md transition-all duration-300 shadow-xs hover:shadow-xl flex flex-col justify-between h-[420px] overflow-hidden group cursor-pointer"
                style={{
                  boxShadow: isHovered 
                    ? `0 20px 40px -15px rgba(var(--shadow-color, 255, 107, 0), 0.12)` 
                    : undefined,
                }}
              >
                {/* Decorative absolute background glow linked to flavor color */}
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br ${f.color} opacity-4/100 blur-2xl group-hover:opacity-15 group-hover:scale-150 transition-all duration-500`} />

                <div>
                  {/* Visual: Swirling Fluid Container inside card */}
                  <div className="relative w-full h-24 mb-6 flex items-center justify-center">
                    
                    {/* Pulsing Backlight glow */}
                    <div className={`absolute w-14 h-14 rounded-full bg-gradient-to-tr ${f.color} opacity-20 blur-md group-hover:scale-125 transition-transform duration-500`} />
                    
                    {/* Rotating Spice / Liquid Circle */}
                    <motion.div
                      animate={{ rotate: isHovered ? 360 : 0 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className={`relative w-16 h-16 rounded-full border border-dashed border-gray-200 p-1 flex items-center justify-center`}
                    >
                      {/* SVG Glass filled with wave animation */}
                      <svg viewBox="0 0 100 100" className="w-12 h-12 overflow-hidden rounded-full shadow-inner bg-white/80 border border-white">
                        {/* Dynamic Wave path animated on hover */}
                        <motion.path
                          d="M 0 50 Q 25 35 50 50 T 100 50 L 100 100 L 0 100 Z"
                          fill={f.liquidColor}
                          animate={isHovered ? {
                            d: [
                              "M 0 45 Q 25 30 50 45 T 100 45 L 100 100 L 0 100 Z",
                              "M 0 55 Q 25 65 50 50 T 100 55 L 100 100 L 0 100 Z",
                              "M 0 45 Q 25 30 50 45 T 100 45 L 100 100 L 0 100 Z"
                            ]
                          } : {}}
                          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                        />
                        <circle cx="50" cy="50" r="48" fill="none" stroke="white" strokeWidth="2" opacity="0.3" />
                      </svg>
                    </motion.div>

                    {/* Spice droplets floating icons */}
                    <AnimatePresence>
                      {isHovered && (
                        <>
                          {/* Left Particle */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0, y: 10 }}
                            animate={{ opacity: 0.8, scale: 1, y: -25, x: -25 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="absolute z-10 pointer-events-none text-[#FFC107]"
                          >
                            ✦
                          </motion.div>
                          {/* Right Particle */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0, y: 10 }}
                            animate={{ opacity: 0.8, scale: 1, y: -30, x: 25 }}
                            exit={{ opacity: 0, scale: 0 }}
                            className="absolute z-10 pointer-events-none text-[#A8E063]"
                          >
                            🍃
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Flavor Name */}
                  <h3 className="text-lg font-sans font-extrabold text-[#1A1A1A] group-hover:text-[#FF6B00] transition-colors mb-2">
                    {f.name}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-gray-500 font-sans leading-relaxed mb-6">
                    {f.description}
                  </p>
                </div>

                {/* Spice & Sweetness Specs slider meters */}
                <div className="space-y-4">
                  {/* Spiciness Meter */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                      <span className="flex items-center gap-1">
                        <Flame size={10} className={f.spiciness > 2 ? "text-orange-500 fill-orange-500" : "text-gray-400"} />
                        Spiciness
                      </span>
                      <span>{f.spiciness}/5</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(f.spiciness / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className={`h-full bg-gradient-to-r ${f.color}`}
                      />
                    </div>
                  </div>

                  {/* Sweetness Meter */}
                  <div>
                    <div className="flex items-center justify-between text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-1.5">
                      <span className="flex items-center gap-1">
                        <Wine size={10} className={f.sweetness > 2 ? "text-amber-500 fill-amber-500" : "text-gray-400"} />
                        Sweetness
                      </span>
                      <span>{f.sweetness}/5</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(f.sweetness / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full bg-amber-500"
                      />
                    </div>
                  </div>

                  {/* Ingredients bullet preview */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex flex-wrap gap-1">
                      {f.ingredients.slice(0, 3).map((ing) => (
                        <span key={ing} className="text-[9px] font-sans font-bold bg-white px-2 py-0.5 rounded-full border border-gray-100 text-gray-600">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Bottom Tip Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-6 rounded-2xl bg-[#FFF8F0]/60 border border-orange-100/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-3xl mx-auto"
        >
          <div className="flex items-start gap-3">
            <span className="p-2 bg-[#FF6B00]/10 text-[#FF6B00] rounded-xl font-bold font-sans">Mix</span>
            <div>
              <h4 className="text-sm font-sans font-bold text-[#1A1A1A]">Neha Ben's Golden Ratio Blend</h4>
              <p className="text-xs text-gray-500 font-sans mt-0.5 leading-relaxed">
                Most locals ask for a "Medium Mix"—combining 60% Classic Mint (Pudina) with 40% Royal Sweet (Mitha) for the ultimate sweet-spicy balanced crunch.
              </p>
            </div>
          </div>
          <a
            href="#menu"
            className="text-xs font-sans font-bold text-[#FF6B00] hover:text-[#FFC107] flex items-center gap-1 underline underline-offset-4 shrink-0 transition-all self-start sm:self-center"
          >
            Explore our whole menu <ArrowUpRight size={14} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}
