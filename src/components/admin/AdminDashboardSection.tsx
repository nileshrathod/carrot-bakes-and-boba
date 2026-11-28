import { useEffect, useState } from 'react';
import {
  FolderPlus,
  HardDrive,
  ImagePlus,
  Images,
  Phone,
  Utensils,
  Video,
  Clock,
} from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { formatBytes, getMediaStorageSummary } from '../../services/mediaDb';
import type { AdminSectionId } from '../../pages/AdminPage';

interface AdminDashboardSectionProps {
  onNavigate: (section: AdminSectionId) => void;
}

export function AdminDashboardSection({ onNavigate }: AdminDashboardSectionProps) {
  const { cms } = useContent();
  const [mediaSummary, setMediaSummary] = useState<{ itemCount: number; totalBytes: number }>({
    itemCount: 0,
    totalBytes: 0,
  });

  useEffect(() => {
    let active = true;
    void getMediaStorageSummary().then((summary) => {
      if (active) setMediaSummary(summary);
    });
    return () => {
      active = false;
    };
  }, [cms.lastUpdated]);

  const totalImages = cms.galleries.reduce((sum, g) => sum + g.images.length, 0);
  const visibleSocial = cms.socialMediaItems.filter((s) => s.visible).length;
  const featuredProducts = cms.menuItems.filter((m) => m.featured).length;

  const formattedUpdated = (() => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(new Date(cms.lastUpdated));
    } catch {
      return cms.lastUpdated;
    }
  })();

  const metrics = [
    {
      label: 'Total Gallery Images',
      value: String(totalImages),
      detail: `Across ${cms.galleries.length} ${cms.galleries.length === 1 ? 'gallery' : 'galleries'}`,
      icon: Images,
      action: () => onNavigate('galleries'),
    },
    {
      label: 'Galleries',
      value: String(cms.galleries.length),
      detail: `${mediaSummary.itemCount} uploaded ${mediaSummary.itemCount === 1 ? 'asset' : 'assets'} in IndexedDB`,
      icon: FolderPlus,
      action: () => onNavigate('galleries'),
    },
    {
      label: 'Videos & Social Posts',
      value: String(cms.socialMediaItems.length),
      detail: `${visibleSocial} currently visible on site`,
      icon: Video,
      action: () => onNavigate('social'),
    },
    {
      label: 'Menu Items',
      value: String(cms.menuItems.length),
      detail: `${featuredProducts} featured on homepage`,
      icon: Utensils,
      action: () => onNavigate('homepage'),
    },
  ];

  const quickActions: Array<{
    title: string;
    description: string;
    icon: typeof FolderPlus;
    section: AdminSectionId;
  }> = [
    {
      title: 'Create Gallery',
      description: 'Organize seasonal drinks, pastries, or café interior collections.',
      icon: FolderPlus,
      section: 'galleries',
    },
    {
      title: 'Upload Images in Bulk',
      description: 'Drag and drop up to 20 images at once with instant previews.',
      icon: ImagePlus,
      section: 'galleries',
    },
    {
      title: 'Add Video or Social Post',
      description: 'Embed YouTube, Instagram, Facebook, or upload a short demo video.',
      icon: Video,
      section: 'social',
    },
    {
      title: 'Edit Contact & Hours',
      description: 'Update shop address, phone, email, hours, and social links everywhere.',
      icon: Phone,
      section: 'contact',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Content Dashboard
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Overview of {cms.settings.brandName} content managed in this browser demonstration.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Clock className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>Last updated: {formattedUpdated}</span>
        </div>
      </div>

      {/* KPI Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <button
              key={metric.label}
              type="button"
              onClick={metric.action}
              className="text-left rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 hover:border-[var(--accent)] transition-colors cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  {metric.label}
                </span>
                <Icon className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-display text-3xl font-semibold tabular-nums text-[var(--text-primary)]">
                {metric.value}
              </p>
              <p className="text-xs text-[var(--text-muted)]">{metric.detail}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                type="button"
                onClick={() => onNavigate(action.section)}
                className="flex items-start gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-left hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {action.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {action.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Local Storage & Demo Mode Notice */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <HardDrive className="w-5 h-5 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              Local Browser Storage Active (Demo Mode)
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              Structured content is saved in <code className="text-xs">localStorage</code> and uploaded media ({mediaSummary.itemCount}{' '}
              {mediaSummary.itemCount === 1 ? 'file' : 'files'},{' '}
              <span className="tabular-nums font-medium">{formatBytes(mediaSummary.totalBytes)}</span>) is saved in <code className="text-xs">IndexedDB</code> on this device only. Use Export &amp; Import Data to back up or transfer changes.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('data')}
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
        >
          Manage Backups
        </button>
      </section>
    </div>
  );
}
