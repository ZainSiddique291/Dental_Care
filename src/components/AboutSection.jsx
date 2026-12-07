import { CheckCircle2, ShieldCheck, Sparkles, MessageSquareHeart } from 'lucide-react';
import { clinicMedia } from '../assets/mediaMap';

const carePillars = [
  {
    icon: ShieldCheck,
    text: 'Strict instrument sterilization and clean clinical hygiene standards.',
  },
  {
    icon: Sparkles,
    text: 'Thoughtfully designed treatment rooms for calm, comfortable visits.',
  },
  {
    icon: MessageSquareHeart,
    text: 'Clear explanations and honest treatment options before you decide.',
  },
  {
    icon: CheckCircle2,
    text: 'Personalized care plans tailored for adults, seniors, and children.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Clinic Image */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl sm:rounded-3xl bg-[#E8F6F3] p-2.5 sm:p-3.5 border border-[#DCEAE8]">
              <img
                src={clinicMedia.about}
                alt="Clean and modern dental clinic treatment room with ergonomic chair and sterilized equipment"
                className="w-full aspect-[4/3] rounded-xl sm:rounded-2xl object-cover"
              />
            </div>
          </div>

          {/* About Text */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
              About Our Clinic
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight mb-4">
              Caring for Your Smile, Every Step of the Way
            </h2>
            <p className="text-sm sm:text-base text-[#263746] leading-relaxed mb-3.5">
              We believe visiting the dentist should feel reassuring, respectful, and
              straightforward. Our clinic combines modern dental care with a calm, hygienic
              environment designed to help patients of all ages feel at ease.
            </p>
            <p className="text-sm sm:text-base text-[#71808D] leading-relaxed mb-6">
              From routine checkups to restorative and orthodontic procedures, every visit begins
              with careful listening, clear communication, and a personalized approach tailored to
              your comfort and oral health goals.
            </p>

            <ul className="space-y-3">
              {carePillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <li key={pillar.text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E8F6F3] text-[#159A9A]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-sm sm:text-[15px] text-[#263746] leading-snug">
                      {pillar.text}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
