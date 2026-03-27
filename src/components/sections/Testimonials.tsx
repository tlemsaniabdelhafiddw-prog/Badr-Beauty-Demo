import { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    quote: 'The most natural brows I\'ve ever had.',
    name: 'Elena R.',
    role: 'Client',
  },
  {
    id: 2,
    quote: 'Maya\'s course changed how I approach every face.',
    name: 'Sarah T.',
    role: 'Graduate',
  },
  {
    id: 3,
    quote: 'Finally, a space that feels clinical and warm.',
    name: 'Jin P.',
    role: 'Client',
  },
];

const Testimonials = () => {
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
            { opacity: 0, y: '8vh' },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              delay: index * 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-cream py-[10vh] z-[90]"
    >
      <div className="section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Heading - Left Side */}
          <div ref={headingRef} className="lg:col-span-4 lg:pr-8">
            <h2 className="font-serif text-headline text-text-primary mb-6">
              Client Notes
            </h2>
            <p className="text-text-secondary text-base leading-relaxed max-w-sm">
              We're proud of the relationships we build—here's what people say after their first visit.
            </p>
          </div>

          {/* Testimonial Cards - Right Side */}
          <div className="lg:col-span-8 space-y-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="card-luxury p-8 hover:-translate-y-1 transition-transform duration-300"
              >
                <Quote size={32} className="text-gold/40 mb-4" />
                <p className="font-serif text-xl text-text-primary mb-6">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                    <span className="text-gold font-medium text-sm">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-text-primary text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-text-secondary text-xs">
                      {testimonial.role}
                    </p>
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

export default Testimonials;
