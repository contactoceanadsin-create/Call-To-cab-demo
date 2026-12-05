import { useCallback, useState } from 'react';
import { AboutAndServices } from './components/AboutAndServices';
import { AirportAndRoutes } from './components/AirportAndRoutes';
import { BookingCard, BookingPrefill } from './components/BookingCard';
import { FaqAndFinalCta } from './components/FaqAndFinalCta';
import { FareModal, FareModalContext } from './components/FareModal';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PolicyModal } from './components/PolicyModal';
import { ProcessAndTrust } from './components/ProcessAndTrust';
import { TestimonialsAndPromo } from './components/TestimonialsAndPromo';
import {
  FleetCategory,
  PolicyType,
  ServiceItem,
  TripType,
} from './data/cabData';

export default function App() {
  const [activeTripType, setActiveTripType] = useState<TripType>('oneway');
  const [fleetFilter, setFleetFilter] = useState<FleetCategory>('all');
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);
  const [fareModalContext, setFareModalContext] = useState<FareModalContext>(null);
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  const handleSelectService = useCallback((service: ServiceItem) => {
    if (service.tripType) {
      setActiveTripType(service.tripType);
    }
    if (service.fleetFilter) {
      setFleetFilter(service.fleetFilter);
    }
  }, []);

  const handleApplyToForm = useCallback(
    (params: { tripType: TripType; pickup: string; drop: string; vehicleId?: string }) => {
      setActiveTripType(params.tripType);
      setBookingPrefill({
        tripType: params.tripType,
        pickup: params.pickup,
        drop: params.drop,
        vehicleId: params.vehicleId,
        nonce: Date.now(),
      });
      const el = document.getElementById('booking-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface font-body">
      <Header />

      <main>
        <HeroSection />
        <BookingCard
          activeTripType={activeTripType}
          onTripTypeChange={setActiveTripType}
          prefill={bookingPrefill}
        />
        <AboutAndServices onSelectService={handleSelectService} />
        <FleetSection
          activeFilter={fleetFilter}
          onFilterChange={setFleetFilter}
          onEstimateVehicle={(vehicle) =>
            setFareModalContext({ kind: 'vehicle', vehicle })
          }
        />
        <AirportAndRoutes
          onOpenAirportQuote={() => setFareModalContext({ kind: 'airport' })}
          onCheckRouteFare={(route) =>
            setFareModalContext({ kind: 'route', route })
          }
        />
        <ProcessAndTrust />
        <TestimonialsAndPromo />
        <FaqAndFinalCta />
      </main>

      <Footer onOpenPolicy={setActivePolicy} />

      <FareModal
        context={fareModalContext}
        onClose={() => setFareModalContext(null)}
        onApplyToForm={handleApplyToForm}
      />

      <PolicyModal
        policy={activePolicy}
        onClose={() => setActivePolicy(null)}
      />
    </div>
  );
}
