import React, { useEffect, useState } from 'react';
import { Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsContactInfo } from '../../types/cms';
import { isSafeHttpUrl } from '../../services/cmsStorage';

export function AdminContactSection() {
  const { cms, updateContact } = useContent();
  const [draft, setDraft] = useState<CmsContactInfo>(cms.contact);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(cms.contact);
  }, [cms.contact]);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(cms.contact);

  const handlePhoneChange = (value: string) => {
    const digits = value.replace(/[^\d+]/g, '');
    const href = digits ? `tel:${digits.startsWith('+') ? digits : `+1${digits}`}` : '';
    setDraft({ ...draft, phoneDisplay: value, phoneHref: href });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.fullAddress.trim()) {
      setError('Full display address is required.');
      return;
    }
    if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
      setError('Please enter a valid email address or leave the email field empty.');
      return;
    }
    const urlChecks: Array<[string, string]> = [
      ['Google Maps Listing URL', draft.googleMapsListingUrl],
      ['Google Maps Directions URL', draft.googleMapsDirectionsUrl],
      ['Facebook URL', draft.facebookUrl],
      ['Instagram URL', draft.instagramUrl],
      ['YouTube URL', draft.youtubeUrl],
      ['Website URL', draft.websiteUrl],
    ];
    for (const [label, val] of urlChecks) {
      if (val.trim() && !isSafeHttpUrl(val)) {
        setError(`${label} must start with https:// or http://.`);
        return;
      }
    }
    for (const custom of draft.customSocialLinks) {
      if (custom.url.trim() && !isSafeHttpUrl(custom.url)) {
        setError(`Custom link "${custom.label || 'Untitled'}" must start with https:// or http://.`);
        return;
      }
    }

    setError(null);
    updateContact({
      ...draft,
      fullAddress: draft.fullAddress.trim(),
      phoneDisplay: draft.phoneDisplay.trim(),
      email: draft.email.trim(),
      customSocialLinks: draft.customSocialLinks.filter(
        (c) => c.label.trim() || c.url.trim()
      ),
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Contact Information &amp; Hours
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Central source of truth — edits update the Header, Footer, Homepage, Visit Us, and Contact Us pages automatically.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setDraft(cms.contact);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer min-h-[40px]"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Discard</span>
            </button>
          )}
          <button
            type="submit"
            disabled={!isDirty}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] px-4 py-2 text-sm font-semibold cursor-pointer min-h-[40px] disabled:opacity-50"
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

      {/* Address & Phone */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
          Location &amp; Direct Contact
        </h2>

        <label className="space-y-1.5 block">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Full Address (Displayed on Website) *
          </span>
          <input
            type="text"
            required
            value={draft.fullAddress}
            onChange={(e) => setDraft({ ...draft, fullAddress: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
          />
        </label>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Phone Number</span>
            <input
              type="tel"
              value={draft.phoneDisplay}
              onChange={(e) => handlePhoneChange(e.target.value)}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm tabular-nums text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Email Address (Optional)
            </span>
            <input
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              placeholder="hello@carrotbakesboba.ca"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Google Maps Listing URL
            </span>
            <input
              type="url"
              value={draft.googleMapsListingUrl}
              onChange={(e) => setDraft({ ...draft, googleMapsListingUrl: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Google Maps Directions URL
            </span>
            <input
              type="url"
              value={draft.googleMapsDirectionsUrl}
              onChange={(e) => setDraft({ ...draft, googleMapsDirectionsUrl: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Opening Hours
          </h2>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                hours: [...draft.hours, { day: 'Holiday / Special', hours: 'Call to confirm' }],
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Row</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {draft.hours.map((row, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2.5 items-center">
              <input
                type="text"
                aria-label={`Day label ${idx + 1}`}
                value={row.day}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    hours: draft.hours.map((h, i) =>
                      i === idx ? { ...h, day: e.target.value } : h
                    ),
                  })
                }
                className="col-span-5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
              />
              <input
                type="text"
                aria-label={`Hours for ${row.day}`}
                value={row.hours}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    hours: draft.hours.map((h, i) =>
                      i === idx ? { ...h, hours: e.target.value } : h
                    ),
                  })
                }
                className="col-span-6 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm tabular-nums text-[var(--text-primary)]"
              />
              <button
                type="button"
                aria-label={`Remove ${row.day}`}
                onClick={() =>
                  setDraft({
                    ...draft,
                    hours: draft.hours.filter((_, i) => i !== idx),
                  })
                }
                className="col-span-1 inline-flex h-9 items-center justify-center rounded-lg text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <label className="space-y-1.5 block pt-2">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            Hours Footnote / Disclaimer
          </span>
          <textarea
            rows={2}
            value={draft.hoursDisclaimer}
            onChange={(e) => setDraft({ ...draft, hoursDisclaimer: e.target.value })}
            className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs sm:text-sm text-[var(--text-primary)]"
          />
        </label>
      </section>

      {/* Social Links */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Social Media &amp; Web Profiles
          </h2>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                customSocialLinks: [
                  ...draft.customSocialLinks,
                  { id: `custom-${Date.now()}`, label: '', url: '' },
                ],
              })
            }
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Custom Link</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Instagram URL</span>
            <input
              type="url"
              value={draft.instagramUrl}
              onChange={(e) => setDraft({ ...draft, instagramUrl: e.target.value })}
              placeholder="https://www.instagram.com/carrotbakesboba/"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Facebook URL</span>
            <input
              type="url"
              value={draft.facebookUrl}
              onChange={(e) => setDraft({ ...draft, facebookUrl: e.target.value })}
              placeholder="https://www.facebook.com/carrotbakesboba/"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              YouTube Channel URL (Optional)
            </span>
            <input
              type="url"
              value={draft.youtubeUrl}
              onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
              placeholder="https://www.youtube.com/@..."
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Additional Website URL (Optional)
            </span>
            <input
              type="url"
              value={draft.websiteUrl}
              onChange={(e) => setDraft({ ...draft, websiteUrl: e.target.value })}
              placeholder="https://..."
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>

        {draft.customSocialLinks.length > 0 && (
          <div className="space-y-2.5 pt-3 border-t border-[var(--border-subtle)]">
            <p className="text-xs font-medium text-[var(--text-secondary)]">Custom Social Links</p>
            {draft.customSocialLinks.map((custom) => (
              <div key={custom.id} className="grid grid-cols-12 gap-2.5 items-center">
                <input
                  type="text"
                  placeholder="Label (e.g. TikTok)"
                  value={custom.label}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      customSocialLinks: draft.customSocialLinks.map((c) =>
                        c.id === custom.id ? { ...c, label: e.target.value } : c
                      ),
                    })
                  }
                  className="col-span-4 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
                <input
                  type="url"
                  placeholder="https://..."
                  value={custom.url}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      customSocialLinks: draft.customSocialLinks.map((c) =>
                        c.id === custom.id ? { ...c, url: e.target.value } : c
                      ),
                    })
                  }
                  className="col-span-7 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm text-[var(--text-primary)]"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      customSocialLinks: draft.customSocialLinks.filter((c) => c.id !== custom.id),
                    })
                  }
                  aria-label="Remove custom link"
                  className="col-span-1 inline-flex h-9 items-center justify-center rounded-lg text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </form>
  );
}
