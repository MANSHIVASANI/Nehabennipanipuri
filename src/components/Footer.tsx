/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star, MessageSquare, Heart } from "lucide-react";
import { BUSINESS_INFO } from "../types";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Our Story", href: "#story" },
    { label: "Flavours", href: "#flavours" },
    { label: "Menu", href: "#menu" },
    { label: "Hygiene", href: "#hygiene" },
    { label: "Reviews", href: "#reviews" },
    { label: "Gallery", href: "#gallery" },
    { label: "Find Us", href: "#find-us" },
  ];

  return (
    <footer className="bg-[#FFF8F0] border-t border-gray-200/40 pt-16 pb-8 px-6 md:px-12 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Main Footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-gray-200/30">
          
          {/* Brand block (cols 1-4) */}
          <div className="md:col-span-5 flex flex-col items-start text-left">
            <span className="text-2xl font-sans tracking-tight font-black text-[#1A1A1A]">
              <span className="text-[#FF6B00]">Neha Ben</span> ni Pani Puri
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#FFC107] font-semibold mt-1.5 mb-4">
              {BUSINESS_INFO.subName}
            </span>
            <p className="text-xs text-gray-500 font-sans leading-relaxed max-w-sm mb-6">
              Experience Jamnagar's ultimate hygienic and flavor-packed street food. Prepared fresh every evening with multi-stage RO water and hand-ground spices near Lakhota Lake.
            </p>

            {/* Google Rating Badge */}
            <div className="inline-flex items-center gap-2.5 bg-white p-3.5 rounded-2xl border border-orange-100 shadow-2xs">
              <span className="text-xs font-sans font-black text-gray-700">Google Rating</span>
              <span className="text-xs text-gray-300">|</span>
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={11} className="fill-[#FFC107] text-[#FFC107]" />
                ))}
              </span>
              <span className="text-xs font-sans font-black text-[#FF6B00]">4.7★ ({BUSINESS_INFO.reviewsCount})</span>
            </div>
          </div>

          {/* Quick links block (cols 5-8) */}
          <div className="md:col-span-3 flex flex-col items-start text-left">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-5">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 w-full">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs font-sans font-medium text-gray-600 hover:text-[#FF6B00] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Address / Timings block (cols 9-12) */}
          <div className="md:col-span-4 flex flex-col items-start text-left gap-5">
            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-3">
                Working Slots
              </h4>
              <p className="text-xs text-gray-600 font-sans">
                {BUSINESS_INFO.days} : <span className="font-extrabold text-gray-800">{BUSINESS_INFO.hours}</span>
              </p>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">Fresh batches prepared every evening.</p>
            </div>

            <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 font-bold mb-3">
                Contact & Support
              </h4>
              <p className="text-xs font-mono font-bold text-[#1A1A1A] hover:text-[#FF6B00] transition-colors">
                Phone: <a href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, "")}`}>{BUSINESS_INFO.phone}</a>
              </p>
              <p className="text-[11px] text-gray-500 font-sans mt-1">
                Near Domino's Pizza, Lakhota Lake, Jamnagar
              </p>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] text-gray-400 font-sans">
          
          <p>© {currentYear} Neha Ben ni Pani Puri. All rights reserved.</p>
          
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart size={10} className="fill-[#FF6B00] text-[#FF6B00]" />
            <span>for the foodies of Jamnagar, Gujarat.</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
