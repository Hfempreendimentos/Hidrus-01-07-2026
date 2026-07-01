import { motion } from 'framer-motion';
import { ArrowRight, Leaf, ShieldCheck, Users, Building2, MapPin } from 'lucide-react';

const stats = [
  { icon: ShieldCheck, value: '25+', label: 'Anos de experiência' },
  { icon: Users, value: '500+', label: 'Projetos executados' },
  { icon: Building2, value: '300+', label: 'Clientes atendidos' },
  { icon: MapPin, value: '18', label: 'Estados atendidos' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-white overflow-hidden flex flex-col">
      {/* Right-side image */}
      <div className="absolute inset-y-0 right-0 w-[62%] pointer-events-none hidden lg:block">
        <img
          src="https://i.ibb.co/zhZd2dWj/Chat-GPT-Image-13-de-jun-de-2026-17-15-45.webp"
          alt="Tratamento de água"
          className="w-full h-full object-cover object-center"
        />
        {/* Fade left edge into white */}
        <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white to-transparent" />
      </div>

      {/* Mobile background image */}
      <div className="absolute inset-0 lg:hidden">
        <img
          src="https://i.ibb.co/zhZd2dWj/Chat-GPT-Image-13-de-jun-de-2026-17-15-45.webp"
          alt="Tratamento de água"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-white/80" />
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="container-hidrus w-full">
          <div className="max-w-[560px] pt-36 pb-16 lg:pt-44 lg:pb-20">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 border border-hidrus-border bg-white text-hidrus-muted px-4 py-2 rounded-full text-xs font-medium mb-8 uppercase tracking-widest"
            >
              <Leaf size={13} className="text-emerald-500" />
              Tecnologia Ambiental de Alto Desempenho
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] mb-6 text-[#0d1b2e]"
            >
              Soluções Inteligentes para{' '}
              <span className="text-primary">Tratamento de Água e Efluentes</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="text-hidrus-muted text-base lg:text-lg leading-relaxed mb-10 max-w-[480px]"
            >
              Projetamos, fornecemos e implantamos sistemas ambientais para indústrias,
              condomínios, propriedades rurais, prefeituras e empreendimentos de todo o Brasil.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-700 text-white font-medium px-7 py-3.5 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,120,204,0.35)] hover:-translate-y-0.5 active:scale-95 text-base"
              >
                Solicitar Orçamento
                <ArrowRight size={17} />
              </a>
              <a
                href="#solucoes"
                className="inline-flex items-center justify-center gap-2 border border-hidrus-border text-hidrus-text hover:border-primary hover:text-primary font-medium px-7 py-3.5 rounded-2xl transition-all duration-300 hover:-translate-y-0.5 active:scale-95 text-base bg-white/80 backdrop-blur-sm"
              >
                Conheça nossas soluções
                <ArrowRight size={17} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="relative z-10 w-full"
      >
        <div className="container-hidrus">
          <div className="bg-white rounded-t-[28px] border border-b-0 border-hidrus-border shadow-card grid grid-cols-2 lg:grid-cols-4 divide-x divide-hidrus-border">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.07, duration: 0.4 }}
                className="flex items-center gap-4 px-6 py-5"
              >
                <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <stat.icon size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-2xl font-medium text-hidrus-text leading-none">{stat.value}</div>
                  <div className="text-hidrus-muted text-xs mt-1">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
