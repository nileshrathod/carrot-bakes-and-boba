import React, { useEffect, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ArrowLeft, CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { PlaceDataProvider } from './context/PlaceContext';
import { ContentProvider, useContent } from './context/ContentContext';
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
import { AdminPage } from './pages/AdminPage';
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

function ToastOverlay() {
  const { toasts, dismissToast } = useContent();
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] shadow-[var(--shadow-elevated)]"
        >
          {toast.tone === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" aria-hidden="true" />
          ) : toast.tone === 'info' ? (
            <Info className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[var(--tea-accent)] shrink-0 mt-0.5" aria-hidden="true" />
          )}
          <span className="flex-1 text-xs sm:text-sm leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}

function AppShell({ quotaExceeded }: { quotaExceeded: boolean }) {
  const { pathname } = useLocation();
  const { previewReturnBarVisible, setPreviewReturnBarVisible } = useContent();
  const isAdminRoute = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdminRoute) {
    return (
      <>
        <Routes>
          <Route path="/admin/*" element={<AdminPage />} />
        </Routes>
        <ToastOverlay />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Slim Demo Preview Return Bar (visible only when navigating from Admin -> Preview Website) */}
      {previewReturnBarVisible && (
        <div className="bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 py-2 text-xs sm:text-sm">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
            <span className="text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">Admin Preview Mode</strong> · Showing live edits stored in this browser
            </span>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to Admin</span>
              </Link>
              <button
                type="button"
                onClick={() => setPreviewReturnBarVisible(false)}
                aria-label="Hide preview bar"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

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
      <ToastOverlay />
    </div>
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
      <ContentProvider>
        <MapsWrapper>
          <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'}>
            <ScrollToTopOnRouteChange />
            <AppShell quotaExceeded={quotaExceeded} />
          </BrowserRouter>
        </MapsWrapper>
      </ContentProvider>
    </ThemeProvider>
  );
}
