import { ASSET_MANIFEST, SITE_CONFIG } from '../data/siteConfig';
import { MENU_ITEMS } from '../data/menuData';
import { INITIAL_GALLERY_ITEMS } from '../data/galleryData';
import type {
  AccentPresetId,
  CmsBackupEnvelope,
  CmsBackupMediaEntry,
  CmsGallery,
  CmsGalleryImage,
  CmsSocialMediaItem,
  CmsState,
  SocialMediaContentType,
} from '../types/cms';
import {
  blobToDataUrl,
  dataUrlToBlob,
  getAllMediaRecords,
  isIdbUri,
  putMediaBlob,
} from './mediaDb';

export const CMS_STORAGE_KEY = 'cbb-cms-state-v1';
export const CMS_SCHEMA_VERSION = 1;

export interface AccentPresetDefinition {
  id: AccentPresetId;
  label: string;
  description: string;
  light: { accent: string; accentHover: string; accentSoft: string; accentContrast: string };
  dark: { accent: string; accentHover: string; accentSoft: string; accentContrast: string };
}

export const ACCENT_PRESETS: AccentPresetDefinition[] = [
  {
    id: 'carrot-terracotta',
    label: 'Carrot Terracotta (Default)',
    description: 'Signature warm bakery terracotta matching Carrot Bakes & Boba.',
    light: {
      accent: '#c96836',
      accentHover: '#ae5325',
      accentSoft: '#f5e4d2',
      accentContrast: '#ffffff',
    },
    dark: {
      accent: '#e58957',
      accentHover: '#f09c6e',
      accentSoft: '#33261d',
      accentContrast: '#151515',
    },
  },
  {
    id: 'matcha-sage',
    label: 'Matcha Tea Leaf',
    description: 'Earthy ceremonial matcha green for tea-forward seasonal promos.',
    light: {
      accent: '#426b49',
      accentHover: '#325438',
      accentSoft: '#e4efe6',
      accentContrast: '#ffffff',
    },
    dark: {
      accent: '#7db686',
      accentHover: '#96c99e',
      accentSoft: '#203123',
      accentContrast: '#151515',
    },
  },
  {
    id: 'espresso-roast',
    label: 'Phin Espresso Roast',
    description: 'Deep roasted coffee bronze inspired by Vietnamese Cà Phê Phin.',
    light: {
      accent: '#8a5233',
      accentHover: '#6f4026',
      accentSoft: '#efe3d8',
      accentContrast: '#ffffff',
    },
    dark: {
      accent: '#d49a73',
      accentHover: '#e3b08e',
      accentSoft: '#30241c',
      accentContrast: '#151515',
    },
  },
  {
    id: 'berry-plum',
    label: 'Blueberry Compote',
    description: 'Rich berry plum accent inspired by blueberry tiramisu cups.',
    light: {
      accent: '#7a456f',
      accentHover: '#613457',
      accentSoft: '#f0e3ee',
      accentContrast: '#ffffff',
    },
    dark: {
      accent: '#cf8ec1',
      accentHover: '#dea8d2',
      accentSoft: '#2e202c',
      accentContrast: '#151515',
    },
  },
];

export function isSafeHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeLinkDestination(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return true;
  if (trimmed.startsWith('tel:') || trimmed.startsWith('mailto:')) return true;
  return isSafeHttpUrl(trimmed);
}

export function parseYouTubeVideoId(rawUrl: string): string | null {
  if (!isSafeHttpUrl(rawUrl)) return null;
  try {
    const url = new URL(rawUrl.trim());
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const v = url.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;
      const parts = url.pathname.split('/').filter(Boolean);
      if (
        (parts[0] === 'embed' || parts[0] === 'shorts' || parts[0] === 'live') &&
        parts[1] &&
        /^[a-zA-Z0-9_-]{11}$/.test(parts[1])
      ) {
        return parts[1];
      }
    }
  } catch {
    return null;
  }
  return null;
}

export interface SocialEmbedPreviewInfo {
  embedUrl: string | null;
  platformLabel: string;
  youtubeThumbnailUrl?: string;
  supportsDirectIframe: boolean;
}

