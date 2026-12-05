import { BOOKING_STEPS } from '../data/cabData';

const TRUST_METRICS = [
  {
    value: '15+',
    label: 'Years Experience',
    caption: 'Established in Ahmedabad',
  },
  {
    value: '24×7',
    label: 'Booking Support',
    caption: 'Day & Night Dispatch',
  },
  {
    value: '₹10/km',
    label: 'Starting Sedan Fare',
    caption: 'Transparent Billing',
  },
  {
    value: 'Verified',
    label: 'Customer Reviews & Trips',
    caption: 'Across Gujarat & Airport',
  },
];

export function ProcessAndTrust() {
  return (
    <>
      {/* 11. HOW TO BOOK (ANIMATED ROUTE PROCESS) */}
      <section className="bg-light-surface py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col items-start lg:items-center lg:text-center gap-2 lg:gap-3 mb-6 lg:mb-14">
            <span className="hidden lg:inline-block rounded-full bg-light-primary-container text-light-on-primary-container px-4 py-1.5 font-label text-label-sm">
              How It Works
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
              Simple Steps, Easy Ride
            </h2>
            <p className="hidden lg:block font-body text-body-lg text-light-on-surface-container">
              Reserve your cab in under 60 seconds with instant confirmation.
            </p>
          </div>

          <div className="relative">
            {/* Decorative Animated Route Connecting All 4 Steps (Desktop) */}
            <svg
              className="hidden lg:block absolute top-10 left-0 w-full h-12 pointer-events-none"
              viewBox="0 0 1200 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M120 24 Q 300 4, 480 24 T 840 24 T 1080 24"
                stroke="#0076FB"
                strokeWidth="3"
                strokeDasharray="10 10"
                className="animate-route-dash"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:grid lg:grid-cols-4 gap-4 lg:gap-8">
              {BOOKING_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="flex flex-row lg:flex-col items-center lg:text-center gap-3.5 lg:gap-4"
                >
                  <div
                    className={`w-10 h-10 lg:w-20 lg:h-20 rounded-full flex items-center justify-center shrink-0 lg:shadow-lg lg:border-4 lg:border-light-surface ${
                      step.isLast
                        ? 'bg-royal-blue text-pure-white'
                        : 'bg-light-primary text-light-on-primary'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-title-md lg:text-headline-md"
                      aria-hidden="true"
                    >
                      {step.icon}
                    </span>
                  </div>
                  <div className="flex flex-col lg:items-center lg:gap-2">
                    <h3 className="font-title lg:font-headline text-title-md lg:text-title-lg text-light-on-surface">
                      {step.title}
                    </h3>
                    <p className="hidden lg:block font-body text-body-md text-light-on-surface-container">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. BUSINESS TRUST SECTION */}
      <section className="hidden md:block bg-deep-navy py-16 lg:py-20 border-b border-dark-outline">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 text-center">
          <span className="rounded-full bg-dark-primary-container text-dark-on-primary-container px-4 py-1.5 font-label text-label-sm">
            Trusted Across Gujarat
          </span>
          <h2 className="font-headline text-display-md text-dark-on-surface mt-4 mb-12">
            Your Trust Drives Us Forward
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl bg-dark-surface border border-dark-outline p-8 flex flex-col items-center gap-2"
              >
                <span className="font-display text-display-md text-primary-60 tabular-nums">
                  {metric.value}
                </span>
                <span className="font-title text-title-md text-dark-on-surface">
                  {metric.label}
                </span>
                <span className="font-body text-label-sm text-dark-on-surface-container">
                  {metric.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
