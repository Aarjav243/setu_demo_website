import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TrendingUp, Palette, Megaphone, Heart, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        gsap.fromTo(
          card,
          { x: '8vw', opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
            delay: index * 0.1,
          }
        );

        // Top rule animation
        const rule = card.querySelector('.top-rule');
        if (rule) {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              },
              delay: index * 0.1 + 0.2,
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: TrendingUp,
      title: 'Business Consulting',
      description:
        'Business models, unit economics, and go-to-market planning.',
      featured: true,
    },
    {
      icon: Palette,
      title: 'Brand Consulting',
      description: 'Positioning, messaging, and identity systems.',
      featured: false,
    },
    {
      icon: Megaphone,
      title: 'Advertising',
      description: 'Paid acquisition, creative testing, and channel strategy.',
      featured: false,
    },
    {
      icon: Heart,
      title: 'Non-profit Consulting',
      description: 'Program design, funding narratives, and impact measurement.',
      featured: false,
    },
    {
      icon: BarChart3,
      title: 'Marketing Consulting',
      description: 'Content systems, lifecycle marketing, and retention.',
      featured: false,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-navy py-24 md:py-32 z-50"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Heading Block (sticky) */}
          <div
            ref={headingRef}
            className="lg:w-[34vw] lg:sticky lg:top-[18vh] lg:self-start"
          >
            <span className="micro-label text-slate block mb-4">SERVICES</span>
            <h2
              className="headline-display text-light mb-6"
              style={{ fontSize: 'clamp(32px, 4vw, 64px)' }}
            >
              WHAT WE
              <span className="ml-4">/</span>
              <br />
              BUILD WITH YOU
            </h2>
            <p className="body-text text-slate text-base">
              End-to-end support for early-stage teams—clear roadmaps, sharp
              positioning, and campaigns that convert.
            </p>
          </div>

          {/* Right Service List */}
          <div className="lg:w-[50vw] lg:ml-auto flex flex-col gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  ref={(el) => { cardsRef.current[index] = el; }}
                  className="relative group"
                >
                  {/* Top Rule */}
                  <div className="top-rule absolute top-0 left-0 w-full h-px bg-light/50 origin-left" />

                  <div className="py-8 flex items-start gap-6">
                    {/* Icon */}
                    <div className="w-12 h-12 rounded-sm bg-cobalt/10 flex items-center justify-center flex-shrink-0 group-hover:bg-cobalt/20 transition-colors">
                      <Icon className="w-6 h-6 text-cobalt" />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-sora font-semibold text-light text-xl md:text-2xl">
                          {service.title}
                        </h3>
                        {service.featured && (
                          <span className="micro-label text-cobalt bg-cobalt/10 px-2 py-1 rounded-sm">
                            MOST REQUESTED
                          </span>
                        )}
                      </div>
                      <p className="body-text text-slate text-sm md:text-base">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
