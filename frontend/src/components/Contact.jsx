import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Instagram, Mail, MapPin, Phone, Facebook } from 'lucide-react';

const contactLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/redzombie_inkart?igsh=MWtzbHh2emlnbWI0eA==',
    icon: Instagram,
    label: '@redzombie_inkart',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/524422634254',
    icon: Phone,
    label: '+52 442 263 4254',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/share/17s8it6Ux6/',
    icon: Facebook,
    label: 'Facebook',
  },
  {
    name: 'Email',
    href: 'mailto:kennyredzombie@gmail.com',
    icon: Mail,
    label: 'kennyredzombie@gmail.com',
  },
];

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
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
        >
          {contactLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 text-gray-400 hover:text-blood transition-colors duration-300 group"
              data-testid={`contact-${link.name.toLowerCase()}`}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 border border-smoke rounded-full flex items-center justify-center group-hover:border-blood group-hover:bg-blood/10 transition-all duration-300">
                <link.icon size={22} />
              </div>
              <span className="font-questrial text-xs md:text-sm uppercase tracking-wider">
                {link.name}
              </span>
            </a>
          ))}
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
