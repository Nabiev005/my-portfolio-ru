"use client";
import { motion } from "framer-motion";

const steps = [
  {
    title: "Программалоо негиздери",
    desc: "Алгоритмдик ой жүгүртүү жана логикалык маселелерди чечүү.",
    tags: ["Logic", "Algorithms"],
    color: "purple"
  },
  {
    title: "Веб Технологиялар",
    desc: "HTML, CSS жана заманбап дизайн принциптерин колдонуу.",
    tags: ["HTML5", "CSS3", "React"],
    color: "blue"
  },
  {
    title: "Өзүн өнүктүрүү",
    desc: "Командада иштөө, коммуникация жана лидерлик сапаттар.",
    tags: ["Soft Skills", "Growth"],
    color: "red"
  }
];

export default function Journey() {
  return (
    <section id="journey" className="relative z-10 w-full max-w-6xl px-6 py-24 border-t border-white/5">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tighter">Технология дүйнөсүнө кадам</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Мен учурда заманбап ИТ багыттарын өздөштүрүп жатам. Ар бир күн мен үчүн жаңы тажрыйба жана билим.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="p-8 rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent hover:border-white/20 transition-all group"
          >
            <h3 className="text-xl font-bold mb-3 group-hover:text-purple-400 transition-colors">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">{step.desc}</p>
            <div className="flex flex-wrap gap-2">
              {step.tags.map(tag => (
                <span key={tag} className="px-2 py-1 bg-white/5 rounded-md text-[10px] text-gray-300 font-bold uppercase border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}