import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);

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
        photoRef.current,
        { x: '-60vw', scale: 1.06, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        canvasRef.current,
        { x: '60vw' },
        { x: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        barRef.current,
        { y: '-20vh' },
        { y: 0, ease: 'none' },
        0.08
      );

      scrollTl.fromTo(
        ruleRef.current,
        { scaleY: 0 },
        { scaleY: 1, ease: 'none' },
        0.05
      );

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { x: '10vw', rotateY: 10, opacity: 0 },
          { x: 0, rotateY: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.12
        );
      }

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
        0.15
      );

      // Phase 2: SETTLE (30%–70%) - hold

      // Phase 3: EXIT (70%–100%)
      scrollTl.fromTo(
        headlineRef.current,
        { y: 0, x: 0, opacity: 1 },
        { y: '-12vh', x: '-6vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        barRef.current,
        { y: 0 },
        { y: '-18vh', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        photoRef.current,
        { x: 0, scale: 1 },
        { x: '-18vw', scale: 1.05, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        canvasRef.current,
        { x: 0 },
        { x: '10vw', ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        [bodyRef.current, labelRef.current],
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
      id="about"
      className="pinned-stage z-20"
    >
      {/* Left Photo Block */}
      <div
        ref={photoRef}
        className="absolute left-0 top-0 w-[44vw] h-full will-change-transform"
        style={{ zIndex: 1 }}
      >
        <img
          src="/images/team_meeting.jpg"
          alt="Team meeting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Dark Canvas */}
      <div
        ref={canvasRef}
        className="absolute left-[44vw] top-0 w-[56vw] h-full bg-navy will-change-transform"
        style={{ zIndex: 2 }}
      />

      {/* Vertical White Rule */}
      <div
        ref={ruleRef}
        className="absolute left-[44vw] top-0 w-px h-full bg-light/75 origin-top will-change-transform"
        style={{ zIndex: 3 }}
      />

      {/* Top White Bar with Notch */}
      <div
        ref={barRef}
        className="absolute left-[44vw] top-0 w-[56vw] h-[18vh] bg-light notch-bottom-right will-change-transform"
        style={{ zIndex: 3 }}
      />

      {/* Micro Label */}
      <span
        ref={labelRef}
        className="absolute left-[50vw] top-[22vh] micro-label text-slate will-change-transform"
        style={{ zIndex: 4 }}
      >
        02 / 05
      </span>

      {/* Content Container */}
      <div
        className="absolute left-[50vw] top-[30vh] w-[46vw] flex flex-col items-start gap-8 lg:gap-12"
        style={{ zIndex: 4 }}
      >
        {/* Headline */}
        <h2
          ref={headlineRef}
          className="headline-display text-light will-change-transform"
          style={{
            fontSize: 'clamp(36px, 5vw, 80px)',
          }}
        >
          <span className="word inline-block">WE'RE</span>
          <span className="word inline-block ml-4">A</span>
          <span className="word inline-block ml-4">/</span>
          <br />
          <span className="word inline-block">STUDENT-LED</span>
          <span className="word inline-block ml-4">/</span>
          <br />
          <span className="word inline-block">GROWTH</span>
          <span className="word inline-block ml-4">PARTNER</span>
        </h2>

        {/* Body Copy */}
        <p
          ref={bodyRef}
          className="w-[40vw] body-text text-light/80 text-base md:text-lg will-change-transform mt-2"
        >
          Setu is built by founders-for-founders. We combine analytical rigor with
          hands-on execution to help early-stage teams prioritize, launch, and grow.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
