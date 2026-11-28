import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ThemeProvider } from './context/ThemeContext';
import { PlaceDataProvider } from './context/PlaceContext';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { BackToTop } from './components/BackToTop';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { BakeryPage } from './pages/BakeryPage';
import { DrinksPage } from './pages/DrinksPage';
import { GalleryPage } from './pages/GalleryPage';
import { AboutPage } from './pages/AboutPage';
import { VisitPage } from './pages/VisitPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTopOnRouteChange() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function MapsWrapper({ children }: { children: React.ReactNode }) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return <>{children}</>;
  }
  return (
    <APIProvider
      apiKey={apiKey}
      language="en"
      region="CA"
      libraries={['places', 'marker']}
    >
      <PlaceDataProvider>{children}</PlaceDataProvider>
    </APIProvider>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  return (
    <ThemeProvider>
      <MapsWrapper>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <ScrollToTopOnRouteChange />
          <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
            {/* Google Maps Platform Demo Quota Notice (shown only if quota is exceeded) */}
            {quotaExceeded && (
              <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
                <span>
                  Google Maps Platform quota reached. If you are the app owner, visit{' '}
                  <a
                    href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-amber-950 hover:text-amber-800"
                  >
                    maps developer site
                  </a>{' '}
                  for instructions to update your account.
                </span>
              </div>
            )}

            <SiteHeader />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage quotaExceeded={quotaExceeded} />} />
                <Route path="/menu" element={<MenuPage />} />
                <Route path="/bakery" element={<BakeryPage />} />
                <Route path="/drinks" element={<DrinksPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/visit" element={<VisitPage quotaExceeded={quotaExceeded} />} />
                <Route path="/contact" element={<ContactPage quotaExceeded={quotaExceeded} />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>

            <SiteFooter />
            <BackToTop />
          </div>
        </BrowserRouter>
      </MapsWrapper>
    </ThemeProvider>
  );
}
