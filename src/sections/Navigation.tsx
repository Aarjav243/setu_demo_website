import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Approach', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Engagements', id: 'case-studies' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      {/* Fixed Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-navy/90 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-white font-sora text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity"
          >
            सेतु
          </button>

          {/* Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center gap-3 text-white hover:opacity-80 transition-opacity"
          >
            <span className="micro-label hidden sm:block">
              {isMenuOpen ? 'Close' : 'Menu'}
            </span>
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Full Screen Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-navy transition-all duration-500 ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full flex flex-col items-center justify-center">
          <nav className="flex flex-col items-center gap-8">
            {navItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="headline-display text-4xl md:text-6xl text-white hover:text-cobalt transition-colors duration-300"
                style={{
                  transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms',
                  opacity: isMenuOpen ? 1 : 0,
                  transform: isMenuOpen ? 'translateY(0)' : 'translateY(20px)',
                  transition: 'all 0.5s ease',
                }}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div
            className="absolute bottom-12 left-1/2 -translate-x-1/2 text-slate micro-label"
            style={{
              opacity: isMenuOpen ? 1 : 0,
              transition: 'opacity 0.5s ease 0.4s',
            }}
          >
            PROJECT SETU — STARTUP GROWTH PARTNER
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
