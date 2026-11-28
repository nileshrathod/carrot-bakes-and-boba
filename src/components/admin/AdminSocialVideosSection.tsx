import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Film,
  Globe,
  Pencil,
  Play,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type {
  CmsSocialMediaItem,
  SocialMediaContentType,
  SocialMediaPlacement,
} from '../../types/cms';
import { isSafeHttpUrl, resolveSocialEmbed } from '../../services/cmsStorage';
import {
  formatBytes,
  MAX_VIDEO_SIZE_BYTES,
  validateImageFile,
  validateVideoFile,
} from '../../services/mediaDb';
import { SafeImage } from '../SafeImage';
import { ConfirmDialog } from './ConfirmDialog';

interface FormState {
  title: string;
  description: string;
  contentType: SocialMediaContentType;
  url: string;
  videoSrc: string;
  thumbnailSrc: string;
  placement: SocialMediaPlacement;
  visible: boolean;
}

const EMPTY_FORM: FormState = {
  title: '',
  description: '',
  contentType: 'youtube',
  url: '',
  videoSrc: '',
  thumbnailSrc: '',
  placement: 'both',
  visible: true,
};

const CONTENT_TYPE_OPTIONS: Array<{ value: SocialMediaContentType; label: string; hint: string }> = [
  {
    value: 'youtube',
    label: 'YouTube Video',
    hint: 'Paste a YouTube watch, youtu.be, or Shorts link for embedded playback.',
  },
  {
    value: 'facebook',
    label: 'Facebook Video or Post',
    hint: 'Paste a public Facebook post, video, or reel link (includes fallback card).',
  },
  {
    value: 'instagram',
    label: 'Instagram Post or Reel',
    hint: 'Paste a public Instagram post (/p/...) or reel (/reel/...) link.',
  },
  {
    value: 'uploaded-video',
    label: 'Direct Video Upload (Demo)',
    hint: `Upload an MP4/WebM clip up to ${formatBytes(MAX_VIDEO_SIZE_BYTES)} stored locally in IndexedDB.`,
  },
  {
    value: 'profile-link',
    label: 'Social Profile Link',
    hint: 'Showcase an official social channel card with optional cover thumbnail.',
  },
];

const PLACEMENT_LABELS: Record<SocialMediaPlacement, string> = {
  both: 'Homepage & Gallery',
  homepage: 'Homepage Only',
  gallery: 'Gallery / Media Only',
};

