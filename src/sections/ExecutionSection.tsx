import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ExecutionSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPhotoRef = useRef<HTMLDivElement>(null);
  const rightCanvasRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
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

      // Phase 1: ENTRANCE (0%–30%)
      scrollTl.fromTo(
        leftPhotoRef.current,
        { x: '-60vw', scale: 1.06, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        bottomBarRef.current,
        { y: '40vh' },
        { y: 0, ease: 'none' },
        0.06
      );

      scrollTl.fromTo(
        ruleRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(
        headlineRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
      );

      scrollTl.fromTo(
        bodyRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      scrollTl.fromTo(
        labelRef.current,
        { opacity: 0 },
        { opacity: 1, ease: 'none' },
        0.12
      );

      // Phase 2: SETTLE (30%–70%) - hold

      // Phase 3: EXIT (70%–100%)
      scrollTl.fromTo(
        bottomBarRef.current,
        { y: 0 },
        { y: '35vh', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '8vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bodyRef.current,
        { y: 0, opacity: 1 },
        { y: '-8vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        leftPhotoRef.current,
        { x: 0 },
        { x: '-16vw', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightCanvasRef.current,
        { x: 0 },
        { x: '10vw', ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        [labelRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="pinned-stage z-40"
    >
      {/* Left Photo */}
      <div
        ref={leftPhotoRef}
        className="absolute left-0 top-0 w-[46vw] h-full will-change-transform"
        style={{ zIndex: 1 }}
      >
        <img
          src="/images/execution_workshop.jpg"
          alt="Execution workshop"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Dark Area */}
      <div
        ref={rightCanvasRef}
        className="absolute left-[46vw] top-0 w-[54vw] h-full bg-navy will-change-transform"
        style={{ zIndex: 2 }}
      />

      {/* White Vertical Rule */}
      <div
        ref={ruleRef}
        className="absolute left-[46vw] top-0 w-px h-full bg-light/75 origin-top will-change-transform"
        style={{ zIndex: 3 }}
      />

      {/* Bottom White Bar with Notch */}
      <div
        ref={bottomBarRef}
        className="absolute left-[46vw] top-[72vh] w-[54vw] h-[28vh] bg-light notch-top-right will-change-transform"
        style={{ zIndex: 3 }}
      />

      {/* Micro Label */}
      <span
        ref={labelRef}
        className="absolute left-[50vw] top-[36vh] micro-label text-slate will-change-transform"
        style={{ zIndex: 4 }}
      >
        04 / 05
      </span>

      {/* Body (on dark, above bar) */}
      <p
        ref={bodyRef}
        className="absolute left-[50vw] top-[46vh] w-[42vw] body-text text-light text-base md:text-lg will-change-transform"
        style={{ zIndex: 4 }}
      >
        We don't just advise—we build with you. From positioning to product
        experiments, we keep momentum high and decisions grounded in data.
      </p>

      {/* Headline (dark on white bar) */}
      <h2
        ref={headlineRef}
        className="absolute left-[50vw] top-[78vh] headline-display text-navy will-change-transform"
        style={{
          fontSize: 'clamp(40px, 6vw, 96px)',
          zIndex: 4,
        }}
      >
        EXECUTION
        <span className="ml-4">/</span>
        <br />
        FIRST
      </h2>
    </section>
  );
};

export default ExecutionSection;
