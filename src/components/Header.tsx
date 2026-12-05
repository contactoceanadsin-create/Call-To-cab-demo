import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { CONTACT, NAV_ITEMS } from '../data/cabData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-deep-navy border-b border-dark-outline">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-16 lg:h-20 flex items-center justify-between gap-3 lg:gap-6">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={handleNavClick}
          className="flex items-center gap-2.5 lg:gap-3 shrink-0 whitespace-nowrap"
          aria-label="Call To Cab Home"
        >
          <span className="lg:hidden">
            <BrandLogo size="sm" showHeadlights={false} />
          </span>
          <span className="hidden lg:inline-flex">
            <BrandLogo size="md" showHeadlights />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-headline text-title-md lg:text-title-lg text-dark-on-surface tracking-tight whitespace-nowrap">
              {CONTACT.brandName}
            </span>
            <span className="lg:hidden font-label text-label-sm text-primary-80 whitespace-nowrap">
              Ahmedabad • 24×7
            </span>
            <span className="hidden lg:inline font-label text-label-sm text-primary-80 whitespace-nowrap">
              Ahmedabad&apos;s Trusted Cab
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-dark-on-surface hover:text-primary-60'
                    : 'text-dark-on-surface-container hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Call CTA */}
        <a
          href={CONTACT.phoneHref}
          className="hidden lg:inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue text-pure-white px-5 py-2.5 transition-all duration-state-change hover:bg-primary-30 active:scale-95 shrink-0 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span className="font-label text-label-lg tabular-nums">Call Now</span>
        </a>

        {/* Mobile Header Controls */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <a
            href={CONTACT.phoneHref}
            aria-label={`Call ${CONTACT.phoneDisplay}`}
            className="w-10 h-10 rounded-full bg-electric-blue text-pure-white flex items-center justify-center active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            className="w-10 h-10 rounded-full bg-dark-surface-container border border-dark-outline text-dark-on-surface flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile Navigation"
          className="lg:hidden bg-deep-navy border-t border-dark-outline px-4 py-4 flex flex-col gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={handleNavClick}
                className={`font-label text-label-lg py-2 px-3 rounded-md transition-colors ${
                  isActive
                    ? 'bg-dark-primary-container text-dark-on-surface'
                    : 'text-dark-on-surface-container hover:bg-dark-surface hover:text-dark-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href={CONTACT.phoneHref}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue text-pure-white py-3 font-label text-label-lg tabular-nums"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>Call {CONTACT.phoneDisplay}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
