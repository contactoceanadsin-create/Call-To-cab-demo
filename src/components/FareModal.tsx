import { useEffect, useMemo, useState } from 'react';
import {
  buildWhatsAppUrl,
  calculateVehicleFare,
  CONTACT,
  FLEET_VEHICLES,
  FleetVehicle,
  POPULAR_ROUTES,
  RouteItem,
  TripType,
} from '../data/cabData';

export type FareModalContext =
  | { kind: 'route'; route: RouteItem }
  | { kind: 'vehicle'; vehicle: FleetVehicle }
  | { kind: 'airport' }
  | null;

interface FareModalProps {
  context: FareModalContext;
  onClose: () => void;
  onApplyToForm: (params: {
    tripType: TripType;
    pickup: string;
    drop: string;
    vehicleId?: string;
  }) => void;
}

const UNIQUE_VEHICLE_TIERS: FleetVehicle[] = [
  FLEET_VEHICLES[0], // Swift Dzire (₹10/km Sedan)
  FLEET_VEHICLES[3], // Maruti Ertiga (₹12/km SUV/MPV)
  FLEET_VEHICLES[4], // Honda City (₹12/km Exec Sedan)
  FLEET_VEHICLES[5], // Toyota Innova (₹18/km Premium SUV)
  FLEET_VEHICLES[6], // Tempo Traveller (₹25/km Group)
];

