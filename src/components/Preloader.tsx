/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PRELOADER_QUOTES } from "../types";

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    // Progress counter animation
    const duration = 2400; // ms
    const intervalTime = 30; // ms
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return Math.min(prev + step, 100);
      });
    }, intervalTime);

    // Rotate quotes
    const quoteTimer = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % PRELOADER_QUOTES.length);
    }, 600);

    // Complete loader after a slight delay at 100%
    const completeTimer = setTimeout(() => {
      onComplete();
    }, duration + 400);

    return () => {
      clearInterval(timer);
      clearInterval(quoteTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      id="preloader"
      initial={{ opacity: 1 }}
      exit={{ 
        y: "-100%",
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1A1A1A] text-[#FFF8F0]"
    >
      {/* Decorative premium floating glowing ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#FF6B00]/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#A8E063]/10 blur-3xl" />

      <div className="relative flex flex-col items-center z-10 max-w-md px-6 text-center">
        {/* Animated swirling pani puri circle symbol */}
        <div className="relative w-24 h-24 mb-10 flex items-center justify-center">
          {/* Swirling Mint Green Aura */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-r border-[#A8E063] opacity-60"
          />
          {/* Swirling Spicy Orange Aura */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="absolute inset-2 rounded-full border-b-2 border-l border-[#FF6B00]"
          />
          {/* Center Golden core representing crispy Puri shell */}
          <motion.div
            animate={{ scale: [0.95, 1.05, 0.95] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FFC107] to-[#FF6B00] shadow-lg shadow-[#FF6B00]/25 flex items-center justify-center text-xs font-bold text-black"
          >
            N
          </motion.div>
        </div>

        {/* Brand Name */}
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-sans tracking-tight font-semibold text-[#FFF8F0]"
        >
          Neha Ben ni Pani Puri
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="text-xs uppercase tracking-widest font-mono text-[#FFC107] mt-1 mb-6"
        >
          Flavours Pani Puri
        </motion.p>

        {/* Dynamic Preloader Quote Carousel */}
        <div className="h-8 flex items-center justify-center overflow-hidden mb-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.9, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="text-lg italic font-sans text-gray-300 font-medium"
            >
              "{PRELOADER_QUOTES[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>

        {/* numerical progress indicator in large elegant fonts */}
        <div className="flex flex-col items-center">
          <span className="text-5xl font-sans tracking-tight font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFC107] via-[#FF6B00] to-[#A8E063]">
            {Math.round(progress)}%
          </span>
          <div className="w-48 h-[1px] bg-white/10 mt-4 rounded-full overflow-hidden relative">
            <motion.div
              style={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-[#FF6B00] to-[#A8E063]"
            />
          </div>
          <span className="text-[10px] font-mono uppercase tracking-widest text-gray-500 mt-2">
            Preparing Fresh Flavours
          </span>
        </div>
      </div>
    </motion.div>
  );
}
