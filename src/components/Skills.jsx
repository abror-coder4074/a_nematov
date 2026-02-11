import React from 'react';
import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

const Skills = () => {
  return (
    <section id='skills' className="py-32 bg-[#050505] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-20 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-blue-500 font-mono tracking-tighter text-lg uppercase"
          >
            // Technical Stack
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight"
          >
            Tajriba va <span className="text-slate-700 italic">Quvvat.</span>
          </motion.h3>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-full">
          
          {/* Frontend - Big Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="md:col-span-8"
          >
            <SpotlightCard className="h-full p-12 flex flex-col justify-between group">
              <div>
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">⚛️</div>
                <h4 className="text-3xl font-bold mb-4 text-blue-400">Frontend Engineering</h4>
                <p className="text-slate-400 max-w-md text-lg leading-relaxed">
                  Interaktiv va o'ta tezkor interfeyslar. React, Next.js va Framer Motion orqali foydalanuvchi his qiladigan sifatni yarataman.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 mt-10">
                {["React 18", "Next.js", "TailwindCSS", "Framer Motion", "Three.js"].map(t => (
                  <span key={t} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-mono">{t}</span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Backend - Small Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="h-full p-10 bg-linear-to-br from-blue-900/20 to-transparent">
              <div className="text-4xl mb-6">🐍</div>
              <h4 className="text-2xl font-bold mb-4">Python & AI</h4>
              <ul className="space-y-4 text-slate-400 font-medium">
                <li className="flex items-center gap-2 font-mono"><span className="text-blue-500">01</span> Django / FastAPI</li>
                <li className="flex items-center gap-2 font-mono"><span className="text-blue-500">02</span> Aiogram Expert</li>
                <li className="flex items-center gap-2 font-mono"><span className="text-blue-500">03</span> PostgreSQL </li>
              </ul>
            </SpotlightCard>
          </motion.div>

          {/* Automation - Tall Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-4"
          >
            <SpotlightCard className="h-full p-10 border-green-500/20">
               <div className="text-4xl mb-6">🤖</div>
               <h4 className="text-2xl font-bold mb-4">Automation</h4>
               <p className="text-slate-400 text-sm">
                 Biznes jarayonlarni avtomatlashtirish, Telegram ekotizimlari va murakkab parsing tizimlari.
               </p>
            </SpotlightCard>
          </motion.div>

          {/* Soft Skills or Other - Long Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-8"
          >
            <SpotlightCard className="h-full p-10 flex items-center justify-between border-purple-500/20">
               <div>
                  <h4 className="text-2xl font-bold mb-2 text-purple-400">System Architecture</h4>
                  <p className="text-slate-400 italic">Scalable, Clean & Secure Code.</p>
               </div>
               <div className="flex -space-x-4">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-12 h-12 rounded-full border-2 border-black bg-slate-800 flex items-center justify-center font-bold text-[10px]">
                      CORE
                    </div>
                  ))}
               </div>
            </SpotlightCard>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
};

export default Skills;