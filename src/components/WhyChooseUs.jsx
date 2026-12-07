import { UserCheck, Cpu, ShieldPlus, FileCheck2 } from 'lucide-react';
import { whyChooseUsItems } from '../config/clinicConfig';

const iconMap = {
  UserCheck,
  Cpu,
  ShieldPlus,
  FileCheck2,
};

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Why Choose Us
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            Thoughtful Dentistry Built Around Your Comfort
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            Every aspect of our clinic is organized to make dental visits calm, clean, and clear for
            you and your family.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {whyChooseUsItems.map((item) => {
            const Icon = iconMap[item.iconName] || UserCheck;
            return (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl bg-[#F5F8FA] border border-[#E6EEF2] p-6 hover:bg-white hover:border-[#159A9A]/40 hover:shadow-md hover:shadow-[#12304A]/6 transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F6F3] text-[#159A9A] mb-4">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-base sm:text-lg font-bold text-[#12304A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#71808D] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