export function AdminSocialVideosSection() {
  const {
    cms,
    addSocialMediaItem,
    updateSocialMediaItem,
    deleteSocialMediaItem,
    reorderSocialMediaItems,
    uploadMediaFile,
    notify,
  } = useContent();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState<'video' | 'thumb' | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<CmsSocialMediaItem | null>(null);

  const openNewForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError(null);
    setFormOpen(true);
  };

  const openEditForm = (item: CmsSocialMediaItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      contentType: item.contentType,
      url: item.url,
      videoSrc: item.videoSrc || '',
      thumbnailSrc: item.thumbnailSrc || '',
      placement: item.placement,
      visible: item.visible,
    });
    setError(null);
    setFormOpen(true);
  };

  const handleVideoFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const err = validateVideoFile(file);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setUploading('video');
    try {
      const uri = await uploadMediaFile(file);
      setForm((prev) => ({
        ...prev,
        videoSrc: uri,
        title: prev.title || file.name.replace(/\.[^.]+$/, ''),
      }));
      notify(`Video "${file.name}" saved to local browser storage.`, 'info');
    } catch (uploadErr) {
      setError(uploadErr instanceof Error ? uploadErr.message : 'Video upload failed.');
    } finally {
      setUploading(null);
    }
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const err = validateImageFile(file);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setUploading('thumb');
    try {
      const uri = await uploadMediaFile(file);
      setForm((prev) => ({ ...prev, thumbnailSrc: uri }));
    } catch (uploadErr) {
      setError(uploadErr instanceof Error ? uploadErr.message : 'Thumbnail upload failed.');
    } finally {
      setUploading(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required.');
      return;
    }
    if (form.contentType === 'uploaded-video') {
      if (!form.videoSrc) {
        setError('Please upload a video file first.');
        return;
      }
    } else if (!isSafeHttpUrl(form.url)) {
      setError('Please enter a valid URL starting with https:// or http://.');
      return;
    }

    setError(null);
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      contentType: form.contentType,
      url: form.contentType === 'uploaded-video' ? '' : form.url.trim(),
      videoSrc: form.contentType === 'uploaded-video' ? form.videoSrc : undefined,
      thumbnailSrc: form.thumbnailSrc || undefined,
      placement: form.placement,
      visible: form.visible,
    };

    if (editingId) {
      updateSocialMediaItem(editingId, payload);
      notify('Media item updated.');
    } else {
      addSocialMediaItem(payload);
    }

    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const moveItem = (id: string, offset: -1 | 1) => {
    const ids = cms.socialMediaItems.map((s) => s.id);
    const idx = ids.indexOf(id);
    const nextIdx = idx + offset;
    if (idx < 0 || nextIdx < 0 || nextIdx >= ids.length) return;
    const copy = [...ids];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    reorderSocialMediaItems(copy);
  };

  const selectedTypeMeta = CONTENT_TYPE_OPTIONS.find((o) => o.value === form.contentType);
  const liveEmbedPreview = resolveSocialEmbed(form.contentType, form.url);

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Social Media &amp; Videos
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Embed YouTube videos, Facebook posts/videos, Instagram posts/Reels, local demo videos, and official channel cards.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewForm}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2.5 text-sm font-semibold cursor-pointer min-h-[42px] shrink-0"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add Video or Post</span>
        </button>
      </div>

      {/* Add / Edit Form Card */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[var(--accent)]/50 bg-[var(--bg-surface)] p-6 space-y-5 shadow-[var(--shadow-card)]"
        >
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-semibold text-[var(--text-primary)]">
              {editingId ? 'Edit Social / Video Item' : 'Add Social Media or Video Item'}
            </h2>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setError(null);
              }}
              aria-label="Close form"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs sm:text-sm text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Content Type
              </span>
              <select
                value={form.contentType}
                onChange={(e) =>
                  setForm({
                    ...form,
                    contentType: e.target.value as SocialMediaContentType,
                  })
                }
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              >
                {CONTENT_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {selectedTypeMeta && (
                <span className="block text-[11px] text-[var(--text-muted)]">
                  {selectedTypeMeta.hint}
                </span>
              )}
            </label>

            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Display Placement
              </span>
              <select
                value={form.placement}
                onChange={(e) =>
                  setForm({
                    ...form,
                    placement: e.target.value as SocialMediaPlacement,
                  })
                }
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              >
                <option value="both">Homepage &amp; Gallery Page</option>
                <option value="homepage">Homepage Only</option>
                <option value="gallery">Gallery / Media Page Only</option>
              </select>
            </label>
          </div>

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">Title *</span>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Behind the Scenes: Brown Sugar Boba Pour"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          {form.contentType === 'uploaded-video' ? (
            <div className="space-y-2">
              <span className="text-xs font-medium text-[var(--text-secondary)] block">
                Video File (Max {formatBytes(MAX_VIDEO_SIZE_BYTES)} for browser demo storage)
              </span>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer">
                  <Upload className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>
                    {uploading === 'video'
                      ? 'Saving video...'
                      : form.videoSrc
                        ? 'Replace Video File'
                        : 'Upload Video (MP4 / WebM)'}
                  </span>
                  <input
                    type="file"
                    accept="video/mp4,video/webm,video/quicktime,video/ogg"
                    onChange={handleVideoFileChange}
                    className="sr-only"
                  />
                </label>
                {form.videoSrc && (
                  <span className="text-xs text-[var(--tea-accent)] font-medium">
                    Video attached in local IndexedDB
                  </span>
                )}
              </div>
            </div>
          ) : (
            <label className="space-y-1.5 block">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                URL (YouTube, Facebook, Instagram, or Profile Link) *
              </span>
              <input
                type="url"
                required
                value={form.url}
                onChange={(e) => setForm({ ...form, url: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=... or https://www.instagram.com/reel/..."
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              />
              {form.url.trim() && (
                <span className="block text-[11px] text-[var(--text-muted)]">
                  {liveEmbedPreview.supportsDirectIframe
                    ? `Detected embeddable ${liveEmbedPreview.platformLabel} — will display with iframe player & fallback card.`
                    : 'Will display as a clean preview card with direct "Open Original Post" button.'}
                </span>
              )}
            </label>
          )}

          <label className="space-y-1.5 block">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              Description / Caption
            </span>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Short description shown under the video or post card..."
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </label>

          {/* Optional Thumbnail Upload */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
            <div className="flex items-center gap-3">
              {form.thumbnailSrc && (
                <div className="h-12 w-16 rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0">
                  <SafeImage
                    src={form.thumbnailSrc}
                    alt="Thumbnail preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <label className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>
                  {uploading === 'thumb'
                    ? 'Uploading...'
                    : form.thumbnailSrc
                      ? 'Replace Thumbnail'
                      : 'Optional Cover Thumbnail'}
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleThumbUpload}
                  className="sr-only"
                />
              </label>
              {form.thumbnailSrc && (
                <button
                  type="button"
                  onClick={() => setForm({ ...form, thumbnailSrc: '' })}
                  className="text-xs text-red-600 dark:text-red-400 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>

            <label className="inline-flex items-center gap-2 text-sm text-[var(--text-primary)] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={form.visible}
                onChange={(e) => setForm({ ...form, visible: e.target.checked })}
                className="h-4 w-4 accent-[var(--accent)] rounded cursor-pointer"
              />
              <span>Visible on website</span>
            </label>
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setError(null);
              }}
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={uploading !== null}
              className="rounded-lg bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] cursor-pointer disabled:opacity-50"
            >
              {editingId ? 'Save Changes' : 'Add to Website'}
            </button>
          </div>
        </form>
      )}

      {/* Existing Social Media & Video Items List */}
      {cms.socialMediaItems.length === 0 ? (
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-2">
          <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
            No Videos or Social Posts Yet
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Add YouTube clips, Instagram Reels, Facebook posts, or short local videos to feature them on your Homepage and Gallery page.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {cms.socialMediaItems.map((item, idx) => {
            const info = resolveSocialEmbed(item.contentType, item.url);
            const thumb = item.thumbnailSrc || info.youtubeThumbnailUrl || '';
            return (
              <div
                key={item.id}
                className={`rounded-xl border bg-[var(--bg-surface)] p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center ${
                  item.visible
                    ? 'border-[var(--border-subtle)]'
                    : 'border-[var(--border-subtle)] opacity-70'
                }`}
              >
                <div className="h-20 w-32 rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0 flex items-center justify-center">
                  {thumb ? (
                    <SafeImage
                      src={thumb}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : item.contentType === 'uploaded-video' ? (
                    <Film className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
                  ) : item.contentType === 'youtube' ? (
                    <Play className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
                  ) : (
                    <Globe className="w-6 h-6 text-[var(--accent)]" aria-hidden="true" />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent)]">
                      {info.platformLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{PLACEMENT_LABELS[item.placement]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.visible ? 'Visible' : 'Hidden'}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-[var(--text-primary)] truncate">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  {item.url && (
                    <p className="text-[11px] text-[var(--text-muted)] truncate">{item.url}</p>
                  )}
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(item.id, -1)}
                    aria-label="Move item up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === cms.socialMediaItems.length - 1}
                    onClick={() => moveItem(item.id, 1)}
                    aria-label="Move item down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      updateSocialMediaItem(item.id, { visible: !item.visible });
                      notify(item.visible ? 'Item hidden from public site.' : 'Item set visible.', 'info');
                    }}
                    aria-label={item.visible ? 'Hide item' : 'Show item'}
                    title={item.visible ? 'Hide from public site' : 'Show on public site'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    {item.visible ? (
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditForm(item)}
                    aria-label={`Edit ${item.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(item)}
                    aria-label={`Delete ${item.title}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirmDelete)}
        title={`Delete "${confirmDelete?.title}"?`}
        description="This removes the item from your Homepage and Gallery social showcase."
        confirmLabel="Delete Item"
        destructive
        onCancel={() => setConfirmDelete(null)}
        onConfirm={() => {
          if (confirmDelete) void deleteSocialMediaItem(confirmDelete.id);
          setConfirmDelete(null);
        }}
      />
    </div>
  );
}
