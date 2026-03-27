import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TeamSpotlight = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          portraitRef.current,
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textBlockRef.current,
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        );

      // Signature stroke animation
      if (signatureRef.current) {
        const length = signatureRef.current.getTotalLength();
        gsap.set(signatureRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        scrollTl.to(
          signatureRef.current,
          { strokeDashoffset: 0, ease: 'none' },
          0.15
        );
      }

      // SETTLE (30% - 70%) - Hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          portraitRef.current,
          { x: 0, opacity: 1 },
          { x: '-14vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          textBlockRef.current,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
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
      id="team"
      className="relative w-full h-screen overflow-hidden bg-cream z-[70]"
    >
      {/* Left Portrait Card */}
      <div
        ref={portraitRef}
        className="absolute left-[6vw] top-[14vh] w-[44vw] h-[72vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/team_maya.jpg"
          alt="Maya Lin - Founder & Lead Artist"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textBlockRef}
        className="absolute left-[56vw] top-[22vh] w-[38vw]"
      >
        {/* Micro Label */}
        <div className="flex items-center gap-3 mb-6">
          <div className="gold-rule" />
          <span className="micro-label">Founder & Lead Artist</span>
        </div>

        <h2 className="font-serif text-headline text-text-primary mb-6">
          Maya Lin.
        </h2>

        <p className="text-text-secondary text-base leading-relaxed mb-8">
          Twelve years in medical aesthetics and permanent makeup. I teach what I practice—clarity, consistency, and care.
        </p>

        <button
          onClick={() => scrollToSection('#studio')}
          className="btn-outline"
        >
          Meet the team
          <ArrowRight size={16} className="ml-2" />
        </button>
      </div>

      {/* Signature SVG */}
      <svg
        className="absolute left-[62vw] top-[68vh] w-[30vw] h-auto hidden lg:block"
        viewBox="0 0 350 80"
        fill="none"
      >
        <path
          ref={signatureRef}
          d="M10 40 Q 40 10, 80 40 T 150 40 Q 200 70, 250 40 T 340 40"
          stroke="#D4A27F"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </section>
  );
};

export default TeamSpotlight;
