import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const CaseStudiesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const photo = card.querySelector('.card-photo');
        const textPanel = card.querySelector('.card-text');
        const rule = card.querySelector('.card-rule');

        gsap.fromTo(
          photo,
          { x: index % 2 === 0 ? '-6vw' : '6vw', scale: 1.04, opacity: 0 },
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        gsap.fromTo(
          textPanel,
          { x: index % 2 === 0 ? '4vw' : '-4vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            delay: 0.2,
          }
        );

        gsap.fromTo(
          rule,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
            delay: 0.3,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const caseStudies = [
    {
      image: '/images/case_study_01.jpg',
      title: 'Fintech Onboarding Overhaul',
      tags: ['Product', 'Growth'],
      description:
        'Reduced drop-off by 30% with a simpler flow and clearer value promise.',
    },
    {
      image: '/images/case_study_02.jpg',
      title: 'Brand Launch for a Climate Startup',
      tags: ['Brand', 'Campaign'],
      description:
        'Built positioning, site, and launch campaign in 6 weeks.',
    },
    {
      image: '/images/case_study_03.jpg',
      title: 'Nonprofit Fundraising System',
      tags: ['Nonprofit', 'Strategy'],
      description:
        'Designed donor journeys and reporting that improved retention.',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="case-studies"
      className="relative bg-navy py-24 md:py-32 z-50"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header Row */}
        <div
          ref={headerRef}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16"
        >
          <h2
            className="headline-display text-light"
            style={{ fontSize: 'clamp(32px, 4vw, 64px)' }}
          >
            SELECTED
            <span className="ml-4">/</span>
            <br />
            ENGAGEMENTS
          </h2>
          <p className="body-text text-slate text-base lg:max-w-[38vw] lg:text-right">
            A few ways we've helped teams move faster and grow smarter.
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="flex flex-col gap-12">
          {caseStudies.map((study, index) => (
            <div
              key={study.title}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="relative w-full lg:w-[88vw] mx-auto h-auto lg:h-[56vh] bg-navy-light overflow-hidden group cursor-pointer"
              style={{ boxShadow: '0 18px 40px rgba(0,0,0,0.28)' }}
            >
              <div
                className={`flex flex-col ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } h-full`}
              >
                {/* Photo */}
                <div className="card-photo relative w-full lg:w-[55%] h-[40vh] lg:h-full overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* White Rule */}
                <div
                  className={`card-rule hidden lg:block absolute ${
                    index % 2 === 0 ? 'left-[55%]' : 'right-[55%]'
                  } top-0 w-px h-full bg-light/50 origin-top`}
                />

                {/* Text Panel */}
                <div className="card-text w-full lg:w-[45%] p-8 lg:p-12 flex flex-col justify-center">
                  {/* Cobalt Accent Block */}
                  <div className="w-8 h-1 bg-cobalt mb-6" />

                  <h3 className="font-sora font-semibold text-light text-xl md:text-2xl lg:text-3xl mb-3">
                    {study.title}
                  </h3>

                  {/* Tags */}
                  <div className="flex gap-2 mb-4">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="micro-label text-slate bg-light/5 px-2 py-1 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <p className="body-text text-slate text-sm md:text-base mb-6">
                    {study.description}
                  </p>

                  {/* Link */}
                  <button className="flex items-center gap-2 text-cobalt hover:text-light transition-colors group/link">
                    <span className="body-text text-sm">Read the story</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;
