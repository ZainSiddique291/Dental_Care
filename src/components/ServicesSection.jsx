import {
  Stethoscope,
  Sparkles,
  Sun,
  ShieldCheck,
  HeartPulse,
  Layers,
  Smile,
  CheckCircle2,
  Crown,
  Baby,
  ArrowUpRight,
} from 'lucide-react';
import { dentalServices } from '../config/clinicConfig';
import { serviceMediaMap } from '../assets/mediaMap';

const serviceIconMap = {
  Stethoscope,
  Sparkles,
  Sun,
  ShieldCheck,
  HeartPulse,
  Layers,
  Smile,
  CheckCircle2,
  Crown,
  Baby,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="bg-[#F5F8FA] py-14 sm:py-18 lg:py-20 border-t border-[#E6EEF2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Our Dental Services
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            Comprehensive Dental Care Under One Roof
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            Thoughtfully planned preventive, restorative, and family dental treatments delivered in
            a clean and supportive clinical setting.
          </p>
        </div>

        {/* Responsive Balanced Grid (Centered final row on desktop) */}
        <div className="flex flex-wrap justify-center gap-5 sm:gap-6">
          {dentalServices.map((service) => {
            const Icon = serviceIconMap[service.iconName] || Stethoscope;
            const imageSrc = serviceMediaMap[service.imageKey];

            return (
              <article
                key={service.id}
                className="group flex flex-col w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] xl:w-[calc(25%-18px)] rounded-2xl bg-white border border-[#E4EDF1] overflow-hidden shadow-2xs hover:shadow-md hover:shadow-[#12304A]/8 hover:-translate-y-1 hover:border-[#159A9A]/40 transition-all duration-300"
              >
                {/* Visual Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F6F3]">
                  <img
                    src={imageSrc}
                    alt={`${service.title} dental care illustration`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/95 text-[#159A9A] shadow-xs border border-[#DCEAE8]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-base sm:text-[17px] font-bold text-[#12304A] group-hover:text-[#159A9A] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#71808D] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-[#F0F5F7]">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold text-[#159A9A] hover:text-[#12304A] transition-colors cursor-pointer"
                    >
                      <span>Book Consultation</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
