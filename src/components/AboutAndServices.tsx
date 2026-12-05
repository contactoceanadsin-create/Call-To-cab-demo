import {
  CONTACT,
  IMAGES,
  ServiceItem,
  SERVICES,
  WHY_CHOOSE_ITEMS,
} from '../data/cabData';
import { SafeImage } from './SafeImage';

interface AboutAndServicesProps {
  onSelectService: (service: ServiceItem) => void;
}

const USP_ITEMS = [
  {
    icon: 'workspace_premium',
    desktopLabel: '15+ Years Of Experience',
    mobileLabel: '15+ Years Experience',
    emphasis: false,
    showOnMobile: true,
  },
  {
    icon: 'payments',
    desktopLabel: 'Starting ₹10/km',
    mobileLabel: 'Starting ₹10/km',
    emphasis: true,
    showOnMobile: true,
  },
  {
    icon: 'verified',
    desktopLabel: 'Professional Drivers',
    mobileLabel: 'Professional Drivers',
    emphasis: false,
    showOnMobile: true,
  },
  {
    icon: 'schedule',
    desktopLabel: '24×7 Availability',
    mobileLabel: '24×7 Availability',
    emphasis: false,
    showOnMobile: true,
  },
  {
    icon: 'directions_car',
    desktopLabel: 'Clean & Comfortable Cabs',
    mobileLabel: 'Clean AC Cabs',
    emphasis: false,
    showOnMobile: false,
  },
];

const ABOUT_HIGHLIGHTS = [
  { icon: 'person_check', label: 'Experienced Drivers' },
  { icon: 'receipt_long', label: 'Transparent Pricing' },
  { icon: 'home_pin', label: 'Doorstep Pickup & Drop' },
  { icon: 'airline_seat_recline_extra', label: 'Comfortable Journeys' },
];

