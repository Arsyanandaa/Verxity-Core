"use client";
import { motion } from "framer-motion";

const works = [
  { title: "ZeBeyond Redesign", cat: "Web Design", color: "bg-emerald-900" },
  { title: "Fintech Dashboard", cat: "SaaS Product", color: "bg-slate-800" },
  { title: "Crypto Exchange", cat: "Web3", color: "bg-gray-900" },
];

export default function Projects() {
  return (
    <section id="portfolio" className="py-24 bg-bg-dark">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Selected Works</h2>
            <p className="text-text-gray">Projects that define our quality.</p>
          </div>
          <button className="hidden md:block text-primary hover:text-white transition-colors font-medium">View All Works &rarr;</button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className={`h-64 ${work.color} rounded-2xl mb-6 relative overflow-hidden border border-white/5 group-hover:border-primary/50 transition-all`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                {/* Placeholder Animasi */}
                <div className="absolute inset-0 flex items-center justify-center text-white/10 text-4xl font-bold group-hover:text-primary/20 transition-colors">
                    VERXITY
                </div>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{work.title}</h3>
              <p className="text-sm text-text-gray">{work.cat}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}