import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

// Gallery data
const esculturas = [
  {
    id: 1,
    title: 'Caminante',
    technique: 'Plastilina epóxica',
    images: [
      'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/xvnp1xa0_caminante-1.jpeg',
      'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/y3e5da0w_caminante-2.jpeg',
      'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/2nhc3wbf_caminante-3.jpeg',
    ],
  },
  {
    id: 2,
    title: 'No soy Pitágoras',
    technique: 'Plastilina epóxica',
    images: [
      'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/uamjqbpz_pitagoras-1.jpeg',
      'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/jud6nk9q_pitagoras-2.jpeg',
    ],
  },
];

const oleos = [
  { 
    id: 1, 
    title: 'Memento Mori Escarlata', 
    technique: 'Óleo sobre lienzo circular, 40 cm, 2026',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/wggw0ry9_Memento%20Mori%20Escarlata.%2040%20cm.%202026.jpeg'
  },
  { 
    id: 2, 
    title: 'Mujer con Conejo', 
    technique: 'Óleo sobre lienzo, 50 x 70 cm, 2025',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/blm3c7n5_Mujer%20con%20Conejo.%20%2050%20x%2070%20cm.%202025.jpeg'
  },
  { 
    id: 3, 
    title: 'Mujer con Flores', 
    technique: 'Óleo sobre lienzo, 50 x 60 cm, 2025',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/hwgbfumb_Mujer%20con%20Flores.%2050%20x%2060%20cm.%202025.jpeg'
  },
];

const acuarelas = [
  { 
    id: 1, 
    title: 'Amapolas', 
    technique: 'Acuarela, 21 x 28 cm, 2025 (Vendida)',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/6hibcoky_Amapolas.%2021%20x%2028%20cm.%202025%20%28Vendida%29.jpeg'
  },
  { 
    id: 2, 
    title: 'Medusa Neón', 
    technique: 'Acuarela, tinta china, lápiz de cera, 35 x 50 cm, 2024',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/18mexjsn_Medusa%20Ne%C3%B3n.%20Acuarela%2C%20tinta%20china%2C%20l%C3%A1piz%20de%20cera.%2035%20x%2050%20cm.%202024.jpeg'
  },
  { 
    id: 3, 
    title: 'Sueño Lovecraftiano', 
    technique: 'Acuarela, 48 x 34.5 cm, 2012',
    image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/50yiaivi_Sue%C3%B1o%20Lovecraftiano.%2048%20x%2034.5%20cm.%202012.jpeg'
  },
];

