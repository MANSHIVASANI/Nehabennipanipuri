/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { Star, ArrowRight, Phone, MessageSquare, Award } from "lucide-react";
import { BUSINESS_INFO } from "../types";

// Import our professionally generated 3D floating pani puri asset
import heroPaniPuri from "../assets/images/hero_pani_puri_1783002638872.jpg";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax spring animations for mouse hover
  const springConfig = { damping: 25, stiffness: 120 };
  const parallaxX = useSpring(0, springConfig);
  const parallaxY = useSpring(0, springConfig);

  // Scroll animations
  const { scrollY } = useScroll();
  
  // As the user scrolls down, the pani puri rotates, scales up/down and shifts down/up cinematically
  const puriY = useTransform(scrollY, [0, 600], [0, 80]);
  const puriScale = useTransform(scrollY, [0, 600], [1, 0.8]);
  const puriRotate = useTransform(scrollY, [0, 600], [0, 60]);
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const textY = useTransform(scrollY, [0, 300], [0, -40]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      // Calculate mouse displacement from center (-0.5 to 0.5)
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      
      parallaxX.set(x * 45); // Max 45px movement
      parallaxY.set(y * 45);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [parallaxX, parallaxY]);

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center bg-[#FFF8F0] overflow-hidden pt-24 pb-12 px-6 md:px-12"
    >
      {/* Background radial gradient spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,193,7,0.12),transparent_60%)]" />
      
      {/* Animated premium background ambient light circles */}
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          x: [0, 10, 0],
          y: [0, -15, 0]
        }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-[#FF6B00]/4 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ 
          scale: [1, 1.15, 1],
          x: [0, -15, 0],
          y: [0, 10, 0]
        }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-[#A8E063]/6 blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Dramatic Copy and Call-to-actions */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="lg:col-span-6 flex flex-col items-start text-left order-2 lg:order-1"
        >
          {/* Subtle tag with green freshness dot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-orange-100 shadow-sm mb-6"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#A8E063] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-mono font-bold text-gray-700">
              Made Fresh. Served Hygienically.
            </span>
          </motion.div>

          {/* Epic Main Headline with Orange Accent */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-sans tracking-tight font-black text-[#1A1A1A] leading-[1.05] mb-6"
          >
            One Bite. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#FFC107] to-[#FF6B00] bg-size-200 animate-gradient">
              Infinite Flavours.
            </span>
          </motion.h1>

          {/* Subheading text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-700 font-sans max-w-xl leading-relaxed mb-4 font-medium"
          >
            Experience Jamnagar's Favourite Pani Puri.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="text-sm text-gray-500 font-sans max-w-lg leading-relaxed mb-8"
          >
            Freshly prepared every evening near Lakhota Lake with 100% certified RO purified water, custom spice blends, and unmatched crispy shells.
          </motion.p>

          {/* Cinematic Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10"
          >
            <a
              href="#menu"
              className="px-8 py-4 rounded-full bg-[#1A1A1A] text-white hover:bg-[#FF6B00] font-sans font-bold text-sm tracking-wide shadow-lg shadow-black/10 hover:shadow-[#FF6B00]/25 transition-all duration-300 flex items-center gap-2 group"
            >
              Explore Menu
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#find-us"
              className="px-8 py-4 rounded-full bg-white text-[#1A1A1A] border border-gray-200 hover:border-[#FF6B00] font-sans font-bold text-sm tracking-wide transition-all duration-300"
            >
              Visit Today
            </a>

            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, "")}`}
              className="px-5 py-4 rounded-full bg-white/60 hover:bg-orange-50 border border-orange-100 text-[#FF6B00] font-sans font-bold text-sm flex items-center gap-1.5 transition-all"
              title="Call Neha Ben"
            >
              <Phone size={15} />
              <span className="font-mono text-xs">Call Us</span>
            </a>
          </motion.div>

          {/* Premium Floating Google Rating Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex items-center gap-4 p-4 rounded-2xl bg-white/80 border border-orange-100/30 backdrop-blur-md shadow-sm"
          >
            <div className="w-10 h-10 rounded-full bg-[#FFC107]/10 flex items-center justify-center text-[#FFC107]">
              <Award size={20} className="fill-[#FFC107]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={14} className="fill-[#FFC107] text-[#FFC107]" />
                ))}
                <span className="text-sm font-bold text-[#1A1A1A] ml-1.5 font-sans">
                  {BUSINESS_INFO.googleRating} / 5
                </span>
              </div>
              <p className="text-xs text-gray-500 font-sans font-medium">
                Rated by <span className="font-bold text-gray-800">{BUSINESS_INFO.reviewsCount}</span> Happy Jamnagar Customers
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Interactive 3D Floating centerpiece */}
        <div className="lg:col-span-6 flex items-center justify-center relative order-1 lg:order-2 h-[450px] md:h-[550px] w-full">
          
          {/* Subtle rotating glow ring behind the Pani Puri */}
          <div className="absolute w-[320px] h-[320px] md:w-[420px] md:h-[420px] rounded-full border border-dashed border-[#FFC107]/20 animate-[spin_50s_linear_infinite]" />
          <div className="absolute w-[280px] h-[280px] md:w-[360px] md:h-[360px] rounded-full border border-[#FF6B00]/10 animate-[spin_30s_linear_infinite_reverse]" />

          {/* The Main 3D Floating Pani Puri Shell and water splash container */}
          <motion.div
            style={{ 
              x: parallaxX, 
              y: useTransform(scrollY, (val) => val * 0.15 + parallaxY.get()),
              scale: puriScale,
              rotate: puriRotate,
            }}
            className="relative z-10 w-[280px] h-[280px] md:w-[380px] md:h-[380px] cursor-grab active:cursor-grabbing group select-none"
          >
            {/* The Floating Image framed beautifully */}
            <motion.div
              animate={{
                y: [0, -18, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut"
              }}
              className="w-full h-full rounded-full overflow-hidden p-2 bg-gradient-to-tr from-[#FFC107]/20 via-[#FFF8F0] to-[#A8E063]/20 shadow-2xl relative"
            >
              {/* Outer light sheen highlight */}
              <div className="absolute inset-0 rounded-full border border-white/60 pointer-events-none z-10" />
              <img
                src={heroPaniPuri}
                alt="3D Floating crispy Pani Puri exploding with fresh spiced mint water splash, pomegranate seeds, and fresh mint leaves in premium commercial photography style"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full shadow-inner select-none transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>

            {/* Custom Interactive Click Target to trigger a local water splash effect */}
            <div className="absolute inset-0 rounded-full flex items-center justify-center">
              <span className="sr-only">Interactive Pani Puri</span>
            </div>
          </motion.div>

          {/* Floating Micro-ingredients (Pomegranates, Boondi, Mint leaves, and Water droplets) */}
          
          {/* Floating Ingredient: Red Pomegranate Seed (Top Right) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 1.5 + 40),
              y: useTransform(parallaxY, (v) => v * 1.5 - 130),
            }}
            animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/6 z-20 w-8 h-8 flex items-center justify-center pointer-events-none"
          >
            <div className="w-4.5 h-5 rounded-full bg-gradient-to-br from-rose-500 to-red-700 shadow-md shadow-rose-950/20 flex items-center justify-center text-[6px] text-white/55 font-black">
              ✦
            </div>
          </motion.div>

          {/* Floating Ingredient: Red Pomegranate Seed (Bottom Left) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 2 - 120),
              y: useTransform(parallaxY, (v) => v * 2 + 150),
            }}
            animate={{ y: [0, 10, 0], rotate: [0, -25, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-1/5 left-1/6 z-20 w-8 h-8 flex items-center justify-center pointer-events-none"
          >
            <div className="w-3.5 h-4 rounded-full bg-gradient-to-br from-rose-500 to-red-800 shadow-md shadow-rose-950/20 flex items-center justify-center text-[5px] text-white/30" />
          </motion.div>

          {/* Floating Ingredient: Fresh Mint Leaf (Top Left) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 1.8 - 140),
              y: useTransform(parallaxY, (v) => v * 1.8 - 70),
            }}
            animate={{ y: [0, -15, 0], rotate: [12, -12, 12] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.2 }}
            className="absolute top-1/3 left-1/10 z-20 w-10 h-10 flex items-center justify-center pointer-events-none"
          >
            {/* SVG Mint Leaf representation */}
            <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8 text-[#A8E063] drop-shadow-md">
              <path
                d="M12 2C12 2 15 7 15 11C15 15 12 18 12 18C12 18 9 15 9 11C9 7 12 2 12 2Z"
                fill="currentColor"
                opacity="0.85"
              />
              <path d="M12 2V18" stroke="#7cb342" strokeWidth="1" />
              <path d="M12 7Q13.5 8 14.5 9" stroke="#7cb342" strokeWidth="1" />
              <path d="M12 11Q10.5 12 9.5 13" stroke="#7cb342" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* Floating Ingredient: Fresh Mint Leaf (Bottom Right) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 1.6 + 130),
              y: useTransform(parallaxY, (v) => v * 1.6 + 90),
            }}
            animate={{ y: [0, 18, 0], rotate: [-8, 12, -8] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.8 }}
            className="absolute bottom-1/3 right-1/10 z-20 w-10 h-10 flex items-center justify-center pointer-events-none"
          >
            <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7 text-[#88CC43] drop-shadow-md">
              <path
                d="M12 2C12 2 16 6 16 10C16 14 12 17 12 17C12 17 8 14 8 10C8 6 12 2 12 2Z"
                fill="currentColor"
                opacity="0.9"
              />
              <path d="M12 2V17" stroke="#689f38" strokeWidth="1" />
            </svg>
          </motion.div>

          {/* Floating Crisp Water Droplet (Top Center) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 2.2 + 20),
              y: useTransform(parallaxY, (v) => v * 2.2 - 180),
            }}
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-1/10 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
          >
            <div className="w-2.5 h-3.5 rounded-t-full rounded-b-lg bg-[#A8E063]/30 border border-white/40 blur-xs shadow-inner" />
          </motion.div>

          {/* Floating Golden Boondi (Right Side) */}
          <motion.div
            style={{
              x: useTransform(parallaxX, (v) => v * 1.4 + 160),
              y: useTransform(parallaxY, (v) => v * 1.4 - 40),
            }}
            animate={{ y: [0, 14, 0], scale: [0.9, 1.1, 0.9] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut", delay: 0.4 }}
            className="absolute top-1/2 right-1/12 z-20 pointer-events-none"
          >
            <div className="w-3 h-3 rounded-full bg-gradient-to-tr from-[#FFC107] to-[#FF6B00] shadow-sm shadow-[#FF6B00]/40" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
