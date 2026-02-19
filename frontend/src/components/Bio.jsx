import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const artistImage = 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/yqc7gwar_kendall-foto.jpeg';

export default function Bio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <section
      id="artista"
      ref={ref}
      data-testid="bio-section"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-bone mb-6 line-accent">
              El Artista
            </h2>
            <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed font-questrial">
              <p>
                Con 18 años de experiencia en las artes plásticas, Kendall Rosas ha
                forjado un lenguaje visual único que explora las profundidades de la
                estética oscura y atmosférica.
              </p>
              <p>
                Egresado de la Universidad Autónoma de Querétaro, su obra transita entre
                la escultura tradicional, la pintura al óleo y el arte digital,
                buscando siempre la ruptura con los cánones clásicos.
              </p>
              <p>
                Basado en Querétaro, México, su trabajo se caracteriza por una
                exploración constante de texturas, sombras y formas que evocan
                emociones profundas y reflexiones sobre la condición humana.
              </p>
              <p className="text-blood font-medium italic text-xl mt-6">
                "El arte no debe consolar. Debe confrontar y transformar."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden shadow-2xl shadow-black/50 max-w-md mx-auto">
              <img
                src={artistImage}
                alt="Kendall Rosas - Artista"
                className={`w-full h-auto object-cover transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setImageLoaded(true)}
                data-testid="artist-image"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-blood/30 -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
