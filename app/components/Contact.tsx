"use client";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, Rocket } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-bg-dark relative overflow-hidden">
      
     {/* --- ANIMASI ROCKET LAUNCHER (FIXED V2) --- */}
      <motion.div
        // UBAH DISINI: Start x: 0 biar ada di dalam area section (biar kedetect trigger-nya)
        initial={{ x: 0, y: 50, opacity: 0, scale: 0.5 }}
        whileInView={{ 
          x: "90vw",   // Terbang sampai ujung kanan layar
          y: -500,     // Terbang ke atas
          opacity: [0, 1, 1, 0], // Muncul pelan -> Jelas -> Hilang
          scale: 1.5 
        }}
        transition={{ 
          duration: 2, 
          ease: "easeInOut",
          delay: 0.1 // Delay dikit aja
        }}
        // Trigger saat 10% section terlihat (biar lebih cepet muncul)
        viewport={{ once: false, amount: 0.1 }} 
        className="absolute bottom-10 left-0 z-50 pointer-events-none" 
      >
        <div className="relative">
          <Rocket size={80} className="text-primary rotate-45 drop-shadow-[0_0_35px_#10B981]" />
          <div className="absolute top-full left-0 w-6 h-24 bg-gradient-to-t from-transparent via-primary to-white blur-lg -rotate-45 origin-top-left -translate-y-4 translate-x-4 opacity-80" />
        </div>
      </motion.div>
      {/* ------------------------------- */}
      
      {/* Dekorasi Background Halus */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Us</h2>
          <p className="text-text-gray">Get in touch for a free consultation.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
          
          {/* KOLOM KIRI: Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            {/* Card 1: Email */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-bg-card p-6 rounded-2xl border border-white/5 flex items-start gap-4 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Email Us</h3>
                <p className="text-text-gray text-sm break-all">admin@jagadciptadigital.com</p>
              </div>
            </motion.div>

            {/* Card 2: Location */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-bg-card p-6 rounded-2xl border border-white/5 flex items-start gap-4 hover:border-primary/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-primary shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-white text-lg mb-1">Our Hub</h3>
                <p className="text-text-gray text-sm">Malang, Indonesia</p>
              </div>
            </motion.div>
          </div>

          {/* KOLOM KANAN: Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-bg-card p-8 rounded-2xl border border-white/5"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white">Email</label>
                  <input 
                    type="email" 
                    placeholder="john@company.com"
                    className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Company / Institution (Optional)</label>
                <input 
                  type="text" 
                  placeholder="Your Company or Institution"
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-gray-600 resize-none"
                />
              </div>

              <button className="w-full bg-primary text-bg-dark font-bold py-4 rounded-xl hover:bg-primary-glow hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all flex items-center justify-center gap-2 group">
                <Send size={18} className="group-hover:translate-x-1 transition-transform" /> Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}