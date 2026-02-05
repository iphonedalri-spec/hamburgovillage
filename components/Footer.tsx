
import React from 'react';
import { Instagram, Facebook, Linkedin, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-24 pb-12 font-sans">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1">
            <div className="text-3xl font-medium mb-6 tracking-tighter">
              <img src="../img/logo-dalri.png" alt="logo" width="60px" />
            </div>
            <p className="text-white/40 text-[13px] font-light leading-relaxed mb-10">
              Referência em imóveis de alto padrão. Unimos tradição e modernidade para oferecer as melhores oportunidades de investimento em Novo Hamburgo.
            </p>
            <div className="flex space-x-5">
              <a href="https://www.instagram.com/dalrinegociosimobiliarios/" target="_blank" className="text-white/30 hover:text-gold transition-colors"><Instagram size={20} strokeWidth={1.5} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-medium text-gold mb-10">O Empreendimento</h4>
            <ul className="space-y-4 text-[13px] font-light text-white/50">
              <li><a href="#sobre" className="hover:text-white transition-colors">Conceito The Place</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Infraestrutura</a></li>
              <li><a href="#galeria" className="hover:text-white transition-colors">Galeria de Lotes</a></li>
              <li><a href="#contato" className="hover:text-white transition-colors">Falar com Consultor</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-medium text-gold mb-10">Localização</h4>
            <ul className="space-y-4 text-[13px] font-light text-white/50">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-gold/50 shrink-0 mt-0.5" strokeWidth={1} />
                <span>Bairro Hamburgo Velho<br/>Novo Hamburgo • RS</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.4em] font-medium text-gold mb-10">Contato Dalri</h4>
            <ul className="space-y-4 text-[13px] font-light text-white/50">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold/50 shrink-0" strokeWidth={1} />
                <span>(51) 98030-1218</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold/50 shrink-0" strokeWidth={1} />
                <span>vendas@dalri.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row justify-between items-center text-[9px] text-white/20 uppercase tracking-[0.5em] font-medium">
          <p>© 2024 Dalri Negócios Imobiliários • Hamburgo Village - Cód 228</p>
          <div className="mt-6 md:mt-0 space-x-10">
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="hover:text-white italic">Design por IA</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
