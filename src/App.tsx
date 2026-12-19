import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import type { EventType, PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { TaglineReveal } from './components/TaglineReveal';
import { HomePage, type BookingPrefill } from './pages/HomePage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BookingPage } from './pages/BookingPage';
import { AdminPage } from './pages/AdminPage';
import { useLanguage } from './i18n';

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
        {route === 'gallery' ? <GalleryPage onPlanEvent={handlePlanEvent} /> : null}
        {route === 'about' ? (
          <AboutPage
            onNavigate={handleNavigate}
            onStartBooking={(eventType) => handlePlanEvent(eventType)}
          />
        ) : null}
        {route === 'contact' ? (
          <ContactPage onCheckAvailability={() => handleStartBooking()} />
        ) : null}
        {route === 'booking' ? (
          <BookingPage
            prefill={bookingPrefill}
            onClearPrefill={() => setBookingPrefill(null)}
          />
        ) : null}
        {route === 'admin' ? <AdminPage /> : null}

        <Footer onNavigate={handleNavigate} />

        {route !== 'admin' ? (
          <FloatingContactButtons currentRoute={route} onNavigate={handleNavigate} />
        ) : null}
      </div>
    </MotionConfig>
  );
}
