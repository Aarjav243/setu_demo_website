import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-navy py-12 px-6 lg:px-12 z-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-white font-sora text-2xl font-bold tracking-tight">
            सेतु
          </div>

          {/* Tagline */}
          <p className="body-text text-slate text-sm text-center">
            Bridge to Scale — Startup Growth Partner
          </p>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-slate text-sm">
            <span>{currentYear} Project Setu.</span>
            <span className="hidden sm:inline">Made with</span>
            <Heart className="w-4 h-4 text-cobalt hidden sm:inline" />
            <span className="hidden sm:inline">by student founders.</span>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 pt-8 border-t border-light/10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="micro-label text-slate hover:text-light transition-colors"
          >
            APPROACH
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="micro-label text-slate hover:text-light transition-colors"
          >
            SERVICES
          </a>
          <a
            href="#case-studies"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('case-studies')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="micro-label text-slate hover:text-light transition-colors"
          >
            ENGAGEMENTS
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="micro-label text-slate hover:text-light transition-colors"
          >
            CONTACT
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
