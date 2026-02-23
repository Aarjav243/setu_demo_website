import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PillarsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPhotoRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.6,
        },
      });

      // Phase 1: ENTRANCE (0%–30%)
      scrollTl.fromTo(
        rightPhotoRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-40vw' },
        { x: 0, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        ruleRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none' },
        0.1
      );

      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        scrollTl.fromTo(
          words,
          { y: 60, rotateX: 20, opacity: 0 },
          { y: 0, rotateX: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.12
        );
      }

      if (listRef.current) {
        const items = listRef.current.querySelectorAll('li');
        scrollTl.fromTo(
          items,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'none' },
          0.18
        );
      }

      scrollTl.fromTo(
        bodyRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.22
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
        { x: 0, y: 0, opacity: 1 },
        { x: '-10vw', y: '-6vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ruleRef.current,
        { x: 0 },
        { x: '-20vw', ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightPhotoRef.current,
        { x: 0, scale: 1 },
        { x: '20vw', scale: 1.06, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        leftPanelRef.current,
        { x: 0 },
        { x: '-10vw', ease: 'power2.in' },
        0.8
      );

      scrollTl.fromTo(
        [listRef.current, bodyRef.current, labelRef.current],
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const pillars = [
    { num: '01', label: 'Strategy' },
    { num: '02', label: 'Growth' },
    { num: '03', label: 'Execution' },
  ];

  return (
    <section
      ref={sectionRef}
      className="pinned-stage z-30"
    >
      {/* Left Dark Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[62vw] h-full bg-navy will-change-transform"
        style={{ zIndex: 1 }}
      />

      {/* Right Photo */}
      <div
        ref={rightPhotoRef}
        className="absolute left-[62vw] top-0 w-[38vw] h-full will-change-transform"
        style={{ zIndex: 2 }}
      >
        <img
          src="/images/workspace.jpg"
          alt="Workspace"
          className="w-full h-full object-cover"
        />
      </div>

      {/* White Horizontal Rule */}
      <div
        ref={ruleRef}
        className="absolute left-0 top-[52vh] w-[62vw] h-px bg-light/75 origin-left will-change-transform"
        style={{ zIndex: 3 }}
      />

      {/* Micro Label */}
      <span
        ref={labelRef}
        className="absolute left-[6vw] top-[10vh] micro-label text-slate will-change-transform"
        style={{ zIndex: 4 }}
      >
        03 / 05
      </span>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[50vw] headline-display text-light will-change-transform"
        style={{
          fontSize: 'clamp(36px, 5.5vw, 88px)',
          zIndex: 4,
        }}
      >
        <span className="word inline-block">STRATEGY</span>
        <span className="word inline-block ml-4">/</span>
        <br />
        <span className="word inline-block">GROWTH</span>
        <span className="word inline-block ml-4">/</span>
        <br />
        <span className="word inline-block">EXECUTION</span>
      </h2>

      {/* Pillar List */}
      <ul
        ref={listRef}
        className="absolute left-[6vw] top-[58vh] flex flex-col gap-4 will-change-transform"
        style={{ zIndex: 4 }}
      >
        {pillars.map((pillar) => (
          <li key={pillar.num} className="flex items-center gap-4">
            <span className="micro-label text-cobalt">{pillar.num}</span>
            <span className="body-text text-light text-lg">{pillar.label}</span>
          </li>
        ))}
      </ul>

      {/* Body */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[78vh] w-[46vw] body-text text-slate text-sm md:text-base will-change-transform"
        style={{ zIndex: 4 }}
      >
        A simple loop: plan what matters, ship what moves the needle, and
        repeat—clearer every cycle.
      </p>
    </section>
  );
};

export default PillarsSection;
