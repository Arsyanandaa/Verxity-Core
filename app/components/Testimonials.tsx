"use client";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Jenkins",
    role: "CTO at TechFlow",
    content: "Verxity Core completely transformed how we handle our server infrastructure. The real-time monitoring dashboard is a game-changer for our DevOps team.",
    avatar: "S"
  },
  {
    name: "Michael Chen",
    role: "Product Manager at CloudScale",
    content: "We needed a partner who understood high-performance engineering. Verxity delivered beyond expectations. The system speed improved by 300%.",
    avatar: "M"
  },
  {
    name: "Elena Rodriguez",
    role: "Founder of SecureNet",
    content: "Security was our top priority. Verxity's encryption protocols gave us the peace of mind we needed to launch our fintech app globally.",
    avatar: "E"
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-[#0B1120] relative overflow-hidden transition-colors duration-300">
      
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-white/10 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">
            Trusted by Leaders
          </h2>
          <p className="text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
            See what industry experts are saying about Verxity Core.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-white/5 p-8 rounded-2xl shadow-sm hover:shadow-xl dark:shadow-none border border-gray-100 dark:border-white/5 hover:border-emerald-500/30 transition-all duration-300 relative group"
            >
              {/* Quote Icon Background */}
              <Quote className="absolute top-6 right-6 text-gray-100 dark:text-white/5 w-16 h-16 transform group-hover:scale-110 transition-transform duration-500" />

              {/* Stars */}
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-slate-700 dark:text-gray-300 mb-8 leading-relaxed relative z-10">
                &quot;{review.content}&quot;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-bold text-lg">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{review.name}</h4>
                  <p className="text-xs text-slate-500 dark:text-gray-500">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}