import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PrecisionPromise = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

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
          leftPanelRef.current,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          rightPanelRef.current,
          { x: '55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          headlineRef.current?.children || [],
          { y: '10vh', opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.1
        );

      // SETTLE (30% - 70%) - Hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          headlineRef.current,
          { y: 0, opacity: 1 },
          { y: '-12vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          [leftPanelRef.current, rightPanelRef.current],
          { scale: 1, opacity: 1 },
          { scale: 1.04, opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-cream z-30"
    >
      {/* Left Image Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-[6vw] top-[14vh] w-[40vw] h-[72vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/promise_left.jpg"
          alt="Precision treatment"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Image Panel */}
      <div
        ref={rightPanelRef}
        className="absolute left-[54vw] top-[14vh] w-[40vw] h-[72vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/promise_right.jpg"
          alt="Beauty portrait"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Centered Headline */}
      <div
        ref={headlineRef}
        className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[70vw] text-center z-10"
      >
        <h2 className="font-serif text-display text-text-primary mb-6 drop-shadow-[0_2px_20px_rgba(246,242,238,0.8)]">
          Precision is our standard.
        </h2>
        <p className="text-text-secondary text-lg max-w-xl mx-auto mb-8 drop-shadow-[0_2px_10px_rgba(246,242,238,0.8)]">
          We map every detail—symmetry, skin tone, hair direction—so results feel like you, only clearer.
        </p>
        <button className="btn-outline bg-cream/80 backdrop-blur-sm">
          See the process
          <ArrowRight size={16} className="ml-2" />
        </button>
      </div>
    </section>
  );
};

export default PrecisionPromise;
