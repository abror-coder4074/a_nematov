import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    // Scroll effektini va faol bo'limni aniqlash
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
            
            // Qaysi sectionda turganimizni aniqlash
            const sections = ['hero', 'skills', 'projects', 'contact'];
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top >= 0 && rect.top <= 300) {
                        setActiveSection(section);
                    }
                }
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: "Asosiy", id: "hero" },
        { name: "Skills", id: "skills" },
        { name: "Loyihalar", id: "projects" },
        { name: "Aloqa", id: "contact" },
    ];

    return (
        <header className="fixed w-full z-100 top-0 transition-all duration-500 flex justify-center pt-6 px-6">
            <motion.nav 
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`flex items-center justify-between max-w-5xl w-full px-6 py-3 rounded-full border transition-all duration-500 ${
                    scrolled 
                    ? 'bg-black/40 backdrop-blur-xl border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.5)]' 
                    : 'bg-transparent border-transparent'
                }`}
            >
                {/* Logo with Glow */}
                <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="relative group cursor-pointer"
                >
                    <div className="absolute -inset-2 bg-blue-500 rounded-full blur opacity-0 group-hover:opacity-20 transition duration-500" />
                    <span className="relative text-white font-black text-xl tracking-tighter">
                        ABROR <span className="text-blue-500">.</span>
                    </span>
                </motion.div>

                {/* Desktop Links - Magnetic Pill Style */}
                <div className="hidden md:flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/5">
                    {navLinks.map((link) => (
                        <a 
                            key={link.id} 
                            href={`#${link.id}`}
                            className="relative px-4 py-2 text-sm font-medium transition-colors"
                        >
                            <span className={`relative z-10 ${activeSection === link.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                                {link.name}
                            </span>
                            {activeSection === link.id && (
                                <motion.div 
                                    layoutId="nav-pill"
                                    className="absolute inset-0 bg-blue-600 rounded-full shadow-[0_0_15px_rgba(37,99,235,0.5)]"
                                    transition={{ type: "spring", bounce: 0.25, duration: 0.6 }}
                                />
                            )}
                        </a>
                    ))}
                </div>

                {/* Action Button - Neon Pulse */}
                <div className="hidden md:block">
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(37, 99, 235, 0.4)" }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-blue-600 text-white px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all"
                    >
                        Resume CV
                    </motion.button>
                </div>

                {/* Mobile Burger - Morphing Icon */}
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-10 h-10 flex items-center justify-center bg-white/5 rounded-full border border-white/10 text-white"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {isOpen 
                            ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                        }
                    </svg>
                </button>
            </motion.nav>

            {/* Mobile Menu - Fullscreen Blur Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-[-1] md:hidden bg-black/90 backdrop-blur-2xl flex items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.a
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={link.id}
                                    href={`#${link.id}`}
                                    onClick={() => setIsOpen(false)}
                                    className="text-4xl font-black text-white hover:text-blue-500 transition-colors uppercase tracking-tighter"
                                >
                                    {link.name}
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;