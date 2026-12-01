import { useCallback, useEffect, useState } from 'react';
import { AdminPage } from './components/AdminPage';
import { AppointmentsPanel } from './components/AppointmentsPanel';
import { BarbersSection } from './components/BarbersSection';
import { BookingSection } from './components/BookingSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { BARBERS, Barber, BarberService, LookbookItem, SERVICES } from './data/barbershop';

function scrollToBooking() {
  const target = document.getElementById('reservar');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

function checkIsAdminRoute(): boolean {
  const hash = window.location.hash;
  const pathname = window.location.pathname;
  return (
    hash === '#/admin' ||
    hash.startsWith('#/admin/') ||
    pathname === '/admin' ||
    pathname.endsWith('/admin')
  );
}

function BarbershopApp() {
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => checkIsAdminRoute());
  const [adminUnlocked, setAdminUnlocked] = useState<boolean>(false);

  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState<string>(BARBERS[0].id);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminRoute(checkIsAdminRoute());
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const navigateToAdmin = useCallback(() => {
    window.location.hash = '#/admin';
    setIsAdminRoute(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToHome = useCallback(() => {
    const cleanPath = window.location.pathname.endsWith('/admin')
      ? window.location.pathname.replace(/\/admin\/?$/, '/')
      : window.location.pathname;
    window.history.replaceState({}, '', cleanPath + window.location.search);
    setIsAdminRoute(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSelectService = (service: BarberService) => {
    setSelectedServiceId(service.id);
    scrollToBooking();
  };

  const handleBookStyle = (item: LookbookItem) => {
    setSelectedServiceId(item.serviceId);
    setSelectedBarberId(item.barberId);
    scrollToBooking();
  };

  const handleSelectBarber = (barber: Barber) => {
    setSelectedBarberId(barber.id);
    scrollToBooking();
  };

  if (isAdminRoute) {
    return (
      <AdminPage
        isUnlocked={adminUnlocked}
        onUnlock={() => setAdminUnlocked(true)}
        onLock={() => setAdminUnlocked(false)}
        onNavigateHome={navigateToHome}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#171614]">
      <Navbar onBookClick={scrollToBooking} />

      <main className="flex-1">
        <Hero onBookClick={scrollToBooking} />

        <ServicesSection
          selectedServiceId={selectedServiceId}
          onSelectService={handleSelectService}
        />

        <GallerySection onBookStyle={handleBookStyle} />

        <BarbersSection
          selectedBarberId={selectedBarberId}
          onSelectBarber={handleSelectBarber}
        />

        <BookingSection
          selectedServiceId={selectedServiceId}
          selectedBarberId={selectedBarberId}
          onChangeServiceId={setSelectedServiceId}
          onChangeBarberId={setSelectedBarberId}
        />

        <AppointmentsPanel />
      </main>

      <Footer onNavigateAdmin={navigateToAdmin} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <BarbershopApp />
    </ErrorBoundary>
  );
}
