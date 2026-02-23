import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const diagonalRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // Entrance animation on load
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Diagonal cobalt panel
      tl.fromTo(
        diagonalRef.current,
        { x: '-60vw' },
        { x: 0, duration: 0.9 },
        0
      );

      // Hero image
      tl.fromTo(
        imageRef.current,
        { x: '60vw', scale: 1.08, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, duration: 1 },
        0.08
      );

      // White bridge bar
      tl.fromTo(
        barRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.7, ease: 'power2.out' },
        0.25
      );

      // Headline words
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 40, rotateX: 18, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, duration: 0.8, stagger: 0.04 },
          0.45
        );
      }

      // Subheadline + CTA
      tl.fromTo(
        [subheadRef.current, ctaRef.current],
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        0.7
      );

      // Micro label
      tl.fromTo(
        labelRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        0.5
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back
            gsap.set([diagonalRef.current, imageRef.current, barRef.current], {
              opacity: 1,
              x: 0,
              scaleX: 1,
            });
            gsap.set(headlineRef.current, { opacity: 1, y: 0, x: 0 });
            gsap.set([subheadRef.current, ctaRef.current], { opacity: 1, y: 0 });
          },
        },
      });

      // Phase 1 (0-30%): Hold - entrance already done by load animation
      // Phase 2 (30-70%): Settle - hold

      // Phase 3 (70-100%): Exit
      scrollTl.fromTo(
        barRef.current,
        { x: 0, scaleX: 1 },
        { x: '-18vw', scaleX: 0.35, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, x: 0, opacity: 1 },
        { y: '-10vh', x: '-6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, scale: 1, rotate: 0 },
        { x: '18vw', scale: 1.06, rotate: 1, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        diagonalRef.current,
        { x: 0 },
        { x: '-20vw', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadRef.current, ctaRef.current],
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="pinned-stage bg-navy z-10"
    >
      {/* Diagonal Cobalt Panel */}
      <div
        ref={diagonalRef}
        className="absolute left-0 top-0 w-[52vw] h-full bg-cobalt diagonal-panel will-change-transform"
        style={{ zIndex: 1 }}
      />

      {/* Hero Image */}
      <div
        ref={imageRef}
        className="absolute left-[46vw] top-[10vh] w-[50vw] h-[80vh] will-change-transform"
        style={{ zIndex: 2 }}
      >
        <img
          src="/images/hero_collaboration.jpg"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
      </div>

      {/* White Bridge Bar */}
      <div
        ref={barRef}
        className="absolute left-[6vw] top-[54vh] w-[88vw] h-[10vh] bg-light will-change-transform origin-left"
        style={{ zIndex: 3 }}
      />

      {/* Micro Label */}
      <span
        ref={labelRef}
        className="absolute left-[8vw] top-[10vh] micro-label text-slate"
        style={{ zIndex: 5 }}
      >
        PROJECT SETU — STARTUP GROWTH PARTNER
      </span>

      {/* Content Container */}
      <div
        className="absolute left-[8vw] top-[54vh] flex flex-col items-start gap-6 md:gap-10"
        style={{ zIndex: 5 }}
      >
        {/* Headline */}
        <h1
          ref={headlineRef}
          className="headline-display text-navy will-change-transform"
          style={{
            fontSize: 'clamp(48px, 7vw, 112px)',
            lineHeight: 0.85,
            marginTop: '-1vh', // Slight tweak to align perfectly with the bridge bar
          }}
        >
          <span className="word inline-block">BRIDGE</span>
          <span className="word inline-block mx-4">/</span>
          <br />
          <span className="word inline-block">TO</span>
          <span className="word inline-block ml-4">SCALE</span>
        </h1>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="max-w-[34vw] body-text text-light text-base md:text-lg will-change-transform"
        >
          We help early-stage teams turn ideas into traction—clear strategy,
          disciplined execution, and measurable growth.
        </p>

        {/* CTA */}
        <button
          ref={ctaRef}
          onClick={scrollToAbout}
          className="flex items-center gap-2 text-light hover:text-cobalt transition-colors group will-change-transform relative mt-2 md:mt-4"
        >
          <span className="body-text">Explore our approach</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-cobalt" />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
