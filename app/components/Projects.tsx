"use client";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import Link from "next/link"; // <--- IMPORT INI

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

export default function Projects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 400;
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  // Tampilkan 9 item di Homepage
  const projects = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  return (
    <section id="portfolio" className="py-24 bg-[#0B0F17] text-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold mb-2">Porfotolio Kami</h2>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className="flex items-center gap-3"
          >
            {/* UBAH: Bungkus tombol dengan Link ke /portfolio */}
            <Link href="/portfolio">
              <button className="px-4 py-2 bg-gray-700/50 rounded-full text-sm hover:bg-gray-600 transition-colors cursor-pointer">
                View all
              </button>
            </Link>

            <button 
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center hover:bg-gray-600 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            <button 
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center hover:bg-gray-600 transition-colors"
            >
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((item, index) => (
            <motion.div
              key={item}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ scale: 0.98, transition: { duration: 0.2 } }}
              className="min-w-[300px] md:min-w-[400px] h-[500px] bg-white rounded-xl snap-center flex-shrink-0 shadow-lg cursor-pointer relative overflow-hidden group"
            >
              <div className="w-full h-full bg-gray-100 rounded-xl relative">
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
                 <div className="absolute bottom-8 left-8 text-black opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-xl font-bold">Project Name {item}</h3>
                    <p className="text-sm">Research Application</p>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}