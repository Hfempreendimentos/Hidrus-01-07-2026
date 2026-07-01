import Header from './components/Header';
import Hero from './components/Hero';
import Diferenciais from './components/Diferenciais';
import About from './components/About';
import Solucoes from './components/Solucoes';
import Produtos from './components/Produtos';
import Segmentos from './components/Segmentos';
import Catalogo from './components/Catalogo';
import Stats from './components/Stats';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Contato from './components/Contato';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-hidrus-bg font-sans">
      <Header />
      <main>
        <Hero />
        <Diferenciais />
        <About />
        <Solucoes />
        <Produtos />
        <Segmentos />
        <Catalogo />
        <Stats />
        <FAQ />
        <CTA />
        <Contato />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
