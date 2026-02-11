import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Magnetic Button effekti: Tugma sichqonchaga tortiladi
  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { middleX, middleY } = {
      middleX: buttonRef.current.getBoundingClientRect().left + buttonRef.current.offsetWidth / 2,
      middleY: buttonRef.current.getBoundingClientRect().top + buttonRef.current.offsetHeight / 2,
    };
    setPosition({ x: (clientX - middleX) * 0.4, y: (clientY - middleY) * 0.4 });
  };

  const reset = () => setPosition({ x: 0, y: 0 });

  return (
    <section id="contact" className="relative py-40 bg-[#050505] overflow-hidden">
      
      {/* 1. Background Visuals (Floating Blur) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-75 h-75 bg-purple-600/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        
        {/* Subtitle with Scanline effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 text-blue-400 font-mono text-xs uppercase tracking-[0.3em] mb-8">
            Let's build the future
          </span>
        </motion.div>

        {/* Big Title with Text Shadow */}
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter"
        >
          NAVBTADAGI <br /> 
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-500 to-cyan-400 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]">
            LOVIHA?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-xl mx-auto text-slate-400 text-lg md:text-xl leading-relaxed mb-16"
        >
          Hozirda yangi imkoniyatlar uchun ochiqman. G'oyangiz bormi yoki 
          shunchaki maslahat kerakmi? <span className="text-white">Keling, buni amalga oshiramiz!</span>
        </motion.p>

        {/* 2. Magnetic Interactive Button */}
        <div className="flex justify-center">
          <motion.a
            ref={buttonRef}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            href="https://t.me/inematov"
            target="_blank"
            className="group relative flex items-center justify-center w-56 h-56 md:w-64 md:h-64 rounded-full bg-blue-600 text-white font-black text-xl tracking-tighter transition-colors hover:bg-blue-500"
          >
            {/* Rotating Text around button (Optional SVG text) */}
            <div className="absolute inset-0 animate-[spin_10s_linear_infinity] opacity-0 group-hover:opacity-100 transition-opacity">
               <svg className="w-full h-full fill-white/10" viewBox="0 0 100 100">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="text-[10px] uppercase font-bold tracking-widest">
                    <textPath xlinkHref="#circlePath">Aloqaga chiqish • Aloqaga chiqish • </textPath>
                  </text>
               </svg>
            </div>
            
            <span className="relative z-10 flex flex-col items-center">
              SALOM DEYING
              <svg className="w-6 h-6 mt-2 `group-hover:-translate-y-1.25 group-hover:translate-x-1.25 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </motion.a>
        </div>

        {/* Footer Info */}
        <div className="mt-32 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-8 text-slate-400 text-sm font-bold">
             <a href="abrorceder4074@gmail.com" className="hover:text-blue-500 transition">Email</a>
             <a href="https://www.linkedin.com/in/abror-nematov-5779513ab/" className="hover:text-blue-500 transition">LinkedIn</a>
             <a href="https://www.instagram.com/abror_nematov1/" className="hover:text-blue-500 transition">Instagram</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;