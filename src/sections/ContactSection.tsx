import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, Linkedin, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const darkBlockRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Poster area animations
      gsap.fromTo(
        darkBlockRef.current,
        { x: '-10vw' },
        {
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: posterRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        photoRef.current,
        { x: '10vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: posterRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: posterRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
          delay: 0.3,
        }
      );

      // Form area animation
      gsap.fromTo(
        formRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', organization: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-light z-50"
    >
      {/* Top Poster Area */}
      <div ref={posterRef} className="relative h-auto lg:h-[70vh]">
        {/* Left Dark Block */}
        <div
          ref={darkBlockRef}
          className="absolute left-0 top-0 w-full lg:w-[56vw] h-full bg-navy will-change-transform"
          style={{ zIndex: 1 }}
        />

        {/* Right Photo */}
        <div
          ref={photoRef}
          className="hidden lg:block absolute left-[56vw] top-0 w-[44vw] h-full will-change-transform"
          style={{ zIndex: 2 }}
        >
          <img
            src="/images/contact_photo.jpg"
            alt="Contact"
            className="w-full h-full object-cover"
          />
        </div>

        {/* White Vertical Rule */}
        <div
          className="hidden lg:block absolute left-[56vw] top-0 w-px h-full bg-light/20"
          style={{ zIndex: 3 }}
        />

        {/* Content */}
        <div
          className="relative lg:absolute left-0 lg:left-[6vw] top-0 lg:top-[18vh] w-full lg:w-[44vw] px-6 lg:px-0 py-16 lg:py-0"
          style={{ zIndex: 4 }}
        >
          <h2
            ref={headlineRef}
            className="headline-display text-light mb-8 will-change-transform"
            style={{ fontSize: 'clamp(32px, 4vw, 64px)' }}
          >
            LET'S BUILD
            <span className="ml-4">/</span>
            <br />
            YOUR NEXT
            <br />
            CHAPTER
          </h2>

          <p className="body-text text-slate text-base mb-8 max-w-md">
            Tell us what you're building. We'll reply within 48 hours with next
            steps.
          </p>

          <a
            href="mailto:hello@projectsetu.org"
            className="inline-flex items-center gap-3 bg-cobalt hover:bg-cobalt-dark text-white px-6 py-3 rounded-sm transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="body-text font-medium">Request a call</span>
          </a>
        </div>
      </div>

      {/* Horizontal Rule */}
      <div className="w-full h-px bg-navy/10" />

      {/* Bottom Contact Form Area */}
      <div ref={formRef} className="py-16 lg:py-24 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Contact Details */}
            <div>
              <h3 className="font-sora font-semibold text-navy text-xl mb-6">
                Get in touch
              </h3>

              <div className="flex flex-col gap-6">
                <a
                  href="mailto:hello@projectsetu.org"
                  className="flex items-center gap-3 text-navy-dark hover:text-cobalt transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="body-text">hello@projectsetu.org</span>
                </a>

                <div className="flex items-center gap-3 text-navy-dark">
                  <MapPin className="w-5 h-5" />
                  <span className="body-text">
                    Based in India · Working globally
                  </span>
                </div>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-navy-dark hover:text-cobalt transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                  <span className="body-text">LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right: Form */}
            <div>
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="micro-label text-navy-dark block mb-2"
                  >
                    NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-navy/20 focus:border-cobalt py-2 body-text text-navy outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="micro-label text-navy-dark block mb-2"
                  >
                    EMAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-navy/20 focus:border-cobalt py-2 body-text text-navy outline-none transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="organization"
                    className="micro-label text-navy-dark block mb-2"
                  >
                    ORGANIZATION
                  </label>
                  <input
                    type="text"
                    id="organization"
                    name="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-navy/20 focus:border-cobalt py-2 body-text text-navy outline-none transition-colors"
                    placeholder="Company or startup name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="micro-label text-navy-dark block mb-2"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full bg-transparent border-b border-navy/20 focus:border-cobalt py-2 body-text text-navy outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className="self-start flex items-center gap-2 bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-sm transition-colors disabled:opacity-70"
                >
                  {isSubmitted ? (
                    <>
                      <span className="body-text font-medium">Message sent!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span className="body-text font-medium">Send message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
