/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Clock, ShieldCheck, Heart, Sparkles, Star } from "lucide-react";
import { BUSINESS_INFO } from "../types";

// Import our professionally generated ingredients composition
import freshIngredientsImg from "../assets/images/fresh_ingredients_1783002684770.jpg";

export default function Story() {
  const highlights = [
    { title: "Pure RO Water", value: "100%" },
    { title: "Google Rating", value: "4.7★" },
    { title: "Fresh Preparation", value: "Daily" },
    { title: "Satisfied Customers", value: "885+" }
  ];

  return (
    <section id="story" className="py-24 bg-[#FFF8F0] relative overflow-hidden border-t border-orange-50/50">
      
      {/* Decorative subtle background mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(168,224,99,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,107,0,0.05),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/60 border border-orange-200/40 text-xs font-semibold text-[#FF6B00] mb-4"
          >
            <Clock size={12} />
            <span className="font-mono uppercase tracking-widest font-bold">Behind The Craft</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-6"
          >
            Every Bite Tells <br />a Beautiful Story.
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-500 font-sans leading-relaxed text-base"
          >
            At Neha Ben ni Pani Puri, every serving is prepared with attention to freshness, hygiene, and flavor. We don't believe in overnight compromises. Our goal is to deliver an authentic, premium street food experience you can trust completely.
          </motion.p>
        </div>

        {/* Layout: Story Imagery vs. Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Cinematic floating ingredients illustration */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden p-2.5 bg-white border border-orange-100/50 shadow-xl group"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/20 via-transparent to-transparent pointer-events-none z-10" />
              <img
                src={freshIngredientsImg}
                alt="Cinematic flat lay of Neha Ben's premium fresh ingredients: Mint leaves, brown tamarind, spices, crisp golden puri shells, and red pomegranates"
                referrerPolicy="no-referrer"
                className="w-full object-cover rounded-2xl aspect-[4/3] group-hover:scale-103 transition-transform duration-700"
              />
              
              {/* Image Floating Badge */}
              <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2 bg-[#FFF8F0]/95 backdrop-blur-md border border-orange-100 px-4 py-2 rounded-2xl shadow-md">
                <Sparkles size={14} className="text-[#FFC107] animate-pulse" />
                <span className="text-xs font-sans font-bold text-[#1A1A1A]">Cold-pressed daily</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative + Highlights */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-sans font-extrabold text-[#1A1A1A] flex items-center gap-2.5">
                <span className="w-2.5 h-6 rounded-full bg-gradient-to-b from-[#FF6B00] to-[#FFC107]" />
                The Secret Behind Lakhota's Favorite Taste
              </h3>
              <p className="text-gray-600 font-sans leading-relaxed text-sm">
                We believe that the best street food is crafted with simple, honest ingredients and zero compromises. That's why every single morning begins with hand-picking the freshest mint leaves (pudina), spicy green chillies, and aromatic coriander directly from our premium local partners in Jamnagar.
              </p>
              <p className="text-gray-600 font-sans leading-relaxed text-sm">
                We steam-boil premium potatoes, skin them, and mash them with our secret dry spice blend, paired with fresh, healthy sprouted green gram (moong) and organic chickpeas. Our 5 signature waters—Classic Mint, Fiery Spicy, Royal Sweet, Spiced Garlic, Hing & Cumin—are freshly cold-brewed daily with certified multi-stage RO purified water.
              </p>
            </div>

            {/* Quick Numbers Showcase (Bento Grid Style) */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex flex-col justify-between"
                >
                  <span className="text-3xl font-sans tracking-tight font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#FFC107]">
                    {h.value}
                  </span>
                  <span className="text-xs font-sans font-bold text-gray-500 mt-2">
                    {h.title}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Quote of authenticity */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-6 rounded-2xl border-l-4 border-[#FF6B00] bg-orange-50/40 relative"
            >
              <p className="text-sm italic font-sans text-gray-700 leading-relaxed font-medium">
                "Whether you are visiting Jamnagar's Lakhota Lake with family, returning from studies, or catching up with friends, we promise a pristine, crunch-packed experience worth coming back for."
              </p>
              <p className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#FF6B00] mt-3">
                — Neha Ben, Founder
              </p>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
