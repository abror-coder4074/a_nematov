import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ProjectCard from './ProjectCard';
import { PROJECTS } from '../constants';

const Projects = () => {
    // Skroll miqdorini kuzatish (Parallax uchun)
    const { scrollYProgress } = useScroll();
    const x = useTransform(scrollYProgress, [0, 1], [0, -300]); // Orqa fondagi matn harakati

    return (
        <section id="projects" className="relative py-32 bg-[#050505] overflow-hidden">
            
            {/* 1. Background Large Text - Bu juda "pizdes" ko'rinadi */}
            <motion.div 
                style={{ x }}
                className="absolute top-20 left-0 whitespace-nowrap opacity-[0.02] select-none pointer-events-none"
            >
                <h2 className="text-[20rem] font-black text-white">
                    SELECTED WORKS SELECTED WORKS
                </h2>
            </motion.div>

            <div className="container mx-auto px-6 relative z-10">
                
                {/* 2. Enhanced Header */}
                <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <motion.span 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            className="text-blue-500 font-mono tracking-[0.3em] uppercase text-sm"
                        >
                            // Case Studies
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
                        >
                            Mening <span className="text-slate-800 italic">Ijodlarim.</span>
                        </motion.h2>
                    </div>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="max-w-xs text-slate-500 text-sm leading-relaxed border-l border-white/10 pl-6"
                    >
                        Har bir loyiha — bu backend arxitekturasi va frontend nafosatining mukammal balansi.
                    </motion.p>
                </div>

                {/* 3. Staggered Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
                    {PROJECTS.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ 
                                duration: 0.8, 
                                delay: index % 2 === 0 ? 0 : 0.2 // Chap va o'ng kartalar navbat bilan chiqadi
                            }}
                            // Toq kartalarni biroz pastroqqa surish (Staggered Effect)
                            className={index % 2 !== 0 ? "md:mt-24" : ""}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>

                {/* 4. Bottom CTA (Call to Action) */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-32 text-center"
                >
                    <p className="text-slate-600 font-mono text-xs uppercase tracking-widest mb-6">
                        Yana ko'proq loyihalar GitHub'da
                    </p>
                    <a 
                        href="https://github.com/abror-coder4074" 
                        target="_blank"
                        className="inline-flex items-center gap-4 text-white hover:text-blue-500 transition-colors group"
                    >
                        <span className="text-xl font-bold italic">Barcha omborlarni ko'rish</span>
                        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-500 transition-all">
                            <svg className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </div>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;