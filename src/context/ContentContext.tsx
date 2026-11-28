import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { MenuItem } from '../data/menuData';
import type {
  AccentPresetId,
  CmsBackupEnvelope,
  CmsContactInfo,
  CmsGallery,
  CmsGalleryImage,
  CmsHomepageContent,
  CmsNavigationConfig,
  CmsSiteSettings,
  CmsSocialMediaItem,
  CmsState,
} from '../types/cms';
import {
  ACCENT_PRESETS,
  buildBackupEnvelope,
  clearCmsStateStorage,
  createDefaultCmsState,
  loadCmsState,
  restoreBackupMedia,
  saveCmsState,
} from '../services/cmsStorage';
import {
  clearAllMediaRecords,
  deleteMediaRecord,
  extractIdbId,
  getMediaRecord,
  isIdbUri,
  makeIdbUri,
  putMediaBlob,
} from '../services/mediaDb';
import { useTheme } from './ThemeContext';

const DEMO_ADMIN_SESSION_KEY = 'cbb-demo-admin-unlocked';

export interface CmsToast {
  id: string;
  tone: 'success' | 'error' | 'info';
  message: string;
}

interface ContentContextValue {
  cms: CmsState;
  adminUnlocked: boolean;
  unlockDemoAdmin: () => void;
  lockDemoAdmin: () => void;
  previewReturnBarVisible: boolean;
  setPreviewReturnBarVisible: (visible: boolean) => void;
  toasts: CmsToast[];
  notify: (message: string, tone?: CmsToast['tone']) => void;
  dismissToast: (id: string) => void;

  // Media helpers (IndexedDB + managed blob URLs)
  uploadMediaFile: (file: File) => Promise<string>;
  removeMediaUri: (uri?: string) => Promise<void>;
  getResolvedMediaUrl: (src?: string) => string;
  registerMediaResolution: (src?: string) => void;

  // Section update actions
  updateSettings: (next: CmsSiteSettings) => void;
  updateHomepage: (next: CmsHomepageContent) => void;
  updateContact: (next: CmsContactInfo) => void;
  updateNavigation: (next: CmsNavigationConfig) => void;
  updateMenuItems: (next: MenuItem[]) => void;
  updateMenuItem: (id: string, patch: Partial<MenuItem>) => void;
  setAccentPreset: (preset: AccentPresetId) => void;

  // Gallery CRUD
  createGallery: (name: string, description: string) => CmsGallery;
  updateGalleryMeta: (galleryId: string, name: string, description: string) => void;
  deleteGallery: (galleryId: string) => Promise<void>;
  addImagesToGallery: (
    galleryId: string,
    newImages: Array<Omit<CmsGalleryImage, 'id' | 'createdAt'>>
  ) => void;
  updateGalleryImage: (
    galleryId: string,
    imageId: string,
    patch: Partial<Pick<CmsGalleryImage, 'title' | 'caption' | 'alt'>>
  ) => void;
  deleteGalleryImage: (galleryId: string, imageId: string) => Promise<void>;
  reorderGalleryImages: (galleryId: string, orderedImageIds: string[]) => void;
  setGalleryCoverImage: (galleryId: string, imageId: string) => void;

  // Social & Videos CRUD
  addSocialMediaItem: (item: Omit<CmsSocialMediaItem, 'id' | 'createdAt'>) => CmsSocialMediaItem;
  updateSocialMediaItem: (id: string, patch: Partial<CmsSocialMediaItem>) => void;
  deleteSocialMediaItem: (id: string) => Promise<void>;
  reorderSocialMediaItems: (orderedIds: string[]) => void;

  // Export / Import / Reset
  exportBackup: (includeImages: boolean) => Promise<CmsBackupEnvelope>;
  importBackup: (envelope: CmsBackupEnvelope) => Promise<{ restoredMedia: number }>;
  resetToDemoDefaults: () => Promise<void>;
}

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

