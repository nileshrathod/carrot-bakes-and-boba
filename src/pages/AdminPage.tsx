import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Database,
  ExternalLink,
  FileText,
  Images,
  LayoutDashboard,
  Link2,
  LogOut,
  Menu,
  Palette,
  Phone,
  Settings,
  Video,
  X,
} from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { useContent } from '../context/ContentContext';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';
import { ThemeToggle } from '../components/ThemeToggle';
import { AdminDemoGate } from '../components/admin/AdminDemoGate';
import { AdminDashboardSection } from '../components/admin/AdminDashboardSection';
import { AdminSettingsSection } from '../components/admin/AdminSettingsSection';
import { AdminHomepageSection } from '../components/admin/AdminHomepageSection';
import { AdminGalleryManager } from '../components/admin/AdminGalleryManager';
import { AdminSocialVideosSection } from '../components/admin/AdminSocialVideosSection';
import { AdminContactSection } from '../components/admin/AdminContactSection';
import { AdminNavigationSection } from '../components/admin/AdminNavigationSection';
import { AdminThemeSection } from '../components/admin/AdminThemeSection';
import { AdminDataSection } from '../components/admin/AdminDataSection';

export type AdminSectionId =
  | 'dashboard'
  | 'settings'
  | 'homepage'
  | 'galleries'
  | 'social'
  | 'contact'
  | 'navigation'
  | 'theme'
  | 'data';

const NAV_ITEMS: Array<{
  id: AdminSectionId;
  label: string;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'settings', label: 'Website Settings', icon: Settings },
  { id: 'homepage', label: 'Homepage Content', icon: FileText },
  { id: 'galleries', label: 'Gallery Management', icon: Images },
  { id: 'social', label: 'Social Media & Videos', icon: Video },
  { id: 'contact', label: 'Contact Information', icon: Phone },
  { id: 'navigation', label: 'Navigation & Links', icon: Link2 },
  { id: 'theme', label: 'Theme & Appearance', icon: Palette },
  { id: 'data', label: 'Export & Import Data', icon: Database },
];

export function AdminPage() {
  const {
    cms,
    adminUnlocked,
    lockDemoAdmin,
    setPreviewReturnBarVisible,
  } = useContent();
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  usePageMeta({
    title: `Admin CMS (Demo) — ${cms.settings.brandName}`,
    description: 'Demonstration content management panel for Carrot Bakes & Boba.',
  });

  useEffect(() => {
    setPreviewReturnBarVisible(false);
  }, [setPreviewReturnBarVisible]);

  if (!adminUnlocked) {
    return <AdminDemoGate />;
  }

  const handlePreviewWebsite = () => {
    setPreviewReturnBarVisible(true);
    navigate('/');
  };

  const activeNav = NAV_ITEMS.find((item) => item.id === activeSection) ?? NAV_ITEMS[0];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center justify-between gap-2 px-5 h-16 border-b border-[var(--border-subtle)] shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          {cms.settings.logoImageSrc ? (
            <SafeImage
              src={cms.settings.logoImageSrc}
              alt={`${cms.settings.brandName} logo`}
              className="w-7 h-7 rounded-md object-cover shrink-0 border border-[var(--border-subtle)]"
            />
          ) : (
            <BrandMark className="w-7 h-7 shrink-0" />
          )}
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-[var(--text-primary)] truncate">
              {cms.settings.brandName}
            </p>
            <p className="text-[11px] text-[var(--accent)] font-medium">Demo Admin CMS</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
          className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Navigation List */}
      <nav aria-label="Admin sections" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveSection(item.id);
                setSidebarOpen(false);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              aria-current={active ? 'page' : undefined}
              className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer min-h-[42px] ${
                active
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Footer Actions */}
      <div className="border-t border-[var(--border-subtle)] p-3 space-y-2 shrink-0">
        <button
          type="button"
          onClick={handlePreviewWebsite}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)]/50 px-3.5 py-2.5 text-sm font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] transition-colors cursor-pointer min-h-[42px]"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span>Preview Website</span>
        </button>
        <button
          type="button"
          onClick={lockDemoAdmin}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Exit Demo Admin</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation menu"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] shadow-2xl">
            {renderSidebarContent()}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Admin Header Bar */}
        <header className="sticky top-0 z-20 h-16 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="min-w-0">
              <p className="text-xs text-[var(--text-muted)] hidden sm:block">
                Admin Panel · Local Browser Demo
              </p>
              <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
                {activeNav.label}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={handlePreviewWebsite}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer min-h-[40px] whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
              <span>Preview Website</span>
            </button>
          </div>
        </header>

        {/* Active Section Workspace */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          {activeSection === 'dashboard' && (
            <AdminDashboardSection onNavigate={setActiveSection} />
          )}
          {activeSection === 'settings' && <AdminSettingsSection />}
          {activeSection === 'homepage' && <AdminHomepageSection />}
          {activeSection === 'galleries' && <AdminGalleryManager />}
          {activeSection === 'social' && <AdminSocialVideosSection />}
          {activeSection === 'contact' && <AdminContactSection />}
          {activeSection === 'navigation' && <AdminNavigationSection />}
          {activeSection === 'theme' && <AdminThemeSection />}
          {activeSection === 'data' && <AdminDataSection />}
        </main>
      </div>
    </div>
  );
}
