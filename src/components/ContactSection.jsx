import { MapPin, Phone, MessageCircle, Mail, Clock, ExternalLink, Navigation } from 'lucide-react';
import { clinicConfig } from '../config/clinicConfig';

export default function ContactSection() {
  const hasPhone = Boolean(clinicConfig.phoneRaw);
  const hasWhatsApp = Boolean(clinicConfig.whatsappNumber);
  const hasMapUrl = Boolean(clinicConfig.googleMapsUrl);
  const hasEmbedUrl = Boolean(clinicConfig.googleMapsEmbedUrl);

  return (
    <section id="contact" className="bg-[#F5F8FA] py-14 sm:py-18 lg:py-20 border-t border-[#E6EEF2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Location & Contact
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            Visit or Reach Our Dental Clinic
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            All address, phone, WhatsApp, and map details below are cleanly structured placeholders
            for a clinic in Pakistan and can be updated from one configuration file.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Details Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Address */}
            <div className="rounded-2xl bg-white border border-[#E4EDF1] p-5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A] mb-3.5">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-sm font-bold text-[#12304A]">Clinic Address</h3>
              <p className="mt-1.5 text-sm text-[#263746] leading-relaxed">
                {clinicConfig.addressLine}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#159A9A]">{clinicConfig.city}</p>
            </div>

            {/* Phone & WhatsApp */}
            <div className="rounded-2xl bg-white border border-[#E4EDF1] p-5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A] mb-3.5">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-sm font-bold text-[#12304A]">Phone & WhatsApp</h3>
              <div className="mt-1.5 space-y-2.5 text-sm">
                {hasPhone ? (
                  <a
                    href={`tel:${clinicConfig.phoneRaw}`}
                    className="block font-semibold text-[#12304A] hover:text-[#159A9A] transition-colors"
                  >
                    {clinicConfig.phoneDisplay}
                  </a>
                ) : (
                  <p className="text-[#71808D]">{clinicConfig.phoneDisplay}</p>
                )}

                {hasWhatsApp ? (
                  <a
                    href={`https://wa.me/${clinicConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#E8F6F3] border border-[#159A9A]/30 px-3 py-1.5 text-xs font-semibold text-[#12304A] hover:bg-[#159A9A] hover:text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>WhatsApp: {clinicConfig.whatsappDisplay}</span>
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#71808D]">
                    <MessageCircle className="h-3.5 w-3.5 text-[#159A9A]" aria-hidden="true" />
                    <span>WhatsApp: {clinicConfig.whatsappDisplay}</span>
                  </p>
                )}
                <p className="text-[11px] text-[#71808D]">Demo contact number (easy to update)</p>
              </div>
            </div>

            {/* Email */}
            <div className="rounded-2xl bg-white border border-[#E4EDF1] p-5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A] mb-3.5">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-sm font-bold text-[#12304A]">Email Address</h3>
              <a
                href={`mailto:${clinicConfig.email}`}
                className="mt-1.5 inline-block break-all text-sm text-[#263746] hover:text-[#159A9A] transition-colors"
              >
                {clinicConfig.email}
              </a>
              <p className="mt-1 text-xs text-[#71808D]">Editable email placeholder</p>
            </div>

            {/* Opening Hours */}
            <div className="rounded-2xl bg-white border border-[#E4EDF1] p-5 shadow-2xs">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A] mb-3.5">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-sm font-bold text-[#12304A]">Opening Hours</h3>
              <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-[#263746]">
                {clinicConfig.openingHoursDetailed.map((entry) => (
                  <li key={entry.days}>
                    <span className="font-semibold text-[#12304A]">{entry.days}:</span>{' '}
                    <span className="text-[#71808D]">{entry.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Location Card / Google Maps Embed Placeholder */}
          <div className="lg:col-span-6">
            {hasEmbedUrl ? (
              <div className="h-full min-h-[290px] overflow-hidden rounded-2xl border border-[#E4EDF1] bg-white shadow-2xs">
                <iframe
                  title={`${clinicConfig.clinicName} Location Map`}
                  src={clinicConfig.googleMapsEmbedUrl}
                  className="h-full w-full min-h-[290px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            ) : (
              <div className="relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#DCEAE8] bg-gradient-to-br from-[#FFFFFF] via-[#E8F6F3]/75 to-[#D9EFEA] p-6 sm:p-8 text-center shadow-2xs">
                {/* Subtle map grid pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #159A9A18 1px, transparent 1px), linear-gradient(to bottom, #159A9A18 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                  }}
                />

                <div className="relative z-10 max-w-md">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12304A] text-white shadow-md shadow-[#12304A]/20 animate-pin-float">
                    <MapPin className="h-7 w-7 text-[#9AD5D5]" aria-hidden="true" />
                  </div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#159A9A] border border-[#DCEAE8] mb-2.5">
                    Google Maps Embed Placeholder
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#12304A]">
                    {clinicConfig.clinicName} — {clinicConfig.city}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#263746]/85 leading-relaxed">
                    {clinicConfig.addressLine}. Add your clinic&apos;s Google Maps share link or
                    embed URL in <code className="text-[#12304A] font-medium">clinicConfig.js</code>{' '}
                    to display an interactive map here.
                  </p>

                  <div className="mt-5 flex justify-center">
                    {hasMapUrl ? (
                      <a
                        href={clinicConfig.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#159A9A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#118282] transition-colors"
                      >
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-xl border border-[#12304A]/15 bg-white/90 px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#12304A]">
                        <Navigation className="h-4 w-4 text-[#159A9A]" aria-hidden="true" />
                        <span>Configurable Directions Link Ready</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
