import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  buildWhatsAppUrl,
  calculateVehicleFare,
  CONTACT,
  detectRouteFromText,
  FLEET_VEHICLES,
  POPULAR_ROUTES,
  TRIP_TABS,
  TripType,
} from '../data/cabData';

export interface BookingPrefill {
  tripType: TripType;
  pickup: string;
  drop: string;
  vehicleId?: string;
  nonce: number;
}

interface BookingCardProps {
  activeTripType: TripType;
  onTripTypeChange: (tripType: TripType) => void;
  prefill: BookingPrefill | null;
}

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingCard({
  activeTripType,
  onTripTypeChange,
  prefill,
}: BookingCardProps) {
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [travelDate, setTravelDate] = useState(getTodayIso());
  const [mobile, setMobile] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showQuote, setShowQuote] = useState(false);

  const currentTab = useMemo(
    () => TRIP_TABS.find((t) => t.id === activeTripType) ?? TRIP_TABS[0],
    [activeTripType]
  );

  useEffect(() => {
    if (!prefill) return;
    if (prefill.pickup) setPickup(prefill.pickup);
    if (prefill.drop) setDrop(prefill.drop);
    setErrorMsg('');
    setShowQuote(Boolean(prefill.drop));
  }, [prefill]);

  const quoteEstimate = useMemo(() => {
    const matched = detectRouteFromText(pickup, drop, activeTripType);
    const sedan = FLEET_VEHICLES[0]; // Swift Dzire ₹10/km
    const ertiga = FLEET_VEHICLES[3]; // Maruti Ertiga ₹12/km
    const innova = FLEET_VEHICLES[5]; // Toyota Innova ₹18/km
    return {
      matched,
      sedan: calculateVehicleFare(sedan, matched.distanceKm, activeTripType),
      ertiga: calculateVehicleFare(ertiga, matched.distanceKm, activeTripType),
      innova: calculateVehicleFare(innova, matched.distanceKm, activeTripType),
    };
  }, [pickup, drop, activeTripType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedDigits = mobile.replace(/\D/g, '');
    if (mobile.trim().length > 0 && cleanedDigits.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number or leave it blank to view fare.');
      return;
    }
    setErrorMsg('');
    setShowQuote(true);
  };

  const whatsappQuoteUrl = useMemo(() => {
    const summary = [
      `Hi Call To Cab, I want an instant fare quote (20% OFF offer):`,
      `Trip Type: ${currentTab.label}`,
      `Pickup: ${pickup.trim() || 'Ahmedabad'}`,
      `Drop: ${drop.trim() || (activeTripType === 'local' ? '8 Hr / 80 km Local Package' : activeTripType === 'airport' ? 'Ahmedabad Airport' : 'Outstation')}`,
      `Date: ${travelDate || 'Flexible'}`,
      mobile.trim() ? `Phone: ${mobile.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return buildWhatsAppUrl(summary);
  }, [activeTripType, currentTab.label, drop, mobile, pickup, travelDate]);

  return (
    <section
      id="booking-form"
      className="relative z-20 max-w-7xl mx-auto px-4 lg:px-6 -mt-8 lg:-mt-16 scroll-mt-24"
    >
      <div className="rounded-xl bg-light-surface border border-light-outline shadow-xl lg:shadow-2xl p-5 lg:p-8">
        {/* Trip Type Tabs */}
        <div
          role="tablist"
          aria-label="Booking Trip Type"
          className="grid grid-cols-4 lg:flex lg:flex-wrap items-center gap-1.5 lg:gap-2 pb-4 lg:pb-6 border-b border-light-outline"
        >
          {TRIP_TABS.map((tab) => {
            const isSelected = activeTripType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onTripTypeChange(tab.id);
                  setShowQuote(false);
                  setErrorMsg('');
                }}
                className={`rounded-full py-2 lg:px-5 lg:py-2.5 font-label text-label-sm lg:text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-container hover:bg-light-primary-container hover:text-light-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Autocomplete datalist for Gujarat destinations */}
        <datalist id="gujarat-destinations">
          <option value="SVPI Airport Terminal 1, Ahmedabad" />
          <option value="SVPI Airport Terminal 2, Ahmedabad" />
          {POPULAR_ROUTES.map((r) => (
            <option key={r.id} value={r.destination} />
          ))}
          <option value="Gandhinagar" />
          <option value="Udaipur" />
          <option value="Mount Abu" />
          <option value="Ambaji" />
          <option value="Jamnagar" />
          <option value="Bhavnagar" />
          <option value="Diu" />
        </datalist>

        {/* Booking Fields Grid */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col lg:grid lg:grid-cols-12 gap-3.5 lg:gap-4 pt-4 lg:pt-6 lg:items-end"
        >
          <label className="lg:col-span-3 flex flex-col gap-1 lg:gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-container">
              Pickup Location
            </span>
            <div className="relative flex items-center">
              <span
                className="hidden lg:inline-block material-symbols-outlined absolute left-3.5 text-light-primary pointer-events-none"
                aria-hidden="true"
              >
                my_location
              </span>
              <input
                type="text"
                list="gujarat-destinations"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder={currentTab.pickupPlaceholder}
                className="w-full rounded-md border border-light-outline bg-light-surface-container px-4 lg:pl-11 lg:pr-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-container/70 focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </div>
          </label>

          <label className="lg:col-span-3 flex flex-col gap-1 lg:gap-1.5">
            <span className="font-label text-label-sm text-light-on-surface-container">
              {activeTripType === 'local' ? 'Package / Area' : 'Drop Location'}
            </span>
            <div className="relative flex items-center">
              <span
                className="hidden lg:inline-block material-symbols-outlined absolute left-3.5 text-light-primary pointer-events-none"
                aria-hidden="true"
              >
                location_on
              </span>
              <input
                type="text"
                list="gujarat-destinations"
                value={drop}
                onChange={(e) => setDrop(e.target.value)}
                placeholder={currentTab.dropPlaceholder}
                className="w-full rounded-md border border-light-outline bg-light-surface-container px-4 lg:pl-11 lg:pr-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-container/70 focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary-container focus:outline-none"
              />
            </div>
          </label>

          <div className="grid grid-cols-2 lg:contents gap-3">
            <label className="lg:col-span-2 flex flex-col gap-1 lg:gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-container">
                Travel Date
              </span>
              <input
                type="date"
                min={getTodayIso()}
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-md border border-light-outline bg-light-surface-container px-3 lg:px-4 py-3 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums"
              />
            </label>

            <label className="lg:col-span-2 flex flex-col gap-1 lg:gap-1.5">
              <span className="font-label text-label-sm text-light-on-surface-container">
                Mobile Number
              </span>
              <div className="relative flex items-center">
                <span
                  className="hidden lg:inline-block material-symbols-outlined absolute left-3.5 text-light-primary pointer-events-none"
                  aria-hidden="true"
                >
                  call
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full rounded-md border border-light-outline bg-light-surface-container px-3 lg:pl-11 lg:pr-3 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-container/70 focus:border-light-primary focus:bg-light-surface focus:ring-2 focus:ring-light-primary-container focus:outline-none tabular-nums"
                />
              </div>
            </label>
          </div>

          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-3.5 shadow-md transition-all duration-state-change hover:bg-primary-30 active:scale-95 whitespace-nowrap cursor-pointer mt-1 lg:mt-0"
            >
              <span className="font-label text-label-lg">Get Instant Fare</span>
            </button>
          </div>
        </form>

        {/* Validation Error */}
        {errorMsg && (
          <div
            role="alert"
            className="mt-3 rounded-md bg-red-50 border border-red-200 px-4 py-2.5 flex items-center gap-2 text-red-800"
          >
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              error
            </span>
            <span className="font-body text-body-md">{errorMsg}</span>
          </div>
        )}

        {/* Instant Fare Quote Feedback */}
        {showQuote && (
          <div
            id="fare-feedback"
            aria-live="polite"
            className="mt-4 rounded-lg bg-light-primary-container border border-light-primary p-4 lg:p-5 flex flex-col gap-4"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span
                  className="material-symbols-outlined text-light-primary text-headline-sm shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div>
                  <p className="font-headline text-title-md text-light-on-primary-container">
                    Instant fare quote ready — {quoteEstimate.matched.label}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-container">
                    {currentTab.label} •{' '}
                    <span className="tabular-nums">
                      Est. {quoteEstimate.sedan.billedKm} km billed
                    </span>{' '}
                    • {quoteEstimate.matched.duration} • 20% OFF applied
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowQuote(false)}
                aria-label="Dismiss fare quote"
                className="self-end lg:self-center text-light-on-primary-container hover:text-light-primary p-1 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-md bg-light-surface border border-light-outline px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">AC Sedan</p>
                  <p className="font-body text-label-sm text-light-on-surface-container">
                    Dzire / Amaze • ₹10/km
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-headline text-title-lg text-light-primary">
                    ₹{quoteEstimate.sedan.discountedFare.toLocaleString('en-IN')}
                  </p>
                  <p className="font-body text-label-sm text-neutral-60 line-through">
                    ₹{quoteEstimate.sedan.regularFare.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="rounded-md bg-light-surface border border-light-outline px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Maruti Ertiga</p>
                  <p className="font-body text-label-sm text-light-on-surface-container">
                    6–7 Seater • ₹12/km
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-headline text-title-lg text-light-primary">
                    ₹{quoteEstimate.ertiga.discountedFare.toLocaleString('en-IN')}
                  </p>
                  <p className="font-body text-label-sm text-neutral-60 line-through">
                    ₹{quoteEstimate.ertiga.regularFare.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="rounded-md bg-light-surface border border-light-outline px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="font-label text-label-lg text-light-on-surface">Toyota Innova</p>
                  <p className="font-body text-label-sm text-light-on-surface-container">
                    Premium SUV • ₹18/km
                  </p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="font-headline text-title-lg text-light-primary">
                    ₹{quoteEstimate.innova.discountedFare.toLocaleString('en-IN')}
                  </p>
                  <p className="font-body text-label-sm text-neutral-60 line-through">
                    ₹{quoteEstimate.innova.regularFare.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <span className="font-body text-label-sm text-light-on-primary-container">
                *Indicative base fare excluding actual tolls, parking &amp; state tax. Call{' '}
                <span className="tabular-nums font-semibold">{CONTACT.phoneDisplay}</span> to lock in 20% OFF.
              </span>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={whatsappQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-whatsapp-dark text-pure-white px-4 py-2 font-label text-label-sm hover:opacity-95 whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    chat
                  </span>
                  <span>WhatsApp Quote</span>
                </a>
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                >
                  <span>Call Now →</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
