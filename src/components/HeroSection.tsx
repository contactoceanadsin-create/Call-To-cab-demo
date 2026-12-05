import { buildWhatsAppUrl, CONTACT, IMAGES } from '../data/cabData';
import { SafeImage } from './SafeImage';

export function HeroSection() {
  const whatsappHeroUrl = buildWhatsAppUrl(
    'Hi Call To Cab, I would like to get a fare quote and claim 20% OFF on my cab booking in Ahmedabad.'
  );

  return (
    <section
      id="hero"
      className="relative bg-premium-dark overflow-hidden pt-6 pb-16 lg:pt-12 lg:pb-32"
    >
      {/* Subtle Ambient Hero Background */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <SafeImage
          src={IMAGES.heroInnova}
          alt=""
          className="w-full h-full object-cover object-center opacity-20 blur-sm scale-105"
          fallbackTone="dark"
          fallbackIcon="local_taxi"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-premium-dark via-premium-dark/90 to-premium-dark/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-premium-dark via-transparent to-premium-dark/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Conversion Content */}
        <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:gap-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-dark-primary-container border border-electric-blue px-3.5 py-1 lg:px-4 lg:py-1.5 w-fit">
            <span className="material-symbols-outlined text-primary-60 text-body-md" aria-hidden="true">
              verified_user
            </span>
            <span className="font-label text-label-sm text-dark-on-primary-container whitespace-nowrap">
              Safe Rides. Better Journeys.
            </span>
          </div>

          <div className="flex flex-col gap-1.5 lg:gap-2">
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-dark-on-surface text-balance">
              Cab Service In Ahmedabad
            </h1>
            <p className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary-60 text-balance">
              Your Journey, Our Priority.
            </p>
          </div>

          <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface-container max-w-prose text-pretty">
            Book affordable one-way, round-trip, airport and outstation cabs with professional drivers, comfortable vehicles and 24×7 booking support.
          </p>

          {/* Repositioned Mobile Automotive Visual */}
          <div className="lg:hidden relative w-full rounded-xl overflow-hidden border border-dark-outline bg-deep-navy">
            <SafeImage
              src={IMAGES.heroInnova}
              alt="Call To Cab white sedan taxi on highway with Statue of Unity and Ahmedabad route map"
              className="w-full h-auto object-cover object-center"
              fallbackTone="dark"
              fallbackLabel="Ahmedabad Cab Service"
              loading="eager"
            />
            <div className="absolute bottom-2.5 left-2.5 flex items-center gap-2 rounded-full bg-deep-navy/90 border border-electric-blue px-3 py-1">
              <span className="material-symbols-outlined text-primary-60 text-body-md" aria-hidden="true">
                local_taxi
              </span>
              <span className="font-label text-label-sm text-dark-on-surface tabular-nums">
                Starting ₹10/km • 20% OFF
              </span>
            </div>
          </div>

          {/* Desktop Promotional Badges */}
          <div className="hidden lg:flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-dark-surface-container border border-dark-outline px-4 py-2">
              <span className="material-symbols-outlined text-primary-60 text-title-md" aria-hidden="true">
                sell
              </span>
              <span className="font-label text-label-lg text-dark-on-surface tabular-nums whitespace-nowrap">
                Starting At ₹10/km
              </span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-royal-blue px-4 py-2">
              <span className="material-symbols-outlined text-pure-white text-title-md" aria-hidden="true">
                local_offer
              </span>
              <span className="font-label text-label-lg text-pure-white tabular-nums whitespace-nowrap">
                Get 20% OFF On Booking
              </span>
            </div>
          </div>

          {/* Dual Conversion CTAs */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 lg:pt-1">
            <a
              href={CONTACT.phoneHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-royal-blue text-pure-white px-6 py-4 lg:px-7 lg:py-4 shadow-xl transition-all duration-state-change hover:bg-primary-30 active:scale-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md lg:text-title-lg" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-lg">Call Now &amp; Get 20% OFF</span>
            </a>
            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp-dark text-pure-white px-6 py-3.5 lg:px-7 lg:py-4 shadow-xl transition-all duration-state-change hover:opacity-95 active:scale-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md lg:text-title-lg" aria-hidden="true">
                chat
              </span>
              <span className="font-label text-label-lg">Get Fare On WhatsApp</span>
            </a>
          </div>

          {/* Mobile Trust Indicators */}
          <div className="flex lg:hidden flex-wrap items-center justify-between w-full gap-2 pt-1">
            <span className="font-label text-label-sm text-dark-on-surface">✓ Verified Drivers</span>
            <span className="font-label text-label-sm text-dark-on-surface">✓ Clean AC Cabs</span>
            <span className="font-label text-label-sm text-dark-on-surface">✓ 24×7 Support</span>
          </div>

          {/* Desktop Trust Indicators */}
          <div className="hidden lg:flex flex-wrap items-center gap-6 pt-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-60 text-title-md" aria-hidden="true">
                badge
              </span>
              <span className="font-label text-label-lg text-dark-on-surface whitespace-nowrap">
                Verified Drivers
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-60 text-title-md" aria-hidden="true">
                ac_unit
              </span>
              <span className="font-label text-label-lg text-dark-on-surface whitespace-nowrap">
                Clean AC Cabs
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-60 text-title-md" aria-hidden="true">
                support_agent
              </span>
              <span className="font-label text-label-lg text-dark-on-surface whitespace-nowrap">
                24×7 Booking Support
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Banner Visual */}
        <div className="hidden lg:flex lg:col-span-6 items-center justify-center">
          <div className="w-full rounded-xl overflow-hidden border border-electric-blue/40 shadow-2xl bg-deep-navy">
            <SafeImage
              src={IMAGES.heroInnova}
              alt="Call To Cab white sedan taxi on highway with Statue of Unity and Ahmedabad route map"
              className="w-full h-auto object-cover object-center block"
              fallbackTone="dark"
              fallbackLabel="Call To Cab Ahmedabad"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