export function AboutAndServices({ onSelectService }: AboutAndServicesProps) {
  return (
    <>
      {/* 4. USP & TRUST STRIP */}
      <section className="bg-light-surface py-8 lg:py-10 border-b border-light-outline">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Mobile 2x2 Grid */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            {USP_ITEMS.filter((item) => item.showOnMobile).map((item) => (
              <div
                key={item.desktopLabel}
                className="flex items-center gap-2.5 rounded-lg bg-light-surface-container p-3"
              >
                <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                  {item.icon}
                </span>
                <span
                  className={`font-label text-label-sm text-light-on-surface ${
                    item.emphasis ? 'tabular-nums' : ''
                  }`}
                >
                  {item.mobileLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Desktop 5-Column Strip */}
          <div className="hidden lg:grid grid-cols-5 gap-6 items-center">
            {USP_ITEMS.map((item) => (
              <div key={item.desktopLabel} className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </div>
                <span
                  className={`font-label text-light-on-surface ${
                    item.emphasis ? 'text-label-lg tabular-nums' : 'text-label-sm'
                  }`}
                >
                  {item.desktopLabel}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ABOUT CALL TO CAB */}
      <section id="about" className="bg-light-surface py-12 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Desktop Image Column */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="rounded-xl overflow-hidden shadow-xl border border-light-outline">
              <SafeImage
                src={IMAGES.aboutChauffeur}
                alt="Professional Call To Cab chauffeur standing beside a white Toyota Innova Crysta in Ahmedabad"
                className="w-full h-96 object-cover"
                fallbackLabel="Call To Cab Chauffeur"
              />
            </div>
          </div>

          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:gap-6">
            <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm w-fit">
              About Call To Cab
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Your Trusted Travel Partner In Ahmedabad
            </h2>

            {/* Mobile Image */}
            <div className="lg:hidden w-full rounded-xl overflow-hidden border border-light-outline">
              <SafeImage
                src={IMAGES.aboutChauffeur}
                alt="Call To Cab chauffeur beside white Innova Crysta"
                className="w-full h-56 sm:h-72 object-cover"
                fallbackLabel="Call To Cab Chauffeur"
              />
            </div>

            <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-container text-pretty">
              For over 15 years, Call To Cab has connected families, corporate teams, tourists, and airport travellers across Ahmedabad and Gujarat with spotless AC vehicles, courteous local chauffeurs, and honest per-kilometre pricing.
            </p>

            <div className="hidden sm:grid grid-cols-2 gap-4 w-full">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-lg bg-light-surface-container p-4"
                >
                  <span className="material-symbols-outlined text-light-primary shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="font-title text-title-md text-light-on-surface">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-7 py-3.5 transition-all duration-state-change hover:bg-primary-30 active:scale-95 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Know More About Us</span>
              <span className="hidden lg:inline-block material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. OUR CAB SERVICES */}
      <section id="services" className="bg-light-surface-container py-12 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          {/* Left Intro Column */}
          <div className="lg:col-span-4 flex flex-col items-start gap-3 lg:gap-5 lg:sticky lg:top-28">
            <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm">
              <span className="lg:hidden">Our Services</span>
              <span className="hidden lg:inline">Our Cab Services</span>
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Ride Your Way With Call To Cab
            </h2>
            <p className="hidden lg:block font-body text-body-lg text-light-on-surface-container text-pretty">
              From quick local Ahmedabad errands to multi-day Gujarat family tours and corporate airport transfers, choose the service built for your schedule.
            </p>
            <a
              href={CONTACT.phoneHref}
              className="hidden lg:inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3.5 hover:bg-primary-30 transition-colors duration-state-change active:scale-95 whitespace-nowrap"
            >
              <span className="font-label text-label-lg">Book A Ride Now</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>

          {/* Right 6 Service Cards */}
          <div className="lg:col-span-8 flex flex-col md:grid md:grid-cols-2 gap-3 lg:gap-5 items-stretch">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={service.href}
                onClick={() => onSelectService(service)}
                className="group rounded-xl bg-light-surface border border-light-outline p-4 lg:p-6 shadow-sm transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:border-light-primary flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-3 lg:gap-4"
              >
                {/* Mobile layout */}
                <div className="flex lg:hidden items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-md text-light-on-surface truncate">
                      {service.mobileTitle}
                    </h3>
                    <p className="font-body text-label-sm text-light-on-surface-container truncate">
                      {service.mobileDescription}
                    </p>
                  </div>
                </div>
                <span
                  className="lg:hidden material-symbols-outlined text-light-primary shrink-0 transition-transform duration-state-change group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>

                {/* Desktop layout */}
                <div className="hidden lg:flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                  <span
                    className="material-symbols-outlined text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </div>
                <div className="hidden lg:flex flex-col gap-1.5">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {service.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-container">
                    {service.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY CHOOSE CALL TO CAB (DARK CINEMATIC) */}
      <section className="bg-deep-navy py-12 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5 lg:gap-6">
            <span className="rounded-full bg-dark-primary-container text-dark-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm w-fit">
              <span className="lg:hidden">Why Choose Us</span>
              <span className="hidden lg:inline">Why Choose Call To Cab</span>
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
              More Than Just A Taxi Service
            </h2>

            {/* Mobile cockpit image */}
            <div className="lg:hidden w-full rounded-xl overflow-hidden border border-dark-outline">
              <SafeImage
                src={IMAGES.whyChooseCockpit}
                alt="Driver inside modern taxi with GPS screen"
                className="w-full h-48 sm:h-64 object-cover"
                fallbackTone="dark"
                fallbackLabel="GPS-Assisted Taxi Service"
              />
            </div>

            <p className="hidden lg:block font-body text-body-lg text-dark-on-surface-container text-pretty">
              Every ride is backed by disciplined operations, GPS-assisted routing, and direct 24×7 human support so your family or team travels with complete peace of mind.
            </p>

            {/* Mobile 2x2 Compact Feature Grid */}
            <div className="grid grid-cols-2 gap-3 w-full lg:hidden">
              {WHY_CHOOSE_ITEMS.slice(0, 4).map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg bg-dark-surface border border-dark-outline p-3.5 flex flex-col items-start gap-1"
                >
                  <span className="material-symbols-outlined text-primary-60" aria-hidden="true">
                    {item.icon}
                  </span>
                  <p className="font-label text-label-sm text-dark-on-surface">
                    {item.mobileTitle}
                  </p>
                </div>
              ))}
            </div>

            {/* Desktop 2x3 Feature Grid */}
            <div className="hidden lg:grid grid-cols-2 gap-4 w-full pt-2">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-lg bg-dark-surface border border-dark-outline p-4"
                >
                  <div className="w-10 h-10 rounded-md bg-dark-primary-container text-primary-60 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-label text-label-lg text-dark-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-container">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop Cockpit Image */}
          <div className="hidden lg:block lg:col-span-6 relative">
            <div className="rounded-xl overflow-hidden border border-dark-outline shadow-2xl">
              <SafeImage
                src={IMAGES.whyChooseCockpit}
                alt="Professional Call To Cab driver inside modern taxi cockpit with illuminated GPS navigation screen"
                className="w-full h-[460px] object-cover"
                fallbackTone="dark"
                fallbackLabel="GPS-Assisted Taxi Service"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
