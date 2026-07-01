import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Users, Package, MapPin } from 'lucide-react';

function useCountUp(end: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, start]);

  return count;
}

const stats = [
  { icon: TrendingUp, value: 25, suffix: '+', label: 'Anos de Experiência', desc: 'No mercado ambiental' },
  { icon: Package, value: 500, suffix: '+', label: 'Projetos Executados', desc: 'Em todo o Brasil' },
  { icon: Users, value: 300, suffix: '+', label: 'Clientes Atendidos', desc: 'Satisfeitos com os resultados' },
  { icon: MapPin, value: 18, suffix: '', label: 'Estados Atendidos', desc: 'Presença nacional' },
];

function StatCard({ stat, trigger }: { stat: typeof stats[0]; trigger: boolean }) {
  const count = useCountUp(stat.value, 2000, trigger);
  return (
    <div className="flex flex-col items-center text-center p-8 group">
      <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
        <stat.icon size={24} className="text-primary group-hover:text-white transition-colors duration-300" />
      </div>
      <div className="text-5xl font-medium text-hidrus-text mb-2">
        {count}{stat.suffix}
      </div>
      <div className="font-semibold text-hidrus-text mb-1">{stat.label}</div>
      <div className="text-hidrus-muted text-sm">{stat.desc}</div>
    </div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="py-20 bg-hidrus-bg">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Números que impressionam</div>
          <h2 className="section-title mb-4">
            Por que escolher a <span className="text-gradient-green">Hidrus?</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Mais de uma década de excelência em projetos ambientais, construindo um legado de resultados concretos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-[28px] border border-hidrus-border shadow-card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-hidrus-border"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.1 }}
            >
              <StatCard stat={stat} trigger={isInView} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
