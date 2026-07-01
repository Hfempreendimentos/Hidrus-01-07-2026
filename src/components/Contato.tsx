import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';

const EMAIL = 'contato@hidrusbrasil.com.br';
const PHONE = '+55(67)98408-7075';
const WHATSAPP_NUMBER = '556784087075';

export default function Contato() {
  const [form, setForm] = useState({ nome: '', empresa: '', email: '', telefone: '', mensagem: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent('Solicitação de Orçamento - Hidrus');
    const body = encodeURIComponent(
      `Nome: ${form.nome}\nEmpresa: ${form.empresa}\nE-mail: ${form.email}\nTelefone: ${form.telefone}\n\nMensagem:\n${form.mensagem}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="py-20 bg-white">
      <div className="container-hidrus">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="section-label mb-4">Entre em Contato</div>
          <h2 className="section-title mb-4">
            Solicite seu <span className="text-gradient-green">Orçamento</span>
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            Nossa equipe técnica entrará em contato em até 24 horas úteis para apresentar a melhor solução para o seu projeto.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 items-start">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <div className="card-hidrus p-5 flex items-start gap-4">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold text-hidrus-text text-sm">Telefones</div>
                <div className="text-hidrus-text text-sm">(67) 3341-1564</div>
                <div className="text-hidrus-text text-sm">(67) 3349-0161</div>
              </div>
            </div>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de solicitar um orçamento.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hidrus p-5 flex items-start gap-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold text-hidrus-text text-sm">WhatsApp</div>
                <div className="text-hidrus-text text-sm">{PHONE}</div>
                <div className="text-hidrus-muted text-xs">Clique para conversar</div>
              </div>
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="card-hidrus p-5 flex items-start gap-4 hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 cursor-pointer"
            >
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Mail size={18} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold text-hidrus-text text-sm">E-mail</div>
                <div className="text-hidrus-text text-sm">{EMAIL}</div>
                <div className="text-hidrus-muted text-xs">Resposta em até 24h</div>
              </div>
            </a>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card-hidrus p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-hidrus-text text-sm font-medium mb-1.5">Nome *</label>
                  <input
                    type="text"
                    required
                    value={form.nome}
                    onChange={(e) => setForm({ ...form, nome: e.target.value })}
                    className="w-full px-4 py-3 bg-hidrus-bg border border-hidrus-border rounded-2xl text-hidrus-text text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-hidrus-text text-sm font-medium mb-1.5">Empresa</label>
                  <input
                    type="text"
                    value={form.empresa}
                    onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                    className="w-full px-4 py-3 bg-hidrus-bg border border-hidrus-border rounded-2xl text-hidrus-text text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    placeholder="Nome da empresa"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-hidrus-text text-sm font-medium mb-1.5">E-mail *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 bg-hidrus-bg border border-hidrus-border rounded-2xl text-hidrus-text text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    placeholder="seu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-hidrus-text text-sm font-medium mb-1.5">Telefone</label>
                  <input
                    type="tel"
                    value={form.telefone}
                    onChange={(e) => setForm({ ...form, telefone: e.target.value })}
                    className="w-full px-4 py-3 bg-hidrus-bg border border-hidrus-border rounded-2xl text-hidrus-text text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200"
                    placeholder="(00) 00000-0000"
                  />
                </div>
              </div>

              <div>
                <label className="block text-hidrus-text text-sm font-medium mb-1.5">Mensagem *</label>
                <textarea
                  required
                  rows={5}
                  value={form.mensagem}
                  onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                  className="w-full px-4 py-3 bg-hidrus-bg border border-hidrus-border rounded-2xl text-hidrus-text text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all duration-200 resize-none"
                  placeholder="Descreva seu projeto ou necessidade..."
                />
              </div>

              <button type="submit" className="btn-primary w-full justify-center py-4">
                Enviar Mensagem
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
