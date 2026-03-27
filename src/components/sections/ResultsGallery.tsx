import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const results = [
  {
    id: 1,
    tag: 'Brow',
    image: '/images/results_brow.jpg',
    title: 'Brow Transformation',
  },
  {
    id: 2,
    tag: 'Lash',
    image: '/images/results_lash.jpg',
    title: 'Lash Lift Results',
  },
  {
    id: 3,
    tag: 'Skin',
    image: '/images/results_skin.jpg',
    title: 'Skin Health',
  },
];

const ResultsGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, x: '-6vw' },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, y: '8vh', scale: 0.98 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              delay: index * 0.15,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Tag animation
          const tag = card.querySelector('.result-tag');
          if (tag) {
            gsap.fromTo(
              tag,
              { scale: 0.9, opacity: 0 },
              {
                scale: 1,
                opacity: 1,
                duration: 0.5,
                delay: index * 0.15 + 0.3,
                ease: 'back.out(1.6)',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % results.length);
  };

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + results.length) % results.length);
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="results"
        className="relative w-full min-h-screen bg-cream py-[10vh] z-40"
      >
        <div className="section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Heading - Left Side */}
            <div ref={headingRef} className="lg:col-span-4 lg:pr-8">
              <h2 className="font-serif text-headline text-text-primary mb-6">
                Results
              </h2>
              <p className="text-text-secondary text-base leading-relaxed max-w-sm">
                Real clients, real texture, real light. No filters—just technique.
              </p>
            </div>

            {/* Gallery Stack - Right Side */}
            <div className="lg:col-span-8 space-y-6">
              {results.map((result, index) => (
                <div
                  key={result.id}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  className="card-luxury overflow-hidden group cursor-pointer"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative w-full h-[34vh] overflow-hidden">
                    <img
                      src={result.image}
                      alt={result.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Tag */}
                    <div className="result-tag absolute top-4 left-4">
                      <span className="inline-block px-4 py-1.5 bg-gold text-white text-xs font-medium rounded-full">
                        {result.tag}
                      </span>
                    </div>
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            aria-label="Close lightbox"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Navigation */}
          <button
            onClick={prevImage}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors duration-300"
            aria-label="Next image"
          >
            <ChevronRight size={24} className="text-white" />
          </button>

          {/* Image */}
          <div className="max-w-5xl max-h-[80vh] px-20">
            <img
              src={results[currentImage].image}
              alt={results[currentImage].title}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <p className="text-white text-center mt-4 text-lg">
              {results[currentImage].title}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ResultsGallery;
