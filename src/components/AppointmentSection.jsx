import { Clock, Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import AppointmentForm from './AppointmentForm';
import { clinicConfig } from '../config/clinicConfig';

export default function AppointmentSection({ selectedService }) {
  const hasWhatsApp = Boolean(clinicConfig.whatsappNumber);

  return (
    <section id="appointment" className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#F5F8FA] border border-[#E4EDF1] p-5 sm:p-8 lg:p-12 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Guidance Panel */}
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
                Schedule Your Visit
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight mb-3.5">
                Book Your Dental Appointment
              </h2>
              <p className="text-sm sm:text-base text-[#71808D] leading-relaxed mb-6">
                Select your preferred service, date, and time window. Our reception workflow is
                structured for Pakistani phone numbers (+92) and supports quick WhatsApp request
                sharing when configured.
              </p>

              <div className="space-y-3.5">
                <div className="flex items-start gap-3 rounded-2xl bg-white border border-[#E6EEF2] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#12304A]">
                      Clinic Hours & Walk-Ins
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#71808D]">
                      {clinicConfig.openingHoursShort}
                    </p>
                    <p className="text-xs text-[#159A9A] font-medium mt-0.5">
                      {clinicConfig.walkInNotice}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-white border border-[#E6EEF2] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-heading text-sm font-bold text-[#12304A]">
                      Phone & WhatsApp Desk
                    </h3>
                    <div className="mt-1 space-y-1.5">
                      {clinicConfig.phoneRaw ? (
                        <a
                          href={`tel:${clinicConfig.phoneRaw}`}
                          className="block text-xs sm:text-sm font-medium text-[#12304A] hover:text-[#159A9A] transition-colors"
                        >
                          Phone: {clinicConfig.phoneDisplay}
                        </a>
                      ) : (
                        <p className="text-xs sm:text-sm text-[#71808D]">
                          Phone: {clinicConfig.phoneDisplay}
                        </p>
                      )}
                      {hasWhatsApp ? (
                        <a
                          href={`https://wa.me/${clinicConfig.whatsappNumber}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#159A9A] hover:underline"
                        >
                          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>WhatsApp: {clinicConfig.whatsappDisplay}</span>
                        </a>
                      ) : (
                        <p className="text-xs text-[#71808D] inline-flex items-center gap-1">
                          <MessageCircle className="h-3.5 w-3.5 text-[#159A9A]" aria-hidden="true" />
                          <span>WhatsApp: {clinicConfig.whatsappDisplay}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 px-1 text-xs text-[#71808D]">
                  <ShieldCheck className="h-4 w-4 text-[#159A9A] shrink-0" aria-hidden="true" />
                  <span>
                    Appointment requests are prepared safely on the frontend without unverified
                    auto-confirmation.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-[#E4EDF1] p-5 sm:p-7 shadow-sm">
                <AppointmentForm initialService={selectedService} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
