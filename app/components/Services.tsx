"use client";
import { motion } from "framer-motion";
import { 
  Code, Cloud, Layout, Rocket, 
  Smartphone, ShieldCheck, Database, BarChart3 
} from "lucide-react";

// Daftar layanan diperbanyak jadi 8 item
const services = [
  { icon: Layout, title: "Web Development", desc: "Custom websites and web platforms built for performance." },
  { icon: Cloud, title: "Cloud Infrastructure", desc: "Scalable server architecture and DevOps solutions." },
  { icon: Smartphone, title: "Mobile App Dev", desc: "Native & Cross-platform apps for iOS and Android." },
  { icon: Code, title: "API Integration", desc: "Seamless connections between complex software systems." },
  { icon: Database, title: "Data Engineering", desc: "Big data pipeline, warehousing, and analytics setup." },
  { icon: ShieldCheck, title: "Cybersecurity", desc: "Penetration testing and security auditing for your systems." },
  { icon: BarChart3, title: "Digital Strategy", desc: "Data-driven roadmaps for digital transformation." },
  { icon: Rocket, title: "Startup Acceleration", desc: "MVP development to get you to market fast." },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <section className="py-24 bg-bg-dark relative z-10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Comprehensive Solutions</h2>
          <p className="text-text-gray max-w-2xl mx-auto">
            From code to cloud, we provide end-to-end engineering services tailored for modern businesses.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((s, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -5 }}
              className="p-6 bg-bg-card rounded-2xl shadow-sm hover:shadow-[0_0_30px_rgba(16,185,129,0.1)] transition-all duration-300 border border-white/5 hover:border-primary/50 group h-full"
            >
              <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-primary mb-5 group-hover:scale-110 group-hover:bg-primary/10 transition-all">
                <s.icon size={24} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors">{s.title}</h3>
              <p className="text-text-gray text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}