/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MapPin, Phone, Clock, Navigation, Check, Copy } from "lucide-react";
import { useState } from "react";
import { BUSINESS_INFO } from "../types";

export default function Location() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(BUSINESS_INFO.location);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="find-us" className="py-24 bg-[#FFF8F0] relative overflow-hidden border-t border-orange-50">
      
      {/* Decorative background radial glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#FF6B00]/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#A8E063]/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/60 border border-orange-200/40 text-xs font-semibold text-[#FF6B00] mb-4"
          >
            <MapPin size={12} />
            <span className="font-mono uppercase tracking-widest font-bold">Directions</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-6">
            Visit Us Today.
          </h2>
          
          <p className="text-gray-500 font-sans leading-relaxed">
            Located right in the heart of Jamnagar at the scenic Lakhota Lake. The perfect place to enjoy a warm evening breeze and crunch down on crispy pani puris.
          </p>
        </div>

        {/* Location Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Real Live Google Maps Iframe */}
          <div className="lg:col-span-7 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative h-[400px] md:h-[480px] w-full bg-white rounded-3xl p-3 border border-gray-100 shadow-xl overflow-hidden flex flex-col justify-between"
            >
              <iframe
                title="Neha Ben ni Pani Puri Google Map Location"
                src="https://maps.google.com/maps?q=Neha%20Ben%20ni%20Pani%20Puri%20Jamnagar&t=&z=17&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full rounded-2xl border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>

          {/* Right: Timing details and action buttons */}
          <div className="lg:col-span-5 flex flex-col items-start text-left gap-8">
            
            {/* Address and Contacts detail box */}
            <div className="w-full space-y-6">
              
              <div>
                <h3 className="text-2xl font-sans font-black text-[#1A1A1A] mb-3">
                  Find the Cart.
                </h3>
                <p className="text-sm text-gray-500 font-sans leading-relaxed">
                  Join hundreds of families and foodies who enjoy their evening snacks next to the water every single day.
                </p>
              </div>

              {/* Verified Address Block with Copy button */}
              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex items-start justify-between gap-4 w-full">
                <div className="flex gap-3">
                  <MapPin className="text-[#FF6B00] shrink-0 mt-0.5" size={18} />
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-1">Official Location</h4>
                    <p className="text-sm font-sans font-medium text-gray-700 leading-relaxed">
                      {BUSINESS_INFO.location}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopyAddress}
                  className="p-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#FF6B00] transition-colors shrink-0"
                  title="Copy address"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Working Hours with Clock indicator */}
              <div className="p-5 rounded-2xl bg-white border border-gray-100 shadow-xs flex items-center gap-4 w-full">
                <div className="w-10 h-10 rounded-full bg-[#FFC107]/10 text-[#FFC107] flex items-center justify-center shrink-0">
                  <Clock size={18} />
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold">Opening Hours</h4>
                  <p className="text-sm font-sans font-extrabold text-[#1A1A1A] mt-0.5">
                    {BUSINESS_INFO.days} : <span className="text-[#FF6B00]">{BUSINESS_INFO.hours}</span>
                  </p>
                </div>
              </div>

            </div>

            {/* Interactive Location Launch Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              
              <a
                href="https://maps.app.goo.gl/7dkTs2vw7Yhc8sTz6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-4 px-6 rounded-full bg-[#1A1A1A] hover:bg-[#FF6B00] text-white font-sans font-bold text-sm text-center shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <Navigation size={14} className="fill-white" />
                <span>Get Driving Routes</span>
              </a>

              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="flex-1 py-4 px-6 rounded-full bg-white hover:bg-orange-50 border border-gray-200 hover:border-orange-200 text-[#1A1A1A] font-sans font-bold text-sm text-center shadow-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Phone size={14} className="text-[#FF6B00]" />
                <span>Call Neha Ben</span>
              </a>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
