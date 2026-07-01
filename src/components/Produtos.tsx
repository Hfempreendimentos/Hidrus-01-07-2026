import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const WHATSAPP_NUMBER = '556784087075';
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}?text=`;

const produtos = [
  {
    title: 'Tratamento Compacto de Efluentes',
    desc: 'Sistema integrado para tratamento completo de efluentes industriais em módulo compacto de fácil instalação.',
    img: 'https://i.ibb.co/67TppBsv/3.jpg',
    tag: 'Industrial',
  },
  {
    title: 'Compact System Hidrus',
    desc: 'Sistema compacto de tratamento de efluentes Hidrus 100% biológico. Equipamento leve, resistente e inovador.',
    img: 'https://i.ibb.co/YBFB3tqJ/compact-system.webp',
    tag: 'Saneamento',
  },
  {
    title: 'Condicionador Magnético de Água',
    desc: 'Tecnologia magnética para tratamento físico da água, reduzindo incrustações e corrosão sem uso de químicos.',
    img: 'https://i.ibb.co/gb3dBJXM/4.jpg',
    tag: 'Inovação',
  },
  {
    title: 'Reator Anaeróbio',
    desc: 'Reator de manta de lodo (UASB) para digestão anaeróbia de alta eficiência com baixo consumo energético.',
    img: 'https://i.ibb.co/NdCh8sB8/5.jpg',
    tag: 'Industrial',
  },
  {
    title: 'Tratamento Compacto de Esgoto',
    desc: 'Módulo compacto para tratamento de esgoto doméstico em condomínios, pousadas e propriedades rurais.',
    img: 'https://i.ibb.co/60CW0CbL/6.jpg',
    tag: 'Doméstico',
  },
  {
    title: 'Filtro de Carvão Ativado',
    desc: 'Sistema de filtração com carvão ativado granular para remoção de cloro, odores e compostos orgânicos.',
    img: 'https://i.ibb.co/ynn7ZRVh/7.webp',
    tag: 'Filtração',
  },
  {
    title: 'Filtro Biológico Tipo Difusor',
    desc: 'Filtro aeróbio com difusão de ar para tratamento secundário de efluentes por processo biológico.',
    img: 'https://i.ibb.co/MxbBxvn7/8.jpg',
    tag: 'Biológico',
  },
  {
    title: 'Caixa Separadora de Água e Óleo',
    desc: 'Separador gravitacional para remoção de óleos e graxas em efluentes de postos de combustível e garagens.',
    img: 'https://i.ibb.co/gMvHP72G/9.jpg',
    tag: 'Industrial',
  },
  {
    title: 'Tratamento Biológico de Esgoto',
    desc: 'Sistema completo de tratamento biológico por lodo ativado para remoção de matéria orgânica e nutrientes.',
    img: 'https://i.ibb.co/kggP6zZC/10-2.webp',
    tag: 'Biológico',
  },
  {
    title: 'Elevatória com cesto seletor de resíduos e desarenador',
    desc: 'Processo 100% natural, baseado na otimização dos processos naturais, sem a necessidade de produtos químicos.',
    img: 'https://i.ibb.co/hxgthYWB/filtro-com-cest.webp',
    tag: 'Biológico',
  },
  {
    title: 'Recheio Plástico para Filtros Biológicos',
    desc: 'Biomídia de alta área superficial para crescimento microbiano, maximizando a eficiência do tratamento biológico.',
    img: 'https://i.ibb.co/hRxG0c5s/1.jpg',
    tag: 'Filtração',
  },
];

const tagColors: Record<string, string> = {
  Filtração: 'bg-sky-50 text-sky-600',
  Saneamento: 'bg-emerald-50 text-emerald-600',
  Industrial: 'bg-blue-50 text-blue-600',
  Inovação: 'bg-violet-50 text-violet-600',
  Doméstico: 'bg-amber-50 text-amber-600',
  Biológico: 'bg-primary/10 text-primary',
};

export default function Produtos() {
  return (
    <section id="produtos" className="py-20 bg-hidrus-bg">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Linha de Produtos</div>
          <h2 className="section-title mb-4">
            Produtos <span className="text-gradient-green">Hidrus</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Conheça nossa linha completa de equipamentos e sistemas para tratamento ambiental, desenvolvidos com a mais alta tecnologia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {produtos.map((produto, i) => (
            <motion.div
              key={produto.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="group bg-white rounded-[20px] border border-hidrus-border overflow-hidden hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
                <img
                  src={produto.img}
                  alt={produto.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${tagColors[produto.tag] || 'bg-primary/10 text-primary'}`}>
                    {produto.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-semibold text-hidrus-text text-sm leading-snug mb-2 font-sans">
                  {produto.title}
                </h3>
                <p className="text-hidrus-muted text-xs leading-relaxed mb-4">
                  {produto.desc}
                </p>
                <a
                  href={`${WHATSAPP_BASE}${encodeURIComponent(`Olá! Gostaria de saber mais sobre: ${produto.title}`)}`}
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