export function resolveSocialEmbed(
  contentType: SocialMediaContentType,
  rawUrl: string
): SocialEmbedPreviewInfo {
  const safe = isSafeHttpUrl(rawUrl) ? rawUrl.trim() : '';

  if (contentType === 'youtube') {
    const ytId = parseYouTubeVideoId(safe);
    if (ytId) {
      return {
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytId}`,
        youtubeThumbnailUrl: `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`,
        platformLabel: 'YouTube Video',
        supportsDirectIframe: true,
      };
    }
    return {
      embedUrl: null,
      platformLabel: 'YouTube',
      supportsDirectIframe: false,
    };
  }

  if (contentType === 'facebook') {
    if (safe && /facebook\.com|fb\.watch/i.test(safe)) {
      const isVideo = /\/videos\/|\/reel\/|\/watch|fb\.watch/i.test(safe);
      const endpoint = isVideo
        ? 'https://www.facebook.com/plugins/video.php'
        : 'https://www.facebook.com/plugins/post.php';
      return {
        embedUrl: `${endpoint}?href=${encodeURIComponent(safe)}&show_text=false&width=500`,
        platformLabel: isVideo ? 'Facebook Video' : 'Facebook Post',
        supportsDirectIframe: true,
      };
    }
    return {
      embedUrl: null,
      platformLabel: 'Facebook',
      supportsDirectIframe: false,
    };
  }

  if (contentType === 'instagram') {
    if (safe && /instagram\.com\/(p|reel|tv)\/([a-zA-Z0-9_-]+)/i.test(safe)) {
      const match = safe.match(/instagram\.com\/(p|reel|tv)\/([a-zA-Z0-9_-]+)/i);
      if (match) {
        return {
          embedUrl: `https://www.instagram.com/${match[1]}/${match[2]}/embed/`,
          platformLabel: match[1].toLowerCase() === 'reel' ? 'Instagram Reel' : 'Instagram Post',
          supportsDirectIframe: true,
        };
      }
    }
    return {
      embedUrl: null,
      platformLabel: 'Instagram',
      supportsDirectIframe: false,
    };
  }

  if (contentType === 'uploaded-video') {
    return {
      embedUrl: null,
      platformLabel: 'Uploaded Video',
      supportsDirectIframe: false,
    };
  }

  return {
    embedUrl: null,
    platformLabel: 'Social Profile',
    supportsDirectIframe: false,
  };
}

function buildInitialGalleries(): CmsGallery[] {
  const now = new Date().toISOString();
  const descriptions: Record<string, string> = {
    Drinks:
      'Signature milk teas, brown sugar boba, fruit jasmine infusions, matcha lattes, and Vietnamese specialty coffee.',
    'Tiramisu & Cakes':
      'Layered 200g tiramisu cups, coffee flan custards, and house spiced carrot cake.',
    'Pastries & Bakery':
      'Flaky garlic butter croissants, caramelized egg tarts, and soft savory buns from the pastry case.',
    'Shop Atmosphere':
      'Warm daylight, oak tables, and relaxed bakery café seating on Francis Street in Regina.',
  };

  const groups = new Map<string, CmsGalleryImage[]>();
  for (const item of INITIAL_GALLERY_ITEMS) {
    const key = String(item.category);
    const list = groups.get(key) ?? [];
    list.push({
      id: item.id,
      src: item.url,
      title: item.caption.split('.')[0]?.slice(0, 64) || item.category,
      caption: item.caption,
      alt: item.alt,
      source: 'editorial-placeholder',
      objectPosition: item.objectPosition,
      createdAt: now,
    });
    groups.set(key, list);
  }

  const orderedNames = ['Drinks', 'Tiramisu & Cakes', 'Pastries & Bakery', 'Shop Atmosphere'];
  const galleries: CmsGallery[] = [];

  for (const name of orderedNames) {
    const images = groups.get(name) ?? [];
    if (images.length === 0) continue;
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    galleries.push({
      id: `gallery-${slug}`,
      name,
      description: descriptions[name] || `${name} photography collection.`,
      coverImageId: images[0]?.id ?? null,
      images,
      createdAt: now,
      updatedAt: now,
    });
  }

  return galleries;
}

function buildInitialSocialItems(): CmsSocialMediaItem[] {
  const now = new Date().toISOString();
  return [
    {
      id: 'social-instagram-official',
      title: 'Daily Bakes & Boba on Instagram',
      description:
        'Follow @carrotbakesboba on Instagram for fresh pastry counter drops, seasonal tiramisu cups, and drink features in Regina.',
      contentType: 'profile-link',
      url: SITE_CONFIG.social.instagram,
      thumbnailSrc: ASSET_MANIFEST.tiramisuCups.url,
      placement: 'both',
      visible: true,
      createdAt: now,
    },
    {
      id: 'social-facebook-official',
      title: 'Shop Updates & Hours on Facebook',
      description:
        'Connect with Carrot Bakes & Boba on Facebook for community announcements, holiday hours, and custom cake highlights.',
      contentType: 'profile-link',
      url: SITE_CONFIG.social.facebook,
      thumbnailSrc: ASSET_MANIFEST.milkTeaBoba.url,
      placement: 'both',
      visible: true,
      createdAt: now,
    },
  ];
}

