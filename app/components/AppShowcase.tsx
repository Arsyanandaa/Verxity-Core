"use client";
import { useState, useRef } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Wifi, Battery, Signal, BarChart3, ShieldCheck, Globe } from "lucide-react";

// DATA KONTEN
const features = [
  {
    id: 1,
    title: "Real-time Monitoring",
    desc: "Track your system performance instantly with our low-latency dashboard infrastructure.",
    screenColorClass: "bg-emerald-900",
    screenContent: "📈 System Healthy",
    icon: BarChart3,
    accentColor: "text-emerald-400"
  },
  {
    id: 2,
    title: "Secure Encryption",
    desc: "End-to-end encryption ensures your corporate data remains exclusively yours.",
    screenColorClass: "bg-indigo-950",
    screenContent: "🔒 Encrypted",
    icon: ShieldCheck,
    accentColor: "text-indigo-400"
  },
  {
    id: 3,
    title: "Global Scalability",
    desc: "Deploy seamlessly across regions with our automated cloud orchestration tools.",
    screenColorClass: "bg-slate-900",
    screenContent: "🌍 Global Active",
    icon: Globe,
    accentColor: "text-slate-300"
  },
];

export default function AppShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardLength = features.length;
    const index = Math.min(
      Math.floor(latest * cardLength),
      cardLength - 1
    );
    setActiveCard(index);
  });

  const scrollToFeature = (index: number) => {
    const element = document.getElementById(`feature-${index}`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <section ref={containerRef} className="relative bg-[#020617] text-white transition-colors duration-300 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row">
          
          {/* --- KOLOM KIRI (TEKS) --- */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }} // Posisi HILANG (Kiri)
            whileInView={{ opacity: 1, x: 0 }} // Posisi MUNCUL (Tengah)
            transition={{ 
              duration: 0.6,
              ease: "easeOut"
            }}
            // margin: "-20%" artinya: Animasi hilang akan jalan SEBELUM elemen benar-benar keluar layar (lebih responsif)
            viewport={{ once: false, margin: "-20%" }} 
            className="w-full lg:w-1/2 py-20 pb-40"
          >
            <div className="mb-20">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Into The <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                  Future
                </span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md">
                Experience the next generation of digital control. <br/>
                <span className="text-emerald-500 text-sm font-bold animate-pulse">
                  Click on the features below to try 👇
                </span>
              </p>
            </div>

            <div className="space-y-32">
              {features.map((feature, index) => (
                <div 
                  key={feature.id}
                  id={`feature-${index}`}
                  onClick={() => scrollToFeature(index)}
                  className={`relative z-30 w-fit transition-all duration-500 cursor-pointer group ${
                    index === activeCard ? "opacity-100 scale-100" : "opacity-30 scale-95 hover:opacity-60"
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-xl bg-white/5 text-emerald-400 group-hover:bg-emerald-500/20 transition-colors duration-300`}>
                      <feature.icon size={32} />
                    </div>
                    <h3 className="text-3xl font-bold group-hover:text-emerald-400 transition-colors">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-xl text-gray-400 leading-relaxed max-w-md border-l-2 border-white/10 pl-6 group-hover:border-emerald-500/50 transition-colors">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* --- KOLOM KANAN (HP STICKY) --- */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }} // Posisi HILANG (Kanan)
            whileInView={{ opacity: 1, x: 0 }} // Posisi MUNCUL (Tengah)
            transition={{ 
              duration: 0.6,
              ease: "easeOut",
              delay: 0.1
            }}
            // margin: "-100px" biar pas scroll lewat bawah dia langsung minggir
            viewport={{ once: false, margin: "-100px" }} 
            className="w-full lg:w-1/2 hidden lg:flex justify-center items-start sticky top-0 h-screen pt-20"
          >
            
            {/* Body HP */}
            <div className="relative w-[320px] h-[650px] bg-black border-[8px] border-gray-800 rounded-[50px] shadow-[0_0_50px_rgba(16,185,129,0.2)] overflow-hidden">
              
              {/* Dynamic Island */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-30 flex justify-center items-center gap-2">
                <div className="w-16 h-4 bg-gray-900 rounded-full flex items-center justify-center px-2">
                   <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"/>
                </div>
              </div>

              {/* Status Bar */}
              <div className="absolute top-2 w-full px-6 flex justify-between text-xs text-white z-20 font-medium">
                <span>9:41</span>
                <div className="flex gap-1">
                  <Signal size={12} />
                  <Wifi size={12} />
                  <Battery size={12} />
                </div>
              </div>

              {/* LAYAR HP */}
              <div className="relative w-full h-full bg-gray-950">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: index === activeCard ? 1 : 0,
                      scale: index === activeCard ? 1 : 0.9 
                    }}
                    transition={{ duration: 0.4 }}
                    className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 ${feature.screenColorClass}`}
                  >
                    <div className="w-24 h-24 bg-white/10 rounded-3xl mb-8 backdrop-blur-md flex items-center justify-center shadow-2xl ring-1 ring-white/20">
                      <feature.icon size={48} className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
                    </div>
                    
                    <h4 className="text-2xl font-bold text-white text-center mb-2 tracking-wide">
                      {feature.screenContent}
                    </h4>
                    <p className="text-white/60 text-sm text-center mb-8">Verxity OS v2.0</p>

                    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: index === activeCard ? "100%" : "0%" }}
                        transition={{ duration: 1.5, ease: "circOut" }}
                        className="h-full bg-emerald-500 shadow-[0_0_10px_#10B981]" 
                      />
                    </div>
                    <div className="w-full space-y-3">
                        <div className="h-12 bg-white/5 rounded-xl w-full border border-white/5" />
                        <div className="h-12 bg-white/5 rounded-xl w-full border border-white/5" />
                    </div>

                  </motion.div>
                ))}
              </div>

              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full z-20" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}