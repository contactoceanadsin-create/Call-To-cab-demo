import { useState } from 'react';
import { buildWhatsAppUrl, CONTACT, FAQS, IMAGES } from '../data/cabData';
import { SafeImage } from './SafeImage';

export function FaqAndFinalCta() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const finalWhatsAppUrl = buildWhatsAppUrl(
    'Hi Call To Cab, here are my travel details for a cab booking from Ahmedabad:'
  );

  return (
    <>
      {/* 15. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-light-surface py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <div className="text-left lg:text-center mb-5 lg:mb-12">
            <span className="hidden lg:inline-block rounded-full bg-light-primary-container text-light-on-primary-container px-4 py-1.5 font-label text-label-sm">
              FAQs
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface lg:mt-3">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 lg:gap-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openIndices.includes(idx);
              const hiddenOnMobile = !showAllMobile && idx >= 4;
              return (
                <div
                  key={faq.question}
                  className={`${
                    hiddenOnMobile ? 'hidden lg:block' : 'block'
                  } rounded-lg border bg-light-surface transition-colors ${
                    isOpen ? 'border-light-primary' : 'border-light-outline'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="w-full p-4 lg:p-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-title text-label-lg lg:text-title-md text-light-on-surface">
                      {faq.question}
                    </span>
                    <span
                      className={`material-symbols-outlined text-light-primary shrink-0 transition-transform duration-state-change ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 lg:px-5 lg:pb-5 -mt-1">
                      <p className="font-body text-body-md text-light-on-surface-container text-pretty">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex justify-center lg:hidden">
            <button
              type="button"
              onClick={() => setShowAllMobile((prev) => !prev)}
              className="rounded-full border border-light-outline bg-light-surface-container px-5 py-2 font-label text-label-sm text-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {showAllMobile ? 'Show Fewer Questions' : `Show All ${FAQS.length} Questions`}
            </button>
          </div>
        </div>
      </section>

      {/* 16. FINAL CONVERSION CTA BANNER */}
      <section className="hidden md:block relative bg-premium-dark py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={IMAGES.finalCtaHighway}
            alt="White Toyota Innova SUV travelling on a scenic mountain highway at twilight"
            className="w-full h-full object-cover object-center opacity-80"
            fallbackTone="dark"
            fallbackIcon="route"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-premium-dark via-premium-dark/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
          <div className="max-w-2xl flex flex-col items-start gap-5">
            <h2 className="font-display text-display-md lg:text-display-lg text-dark-on-surface text-balance">
              Your Journey. Our Priority.
            </h2>
            <p className="font-headline text-headline-sm text-primary-80">
              Affordable Fares. Comfortable Rides. Reliable Service.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue text-pure-white px-7 py-4 font-label text-label-lg hover:bg-primary-30 transition-colors active:scale-95 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  call
                </span>
                <span>Call Now &amp; Get Instant Fare</span>
              </a>
              <a
                href={finalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp-dark text-pure-white px-7 py-4 font-label text-label-lg hover:opacity-95 transition-opacity active:scale-95 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>WhatsApp Your Travel Details</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