export function createDefaultCmsState(): CmsState {
  const now = new Date().toISOString();
  return {
    version: CMS_SCHEMA_VERSION,
    lastUpdated: now,
    settings: {
      brandName: SITE_CONFIG.brandName,
      alternateName: SITE_CONFIG.alternateName,
      tagline: SITE_CONFIG.tagline,
      logoImageSrc: '',
      footerDescription: SITE_CONFIG.tagline,
      copyrightText: SITE_CONFIG.demonstrationNotice,
      promotionalBanner: {
        enabled: false,
        text: 'Freshly baked garlic butter croissants & 200g tiramisu cups daily at 1920 D Francis St.',
        linkLabel: 'View Menu',
        linkUrl: '/menu',
      },
    },
    homepage: {
      heroKicker: 'Regina, Saskatchewan · 1920 D Francis St',
      heroHeadline: 'A Little Sweetness in Every Sip & Bite',
      heroWelcomeText:
        'Discover Asian-inspired pastries, layered tiramisu cups, signature boba milk teas, ceremonial matcha, and Vietnamese coffee at Carrot Bakes & Boba.',
      heroPrimaryCtaLabel: 'Explore the Menu',
      heroPrimaryCtaUrl: '/menu',
      heroSecondaryCtaLabel: 'Find Our Shop',
      heroSecondaryCtaUrl: '/visit',
      heroHighlights: ['Signature Milk Teas', '200g Tiramisu Cups', 'Pastries & Savory Buns'],
      heroImageSrc: ASSET_MANIFEST.heroSpread.url,
      heroImageAlt: ASSET_MANIFEST.heroSpread.alt,
      heroImageCaption:
        'Illustrative demonstration photography — replaceable with official shop photos',
      featuredKicker: 'House Favorites & Signatures',
      featuredHeadline: 'Crafted Drinks & Bakery Classics',
      featuredDescription:
        "Highlights from the Regina menu — from Carrot's Original Milk Tea and 200g tiramisu cups to flaky garlic butter croissants.",
      menuPreviewKicker: 'Menu at a Glance',
      menuPreviewHeadline: 'Explore Drinks & Daily Bakes',
      aboutKicker: `About ${SITE_CONFIG.brandName}`,
      aboutHeadline: 'A Welcoming Corner for Pastries, Tea & Good Company',
      aboutParagraph1: `Located on Francis Street in Regina, ${SITE_CONFIG.brandName} (also known locally as ${SITE_CONFIG.alternateName}) brings together an Asian-inspired bakery case and a thoughtfully crafted tea and coffee bar under one roof.`,
      aboutParagraph2:
        'Whether you are stopping in for a warm savory bun and Vietnamese coffee, catching up over brown sugar boba and matcha, or picking up layered tiramisu cups to share at home, the café is designed to be relaxed, clean, and welcoming.',
      aboutImageSrc: ASSET_MANIFEST.cafeInterior.url,
      aboutImageAlt: ASSET_MANIFEST.cafeInterior.alt,
      aboutImageCaption:
        'Illustrative bakery café atmosphere — ready for interior photography',
      visitKicker: 'Visit Us in Regina',
      visitHeadline: 'Stop by Francis Street',
      visitDescription:
        'Drop in for a fresh drink, pick up pastries to share, or follow our official social channels for daily bakes.',
    },
    contact: {
      street: SITE_CONFIG.location.street,
      city: SITE_CONFIG.location.city,
      province: SITE_CONFIG.location.province,
      postalCode: SITE_CONFIG.location.postalCode,
      country: SITE_CONFIG.location.country,
      fullAddress: SITE_CONFIG.location.fullAddress,
      phoneDisplay: SITE_CONFIG.contact.phoneDisplay,
      phoneHref: SITE_CONFIG.contact.phoneHref,
      email: '',
      googleMapsListingUrl: SITE_CONFIG.location.googleMapsListingUrl,
      googleMapsDirectionsUrl: SITE_CONFIG.location.googleMapsDirectionsUrl,
      facebookUrl: SITE_CONFIG.social.facebook,
      instagramUrl: SITE_CONFIG.social.instagram,
      youtubeUrl: '',
      websiteUrl: '',
      customSocialLinks: [],
      hours: SITE_CONFIG.publicHoursReference.map((h) => ({ ...h })),
      hoursDisclaimer: SITE_CONFIG.hoursDisclaimer,
      pricingDisclaimer: SITE_CONFIG.ordering.pricingDisclaimer,
    },
    navigation: {
      headerLinks: [
        { id: 'nav-menu', label: 'Menu', to: '/menu', enabled: true },
        { id: 'nav-bakery', label: 'Bakery', to: '/bakery', enabled: true },
        { id: 'nav-drinks', label: 'Drinks', to: '/drinks', enabled: true },
        { id: 'nav-gallery', label: 'Gallery', to: '/gallery', enabled: true },
        { id: 'nav-visit', label: 'Visit', to: '/visit', enabled: true },
      ],
      headerCtaLabel: 'Explore Menu',
      headerCtaTo: '/menu',
      headerCtaEnabled: true,
      footerLinks: [
        { id: 'foot-menu', label: 'Full Menu', to: '/menu', enabled: true, group: 'menu' },
        {
          id: 'foot-bakery',
          label: 'Cakes & Baked Goods',
          to: '/bakery',
          enabled: true,
          group: 'menu',
        },
        {
          id: 'foot-drinks',
          label: 'Bubble Tea & Drinks',
          to: '/drinks',
          enabled: true,
          group: 'menu',
        },
        {
          id: 'foot-gallery',
          label: 'Photo Gallery',
          to: '/gallery',
          enabled: true,
          group: 'menu',
        },
        { id: 'foot-about', label: 'About Us', to: '/about', enabled: true, group: 'info' },
        { id: 'foot-visit', label: 'Visit Us', to: '/visit', enabled: true, group: 'info' },
        { id: 'foot-contact', label: 'Contact Us', to: '/contact', enabled: true, group: 'info' },
        { id: 'foot-faq', label: 'FAQ', to: '/faq', enabled: true, group: 'info' },
        {
          id: 'foot-privacy',
          label: 'Privacy Policy',
          to: '/privacy',
          enabled: true,
          group: 'info',
        },
      ],
    },
    menuItems: MENU_ITEMS.map((item) => ({ ...item })),
    galleries: buildInitialGalleries(),
    socialMediaItems: buildInitialSocialItems(),
    appearance: {
      accentPreset: 'carrot-terracotta',
    },
  };
}

