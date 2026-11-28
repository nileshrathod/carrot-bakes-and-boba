import heroSpreadImg from '../assets/images/hero_carrot_bakes_spread_1795828550742.jpg';
import milkTeaBobaImg from '../assets/images/signature_milk_tea_boba_1795828550821.jpg';
import taroThaiMilkTeasImg from '../assets/images/drink_taro_thai_milk_tea_1795830720886.jpg';
import oolongHongKongTeasImg from '../assets/images/drink_oolong_hongkong_eggcream_1795830721946.jpg';
import matchaVietnameseCoffeeImg from '../assets/images/drink_matcha_vietnamese_coffee_1795830723060.jpg';
import tiramisuCupsImg from '../assets/images/signature_tiramisu_cups_1795828552843.jpg';
import bakeryPastriesImg from '../assets/images/signature_bakery_pastries_1795828554877.jpg';
import croissantEggTartImg from '../assets/images/bakery_garlic_croissant_eggtart_1795830722896.jpg';
import savoryBunsImg from '../assets/images/bakery_savory_pork_chicken_buns_1795830725492.jpg';
import carrotCakeCoffeeFlanImg from '../assets/images/bakery_carrot_cake_coffee_flan_1795830726688.jpg';
import fruitMatchaDrinksImg from '../assets/images/signature_fruit_matcha_drinks_1795828556074.jpg';
import cafeInteriorImg from '../assets/images/cafe_interior_atmosphere_1795828556612.jpg';

import prodOriginalMilkTeaImg from '../assets/images/products/product_original_milk_tea.jpg';
import prodBrownSugarMilkTeaImg from '../assets/images/products/product_brown_sugar_milk_tea.jpg';
import prodRoastedOolongImg from '../assets/images/products/product_roasted_oolong_milk_tea.jpg';
import prodHongKongEggCreamImg from '../assets/images/products/product_hong_kong_eggcream_tea.jpg';
import prodTaroMilkTeaImg from '../assets/images/products/product_taro_milk_tea.jpg';
import prodRedThaiMilkTeaImg from '../assets/images/products/product_red_thai_milk_tea.jpg';
import prodGreenThaiMilkTeaImg from '../assets/images/products/product_green_thai_milk_tea.jpg';
import prodStrawberryJasmineImg from '../assets/images/products/product_strawberry_jasmine_tea.jpg';
import prodPassionFruitSparklingImg from '../assets/images/products/product_passion_fruit_sparkling.jpg';
import prodSignatureMatchaLatteImg from '../assets/images/products/product_signature_matcha_latte.jpg';
import prodVietnameseWhiteCoffeeImg from '../assets/images/products/product_vietnamese_white_coffee.jpg';
import prodCaPhePhinImg from '../assets/images/products/product_ca_phe_phin.jpg';
import prodSaltedFoamCoffeeImg from '../assets/images/products/product_salted_foam_coffee.jpg';
import prodMascarponeTiramisuImg from '../assets/images/products/product_mascarpone_tiramisu.jpg';
import prodMatchaTiramisuImg from '../assets/images/products/product_matcha_tiramisu.jpg';
import prodBlueberryTiramisuImg from '../assets/images/products/product_blueberry_tiramisu.jpg';
import prodCoffeeFlanImg from '../assets/images/products/product_coffee_flan.jpg';
import prodCarrotCakeImg from '../assets/images/products/product_carrot_cake.jpg';
import prodGarlicButterCroissantImg from '../assets/images/products/product_garlic_butter_croissant.jpg';
import prodCaramelizedEggTartImg from '../assets/images/products/product_caramelized_egg_tart.jpg';
import prodBbqPorkBunImg from '../assets/images/products/product_bbq_pork_bun.jpg';
import prodTeriyakiChickenBunImg from '../assets/images/products/product_teriyaki_chicken_bun.jpg';
import prodCrabCheesePastryImg from '../assets/images/products/product_crab_cheese_pastry.jpg';

export interface BusinessHoursNote {
  day: string;
  hours: string;
}

const DEMO_SOURCE_LABEL =
  'Illustrative temporary photography — replace with approved Carrot Bakes & Boba shop photography';

