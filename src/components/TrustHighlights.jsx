import { HeartHandshake, Microscope, Armchair, ClipboardCheck } from 'lucide-react';
import { trustHighlights } from '../config/clinicConfig';

const iconMap = {
  HeartHandshake,
  Microscope,
  Armchair,
  ClipboardCheck,
};

export default function TrustHighlights() {
  return (
    <section aria-label="Clinic Highlights" className="bg-[#F5F8FA] border-y border-[#E6EEF2] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {trustHighlights.map((item) => {
            const Icon = iconMap[item.iconName] || HeartHandshake;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl bg-white border border-[#E6EEF2] p-4 sm:p-5 shadow-2xs hover:border-[#159A9A]/40 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-heading text-sm sm:text-[15px] font-bold text-[#12304A] leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#71808D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
