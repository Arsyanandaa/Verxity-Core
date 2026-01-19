"use client";
import { motion, useSpring, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

// DATA STATISTIK
const stats = [
  { label: "Systems Deployed", value: 142, suffix: "+" },
  { label: "Uptime Guarantee", value: 99, suffix: "%" },
  { label: "Global Servers", value: 24, suffix: "" },
  { label: "Team Experts", value: 50, suffix: "+" },
];

// Komponen Angka yang Jalan Sendiri
function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const springValue = useSpring(0, {
    damping: 30,
    stiffness: 100,
    duration: 2 // Durasi animasi 2 detik
  });

  useEffect(() => {
    if (isInView) {
      springValue.set(value);
    }
  }, [isInView, value, springValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toLocaleString();
      }
    });
  }, [springValue]);

  return <span ref={ref} />;
}

export default function Stats() {
  return (
    <section className="py-20 bg-bg-main border-y border-gray-200 dark:border-white/5 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2 group cursor-default">
              {/* ANGKA BESAR */}
              <div className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-gray-500 transition-all duration-300 group-hover:from-emerald-600 group-hover:to-cyan-600 dark:group-hover:from-emerald-400 dark:group-hover:to-cyan-400">
                <Counter value={stat.value} />{stat.suffix}
              </div>
              
              {/* LABEL */}
              <p className="text-sm md:text-base font-medium text-slate-500 dark:text-gray-400 uppercase tracking-widest">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}