export function FareModal({ context, onClose, onApplyToForm }: FareModalProps) {
  const [tripType, setTripType] = useState<TripType>('oneway');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(FLEET_VEHICLES[0].id);
  const [selectedRouteId, setSelectedRouteId] = useState<string>(POPULAR_ROUTES[0].id);
  const [airportTerminal, setAirportTerminal] = useState<'Terminal 1 (Domestic)' | 'Terminal 2 (International)'>('Terminal 2 (International)');

  useEffect(() => {
    if (!context) return;
    if (context.kind === 'route') {
      setTripType('oneway');
      setSelectedRouteId(context.route.id);
      setSelectedVehicleId(FLEET_VEHICLES[0].id);
    } else if (context.kind === 'vehicle') {
      setTripType('oneway');
      setSelectedVehicleId(context.vehicle.id);
    } else if (context.kind === 'airport') {
      setTripType('airport');
      setSelectedVehicleId(FLEET_VEHICLES[0].id);
    }
  }, [context]);

  useEffect(() => {
    if (!context) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [context, onClose]);

  const activeRoute = useMemo(() => {
    if (context?.kind === 'route') return context.route;
    return POPULAR_ROUTES.find((r) => r.id === selectedRouteId) ?? POPULAR_ROUTES[0];
  }, [context, selectedRouteId]);

  const activeVehicle = useMemo(() => {
    if (context?.kind === 'vehicle') {
      return FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) ?? context.vehicle;
    }
    return FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) ?? FLEET_VEHICLES[0];
  }, [context, selectedVehicleId]);

  if (!context) return null;

  const isAirport = context.kind === 'airport';
  const distanceKm = isAirport ? 18 : activeRoute.distanceKm;
  const activeQuote = calculateVehicleFare(activeVehicle, distanceKm, tripType);

  const heading = isAirport
    ? 'Ahmedabad Airport Transfer Fares'
    : context.kind === 'route'
    ? context.route.title
    : `${context.vehicle.mobileName ?? context.vehicle.name} Fare Estimator`;

  const subtitle = isAirport
    ? `SVPI ${airportTerminal} · 24×7 Punctual Pickup & Drop`
    : `${activeRoute.distanceKm} km one-way · ${activeRoute.duration} · via ${activeRoute.highway}`;

  const whatsappMessage = isAirport
    ? `Hi Call To Cab, I want to book an Ahmedabad Airport transfer (${airportTerminal}) with ${activeVehicle.mobileName ?? activeVehicle.name}. Est. fare: ₹${activeQuote.discountedFare} (20% OFF).`
    : `Hi Call To Cab, I want to book ${activeVehicle.mobileName ?? activeVehicle.name} for ${activeRoute.title} (${tripType === 'roundtrip' ? 'Round Trip' : tripType === 'local' ? 'Local 8Hr/80km' : 'One Way'}). Est. fare: ₹${activeQuote.discountedFare} (20% OFF).`;

  const vehiclesToShow =
    context.kind === 'vehicle'
      ? [
          context.vehicle,
          ...UNIQUE_VEHICLE_TIERS.filter((v) => v.id !== context.vehicle.id),
        ]
      : UNIQUE_VEHICLE_TIERS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-premium-dark/75 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="fare-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-xl max-h-[90vh] overflow-y-auto rounded-t-xl sm:rounded-xl bg-light-surface border border-light-outline shadow-2xl p-5 sm:p-6 flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-light-outline pb-4">
          <div>
            <span className="rounded-full bg-light-primary-container text-light-on-primary-container px-3 py-1 font-label text-label-sm">
              20% OFF Offer Included
            </span>
            <h3
              id="fare-modal-title"
              className="font-headline text-headline-sm text-light-on-surface mt-2"
            >
              {heading}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-container tabular-nums">
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close fare estimator"
            className="w-9 h-9 rounded-full bg-light-surface-container text-light-on-surface flex items-center justify-center hover:bg-light-surface-variant shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Mode Controls */}
        {isAirport ? (
          <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-light-surface-container">
            {(
              [
                'Terminal 1 (Domestic)',
                'Terminal 2 (International)',
              ] as const
            ).map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setAirportTerminal(term)}
                className={`rounded-full py-2 px-3 font-label text-label-sm transition-colors cursor-pointer ${
                  airportTerminal === term
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-container hover:text-light-primary'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-light-surface-container">
              <button
                type="button"
                onClick={() => setTripType('oneway')}
                className={`rounded-full py-2 font-label text-label-lg transition-colors cursor-pointer ${
                  tripType === 'oneway'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-container hover:text-light-primary'
                }`}
              >
                One Way
              </button>
              <button
                type="button"
                onClick={() => setTripType('roundtrip')}
                className={`rounded-full py-2 font-label text-label-lg transition-colors cursor-pointer ${
                  tripType === 'roundtrip'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-container hover:text-light-primary'
                }`}
              >
                Round Trip
              </button>
            </div>

            {context.kind === 'vehicle' && (
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-on-surface-container">
                  Select Sample Gujarat Route
                </span>
                <select
                  value={selectedRouteId}
                  onChange={(e) => setSelectedRouteId(e.target.value)}
                  className="w-full rounded-md border border-light-outline bg-light-surface-container px-4 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:bg-light-surface focus:outline-none"
                >
                  {POPULAR_ROUTES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.title} ({r.distanceKm} km)
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        )}

        {/* Vehicle Fare Selector List */}
        <div className="flex flex-col gap-2.5">
          {vehiclesToShow.map((v) => {
            const quote = calculateVehicleFare(v, distanceKm, tripType);
            const isSelected = activeVehicle.id === v.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setSelectedVehicleId(v.id)}
                className={`w-full rounded-lg border p-3.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-light-primary bg-light-primary-container'
                    : 'border-light-outline bg-light-surface hover:bg-light-surface-container'
                }`}
              >
                <div className="min-w-0">
                  <p className="font-headline text-title-md text-light-on-surface truncate">
                    {v.mobileName ?? v.name}
                  </p>
                  <p className="font-body text-label-sm text-light-on-surface-container truncate">
                    {v.seats} · {v.luggage} ·{' '}
                    <span className="tabular-nums">{v.mobileRateLabel}</span>
                  </p>
                </div>
                <div className="text-right shrink-0 tabular-nums">
                  <p className="font-headline text-title-lg text-light-primary">
                    ₹{quote.discountedFare.toLocaleString('en-IN')}
                  </p>
                  <p className="font-body text-label-sm text-neutral-60 line-through">
                    ₹{quote.regularFare.toLocaleString('en-IN')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Savings & Billing Note */}
        <div className="rounded-md bg-light-surface-container px-4 py-3 flex flex-col gap-1">
          <div className="flex items-center justify-between font-label text-label-sm text-light-on-surface">
            <span>Selected: {activeVehicle.mobileName ?? activeVehicle.name}</span>
            <span className="text-whatsapp-dark tabular-nums">
              You save ₹{activeQuote.savings.toLocaleString('en-IN')} (20% OFF)
            </span>
          </div>
          <p className="font-body text-label-sm text-light-on-surface-container">
            {isAirport
              ? 'Flat city-limit airport transfer estimate. Airport parking & actual tolls billed transparently.'
              : `Based on ${activeQuote.billedKm} km billed. Tolls, parking, state tax & driver allowance confirmed upfront.`}
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
          <a
            href={CONTACT.phoneHref}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-5 py-3 font-label text-label-lg hover:bg-primary-30 transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              call
            </span>
            <span>Call To Book</span>
          </a>
          <a
            href={buildWhatsAppUrl(whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp-dark text-pure-white px-5 py-3 font-label text-label-lg hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              chat
            </span>
            <span>Book On WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            onApplyToForm({
              tripType,
              pickup: isAirport ? `SVPI ${airportTerminal}` : 'Ahmedabad',
              drop: isAirport ? 'Ahmedabad City' : activeRoute.destination,
              vehicleId: activeVehicle.id,
            });
            onClose();
          }}
          className="w-full text-center font-label text-label-sm text-light-primary hover:underline py-1 cursor-pointer"
        >
          Fill these details in the quick booking form →
        </button>
      </div>
    </div>
  );
}
