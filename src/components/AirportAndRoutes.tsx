import { useState } from 'react';
import {
  AIRPORT_FEATURES,
  IMAGES,
  POPULAR_ROUTES,
  RouteItem,
} from '../data/cabData';
import { SafeImage } from './SafeImage';

interface AirportAndRoutesProps {
  onOpenAirportQuote: () => void;
  onCheckRouteFare: (route: RouteItem) => void;
}

export function AirportAndRoutes({
  onOpenAirportQuote,
  onCheckRouteFare,
}: AirportAndRoutesProps) {
  const [showAllMobileRoutes, setShowAllMobileRoutes] = useState(false);

  const mobileRoutes = showAllMobileRoutes
    ? POPULAR_ROUTES
    : POPULAR_ROUTES.filter((r) => r.featuredMobile);

  return (
    <>
      {/* 9. AIRPORT TRANSFER PROMOTIONAL SECTION */}
      <section
        id="airport"
        className="relative bg-premium-dark py-14 lg:py-24 overflow-hidden scroll-mt-20"
      >
        <div className="absolute inset-0 pointer-events-none">
          <SafeImage
            src={IMAGES.airportBanner}
            alt="White Toyota Innova Crysta at Ahmedabad Airport with ascending airplane at dusk"
            className="w-full h-full object-cover object-center opacity-35 lg:opacity-80"
            fallbackTone="dark"
            fallbackIcon="flight_takeoff"
          />
          <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-premium-dark via-premium-dark/80 to-premium-dark/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4 lg:gap-6">
            <span className="rounded-full bg-dark-primary-container border border-electric-blue text-dark-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm w-fit">
              <span className="lg:hidden">Airport Transfers</span>
              <span className="hidden lg:inline">Ahmedabad Airport Transfers</span>
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-dark-on-surface text-balance">
              Stress-Free Airport Transfers
            </h2>
            <p className="font-body text-body-md lg:text-body-lg text-dark-on-surface-container max-w-prose text-pretty">
              <span className="lg:hidden">
                Scheduled 24×7 pickups and drops at Ahmedabad Airport with clean AC cabs and transparent fares.
              </span>
              <span className="hidden lg:inline">
                Whether you land at 3 AM or catch an early morning flight, our dedicated airport chauffeurs ensure punctual terminal pickups and smooth drops across Ahmedabad and Gujarat.
              </span>
            </p>
            <button
              type="button"
              onClick={onOpenAirportQuote}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-royal-blue text-pure-white px-7 py-3.5 lg:py-4 font-label text-label-lg hover:bg-primary-30 transition-all active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                flight_takeoff
              </span>
              <span>Book Your Airport Cab</span>
            </button>
          </div>

          <div className="hidden lg:flex lg:col-span-5 flex-col gap-3">
            {AIRPORT_FEATURES.map((feat) => (
              <div
                key={feat.label}
                className="flex items-center gap-3 rounded-lg bg-deep-navy/90 border border-dark-outline px-5 py-3.5"
              >
                <span className="material-symbols-outlined text-primary-60 shrink-0" aria-hidden="true">
                  {feat.icon}
                </span>
                <span className="font-title text-title-md text-dark-on-surface">
                  {feat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. POPULAR TAXI ROUTES */}
      <section id="routes" className="bg-light-surface-container py-12 lg:py-20 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="flex flex-col items-start lg:items-center lg:text-center gap-2 lg:gap-3 mb-6 lg:mb-12">
            <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm">
              <span className="lg:hidden">Popular Routes</span>
              <span className="hidden lg:inline">Popular Taxi Routes</span>
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
              Explore Gujarat With Call To Cab
            </h2>
            <p className="hidden lg:block font-body text-body-lg text-light-on-surface-container max-w-prose">
              One-way and round-trip outstation cabs from Ahmedabad to Gujarat&apos;s top business, heritage, and pilgrimage destinations.
            </p>
          </div>

          {/* Mobile 2-Column Compact Route Cards */}
          <div className="md:hidden flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              {mobileRoutes.map((route) => (
                <button
                  key={`mobile-${route.id}`}
                  type="button"
                  onClick={() => onCheckRouteFare(route)}
                  className="text-left rounded-xl bg-light-surface border border-light-outline overflow-hidden flex flex-col cursor-pointer active:scale-[0.98] transition-transform"
                >
                  <SafeImage
                    src={route.image}
                    alt={route.alt}
                    className="w-full h-24 object-cover"
                    fallbackIcon="location_on"
                    fallbackLabel={route.destination}
                  />
                  <div className="p-3 flex flex-col gap-1 flex-1 justify-between">
                    <span className="font-title text-label-lg text-light-on-surface">
                      {route.mobileTitle}
                    </span>
                    <span className="font-label text-label-sm text-light-primary">
                      Check Fare →
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setShowAllMobileRoutes((prev) => !prev)}
              className="self-center rounded-full border border-light-outline bg-light-surface px-5 py-2 font-label text-label-sm text-light-primary hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {showAllMobileRoutes ? 'Show Fewer Routes' : 'View All 8 Gujarat Routes'}
            </button>
          </div>

          {/* Tablet & Desktop 4-Column Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {POPULAR_ROUTES.map((route) => (
              <article
                key={route.id}
                className="group rounded-xl bg-light-surface border border-light-outline overflow-hidden shadow-sm hover:shadow-xl transition-all duration-card-hover hover:-translate-y-1 flex flex-col justify-between"
              >
                <div className="overflow-hidden">
                  <SafeImage
                    src={route.image}
                    alt={route.alt}
                    className="w-full h-44 object-cover transition-transform duration-card-hover group-hover:scale-105"
                    fallbackIcon="location_on"
                    fallbackLabel={route.destination}
                  />
                </div>
                <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                  <div className="flex items-start gap-2">
                    <span
                      className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <div>
                      <h3 className="font-headline text-label-lg text-light-on-surface">
                        {route.title}
                      </h3>
                      <p className="font-body text-label-sm text-light-on-surface-container tabular-nums mt-0.5">
                        {route.distanceKm} km · {route.duration}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCheckRouteFare(route)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-light-primary hover:text-light-on-primary px-4 py-2.5 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                  >
                    <span>Check Fare</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
