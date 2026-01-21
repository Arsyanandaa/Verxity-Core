"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion"; // Tambah AnimatePresence
import { useRouter, usePathname } from "next/navigation";
import { Menu, X } from "lucide-react"; // Import icon Menu & Close

// --- KOMPONEN LOGO "QUANTUM CORE" (TETAP SAMA) ---
const LogoVC = () => {
  const gridVariants = {
    rest: { gap: "4px", rotate: 0 },
    hover: { 
      gap: "8px", 
      rotate: 90, 
      transition: { duration: 0.4, ease: "backOut" } 
    }
  };

  const squareVariants = {
    rest: { borderRadius: "2px", scale: 1 },
    hover: { 
      borderRadius: "50%", 
      scale: 0.8,
      transition: { duration: 0.3 } 
    }
  };

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="relative w-10 h-10 flex items-center justify-center cursor-pointer"
    >
      <motion.div
        variants={gridVariants}
        className="flex flex-wrap w-6 h-6 justify-center items-center content-center"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}
      >
        <motion.div variants={squareVariants} className="w-2.5 h-2.5 bg-black" />
        <motion.div variants={squareVariants} className="w-2.5 h-2.5 bg-black" />
        <motion.div variants={squareVariants} className="w-2.5 h-2.5 bg-black" />
        <motion.div variants={squareVariants} className="w-2.5 h-2.5 bg-black" />
      </motion.div>
    </motion.div>
  );
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false); // State untuk Mobile Menu
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigation = (id: string) => {
    // Tutup menu mobile jika diklik
    setIsOpen(false);

    if (pathname !== "/") {
      router.push(`/${id === "top" ? "" : "#" + id}`);
      return;
    }
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { name: "Beranda", id: "top" },
    { name: "Tentang", id: "about" },
    { name: "Layanan", id: "services" },
    { name: "Portofolio", id: "portfolio" },
    { name: "Testimonial", id: "testimonials" },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex flex-col items-center px-4">
      
      {/* --- NAVBAR UTAMA --- */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`
          flex items-center justify-between px-4 py-2 md:px-6 md:py-3
          bg-white/80 backdrop-blur-md border border-gray-200 rounded-full shadow-sm
          w-full max-w-5xl transition-all duration-300 relative z-50
          ${scrolled ? "shadow-md bg-white/95" : ""}
        `}
      >
        {/* LOGO AREA */}
        <div 
          onClick={() => handleNavigation("top")}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <LogoVC />
          <span className="font-bold text-lg tracking-tight text-black group-hover:opacity-80 transition-opacity">
            Vexity<span className="font-normal">Core</span>
          </span>
        </div>

        {/* MENU TENGAH (DESKTOP ONLY) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => handleNavigation(link.id)}
              className="relative group text-sm font-medium text-gray-600 hover:text-black transition-colors py-1"
            >
              {link.name}
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-black transition-all duration-300 ease-out group-hover:w-full" />
            </button>
          ))}
        </div>

        {/* TOMBOL KONTAK (DESKTOP ONLY) */}
        <div className="hidden md:block">
            <button 
              onClick={() => handleNavigation("contact")}
              className="px-5 py-2 text-sm font-bold text-black bg-white border border-gray-200 rounded-full hover:bg-black hover:text-white transition-all duration-300"
            >
              Kontak
            </button>
        </div>

        {/* --- HAMBURGER BUTTON (MOBILE ONLY) --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-black hover:bg-gray-100 rounded-full transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>


      {/* --- MOBILE MENU DROPDOWN --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full max-w-[95%] md:hidden bg-white/90 backdrop-blur-xl border border-gray-200 rounded-3xl shadow-xl overflow-hidden p-4 flex flex-col gap-2"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.id)}
                className="w-full text-left px-4 py-3 text-gray-700 font-medium hover:bg-black/5 rounded-xl transition-colors"
              >
                {link.name}
              </button>
            ))}
            
            {/* Mobile Contact Button */}
            <div className="h-px bg-gray-200 my-1 mx-2" />
            <button 
              onClick={() => handleNavigation("contact")}
              className="w-full bg-black text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
            >
              Hubungi Kami
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}