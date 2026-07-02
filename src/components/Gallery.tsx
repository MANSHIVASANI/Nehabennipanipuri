/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Eye, X } from "lucide-react";

// Import our professionally generated high-res image assets
import imgPaniPuri from "../assets/images/hero_pani_puri_1783002638872.jpg";
import imgDahiPuri from "../assets/images/dahi_puri_1783002654852.jpg";
import imgSevPuri from "../assets/images/sev_puri_1783002669322.jpg";
import imgIngredients from "../assets/images/fresh_ingredients_1783002684770.jpg";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    {
      src: imgPaniPuri,
      title: "Signature Crispy Pani Puri",
      category: "Signature",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      src: imgDahiPuri,
      title: "Royal Creamy Dahi Puri",
      category: "Bestseller",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
      title: "Triple Cheese Grilled Sandwich",
      category: "Sandwich",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      src: imgIngredients,
      title: "Fresh Mint & Organic Herbs",
      category: "Ingredients",
      span: "md:col-span-1 md:row-span-2",
    },
    {
      src: imgSevPuri,
      title: "Crispy Mumbai Sev Puri Platter",
      category: "Chaat",
      span: "md:col-span-1 md:row-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
      title: "Lakhota Special Pizza",
      category: "Pizza",
      span: "md:col-span-1 md:row-span-1",
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      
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
            <span className="font-mono uppercase tracking-widest font-bold">Visual Feast</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-6">
            Fresh. Colourful. Irresistible.
          </h2>
          
          <p className="text-gray-500 font-sans leading-relaxed">
            Every dish is prepared to look as amazing as it tastes. Browse through our premium live presentation gallery from Jamnagar.
          </p>
        </div>

        {/* Pinterest-Style Bento Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedImage(item.src)}
              className={`group relative rounded-3xl overflow-hidden cursor-zoom-in bg-orange-50/20 border border-gray-100/50 shadow-2xs hover:shadow-lg transition-all duration-500 ${item.span}`}
            >
              {/* Image with zoom transition */}
              <img
                src={item.src}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              {/* Black elegant gradient shading overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-40 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              {/* Eye zoom icon in center on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-md">
                  <Eye size={18} />
                </div>
              </div>

              {/* Glassmorphic title label at bottom */}
              <div className="absolute bottom-6 left-6 right-6 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
                <div className="bg-white/80 backdrop-blur-md border border-white/20 px-4 py-3 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <span className="text-[9px] font-mono uppercase tracking-widest text-[#FF6B00] font-bold">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-sans font-extrabold text-[#1A1A1A]">
                      {item.title}
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">View</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal overlay when an image is clicked */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xs flex items-center justify-center p-4"
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all"
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            {/* Expanded Image */}
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="max-w-4xl max-h-[80vh] rounded-3xl overflow-hidden border border-white/10 bg-black"
            >
              <img
                src={selectedImage}
                alt="Expanded culinary gallery view of Neha Ben ni Pani Puri"
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[80vh] object-contain rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
