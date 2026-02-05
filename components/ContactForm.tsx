
import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubmitted(true), 800);
  };

  return (
    <section id="contato" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white shadow-2xl overflow-hidden flex flex-col lg:flex-row">
          <div className="lg:w-1/2 p-12 lg:p-20 bg-dark-900 text-white relative">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-serif mb-8">Agende sua Experiência Dalri</h2>
              <p className="text-white/60 mb-12 font-light leading-relaxed">
                Nossos especialistas estão prontos para apresentar cada detalhe deste empreendimento único. Preencha o formulário e entraremos em contato em até 15 minutos.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center text-gold">
                    <Send size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold">Atendimento Personalizado</h4>
                    <p className="text-sm text-white/40">Consultoria focada no seu investimento.</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Background texture */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-10 right-10 w-64 h-64 border border-gold rounded-full"></div>
                <div className="absolute bottom-10 left-10 w-48 h-48 border border-white rounded-full"></div>
            </div>
          </div>

          <div className="lg:w-1/2 p-12 lg:p-20">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-3xl font-serif mb-4">Solicitação Recebida!</h3>
                <p className="text-gray-500">Um de nossos consultores entrará em contato em breve através do WhatsApp.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-gold uppercase tracking-widest text-xs font-bold border-b border-gold"
                >
                  Enviar outra mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Seu Nome Completo</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Ex: Seu nome" 
                    className="w-full border-b border-gray-200 py-3 focus:border-gold outline-none transition-colors"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">WhatsApp</label>
                    <input 
                      required
                      type="tel" 
                      placeholder="(00) 00000-0000" 
                      className="w-full border-b border-gray-200 py-3 focus:border-gold outline-none transition-colors"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Melhor E-mail</label>
                    <input 
                      required
                      type="email" 
                      placeholder="seuemail@mail.com" 
                      className="w-full border-b border-gray-200 py-3 focus:border-gold outline-none transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Interesse Principal</label>
                  <select className="w-full border-b border-gray-200 py-3 focus:border-gold outline-none bg-transparent">
                    <option>Receber Tabela de Preços</option>
                    <option>Agendar Visita Presencial</option>
                    <option>Receber Tour Virtual</option>
                    <option>Falar sobre Financiamento</option>
                  </select>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-black text-white uppercase tracking-widest text-sm font-bold hover:bg-gold hover:text-black transition-all duration-300"
                >
                  Garantir Condições Exclusivas
                </button>
                <p className="text-[10px] text-gray-400 text-center uppercase tracking-tight">
                  Seus dados estão protegidos pela LGPD. Sem SPAM.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
