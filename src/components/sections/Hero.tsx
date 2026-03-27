import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        portraitRef.current,
        { opacity: 0, x: '-6vw', scale: 0.98 },
        { opacity: 1, x: 0, scale: 1, duration: 1 }
      )
        .fromTo(
          contentRef.current?.children || [],
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
          '-=0.6'
        )
        .fromTo(
          detailRef.current,
          { opacity: 0, y: '6vh' },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        );

      // Signature stroke animation
      if (signatureRef.current) {
        const length = signatureRef.current.getTotalLength();
        gsap.set(signatureRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        tl.to(
          signatureRef.current,
          { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out' },
          '-=0.8'
        );
      }

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Exit phase (70% - 100%)
      scrollTl
        .fromTo(
          portraitRef.current,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          contentRef.current,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          detailRef.current,
          { x: 0, y: 0, opacity: 1 },
          { x: '8vw', y: '6vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-cream z-10"
    >
      {/* Portrait Card */}
      <div
        ref={portraitRef}
        className="absolute left-[6vw] top-[10vh] w-[62vw] h-[80vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/hero_portrait.jpg"
          alt="Beauty portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Detail Card */}
      <div
        ref={detailRef}
        className="absolute left-[54vw] top-[58vh] w-[16vw] h-[22vh] card-luxury overflow-hidden hidden lg:block"
      >
        <img
          src="/images/hero_detail.jpg"
          alt="Treatment detail"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Signature SVG */}
      <svg
        className="absolute left-[58vw] top-[72vh] w-[34vw] h-auto hidden lg:block"
        viewBox="0 0 400 100"
        fill="none"
      >
        <path
          ref={signatureRef}
          d="M10 50 Q 50 10, 100 50 T 190 50 Q 240 90, 290 50 T 390 50"
          stroke="#D4A27F"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>

      {/* Content Block */}
      <div
        ref={contentRef}
        className="absolute right-[6vw] top-[12vh] w-[28vw] lg:w-[22vw] flex flex-col items-start"
      >
        {/* Micro Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="gold-rule" />
          <span className="micro-label">Beauty & Training Institute</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-display text-text-primary mb-6">
          Your beauty, perfected.
        </h1>

        {/* Subheadline */}
        <p className="text-text-secondary text-base leading-relaxed mb-8">
          Precision treatments and professional training in a calm, private studio.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => scrollToSection('#booking')}
            className="btn-primary"
          >
            Book a consultation
            <ArrowRight size={16} className="ml-2" />
          </button>
          <button
            onClick={() => scrollToSection('#courses')}
            className="text-sm font-medium text-text-primary hover:text-gold transition-colors duration-300 flex items-center"
          >
            Explore courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
