import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, Trash2, Upload } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsSiteSettings } from '../../types/cms';
import { isSafeLinkDestination } from '../../services/cmsStorage';
import { validateImageFile } from '../../services/mediaDb';
import { SafeImage } from '../SafeImage';
import { BrandMark } from '../BrandMark';

export function AdminSettingsSection() {
  const { cms, updateSettings, uploadMediaFile, removeMediaUri, notify } = useContent();
  const [draft, setDraft] = useState<CmsSiteSettings>(cms.settings);
  const [error, setError] = useState<string | null>(null);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => {
    setDraft(cms.settings);
  }, [cms.settings]);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(cms.settings);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const validationError = validateImageFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }
    setError(null);
    setUploadingLogo(true);
    try {
      const uri = await uploadMediaFile(file);
      setDraft((prev) => ({ ...prev, logoImageSrc: uri }));
      notify('Logo image uploaded. Click Save Changes to publish.', 'info');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload logo image.');
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (draft.logoImageSrc && draft.logoImageSrc !== cms.settings.logoImageSrc) {
      await removeMediaUri(draft.logoImageSrc);
    }
    setDraft((prev) => ({ ...prev, logoImageSrc: '' }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.brandName.trim()) {
      setError('Business Name is required.');
      return;
    }
    if (
      draft.promotionalBanner.enabled &&
      draft.promotionalBanner.linkUrl.trim() &&
      !isSafeLinkDestination(draft.promotionalBanner.linkUrl)
    ) {
      setError('Banner link must be an internal path (e.g. /menu) or an https:// URL.');
      return;
    }
    setError(null);
    if (cms.settings.logoImageSrc && cms.settings.logoImageSrc !== draft.logoImageSrc) {
      await removeMediaUri(cms.settings.logoImageSrc);
    }
    updateSettings({
      ...draft,
      brandName: draft.brandName.trim(),
      alternateName: draft.alternateName.trim(),
      tagline: draft.tagline.trim(),
      footerDescription: draft.footerDescription.trim(),
      copyrightText: draft.copyrightText.trim(),
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Website Settings
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Update brand identity, header logo, announcement banner, and footer copy across all pages.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setDraft(cms.settings);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer min-h-[40px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Discard</span>
            </button>
          )}
          <button
            type="submit"
            disabled={!isDirty}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2 text-sm font-semibold cursor-pointer min-h-[40px] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Brand Identity */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          Brand Identity &amp; Logo
        </h2>

        <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-5 border-b border-[var(--border-subtle)]">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden">
            {draft.logoImageSrc ? (
              <SafeImage
                src={draft.logoImageSrc}
                alt="Uploaded brand logo preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <BrandMark className="w-10 h-10" />
            )}
          </div>
          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--text-primary)]">Website Logo</p>
            <p className="text-xs text-[var(--text-secondary)]">
              Upload a square PNG, JPEG, or WebP logo (max 5 MB), or keep the default Carrot Bakes &amp; Boba emblem.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer min-h-[38px]">
                <Upload className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>{uploadingLogo ? 'Uploading...' : 'Upload Logo'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleLogoUpload}
                  className="sr-only"
                  disabled={uploadingLogo}
                />
              </label>
              {draft.logoImageSrc && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs sm:text-sm text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer min-h-[38px]"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Use Default Mark</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Business Name *</span>
            <input
              type="text"
              required
              value={draft.brandName}
              onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Alternate / Local Name
            </span>
            <input
              type="text"
              value={draft.alternateName}
              onChange={(e) => setDraft({ ...draft, alternateName: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[var(--text-secondary)]">Tagline</span>
          <input
            type="text"
            value={draft.tagline}
            onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
          />
        </label>
      </section>

      {/* Promotional Announcement Banner */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Promotional Announcement Banner
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Optional slim banner above the site header for seasonal drinks, holiday hours, or specials.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer select-none">
            <input
              type="checkbox"
              checked={draft.promotionalBanner.enabled}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  promotionalBanner: { ...draft.promotionalBanner, enabled: e.target.checked },
                })
              }
              className="h-4 w-4 accent-[var(--accent)] rounded cursor-pointer"
            />
            <span>Show Banner</span>
          </label>
        </div>

        <div className="space-y-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Banner Text</span>
            <input
              type="text"
              value={draft.promotionalBanner.text}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  promotionalBanner: { ...draft.promotionalBanner, text: e.target.value },
                })
              }
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Optional Link Label
              </span>
              <input
                type="text"
                value={draft.promotionalBanner.linkLabel}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    promotionalBanner: {
                      ...draft.promotionalBanner,
                      linkLabel: e.target.value,
                    },
                  })
                }
                placeholder="e.g. View Menu"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              />
            </label>
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Optional Link Destination
              </span>
              <input
                type="text"
                value={draft.promotionalBanner.linkUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    promotionalBanner: {
                      ...draft.promotionalBanner,
                      linkUrl: e.target.value,
                    },
                  })
                }
                placeholder="/menu or https://..."
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              />
            </label>
          </div>
        </div>
      </section>

      {/* Footer & Copyright */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          Footer Copy &amp; Copyright
        </h2>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Footer Brand Description
          </span>
          <textarea
            rows={2}
            value={draft.footerDescription}
            onChange={(e) => setDraft({ ...draft, footerDescription: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
          />
        </label>
        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Copyright / Attribution Notice
          </span>
          <textarea
            rows={2}
            value={draft.copyrightText}
            onChange={(e) => setDraft({ ...draft, copyrightText: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
          />
        </label>
      </section>
    </form>
  );
}
