/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Mail } from "lucide-react";
import Logo from "../../app/Logo.png"; 

export default function Hero() {
  return (
    <section className="relative z-10 w-full max-w-7xl px-6 pt-32 md:pt-48 pb-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        

        <div className="flex-1 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-gray-400 mb-6"
          >
            <GraduationCap size={14} className="text-purple-400" />
            <span>Ош мамлекеттик университетинин студенти</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 leading-[1.1]"
          >
            Орозали кызы <br />
            <span className="bg-linear-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
              Рукия
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-lg mx-auto md:mx-0 text-gray-400 text-lg mb-10 font-light leading-relaxed"
          >
            Келечектеги IT адиси. Учурда 3-курстун студентимин. 
            Технологиялар аркылуу дүйнөнү өзгөртүүгө жана жаңы билимдерди өздөштүрүүгө умтулам.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center"
          >
            <button className="group flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-all active:scale-95 shadow-lg shadow-white/5">
              Менин багытым
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <div className="flex gap-3">
              <a href="mailto:rukiya@example.com" className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition text-gray-400 hover:text-white">
                <Mail size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition text-gray-400 hover:text-white">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.2-.3 2.4 0 3.5-.73 1.02-1.08 2.25-1 3.5 0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring" }}
          className="relative flex-1 flex justify-center md:justify-end"
        >
          <div className="relative w-72 h-72 md:w-105 md:h-105">
            <div className="absolute inset-0 bg-linear-to-tr from-purple-500/20 to-pink-500/20 rounded-[40px] rotate-6 blur-2xl transition-transform hover:rotate-3 duration-500" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-blue-500/20 rounded-full blur-xl animate-pulse" />
            
            {/* Сүрөт контейнери */}
            <div className="relative w-full h-full rounded-[40px] border border-white/10 overflow-hidden bg-white/5 backdrop-blur-sm shadow-2xl group">
              <img 
                src={Logo.src} 
                alt="Орозали кызы Рукия"
                className="w-full h-full object-cover grayscale-20 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}