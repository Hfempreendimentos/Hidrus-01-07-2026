import { motion } from 'framer-motion';
import { Factory, Building2, TreePine, Building, Hotel, Fuel } from 'lucide-react';

const segmentos = [
  {
    icon: Factory,
    title: 'Indústrias',
    desc: 'Tratamento de efluentes industriais, conformidade com legislação ambiental e licenciamento.',
    img: 'https://i.ibb.co/6cpMDR87/gestao-chao-de-fabrica.png',
  },
  {
    icon: Building2,
    title: 'Condomínios',
    desc: 'Sistemas compactos e eficientes para tratamento de esgoto em residências e condomínios.',
    img: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    icon: TreePine,
    title: 'Fazendas',
    desc: 'Soluções para propriedades rurais: abastecimento de água, saneamento e reúso agrícola.',
    img: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    icon: Building,
    title: 'Prefeituras',
    desc: 'Projetos de saneamento básico municipal, estações de tratamento e adutoras de água.',
    img: 'https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    icon: Hotel,
    title: 'Hotéis',
    desc: 'Sistemas para tratamento de efluentes e água potável em empreendimentos hoteleiros.',
    img: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=500',
  },
  {
    icon: Fuel,
    title: 'Postos de Combustível',
    desc: 'Separadores de água e óleo e sistemas de tratamento para postos e garagens.',
    img: 'https://i.ibb.co/bgRfSgBW/posto.webp',
  },
];

export default function Segmentos() {
  return (
    <section className="py-20 bg-hidrus-bg">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Segmentos Atendidos</div>
          <h2 className="section-title mb-4">
            Soluções para <span className="text-gradient-green">cada setor</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Atendemos desde pequenas propriedades rurais até grandes complexos industriais em todo o território nacional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {segmentos.map((seg, i) => (
            <motion.div
              key={seg.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative rounded-[20px] overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/3' }}
            >
              <img
                src={seg.img}
                alt={seg.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                    <seg.icon size={18} className="text-white" />
                  </div>
                  <h3 className="text-white font-medium text-lg font-sans">{seg.title}</h3>
                </div>
                <p className="text-white/70 text-sm leading-relaxed translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {seg.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
