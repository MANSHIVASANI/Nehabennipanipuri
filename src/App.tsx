/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";

// Import all premium layout sections
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import SignatureFlavours from "./components/SignatureFlavours";
import BestSellers from "./components/BestSellers";
import Hygiene from "./components/Hygiene";
import Reviews from "./components/Reviews";
import Gallery from "./components/Gallery";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  // Scroll Progress logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <>
      {/* 1. Global Page Preloader Splash */}
      <AnimatePresence mode="wait">
        {loading && (
          <Preloader onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Structure */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen bg-[#FFF8F0] font-sans text-[#1A1A1A] selection:bg-[#FF6B00] selection:text-white"
        >
          {/* 2. Scroll Progress Indicator Bar */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#FF6B00] via-[#FFC107] to-[#A8E063] origin-left z-50 shadow-sm"
          />

          {/* 3. Subtle Luxury Paper Noise Texture Layer */}
          <div className="noise-overlay" />

          {/* 5. Header / Navbar */}
          <Navbar />

          {/* 6. Section Compositions */}
          <main>
            {/* Hero Splash Block */}
            <Hero />

            {/* Behind the Craft Timeline */}
            <Story />

            {/* Signature Cold-Pressed Fluid Wave Cards */}
            <SignatureFlavours />

            {/* 3D Bento Grid Menu and Best Sellers */}
            <BestSellers />

            {/* Laboratorial Hygiene and Purity certifications */}
            <Hygiene />

            {/* Google Reviews and social proof cards */}
            <Reviews />

            {/* Visual Mosaic Zoom Gallery */}
            <Gallery />

            {/* Illustrated lake map, timetables and direction routes */}
            <Location />
          </main>

          {/* 7. Footer section */}
          <Footer />

        </motion.div>
      )}
    </>
  );
}
