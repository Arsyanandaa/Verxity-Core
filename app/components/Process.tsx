"use client";
import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket } from "lucide-react";

const steps = [
  { icon: Search, title: "Discovery", desc: "We analyze your goals and market needs." },
  { icon: PenTool, title: "Design", desc: "Crafting modern, user-centric interfaces." },
  { icon: Code, title: "Development", desc: "Building robust & scalable code." },
  { icon: Rocket, title: "Launch", desc: "Deploying your product to the world." },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-bg-dark relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Process</h2>
          <p className="text-text-gray">How we bring your vision to life.</p>
        </motion.div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, type: "spring" }}
              viewport={{ once: true }}
              className="relative p-6 bg-bg-card border border-white/5 rounded-2xl hover:border-primary/50 transition-colors group"
            >
              {/* Connector Line (Desktop Only) */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-white/10" />
              )}
              
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <step.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-sm text-text-gray">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}