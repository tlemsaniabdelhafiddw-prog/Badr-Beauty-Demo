import { useEffect, useRef } from 'react';
import { ArrowRight, Download } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CoursePreview = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const bottomImageRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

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
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textBlockRef.current,
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          bottomImageRef.current,
          { y: '40vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', transformOrigin: 'left' },
          0.15
        );

      // SETTLE (30% - 70%) - Hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          leftPanelRef.current,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          textBlockRef.current,
          { y: 0, opacity: 1 },
          { y: '-10vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomImageRef.current,
          { y: 0, opacity: 1 },
          { y: '10vh', opacity: 0, ease: 'power2.in' },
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
      id="courses"
      className="relative w-full h-screen overflow-hidden bg-cream z-50"
    >
      {/* Left Image Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-[6vw] top-[14vh] w-[44vw] h-[72vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/course_training.jpg"
          alt="Training session"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Block */}
      <div
        ref={textBlockRef}
        className="absolute left-[56vw] top-[18vh] w-[38vw]"
      >
        {/* Micro Label with Rule */}
        <div className="flex items-center gap-3 mb-6">
          <div ref={ruleRef} className="gold-rule" />
          <span className="micro-label">Professional Training</span>
        </div>

        <h2 className="font-serif text-headline text-text-primary mb-6">
          Learn the craft.
        </h2>

        <p className="text-text-secondary text-base leading-relaxed mb-8">
          A curriculum built on real client work—small groups, live demos, and mentorship that continues after certification.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => scrollToSection('#curriculum')}
            className="btn-primary"
          >
            View courses
            <ArrowRight size={16} className="ml-2" />
          </button>
          <button className="text-sm font-medium text-text-primary hover:text-gold transition-colors duration-300 flex items-center">
            <Download size={16} className="mr-2" />
            Download syllabus
          </button>
        </div>
      </div>

      {/* Bottom Right Image */}
      <div
        ref={bottomImageRef}
        className="absolute left-[56vw] top-[54vh] w-[38vw] h-[32vh] card-luxury overflow-hidden"
      >
        <img
          src="/images/course_detail.jpg"
          alt="Course detail"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default CoursePreview;
