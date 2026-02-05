
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-black font-sans font-light">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Intro Section */}
        <section id="sobre" className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-gold/10 -z-10 rounded-full blur-3xl"></div>
              <img 
                src="img/foto-section2.webp" 
                alt="Infraestrutura Hamburgo Village" 
                className="w-full h-auto shadow-2xl transition-all duration-700"
              />
              <div className="absolute bottom-10 -right-10 bg-dark-900 p-10 hidden md:block border-l-4 border-gold">
                <span className="text-4xl font-light text-gold block mb-2 leading-none italic">Elite</span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-medium">Condomínio Fechado</span>
              </div>
            </div>
            
            <div className="space-y-8">
              <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-medium block">The Place to be</span>
              <h2 className="text-5xl font-light leading-tight tracking-tighter">Onde a tranquilidade do campo encontra a cidade.</h2>
              <div className="space-y-4">
                <p className="text-gray-600 text-lg font-light leading-relaxed">
                  O Hamburgo Village - The Place foi concebido para quem não abre mão da liberdade. Localizado no Bairro Hamburgo Velho, o condomínio oferece lotes amplos e uma infraestrutura de lazer digna dos melhores resorts do mundo.
                </p>
                <p className="text-gray-400 leading-relaxed italic font-light">
                  "Sua família merece o espaço e a segurança de um projeto que valoriza o tempo e o bem-estar."
                </p>
              </div>
              <div className="pt-6 flex items-center space-x-6">
                <div className="h-px bg-gold/30 w-16"></div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-gray-400">Village</span>
              </div>
            </div>
          </div>
        </section>

        <Features />
        
        {/* Large Quote */}
        <section className="relative py-48 bg-fixed bg-center bg-cover flex items-center justify-center overflow-hidden" style={{ backgroundImage: "url('img/fundo-section3.webp')" }}>
          <div className="absolute inset-0 bg-black/85"></div>
          <div className="relative z-10 text-center text-white px-6">
            <h2 className="text-4xl md:text-6xl font-light max-w-4xl mx-auto leading-tight italic">
              A arte de viver bem começa pela escolha do lugar certo.
            </h2>
            <div className="mt-8 h-1 w-20 bg-gold mx-auto"></div>
          </div>
        </section>

        <Gallery />

        <ContactForm />
      </main>

      <Footer />
      
      {/* Floating WhatsApp */}
      <a 
        href="https://wa.link/1r4kmn" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-10 right-10 z-[100] bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
      </a>
    </div>
  );
};

export default App;