const skullsCollection = [
  { id: 1, title: 'Feto', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/pwwpi56q_feto%20%2820240328093550%29.png' },
  { id: 2, title: 'Gestación', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/32cgj9ox_Gestaci%C3%B3n%20%2820240328084339%29.png' },
  { id: 3, title: 'Mente Carmín', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/nybl4vfk_mente%20carm%C3%ADn%20%20%2820240519021034%29.jpg' },
  { id: 4, title: 'Metamorfosis', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/haqmlw6o_Metamorfosis%20%20%2820240322024646%29.png' },
  { id: 5, title: 'Purificación', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/0mxxkgae_purificaci%C3%B3n%20%20%2820240429102330%29.png' },
  { id: 6, title: 'Triada', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/g5fpmliu_triada%20%2820240702111017%29.jpg' },
  { id: 7, title: 'Vida', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/4wyzpnu1_Vida%20%2820240321094402%29.png' },
  { id: 8, title: 'Vida II', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/1si22pzq_vida2%20%2820240702110932%29.jpg' },
];

const divinoEternoCollection = [
  { id: 1, title: 'En el útero', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/xqj5jsv1_En%20el%20%C3%BAtero.png' },
  { id: 2, title: 'Engendrado', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/9i2xjgof_Engendrado.png' },
  { id: 3, title: 'Rey Caído', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/v3kfk3fd_Rey%20ca%C3%ADdo.png' },
  { id: 4, title: 'Roscharch', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/nawgyxb0_Roscharch.png' },
  { id: 5, title: 'Trascender', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/s0m5lmje_Trascender.png' },
  { id: 6, title: 'Ambivalente', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/kczl6bko_Ambivalente.png' },
  { id: 7, title: 'Anhelo', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/fu4ll8od_Anhelo.png' },
  { id: 8, title: 'Consciencia', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/m1on21z3_Consciencia.png' },
  { id: 9, title: 'Dicotómico', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/02p9b8be_Dicotomico.png' },
  { id: 10, title: 'Divino Alado', image: 'https://customer-assets.emergentagent.com/job_task-executor-25/artifacts/cztkh3ph_Divino%20alado.png' },
];

const categories = [
  { id: 'escultura', name: 'Escultura' },
  { id: 'oleo', name: 'Óleo' },
  { id: 'acuarela', name: 'Acuarelas' },
  { id: 'digital', name: 'Arte Digital' },
];

const digitalCollections = [
  { id: 'skulls', name: 'Skulls' },
  { id: 'divino', name: 'Divino Eterno' },
];

function ImageCard({ image, title, technique, onClick, index, isInView }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer hover-lift"
      onClick={onClick}
      data-testid={`gallery-item-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      <div className="relative overflow-hidden bg-smoke aspect-square">
        <img
          src={image}
          alt={title}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-playfair text-lg text-bone">{title}</h3>
          {technique && <p className="font-questrial text-sm text-gray-400">{technique}</p>}
        </div>
      </div>
    </motion.div>
  );
}

function PlaceholderCard({ title, technique, index, isInView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="relative overflow-hidden bg-smoke/50 aspect-square border border-smoke/50 flex items-center justify-center">
        <div className="text-center p-4">
          <div className="w-16 h-16 mx-auto mb-4 border-2 border-dashed border-ash rounded-full flex items-center justify-center">
            <span className="text-ash text-2xl">?</span>
          </div>
          <h3 className="font-playfair text-lg text-gray-500">{title}</h3>
          <p className="font-questrial text-sm text-gray-600">{technique}</p>
          <p className="font-questrial text-xs text-gray-600 mt-2">Próximamente</p>
        </div>
      </div>
    </motion.div>
  );
}

function Lightbox({ images, currentIndex, title, onClose, onPrev, onNext }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 backdrop-blur-sm"
      onClick={onClose}
      data-testid="lightbox"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-bone hover:text-blood transition-colors z-50"
        data-testid="lightbox-close"
      >
        <X size={32} />
      </button>

      <div
        className="relative max-w-5xl max-h-[90vh] mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={images[currentIndex]}
          alt={title}
          className={`max-h-[80vh] w-auto mx-auto object-contain transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setLoaded(true)}
        />

        {images.length > 1 && (
          <>
            <button
              onClick={onPrev}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-bone hover:text-blood transition-colors"
              data-testid="lightbox-prev"
            >
              <ChevronLeft size={40} />
            </button>
            <button
              onClick={onNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-bone hover:text-blood transition-colors"
              data-testid="lightbox-next"
            >
              <ChevronRight size={40} />
            </button>
            <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-blood' : 'bg-ash'}`}
                />
              ))}
            </div>
          </>
        )}

        <h3 className="text-center font-playfair text-xl text-bone mt-6">{title}</h3>
      </div>
    </motion.div>
  );
}

export default function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('escultura');
  const [activeCollection, setActiveCollection] = useState('skulls');
  const [lightbox, setLightbox] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (images, title, index = 0) => {
    setLightbox({ images: Array.isArray(images) ? images : [images], title });
    setCurrentImageIndex(index);
  };

  const closeLightbox = () => {
    setLightbox(null);
    setCurrentImageIndex(0);
  };

  const nextImage = () => {
    if (lightbox) {
      setCurrentImageIndex((prev) => (prev + 1) % lightbox.images.length);
    }
  };

  const prevImage = () => {
    if (lightbox) {
      setCurrentImageIndex((prev) => (prev - 1 + lightbox.images.length) % lightbox.images.length);
    }
  };

  return (
    <section
      id="galeria"
      ref={ref}
      data-testid="gallery-section"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-obsidian"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl text-bone mb-4 text-center"
        >
          Galería
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-center mb-12 font-questrial max-w-2xl mx-auto"
        >
          Una colección de obras que exploran la oscuridad, la transformación y la condición humana
        </motion.p>

        {/* Category Tabs */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`font-questrial text-sm uppercase tracking-widest px-6 py-3 border transition-all duration-300 ${
                activeCategory === category.id
                  ? 'border-blood bg-blood text-bone'
                  : 'border-smoke text-gray-400 hover:border-blood hover:text-bone'
              }`}
              data-testid={`category-${category.id}`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Digital Art Sub-tabs */}
        {activeCategory === 'digital' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-4 mb-8"
          >
            {digitalCollections.map((collection) => (
              <button
                key={collection.id}
                onClick={() => setActiveCollection(collection.id)}
                className={`font-questrial text-xs uppercase tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                  activeCollection === collection.id
                    ? 'bg-smoke text-bone'
                    : 'text-gray-500 hover:text-bone'
                }`}
                data-testid={`collection-${collection.id}`}
              >
                {collection.name}
              </button>
            ))}
          </motion.div>
        )}

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeCategory === 'escultura' &&
            esculturas.map((obra, index) => (
              <ImageCard
                key={obra.id}
                image={obra.images[0]}
                title={obra.title}
                technique={obra.technique}
                onClick={() => openLightbox(obra.images, obra.title)}
                index={index}
                isInView={isInView}
              />
            ))}

          {activeCategory === 'oleo' &&
            oleos.map((obra, index) => (
              <ImageCard
                key={obra.id}
                image={obra.image}
                title={obra.title}
                technique={obra.technique}
                onClick={() => openLightbox(obra.image, obra.title)}
                index={index}
                isInView={isInView}
              />
            ))}

          {activeCategory === 'acuarela' &&
            acuarelas.map((obra, index) => (
              <ImageCard
                key={obra.id}
                image={obra.image}
                title={obra.title}
                technique={obra.technique}
                onClick={() => openLightbox(obra.image, obra.title)}
                index={index}
                isInView={isInView}
              />
            ))}

          {activeCategory === 'digital' &&
            activeCollection === 'skulls' &&
            skullsCollection.map((obra, index) => (
              <ImageCard
                key={obra.id}
                image={obra.image}
                title={obra.title}
                technique="Arte Digital"
                onClick={() => openLightbox(obra.image, obra.title)}
                index={index}
                isInView={isInView}
              />
            ))}

          {activeCategory === 'digital' &&
            activeCollection === 'divino' &&
            divinoEternoCollection.map((obra, index) => (
              <ImageCard
                key={obra.id}
                image={obra.image}
                title={obra.title}
                technique="Arte Digital"
                onClick={() => openLightbox(obra.image, obra.title)}
                index={index}
                isInView={isInView}
              />
            ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <Lightbox
          images={lightbox.images}
          currentIndex={currentImageIndex}
          title={lightbox.title}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}
