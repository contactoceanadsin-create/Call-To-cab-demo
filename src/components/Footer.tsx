import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl, CONTACT, PolicyType } from '../data/cabData';

interface FooterProps {
  onOpenPolicy: (policy: PolicyType) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  const waUrl = buildWhatsAppUrl(
    'Hi Call To Cab, I would like to enquire about booking a cab in Ahmedabad.'
  );

  return (
    <>
      {/* 17. DEEP NAVY FOOTER */}
      <footer
        id="contact"
        className="bg-deep-navy text-dark-on-surface pt-10 pb-28 lg:pt-16 lg:pb-10 border-t border-dark-outline scroll-mt-16"
      >
        {/* Mobile Compact Footer */}
        <div className="lg:hidden px-4 flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <BrandLogo size="sm" showHeadlights={false} />
            <span className="font-headline text-title-lg text-dark-on-surface">
              {CONTACT.brandName}
            </span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-container">
            {CONTACT.location} •{' '}
            <a
              href={CONTACT.phoneHref}
              className="text-primary-60 font-semibold tabular-nums hover:underline"
            >
              {CONTACT.phoneDisplay}
            </a>
          </p>
          <a
            href={CONTACT.emailHref}
            className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface w-fit"
          >
            {CONTACT.email}
          </a>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-label-sm text-dark-on-surface-container pt-2 border-t border-dark-outline">
            <span>© 2026 Call To Cab.</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-dark-on-surface underline-offset-2 hover:underline cursor-pointer"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('terms')}
              className="hover:text-dark-on-surface underline-offset-2 hover:underline cursor-pointer"
            >
              Terms
            </button>
            <span aria-hidden="true">•</span>
            <button
              type="button"
              onClick={() => onOpenPolicy('cancellation')}
              className="hover:text-dark-on-surface underline-offset-2 hover:underline cursor-pointer"
            >
              Cancellation Policy
            </button>
          </div>
        </div>

        {/* Desktop 4-Column Footer */}
        <div className="hidden lg:block">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-12 gap-10 pb-12 border-b border-dark-outline">
            <div className="col-span-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <BrandLogo size="md" showHeadlights={false} />
                <span className="font-headline text-title-lg text-dark-on-surface">
                  {CONTACT.brandName}
                </span>
              </div>
              <p className="font-body text-body-md text-dark-on-surface-container">
                Professional cab, taxi, airport transfer, and outstation vehicle rental company in Ahmedabad, Gujarat. Available 24×7.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="#hero"
                  aria-label="Call To Cab Website"
                  className="w-9 h-9 rounded-full bg-dark-surface border border-dark-outline flex items-center justify-center text-dark-on-surface-container hover:text-dark-on-surface hover:border-electric-blue transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    public
                  </span>
                </a>
                <a
                  href="#fleet"
                  aria-label="Fleet Gallery"
                  className="w-9 h-9 rounded-full bg-dark-surface border border-dark-outline flex items-center justify-center text-dark-on-surface-container hover:text-dark-on-surface hover:border-electric-blue transition-colors"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    photo_camera
                  </span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-whatsapp-dark flex items-center justify-center text-pure-white hover:opacity-90 transition-opacity"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    chat
                  </span>
                </a>
              </div>
            </div>

            <div className="col-span-2 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-dark-on-surface">Quick Links</h3>
              <a
                href="#hero"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Home
              </a>
              <a
                href="#about"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                About Us
              </a>
              <a
                href="#fleet"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Our Fleet
              </a>
              <a
                href="#routes"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Popular Routes
              </a>
            </div>

            <div className="col-span-3 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-dark-on-surface">Cab Services</h3>
              <a
                href="#services"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                One Way &amp; Round Trip
              </a>
              <a
                href="#airport"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Airport Pickup &amp; Drop
              </a>
              <a
                href="#services"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Local Cab Service
              </a>
              <a
                href="#fleet"
                className="font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                Tempo Traveller &amp; Bus
              </a>
            </div>

            <div className="col-span-3 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-dark-on-surface">Contact Us</h3>
              <a
                href={CONTACT.phoneHref}
                className="flex items-center gap-2 font-label text-label-lg text-primary-60 hover:text-primary-80 tabular-nums transition-colors w-fit"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  call
                </span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.emailHref}
                className="flex items-center gap-2 font-body text-body-md text-dark-on-surface-container hover:text-dark-on-surface transition-colors w-fit"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span>{CONTACT.email}</span>
              </a>
              <p className="flex items-start gap-2 font-body text-body-md text-dark-on-surface-container">
                <span
                  className="material-symbols-outlined text-body-md shrink-0 mt-1"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>{CONTACT.location}</span>
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 pt-6 flex items-center justify-between gap-4">
            <p className="font-body text-label-sm text-dark-on-surface-container">
              © 2026 Call To Cab. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="font-body text-label-sm text-dark-on-surface-container hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="font-body text-label-sm text-dark-on-surface-container hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('cancellation')}
                className="font-body text-label-sm text-dark-on-surface-container hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                Cancellation Policy
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* FLOATING CONVERSION BUTTONS (DESKTOP) */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col gap-3">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Call To Cab"
          className="w-14 h-14 rounded-full bg-whatsapp-dark text-pure-white shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            chat
          </span>
        </a>
        <a
          href={CONTACT.phoneHref}
          aria-label={`Call ${CONTACT.phoneDisplay}`}
          className="w-14 h-14 rounded-full bg-electric-blue text-pure-white shadow-2xl flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            call
          </span>
        </a>
      </div>

      {/* STICKY MOBILE CONVERSION BAR */}
      <div className="grid lg:hidden fixed bottom-0 inset-x-0 z-50 bg-deep-navy border-t border-dark-outline px-4 py-2.5 grid-cols-2 gap-3">
        <a
          href={CONTACT.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue text-pure-white py-3 font-label text-label-lg active:scale-95 transition-transform whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span>Call Now</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp-dark text-pure-white py-3 font-label text-label-lg active:scale-95 transition-transform whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            chat
          </span>
          <span>WhatsApp</span>
        </a>
      </div>
    </>
  );
}
