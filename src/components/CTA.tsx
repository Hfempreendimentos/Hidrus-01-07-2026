import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-8 bg-hidrus-bg">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[40px] overflow-hidden"
        >
          {/* Background image */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'url(https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=1600)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/75 to-black/65" />
          {/* Green tint */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-primary/20 to-transparent" />

          {/* Blur orbs */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-[120px] opacity-25 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent rounded-full blur-[100px] opacity-20 pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 py-20 px-8 lg:px-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6"
            >
              <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              <span className="text-white/80 text-sm font-medium">Pronto para começar?</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-4xl lg:text-5xl xl:text-6xl font-medium text-white leading-tight mb-4"
            >
              Transforme seu Projeto<br />
              <span className="text-accent">Ambiental com a Hidrus</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-white/70 text-lg max-w-2xl mx-auto mb-10"
            >
              Soluções eficientes para água, efluentes e saneamento ambiental. Atendimento em todo o Brasil.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="https://wa.me/556784087075?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,120,204,0.5)] hover:-translate-y-0.5"
              >
                Solicitar Orçamento
                <ArrowRight size={18} />
              </a>
              <a
                href="https://wa.me/556784087075?text=Olá! Gostaria de saber mais sobre os produtos Hidrus."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 glass text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
