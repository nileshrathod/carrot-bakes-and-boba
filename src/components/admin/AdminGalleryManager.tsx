import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  FolderPlus,
  GripVertical,
  ImagePlus,
  Pencil,
  Search,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { CmsGallery, CmsGalleryImage } from '../../types/cms';
import type { GalleryItem } from '../../data/galleryData';
import {
  formatBytes,
  MAX_BULK_IMAGE_COUNT,
  MAX_IMAGE_SIZE_BYTES,
  validateImageFile,
} from '../../services/mediaDb';
import { SafeImage } from '../SafeImage';
import { GalleryGrid } from '../GalleryGrid';
import { ConfirmDialog } from './ConfirmDialog';

interface StagedUpload {
  tempId: string;
  file: File;
  previewUrl: string;
  title: string;
  caption: string;
  alt: string;
}

function fileNameToTitle(fileName: string): string {
  return fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

export function AdminGalleryManager() {
  const {
    cms,
    createGallery,
    updateGalleryMeta,
    deleteGallery,
    addImagesToGallery,
    updateGalleryImage,
    deleteGalleryImage,
    reorderGalleryImages,
    setGalleryCoverImage,
    uploadMediaFile,
    notify,
  } = useContent();

  const [selectedGalleryId, setSelectedGalleryId] = useState<string>(
    cms.galleries[0]?.id ?? ''
  );
  const [gallerySearch, setGallerySearch] = useState('');

  // Create/Edit Gallery modal state
  const [galleryModalMode, setGalleryModalMode] = useState<'create' | 'edit' | null>(null);
  const [galleryNameInput, setGalleryNameInput] = useState('');
  const [galleryDescInput, setGalleryDescInput] = useState('');

  // Bulk Upload staging state
  const [stagedUploads, setStagedUploads] = useState<StagedUpload[]>([]);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [isDraggingOverDropzone, setIsDraggingOverDropzone] = useState(false);
  const [savingBatch, setSavingBatch] = useState(false);
  const [saveProgress, setSaveProgress] = useState({ done: 0, total: 0 });
  const stagedRef = useRef<StagedUpload[]>([]);
  stagedRef.current = stagedUploads;

  // Image editing state
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [imgDraft, setImgDraft] = useState({ title: '', caption: '', alt: '' });

  // Drag-and-drop image reordering state
  const [draggedImageId, setDraggedImageId] = useState<string | null>(null);

  // Visitor preview toggle
  const [showVisitorPreview, setShowVisitorPreview] = useState(false);

  // Confirmation dialogs
  const [confirmDeleteGallery, setConfirmDeleteGallery] = useState<CmsGallery | null>(null);
  const [confirmDeleteImg, setConfirmDeleteImg] = useState<CmsGalleryImage | null>(null);

  // Keep selected gallery valid if galleries change
  useEffect(() => {
    if (!cms.galleries.some((g) => g.id === selectedGalleryId)) {
      setSelectedGalleryId(cms.galleries[0]?.id ?? '');
    }
  }, [cms.galleries, selectedGalleryId]);

  // Revoke any remaining preview object URLs on unmount
  useEffect(() => {
    return () => {
      stagedRef.current.forEach((s) => {
        try {
          URL.revokeObjectURL(s.previewUrl);
        } catch {
          // Ignore
        }
      });
    };
  }, []);

  const filteredGalleries = useMemo(() => {
    const q = gallerySearch.trim().toLowerCase();
    if (!q) return cms.galleries;
    return cms.galleries.filter(
      (g) =>
        g.name.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
    );
  }, [cms.galleries, gallerySearch]);

  const activeGallery = useMemo(
    () => cms.galleries.find((g) => g.id === selectedGalleryId) ?? null,
    [cms.galleries, selectedGalleryId]
  );

  const stageFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const errors: string[] = [];
    const remainingSlots = Math.max(0, MAX_BULK_IMAGE_COUNT - stagedUploads.length);
    if (incoming.length > remainingSlots) {
      errors.push(
        `You can stage up to ${MAX_BULK_IMAGE_COUNT} images per upload batch. Extra files were skipped.`
      );
    }

    const accepted: StagedUpload[] = [];
    for (const file of incoming.slice(0, remainingSlots)) {
      const err = validateImageFile(file);
      if (err) {
        errors.push(err);
        continue;
      }
      const title = fileNameToTitle(file.name) || 'Shop photo';
      accepted.push({
        tempId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title,
        caption: title,
        alt: title,
      });
    }

    setUploadErrors(errors);
    if (accepted.length > 0) {
      setStagedUploads((prev) => [...prev, ...accepted]);
    }
  };

  const removeStagedItem = (tempId: string) => {
    setStagedUploads((prev) => {
      const target = prev.find((s) => s.tempId === tempId);
      if (target) {
        try {
          URL.revokeObjectURL(target.previewUrl);
        } catch {
          // Ignore
        }
      }
      return prev.filter((s) => s.tempId !== tempId);
    });
  };

  const clearStagedUploads = () => {
    stagedUploads.forEach((s) => {
      try {
        URL.revokeObjectURL(s.previewUrl);
      } catch {
        // Ignore
      }
    });
    setStagedUploads([]);
    setUploadErrors([]);
  };

  const handleSaveBatchToGallery = async () => {
    if (!activeGallery || stagedUploads.length === 0) return;
    setSavingBatch(true);
    setSaveProgress({ done: 0, total: stagedUploads.length });
    setUploadErrors([]);

    const uploadedItems: Array<Omit<CmsGalleryImage, 'id' | 'createdAt'>> = [];
    const errors: string[] = [];

    for (let i = 0; i < stagedUploads.length; i += 1) {
      const item = stagedUploads[i];
      try {
        const uri = await uploadMediaFile(item.file);
        uploadedItems.push({
          src: uri,
          title: item.title.trim() || fileNameToTitle(item.file.name) || 'Shop photo',
          caption: item.caption.trim() || item.title.trim() || activeGallery.name,
          alt: item.alt.trim() || item.title.trim() || `${activeGallery.name} photo`,
          source: 'admin-upload',
        });
      } catch (err) {
        errors.push(
          `Failed to save "${item.file.name}": ${err instanceof Error ? err.message : 'storage error'}`
        );
      }
      setSaveProgress({ done: i + 1, total: stagedUploads.length });
    }

    if (uploadedItems.length > 0) {
      addImagesToGallery(activeGallery.id, uploadedItems);
    }

    clearStagedUploads();
    if (errors.length > 0) {
      setUploadErrors(errors);
    }
    setSavingBatch(false);
  };

  const openCreateGalleryModal = () => {
    setGalleryModalMode('create');
    setGalleryNameInput('');
    setGalleryDescInput('');
  };

  const openEditGalleryModal = (gallery: CmsGallery) => {
    setGalleryModalMode('edit');
    setGalleryNameInput(gallery.name);
    setGalleryDescInput(gallery.description);
  };

  const handleSubmitGalleryModal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryNameInput.trim()) return;
    if (galleryModalMode === 'create') {
      const created = createGallery(galleryNameInput, galleryDescInput);
      setSelectedGalleryId(created.id);
    } else if (galleryModalMode === 'edit' && activeGallery) {
      updateGalleryMeta(activeGallery.id, galleryNameInput, galleryDescInput);
    }
    setGalleryModalMode(null);
  };

  const startEditingImage = (img: CmsGalleryImage) => {
    setEditingImageId(img.id);
    setImgDraft({
      title: img.title,
      caption: img.caption,
      alt: img.alt,
    });
  };

  const saveImageEdits = () => {
    if (!activeGallery || !editingImageId) return;
    updateGalleryImage(activeGallery.id, editingImageId, {
      title: imgDraft.title.trim() || 'Untitled photo',
      caption: imgDraft.caption.trim(),
      alt: imgDraft.alt.trim() || imgDraft.title.trim(),
    });
    setEditingImageId(null);
  };

  const moveImageByOffset = (imageId: string, offset: -1 | 1) => {
    if (!activeGallery) return;
    const ids = activeGallery.images.map((i) => i.id);
    const idx = ids.indexOf(imageId);
    const nextIdx = idx + offset;
    if (idx < 0 || nextIdx < 0 || nextIdx >= ids.length) return;
    const copy = [...ids];
    const [moved] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, moved);
    reorderGalleryImages(activeGallery.id, copy);
    notify('Image order updated.', 'info');
  };

  const handleDropReorder = (targetImageId: string) => {
    if (!activeGallery || !draggedImageId || draggedImageId === targetImageId) {
      setDraggedImageId(null);
      return;
    }
    const ids = activeGallery.images.map((i) => i.id);
    const fromIdx = ids.indexOf(draggedImageId);
    const toIdx = ids.indexOf(targetImageId);
    if (fromIdx < 0 || toIdx < 0) return;
    const copy = [...ids];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    reorderGalleryImages(activeGallery.id, copy);
    setDraggedImageId(null);
    notify('Image order updated.', 'info');
  };

  const visitorPreviewItems: GalleryItem[] = useMemo(() => {
    if (!activeGallery) return [];
    return activeGallery.images.map((img) => ({
      id: img.id,
      url: img.src,
      thumbnailUrl: img.src,
      alt: img.alt || img.title,
      title: img.title,
      caption: img.caption || img.title,
      category: activeGallery.name,
      aspect: 'landscape',
      source: img.source,
      licenseStatus:
        img.source === 'admin-upload'
          ? 'Uploaded shop photography'
          : 'Illustrative demonstration photo',
      objectPosition: img.objectPosition,
    }));
  }, [activeGallery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Gallery Management
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Create photo collections, bulk-upload multiple images, drag to reorder, edit captions, and preview live.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateGalleryModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2.5 text-sm font-semibold cursor-pointer min-h-[42px] shrink-0"
        >
          <FolderPlus className="w-4 h-4" aria-hidden="true" />
          <span>New Gallery</span>
        </button>
      </div>

      {/* Main Split: Left Gallery List, Right Active Gallery Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Galleries List + Search */}
        <aside className="lg:col-span-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={gallerySearch}
              onChange={(e) => setGallerySearch(e.target.value)}
              placeholder="Search galleries..."
              aria-label="Search galleries"
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] pl-9 pr-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
            />
          </div>

          {filteredGalleries.length === 0 ? (
            <p className="text-sm text-[var(--text-muted)] py-6 text-center">
              No galleries match &ldquo;{gallerySearch}&rdquo;.
            </p>
          ) : (
            <ul className="space-y-2">
              {filteredGalleries.map((gal) => {
                const selected = gal.id === selectedGalleryId;
                const coverImg =
                  gal.images.find((i) => i.id === gal.coverImageId) ?? gal.images[0];
                return (
                  <li key={gal.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGalleryId(gal.id);
                        setShowVisitorPreview(false);
                        setEditingImageId(null);
                      }}
                      className={`w-full flex items-center gap-3 rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="h-12 w-14 rounded-md overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0">
                        {coverImg ? (
                          <SafeImage
                            src={coverImg.src}
                            alt={coverImg.alt}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div className="h-full w-full flex items-center justify-center text-[var(--text-muted)]">
                            <ImagePlus className="w-4 h-4" aria-hidden="true" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[var(--text-primary)] truncate">
                          {gal.name}
                        </p>
                        <p className="text-xs text-[var(--text-muted)] tabular-nums">
                          {gal.images.length} {gal.images.length === 1 ? 'image' : 'images'}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>

        {/* Right Workspace: Selected Gallery Details, Bulk Upload & Images */}
        <div className="lg:col-span-8 space-y-6">
          {!activeGallery ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
              <p className="font-display text-lg font-semibold text-[var(--text-primary)]">
                No Gallery Selected
              </p>
              <p className="text-sm text-[var(--text-secondary)]">
                Create a new gallery or select an existing gallery from the left list to manage images.
              </p>
            </div>
          ) : (
            <>
              {/* Active Gallery Header Bar */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {activeGallery.name}
                  </h2>
                  {activeGallery.description && (
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {activeGallery.description}
                    </p>
                  )}
                  <p className="text-xs text-[var(--text-muted)] tabular-nums pt-0.5">
                    {activeGallery.images.length}{' '}
                    {activeGallery.images.length === 1 ? 'photograph' : 'photographs'} in this collection
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setShowVisitorPreview((v) => !v)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer min-h-[38px] ${
                      showVisitorPreview
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showVisitorPreview ? 'Back to Editor' : 'Visitor Preview'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditGalleryModal(activeGallery)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer min-h-[38px]"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit Info</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteGallery(activeGallery)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer min-h-[38px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>

              {showVisitorPreview ? (
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-medium text-[var(--accent)]">
                      Live Visitor Preview — Click any photo to test the full-screen lightbox
                    </p>
                  </div>
                  <GalleryGrid items={visitorPreviewItems} compact />
                </div>
              ) : (
                <>
                  {/* Bulk Multi-Image Upload Dropzone */}
                  <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          Bulk Upload Images
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Select or drag &amp; drop up to {MAX_BULK_IMAGE_COUNT} images (JPEG, PNG, WebP, GIF · max {formatBytes(MAX_IMAGE_SIZE_BYTES)} each).
                        </p>
                      </div>
                    </div>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDraggingOverDropzone(true);
                      }}
                      onDragLeave={() => setIsDraggingOverDropzone(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDraggingOverDropzone(false);
                        stageFiles(e.dataTransfer.files);
                      }}
                      className={`rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                        isDraggingOverDropzone
                          ? 'border-[var(--accent)] bg-[var(--accent-soft)]/50'
                          : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                      }`}
                    >
                      <Upload
                        className="w-7 h-7 text-[var(--accent)] mx-auto mb-2.5"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        Drag and drop multiple photos here
                      </p>
                      <p className="text-xs text-[var(--text-muted)] mt-1 mb-3">
                        Photos are stored locally in IndexedDB and previewed before saving.
                      </p>
                      <label className="inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] transition-colors px-4 py-2 text-xs sm:text-sm font-semibold cursor-pointer min-h-[40px]">
                        <ImagePlus className="w-4 h-4" aria-hidden="true" />
                        <span>Choose Multiple Images</span>
                        <input
                          type="file"
                          multiple
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={(e) => {
                            if (e.target.files) stageFiles(e.target.files);
                            e.target.value = '';
                          }}
                          className="sr-only"
                        />
                      </label>
                    </div>

                    {uploadErrors.length > 0 && (
                      <div
                        role="alert"
                        className="rounded-lg border border-red-500/30 bg-red-500/10 p-3.5 space-y-1 text-xs text-red-700 dark:text-red-300"
                      >
                        {uploadErrors.map((err, i) => (
                          <p key={i}>{err}</p>
                        ))}
                      </div>
                    )}

                    {/* Staged Previews before Saving */}
                    {stagedUploads.length > 0 && (
                      <div className="space-y-4 pt-2 border-t border-[var(--border-subtle)]">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <p className="text-xs font-semibold text-[var(--text-primary)] tabular-nums">
                            Ready to Upload ({stagedUploads.length}{' '}
                            {stagedUploads.length === 1 ? 'image' : 'images'})
                          </p>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              disabled={savingBatch}
                              onClick={clearStagedUploads}
                              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] cursor-pointer disabled:opacity-50"
                            >
                              Cancel Batch
                            </button>
                            <button
                              type="button"
                              disabled={savingBatch}
                              onClick={handleSaveBatchToGallery}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] px-4 py-1.5 text-xs font-semibold cursor-pointer disabled:opacity-50"
                            >
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {savingBatch
                                  ? `Saving ${saveProgress.done}/${saveProgress.total}...`
                                  : `Save ${stagedUploads.length} to Gallery`}
                              </span>
                            </button>
                          </div>
                        </div>

                        {savingBatch && saveProgress.total > 0 && (
                          <div className="w-full h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                            <div
                              className="h-full bg-[var(--accent)] transition-all duration-200"
                              style={{
                                width: `${Math.round((saveProgress.done / saveProgress.total) * 100)}%`,
                              }}
                            />
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {stagedUploads.map((item) => (
                            <div
                              key={item.tempId}
                              className="flex gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 items-start"
                            >
                              <img
                                src={item.previewUrl}
                                alt={item.alt}
                                className="h-16 w-20 rounded-md object-cover shrink-0 bg-[var(--bg-elevated)]"
                              />
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <input
                                  type="text"
                                  value={item.title}
                                  aria-label="Staged image title"
                                  onChange={(e) =>
                                    setStagedUploads((prev) =>
                                      prev.map((s) =>
                                        s.tempId === item.tempId
                                          ? {
                                              ...s,
                                              title: e.target.value,
                                              caption: e.target.value,
                                              alt: e.target.value,
                                            }
                                          : s
                                      )
                                    )
                                  }
                                  className="w-full rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-xs text-[var(--text-primary)]"
                                />
                                <p className="text-[11px] text-[var(--text-muted)] tabular-nums truncate">
                                  {item.file.name} · {formatBytes(item.file.size)}
                                </p>
                              </div>
                              <button
                                type="button"
                                disabled={savingBatch}
                                onClick={() => removeStagedItem(item.tempId)}
                                aria-label={`Remove ${item.file.name} from upload batch`}
                                className="p-1 rounded text-[var(--text-muted)] hover:text-red-600 cursor-pointer"
                              >
                                <X className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </section>

                  {/* Images Grid with Drag-and-Drop Reorder, Cover Select & Metadata Edit */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        Gallery Photos (Drag cards or use arrows to reorder)
                      </h3>
                    </div>

                    {activeGallery.images.length === 0 ? (
                      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-1.5">
                        <p className="text-sm font-medium text-[var(--text-primary)]">
                          This gallery has no photos yet
                        </p>
                        <p className="text-xs text-[var(--text-secondary)]">
                          Use the bulk upload dropzone above to add shop photographs.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {activeGallery.images.map((img, idx) => {
                          const isCover = activeGallery.coverImageId === img.id;
                          const isEditing = editingImageId === img.id;
                          return (
                            <div
                              key={img.id}
                              draggable={!isEditing}
                              onDragStart={() => setDraggedImageId(img.id)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => handleDropReorder(img.id)}
                              onDragEnd={() => setDraggedImageId(null)}
                              className={`rounded-xl border bg-[var(--bg-surface)] overflow-hidden flex flex-col transition-colors ${
                                draggedImageId === img.id
                                  ? 'opacity-50 border-[var(--accent)]'
                                  : isCover
                                    ? 'border-[var(--accent)]'
                                    : 'border-[var(--border-subtle)]'
                              }`}
                            >
                              <div className="relative aspect-[4/3] w-full bg-[var(--bg-elevated)] overflow-hidden">
                                <SafeImage
                                  src={img.src}
                                  alt={img.alt}
                                  objectPosition={img.objectPosition}
                                  className="h-full w-full object-cover"
                                />
                                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                                  <span
                                    title="Drag to reorder"
                                    className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-black/60 text-white cursor-grab"
                                  >
                                    <GripVertical className="w-4 h-4" aria-hidden="true" />
                                  </span>
                                  {isCover && (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-2 py-1 text-[11px] font-semibold text-[var(--accent-contrast)]">
                                      <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                                      Cover
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="p-3.5 space-y-3 flex-1 flex flex-col justify-between">
                                {isEditing ? (
                                  <div className="space-y-2">
                                    <label className="block space-y-1">
                                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                        Title
                                      </span>
                                      <input
                                        type="text"
                                        value={imgDraft.title}
                                        onChange={(e) =>
                                          setImgDraft({ ...imgDraft, title: e.target.value })
                                        }
                                        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                                      />
                                    </label>
                                    <label className="block space-y-1">
                                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                        Caption
                                      </span>
                                      <textarea
                                        rows={2}
                                        value={imgDraft.caption}
                                        onChange={(e) =>
                                          setImgDraft({ ...imgDraft, caption: e.target.value })
                                        }
                                        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                                      />
                                    </label>
                                    <label className="block space-y-1">
                                      <span className="text-[11px] font-medium text-[var(--text-muted)]">
                                        Alt Text (Accessibility)
                                      </span>
                                      <input
                                        type="text"
                                        value={imgDraft.alt}
                                        onChange={(e) =>
                                          setImgDraft({ ...imgDraft, alt: e.target.value })
                                        }
                                        className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
                                      />
                                    </label>
                                    <div className="flex items-center justify-end gap-2 pt-1">
                                      <button
                                        type="button"
                                        onClick={() => setEditingImageId(null)}
                                        className="rounded-md border border-[var(--border-subtle)] px-2.5 py-1 text-xs text-[var(--text-secondary)] cursor-pointer"
                                      >
                                        Cancel
                                      </button>
                                      <button
                                        type="button"
                                        onClick={saveImageEdits}
                                        className="rounded-md bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[var(--accent-contrast)] cursor-pointer"
                                      >
                                        Save
                                      </button>
                                    </div>
                                  </div>
                                ) : (
                                  <>
                                    <div className="space-y-1">
                                      <p className="text-sm font-semibold text-[var(--text-primary)] line-clamp-1">
                                        {img.title}
                                      </p>
                                      <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                                        {img.caption}
                                      </p>
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          disabled={idx === 0}
                                          onClick={() => moveImageByOffset(img.id, -1)}
                                          aria-label="Move image earlier"
                                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                                        >
                                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                        <button
                                          type="button"
                                          disabled={idx === activeGallery.images.length - 1}
                                          onClick={() => moveImageByOffset(img.id, 1)}
                                          aria-label="Move image later"
                                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
                                        >
                                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                      </div>

                                      <div className="flex items-center gap-1.5">
                                        {!isCover && (
                                          <button
                                            type="button"
                                            onClick={() =>
                                              setGalleryCoverImage(activeGallery.id, img.id)
                                            }
                                            className="rounded border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                                          >
                                            Set Cover
                                          </button>
                                        )}
                                        <button
                                          type="button"
                                          onClick={() => startEditingImage(img)}
                                          aria-label={`Edit details for ${img.title}`}
                                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent)] cursor-pointer"
                                        >
                                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                        <button
                                          type="button"
                                          onClick={() => setConfirmDeleteImg(img)}
                                          aria-label={`Delete ${img.title}`}
                                          className="inline-flex h-7 w-7 items-center justify-center rounded border border-[var(--border-subtle)] text-red-600 dark:text-red-400 hover:bg-red-500/10 cursor-pointer"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                        </button>
                                      </div>
                                    </div>
                                  </>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </section>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Create / Edit Gallery Modal */}
      {galleryModalMode && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryModalMode === 'create' ? 'Create gallery' : 'Edit gallery'}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
            onClick={() => setGalleryModalMode(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleSubmitGalleryModal}
            className="relative z-10 w-full max-w-md rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-2xl space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
              {galleryModalMode === 'create' ? 'Create New Gallery' : 'Edit Gallery Details'}
            </h2>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Gallery Name *
              </span>
              <input
                type="text"
                required
                autoFocus
                value={galleryNameInput}
                onChange={(e) => setGalleryNameInput(e.target.value)}
                placeholder="e.g. Seasonal Specials"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Description
              </span>
              <textarea
                rows={3}
                value={galleryDescInput}
                onChange={(e) => setGalleryDescInput(e.target.value)}
                placeholder="Describe what visitors will see in this gallery..."
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
              />
            </label>
            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setGalleryModalMode(null)}
                className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                {galleryModalMode === 'create' ? 'Create Gallery' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Gallery Confirmation */}
      <ConfirmDialog
        open={Boolean(confirmDeleteGallery)}
        title={`Delete "${confirmDeleteGallery?.name}"?`}
        description={`This removes the gallery and all ${confirmDeleteGallery?.images.length ?? 0} images inside it from the website. Uploaded photos in this gallery will also be removed from browser storage.`}
        confirmLabel="Delete Gallery"
        destructive
        onCancel={() => setConfirmDeleteGallery(null)}
        onConfirm={() => {
          if (confirmDeleteGallery) {
            void deleteGallery(confirmDeleteGallery.id);
          }
          setConfirmDeleteGallery(null);
        }}
      />

      {/* Delete Image Confirmation */}
      <ConfirmDialog
        open={Boolean(confirmDeleteImg)}
        title="Delete photo from gallery?"
        description={`"${confirmDeleteImg?.title}" will be permanently removed from this gallery.`}
        confirmLabel="Delete Photo"
        destructive
        onCancel={() => setConfirmDeleteImg(null)}
        onConfirm={() => {
          if (activeGallery && confirmDeleteImg) {
            void deleteGalleryImage(activeGallery.id, confirmDeleteImg.id);
          }
          setConfirmDeleteImg(null);
        }}
      />
    </div>
  );
}
