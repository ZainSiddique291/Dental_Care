import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { faqItems } from '../config/clinicConfig';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleIndex = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section id="faq" className="bg-white py-14 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Common Questions
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            Clear answers to everyday questions about appointments, treatments, and visiting our
            dental clinic.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#159A9A]/45 bg-[#F5F8FA]'
                    : 'border-[#E4EDF1] bg-white hover:border-[#159A9A]/30'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-4.5 text-left cursor-pointer"
                  >
                    <span className="font-heading text-sm sm:text-base font-bold text-[#12304A] leading-snug">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isOpen
                          ? 'bg-[#159A9A] text-white'
                          : 'bg-[#E8F6F3] text-[#159A9A]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 sm:px-6 sm:pb-5 text-sm sm:text-[15px] text-[#71808D] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
