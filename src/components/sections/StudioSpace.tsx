import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const studioImages = [
  {
    title: 'Treatment Room',
    image: '/images/studio_room.jpg',
  },
  {
    title: 'Training Area',
    image: '/images/studio_training.jpg',
  },
];

const StudioSpace = () => {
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
      cardsRef.current.forEach((card) => {
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, x: '10vw' },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none reverse',
              },
            }
          );

          // Parallax on images
          const img = card.querySelector('img');
          if (img) {
            gsap.fromTo(
              img,
              { y: -10 },
              {
                y: 10,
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
      id="studio"
      className="relative w-full min-h-screen bg-cream py-[10vh] z-[80]"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Heading - Left Side */}
          <div ref={headingRef} className="lg:col-span-4 lg:pr-8">
            <h2 className="font-serif text-headline text-text-primary mb-6">
              The Studio
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-sm">
              Clean lines, soft light, and a calm energy that helps clients relax—and students focus.
            </p>
          </div>

          {/* Studio Images - Right Side */}
          <div className="lg:col-span-8 space-y-6">
            {studioImages.map((studio, index) => (
              <div
                key={studio.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="card-luxury overflow-hidden group"
              >
                <div className="relative w-full h-[34vh] overflow-hidden">
                  <img
                    src={studio.image}
                    alt={studio.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                    <span className="inline-block px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-text-primary">
                      {studio.title}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioSpace;
