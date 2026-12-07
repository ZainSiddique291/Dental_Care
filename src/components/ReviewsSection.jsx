import { Star, Quote } from 'lucide-react';
import { reviewPlaceholders } from '../config/clinicConfig';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="bg-[#F5F8FA] py-14 sm:py-18 lg:py-20 border-t border-[#E6EEF2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-10 sm:mb-12">
          <span className="inline-block rounded-full bg-[#E8F6F3] px-3.5 py-1 text-xs font-semibold tracking-wide text-[#159A9A] uppercase mb-3">
            Patient Feedback
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#12304A] leading-tight">
            What Patients Appreciate About Our Care
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#71808D] leading-relaxed">
            Below are sample review placeholders illustrating how verified patient feedback will
            appear once clinic reviews are connected.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {reviewPlaceholders.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-2xl bg-white border border-[#E4EDF1] p-6 shadow-2xs hover:shadow-md hover:shadow-[#12304A]/6 hover:border-[#159A9A]/40 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="rounded-full bg-[#F5F8FA] border border-[#E6EEF2] px-2.5 py-0.5 text-[11px] font-medium text-[#71808D]">
                  Sample Placeholder
                </span>
              </div>

              <div className="relative flex-1">
                <Quote
                  className="h-6 w-6 text-[#E8F6F3] fill-[#E8F6F3] mb-2"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#263746] leading-relaxed">{review.comment}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0F5F7]">
                <p className="font-heading text-sm font-bold text-[#12304A]">{review.author}</p>
                <p className="text-xs font-medium text-[#159A9A] mt-0.5">{review.serviceTag}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
