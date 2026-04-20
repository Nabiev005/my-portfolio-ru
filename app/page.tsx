"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/home/Hero";
import Journey from "@/components/home/Journey";
import Contact from "@/components/home/Contact";
import { motion, Variants } from "framer-motion";

// ✅ Туура тип берилди
const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="relative flex min-h-screen flex-col items-center bg-[#050505] text-white overflow-hidden">
  
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-900/5 rounded-full blur-[150px] animate-pulse" />
        </div>

        <motion.section
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="w-full flex justify-center"
        >
          <Hero />
        </motion.section>


        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="w-full flex justify-center"
        >
          <Journey />
        </motion.section>


        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariants}
          className="w-full flex justify-center"
        >
          <Contact />
        </motion.section>


        <footer className="relative z-10 w-full border-t border-white/5 py-16 mt-20">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            
            <div className="text-center md:text-left">
              <h2 className="text-xl font-black tracking-tighter mb-2">РУКИЯ</h2>
              <p className="text-gray-500 text-sm italic">
                Келечек бүгүн башталат.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end gap-2">
              <p className="text-gray-500 text-[10px] tracking-[0.2em] uppercase">
                © 2026 Орозали кызы Рукия • ОшМУ студенти
              </p>

              <div className="flex gap-4 text-gray-600 text-xs uppercase tracking-widest">
                <a href="#" className="hover:text-white transition">
                  Privacy
                </a>
                <a href="#" className="hover:text-white transition">
                  Terms
                </a>
              </div>
            </div>

          </div>
        </footer>
      </main>
    </>
  );
}