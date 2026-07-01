import { motion } from 'framer-motion';
import { Youtube, Phone, Mail, ArrowRight } from 'lucide-react';

const produtos = [
  'Tanque Séptico',
  'Reator Anaeróbio',
  'Filtro Biológico',
  'Tratamento de Efluentes',
  'Tratamento de Água',
  'Caixa Separadora SAO',
];

export default function Footer() {
  return (
    <footer className="bg-[#071220] text-white">
      <div className="container-hidrus py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#home">
              <img
                src="https://i.ibb.co/DPTH53k9/Logo-Hidrus-oficial.png"
                alt="Hidrus Tecnologia Ambiental"
                className="h-10 w-auto object-contain mb-5"
              />
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Especialistas em soluções ambientais para tratamento de água e efluentes. Tecnologia, sustentabilidade e engenharia a serviço do meio ambiente.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.youtube.com/channel/UC32gPJ9SDfZKUsvGtpkqkNg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-primary rounded-xl flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5"
              >
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Produtos */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm">Produtos</h4>
            <ul className="space-y-2.5">
              {produtos.map((p) => (
                <li key={p}>
                  <a
                    href="#produtos"
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1.5 group transition-colors duration-200"
                  >
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-5 text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a
                  href="https://wa.me/556784087075?text=Olá! Gostaria de saber mais sobre os produtos Hidrus."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  +55(67)98408-7075
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:contato@hidrusbrasil.com.br" className="text-white/60 hover:text-white text-sm transition-colors">
                  contato@hidrusbrasil.com.br
                </a>
              </li>
            </ul>

            <div className="mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-white/70 text-xs mb-3">Solicite um orçamento agora</p>
              <a
                href="https://wa.me/556784087075?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300"
              >
                Solicitar Orçamento
                <ArrowRight size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © 2026 Hidrus Tecnologia Ambiental. Todos os direitos reservados.
          </p>
          <p className="text-white/40 text-xs">
            Desenvolvido com excelência para o meio ambiente.
          </p>
        </div>
      </div>
    </footer>
  );
}
