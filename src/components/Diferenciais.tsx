import { motion } from 'framer-motion';
import { Settings2, Users, Zap, Wrench, Leaf, HeadphonesIcon } from 'lucide-react';

const cards = [
  {
    icon: Settings2,
    title: 'Projetos Personalizados',
    desc: 'Cada solução é desenvolvida sob medida para as necessidades específicas do seu projeto.',
    color: 'from-primary/10 to-primary/5',
  },
  {
    icon: Users,
    title: 'Equipe Técnica Especializada',
    desc: 'Profissionais com vasta experiência em engenharia ambiental e saneamento.',
    color: 'from-secondary/10 to-secondary/5',
  },
  {
    icon: Zap,
    title: 'Alta Eficiência',
    desc: 'Sistemas projetados para máxima performance e conformidade com legislação ambiental.',
    color: 'from-accent/10 to-accent/5',
  },
  {
    icon: Wrench,
    title: 'Baixa Manutenção',
    desc: 'Equipamentos robustos e tecnologia avançada que minimizam custos operacionais.',
    color: 'from-primary/10 to-secondary/5',
  },
  {
    icon: Leaf,
    title: 'Soluções Sustentáveis',
    desc: 'Compromisso com o meio ambiente, promovendo o uso responsável de recursos hídricos.',
    color: 'from-accent/10 to-primary/5',
  },
  {
    icon: HeadphonesIcon,
    title: 'Suporte Completo',
    desc: 'Acompanhamento técnico em todas as etapas: projeto, instalação e pós-venda.',
    color: 'from-secondary/10 to-accent/5',
  },
];

export default function Diferenciais() {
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
          <div className="section-label mb-4">
            <span>Nossos Diferenciais</span>
          </div>
          <h2 className="section-title mb-4">
            Por que a Hidrus é a <span className="text-gradient-green">escolha certa</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Combinamos tecnologia de ponta com expertise técnica para entregar as melhores soluções em tratamento ambiental do Brasil.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="card-hidrus p-7 group"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                <card.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-hidrus-text font-semibold text-lg mb-2 font-sans">{card.title}</h3>
              <p className="text-hidrus-muted text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
