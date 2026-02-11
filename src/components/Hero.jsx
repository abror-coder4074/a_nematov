import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const Hero = () => {
  // 1. Mayin sichqoncha harakati (Mouse Parallax) uchun hooklar
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Harakatni juda yumshoq qilish uchun "spring" effekti
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Harakat masofasini cheklash (masalan, 20px gacha)
  const translateX = useTransform(smoothX, [-500, 500], [-20, 20]);
  const translateY = useTransform(smoothY, [-500, 500], [-20, 20]);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const moveX = clientX - window.innerWidth / 2;
    const moveY = clientY - window.innerHeight / 2;
    mouseX.set(moveX);
    mouseY.set(moveY);
  };

  return (
    <section 
      id="hero" 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505]"
    >
      {/* 1. Cyber Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-20" 
        style={{ 
          backgroundImage: `radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)`, 
          backgroundSize: '40px 40px' 
        }} 
      />
      
      {/* 2. Animated Glows */}
      <motion.div 
        animate={{ x: [0, 30, 0], y: [0, 50, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[-10%] w-125 h-125 bg-blue-600/20 rounded-full blur-[120px]" 
      />
      <motion.div 
        animate={{ x: [0, -40, 0], y: [0, -60, 0], scale: [1.2, 1, 1.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[-10%] w-125 h-125 bg-purple-600/20 rounded-full blur-[120px]" 
      />

      {/* 3. Main Content Wrapper */}
      <motion.div 
        style={{ x: translateX, y: translateY }}
        className="container mx-auto px-6 relative z-10 text-center"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-blue-400 text-[10px] md:text-xs font-mono tracking-[0.2em] uppercase">
            Ready for Next Generation Tech
          </span>
        </motion.div>

        {/* Title */}
        <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-[0.85]">
          <motion.span 
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="block"
          >
            CRAFTING
          </motion.span>
          <motion.span 
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 via-cyan-400 to-blue-600 inline-block"
          >
            DIGITAL
          </motion.span>
          <motion.span 
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="block"
          >
            EXPERIENCE
          </motion.span>
        </h1>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-10 max-w-xl mx-auto text-slate-400 text-lg md:text-xl font-light leading-relaxed"
        >
          Men <span className="text-white">Frontend</span> mantiqi va <span className="text-white">Backend</span> quvvatini birlashtirib, bizneslar uchun yuqori darajadagi yechimlarni loyihalashtiraman.
        </motion.p>

        {/* Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(59, 130, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-10 py-4 bg-white text-black font-bold rounded-full overflow-hidden transition-all duration-300 shadow-xl"
          >
            <span className="relative z-10">Start a Project</span>
            <div className="absolute inset-0 bg-blue-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </motion.button>
          
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 border border-white/10 text-white font-bold rounded-full backdrop-blur-sm"
          >
            View Work
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-[#050505] to-transparent z-20" />
    </section>
  );
};

export default Hero;