import type { BusinessHoursNote } from '../data/siteConfig';
import type { MenuItem } from '../data/menuData';

export type AccentPresetId = 'carrot-terracotta' | 'matcha-sage' | 'espresso-roast' | 'berry-plum';

export interface CmsSiteSettings {
  brandName: string;
  alternateName: string;
  tagline: string;
  /** Optional uploaded logo image (idb:// URI or standard URL); empty uses BrandMark SVG */
  logoImageSrc: string;
  footerDescription: string;
  copyrightText: string;
  promotionalBanner: {
    enabled: boolean;
    text: string;
    linkLabel: string;
    linkUrl: string;
  };
}

export interface CmsHomepageContent {
  heroKicker: string;
  heroHeadline: string;
  heroWelcomeText: string;
  heroPrimaryCtaLabel: string;
  heroPrimaryCtaUrl: string;
  heroSecondaryCtaLabel: string;
  heroSecondaryCtaUrl: string;
  heroHighlights: string[];
  heroImageSrc: string;
  heroImageAlt: string;
  heroImageCaption: string;
  featuredKicker: string;
  featuredHeadline: string;
  featuredDescription: string;
  menuPreviewKicker: string;
  menuPreviewHeadline: string;
  aboutKicker: string;
  aboutHeadline: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutImageSrc: string;
  aboutImageAlt: string;
  aboutImageCaption: string;
  visitKicker: string;
  visitHeadline: string;
  visitDescription: string;
}

export interface CmsCustomSocialLink {
  id: string;
  label: string;
  url: string;
}

export interface CmsContactInfo {
  street: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  googleMapsListingUrl: string;
  googleMapsDirectionsUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  websiteUrl: string;
  customSocialLinks: CmsCustomSocialLink[];
  hours: BusinessHoursNote[];
  hoursDisclaimer: string;
  pricingDisclaimer: string;
}

export interface CmsNavLink {
  id: string;
  label: string;
  to: string;
  enabled: boolean;
  isExternal?: boolean;
  group?: 'menu' | 'info';
}

export interface CmsNavigationConfig {
  headerLinks: CmsNavLink[];
  headerCtaLabel: string;
  headerCtaTo: string;
  headerCtaEnabled: boolean;
  footerLinks: CmsNavLink[];
}

export interface CmsGalleryImage {
  id: string;
  /** Standard bundled asset URL or `idb://<mediaId>` stored in IndexedDB */
  src: string;
  title: string;
  caption: string;
  alt: string;
  source: 'editorial-placeholder' | 'admin-upload';
  objectPosition?: string;
  createdAt: string;
}

export interface CmsGallery {
  id: string;
  name: string;
  description: string;
  coverImageId: string | null;
  images: CmsGalleryImage[];
  createdAt: string;
  updatedAt: string;
}

export type SocialMediaContentType =
  | 'youtube'
  | 'facebook'
  | 'instagram'
  | 'uploaded-video'
  | 'profile-link';

export type SocialMediaPlacement = 'both' | 'homepage' | 'gallery';

export interface CmsSocialMediaItem {
  id: string;
  title: string;
  description: string;
  contentType: SocialMediaContentType;
  /** External URL for YouTube, Facebook, Instagram, or Profile Link */
  url: string;
  /** `idb://<mediaId>` for local uploaded demo videos */
  videoSrc?: string;
  /** Optional custom thumbnail URL or `idb://<mediaId>` */
  thumbnailSrc?: string;
  placement: SocialMediaPlacement;
  visible: boolean;
  createdAt: string;
}

export interface CmsAppearanceConfig {
  accentPreset: AccentPresetId;
}

export interface CmsState {
  version: number;
  lastUpdated: string;
  settings: CmsSiteSettings;
  homepage: CmsHomepageContent;
  contact: CmsContactInfo;
  navigation: CmsNavigationConfig;
  menuItems: MenuItem[];
  galleries: CmsGallery[];
  socialMediaItems: CmsSocialMediaItem[];
  appearance: CmsAppearanceConfig;
}

export interface CmsBackupMediaEntry {
  id: string;
  mimeType: string;
  name: string;
  dataUrl: string;
}

export interface CmsBackupEnvelope {
  app: 'carrot-bakes-boba-cms';
  schemaVersion: number;
  exportedAt: string;
  exportType: 'config-only' | 'full-with-images';
  skippedLargeMediaCount?: number;
  state: CmsState;
  media?: CmsBackupMediaEntry[];
}
