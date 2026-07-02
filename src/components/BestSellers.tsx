/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Utensils, Heart, ArrowUpRight, MessageSquare } from "lucide-react";
import { MENU_ITEMS, BUSINESS_INFO, MenuItem } from "../types";

// Import our professionally generated assets
import imgPaniPuri from "../assets/images/hero_pani_puri_1783002638872.jpg";
import imgDahiPuri from "../assets/images/dahi_puri_1783002654852.jpg";
import imgSevPuri from "../assets/images/sev_puri_1783002669322.jpg";

export default function BestSellers() {
  const [filter, setFilter] = useState<'all' | 'puri' | 'hot'>('all');
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  // Map image identifier to actual file or premium Unsplash fallbacks
  const getImageSource = (imgId: string) => {
    switch (imgId) {
      case "hero_pani_puri":
        return imgPaniPuri;
      case "dahi_puri":
        return imgDahiPuri;
      case "sev_puri":
        return imgSevPuri;
      case "basket_puri":
        return "https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=800"; // Beautiful Indian chaat close-up
      case "cheese_sandwich":
        return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"; // Rich melting grilled cheese
      case "pizza":
        return "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"; // Hot baked pizza
      default:
        return "https://picsum.photos/seed/food/600/400";
    }
  };

  const categories = [
    { label: "All Masterpieces", value: "all" as const },
    { label: "Crispy Puris & Chaat", value: "puri" as const },
    { label: "Hot Grilled & Baked", value: "hot" as const },
  ];

  // Filter logic
  const filteredItems = MENU_ITEMS.filter((item) => {
    if (filter === "all") return true;
    if (filter === "puri") return item.category === "puri";
    if (filter === "hot") return item.category === "sandwich" || item.category === "pizza";
    return true;
  });

  return (
    <section id="menu" className="py-24 bg-[#FFF8F0] relative overflow-hidden border-t border-orange-50">
      
      {/* Decorative abstract grids and shapes */}
      <div className="absolute top-1/3 left-5 w-48 h-48 rounded-full bg-[#FFC107]/5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-5 w-72 h-72 rounded-full bg-[#FF6B00]/4 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="text-left max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/60 border border-orange-200/40 text-xs font-semibold text-[#FF6B00] mb-4"
            >
              <Utensils size={12} />
              <span className="font-mono uppercase tracking-widest font-bold">The Live Menu</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl font-sans tracking-tight font-black text-[#1A1A1A] mb-4">
              Best Sellers.
            </h2>
            
            <p className="text-sm text-gray-500 font-sans leading-relaxed">
              Every single plate is prepared live at our counter moments before consumption. No stale masalas. No premixed fillings. Pure fresh explosion in every bite.
            </p>
          </div>

          {/* Elegant Minimal Category Filter Tabs */}
          <div className="flex flex-wrap gap-2.5 bg-white/60 p-1.5 rounded-full border border-orange-100/60 backdrop-blur-md self-start">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-sans font-bold tracking-wide transition-all duration-300 ${
                  filter === cat.value
                    ? "bg-[#1A1A1A] text-white shadow-md shadow-black/15"
                    : "text-gray-600 hover:text-[#FF6B00] hover:bg-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Tilting Bento Grid Menu Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              const isHovered = hoveredCard === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  onMouseEnter={() => setHoveredCard(item.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative rounded-3xl bg-white border border-gray-100 overflow-hidden flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-500 cursor-pointer h-[500px]"
                >
                  {/* Card top half: Huge culinary imagery with badge overlay */}
                  <div className="relative h-[250px] overflow-hidden bg-orange-50/50">
                    <img
                      src={getImageSource(item.image)}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Gradient bottom shading to blend text */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                    {/* Visual Overlays: Glow, floating sparkles on hover */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#FF6B00]/10 via-transparent to-[#A8E063]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    {/* Left overlay badge (e.g. Must Try, Chef Special) */}
                    {item.badge && (
                      <div className="absolute top-4 left-4 bg-gradient-to-r from-[#FF6B00] to-[#FFC107] text-white text-[10px] uppercase font-mono tracking-widest font-extrabold px-3 py-1 rounded-full shadow-md shadow-orange-600/10 animate-pulse">
                        {item.badge}
                      </div>
                    )}

                    {/* Elegant floating price tag (Right Side) */}
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md text-[#1A1A1A] text-sm font-sans font-black px-3.5 py-1.5 rounded-full border border-orange-100/30 flex items-center gap-0.5 shadow-sm">
                      <span className="text-[10px] text-[#FF6B00] font-bold">₹</span>
                      <span className="font-mono">{item.price}</span>
                    </div>

                    {/* Hover detail info (e.g. tags list overlaying bottom of image) */}
                    <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="text-[9px] font-sans font-bold bg-black/60 backdrop-blur-xs text-[#FFF8F0] px-2.5 py-1 rounded-full border border-white/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card bottom half: Titles & descriptive copy */}
                  <div className="p-6 flex flex-col justify-between flex-1 bg-white relative z-10">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-sans font-black text-[#1A1A1A] group-hover:text-[#FF6B00] transition-colors">
                          {item.name}
                        </h3>
                        <Heart size={16} className="text-gray-300 hover:text-red-500 hover:fill-red-500 transition-all" />
                      </div>
                      
                      <p className="text-xs text-gray-500 font-sans leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>

                    {/* Interactive Order Action Strip */}
                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-4">
                      <span className="text-[10px] font-mono text-[#A8E063] uppercase tracking-widest font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#A8E063] inline-block" />
                        Fresh Live Prep
                      </span>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>



      </div>
    </section>
  );
}
