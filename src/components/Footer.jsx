import { Phone, Mail, Clock, MapPin, Facebook, Instagram, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { clinicConfig, dentalServices } from '../config/clinicConfig';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Clinic', href: '#about' },
  { label: 'Dental Services', href: '#services' },
  { label: 'Our Dentists', href: '#dentists' },
  { label: 'Patient Reviews', href: '#reviews' },
  { label: 'Book Appointment', href: '#appointment' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#12304A] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-4 text-sm text-white/80 leading-relaxed max-w-sm">
              {clinicConfig.description}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={clinicConfig.socialLinks.facebook || '#contact'}
                aria-label="Facebook (Configurable)"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/90 hover:bg-[#159A9A] hover:text-white transition-colors"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={clinicConfig.socialLinks.instagram || '#contact'}
                aria-label="Instagram (Configurable)"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/90 hover:bg-[#159A9A] hover:text-white transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={
                  clinicConfig.whatsappNumber
                    ? `https://wa.me/${clinicConfig.whatsappNumber}`
                    : '#appointment'
                }
                aria-label="WhatsApp Contact"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/90 hover:bg-[#159A9A] hover:text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#9AD5D5] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#9AD5D5] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#9AD5D5] mb-4">
              Dental Services
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm">
              {dentalServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-white/80 hover:text-[#9AD5D5] transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#9AD5D5] mb-4">
              Clinic Details
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {clinicConfig.addressLine}, {clinicConfig.city}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" aria-hidden="true" />
                {clinicConfig.phoneRaw ? (
                  <a
                    href={`tel:${clinicConfig.phoneRaw}`}
                    className="hover:text-[#9AD5D5] transition-colors font-medium"
                  >
                    {clinicConfig.phoneDisplay}
                  </a>
                ) : (
                  <span>{clinicConfig.phoneDisplay}</span>
                )}
              </li>
              {clinicConfig.whatsappNumber && (
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href={`https://wa.me/${clinicConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#9AD5D5] transition-colors font-medium"
                  >
                    WhatsApp: {clinicConfig.whatsappDisplay}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${clinicConfig.email}`}
                  className="break-all hover:text-[#9AD5D5] transition-colors"
                >
                  {clinicConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#159A9A] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{clinicConfig.openingHoursShort}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70 text-center sm:text-left">
          <p>
            © {currentYear} {clinicConfig.clinicName}. All rights reserved.
          </p>
          <p>Designed for modern dental healthcare in Pakistan • Configurable Clinic Template</p>
        </div>
      </div>
    </footer>
  );
}