export const ASSET_MANIFEST = {
  // Full café editorial scenes (hero, banners, gallery)
  heroSpread: {
    url: heroSpreadImg,
    alt: 'Illustrative café table featuring brown sugar boba milk tea, iced matcha latte, flaky croissants, caramelized egg tarts, and a layered mascarpone tiramisu cup',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center 82%',
  },
  milkTeaBoba: {
    url: milkTeaBobaImg,
    alt: 'Illustrative photography of creamy house milk tea and caramelized brown sugar boba milk tea with dark tapioca pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  taroThaiMilkTeas: {
    url: taroThaiMilkTeasImg,
    alt: 'Illustrative photography of lavender taro milk tea, red Thai milk tea, and green Thai milk tea with tapioca pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  oolongHongKongTeas: {
    url: oolongHongKongTeasImg,
    alt: 'Illustrative photography of amber roasted oolong tea and dark Hong Kong style milk tea topped with toasted egg cream foam',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  matchaVietnameseCoffee: {
    url: matchaVietnameseCoffeeImg,
    alt: 'Illustrative photography of layered iced matcha latte, Vietnamese phin coffee with condensed milk, and iced coffee with salted milk foam',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  tiramisuCups: {
    url: tiramisuCupsImg,
    alt: 'Illustrative photography of three artisanal 200g tiramisu cups: classic mascarpone, matcha, and blueberry compote',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  bakeryPastries: {
    url: bakeryPastriesImg,
    alt: 'Illustrative photography of golden caramelized egg tarts, flaky garlic butter croissants, soft buns, and spiced carrot cake slice on parchment',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  croissantEggTart: {
    url: croissantEggTartImg,
    alt: 'Illustrative photography of flaky garlic herb butter croissants beside blistered caramelized egg tarts',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  savoryBuns: {
    url: savoryBunsImg,
    alt: 'Illustrative photography of soft glazed BBQ pork bun, sesame-topped teriyaki chicken bun, and flaky savory cheese pastry',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  carrotCakeCoffeeFlan: {
    url: carrotCakeCoffeeFlanImg,
    alt: 'Illustrative photography of a spiced carrot cake slice with cream cheese frosting and two caramelized coffee flan custards',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  fruitMatchaDrinks: {
    url: fruitMatchaDrinksImg,
    alt: 'Illustrative photography of strawberry jasmine iced tea, sparkling passion fruit lemon drink, and layered iced Vietnamese coffee',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },
  cafeInterior: {
    url: cafeInteriorImg,
    alt: 'Illustrative bakery and bubble tea café interior with pale oak tables, glass pastry counter, and warm natural daylight',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
    objectPosition: 'center center',
  },

  // Focused 4:3 product photographs (temporary illustrative photography)
  prodOriginalMilkTea: {
    url: prodOriginalMilkTeaImg,
    alt: 'Illustrative photo of creamy house original milk tea with dark tapioca boba pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodBrownSugarMilkTea: {
    url: prodBrownSugarMilkTeaImg,
    alt: 'Illustrative photo of brown sugar milk tea with caramelized tiger-stripe syrup and dark boba pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodRoastedOolong: {
    url: prodRoastedOolongImg,
    alt: 'Illustrative photo of amber roasted oolong tea topped with velvety cream foam and roasted tea leaves',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodHongKongEggCream: {
    url: prodHongKongEggCreamImg,
    alt: 'Illustrative photo of bold dark brewed tea crowned with a lightly toasted custard-style egg cream layer',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodTaroMilkTea: {
    url: prodTaroMilkTeaImg,
    alt: 'Illustrative photo of creamy pastel lavender taro milk tea with dark tapioca boba pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodRedThaiMilkTea: {
    url: prodRedThaiMilkTeaImg,
    alt: 'Illustrative photo of spiced orange-amber red Thai milk tea swirled with sweet milk and boba pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodGreenThaiMilkTea: {
    url: prodGreenThaiMilkTeaImg,
    alt: 'Illustrative photo of aromatic emerald green Thai milk tea swirled with sweet cream and tapioca pearls',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodStrawberryJasmine: {
    url: prodStrawberryJasmineImg,
    alt: 'Illustrative photo of ruby red strawberry jasmine iced tea with fresh strawberry slices and mint',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodPassionFruitSparkling: {
    url: prodPassionFruitSparklingImg,
    alt: 'Illustrative photo of sparkling golden passion fruit and lemon iced refresher with citrus slice and mint',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodSignatureMatchaLatte: {
    url: prodSignatureMatchaLatteImg,
    alt: 'Illustrative photo of vibrant layered iced green tea matcha latte over chilled milk',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodVietnameseWhiteCoffee: {
    url: prodVietnameseWhiteCoffeeImg,
    alt: 'Illustrative photo of Bạc Xỉu layered iced Vietnamese white coffee with sweet milk base',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodCaPhePhin: {
    url: prodCaPhePhinImg,
    alt: 'Illustrative photo of strong dark Vietnamese phin-brewed iced coffee layered over sweetened condensed milk',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodSaltedFoamCoffee: {
    url: prodSaltedFoamCoffeeImg,
    alt: 'Illustrative photo of bold iced coffee topped with a thick velvety salted milk foam and cocoa dusting',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodMascarponeTiramisu: {
    url: prodMascarponeTiramisuImg,
    alt: 'Illustrative photo of a 200g classic mascarpone tiramisu cup layered with espresso sponge and dusted with cocoa',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodMatchaTiramisu: {
    url: prodMatchaTiramisuImg,
    alt: 'Illustrative photo of a 200g matcha tiramisu cup layered with green tea cream and dusted with matcha powder',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodBlueberryTiramisu: {
    url: prodBlueberryTiramisuImg,
    alt: 'Illustrative photo of a 200g blueberry tiramisu cup layered with mascarpone cream and blueberry compote',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodCoffeeFlan: {
    url: prodCoffeeFlanImg,
    alt: 'Illustrative photo of two silky baked coffee flan custards glossed with dark caramelized coffee syrup',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodCarrotCake: {
    url: prodCarrotCakeImg,
    alt: 'Illustrative photo of a moist spiced carrot cake slice topped with smooth cream cheese frosting and chopped walnuts',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodGarlicButterCroissant: {
    url: prodGarlicButterCroissantImg,
    alt: 'Illustrative photo of golden flaky laminated croissants brushed with roasted garlic and herb butter',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodCaramelizedEggTart: {
    url: prodCaramelizedEggTartImg,
    alt: 'Illustrative photo of flaky golden pastry egg tarts with lightly blistered caramelized custard centers',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodBbqPorkBun: {
    url: prodBbqPorkBunImg,
    alt: 'Illustrative photo of a pillow-soft golden bakery bun halved to reveal savory-sweet glazed BBQ pork filling',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodTeriyakiChickenBun: {
    url: prodTeriyakiChickenBunImg,
    alt: 'Illustrative photo of a golden sesame-topped baked savory bun filled with teriyaki chicken',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
  prodCrabCheesePastry: {
    url: prodCrabCheesePastryImg,
    alt: 'Illustrative photo of a flaky golden savory baked cheese pastry fresh from the bakery oven',
    isAuthenticBusinessPhoto: false,
    sourceLabel: DEMO_SOURCE_LABEL,
  },
} as const;

export const SITE_CONFIG = {
  brandName: 'Carrot Bakes & Boba',
  alternateName: 'Carrot Artisan Bakery & Tea',
  tagline: 'Asian-inspired bakery, layered desserts, bubble tea & specialty coffee in Regina.',
  location: {
    street: '1920 D Francis St',
    city: 'Regina',
    province: 'SK',
    postalCode: 'S4N 6B3',
    country: 'Canada',
    fullAddress: '1920 D Francis St, Regina, SK S4N 6B3, Canada',
    googleMapsListingUrl: 'https://maps.app.goo.gl/RZkWz4tieymFNkjj6',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Carrot+Bakes+%26+Boba+1920+D+Francis+St+Regina+SK',
    placeSearchQuery: 'Carrot Bakes & Boba 1920 D Francis St Regina SK',
  },
  contact: {
    phoneDisplay: '(306) 559-4546',
    phoneHref: 'tel:+13065594546',
  },
  social: {
    facebook: 'https://www.facebook.com/carrotbakesboba/',
    instagram: 'https://www.instagram.com/carrotbakesboba/',
    facebookHandle: '@carrotbakesboba',
    instagramHandle: '@carrotbakesboba',
  },
  // Publicly reported typical hours; live Google Places hours override these when available.
  publicHoursReference: [
    { day: 'Monday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Tuesday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Wednesday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Thursday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Friday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Saturday', hours: '9:30 AM – 8:00 PM' },
    { day: 'Sunday', hours: '9:30 AM – 8:00 PM' },
  ] as BusinessHoursNote[],
  hoursDisclaimer:
    'Hours listed are based on public directory listings and may vary on weekends or holidays. Please check our Instagram, Facebook, or call the shop to confirm before visiting.',
  ordering: {
    thirdPartyNote:
      'Carrot Bakes & Boba welcomes walk-in counter visits in Regina and has also appeared on local third-party delivery services such as Chow Local and Uber Eats.',
    pricingDisclaimer:
      'Displayed menu prices reflect publicly listed online references (CAD) for informational purposes and may vary in-store. Items without a listed price can be confirmed directly at the shop.',
  },
  demonstrationNotice:
    'Proposal & Demonstration Website — Designed for Carrot Bakes & Boba using verified public business information and replaceable demonstration photography.',
} as const;
