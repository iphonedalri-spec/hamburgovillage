
import React from 'react';
import { ChevronDown, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with zoom effect - Imagem de condomínio horizontal de luxo */}
      <div className="absolute inset-0 z-0">
        <img 
          src="../img/capa.webp" 
          alt="Hamburgo Village Landscape" 
          className="w-full h-full object-cover animate-[scale_20s_ease-in-out_infinite]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/90"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center text-white mt-20">
        <div className="inline-flex items-center space-x-2 text-gold mb-6 uppercase tracking-[0.4em] text-[10px] md:text-xs font-medium">
          <MapPin size={16} />
          <span>Hamburgo Velho • Novo Hamburgo</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light mb-8 leading-tight tracking-tight">
          Hamburgo Village <br/> 
          <span className="italic font-light text-gold/90">The Place</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-white/70 font-light mb-12 leading-relaxed">
          O privilégio de viver em um condomínio fechado que une a sofisticação moderna ao charme histórico de Hamburgo Velho. Lotes exclusivos com infraestrutura completa.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
          <a 
            href="#contato" 
            className="w-full sm:w-auto px-10 py-5 bg-gold text-black font-medium uppercase tracking-widest text-xs hover:bg-white transition-all duration-300 shadow-2xl"
          >
            Consultar Tabela de Lotes
          </a>
          <a 
            href="#sobre" 
            className="w-full sm:w-auto px-10 py-5 border border-white/30 text-white font-light uppercase tracking-widest text-xs hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
          >
            Conheça o Clube Social
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown size={32} />
      </div>

      <style>{`
        @keyframes scale {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
