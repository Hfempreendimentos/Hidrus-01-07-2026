import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const items = [
  'Soluções Ambientais',
  'Tratamento de Efluentes',
  'Tratamento de Água',
  'Engenharia Ambiental',
  'Atendimento Nacional',
  'Projetos Personalizados',
];

export default function CredentialStrip() {
  return (
    <section className="py-6 bg-hidrus-bg overflow-hidden">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-[24px] border border-hidrus-border shadow-card px-6 py-5 overflow-hidden"
        >
          <div className="flex items-center gap-6 overflow-x-auto scrollbar-hide">
            {/* Duplicate for seamless scroll on desktop */}
            <div className="flex items-center gap-6 flex-nowrap min-w-max">
              {[...items, ...items].map((item, i) => (
                <div key={i} className="flex items-center gap-2 flex-shrink-0">
                  <div className="w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={12} className="text-primary" />
                  </div>
                  <span className="text-hidrus-text font-medium text-sm whitespace-nowrap">{item}</span>
                  {i < items.length * 2 - 1 && (
                    <div className="w-1 h-1 bg-hidrus-border rounded-full ml-4 flex-shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
