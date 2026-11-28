import React, { useEffect, useState } from 'react';
import { RotateCcw, Save, Star, Upload } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsHomepageContent } from '../../types/cms';
import type { MenuItem } from '../../data/menuData';
import { isSafeLinkDestination } from '../../services/cmsStorage';
import { validateImageFile } from '../../services/mediaDb';
import { SafeImage } from '../SafeImage';

export function AdminHomepageSection() {
  const { cms, updateHomepage, updateMenuItems, uploadMediaFile, notify } = useContent();
  const [draft, setDraft] = useState<CmsHomepageContent>(cms.homepage);
  const [menuDraft, setMenuDraft] = useState<MenuItem[]>(cms.menuItems);
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'featured'>('hero');
  const [error, setError] = useState<string | null>(null);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  useEffect(() => {
    setDraft(cms.homepage);
  }, [cms.homepage]);

  useEffect(() => {
    setMenuDraft(cms.menuItems);
  }, [cms.menuItems]);

  const homepageDirty = JSON.stringify(draft) !== JSON.stringify(cms.homepage);
  const menuDirty = JSON.stringify(menuDraft) !== JSON.stringify(cms.menuItems);
  const anyDirty = homepageDirty || menuDirty;

  const handleImageUpload = async (
    file: File | undefined,
    target: 'hero' | 'about' | { menuItemId: string }
  ) => {
    if (!file) return;
    const validationErr = validateImageFile(file);
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setError(null);
    const key = typeof target === 'string' ? target : target.menuItemId;
    setUploadingField(key);
    try {
      const uri = await uploadMediaFile(file);
      if (target === 'hero') {
        setDraft((prev) => ({
          ...prev,
          heroImageSrc: uri,
          heroImageCaption: 'Uploaded shop photograph',
        }));
      } else if (target === 'about') {
        setDraft((prev) => ({
          ...prev,
          aboutImageSrc: uri,
          aboutImageCaption: 'Uploaded shop interior photograph',
        }));
      } else {
        setMenuDraft((prev) =>
          prev.map((item) =>
            item.id === target.menuItemId
              ? { ...item, image: uri, isPlaceholderImage: false }
              : item
          )
        );
      }
      notify('Image uploaded. Click Save Changes to publish.', 'info');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload image.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.heroHeadline.trim()) {
      setError('Hero Headline is required.');
      return;
    }
    if (draft.heroPrimaryCtaUrl && !isSafeLinkDestination(draft.heroPrimaryCtaUrl)) {
      setError('Primary CTA URL must start with "/" or "https://".');
      return;
    }
    if (draft.heroSecondaryCtaUrl && !isSafeLinkDestination(draft.heroSecondaryCtaUrl)) {
      setError('Secondary CTA URL must start with "/" or "https://".');
      return;
    }
    setError(null);
    if (homepageDirty) updateHomepage(draft);
    if (menuDirty) updateMenuItems(menuDraft);
  };

  const handleDiscard = () => {
    setDraft(cms.homepage);
    setMenuDraft(cms.menuItems);
    setError(null);
  };

  return (
    <form onSubmit={handleSave} className="space-y-6 max-w-5xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Homepage Content
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Edit hero messaging, images, About Us story, and featured menu highlights.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {anyDirty && (
            <button
              type="button"
              onClick={handleDiscard}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer min-h-[40px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Discard</span>
            </button>
          )}
          <button
            type="submit"
            disabled={!anyDirty}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2 text-sm font-semibold cursor-pointer min-h-[40px] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Sub-navigation Tabs */}
      <div
        role="tablist"
        aria-label="Homepage editor sections"
        className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
      >
        {(
          [
            { id: 'hero', label: 'Hero & Headings' },
            { id: 'about', label: 'About Us Section' },
            { id: 'featured', label: `Featured & Menu (${menuDraft.length})` },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer min-h-[38px] ${
              activeTab === tab.id
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {activeTab === 'hero' && (
        <div className="space-y-6">
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Hero Section
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-4">
                <label className="space-y-1.5 block">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Eyebrow / Location Line
                  </span>
                  <input
                    type="text"
                    value={draft.heroKicker}
                    onChange={(e) => setDraft({ ...draft, heroKicker: e.target.value })}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Hero Headline *
                  </span>
                  <input
                    type="text"
                    required
                    value={draft.heroHeadline}
                    onChange={(e) => setDraft({ ...draft, heroHeadline: e.target.value })}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                  />
                </label>

                <label className="space-y-1.5 block">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Welcome Message
                  </span>
                  <textarea
                    rows={3}
                    value={draft.heroWelcomeText}
                    onChange={(e) => setDraft({ ...draft, heroWelcomeText: e.target.value })}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="space-y-1.5 block">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Primary Button Text
                    </span>
                    <input
                      type="text"
                      value={draft.heroPrimaryCtaLabel}
                      onChange={(e) => setDraft({ ...draft, heroPrimaryCtaLabel: e.target.value })}
                      className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="space-y-1.5 block">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Primary Button Link
                    </span>
                    <input
                      type="text"
                      value={draft.heroPrimaryCtaUrl}
                      onChange={(e) => setDraft({ ...draft, heroPrimaryCtaUrl: e.target.value })}
                      className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="space-y-1.5 block">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Secondary Button Text
                    </span>
                    <input
                      type="text"
                      value={draft.heroSecondaryCtaLabel}
                      onChange={(e) =>
                        setDraft({ ...draft, heroSecondaryCtaLabel: e.target.value })
                      }
                      className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                  <label className="space-y-1.5 block">
                    <span className="text-xs font-medium text-[var(--text-secondary)]">
                      Secondary Button Link
                    </span>
                    <input
                      type="text"
                      value={draft.heroSecondaryCtaUrl}
                      onChange={(e) => setDraft({ ...draft, heroSecondaryCtaUrl: e.target.value })}
                      className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                    />
                  </label>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-medium text-[var(--text-secondary)] block">
                  Hero Feature Image
                </span>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                  <SafeImage
                    src={draft.heroImageSrc}
                    alt={draft.heroImageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <label className="inline-flex items-center justify-center gap-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer">
                  <Upload className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>
                    {uploadingField === 'hero' ? 'Uploading...' : 'Replace Hero Image'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={(e) => {
                      void handleImageUpload(e.target.files?.[0], 'hero');
                      e.target.value = '';
                    }}
                    className="sr-only"
                  />
                </label>
                <label className="space-y-1 block">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Hero Image Caption
                  </span>
                  <input
                    type="text"
                    value={draft.heroImageCaption}
                    onChange={(e) => setDraft({ ...draft, heroImageCaption: e.target.value })}
                    className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Homepage Section Headings
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Featured Section Headline
                </span>
                <input
                  type="text"
                  value={draft.featuredHeadline}
                  onChange={(e) => setDraft({ ...draft, featuredHeadline: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Menu Preview Headline
                </span>
                <input
                  type="text"
                  value={draft.menuPreviewHeadline}
                  onChange={(e) => setDraft({ ...draft, menuPreviewHeadline: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
                />
              </label>
            </div>
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Featured Section Description
              </span>
              <textarea
                rows={2}
                value={draft.featuredDescription}
                onChange={(e) => setDraft({ ...draft, featuredDescription: e.target.value })}
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
              />
            </label>
          </section>
        </div>
      )}

      {activeTab === 'about' && (
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            About Us Story &amp; Café Photography
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 space-y-4">
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Section Label
                </span>
                <input
                  type="text"
                  value={draft.aboutKicker}
                  onChange={(e) => setDraft({ ...draft, aboutKicker: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  About Us Headline
                </span>
                <input
                  type="text"
                  value={draft.aboutHeadline}
                  onChange={(e) => setDraft({ ...draft, aboutHeadline: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  First Paragraph
                </span>
                <textarea
                  rows={3}
                  value={draft.aboutParagraph1}
                  onChange={(e) => setDraft({ ...draft, aboutParagraph1: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1.5 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Second Paragraph
                </span>
                <textarea
                  rows={3}
                  value={draft.aboutParagraph2}
                  onChange={(e) => setDraft({ ...draft, aboutParagraph2: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
                />
              </label>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-medium text-[var(--text-secondary)] block">
                About Us Feature Image
              </span>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                <SafeImage
                  src={draft.aboutImageSrc}
                  alt={draft.aboutImageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <label className="inline-flex items-center justify-center gap-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer">
                <Upload className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {uploadingField === 'about' ? 'Uploading...' : 'Replace About Image'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={(e) => {
                    void handleImageUpload(e.target.files?.[0], 'about');
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
              </label>
              <label className="space-y-1 block">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Image Caption
                </span>
                <input
                  type="text"
                  value={draft.aboutImageCaption}
                  onChange={(e) => setDraft({ ...draft, aboutImageCaption: e.target.value })}
                  className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs text-[var(--text-primary)]"
                />
              </label>
            </div>
          </div>
        </section>
      )}

      {activeTab === 'featured' && (
        <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Featured Products &amp; Menu Highlights
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Toggle the star to feature up to 6 items on the homepage, edit descriptions or prices, or replace product photography.
            </p>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {menuDraft.map((item) => (
              <div
                key={item.id}
                className="py-4 flex flex-col sm:flex-row gap-4 items-start"
              >
                <div className="flex items-center gap-3 shrink-0">
                  <div className="h-16 w-20 rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setMenuDraft((prev) =>
                          prev.map((m) =>
                            m.id === item.id ? { ...m, featured: !m.featured } : m
                          )
                        )
                      }
                      aria-pressed={Boolean(item.featured)}
                      className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium cursor-pointer transition-colors ${
                        item.featured
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${item.featured ? 'fill-[var(--accent)]' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{item.featured ? 'Featured' : 'Feature'}</span>
                    </button>
                    <label className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline cursor-pointer">
                      <Upload className="w-3 h-3" aria-hidden="true" />
                      <span>
                        {uploadingField === item.id ? 'Uploading...' : 'Change photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(e) => {
                          void handleImageUpload(e.target.files?.[0], { menuItemId: item.id });
                          e.target.value = '';
                        }}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-3 w-full">
                  <input
                    type="text"
                    aria-label={`Product name for ${item.name}`}
                    value={item.name}
                    onChange={(e) =>
                      setMenuDraft((prev) =>
                        prev.map((m) => (m.id === item.id ? { ...m, name: e.target.value } : m))
                      )
                    }
                    className="sm:col-span-8 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                  />
                  <input
                    type="number"
                    step="0.05"
                    min="0"
                    placeholder="In-store"
                    aria-label={`Reference price for ${item.name}`}
                    value={item.price ?? ''}
                    onChange={(e) => {
                      const val = e.target.value.trim();
                      setMenuDraft((prev) =>
                        prev.map((m) =>
                          m.id === item.id
                            ? { ...m, price: val === '' ? null : Number(val) }
                            : m
                        )
                      );
                    }}
                    className="sm:col-span-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm tabular-nums text-[var(--text-primary)]"
                  />
                  <input
                    type="text"
                    aria-label={`Description for ${item.name}`}
                    value={item.description}
                    onChange={(e) =>
                      setMenuDraft((prev) =>
                        prev.map((m) =>
                          m.id === item.id ? { ...m, description: e.target.value } : m
                        )
                      )
                    }
                    className="sm:col-span-12 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs sm:text-sm text-[var(--text-secondary)]"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </form>
  );
}
