/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Star, MessageSquare, Quote, CheckCircle2 } from "lucide-react";
import { REVIEWS, BUSINESS_INFO } from "../types";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 bg-[#FFF8F0] relative overflow-hidden border-t border-orange-50">
      
      {/* Decorative quotes graphic floating behind cards */}
      <div className="absolute top-1/4 left-10 text-orange-200/10 pointer-events-none select-none">
        <Quote size={200} className="stroke-[1.5]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/60 border border-orange-200/40 text-xs font-semibold text-[#FF6B00] mb-4"
          >
            <MessageSquare size={12} />
            <span className="font-mono uppercase tracking-widest font-bold">Local Love</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-4">
            Loved by Hundreds.
          </h2>
          
          <a
            href="https://maps.app.goo.gl/7dkTs2vw7Yhc8sTz6"
            target="_blank"
            rel="noopener noreferrer"
            title="View Google Maps Profile"
            className="inline-flex flex-col sm:flex-row items-center justify-center gap-3 mt-4 text-sm font-sans font-bold text-gray-700 hover:text-[#FF6B00] transition-colors bg-white hover:bg-orange-50/50 px-5 py-2.5 rounded-full border border-gray-100 shadow-2xs hover:shadow-xs w-fit mx-auto"
          >
            <span className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={16} className="fill-[#FFC107] text-[#FFC107]" />
              ))}
            </span>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span>⭐ {BUSINESS_INFO.googleRating} Google Rating</span>
            <span className="text-gray-300 hidden sm:inline">|</span>
            <span className="text-[#FF6B00] underline decoration-dotted decoration-1 underline-offset-4">{BUSINESS_INFO.reviewsCount} Active Reviews on Google Maps ↗</span>
          </a>
        </div>

        {/* Staggered Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((r, index) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group"
            >
              {/* Giant quote mark behind review card */}
              <div className="absolute top-6 right-8 text-orange-50/50 group-hover:text-orange-100/60 transition-colors pointer-events-none">
                <Quote size={40} className="fill-orange-50/20" />
              </div>

              <div>
                {/* Five star stars */}
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-[#FFC107] text-[#FFC107]" />
                  ))}
                  {r.rating < 5 && (
                    <Star size={14} className="text-gray-200" />
                  )}
                </div>

                {/* Review Text */}
                <p className="text-sm text-gray-600 font-sans leading-relaxed italic mb-8 relative z-10">
                  "{r.text}"
                </p>
              </div>

              {/* Reviewer Details row */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                <div className="flex items-center gap-3">
                  {/* Avatar wrapper */}
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-[#FF6B00] to-[#FFC107] text-white font-sans font-black text-sm flex items-center justify-center shadow-sm uppercase">
                    {r.avatar}
                  </div>
                  <div>
                    <h4 className="text-sm font-sans font-extrabold text-[#1A1A1A] flex items-center gap-1.5">
                      {r.name}
                      {r.verified && (
                        <CheckCircle2 size={13} className="text-emerald-500 fill-emerald-50" title="Verified Customer" />
                      )}
                    </h4>
                    <span className="text-[10px] font-mono text-gray-400">
                      {r.time} via Google Maps
                    </span>
                  </div>
                </div>

                {/* Rating badge */}
                <span className="text-xs font-mono font-bold text-gray-400 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                  {r.rating}.0★ Rating
                </span>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Google Maps CTAs */}
        <div className="text-center mt-12">
          <a
            href="https://maps.app.goo.gl/7dkTs2vw7Yhc8sTz6"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] hover:bg-[#FF6B00] text-xs font-sans font-bold text-white transition-all shadow-md hover:shadow-lg"
          >
            <span>See All Verified Reviews on our Google Profile</span>
            <span className="text-[#FFC107]">★</span>
          </a>
        </div>

      </div>
    </section>
  );
}
