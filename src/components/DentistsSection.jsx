import { GraduationCap } from 'lucide-react';
import { dentistPlaceholders } from '../config/clinicConfig';
import { dentistMediaMap } from '../assets/mediaMap';

export default function DentistsSection() {
  return (
    <section id="dentists" className="bg-[#F5F8FA] py-14 sm:py-18 lg:py-20 border-t border-[#E6EEF2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Our Dentists
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            Meet Our Dental Care Team
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            Dedicated dental professionals committed to attentive, respectful, and patient-focused
            care. Profile details below are editable placeholders ready for your clinic&apos;s
            verified team roster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dentistPlaceholders.map((dentist) => {
            const media = dentistMediaMap[dentist.imageKey];
            return (
              <article
                key={dentist.id}
                className="flex flex-col rounded-2xl bg-white border border-[#E4EDF1] overflow-hidden shadow-2xs hover:shadow-md hover:shadow-[#12304A]/8 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8F6F3]">
                  <img
                    src={media.src}
                    alt={`${dentist.name} portrait placeholder`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <span className="absolute top-3 right-3 rounded-full bg-white/95 backdrop-blur-xs border border-[#DCEAE8] px-2.5 py-1 text-[11px] font-medium text-[#71808D]">
                    {media.isPlaceholderGraphic ? 'Portrait Placeholder' : 'Profile Placeholder'}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-heading text-lg font-bold text-[#12304A]">
                    {dentist.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-[#159A9A]">
                    {dentist.designation}
                  </p>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#71808D] bg-[#F5F8FA] rounded-lg px-2.5 py-1.5 w-fit">
                    <GraduationCap className="h-3.5 w-3.5 text-[#159A9A] shrink-0" aria-hidden="true" />
                    <span>{dentist.qualification}</span>
                  </div>
                  <p className="mt-3.5 text-sm text-[#263746]/90 leading-relaxed flex-1">
                    {dentist.intro}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
