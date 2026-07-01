import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    q: 'Quais regiões a Hidrus atende?',
    a: 'A Hidrus atende todo o território nacional. Nossa equipe técnica realiza projetos, fornecimentos e instalações em todos os estados do Brasil, com estrutura logística para atender desde grandes centros urbanos até áreas rurais remotas.',
  },
  {
    q: 'A empresa realiza instalação dos sistemas?',
    a: 'Sim! A Hidrus oferece serviço completo: desde o projeto técnico, fornecimento dos equipamentos até a instalação e comissionamento. Também treinamos a equipe do cliente para operação e manutenção dos sistemas.',
  },
  {
    q: 'Os sistemas são personalizados conforme a necessidade?',
    a: 'Absolutamente. Cada projeto é único. Realizamos um diagnóstico completo da sua necessidade — tipo de efluente, volume, características físico-químicas e legislação local — para dimensionar a solução ideal para o seu caso.',
  },
  {
    q: 'A Hidrus oferece manutenção preventiva e corretiva?',
    a: 'Sim, oferecemos contratos de manutenção preventiva periódica e atendimento corretivo em situações de emergência. Nossa equipe técnica está disponível para garantir a continuidade operacional do seu sistema.',
  },
  {
    q: 'Como solicitar um orçamento?',
    a: 'Você pode solicitar seu orçamento pelo formulário de contato neste site, pelo WhatsApp, por e-mail ou por telefone. Nossa equipe comercial entrará em contato em até 24 horas úteis para dar início ao processo de diagnóstico e proposta técnica.',
  },
];

function FAQItem({ faq, idx }: { faq: typeof faqs[0]; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: idx * 0.08 }}
      className={`bg-white rounded-[20px] border transition-all duration-300 overflow-hidden ${
        open ? 'border-primary/30 shadow-card' : 'border-hidrus-border hover:border-primary/20'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left gap-4"
      >
        <span className={`font-semibold text-base transition-colors duration-200 ${open ? 'text-primary' : 'text-hidrus-text'}`}>
          {faq.q}
        </span>
        <div className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-300 ${
          open ? 'bg-primary text-white' : 'bg-hidrus-bg text-hidrus-muted hover:bg-primary/10 hover:text-primary'
        }`}>
          {open ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 text-hidrus-muted text-sm leading-relaxed">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section className="py-20 bg-white">
      <div className="container-hidrus">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-label mb-4">Dúvidas Frequentes</div>
            <h2 className="section-title mb-4">
              Perguntas <span className="text-gradient-green">Frequentes</span>
            </h2>
            <p className="section-subtitle">
              Encontre respostas para as principais dúvidas sobre nossos serviços e soluções.
            </p>
            <div className="mt-8 p-6 bg-primary/5 rounded-[20px] border border-primary/15">
              <p className="text-hidrus-text font-medium mb-2">Não encontrou sua resposta?</p>
              <p className="text-hidrus-muted text-sm mb-4">Fale diretamente com um de nossos especialistas.</p>
              <a
                href="https://wa.me/556784087075?text=Olá! Gostaria de falar com um especialista."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Falar com Especialista
              </a>
            </div>
          </motion.div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} idx={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
