
import React from 'react';
import { ShieldCheck, Waves, Trophy, Users, Trees, Coffee } from 'lucide-react';

const FeatureCard: React.FC<{ icon: React.ReactNode, title: string, description: string }> = ({ icon, title, description }) => (
  <div className="p-8 md:p-12 border border-gray-100 hover:border-gold/30 transition-all duration-500 hover:shadow-xl group bg-white">
    <div className="mb-6 text-gold group-hover:scale-110 transition-transform duration-300 opacity-80 group-hover:opacity-100">
      {icon}
    </div>
    <h3 className="text-xl font-medium mb-3 tracking-tight group-hover:text-gold transition-colors">{title}</h3>
    <p className="text-gray-500 text-sm font-light leading-relaxed">{description}</p>
  </div>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white font-sans">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-medium mb-4 block">Lazer e Infraestrutura</span>
            <h2 className="text-4xl md:text-5xl font-light leading-tight tracking-tighter">
              A extensão da sua casa<br/><span className="italic">em um clube particular.</span>
            </h2>
          </div>
          <div className="h-px bg-gold/20 flex-grow mx-8 hidden lg:block"></div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-100">
          <FeatureCard 
            icon={<ShieldCheck size={40} strokeWidth={0.75} />}
            title="Segurança 24h"
            description="Portaria blindada com monitoramento inteligente e controle de acesso rigoroso para sua paz."
          />
          <FeatureCard 
            icon={<Waves size={40} strokeWidth={0.75} />}
            title="Clube com Piscina"
            description="Piscina com raia e deck molhado, ideal para relaxar com a família em um ambiente privativo."
          />
          <FeatureCard 
            icon={<Trophy size={40} strokeWidth={0.75} />}
            title="Área Esportiva"
            description="Quadras poliesportivas e de tênis com iluminação profissional e vestiários."
          />
          <FeatureCard 
            icon={<Users size={40} strokeWidth={0.75} />}
            title="Salão de Festas"
            description="Espaço gourmet de alto padrão, totalmente equipado para suas melhores celebrações."
          />
          <FeatureCard 
            icon={<Trees size={40} strokeWidth={0.75} />}
            title="Preservação Ambiental"
            description="Loteamento planejado com arborização exuberante e integração total com a natureza."
          />
          <FeatureCard 
            icon={<Coffee size={40} strokeWidth={0.75} />}
            title="Conveniência e Estilo"
            description="Localização estratégica em Hamburgo Velho, unindo história e modernidade."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;
