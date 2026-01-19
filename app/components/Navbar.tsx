"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 20 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
          ? "bg-white dark:bg-bg-dark/80 backdrop-blur-md border-gray-200 dark:border-white/10 py-4 shadow-sm" 
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        
        {/* LOGO: Hitam (Light) & Putih (Dark) */}
        <div className="text-2xl font-bold tracking-tighter text-slate-900 dark:text-white transition-colors duration-300">
          Verxity<span className="text-emerald-600 dark:text-primary">Core</span>
        </div>

        {/* MENU LINK: Hitam (Light) & Abu (Dark) */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-900 dark:text-gray-300">
          <button onClick={() => scrollTo('services')} className="hover:text-emerald-600 dark:hover:text-primary transition-colors">Services</button>
          <button onClick={() => scrollTo('process')} className="hover:text-emerald-600 dark:hover:text-primary transition-colors">Process</button>
          <button onClick={() => scrollTo('portfolio')} className="hover:text-emerald-600 dark:hover:text-primary transition-colors">Portfolio</button>
          
          <ThemeToggle />
        </div>

        {/* CTA BUTTON: Hitam (Light) & Hijau (Dark) */}
        {/* Logic: bg-black text-white (Light Mode) | dark:bg-primary dark:text-black (Dark Mode) */}
        <button 
          onClick={() => scrollTo('contact')} 
          className="bg-black text-white dark:bg-primary dark:text-bg-dark px-6 py-2 rounded-full font-bold hover:bg-gray-800 dark:hover:bg-primary-glow hover:shadow-lg transition-all"
        >
          Contact Us
        </button>
      </div>
    </motion.nav>
  );
}