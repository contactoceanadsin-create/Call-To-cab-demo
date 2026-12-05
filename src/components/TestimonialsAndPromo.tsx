import { useState } from 'react';
import {
  buildWhatsAppUrl,
  CONTACT,
  IMAGES,
  TESTIMONIALS,
} from '../data/cabData';
import { SafeImage } from './SafeImage';

export function TestimonialsAndPromo() {
  const [startIndex, setStartIndex] = useState(0);
  const total = TESTIMONIALS.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleThree = [
    TESTIMONIALS[startIndex % total],
    TESTIMONIALS[(startIndex + 1) % total],
    TESTIMONIALS[(startIndex + 2) % total],
  ];

  const promoWhatsAppUrl = buildWhatsAppUrl(
    'Hi Call To Cab, I want to claim the 20% OFF promotional offer on my cab booking in Ahmedabad.'
  );

  return (
    <>
      {/* 13. CUSTOMER TESTIMONIALS */}
      <section className="hidden md:block bg-premium-dark py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex items-end justify-between gap-6 mb-12">
            <div>
              <span className="rounded-full bg-dark-primary-container text-dark-on-primary-container px-4 py-1.5 font-label text-label-sm">
                Verified Feedback
              </span>
              <h2 className="font-headline text-display-md text-dark-on-surface mt-3">
                What Our Customers Say
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-label text-label-sm text-dark-on-surface-container tabular-nums mr-1">
                {startIndex + 1} / {total}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous review"
                className="w-11 h-11 rounded-full bg-dark-surface-container border border-dark-outline text-dark-on-surface hover:border-electric-blue flex items-center justify-center transition-colors cursor-pointer active:scale-95"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_back
                </span>
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next review"
                className="w-11 h-11 rounded-full bg-royal-blue text-pure-white hover:bg-primary-30 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {visibleThree.map((review) => (
              <article
                key={review.id}
                className="rounded-xl bg-light-surface p-7 flex flex-col justify-between gap-5 shadow-lg transition-transform duration-card-hover hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-electric-blue"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <span
                        key={idx}
                        className="material-symbols-outlined material-symbol-filled text-title-md"
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3 py-1 font-label text-label-sm whitespace-nowrap">
                    {review.source}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-container text-pretty">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-3 border-t border-light-outline">
                  <div className="w-10 h-10 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center font-label text-label-lg shrink-0">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-title text-title-md text-light-on-surface">
                      {review.name}
                    </p>
                    <p className="font-body text-label-sm text-light-on-surface-container">
                      {review.tripType}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. PROMOTIONAL BOOKING BANNER (ROYAL / ELECTRIC BLUE) */}
      <section className="bg-royal-blue py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left gap-4 lg:gap-5">
            <span className="hidden lg:inline-block rounded-full bg-pure-white text-royal-blue px-4 py-1.5 font-label text-label-sm">
              Limited-Time Booking Offer
            </span>
            <h2 className="font-display text-display-md-mobile lg:text-display-md text-pure-white text-balance">
              Ready For Your Next Ride?
            </h2>
            <p className="font-headline text-title-lg lg:text-headline-sm text-pure-white">
              Get 20% OFF On Your Cab Booking
            </p>
            <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 lg:gap-4 lg:pt-2">
              <a
                href={CONTACT.phoneHref}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-deep-navy text-pure-white px-7 py-3.5 lg:py-4 font-label text-label-lg hover:bg-premium-dark transition-colors active:scale-95 whitespace-nowrap"
              >
                <span className="hidden lg:inline-block material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>Call Now &amp; Claim Your Offer</span>
              </a>
              <a
                href={promoWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp-dark text-pure-white px-7 py-3.5 lg:py-4 font-label text-label-lg hover:opacity-95 transition-opacity active:scale-95 whitespace-nowrap"
              >
                <span className="hidden lg:inline-block material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Book On WhatsApp</span>
              </a>
            </div>
            <p className="font-body text-label-sm text-pure-white/95">
              <span className="lg:hidden">*Subject to applicable terms &amp; availability.</span>
              <span className="hidden lg:inline">
                *20% OFF promotional offer is subject to applicable terms, route availability, and booking confirmation.
              </span>
            </p>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-end">
            <div className="rounded-xl overflow-hidden shadow-2xl border-2 border-pure-white/30 w-full">
              <SafeImage
                src={IMAGES.promoCabBanner}
                alt="White Call To Cab sedan on electric blue studio surface"
                className="w-full h-72 object-cover"
                fallbackTone="dark"
                fallbackLabel="20% OFF Cab Booking"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
