import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'La Estética de la Oscuridad en el Arte Contemporáneo',
    excerpt:
      'Una reflexión sobre cómo el arte oscuro no es ausencia de luz, sino la presencia deliberada de sombras que revelan verdades incómodas.',
    date: '15 Enero 2024',
    content: `En el vasto panorama del arte contemporáneo, la estética de la oscuridad emerge como un faro inverso, atrayendo a los espectadores hacia abismos que la luz convencional evita. Artistas disruptivos como yo, que nos alejamos de las tradiciones académicas y los cánones clásicos, encontramos en las sombras un lienzo perfecto para diseccionar la complejidad humana.

No se trata de mero pesimismo; es una invitación a confrontar lo que la sociedad prefiere ignorar: la fragilidad mental, las desigualdades sistémicas o el caos existencial que subyace en nuestra era digital.

Tomemos, por ejemplo, las obras de artistas como Francis Bacon, cuyas figuras distorsionadas en fondos negros capturan la agonía del ser moderno, o las instalaciones de Kara Walker, que usan siluetas sombrías para exponer el legado del racismo.

En mi propia práctica, incorporo elementos oscuros no para horrorizar, sino para empoderar: las sombras se convierten en aliados que amplifican verdades incómodas, como la alienación en un mundo hiperconectado o la erosión de la identidad en la era de la IA.

El arte oscuro contemporáneo también se reinventa en medios no tradicionales. Desde el street art de Banksy, con sus murales nocturnos que critican el consumismo, hasta el arte digital generativo que simula abismos infinitos, la oscuridad se adapta a la disrupción tecnológica.

¿Qué verdades revela la oscuridad en tu propia vida? Al abrazar lo oscuro, no perdemos la luz; la redefinimos, haciendo del arte un espejo implacable de nuestra realidad.`,
  },
  {
    id: 2,
    title: 'Materializando lo Intangible: El Proceso Escultórico',
    excerpt:
      'Desde el concepto hasta la forma final, exploramos el viaje de transformar ideas abstractas en materia tridimensional.',
    date: '8 Enero 2024',
    content: `La escultura es, quizás, la forma de arte más íntima que existe. No hay distancia entre el artista y la obra; cada curva, cada textura, cada imperfeción lleva la huella de las manos que la crearon.

Cuando trabajo con plastilina epóxica, entro en un diálogo con el material. No impongo mi voluntad sobre él; escucho lo que quiere ser. A veces, las formas más poderosas emergen de errores felices, de momentos donde el control cede ante la intuición.

El proceso comienza siempre con una imagen mental, un fragmento de sueño o pesadilla que exige manifestarse. Pero esa imagen es solo el punto de partida. A medida que las manos trabajan, la obra evoluciona, se transforma, a veces se rebela contra su concepción original.

La plastilina epóxica es mi medio preferido porque permite esta fluidez. A diferencia del mármol o el bronce, perdona la duda, invita a la experimentación. Puedo agregar, quitar, distorsionar hasta que la forma externa refleje la verdad interna que busco expresar.

Cada escultura es un exorcismo. Al materializar lo intangible, liberamos algo que habita en las sombras del inconsciente.`,
  },
  {
    id: 3,
    title: 'Querétaro: Entre la Tradición y la Disrupción Artística',
    excerpt:
      'Cómo la escena artística queretana se reinventa constantemente, balanceando su herencia colonial con voces contemporáneas audaces.',
    date: '22 Diciembre 2023',
    content: `Querétaro es una ciudad de contrastes. Sus calles coloniales, sus templos barrocos, su historia de independencia... todo esto coexiste con una escena artística que busca romper con el pasado mientras lo honra.

Crecer como artista aquí significa navegar entre dos mundos. Por un lado, está la tradición: las expectativas de un arte "bonito", decorativo, que no incomode. Por otro, está el impulso de crear algo genuino, aunque eso signifique confrontar a tu audiencia.

La Universidad Autónoma de Querétaro fue mi puerta de entrada a este conflicto creativo. Allí aprendí las técnicas clásicas, pero también descubrí que las reglas existen para ser cuestionadas.

Hoy, Querétaro vive un renacimiento artístico. Nuevas galerías, espacios independientes, colectivos que desafían lo establecido. La ciudad que una vez fue cuna de la independencia política ahora puede ser cuna de una independencia estética.

Pero el camino no es fácil. El mercado aún favorece lo seguro, lo vendible. El verdadero desafío es mantenerse fiel a una visión artística que no busca agradar, sino transformar.`,
  },
];

function ArticleModal({ article, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 backdrop-blur-sm p-4"
      onClick={onClose}
      data-testid="article-modal"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className="relative bg-charcoal max-w-3xl max-h-[90vh] overflow-y-auto p-8 md:p-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-blood transition-colors"
          data-testid="article-modal-close"
        >
          <X size={24} />
        </button>

        <time className="text-xs uppercase tracking-wider text-gray-500 mb-4 block font-questrial">
          {article.date}
        </time>

        <h2 className="font-playfair text-2xl md:text-4xl text-bone mb-6">
          {article.title}
        </h2>

        <div className="prose prose-invert max-w-none">
          {article.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="font-questrial text-gray-300 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Blog() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedArticle, setSelectedArticle] = useState(null);

  return (
    <section
      id="blog"
      ref={ref}
      data-testid="blog-section"
      className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-charcoal"
    >
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl text-bone mb-4 text-center"
        >
          Reflexiones
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-gray-400 text-center mb-12 max-w-2xl mx-auto font-questrial"
        >
          Pensamientos sobre el proceso creativo, la estética y el arte contemporáneo
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-obsidian p-8 border border-smoke hover:border-blood/50 transition-all duration-300 group cursor-pointer hover-lift"
              onClick={() => setSelectedArticle(article)}
              data-testid={`blog-article-${article.id}`}
            >
              <time className="text-xs uppercase tracking-wider text-gray-500 mb-4 block font-questrial">
                {article.date}
              </time>
              <h3 className="font-playfair text-xl md:text-2xl text-bone mb-4 group-hover:text-blood transition-colors duration-300">
                {article.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed font-questrial text-sm">
                {article.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-blood font-questrial uppercase text-sm tracking-wider group-hover:gap-4 transition-all duration-300">
                Leer Más <ArrowRight size={16} />
              </span>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedArticle && (
          <ArticleModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
