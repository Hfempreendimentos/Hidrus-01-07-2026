import { motion } from 'framer-motion';
import { Droplets, FlaskConical, Container, Wind, Filter, SeparatorHorizontal, Beaker, Search } from 'lucide-react';

const solucoes = [
  {
    icon: Droplets,
    title: 'Tratamento de Efluentes',
    desc: 'Sistemas completos para tratamento e destinação adequada de efluentes industriais e domésticos.',
    tag: 'Industrial',
  },
  {
    icon: FlaskConical,
    title: 'Tratamento de Água',
    desc: 'Soluções avançadas para potabilização e tratamento de água para consumo e processos.',
    tag: 'Residencial',
  },
  {
    icon: Container,
    title: 'Tanques Sépticos',
    desc: 'Tanques de alta durabilidade para coleta e tratamento primário de esgoto doméstico.',
    tag: 'Doméstico',
  },
  {
    icon: Wind,
    title: 'Reatores Anaeróbios',
    desc: 'Tecnologia de biodigestão anaeróbia de alta eficiência para redução de DBO e DQO.',
    tag: 'Industrial',
  },
  {
    icon: Filter,
    title: 'Filtros Biológicos',
    desc: 'Filtros de biomídia para polimento terciário e remoção avançada de contaminantes.',
    tag: 'Avançado',
  },
  {
    icon: SeparatorHorizontal,
    title: 'Separadores Água e Óleo',
    desc: 'Equipamentos eficientes para separação de óleo e graxas em efluentes industriais.',
    tag: 'Industrial',
  },
  {
    icon: Beaker,
    title: 'Filtração Especial',
    desc: 'Sistemas de filtração com carvão ativado e mídias especiais para casos específicos.',
    tag: 'Especializado',
  },
  {
    icon: Search,
    title: 'Consultoria Ambiental',
    desc: 'Suporte técnico especializado para licenciamento, projetos e conformidade ambiental.',
    tag: 'Consultoria',
  },
];

const tagColors: Record<string, string> = {
  Industrial: 'bg-blue-50 text-blue-600',
  Residencial: 'bg-emerald-50 text-emerald-600',
  Doméstico: 'bg-amber-50 text-amber-600',
  Avançado: 'bg-purple-50 text-purple-600',
  Especializado: 'bg-rose-50 text-rose-600',
  Consultoria: 'bg-primary/10 text-primary',
};

export default function Solucoes() {
  return (
    <section id="solucoes" className="py-20 bg-white">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Portfólio Completo</div>
          <h2 className="section-title mb-4">
            Todas as <span className="text-gradient-green">Soluções Hidrus</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Do diagnóstico à implantação, oferecemos um portfólio completo de soluções para cada necessidade ambiental.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {solucoes.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              className="group relative bg-hidrus-bg rounded-[20px] border border-hidrus-border p-6 hover:bg-white hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
            >
              {/* Hover accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-[20px]" />

              <div className="w-12 h-12 bg-white rounded-2xl border border-hidrus-border flex items-center justify-center mb-4 group-hover:bg-primary group-hover:border-primary transition-all duration-300 shadow-card">
                <item.icon size={20} className="text-primary group-hover:text-white transition-colors duration-300" />
              </div>

              <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${tagColors[item.tag]}`}>
                {item.tag}
              </span>

              <h3 className="font-semibold text-hidrus-text mb-2 text-sm leading-snug font-sans">{item.title}</h3>
              <p className="text-hidrus-muted text-xs leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
