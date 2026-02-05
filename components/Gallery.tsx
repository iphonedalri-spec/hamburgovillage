
import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const Gallery: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /**
   * ADICIONE SUAS FOTOS AQUI MANUALMENTE
   * Certifique-se de que as fotos estejam na pasta "img/" na raiz do seu projeto.
   */
  const images = [
    { id: 1, url: 'img/galeria/1.png', title: '1.png' },
    { id: 2, url: 'img/galeria/2.png', title: '2.png' },
    { id: 3, url: 'img/galeria/3.png', title: '3.png' },
    { id: 4, url: 'img/galeria/4.png', title: '4.png' },
    { id: 5, url: 'img/galeria/5.png', title: '5.png' },
    { id: 6, url: 'img/galeria/6.png', title: '6.png' },
    { id: 7, url: 'img/galeria/7.png', title: '7.png' },
    { id: 8, url: 'img/galeria/8.png', title: '8.png' },
    { id: 9, url: 'img/galeria/9.png', title: '9.png' },
    { id: 10, url: 'img/galeria/10.png', title: '10.png' },
    { id: 11, url: 'img/galeria/11.png', title: '11.png' },
    { id: 12, url: 'img/galeria/12.png', title: '12.png' },
    { id: 13, url: 'img/galeria/13.png', title: '13.png' },
    { id: 14, url: 'img/galeria/14.png', title: '14.png' },
    { id: 15, url: 'img/galeria/15.png', title: '15.png' },
    { id: 16, url: 'img/galeria/16.png', title: '16.png' },
    { id: 17, url: 'img/galeria/17.png', title: '17.png' },
    { id: 18, url: 'img/galeria/18.png', title: '18.png' },
    { id: 19, url: 'img/galeria/19.png', title: '19.png' },
    { id: 20, url: 'img/galeria/20.png', title: '20.png' },
    { id: 21, url: 'img/galeria/21.png', title: '21.png' },
    { id: 22, url: 'img/galeria/22.png', title: '22.png' }

    // Adicione mais fotos seguindo o padrão acima:
    // { id: 7, url: 'img/foto7.jpg', title: 'Descrição da Foto' },
  ];

  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.8;
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const navigateLightbox = (direction: 'prev' | 'next', e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    if (direction === 'next') {
      setLightboxIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : 0));
    } else {
      setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : images.length - 1));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') navigateLightbox('next');
      if (e.key === 'ArrowLeft') navigateLightbox('prev');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section id="galeria" className="py-24 bg-dark-900 text-white overflow-hidden font-sans">
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-medium block mb-4">Arquitetura e Natureza</span>
            <h2 className="text-4xl md:text-5xl font-light italic leading-none">Tour Visual</h2>
            <p className="text-white/40 font-light text-sm max-w-md mt-6 italic">
              Explore a infraestrutura de lazer e os cenários exclusivos do Hamburgo Village.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => scrollSlider('left')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300"
            >
              <ChevronLeft size={24} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scrollSlider('right')}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300"
            >
              <ChevronRight size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div
          ref={sliderRef}
          className="flex overflow-x-auto hide-scrollbar snap-x snap-mandatory cursor-grab active:cursor-grabbing px-6 lg:px-[10%]"
        >
          <div className="flex space-x-6 pb-12">
            {images.map((img, index) => (
              <div
                key={img.id}
                className="relative flex-none w-[80vw] md:w-[60vw] lg:w-[45vw] aspect-[16/10] snap-start group overflow-hidden shadow-2xl bg-dark-800"
                onClick={() => setLightboxIndex(index)}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback caso a imagem não exista na pasta img/
                    (e.target as HTMLImageElement).src = 'https://placehold.co/1200x800/151515/c5a02a?text=Imagem+Nao+Encontrada';
                  }}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-4 bg-gold/90 text-black rounded-full shadow-xl">
                    <Maximize2 size={20} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-gold text-[10px] uppercase tracking-widest mb-1">Hamburgo Village</p>
                  <p className="text-white font-light italic">{img.title}</p>
                </div>
              </div>
            ))}
            <div className="flex-none w-[10vw]"></div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-2xl flex items-center justify-center"
          onClick={() => setLightboxIndex(null)}
        >
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors z-[110]">
            <X size={32} strokeWidth={1} onClick={() => setLightboxIndex(null)} />
          </button>

          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all z-[110]"
            onClick={(e) => navigateLightbox('prev', e)}
          >
            <ChevronLeft size={32} strokeWidth={1} />
          </button>

          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-gold hover:border-gold transition-all z-[110]"
            onClick={(e) => navigateLightbox('next', e)}
          >
            <ChevronRight size={32} strokeWidth={1} />
          </button>

          <div className="max-w-[90vw] text-center">
            <img
              src={images[lightboxIndex].url}
              className="max-h-[80vh] mx-auto object-contain shadow-2xl animate-in zoom-in-95 duration-300"
              alt="Fullscreen"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="mt-8">
              <span className="text-gold uppercase tracking-[0.5em] text-[10px] font-medium">Hamburgo Village - The Place</span>
              <h3 className="text-xl font-light italic text-white/80 mt-2">{images[lightboxIndex].title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
