/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Phone, MapPin, Award } from "lucide-react";
import { BUSINESS_INFO } from "../types";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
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
    <>
      <motion.header
        id="navbar"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-4 bg-[#FFF8F0]/80 backdrop-blur-md border-b border-gray-200/20 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <a href="#home" className="flex flex-col select-none group">
            <span className="text-xl md:text-2xl font-sans tracking-tight font-black text-[#1A1A1A] flex items-center gap-1.5 leading-none">
              <span className="text-[#FF6B00]">Neha Ben</span> ni
            </span>
            <span className="text-[10px] md:text-xs font-mono uppercase tracking-widest text-[#FFC107] font-semibold leading-none mt-1 group-hover:text-[#FF6B00] transition-colors">
              {BUSINESS_INFO.subName}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-[#1A1A1A] hover:text-[#FF6B00] transition-colors duration-200 py-1.5 group font-sans"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#FF6B00] to-[#FFC107] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-4">
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 text-sm font-medium text-[#1A1A1A] hover:text-[#FF6B00] transition-colors bg-white/50 border border-gray-200/40 px-4 py-2 rounded-full backdrop-blur-sm shadow-sm"
            >
              <Phone size={14} className="text-[#FFC107]" />
              <span className="font-mono text-xs">{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href="#find-us"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFC107] text-white font-sans text-sm font-semibold shadow-md shadow-[#FF6B00]/20 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              Visit Today
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-3">
            <a
              href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, "")}`}
              className="sm:hidden p-2.5 rounded-full bg-white/60 border border-gray-200/40 text-[#1A1A1A]"
              title="Call Us"
            >
              <Phone size={16} className="text-[#FF6B00]" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full bg-white/60 border border-gray-200/40 text-[#1A1A1A]"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Overlay & Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark background overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-30 bg-black backdrop-blur-xs lg:hidden"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-40 w-full max-w-sm bg-[#FFF8F0] shadow-2xl p-8 flex flex-col justify-between lg:hidden border-l border-orange-100"
            >
              <div>
                <div className="flex items-center justify-between pb-8 border-b border-gray-200/30">
                  <div className="flex flex-col">
                    <span className="text-xl font-sans tracking-tight font-black text-[#1A1A1A]">
                      <span className="text-[#FF6B00]">Neha Ben</span> ni
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#FFC107] font-semibold mt-0.5">
                      {BUSINESS_INFO.subName}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2.5 rounded-full bg-white/80 border border-gray-200/40 text-[#1A1A1A]"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Mobile Navigation Links list */}
                <nav className="flex flex-col gap-5 py-10">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="text-lg font-sans font-semibold text-[#1A1A1A] hover:text-[#FF6B00] transition-colors py-1 flex items-center justify-between border-b border-gray-100/50 group"
                    >
                      <span>{item.label}</span>
                      <span className="w-2 h-2 rounded-full bg-[#FF6B00] scale-0 group-hover:scale-100 transition-all duration-200" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              {/* Drawer footer details */}
              <div className="flex flex-col gap-6 pt-6 border-t border-gray-200/30">
                <div className="flex flex-col gap-3 text-xs text-gray-600 font-sans">
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#FF6B00] shrink-0" />
                    <span>{BUSINESS_INFO.shortLocation}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-[#FFC107] shrink-0" />
                    <span className="font-mono">{BUSINESS_INFO.phone}</span>
                  </div>
                </div>

                <a
                  href="#find-us"
                  onClick={() => setIsOpen(false)}
                  className="w-full py-3.5 text-center rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FFC107] text-white font-sans font-semibold shadow-md shadow-[#FF6B00]/20 text-sm"
                >
                  Visit Neha Ben's Today
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
