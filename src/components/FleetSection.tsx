import {
  buildWhatsAppUrl,
  CONTACT,
  FLEET_FILTERS,
  FLEET_VEHICLES,
  FleetCategory,
  FleetVehicle,
} from '../data/cabData';
import { SafeImage } from './SafeImage';

interface FleetSectionProps {
  activeFilter: FleetCategory;
  onFilterChange: (filter: FleetCategory) => void;
  onEstimateVehicle: (vehicle: FleetVehicle) => void;
}

export function FleetSection({
  activeFilter,
  onFilterChange,
  onEstimateVehicle,
}: FleetSectionProps) {
  const visibleVehicles = FLEET_VEHICLES.filter(
    (v) => activeFilter === 'all' || v.categories.includes(activeFilter)
  );

  return (
    <section id="fleet" className="bg-light-surface py-12 lg:py-20 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-start lg:items-center lg:text-center gap-2 lg:gap-3 mb-6 lg:mb-10">
          <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3.5 py-1 lg:px-4 lg:py-1.5 font-label text-label-sm">
            <span className="lg:hidden">Our Fleet</span>
            <span className="hidden lg:inline">Our Fleet &amp; Pricing</span>
          </span>
          <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface">
            Comfort In Every Ride
          </h2>
          <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-container">
            Choose The Perfect Vehicle For Your Journey
          </p>

          {/* Fleet Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Vehicle Category Filter"
            className="flex items-center gap-2 pt-3 lg:pt-4 overflow-x-auto max-w-full pb-1 no-scrollbar lg:flex-wrap lg:justify-center"
          >
            {FLEET_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onFilterChange(filter.id)}
                  className={`rounded-full px-4 py-2 lg:px-5 lg:py-2.5 font-label text-label-sm lg:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    isSelected
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-container hover:bg-light-primary-container hover:text-light-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Horizontal Swipeable Carousel */}
        <div className="flex md:hidden gap-4 overflow-x-auto pb-2 snap-x no-scrollbar">
          {visibleVehicles.map((vehicle) => {
            const waUrl = buildWhatsAppUrl(
              `Hi Call To Cab, I want to book ${vehicle.mobileName ?? vehicle.name} (${vehicle.rateLabel}).`
            );
            return (
              <article
                key={`mobile-${vehicle.id}`}
                className="snap-start shrink-0 w-72 rounded-xl bg-light-surface border border-light-outline p-4 shadow-sm flex flex-col gap-3"
              >
                <button
                  type="button"
                  onClick={() => onEstimateVehicle(vehicle)}
                  className="text-left rounded-lg overflow-hidden bg-light-surface-container cursor-pointer focus-visible:ring-2 focus-visible:ring-light-primary"
                  aria-label={`Estimate fare for ${vehicle.name}`}
                >
                  <SafeImage
                    src={vehicle.image}
                    alt={vehicle.alt}
                    className="w-full h-36 object-cover"
                    fallbackLabel={vehicle.mobileName ?? vehicle.name}
                  />
                </button>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onEstimateVehicle(vehicle)}
                    className="text-left cursor-pointer hover:text-light-primary transition-colors"
                  >
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {vehicle.mobileName ?? vehicle.name}
                    </h3>
                  </button>
                  <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3 py-1 font-label text-label-sm tabular-nums whitespace-nowrap shrink-0">
                    {vehicle.mobileRateLabel}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-auto">
                  <a
                    href={CONTACT.phoneHref}
                    className="flex-1 text-center rounded-full bg-light-primary text-light-on-primary py-2.5 font-label text-label-lg whitespace-nowrap"
                  >
                    Call To Book
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Enquiry for ${vehicle.name}`}
                    className="w-10 h-10 rounded-full bg-whatsapp-dark text-pure-white flex items-center justify-center shrink-0"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {visibleVehicles.map((vehicle) => {
            const waUrl = buildWhatsAppUrl(
              `Hi Call To Cab, I want to book ${vehicle.mobileName ?? vehicle.name}`
            );

            if (vehicle.isFeaturedWide) {
              return (
                <article
                  key={vehicle.id}
                  className="group rounded-xl bg-light-surface border border-light-outline p-6 shadow-sm transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between gap-4 md:col-span-2 lg:col-span-3"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    <button
                      type="button"
                      onClick={() => onEstimateVehicle(vehicle)}
                      className="lg:col-span-4 rounded-lg bg-light-surface-container overflow-hidden cursor-pointer block text-left"
                      aria-label={`Calculate fare for ${vehicle.name}`}
                    >
                      <SafeImage
                        src={vehicle.image}
                        alt={vehicle.alt}
                        className="w-full h-48 object-cover transition-transform duration-card-hover group-hover:scale-105"
                        fallbackLabel={vehicle.name}
                      />
                    </button>
                    <div className="lg:col-span-5 flex flex-col gap-2">
                      {vehicle.wideBadge && (
                        <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3 py-1 font-label text-label-sm w-fit">
                          {vehicle.wideBadge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onEstimateVehicle(vehicle)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors">
                          {vehicle.name}
                        </h3>
                      </button>
                      <p className="font-body text-body-md text-light-on-surface-container">
                        {vehicle.wideDescription}
                      </p>
                    </div>
                    <div className="lg:col-span-3 flex flex-col lg:items-end gap-3">
                      <button
                        type="button"
                        onClick={() => onEstimateVehicle(vehicle)}
                        className="rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-primary-90 px-4 py-1.5 font-label text-label-lg tabular-nums whitespace-nowrap cursor-pointer transition-colors"
                      >
                        {vehicle.rateLabel}
                      </button>
                      <div className="flex items-center gap-3 w-full">
                        <a
                          href={CONTACT.phoneHref}
                          className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-3 font-label text-label-lg hover:bg-primary-30 transition-colors whitespace-nowrap"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            call
                          </span>
                          <span>Call To Book</span>
                        </a>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`WhatsApp Enquiry for ${vehicle.name}`}
                          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-whatsapp-dark text-pure-white hover:opacity-95 transition-opacity shrink-0"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            chat
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={vehicle.id}
                className="group rounded-xl bg-light-surface border border-light-outline p-6 shadow-sm transition-all duration-card-hover ease-card-hover hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => onEstimateVehicle(vehicle)}
                  className="rounded-lg bg-light-surface-container overflow-hidden cursor-pointer block text-left"
                  aria-label={`Calculate fare for ${vehicle.name}`}
                >
                  <SafeImage
                    src={vehicle.image}
                    alt={vehicle.alt}
                    className="w-full h-48 object-cover transition-transform duration-card-hover group-hover:scale-105"
                    fallbackLabel={vehicle.name}
                  />
                </button>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <button
                      type="button"
                      onClick={() => onEstimateVehicle(vehicle)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                        {vehicle.name}
                      </h3>
                    </button>
                    <p className="font-body text-body-md text-light-on-surface-container">
                      {vehicle.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onEstimateVehicle(vehicle)}
                    className="rounded-full bg-light-primary-container text-light-on-primary-container hover:bg-primary-90 px-3 py-1 font-label text-label-lg tabular-nums whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                  >
                    {vehicle.rateLabel}
                  </button>
                </div>
                <footer className="flex items-center gap-3 pt-2">
                  <a
                    href={CONTACT.phoneHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 py-2.5 font-label text-label-lg hover:bg-primary-30 transition-colors duration-state-change whitespace-nowrap"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      call
                    </span>
                    <span>Call To Book</span>
                  </a>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`WhatsApp Enquiry for ${vehicle.name}`}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-whatsapp-dark text-pure-white hover:opacity-95 transition-opacity shrink-0"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      chat
                    </span>
                  </a>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
