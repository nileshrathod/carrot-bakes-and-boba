import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsNavLink, CmsNavigationConfig } from '../../types/cms';
import { isSafeHttpUrl, isSafeLinkDestination } from '../../services/cmsStorage';

export function AdminNavigationSection() {
  const { cms, updateNavigation } = useContent();
  const [draft, setDraft] = useState<CmsNavigationConfig>(cms.navigation);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDraft(cms.navigation);
  }, [cms.navigation]);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(cms.navigation);

  const moveLink = (listKey: 'headerLinks' | 'footerLinks', idx: number, offset: -1 | 1) => {
    const list = [...draft[listKey]];
    const nextIdx = idx + offset;
    if (nextIdx < 0 || nextIdx >= list.length) return;
    const [moved] = list.splice(idx, 1);
    list.splice(nextIdx, 0, moved);
    setDraft({ ...draft, [listKey]: list });
  };

  const addLink = (listKey: 'headerLinks' | 'footerLinks') => {
    const item: CmsNavLink = {
      id: `${listKey}-${Date.now()}`,
      label: 'New Link',
      to: '/menu',
      enabled: true,
      group: listKey === 'footerLinks' ? 'info' : undefined,
    };
    setDraft({ ...draft, [listKey]: [...draft[listKey], item] });
  };

  const updateLink = (
    listKey: 'headerLinks' | 'footerLinks',
    id: string,
    patch: Partial<CmsNavLink>
  ) => {
    setDraft({
      ...draft,
      [listKey]: draft[listKey].map((l) => (l.id === id ? { ...l, ...patch } : l)),
    });
  };

  const deleteLink = (listKey: 'headerLinks' | 'footerLinks', id: string) => {
    setDraft({
      ...draft,
      [listKey]: draft[listKey].filter((l) => l.id !== id),
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const allLinks = [...draft.headerLinks, ...draft.footerLinks];
    for (const link of allLinks) {
      if (!link.label.trim()) {
        setError('Every navigation link must have a label.');
        return;
      }
      if (!isSafeLinkDestination(link.to)) {
        setError(`Invalid destination for "${link.label}". Use a path like /menu or an https:// URL.`);
        return;
      }
    }
    if (draft.headerCtaEnabled && !isSafeLinkDestination(draft.headerCtaTo)) {
      setError('Header button link must start with "/" or "https://".');
      return;
    }

    setError(null);
    updateNavigation({
      ...draft,
      headerLinks: draft.headerLinks.map((l) => ({
        ...l,
        label: l.label.trim(),
        to: l.to.trim(),
        isExternal: isSafeHttpUrl(l.to),
      })),
      footerLinks: draft.footerLinks.map((l) => ({
        ...l,
        label: l.label.trim(),
        to: l.to.trim(),
        isExternal: isSafeHttpUrl(l.to),
      })),
    });
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Navigation &amp; Links
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Manage header links, primary header button, and footer columns. Changes update the live site immediately.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {isDirty && (
            <button
              type="button"
              onClick={() => {
                setDraft(cms.navigation);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer min-h-[40px]"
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

      {/* Header Primary CTA */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Header Primary Button
          </h2>
          <label className="inline-flex items-center gap-2 text-sm text-[var(--text-primary)] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.headerCtaEnabled}
              onChange={(e) => setDraft({ ...draft, headerCtaEnabled: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent)] rounded cursor-pointer"
            />
            <span>Show Button</span>
          </label>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Button Label</span>
            <input
              type="text"
              value={draft.headerCtaLabel}
              onChange={(e) => setDraft({ ...draft, headerCtaLabel: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
            />
          </label>
          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Destination (/menu or https://...)
            </span>
            <input
              type="text"
              value={draft.headerCtaTo}
              onChange={(e) => setDraft({ ...draft, headerCtaTo: e.target.value })}
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)]"
            />
          </label>
        </div>
      </section>

      {/* Header Links */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              Header Navigation Links
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Keep 4–6 concise links for a clean single-row navigation bar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => addLink('headerLinks')}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Link</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {draft.headerLinks.map((link, idx) => (
            <div
              key={link.id}
              className="grid grid-cols-12 gap-2 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
            >
              <div className="col-span-1 flex justify-center">
                <input
                  type="checkbox"
                  aria-label={`Enable ${link.label}`}
                  checked={link.enabled}
                  onChange={(e) =>
                    updateLink('headerLinks', link.id, { enabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--accent)] rounded cursor-pointer"
                />
              </div>
              <input
                type="text"
                aria-label="Link label"
                value={link.label}
                onChange={(e) => updateLink('headerLinks', link.id, { label: e.target.value })}
                className="col-span-4 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-sm text-[var(--text-primary)]"
              />
              <input
                type="text"
                aria-label="Link path or URL"
                value={link.to}
                onChange={(e) => updateLink('headerLinks', link.id, { to: e.target.value })}
                className="col-span-4 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs sm:text-sm text-[var(--text-secondary)]"
              />
              <div className="col-span-3 flex items-center justify-end gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveLink('headerLinks', idx, -1)}
                  aria-label="Move link up"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={idx === draft.headerLinks.length - 1}
                  onClick={() => moveLink('headerLinks', idx, 1)}
                  aria-label="Move link down"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteLink('headerLinks', link.id)}
                  aria-label={`Delete ${link.label}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Links */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Footer Links
          </h2>
          <button
            type="button"
            onClick={() => addLink('footerLinks')}
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add Footer Link</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {draft.footerLinks.map((link, idx) => (
            <div
              key={link.id}
              className="grid grid-cols-12 gap-2 items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5"
            >
              <div className="col-span-1 flex justify-center">
                <input
                  type="checkbox"
                  aria-label={`Enable footer link ${link.label}`}
                  checked={link.enabled}
                  onChange={(e) =>
                    updateLink('footerLinks', link.id, { enabled: e.target.checked })
                  }
                  className="h-4 w-4 accent-[var(--accent)] rounded cursor-pointer"
                />
              </div>
              <input
                type="text"
                aria-label="Footer link label"
                value={link.label}
                onChange={(e) => updateLink('footerLinks', link.id, { label: e.target.value })}
                className="col-span-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-sm text-[var(--text-primary)]"
              />
              <input
                type="text"
                aria-label="Footer link destination"
                value={link.to}
                onChange={(e) => updateLink('footerLinks', link.id, { to: e.target.value })}
                className="col-span-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs sm:text-sm text-[var(--text-secondary)]"
              />
              <select
                aria-label="Footer column group"
                value={link.group || 'info'}
                onChange={(e) =>
                  updateLink('footerLinks', link.id, {
                    group: e.target.value as 'menu' | 'info',
                  })
                }
                className="col-span-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1.5 text-xs text-[var(--text-primary)]"
              >
                <option value="menu">Menu Col</option>
                <option value="info">Info Col</option>
              </select>
              <div className="col-span-3 flex items-center justify-end gap-1">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveLink('footerLinks', idx, -1)}
                  aria-label="Move footer link up"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  disabled={idx === draft.footerLinks.length - 1}
                  onClick={() => moveLink('footerLinks', idx, 1)}
                  aria-label="Move footer link down"
                  className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteLink('footerLinks', link.id)}
                  aria-label={`Delete footer link ${link.label}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </form>
  );
}
