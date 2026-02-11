import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  
  // 1. 3D Tilt effekti uchun motion value'lar
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Harakatni yumshatish (Spring)
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  // Burilish burchaklarini hisoblash
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group h-112.5 w-full"
    >
      {/* 2. Karta asosi (Glassmorphism) */}
      <div 
        style={{ transform: "translateZ(50px)" }} // Elementlarni 3D qatlamga chiqaradi
        className="relative h-full w-full rounded-4xl bg-[#121212] border border-white/5 p-8 overflow-hidden transition-colors group-hover:border-blue-500/30"
      >
        
        {/* Orqa fondagi harakatlanuvchi nur (Spotlight) */}
        <div className="absolute -inset-px bg-linear-to-br from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Content Box */}
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech?.map(t => (
                <span key={t} className="px-3 py-1 text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
                  {t}
                </span>
              ))}
            </div>

            <h3 
              style={{ transform: "translateZ(40px)" }}
              className="text-3xl font-black text-white mb-4 tracking-tighter"
            >
              {project.title}
            </h3>
            
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
              {project.desc}
            </p>
          </div>

          {/* Pastki qism: Linklar va Rasm preview (yoki ikonka) */}
          <div className="flex items-end justify-between mt-auto">
            <div className="flex gap-6">
              <a 
                href={project.github} 
                target="_blank" 
                className="group/link flex items-center gap-2 text-white text-sm font-bold"
              >
                <span>GitHub</span>
                <span className="group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
              <a 
                href={project.link} 
                target="_blank" 
                className="text-slate-500 text-sm hover:text-blue-400 transition"
              >
                Live Demo
              </a>
            </div>
            
            {/* 3D effektli dekorativ element */}
            <div 
              style={{ transform: "translateZ(60px)" }}
              className="w-20 h-20 bg-linear-to-br from-blue-500 to-cyan-400 rounded-2xl rotate-12 opacity-10 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-700 blur-2xl group-hover:blur-none"
            />
          </div>
        </div>
      </div>

      {/* Kartaning orqasidagi "Shadow Glow" */}
      <div className="absolute -inset-4 bg-blue-500/10 blur-[60px] rounded-[3rem] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </motion.div>
  );
};

export default ProjectCard;