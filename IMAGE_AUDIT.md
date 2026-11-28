# Carrot Bakes & Boba — Product Image Audit

This audit tracks every product photograph currently configured for **Carrot Bakes & Boba** (`1920 D Francis St, Regina, SK`).

## Official Source Accessibility Findings

| Official Source | URL | Access Result | Handling |
| --- | --- | --- | --- |
| Google Maps Listing | https://maps.app.goo.gl/RZkWz4tieymFNkjj6 | Accessible (`Carrot Bakes & Boba`, `@50.4479092,-104.5801239`) | Per Google Maps Platform Terms of Service, Google Maps photos are **not** scraped or saved as static files. Up to 8 live listing photos are rendered dynamically via Places API (New) (`src/context/PlaceContext.tsx`) with mandatory photographer attributions on the Home, Gallery, Drinks, and Bakery pages. |
| Official Instagram | https://www.instagram.com/carrotbakesboba/ | Redirects to login wall (`HTTP 302` → `/accounts/login/`) | Not scraped; social media CDN links also expire. Linked directly so visitors can view official posts, and owners can supply original JPG/PNG files to replace local illustrative product photos. |
| Official Facebook | https://www.facebook.com/carrotbakesboba/ | Redirects to login wall (`HTTP 302` → `/login/`) | Not scraped. Linked directly so visitors can view official updates and photos. |

---

## Product Card Image Audit

All local product images under `/src/assets/images/` are **temporary illustrative photographs** (`isPlaceholderImage: true`) formatted at uniform `4:3` (`800×600` or `1200×896`) with `object-cover`. None are represented as genuine Carrot Bakes & Boba shop photographs.

### Drinks — Milk Tea & Boba (10 items)

| Product | Image Path | Status | Uniqueness |
| --- | --- | --- | --- |
| Carrot's Original Milk Tea | `/src/assets/images/products/product_original_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Brown Sugar Milk Tea | `/src/assets/images/products/product_brown_sugar_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Brown Sugar Fresh Milk | `/src/assets/images/signature_milk_tea_boba_1795828550821.jpg` | Temporary category photo | Wide milk tea duo — needs shop photo |
| Roasted Oolong Milk Tea | `/src/assets/images/products/product_roasted_oolong_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Hong Kong Milk Tea | `/src/assets/images/drink_oolong_hongkong_eggcream_1795830721946.jpg` | Temporary category photo | Wide tea bar duo — needs shop photo |
| Roasted Egg Cream Milk Tea | `/src/assets/images/products/product_hong_kong_eggcream_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Taro Milk Tea | `/src/assets/images/products/product_taro_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Red Thai Milk Tea | `/src/assets/images/products/product_red_thai_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Green Thai Milk Tea | `/src/assets/images/products/product_green_thai_milk_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Chocolate Milk Tea | `/src/assets/images/drink_taro_thai_milk_tea_1795830720886.jpg` | Temporary category photo | Shared bubble tea lineup — needs shop photo |

### Drinks — Fruit Tea, Matcha & Coffee (10 items)

| Product | Image Path | Status | Uniqueness |
| --- | --- | --- | --- |
| Strawberry Jasmine Tea | `/src/assets/images/products/product_strawberry_jasmine_tea.jpg` | Temporary illustrative photo | Unique focused crop |
| Lychee Jasmine Tea | `/src/assets/images/signature_fruit_matcha_drinks_1795828556074.jpg` | Temporary category photo | Shared fruit tea trio — needs shop photo |
| Pineapple Jasmine Tea | `/src/assets/images/products/product_passion_fruit_sparkling.jpg` | Temporary category photo | Shared tropical citrus photo — needs shop photo |
| Peach Tea Mania | `/src/assets/images/signature_fruit_matcha_drinks_1795828556074.jpg` | Temporary category photo | Shared fruit tea trio — needs shop photo |
| Passion Fruit Lemon Sparkling | `/src/assets/images/products/product_passion_fruit_sparkling.jpg` | Temporary illustrative photo | Focused passion fruit citrus crop |
| Signature Matcha Latte | `/src/assets/images/products/product_signature_matcha_latte.jpg` | Temporary illustrative photo | Unique focused crop |
| Bạc Xỉu (Vietnamese White Coffee) | `/src/assets/images/products/product_vietnamese_white_coffee.jpg` | Temporary illustrative photo | Unique focused crop |
| Cà Phê Phin (Vietnamese Coffee) | `/src/assets/images/products/product_ca_phe_phin.jpg` | Temporary illustrative photo | Unique focused crop |
| Salted Milk Foam Coffee | `/src/assets/images/products/product_salted_foam_coffee.jpg` | Temporary illustrative photo | Unique focused crop |
| Tiramisu Coffee | `/src/assets/images/drink_matcha_vietnamese_coffee_1795830723060.jpg` | Temporary category photo | Wide specialty coffee lineup — needs shop photo |

### Bakery — Tiramisu Cups & Cakes (5 items)

| Product | Image Path | Status | Uniqueness |
| --- | --- | --- | --- |
| Mascarpone Tiramisu | `/src/assets/images/products/product_mascarpone_tiramisu.jpg` | Temporary illustrative photo | Unique focused crop |
| Matcha Tiramisu | `/src/assets/images/products/product_matcha_tiramisu.jpg` | Temporary illustrative photo | Unique focused crop |
| Blueberry Tiramisu | `/src/assets/images/products/product_blueberry_tiramisu.jpg` | Temporary illustrative photo | Unique focused crop |
| Coffee Flan | `/src/assets/images/products/product_coffee_flan.jpg` | Temporary illustrative photo | Unique focused crop |
| Spiced Carrot Cake | `/src/assets/images/products/product_carrot_cake.jpg` | Temporary illustrative photo | Unique focused crop |

### Bakery — Pastries & Savory Buns (6 items)

| Product | Image Path | Status | Uniqueness |
| --- | --- | --- | --- |
| Garlic Butter Croissant | `/src/assets/images/products/product_garlic_butter_croissant.jpg` | Temporary illustrative photo | Unique focused crop |
| Caramelized Egg Tart | `/src/assets/images/products/product_caramelized_egg_tart.jpg` | Temporary illustrative photo | Unique focused crop |
| BBQ Pork Bun | `/src/assets/images/products/product_bbq_pork_bun.jpg` | Temporary illustrative photo | Unique focused crop |
| Teriyaki Chicken Bun | `/src/assets/images/products/product_teriyaki_chicken_bun.jpg` | Temporary illustrative photo | Unique focused crop |
| Spring in Town Pastry | `/src/assets/images/signature_bakery_pastries_1795828554877.jpg` | Temporary category photo | Wide bakery showcase — needs shop photo |
| Giant Crab Cheese Pastry | `/src/assets/images/products/product_crab_cheese_pastry.jpg` | Temporary illustrative photo | Unique focused crop |

---

## How to Swap in Authentic Shop Photography

1. Drop approved original JPG/WebP photos from Carrot Bakes & Boba into `/src/assets/images/products/` using matching filenames (e.g., `product_original_milk_tea.jpg`) or add new paths in `src/data/siteConfig.ts`.
2. In `src/data/siteConfig.ts`, flip `isAuthenticBusinessPhoto: true` and update `sourceLabel` to `'Authentic Carrot Bakes & Boba photograph'`.
3. In `src/data/menuData.ts`, set `isPlaceholderImage: false` on each updated menu item.
