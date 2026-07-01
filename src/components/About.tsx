import { motion } from 'framer-motion';
import { Award, BarChart3, Package, Headphones } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Mais de 15 anos de experiência',
    desc: 'Atuando no mercado ambiental com excelência e inovação constante.',
  },
  {
    icon: BarChart3,
    title: 'Projetos em diversos segmentos',
    desc: 'Indústrias, condomínios, fazendas, postos de combustível e muito mais.',
  },
  {
    icon: Package,
    title: 'Equipamentos de alta performance',
    desc: 'Linha completa de equipamentos projetados para máxima eficiência.',
  },
  {
    icon: Headphones,
    title: 'Atendimento técnico especializado',
    desc: 'Equipe dedicada para suporte em todas as etapas do projeto.',
  },
];

export default function About() {
  return (
    <section id="quem-somos" className="py-20 bg-hidrus-bg">
      <div className="container-hidrus">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left — Main card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-[28px] overflow-hidden h-full min-h-[480px] lg:min-h-[560px]"
          >
            <img
              src="https://i.ibb.co/rftXMZxG/pantanal.webp"
              alt="Hidrus — Especialistas em Saneamento"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </motion.div>

          {/* Right — 4 stacked cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            <div className="mb-2">
              <div className="section-label mb-3">Nossa Atuação</div>
              <h3 className="text-2xl font-medium text-hidrus-text">
                Tecnologia e sustentabilidade em cada projeto
              </h3>
            </div>

            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                className="card-hidrus p-6 flex gap-5 items-start group"
              >
                <div className="w-11 h-11 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
                  <item.icon size={20} className="text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-hidrus-text mb-1">{item.title}</h4>
                  <p className="text-hidrus-muted text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
