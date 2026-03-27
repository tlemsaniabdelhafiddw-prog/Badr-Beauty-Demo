import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    title: 'Brow Sculpting & Lamination',
    image: '/images/service_brows.jpg',
    size: 'large',
  },
  {
    title: 'Facials & Skin Health',
    image: '/images/service_facials.jpg',
    size: 'medium',
  },
  {
    title: 'Lashes & Lifts',
    image: '/images/service_lashes.jpg',
    size: 'medium',
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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
            {
              opacity: 0,
              x: index === 0 ? '10vw' : 0,
              y: index === 0 ? 0 : '10vh',
              scale: 0.98,
            },
            {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Parallax effect on images
          const img = card.querySelector('img');
          if (img) {
            gsap.fromTo(
              img,
              { y: -12 },
              {
                y: 12,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.5,
                },
              }
            );
          }
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full min-h-screen bg-cream py-[10vh] z-20"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0">
          {/* Heading - Left Side */}
          <div
            ref={headingRef}
            className="lg:col-span-4 lg:pr-8"
          >
            <h2 className="font-serif text-headline text-text-primary mb-6">
              Services
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-sm">
              From sculpting brows to restoring skin—every treatment is tailored to your features and lifestyle.
            </p>
          </div>

          {/* Mosaic Grid - Right Side */}
          <div className="lg:col-span-8 lg:relative lg:h-[90vh]">
            {/* Large Card */}
            <div
              ref={(el) => { cardsRef.current[0] = el; }}
              className="lg:absolute lg:left-0 lg:top-0 lg:w-[48vw] lg:h-[44vh] card-luxury overflow-hidden group cursor-pointer mb-6 lg:mb-0"
            >
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={services[0].image}
                  alt={services[0].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-text-primary">
                    {services[0].title}
                  </span>
                </div>
              </div>
            </div>

            {/* Medium Card 1 */}
            <div
              ref={(el) => { cardsRef.current[1] = el; }}
              className="lg:absolute lg:left-0 lg:top-[48vh] lg:w-[38vw] lg:h-[38vh] card-luxury overflow-hidden group cursor-pointer mb-6 lg:mb-0"
            >
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={services[1].image}
                  alt={services[1].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-text-primary">
                    {services[1].title}
                  </span>
                </div>
              </div>
            </div>

            {/* Medium Card 2 */}
            <div
              ref={(el) => { cardsRef.current[2] = el; }}
              className="lg:absolute lg:left-[40vw] lg:top-[48vh] lg:w-[48vw] lg:h-[38vh] card-luxury overflow-hidden group cursor-pointer"
            >
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={services[2].image}
                  alt={services[2].title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-text-primary">
                    {services[2].title}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
