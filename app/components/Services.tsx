"use client";
import { motion } from "framer-motion";
import { Circle } from "lucide-react";

// Data Layanan
const services = [
  {
    title: "MVP & Prototyping",
    desc: "Pembuatan purwarupa fungsional untuk membuktikan kelayakan ide penelitian pada tahap proposal atau awal skripsi.",
    isTall: false,
  },
  {
    title: "AI & IoT Integration",
    desc: "Integrasi Machine Learning atau perangkat IoT untuk mengolah dan menampilkan data penelitian secara cerdas dan aplikatif.",
    isTall: false,
  },
  // Card Panjang (Tall)
  {
    title: "Custom Research Application",
    desc: "Membangun sistem yang presisi dan terstruktur sesuai dengan metodologi penelitian yang Anda gunakan. Layanan ini berfokus pada pengembangan aplikasi berbasis Web, Mobile (Android/iOS), atau Desktop yang dirancang mengikuti alur logika, variabel, dan framework penelitian secara konsisten. Menyesuaikan sistem untuk mendukung proses pengolahan data, analisis, dan pengujian sehingga benar-benar menjawab rumusan masalah penelitian dan dapat dipertanggungjawabkan secara akademik.",
    isTall: true,
  },
  {
    title: "Technical Mentoring & Handover",
    desc: "Disertai pendampingan dan transfer pengetahuan agar klien memahami alur sistem dan siap menjelaskan saat seminar atau sidang.",
    isTall: false,
  },
  {
    title: "Deployment & Hilirisasi Produk",
    desc: "Bantuan deploy aplikasi ke server/cloud agar hasil penelitian siap dipublikasikan dan dimanfaatkan secara nyata.",
    isTall: false,
  },
];

// Variabel Animasi Card
const cardVariants = {
  hidden: { opacity: 0, y: 50 }, // Keadaan awal: Transparan & agak di bawah
  show: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1, // Delay bertahap (0.1s, 0.2s, dst) biar muncul satu-satu
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0B0F17] text-white overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Layanan Kami.
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce eu viverra enim, ac 
            imperdiet velit. Cras non scelerisque tortor.
          </motion.p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Kolom Kiri (Grid 2x2 untuk card kecil) */}
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
             {services.filter(s => !s.isTall).map((s, index) => (
                <motion.div
                  key={index}
                  custom={index} // Kirim index ke variants buat ngitung delay
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-50px" }} // Trigger animasi pas element masuk layar
                  whileHover={{ y: -10, transition: { duration: 0.2 } }} // Efek hover naik dikit
                  className="bg-white text-black p-8 rounded-xl min-h-[240px] flex flex-col justify-between shadow-lg cursor-default"
                >
                  <div className="mb-4">
                    <Circle size={40} className="fill-black text-black mb-4" />
                    <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
                  </div>
                </motion.div>
             ))}
          </div>

          {/* Kolom Kanan (1 Card Tinggi) */}
          <div className="md:col-span-1">
            {services.filter(s => s.isTall).map((s, index) => (
              <motion.div
                key={index}
                custom={4} // Kita kasih delay manual agak lama (urutan ke-5)
                variants={cardVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
                className="bg-white text-black p-8 rounded-xl h-full flex flex-col shadow-lg cursor-default"
              >
                <Circle size={40} className="fill-black text-black mb-4" />
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed text-justify">
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}