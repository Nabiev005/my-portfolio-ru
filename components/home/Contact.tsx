"use client";
import { useState } from "react"; 
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault(); 

    const phoneNumber = "996707752005";
    

    const text = `Саламатсызбы! Менин атым: ${formData.name}. %0AEmail: ${formData.email} %0AБилдирүү: ${formData.message}`;


    window.open(`https://wa.me/${phoneNumber}?text=${text}`, "_blank");
  };

  return (
    <section id="contact" className="relative z-10 w-full max-w-7xl px-6 py-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">Байланыш</h2>
        <p className="text-gray-400 max-w-xl mx-auto">
          Суроолоруңуз болсо же кызматташууну кааласаңыз, билдирүү калтырыңыз. 
          Мен ар дайым жаңы мүмкүнчүлүктөргө ачыкмын.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        

        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          <div className="flex items-center gap-6 group">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20 transition-colors">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Электрондук почта</p>
              <p className="text-lg font-medium">rukiya@gmail.com</p>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500/20 transition-colors">
              <Phone size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Телефон</p>
              <p className="text-lg font-medium">+996 (707) 752 005</p>
            </div>
          </div>

          <div className="flex items-center gap-6 group">
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-pink-400 group-hover:bg-pink-500/20 transition-colors">
              <MapPin size={24} />
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Дарегим</p>
              <p className="text-lg font-medium">Ош шаары, Кыргызстан</p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-sm"
        >
          <form onSubmit={handleWhatsAppSend} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Атыңыз</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Аты-жөнүңүз"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Email</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Мисалы: ruki@mail.com"
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-purple-500/50 transition-all text-white"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-400 uppercase ml-1">Билдирүү</label>
              <textarea 
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                placeholder="Сиздин билдирүүңүз..."
                className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 focus:outline-none focus:border-purple-500/50 transition-all resize-none text-white"
              />
            </div>
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-3 py-5 bg-white text-black rounded-2xl font-black hover:bg-gray-200 active:scale-[0.98] transition-all"
            >
              Жөнөтүү
              <Send size={18} />
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}