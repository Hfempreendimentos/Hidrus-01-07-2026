import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

const projetos = [
  {
    title: 'ETE Industrial — São Paulo',
    desc: 'Estação de Tratamento de Efluentes para indústria alimentícia',
    img: 'https://images.pexels.com/photos/3825570/pexels-photo-3825570.jpeg?auto=compress&cs=tinysrgb&w=700',
    size: 'large',
  },
  {
    title: 'Sistema Compacto — Minas Gerais',
    desc: 'Tratamento de esgoto para condomínio rural',
    img: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=500',
    size: 'small',
  },
  {
    title: 'Reator UASB — Paraná',
    desc: 'Biodigestão anaeróbia para frigorífico',
    img: 'https://images.pexels.com/photos/2480807/pexels-photo-2480807.jpeg?auto=compress&cs=tinysrgb&w=500',
    size: 'small',
  },
  {
    title: 'Estação Municipal — Goiás',
    desc: 'ETA para abastecimento de água potável',
    img: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=500',
    size: 'small',
  },
  {
    title: 'Filtros Biológicos — Rio de Janeiro',
    desc: 'Polimento terciário para efluentes industriais',
    img: 'https://images.pexels.com/photos/2310904/pexels-photo-2310904.jpeg?auto=compress&cs=tinysrgb&w=700',
    size: 'large',
  },
  {
    title: 'SAO — Posto Combustível',
    desc: 'Separação de água e óleo em rede de postos',
    img: 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=500',
    size: 'small',
  },
];

export default function Projetos() {
  return (
    <section id="projetos" className="py-20 bg-white">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Cases de Sucesso</div>
          <h2 className="section-title mb-4">
            Projetos <span className="text-gradient-green">Realizados</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Conheça alguns dos projetos que entregamos em todo o Brasil, cada um com uma solução única e eficiente.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projetos.map((projeto, i) => (
            <motion.div
              key={projeto.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`group relative rounded-[20px] overflow-hidden cursor-pointer ${
                projeto.size === 'large' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
              style={{ aspectRatio: projeto.size === 'large' ? '16/9' : '4/3' }}
            >
              <img
                src={projeto.img}
                alt={projeto.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-medium text-base lg:text-lg mb-1">{projeto.title}</h3>
                  <p className="text-white/70 text-sm">{projeto.desc}</p>
                </div>
              </div>

              {/* View icon */}
              <div className="absolute top-4 right-4 w-9 h-9 bg-white/15 backdrop-blur-sm rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 border border-white/20">
                <Eye size={16} className="text-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
