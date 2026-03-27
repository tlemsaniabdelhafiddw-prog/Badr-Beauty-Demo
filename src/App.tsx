import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Layout Components
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';

// Section Components
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import PrecisionPromise from './components/sections/PrecisionPromise';
import ResultsGallery from './components/sections/ResultsGallery';
import CoursePreview from './components/sections/CoursePreview';
import CurriculumDetails from './components/sections/CurriculumDetails';
import TeamSpotlight from './components/sections/TeamSpotlight';
import StudioSpace from './components/sections/StudioSpace';
import Testimonials from './components/sections/Testimonials';
import Booking from './components/sections/Booking';
import Contact from './components/sections/Contact';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();

      // Get all pinned ScrollTriggers
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );

            if (!inPinned) return value; // Flowing section: free scroll

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero - pin: true, z-10 */}
        <Hero />

        {/* Section 2: Services - pin: false, z-20 */}
        <Services />

        {/* Section 3: Precision Promise - pin: true, z-30 */}
        <PrecisionPromise />

        {/* Section 4: Results Gallery - pin: false, z-40 */}
        <ResultsGallery />

        {/* Section 5: Course Preview - pin: true, z-50 */}
        <CoursePreview />

        {/* Section 6: Curriculum Details - pin: false, z-60 */}
        <CurriculumDetails />

        {/* Section 7: Team Spotlight - pin: true, z-70 */}
        <TeamSpotlight />

        {/* Section 8: Studio Space - pin: false, z-80 */}
        <StudioSpace />

        {/* Section 9: Testimonials - pin: false, z-90 */}
        <Testimonials />

        {/* Section 10: Booking - pin: false, z-100 */}
        <Booking />

        {/* Section 11: Contact - pin: false, z-110 */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