function mergeWithDefaults(parsed: Partial<CmsState>): CmsState {
  const defaults = createDefaultCmsState();
  return {
    version: CMS_SCHEMA_VERSION,
    lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : defaults.lastUpdated,
    settings: {
      ...defaults.settings,
      ...(parsed.settings ?? {}),
      promotionalBanner: {
        ...defaults.settings.promotionalBanner,
        ...(parsed.settings?.promotionalBanner ?? {}),
      },
    },
    homepage: {
      ...defaults.homepage,
      ...(parsed.homepage ?? {}),
      heroHighlights: Array.isArray(parsed.homepage?.heroHighlights)
        ? parsed.homepage.heroHighlights
        : defaults.homepage.heroHighlights,
    },
    contact: {
      ...defaults.contact,
      ...(parsed.contact ?? {}),
      hours: Array.isArray(parsed.contact?.hours)
        ? parsed.contact.hours
        : defaults.contact.hours,
      customSocialLinks: Array.isArray(parsed.contact?.customSocialLinks)
        ? parsed.contact.customSocialLinks
        : defaults.contact.customSocialLinks,
    },
    navigation: {
      ...defaults.navigation,
      ...(parsed.navigation ?? {}),
      headerLinks: Array.isArray(parsed.navigation?.headerLinks)
        ? parsed.navigation.headerLinks
        : defaults.navigation.headerLinks,
      footerLinks: Array.isArray(parsed.navigation?.footerLinks)
        ? parsed.navigation.footerLinks
        : defaults.navigation.footerLinks,
    },
    menuItems: Array.isArray(parsed.menuItems) ? parsed.menuItems : defaults.menuItems,
    galleries: Array.isArray(parsed.galleries) ? parsed.galleries : defaults.galleries,
    socialMediaItems: Array.isArray(parsed.socialMediaItems)
      ? parsed.socialMediaItems
      : defaults.socialMediaItems,
    appearance: {
      ...defaults.appearance,
      ...(parsed.appearance ?? {}),
    },
  };
}

export function loadCmsState(): CmsState {
  if (typeof window === 'undefined') return createDefaultCmsState();
  try {
    const raw = window.localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return createDefaultCmsState();
    const parsed = JSON.parse(raw) as Partial<CmsState>;
    if (!parsed || typeof parsed !== 'object') return createDefaultCmsState();
    return mergeWithDefaults(parsed);
  } catch {
    return createDefaultCmsState();
  }
}