function makeId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function readInitialAdminUnlocked(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(DEMO_ADMIN_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme();
  const [cms, setCms] = useState<CmsState>(loadCmsState);
  const [adminUnlocked, setAdminUnlocked] = useState<boolean>(readInitialAdminUnlocked);
  const [previewReturnBarVisible, setPreviewReturnBarVisible] = useState<boolean>(false);
  const [toasts, setToasts] = useState<CmsToast[]>([]);

  // Managed blob URL cache for `idb://<id>` assets
  const [mediaUrlMap, setMediaUrlMap] = useState<Record<string, string>>({});
  const mediaUrlMapRef = useRef<Record<string, string>>({});
  const pendingLoadsRef = useRef<Set<string>>(new Set());

  const notify = useCallback((message: string, tone: CmsToast['tone'] = 'success') => {
    const id = makeId('toast');
    setToasts((prev) => [...prev.slice(-3), { id, tone, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Persist CMS state to localStorage on every change
  const commitState = useCallback(
    (updater: (prev: CmsState) => CmsState) => {
      setCms((prev) => {
        const next: CmsState = {
          ...updater(prev),
          lastUpdated: new Date().toISOString(),
        };
        const result = saveCmsState(next);
        if (!result.ok && result.error) {
          notify(result.error, 'error');
        }
        return next;
      });
    },
    [notify]
  );

  // Apply selected accent preset CSS custom properties to document root
  useEffect(() => {
    const preset =
      ACCENT_PRESETS.find((p) => p.id === cms.appearance.accentPreset) ?? ACCENT_PRESETS[0];
    const palette = theme === 'dark' ? preset.dark : preset.light;
    const root = document.documentElement;
    root.style.setProperty('--accent', palette.accent);
    root.style.setProperty('--accent-hover', palette.accentHover);
    root.style.setProperty('--accent-soft', palette.accentSoft);
    root.style.setProperty('--accent-contrast', palette.accentContrast);
  }, [cms.appearance.accentPreset, theme]);

  // Revoke all managed blob URLs on unmount
  useEffect(() => {
    return () => {
      Object.values(mediaUrlMapRef.current).forEach((blobUrl) => {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // Ignore
        }
      });
    };
  }, []);

  const registerMediaResolution = useCallback((src?: string) => {
    if (!isIdbUri(src)) return;
    if (mediaUrlMapRef.current[src] || pendingLoadsRef.current.has(src)) return;

    pendingLoadsRef.current.add(src);
    const id = extractIdbId(src);
    void getMediaRecord(id)
      .then((rec) => {
        pendingLoadsRef.current.delete(src);
        if (!rec?.blob) return;
        const objectUrl = URL.createObjectURL(rec.blob);
        mediaUrlMapRef.current = { ...mediaUrlMapRef.current, [src]: objectUrl };
        setMediaUrlMap((prev) => ({ ...prev, [src]: objectUrl }));
      })
      .catch(() => {
        pendingLoadsRef.current.delete(src);
      });
  }, []);

  const getResolvedMediaUrl = useCallback(
    (src?: string): string => {
      if (!src) return '';
      if (!isIdbUri(src)) return src;
      return mediaUrlMap[src] || '';
    },
    [mediaUrlMap]
  );

  const uploadMediaFile = useCallback(async (file: File): Promise<string> => {
    const record = await putMediaBlob(file, {
      name: file.name,
      mimeType: file.type,
    });
    const uri = makeIdbUri(record.id);
    const objectUrl = URL.createObjectURL(record.blob);
    mediaUrlMapRef.current = { ...mediaUrlMapRef.current, [uri]: objectUrl };
    setMediaUrlMap((prev) => ({ ...prev, [uri]: objectUrl }));
    return uri;
  }, []);

  const removeMediaUri = useCallback(async (uri?: string): Promise<void> => {
    if (!isIdbUri(uri)) return;
    const id = extractIdbId(uri);
    await deleteMediaRecord(id);
    const existingUrl = mediaUrlMapRef.current[uri];
    if (existingUrl) {
      try {
        URL.revokeObjectURL(existingUrl);
      } catch {
        // Ignore
      }
      const next = { ...mediaUrlMapRef.current };
      delete next[uri];
      mediaUrlMapRef.current = next;
      setMediaUrlMap(next);
    }
  }, []);

  const unlockDemoAdmin = useCallback(() => {
    setAdminUnlocked(true);
    try {
      window.sessionStorage.setItem(DEMO_ADMIN_SESSION_KEY, 'true');
    } catch {
      // Ignore
    }
  }, []);

  const lockDemoAdmin = useCallback(() => {
    setAdminUnlocked(false);
    setPreviewReturnBarVisible(false);
    try {
      window.sessionStorage.removeItem(DEMO_ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  }, []);

  // Section updates
  const updateSettings = useCallback(
    (next: CmsSiteSettings) => {
      commitState((prev) => ({ ...prev, settings: next }));
      notify('Website settings saved.');
    },
    [commitState, notify]
  );

  const updateHomepage = useCallback(
    (next: CmsHomepageContent) => {
      commitState((prev) => ({ ...prev, homepage: next }));
      notify('Homepage content updated.');
    },
    [commitState, notify]
  );

  const updateContact = useCallback(
    (next: CmsContactInfo) => {
      commitState((prev) => ({ ...prev, contact: next }));
      notify('Contact details & opening hours updated across the site.');
    },
    [commitState, notify]
  );

  const updateNavigation = useCallback(
    (next: CmsNavigationConfig) => {
      commitState((prev) => ({ ...prev, navigation: next }));
      notify('Navigation menus updated.');
    },
    [commitState, notify]
  );

  const updateMenuItems = useCallback(
    (next: MenuItem[]) => {
      commitState((prev) => ({ ...prev, menuItems: next }));
      notify('Menu items updated.');
    },
    [commitState, notify]
  );

  const updateMenuItem = useCallback(
    (id: string, patch: Partial<MenuItem>) => {
      commitState((prev) => ({
        ...prev,
        menuItems: prev.menuItems.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      }));
    },
    [commitState]
  );

  const setAccentPreset = useCallback(
    (preset: AccentPresetId) => {
      commitState((prev) => ({
        ...prev,
        appearance: { ...prev.appearance, accentPreset: preset },
      }));
      notify('Brand accent theme updated.');
    },
    [commitState, notify]
  );

  // Gallery CRUD
  const createGallery = useCallback(
    (name: string, description: string): CmsGallery => {
      const now = new Date().toISOString();
      const gallery: CmsGallery = {
        id: makeId('gal'),
        name: name.trim(),
        description: description.trim(),
        coverImageId: null,
        images: [],
        createdAt: now,
        updatedAt: now,
      };
      commitState((prev) => ({ ...prev, galleries: [gallery, ...prev.galleries] }));
      notify(`Created gallery "${gallery.name}".`);
      return gallery;
    },
    [commitState, notify]
  );

  const updateGalleryMeta = useCallback(
    (galleryId: string, name: string, description: string) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) =>
          g.id === galleryId
            ? { ...g, name: name.trim(), description: description.trim(), updatedAt: now }
            : g
        ),
      }));
      notify('Gallery details saved.');
    },
    [commitState, notify]
  );

  const deleteGallery = useCallback(
    async (galleryId: string) => {
      const target = cms.galleries.find((g) => g.id === galleryId);
      if (target) {
        await Promise.all(target.images.map((img) => removeMediaUri(img.src)));
      }
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.filter((g) => g.id !== galleryId),
      }));
      notify(`Deleted gallery${target ? ` "${target.name}"` : ''}.`, 'info');
    },
    [cms.galleries, commitState, notify, removeMediaUri]
  );

  const addImagesToGallery = useCallback(
    (galleryId: string, newImages: Array<Omit<CmsGalleryImage, 'id' | 'createdAt'>>) => {
      if (newImages.length === 0) return;
      const now = new Date().toISOString();
      const stamped: CmsGalleryImage[] = newImages.map((img) => ({
        ...img,
        id: makeId('img'),
        createdAt: now,
      }));
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) => {
          if (g.id !== galleryId) return g;
          const nextImages = [...stamped, ...g.images];
          return {
            ...g,
            images: nextImages,
            coverImageId: g.coverImageId ?? nextImages[0]?.id ?? null,
            updatedAt: now,
          };
        }),
      }));
      notify(
        `Added ${stamped.length} ${stamped.length === 1 ? 'image' : 'images'} to gallery.`
      );
    },
    [commitState, notify]
  );

  const updateGalleryImage = useCallback(
    (
      galleryId: string,
      imageId: string,
      patch: Partial<Pick<CmsGalleryImage, 'title' | 'caption' | 'alt'>>
    ) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) =>
          g.id === galleryId
            ? {
                ...g,
                updatedAt: now,
                images: g.images.map((img) => (img.id === imageId ? { ...img, ...patch } : img)),
              }
            : g
        ),
      }));
      notify('Image details updated.');
    },
    [commitState, notify]
  );

  const deleteGalleryImage = useCallback(
    async (galleryId: string, imageId: string) => {
      const targetGal = cms.galleries.find((g) => g.id === galleryId);
      const targetImg = targetGal?.images.find((i) => i.id === imageId);
      if (targetImg) {
        await removeMediaUri(targetImg.src);
      }
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) => {
          if (g.id !== galleryId) return g;
          const remaining = g.images.filter((i) => i.id !== imageId);
          return {
            ...g,
            images: remaining,
            coverImageId: g.coverImageId === imageId ? (remaining[0]?.id ?? null) : g.coverImageId,
            updatedAt: now,
          };
        }),
      }));
      notify('Image removed from gallery.', 'info');
    },
    [cms.galleries, commitState, notify, removeMediaUri]
  );

  const reorderGalleryImages = useCallback(
    (galleryId: string, orderedImageIds: string[]) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) => {
          if (g.id !== galleryId) return g;
          const byId = new Map(g.images.map((img) => [img.id, img]));
          const reordered = orderedImageIds
            .map((id) => byId.get(id))
            .filter((img): img is CmsGalleryImage => Boolean(img));
          // Append any remaining items defensively
          for (const img of g.images) {
            if (!orderedImageIds.includes(img.id)) reordered.push(img);
          }
          return { ...g, images: reordered, updatedAt: now };
        }),
      }));
    },
    [commitState]
  );

  const setGalleryCoverImage = useCallback(
    (galleryId: string, imageId: string) => {
      const now = new Date().toISOString();
      commitState((prev) => ({
        ...prev,
        galleries: prev.galleries.map((g) =>
          g.id === galleryId ? { ...g, coverImageId: imageId, updatedAt: now } : g
        ),
      }));
      notify('Gallery cover image updated.');
    },
    [commitState, notify]
  );

  // Social Media & Videos CRUD
  const addSocialMediaItem = useCallback(
    (item: Omit<CmsSocialMediaItem, 'id' | 'createdAt'>): CmsSocialMediaItem => {
      const created: CmsSocialMediaItem = {
        ...item,
        id: makeId('social'),
        createdAt: new Date().toISOString(),
      };
      commitState((prev) => ({
        ...prev,
        socialMediaItems: [created, ...prev.socialMediaItems],
      }));
      notify(`Added "${created.title}" to Social Media & Videos.`);
      return created;
    },
    [commitState, notify]
  );

  const updateSocialMediaItem = useCallback(
    (id: string, patch: Partial<CmsSocialMediaItem>) => {
      commitState((prev) => ({
        ...prev,
        socialMediaItems: prev.socialMediaItems.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }));
    },
    [commitState]
  );

  const deleteSocialMediaItem = useCallback(
    async (id: string) => {
      const target = cms.socialMediaItems.find((s) => s.id === id);
      if (target) {
        await removeMediaUri(target.thumbnailSrc);
        await removeMediaUri(target.videoSrc);
      }
      commitState((prev) => ({
        ...prev,
        socialMediaItems: prev.socialMediaItems.filter((s) => s.id !== id),
      }));
      notify('Media item deleted.', 'info');
    },
    [cms.socialMediaItems, commitState, notify, removeMediaUri]
  );

  const reorderSocialMediaItems = useCallback(
    (orderedIds: string[]) => {
      commitState((prev) => {
        const byId = new Map(prev.socialMediaItems.map((s) => [s.id, s]));
        const reordered = orderedIds
          .map((id) => byId.get(id))
          .filter((item): item is CmsSocialMediaItem => Boolean(item));
        for (const item of prev.socialMediaItems) {
          if (!orderedIds.includes(item.id)) reordered.push(item);
        }
        return { ...prev, socialMediaItems: reordered };
      });
    },
    [commitState]
  );

  // Export / Import / Reset
  const exportBackup = useCallback(
    async (includeImages: boolean) => {
      return buildBackupEnvelope(cms, includeImages);
    },
    [cms]
  );

  const importBackup = useCallback(
    async (envelope: CmsBackupEnvelope) => {
      const restoredMedia = await restoreBackupMedia(envelope.media);
      // Clear cached blob URLs so newly imported IDB entries resolve fresh
      Object.values(mediaUrlMapRef.current).forEach((blobUrl) => {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // Ignore
        }
      });
      mediaUrlMapRef.current = {};
      setMediaUrlMap({});
      commitState(() => envelope.state);
      notify(
        restoredMedia > 0
          ? `Backup imported (${restoredMedia} uploaded ${restoredMedia === 1 ? 'image' : 'images'} restored).`
          : 'Configuration backup imported successfully.'
      );
      return { restoredMedia };
    },
    [commitState, notify]
  );

  const resetToDemoDefaults = useCallback(async () => {
    await clearAllMediaRecords();
    clearCmsStateStorage();
    Object.values(mediaUrlMapRef.current).forEach((blobUrl) => {
      try {
        URL.revokeObjectURL(blobUrl);
      } catch {
        // Ignore
      }
    });
    mediaUrlMapRef.current = {};
    setMediaUrlMap({});
    const fresh = createDefaultCmsState();
    setCms(fresh);
    notify('Website content reset to original demo defaults.', 'info');
  }, [notify]);

  const value = useMemo<ContentContextValue>(
    () => ({
      cms,
      adminUnlocked,
      unlockDemoAdmin,
      lockDemoAdmin,
      previewReturnBarVisible,
      setPreviewReturnBarVisible,
      toasts,
      notify,
      dismissToast,
      uploadMediaFile,
      removeMediaUri,
      getResolvedMediaUrl,
      registerMediaResolution,
      updateSettings,
      updateHomepage,
      updateContact,
      updateNavigation,
      updateMenuItems,
      updateMenuItem,
      setAccentPreset,
      createGallery,
      updateGalleryMeta,
      deleteGallery,
      addImagesToGallery,
      updateGalleryImage,
      deleteGalleryImage,
      reorderGalleryImages,
      setGalleryCoverImage,
      addSocialMediaItem,
      updateSocialMediaItem,
      deleteSocialMediaItem,
      reorderSocialMediaItems,
      exportBackup,
      importBackup,
      resetToDemoDefaults,
    }),
    [
      cms,
      adminUnlocked,
      unlockDemoAdmin,
      lockDemoAdmin,
      previewReturnBarVisible,
      toasts,
      notify,
      dismissToast,
      uploadMediaFile,
      removeMediaUri,
      getResolvedMediaUrl,
      registerMediaResolution,
      updateSettings,
      updateHomepage,
      updateContact,
      updateNavigation,
      updateMenuItems,
      updateMenuItem,
      setAccentPreset,
      createGallery,
      updateGalleryMeta,
      deleteGallery,
      addImagesToGallery,
      updateGalleryImage,
      deleteGalleryImage,
      reorderGalleryImages,
      setGalleryCoverImage,
      addSocialMediaItem,
      updateSocialMediaItem,
      deleteSocialMediaItem,
      reorderSocialMediaItems,
      exportBackup,
      importBackup,
      resetToDemoDefaults,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used within ContentProvider');
  }
  return ctx;
}

/**
 * Convenience hook that resolves standard URLs immediately and lazily resolves
 * IndexedDB `idb://...` URIs to managed `blob:` object URLs.
 */
export function useMediaUrl(src?: string): string {
  const { getResolvedMediaUrl, registerMediaResolution } = useContent();

  useEffect(() => {
    if (src && isIdbUri(src)) {
      registerMediaResolution(src);
    }
  }, [src, registerMediaResolution]);

  return getResolvedMediaUrl(src);
}
