import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="inicio"
      data-testid="hero-section"
      className="relative min-h-screen flex flex-col items-center justify-center bg-obsidian overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-obsidian to-obsidian" />
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 bg-blood/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-48 h-48 bg-blood/5 rounded-full blur-3xl" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="font-rock-salt text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-bone mb-6 tracking-wider"
          data-testid="hero-title"
        >
          Kendall Rosas
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-questrial text-xl sm:text-2xl md:text-3xl text-gray-400 mb-4 tracking-wide"
          data-testid="hero-subtitle"
        >
          Arte Disruptivo & Atmosférico
        </motion.p>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="font-questrial text-base sm:text-lg text-blood mb-12 tracking-widest uppercase"
          data-testid="hero-tagline"
        >
          18 años materializando la oscuridad
        </motion.p>
        
        <motion.a
          href="#galeria"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="inline-block font-questrial text-sm uppercase tracking-widest px-8 py-4 border-2 border-blood text-bone hover:bg-blood hover:text-bone transition-all duration-300 group"
          data-testid="hero-cta"
        >
          <span className="group-hover:tracking-[0.3em] transition-all duration-300">Ver Obras</span>
        </motion.a>
      </div>
      
      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="text-blood" size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}
