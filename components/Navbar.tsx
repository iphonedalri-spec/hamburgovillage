
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Empreendimento', href: '#sobre' },
    { name: 'Diferenciais', href: '#features' },
    { name: 'Galeria', href: '#galeria' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 font-sans ${isScrolled ? 'bg-black/95 py-3 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
      <img src="../img/logo-hamburgo.png" alt="logo" class="tamanhologo" />
        </div>

        <div className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] uppercase tracking-widest text-white/80 hover:text-white font-medium transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contato" 
            className="border border-gold text-gold px-8 py-2.5 text-[10px] uppercase tracking-widest font-medium hover:bg-gold hover:text-black transition-all duration-300"
          >
            Atendimento
          </a>
        </div>

        <button 
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-[60] lg:hidden transition-transform duration-500 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full justify-center items-center space-y-10 p-6 relative">
          <button 
            className="absolute top-8 right-8 text-white/50"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X size={40} strokeWidth={1} />
          </button>
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-3xl font-light text-white hover:text-gold transition-colors italic"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contato" 
            onClick={() => setMobileMenuOpen(false)}
            className="bg-gold text-black px-12 py-5 text-xs uppercase tracking-widest font-medium"
          >
            Falar com Especialista
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