export function saveCmsState(state: CmsState): { ok: boolean; error?: string } {
  if (typeof window === 'undefined') return { ok: true };
  try {
    window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(state));
    return { ok: true };
  } catch (err) {
    const msg =
      err instanceof DOMException && err.name === 'QuotaExceededError'
        ? 'Browser localStorage quota reached. Try exporting a backup or removing unused items.'
        : 'Unable to persist CMS changes in browser storage.';
    return { ok: false, error: msg };
  }
}

export function clearCmsStateStorage(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(CMS_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

/** Collect every `idb://` media ID currently referenced in the CMS state */
export function collectReferencedIdbIds(state: CmsState): Set<string> {
  const ids = new Set<string>();
  const addIfIdb = (src?: string) => {
    if (isIdbUri(src)) {
      ids.add(src.slice('idb://'.length));
    }
  };
  addIfIdb(state.settings.logoImageSrc);
  addIfIdb(state.homepage.heroImageSrc);
  addIfIdb(state.homepage.aboutImageSrc);
  for (const item of state.menuItems) addIfIdb(item.image);
  for (const gal of state.galleries) {
    for (const img of gal.images) addIfIdb(img.src);
  }
  for (const social of state.socialMediaItems) {
    addIfIdb(social.thumbnailSrc);
    addIfIdb(social.videoSrc);
  }
  return ids;
}

export async function buildBackupEnvelope(
  state: CmsState,
  includeImages: boolean
): Promise<CmsBackupEnvelope> {
  const envelope: CmsBackupEnvelope = {
    app: 'carrot-bakes-boba-cms',
    schemaVersion: CMS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    exportType: includeImages ? 'full-with-images' : 'config-only',
    state,
  };

  if (includeImages) {
    const referenced = collectReferencedIdbIds(state);
    const records = await getAllMediaRecords();
    const mediaEntries: CmsBackupMediaEntry[] = [];
    let skipped = 0;

    for (const rec of records) {
      if (!referenced.has(rec.id)) continue;
      // Include uploaded images up to 5 MB; skip large local video blobs with transparent counter
      if (rec.mimeType.startsWith('image/') && rec.size <= 5 * 1024 * 1024) {
        const dataUrl = await blobToDataUrl(rec.blob);
        mediaEntries.push({
          id: rec.id,
          mimeType: rec.mimeType,
          name: rec.name,
          dataUrl,
        });
      } else {
        skipped += 1;
      }
    }

    envelope.media = mediaEntries;
    envelope.skippedLargeMediaCount = skipped;
  }

  return envelope;
}

export function validateBackupJson(rawText: string): {
  valid: boolean;
  envelope?: CmsBackupEnvelope;
  error?: string;
} {
  try {
    const parsed = JSON.parse(rawText) as Partial<CmsBackupEnvelope>;
    if (!parsed || typeof parsed !== 'object') {
      return { valid: false, error: 'File does not contain a valid JSON object.' };
    }
    if (parsed.app !== 'carrot-bakes-boba-cms' || !parsed.state || typeof parsed.state !== 'object') {
      return {
        valid: false,
        error: 'Unrecognized backup format. Please select a JSON file exported from this Admin Panel.',
      };
    }
    const mergedState = mergeWithDefaults(parsed.state);
    return {
      valid: true,
      envelope: {
        app: 'carrot-bakes-boba-cms',
        schemaVersion: parsed.schemaVersion || CMS_SCHEMA_VERSION,
        exportedAt: parsed.exportedAt || new Date().toISOString(),
        exportType: parsed.exportType === 'full-with-images' ? 'full-with-images' : 'config-only',
        skippedLargeMediaCount: parsed.skippedLargeMediaCount || 0,
        state: mergedState,
        media: Array.isArray(parsed.media) ? parsed.media : [],
      },
    };
  } catch {
    return { valid: false, error: 'Invalid JSON syntax. Please check the file and try again.' };
  }
}

export async function restoreBackupMedia(media?: CmsBackupMediaEntry[]): Promise<number> {
  if (!media || media.length === 0) return 0;
  let restored = 0;
  for (const entry of media) {
    if (!entry?.id || !entry?.dataUrl?.startsWith('data:')) continue;
    try {
      const blob = dataUrlToBlob(entry.dataUrl);
      await putMediaBlob(blob, {
        id: entry.id,
        name: entry.name || 'restored-image',
        mimeType: entry.mimeType || blob.type,
      });
      restored += 1;
    } catch {
      // Skip corrupted individual entry
    }
  }
  return restored;
}
