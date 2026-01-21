"use client";
import { Instagram, Linkedin, Github, Phone, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* --- BAGIAN ATAS (Main Content) --- */}
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          
          {/* Kolom 1: Branding & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter">
              Vexity<span className="text-white">Core</span>
            </h2>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Membangun infrastruktur digital riset yang presisi, aman, dan siap untuk masa depan.
            </p>
          </div>

          {/* Kolom 2: Navigasi */}
          <div>
            <h3 className="font-bold text-lg mb-6">Menu</h3>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Layanan</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portofolio</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Kontak</a></li>
            </ul>
          </div>

          {/* Kolom 3: Info Kontak */}
          <div>
            <h3 className="font-bold text-lg mb-6">Hubungi Kami</h3>
            <ul className="space-y-4 text-gray-400">
              <li>Malang, Jawa Timur</li>
              <li>admin@jagadciptadigital.com</li>
              <li>+62 812-3456-7890</li>
            </ul>
          </div>
        </div>

        {/* --- GARIS PEMBATAS --- */}
        <div className="w-full h-px bg-white/10 mb-8" />

        {/* --- BAGIAN BAWAH (Copyright & Socials) --- */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright Text */}
          <p className="text-gray-500 text-sm">
            © {currentYear} Verxity Core. All rights reserved.
          </p>

          {/* SOCIAL MEDIA BUTTONS (Pojok Kanan) */}
          <div className="flex items-center gap-4">
            
            {/* Instagram */}
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>

            {/* LinkedIn */}
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#0077b5] hover:border-[#0077b5] hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            {/* WhatsApp */}
            <a 
              href="https://wa.me/6281234567890" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#25D366] hover:border-[#25D366] hover:scale-110 transition-all duration-300"
              aria-label="WhatsApp"
            >
              <Phone size={18} />
            </a>

            {/* GitHub */}
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black hover:scale-110 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

          </div>
        </div>

      </div>
    </footer>
  );
}