import { ASSET_MANIFEST } from './siteConfig';

export type GalleryCategory =
  | 'Drinks'
  | 'Tiramisu & Cakes'
  | 'Pastries & Bakery'
  | 'Shop Atmosphere'
  | 'Google Maps Photos'
  | (string & {});

export interface GalleryItem {
  id: string;
  url: string;
  thumbnailUrl: string;
  alt: string;
  title?: string;
  caption: string;
  category: GalleryCategory;
  aspect: 'landscape' | 'portrait' | 'square';
  source: 'editorial-placeholder' | 'google-places-live' | 'admin-upload';
  licenseStatus: string;
  authorAttribution?: string;
  authorUri?: string;
  objectPosition?: string;
}

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-spread-01',
    url: ASSET_MANIFEST.heroSpread.url,
    thumbnailUrl: ASSET_MANIFEST.heroSpread.url,
    alt: ASSET_MANIFEST.heroSpread.alt,
    caption: 'Brown sugar boba milk tea, iced matcha, flaky croissants, egg tarts, and mascarpone tiramisu.',
    category: 'Pastries & Bakery',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
    objectPosition: 'center 82%',
  },
  {
    id: 'gal-milk-tea-02',
    url: ASSET_MANIFEST.milkTeaBoba.url,
    thumbnailUrl: ASSET_MANIFEST.milkTeaBoba.url,
    alt: ASSET_MANIFEST.milkTeaBoba.alt,
    caption: "Signature milk teas paired with dark tapioca pearls and tiger-stripe brown sugar drizzle.",
    category: 'Drinks',
    aspect: 'square',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-tiramisu-03',
    url: ASSET_MANIFEST.tiramisuCups.url,
    thumbnailUrl: ASSET_MANIFEST.tiramisuCups.url,
    alt: ASSET_MANIFEST.tiramisuCups.alt,
    caption: 'Layered 200g tiramisu cups in classic Mascarpone, earthy Matcha, and bright Blueberry.',
    category: 'Tiramisu & Cakes',
    aspect: 'square',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-interior-04',
    url: ASSET_MANIFEST.cafeInterior.url,
    thumbnailUrl: ASSET_MANIFEST.cafeInterior.url,
    alt: ASSET_MANIFEST.cafeInterior.alt,
    caption: 'Warm, sunlit bakery counter and relaxed seating atmosphere.',
    category: 'Shop Atmosphere',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-pastries-05',
    url: ASSET_MANIFEST.bakeryPastries.url,
    thumbnailUrl: ASSET_MANIFEST.bakeryPastries.url,
    alt: ASSET_MANIFEST.bakeryPastries.alt,
    caption: 'Caramelized egg tarts, flaky garlic butter croissants, soft savory buns, and spiced carrot cake.',
    category: 'Pastries & Bakery',
    aspect: 'square',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-refreshers-06',
    url: ASSET_MANIFEST.fruitMatchaDrinks.url,
    thumbnailUrl: ASSET_MANIFEST.fruitMatchaDrinks.url,
    alt: ASSET_MANIFEST.fruitMatchaDrinks.alt,
    caption: 'Strawberry jasmine iced tea, sparkling passion fruit lemon, and Vietnamese white coffee.',
    category: 'Drinks',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-taro-thai-07',
    url: ASSET_MANIFEST.taroThaiMilkTeas.url,
    thumbnailUrl: ASSET_MANIFEST.taroThaiMilkTeas.url,
    alt: ASSET_MANIFEST.taroThaiMilkTeas.alt,
    caption: 'Taro Milk Tea, Red Thai Milk Tea, and Green Thai Milk Tea with dark tapioca pearls.',
    category: 'Drinks',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-oolong-hk-08',
    url: ASSET_MANIFEST.oolongHongKongTeas.url,
    thumbnailUrl: ASSET_MANIFEST.oolongHongKongTeas.url,
    alt: ASSET_MANIFEST.oolongHongKongTeas.alt,
    caption: 'Roasted Oolong Milk Tea and bold Hong Kong style tea crowned with toasted egg cream foam.',
    category: 'Drinks',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-matcha-coffee-09',
    url: ASSET_MANIFEST.matchaVietnameseCoffee.url,
    thumbnailUrl: ASSET_MANIFEST.matchaVietnameseCoffee.url,
    alt: ASSET_MANIFEST.matchaVietnameseCoffee.alt,
    caption: 'Layered Signature Matcha Latte, Cà Phê Phin Vietnamese coffee, and Salted Milk Foam Coffee.',
    category: 'Drinks',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-croissant-tart-10',
    url: ASSET_MANIFEST.croissantEggTart.url,
    thumbnailUrl: ASSET_MANIFEST.croissantEggTart.url,
    alt: ASSET_MANIFEST.croissantEggTart.alt,
    caption: 'Herb-brushed Garlic Butter Croissants alongside blistered Caramelized Egg Tarts.',
    category: 'Pastries & Bakery',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-savory-buns-11',
    url: ASSET_MANIFEST.savoryBuns.url,
    thumbnailUrl: ASSET_MANIFEST.savoryBuns.url,
    alt: ASSET_MANIFEST.savoryBuns.alt,
    caption: 'Glazed BBQ Pork Buns, sesame-topped Teriyaki Chicken Buns, and flaky savory cheese pastry.',
    category: 'Pastries & Bakery',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
  {
    id: 'gal-carrot-flan-12',
    url: ASSET_MANIFEST.carrotCakeCoffeeFlan.url,
    thumbnailUrl: ASSET_MANIFEST.carrotCakeCoffeeFlan.url,
    alt: ASSET_MANIFEST.carrotCakeCoffeeFlan.alt,
    caption: 'Spiced Carrot Cake slice with cream cheese frosting paired with caramelized Coffee Flan.',
    category: 'Tiramisu & Cakes',
    aspect: 'landscape',
    source: 'editorial-placeholder',
    licenseStatus: 'Illustrative demonstration photo — replace with approved shop photography',
  },
];
