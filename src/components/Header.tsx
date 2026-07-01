import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Soluções', href: '#solucoes' },
  { label: 'Produtos', href: '#produtos' },
  { label: 'Catálogo', href: '#catalogo' },
  { label: 'Contato', href: '#contato' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/96 backdrop-blur-xl shadow-[0_2px_24px_rgba(0,120,204,0.08)]'
            : 'bg-[#F0F5FA]/70 backdrop-blur-sm'
        }`}
      >
        <div className="container-hidrus">
          <div className="flex items-center justify-between h-[72px] lg:h-[80px]">
            {/* Logo */}
            <a href="#home" className="flex-shrink-0">
              <img
                src="https://i.ibb.co/DPTH53k9/Logo-Hidrus-oficial.png"
                alt="Hidrus Tecnologia Ambiental"
                className="h-12 lg:h-14 w-auto object-contain"
              />
            </a>

            {/* Desktop Nav — always dark blue */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setActiveLink(link.label)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-xl group ${
                    activeLink === link.label
                      ? 'text-primary'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-4 right-4 h-0.5 bg-primary rounded-full transition-all duration-300 ${
                      activeLink === link.label ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="https://wa.me/556784087075?text=Olá! Gostaria de solicitar um orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-sm"
              >
                Solicitar Orçamento
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl text-secondary transition-colors hover:text-primary"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed top-[72px] left-0 right-0 z-40 bg-white/98 backdrop-blur-xl shadow-xl border-t border-hidrus-border"
          >
            <div className="container-hidrus py-4">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => { setActiveLink(link.label); setMobileOpen(false); }}
                  className="flex items-center py-3 px-4 text-secondary font-medium hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-200"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-3 pb-2 px-4">
                <a href="#contato" onClick={() => setMobileOpen(false)} className="btn-primary w-full justify-center">
                  Solicitar Orçamento
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
