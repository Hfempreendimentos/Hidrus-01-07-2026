import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const catalogItems = [
  {
    title: 'Caixa Separadora de Água e Óleo',
    img: 'https://i.ibb.co/v6cpYr0L/1-5.webp',
  },
  {
    title: 'Filtro para Remoção de Produtos Agressivos',
    img: 'https://i.ibb.co/MDdjsQs8/2-5.webp',
  },
  {
    title: 'Recheio Plástico para Filtros Biológicos',
    img: 'https://i.ibb.co/qV3bFxq/3-6.webp',
  },
  {
    title: 'Filtro de Carvão Ativado',
    img: 'https://i.ibb.co/6RRn4Wrh/4-5.webp',
  },
  {
    title: 'Condicionador Magnético de Água',
    img: 'https://i.ibb.co/KMLp3bs/5-4.webp',
  },
];

const WHATSAPP_NUMBER = '556784087075';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

export default function Catalogo() {
  return (
    <section id="catalogo" className="py-20 bg-white overflow-hidden">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Nosso Catálogo</div>
          <h2 className="section-title mb-4">
            Alguns itens em nosso <span className="text-gradient-green">Catálogo</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Confira alguns dos produtos disponíveis em nosso catálogo de soluções ambientais.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {catalogItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group bg-hidrus-bg rounded-[20px] border border-hidrus-border overflow-hidden hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="relative overflow-hidden" style={{ aspectRatio: '1/1' }}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-hidrus-text text-sm leading-snug mb-3 font-sans">
                  {item.title}
                </h3>
                <a
                  href={`${WHATSAPP_BASE}${encodeURIComponent(`Olá! Gostaria de saber mais sobre: ${item.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-primary font-medium text-xs hover:gap-2.5 transition-all duration-200"
                >
                  Saiba Mais
                  <ArrowRight size={13} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
