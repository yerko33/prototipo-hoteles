import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingReserveButton } from './components/FloatingReserveButton';
import { ConciergeModal } from './components/ConciergeModal';
import { LightboxModal } from './components/LightboxModal';

import { HomePage } from './pages/HomePage';
import { RoomsPage } from './pages/RoomsPage';
import { ServicesPage } from './pages/ServicesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>('/');
  const [activeHash, setActiveHash] = useState<string>('');

  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    images: string[];
    currentIndex: number;
    title: string;
  }>({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: '',
  });

  const [preSelectedRoomId, setPreSelectedRoomId] = useState<string | undefined>(undefined);
  const [preSelectedBookingParams, setPreSelectedBookingParams] = useState<{
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
  }>({});

  useEffect(() => {
    const handleUrlChange = () => {
      const path = window.location.pathname || '/';
      const hash = window.location.hash ? window.location.hash.replace('#', '') : '';
      setCurrentPath(path);
      setActiveHash(hash);
    };

    handleUrlChange();
    window.addEventListener('popstate', handleUrlChange);
    return () => window.removeEventListener('popstate', handleUrlChange);
  }, []);

  const navigate = (path: string, hash?: string) => {
    let fullUrl = path;
    if (hash) fullUrl += `#${hash}`;

    window.history.pushState({}, '', fullUrl);
    setCurrentPath(path);
    setActiveHash(hash || '');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLightbox = (images: string[], currentIndex: number, title: string) => {
    setLightboxState({
      isOpen: true,
      images,
      currentIndex,
      title,
    });
  };

  const closeLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

  const prevLightbox = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex > 0 ? prev.currentIndex - 1 : prev.images.length - 1,
    }));
  };

  const nextLightbox = () => {
    setLightboxState((prev) => ({
      ...prev,
      currentIndex: prev.currentIndex < prev.images.length - 1 ? prev.currentIndex + 1 : 0,
    }));
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '/index.html') {
      return (
        <HomePage
          onNavigate={navigate}
          onOpenConcierge={() => setConciergeOpen(true)}
          onSelectBookingParams={(params) => setPreSelectedBookingParams(params)}
          onOpenLightbox={openLightbox}
        />
      );
    }

    if (currentPath.startsWith('/habitaciones')) {
      return (
        <RoomsPage
          activeHash={activeHash}
          onNavigate={navigate}
          onSelectRoomForBooking={(roomId) => setPreSelectedRoomId(roomId)}
          onOpenLightbox={openLightbox}
        />
      );
    }

    if (currentPath.startsWith('/servicios')) {
      return <ServicesPage onNavigate={navigate} />;
    }

    if (currentPath.startsWith('/galeria')) {
      return <GalleryPage onOpenLightbox={openLightbox} />;
    }

    if (currentPath.startsWith('/reservas')) {
      return (
        <ReservationsPage
          initialRoomId={preSelectedRoomId}
          initialCheckIn={preSelectedBookingParams.checkIn}
          initialCheckOut={preSelectedBookingParams.checkOut}
          initialAdults={preSelectedBookingParams.adults}
          initialChildren={preSelectedBookingParams.children}
          onBookingSuccess={(res) => console.log('Reserva confirmada:', res)}
          onNavigate={navigate}
        />
      );
    }

    if (currentPath.startsWith('/contacto')) {
      return <ContactPage onNavigate={navigate} />;
    }

    return (
      <HomePage
        onNavigate={navigate}
        onOpenConcierge={() => setConciergeOpen(true)}
        onSelectBookingParams={(params) => setPreSelectedBookingParams(params)}
        onOpenLightbox={openLightbox}
      />
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-[#2f4137] selection:bg-[#2f4137] selection:text-[#faf7f2] relative">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenConcierge={() => setConciergeOpen(true)}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer onNavigate={navigate} />

      <FloatingReserveButton
        onReserveClick={() => navigate('/reservas')}
        onConciergeClick={() => setConciergeOpen(true)}
      />

      <ConciergeModal
        isOpen={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        onGoToReserve={() => navigate('/reservas')}
      />

      <LightboxModal
        isOpen={lightboxState.isOpen}
        images={lightboxState.images}
        currentIndex={lightboxState.currentIndex}
        title={lightboxState.title}
        onClose={closeLightbox}
        onPrev={prevLightbox}
        onNext={nextLightbox}
        onSelectIndex={(index) =>
          setLightboxState((prev) => ({ ...prev, currentIndex: index }))
        }
      />
    </div>
  );
}
