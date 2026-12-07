import { CalendarCheck, ArrowRight, ShieldCheck } from 'lucide-react';
import { clinicMedia } from '../assets/mediaMap';
import { clinicConfig } from '../config/clinicConfig';

export default function HeroSection({ onOpenBooking }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5F8FA] via-[#FFFFFF] to-[#FFFFFF] min-h-[calc(100svh-100px)] lg:min-h-[calc(100svh-101px)] flex items-center"
    >
      {/* Subtle decorative mint glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#E8F6F3] blur-3xl opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#E8F6F3]/60 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-3 min-[375px]:py-4 sm:py-6 lg:py-8 xl:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 min-[375px]:gap-5 lg:gap-10 xl:gap-12 items-center">
          {/* Hero Image: Above heading/text on mobile, right column on desktop */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#DCEAE8] bg-[#E8F6F3] shadow-lg shadow-[#12304A]/8">
                <img
                  src={clinicMedia.hero}
                  alt="Friendly dentist consulting with a smiling patient in a bright modern dental clinic"
                  className="w-full h-[168px] min-[360px]:h-[210px] min-[375px]:h-[230px] min-[390px]:h-[245px] min-[430px]:h-[265px] sm:h-[340px] md:h-[370px] lg:h-[390px] xl:h-[435px] object-cover object-[50%_28%]"
                />
              </div>

              {/* Subtle clinical trust pill overlay on tablet/desktop */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-3.5 left-5 rounded-2xl bg-white/95 backdrop-blur-xs border border-[#DCEAE8] px-4 py-2.5 shadow-md shadow-[#12304A]/8">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
                  <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="text-xs leading-tight">
                  <p className="font-bold text-[#12304A]">Comfort-First Dentistry</p>
                  <p className="text-[#71808D]">Clean, modern & gentle care</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Content: Below image on mobile, left column on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-6 text-left animate-fade-in-up">
            <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 rounded-full bg-[#E8F6F3] px-2.5 py-1 sm:px-3.5 sm:py-1.5 text-[10px] min-[360px]:text-[11px] sm:text-xs font-semibold text-[#159A9A] mb-2 sm:mb-3.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#159A9A] shrink-0" aria-hidden="true" />
              <span className="leading-snug">{clinicConfig.heroTrustStatement}</span>
            </div>

            <h1 className="font-heading text-[22px] min-[360px]:text-[25px] min-[375px]:text-[27px] min-[430px]:text-[30px] sm:text-4xl lg:text-[40px] xl:text-[46px] font-extrabold tracking-tight text-[#12304A] leading-[1.15] mb-2 sm:mb-3.5">
              Your Smile Deserves the Best Dental Care
            </h1>

            <p className="text-[13px] min-[360px]:text-[14px] min-[375px]:text-[14.5px] sm:text-base xl:text-[17px] leading-relaxed text-[#263746]/90 max-w-xl mb-3.5 sm:mb-6">
              Experience comfortable, modern, and personalized dental care with a team dedicated to
              keeping your smile healthy and confident.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex min-h-[44px] sm:min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#159A9A] px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-[15px] font-semibold text-white shadow-sm shadow-[#159A9A]/25 hover:bg-[#118282] active:scale-[0.99] transition-all cursor-pointer"
              >
                <CalendarCheck className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[44px] sm:min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#12304A]/20 bg-white px-5 sm:px-6 py-2.5 sm:py-3 text-sm sm:text-[15px] font-semibold text-[#12304A] hover:bg-[#E8F6F3] hover:border-[#159A9A]/40 transition-all"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#159A9A]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
