import { useState, useEffect } from 'react';
import { Clock, Phone, MessageCircle, CalendarCheck, Menu, X, Info } from 'lucide-react';
import Logo from './Logo';
import { clinicConfig } from '../config/clinicConfig';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Our Dentists', href: '#dentists' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenBooking }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const hasConfiguredPhone = Boolean(clinicConfig.phoneRaw);
  const hasConfiguredWhatsApp = Boolean(clinicConfig.whatsappNumber);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-shadow duration-200 ${
        isScrolled ? 'shadow-md shadow-[#12304A]/8' : ''
      }`}
    >
      {/* Top Information Bar */}
      <div className="bg-[#12304A] text-white">
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-1 lg:gap-4 text-[10.5px] min-[360px]:text-[11px] sm:text-xs leading-tight">
            {/* Row 1 on mobile/tablet: Hours + Phone */}
            <div className="flex items-center justify-between lg:justify-start gap-x-2 sm:gap-x-4 min-w-0">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 text-[#E8F6F3] font-medium whitespace-nowrap">
                <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#159A9A] shrink-0" aria-hidden="true" />
                <span>{clinicConfig.openingHoursShort}</span>
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5 text-white/85 whitespace-nowrap">
                <Info className="h-3.5 w-3.5 text-[#159A9A] shrink-0" aria-hidden="true" />
                <span>{clinicConfig.walkInNotice}</span>
              </span>
              <div className="lg:hidden shrink-0">
                {hasConfiguredPhone ? (
                  <a
                    href={`tel:${clinicConfig.phoneRaw}`}
                    className="inline-flex items-center gap-1 text-white hover:text-[#9AD5D5] transition-colors font-medium whitespace-nowrap"
                  >
                    <Phone className="h-3 w-3 text-[#159A9A] shrink-0" aria-hidden="true" />
                    <span>{clinicConfig.phoneDisplayShort}</span>
                  </a>
                ) : (
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-white/90 hover:text-[#9AD5D5] transition-colors whitespace-nowrap"
                  >
                    <Phone className="h-3 w-3 text-[#159A9A] shrink-0" aria-hidden="true" />
                    <span>{clinicConfig.phoneDisplayShort}</span>
                  </a>
                )}
              </div>
            </div>

            {/* Line 2 on mobile/tablet: Walk-in info + WhatsApp */}
            <div className="flex items-center justify-between lg:justify-end gap-x-2 sm:gap-x-4 min-w-0">
              <span className="lg:hidden inline-flex items-center gap-1 text-white/85 whitespace-nowrap">
                <Info className="h-3 w-3 text-[#159A9A] shrink-0" aria-hidden="true" />
                <span className="min-[360px]:hidden">Walk-ins Welcome</span>
                <span className="hidden min-[360px]:inline">{clinicConfig.walkInNotice}</span>
              </span>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <div className="hidden lg:block">
                  {hasConfiguredPhone ? (
                    <a
                      href={`tel:${clinicConfig.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 text-white hover:text-[#9AD5D5] transition-colors font-medium"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#159A9A] shrink-0" aria-hidden="true" />
                      <span>{clinicConfig.phoneDisplayShort}</span>
                    </a>
                  ) : (
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#9AD5D5] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#159A9A] shrink-0" aria-hidden="true" />
                      <span>{clinicConfig.phoneDisplayShort}</span>
                    </a>
                  )}
                </div>

                {hasConfiguredWhatsApp && (
                  <a
                    href={`https://wa.me/${clinicConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-[#159A9A]/25 hover:bg-[#159A9A] px-2.5 py-0.5 text-[#E8F6F3] hover:text-white transition-colors font-semibold whitespace-nowrap"
                  >
                    <MessageCircle className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Primary Navigation"
        className="bg-white/95 backdrop-blur-md border-b border-[#E6EEF2]"
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <div className="flex h-[58px] sm:h-[68px] items-center justify-between gap-2">
            <Logo />

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-[#263746] hover:text-[#159A9A] rounded-lg hover:bg-[#E8F6F3]/60 transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="ml-2 inline-flex items-center gap-2 rounded-xl bg-[#159A9A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#118282] active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap"
              >
                <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="hidden min-[390px]:inline-flex items-center gap-1.5 rounded-xl bg-[#159A9A] px-3 py-2 text-xs font-semibold text-white hover:bg-[#118282] transition-colors cursor-pointer"
              >
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Book</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE6EC] bg-[#F5F8FA] text-[#12304A] hover:bg-[#E8F6F3] transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-[#E6EEF2] bg-white ${
            mobileMenuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0 border-t-0'
          }`}
        >
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#263746] hover:bg-[#E8F6F3] hover:text-[#12304A] transition-colors"
              >
                <span>{link.label}</span>
              </a>
            ))}
            <div className="pt-2 pb-1 space-y-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#159A9A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#118282] transition-colors cursor-pointer"
              >
                <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                <span>Book Appointment</span>
              </button>

              {hasConfiguredPhone && (
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${clinicConfig.phoneRaw}`}
                    onClick={handleLinkClick}
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE6EC] bg-[#F5F8FA] px-3 py-2 text-xs font-semibold text-[#12304A] hover:bg-[#E8F6F3] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#159A9A]" aria-hidden="true" />
                    <span>Call Clinic</span>
                  </a>
                  {hasConfiguredWhatsApp && (
                    <a
                      href={`https://wa.me/${clinicConfig.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={handleLinkClick}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#159A9A]/30 bg-[#E8F6F3] px-3 py-2 text-xs font-semibold text-[#12304A] hover:bg-[#159A9A] hover:text-white transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#159A9A]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
