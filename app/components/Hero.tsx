"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const breathingAnimation = {
  scale: [1, 1.01, 1],
  opacity: [0.95, 1, 0.95],
  transition: {
    duration: 3,
    ease: "easeInOut",
    repeat: Infinity,
  },
};

export default function Hero() {
  return (
    // UBAH: Hapus bg-white, paksa bg-[#020617] permanen
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]">
      
      {/* BACKGROUND DECORATION */}
      {/* Grid Pattern: Paksa style Dark Mode (transparan tipis) */}
      <div className="absolute inset-0 z-0 opacity-[0.2]"
        style={{
            backgroundImage: `linear-gradient(to right, #80808012 1px, transparent 1px),
                              linear-gradient(to bottom, #80808012 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
        }}
      />

      {/* Gradient Spotlight */}
      <div className="absolute top-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/40 via-[#020617] to-[#020617] -z-10" />
      
      {/* Orbs - Paksa Warna Hijau/Neon */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10" />

      {/* CONTENT */}
      <div className="container mx-auto px-6 text-center z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Label Kecil - Paksa Style Dark */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-emerald-400 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            The Future of Digital Engineering
          </div>
          
          {/* Judul Utama - Paksa Text White */}
          <motion.h1 
            animate={breathingAnimation}
            className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight leading-tight origin-center"
          >
            Use <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 font-extrabold">Verxity Core</span> in <br />
            Next-Gen Engineering
          </motion.h1>

          {/* Subtitle - Paksa Text Abu Terang */}
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
            From concept exploration to component specification. 
            We build the digital infrastructure that powers your growth.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-emerald-500 text-black px-8 py-4 rounded-lg font-bold hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-2">
              Request a Quote <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 rounded-lg font-bold text-white border border-white/10 hover:bg-white/5 transition-all">
              View Case Studies
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}