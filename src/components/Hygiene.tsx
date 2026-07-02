/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Droplet, Clock, Leaf, ShieldCheck, Sparkles, CheckCircle } from "lucide-react";
import { HYGIENE_STANDARDS, BUSINESS_INFO } from "../types";

export default function Hygiene() {
  // Map icons from lucide
  const getIcon = (name: string) => {
    switch (name) {
      case "Droplet":
        return <Droplet size={24} className="text-[#A8E063]" />;
      case "Clock":
        return <Clock size={24} className="text-[#FFC107]" />;
      case "Leaf":
        return <Leaf size={24} className="text-emerald-500" />;
      case "ShieldCheck":
        return <ShieldCheck size={24} className="text-blue-500" />;
      case "Sparkles":
        return <Sparkles size={24} className="text-[#FF6B00]" />;
      default:
        return <ShieldCheck size={24} className="text-[#FF6B00]" />;
    }
  };

  return (
    <section id="hygiene" className="py-24 bg-white relative overflow-hidden">
      
      {/* Decorative grid pattern representing a sterile environment */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{
             backgroundImage: "radial-gradient(#1A1A1A 1px, transparent 1px)",
             backgroundSize: "24px 24px"
           }} 
      />

      {/* Floating abstract soft blue/green water bubble blobs */}
      <div className="absolute -top-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(168,224,99,0.04),transparent_60%)] pointer-events-none" />
      <div className="absolute -bottom-1/4 left-1/4 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.03),transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/50 text-xs font-semibold text-emerald-600 mb-4 animate-pulse"
          >
            <ShieldCheck size={12} />
            <span className="font-mono uppercase tracking-widest font-bold">5-Star Purity</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-6">
            The Hygiene Lab.
          </h2>
          
          <p className="text-gray-500 font-sans leading-relaxed">
            Indian street food is legendary, but hygiene concerns often ruin the craving. At Neha Ben's, we have engineered our processes like a clean-room to guarantee you can indulge with complete peace of mind.
          </p>
        </div>

        {/* Hygiene cards Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Medical-Grade Certification Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative w-full max-w-sm p-8 rounded-3xl bg-[#FFF8F0]/80 border border-orange-100 backdrop-blur-md shadow-xl text-center flex flex-col items-center justify-center overflow-hidden"
            >
              {/* Background circular water ripple */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.15, 0.3] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute w-64 h-64 rounded-full border border-emerald-300 pointer-events-none"
              />

              <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 shadow-lg shadow-emerald-500/10 flex items-center justify-center text-white mb-6 z-10">
                <ShieldCheck size={36} className="stroke-[1.5]" />
              </div>

              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-600 font-bold mb-1 block">
                Official Promise
              </span>
              <h3 className="text-2xl font-sans font-black text-[#1A1A1A] mb-3">
                100% Safe Street Food
              </h3>
              <p className="text-xs text-gray-500 font-sans leading-relaxed max-w-xs mb-6">
                No low-grade oils, no unfiltered municipal water, no uncovered items. We strictly follow safety standards and serve our customers with pristine care.
              </p>

              {/* Verified checkmarks list */}
              <div className="space-y-2.5 w-full text-left bg-white/60 p-4 rounded-2xl border border-orange-100/30">
                {[
                  "Pure Water Certifications",
                  "Gloved and Sanitized Service",
                  "Stainless-Steel Countertops",
                  "Single-Day Fresh-Prep Only"
                ].map((text) => (
                  <div key={text} className="flex items-center gap-2 text-xs font-sans font-bold text-gray-700">
                    <CheckCircle size={14} className="text-emerald-500 shrink-0" />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Key Standards Showcase Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {HYGIENE_STANDARDS.map((std, index) => (
              <motion.div
                key={std.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-[#FFF8F0]/30 hover:bg-[#FFF8F0]/70 border border-gray-100/60 hover:border-orange-100/60 backdrop-blur-xs transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col items-start text-left group"
              >
                {/* Icon wrapper */}
                <div className="p-3.5 rounded-xl bg-white shadow-xs mb-5 group-hover:scale-105 transition-transform">
                  {getIcon(std.iconName)}
                </div>

                <h4 className="text-base font-sans font-extrabold text-[#1A1A1A] group-hover:text-[#FF6B00] transition-colors mb-2">
                  {std.title}
                </h4>

                <p className="text-xs text-gray-500 font-sans leading-relaxed">
                  {std.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
