import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      id="contacto"
      ref={ref}
      data-testid="contact-section"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-obsidian border-t border-smoke/30"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl text-bone mb-6"
        >
          Contacto
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 mb-12 font-questrial text-lg max-w-xl mx-auto"
        >
          ¿Interesado en una obra o colaboración? Conectemos.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center gap-8 mb-12"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 text-gray-400 hover:text-blood transition-colors duration-300 group"
            data-testid="contact-instagram"
          >
            <div className="w-16 h-16 border border-smoke rounded-full flex items-center justify-center group-hover:border-blood transition-colors duration-300">
              <Instagram size={24} />
            </div>
            <span className="font-questrial text-sm uppercase tracking-wider">Instagram</span>
          </a>

          <a
            href="mailto:contact@kendallrosas.com"
            className="flex flex-col items-center gap-3 text-gray-400 hover:text-blood transition-colors duration-300 group"
            data-testid="contact-email"
          >
            <div className="w-16 h-16 border border-smoke rounded-full flex items-center justify-center group-hover:border-blood transition-colors duration-300">
              <Mail size={24} />
            </div>
            <span className="font-questrial text-sm uppercase tracking-wider">Email</span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-2 text-gray-500 mb-8"
        >
          <MapPin size={16} />
          <span className="font-questrial text-sm">Querétaro, México</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="pt-8 border-t border-smoke/30"
        >
          <p className="font-questrial text-sm text-gray-600">
            © {new Date().getFullYear()} Kendall Rosas. Todos los derechos reservados.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
