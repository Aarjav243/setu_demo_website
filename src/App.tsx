import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Import sections
import Navigation from './sections/Navigation';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import PillarsSection from './sections/PillarsSection';
import ExecutionSection from './sections/ExecutionSection';
import ServicesSection from './sections/ServicesSection';
import CaseStudiesSection from './sections/CaseStudiesSection';
import ContactSection from './sections/ContactSection';
import Footer from './sections/Footer';
import Preloader from './components/Preloader';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) return;

    // Global snap configuration for pinned sections
    const setupGlobalSnap = () => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            if (!inPinned) return value;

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
    };

    // Delay to ensure all ScrollTriggers are created
    const timer = setTimeout(setupGlobalSnap, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [isLoading]);

  return (
    <>
      {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      <div
        ref={mainRef}
        className="relative transition-opacity duration-1000"
        style={{ opacity: isLoading ? 0 : 1 }}
      >
        {/* Grain overlay */}
        <div className="grain-overlay" />

        {/* Navigation */}
        <Navigation />

        {/* Main content */}
        <main className="relative">
          {/* Section 1: Hero - Bridge to Scale */}
          <HeroSection />

          {/* Section 2: Student-Led Growth Partner */}
          <AboutSection />

          {/* Section 3: Three-Pillar Model */}
          <PillarsSection />

          {/* Section 4: Execution-First */}
          <ExecutionSection />

          {/* Section 5: Services */}
          <ServicesSection />

          {/* Section 6: Case Studies */}
          <CaseStudiesSection />

          {/* Section 7: Contact */}
          <ContactSection />

          {/* Footer */}
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;
