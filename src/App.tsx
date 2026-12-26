import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import type { EventType, PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { TaglineReveal } from './components/TaglineReveal';
import { HomePage, type BookingPrefill } from './pages/HomePage';
import { useLanguage } from './i18n';

const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then(({ GalleryPage }) => ({ default: GalleryPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then(({ AboutPage }) => ({ default: AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then(({ ContactPage }) => ({ default: ContactPage }))
);
const BookingPage = lazy(() =>
  import('./pages/BookingPage').then(({ BookingPage }) => ({ default: BookingPage }))
);
const AdminPage = lazy(() =>
  import('./pages/AdminPage').then(({ AdminPage }) => ({ default: AdminPage }))
);

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  gallery: '/gallery',
  about: '/about',
  contact: '/contact',
  booking: '/booking',
  admin: '/admin',
};

const ROUTE_TITLES: Record<PageRoute, string> = {
  home: 'Senthur Events — Traditional Tamil Wedding & Event Management, Erode',
  gallery: 'Our Gallery — Senthur Events',
  about: 'About Us — Senthur Events',
  contact: 'Contact — Senthur Events, Erode',
  booking: 'Availability & Booking — Senthur Events',
  admin: 'Staff Portal — Senthur Events',
};

function parseRouteFromLocation(): PageRoute {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/gallery') return 'gallery';
  if (path === '/about') return 'about';
  if (path === '/contact') return 'contact';
  if (path === '/booking') return 'booking';
  if (path === '/admin') return 'admin';
  return 'home';
}

export default function App() {
  const { t } = useLanguage();
  const [route, setRoute] = useState<PageRoute>(() => parseRouteFromLocation());
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return (
        parseRouteFromLocation() === 'home' &&
        window.sessionStorage.getItem('senthur_intro_seen') !== '1'
      );
    } catch {
      return false;
    }
  });
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill | null>(null);

  useEffect(() => {
    document.title = t(ROUTE_TITLES[route]);
  }, [route, t]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback((nextRoute: PageRoute, sectionId?: string) => {
    const targetPath = ROUTE_PATHS[nextRoute];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(nextRoute);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const handleStartBooking = useCallback(
    (prefill?: BookingPrefill) => {
      if (prefill) setBookingPrefill(prefill);
      handleNavigate('booking');
    },
    [handleNavigate]
  );

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem('senthur_intro_seen', '1');
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setShowIntro(true);
  }, []);

  const handlePlanEvent = useCallback(
    (eventType?: EventType) => {
      handleStartBooking(eventType ? { eventType } : undefined);
    },
    [handleStartBooking]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFFDF5] text-[#244C3A]">
        <AnimatePresence>
          {showIntro ? <TaglineReveal onComplete={handleIntroComplete} /> : null}
        </AnimatePresence>

        <Navbar currentRoute={route} onNavigate={handleNavigate} />

        {route === 'home' ? (
          <HomePage
            onNavigate={handleNavigate}
            onStartBooking={handleStartBooking}
            onReplayIntro={handleReplayIntro}
          />
        ) : null}
        {route === 'gallery' ? (
          <Suspense fallback={null}>
            <GalleryPage onPlanEvent={handlePlanEvent} />
          </Suspense>
        ) : null}
        {route === 'about' ? (
          <Suspense fallback={null}>
            <AboutPage
              onNavigate={handleNavigate}
              onStartBooking={(eventType) => handlePlanEvent(eventType)}
            />
          </Suspense>
        ) : null}
        {route === 'contact' ? (
          <Suspense fallback={null}>
            <ContactPage onCheckAvailability={() => handleStartBooking()} />
          </Suspense>
        ) : null}
        {route === 'booking' ? (
          <Suspense fallback={null}>
            <BookingPage
              prefill={bookingPrefill}
              onClearPrefill={() => setBookingPrefill(null)}
            />
          </Suspense>
        ) : null}
        {route === 'admin' ? (
          <Suspense fallback={null}>
            <AdminPage />
          </Suspense>
        ) : null}

        <Footer onNavigate={handleNavigate} />

        {route !== 'admin' ? (
          <FloatingContactButtons currentRoute={route} onNavigate={handleNavigate} />
        ) : null}
      </div>
    </MotionConfig>
  );
}
