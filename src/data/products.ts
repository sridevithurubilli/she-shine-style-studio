import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";
import product9 from "@/assets/product-9.jpg";
import product10 from "@/assets/product-10.jpg";
import product11 from "@/assets/product-11.jpg";
import product12 from "@/assets/product-12.jpg";
import product13 from "@/assets/product-13.jpg";
import product14 from "@/assets/product-14.jpg";
import product15 from "@/assets/product-15.jpg";
import product16 from "@/assets/product-16.jpg";
import product17 from "@/assets/product-17.jpg";
import product18 from "@/assets/product-18.jpg";
import product19 from "@/assets/product-19.jpg";
import product20 from "@/assets/product-20.jpg";
import product21 from "@/assets/product-21.jpg";
import product22 from "@/assets/product-22.jpg";
import product23 from "@/assets/product-23.jpg";
import product24 from "@/assets/product-24.jpg";
import product25 from "@/assets/product-25.jpg";
import product26 from "@/assets/product-26.jpg";
import product27 from "@/assets/product-27.jpg";
import product28 from "@/assets/product-28.jpg";
import product29 from "@/assets/product-29.jpg";
import product30 from "@/assets/product-30.jpg";
import product31 from "@/assets/product-31.jpg";
import product32 from "@/assets/product-32.jpg";
import product33 from "@/assets/product-33.jpg";
import product34 from "@/assets/product-34.jpg";
import product35 from "@/assets/product-35.jpg";
import product36 from "@/assets/product-36.jpg";
import product37 from "@/assets/product-37.jpg";
import product38 from "@/assets/product-38.jpg";
import product39 from "@/assets/product-39.jpg";
import product40 from "@/assets/product-40.jpg";
import product41 from "@/assets/product-41.jpg";
import product42 from "@/assets/product-42.jpg";
import product43 from "@/assets/product-43.jpg";
import product44 from "@/assets/product-44.jpg";
import product46 from "@/assets/product-46.jpg";
import product47 from "@/assets/product-47.jpg";
import product48 from "@/assets/product-48.jpg";
import product49 from "@/assets/product-49.jpg";
import product52 from "@/assets/product-52.jpg";
import product53 from "@/assets/product-53.jpg";
import product54 from "@/assets/product-54.jpg";
import product55 from "@/assets/product-55.jpg";
import product56 from "@/assets/product-56.jpg";
import product57 from "@/assets/product-57.jpg";
import product58 from "@/assets/product-58.jpg";
import product59 from "@/assets/product-59.jpg";
import product60 from "@/assets/product-60.jpg";
import product61 from "@/assets/product-61.jpg";
import product62 from "@/assets/product-62.jpg";
import product63 from "@/assets/product-63.jpg";
import product64 from "@/assets/product-64.jpg";
import product65 from "@/assets/product-65.jpg";
import product66 from "@/assets/product-66.jpg";
import product67 from "@/assets/product-67.jpg";
import product68 from "@/assets/product-68.jpg";
import product69 from "@/assets/product-69.jpg";
import product70 from "@/assets/product-70.jpg";
import product71 from "@/assets/product-71.jpg";
import product72 from "@/assets/product-72.jpg";
import product73 from "@/assets/product-73.jpg";
import product74 from "@/assets/product-74.jpg";
import product75 from "@/assets/product-75.jpg";
import product76 from "@/assets/product-76.jpg";
import product77 from "@/assets/product-77.jpg";
import product78 from "@/assets/product-78.jpg";
import product79 from "@/assets/product-79.jpg";
import product80 from "@/assets/product-80.jpg";
import product81 from "@/assets/product-81.jpg";
import product82 from "@/assets/product-82.jpg";
import product83 from "@/assets/product-83.jpg";
import product84 from "@/assets/product-84.jpg";
import product85 from "@/assets/product-85.jpg";
import product86 from "@/assets/product-86.jpg";
import product87 from "@/assets/product-87.jpg";
import product88 from "@/assets/product-88.jpg";
import product89 from "@/assets/product-89.jpg";
import product90 from "@/assets/product-90.jpg";

import catHairAccessories from "@/assets/cat-hair-accessories.jpg";
import catFashionJewelry from "@/assets/cat-fashion-jewelry.jpg";
import catAntiTarnish from "@/assets/cat-anti-tarnish.jpg";
import catTraditional from "@/assets/cat-traditional.jpg";
import catCosmetics from "@/assets/cat-cosmetics.jpg";
import catKids from "@/assets/cat-kids.jpg";
import catKoreanTrending from "@/assets/cat-korean-trending.jpg";
import catDecorativeGifts from "@/assets/cat-decorative-gifts.jpg";
import catComboBudget from "@/assets/cat-combo-budget.jpg";

export type CategoryId =
  | "hair-accessories"
  | "fashion-jewelry"
  | "anti-tarnish"
  | "traditional-jewelry"
  | "cosmetics"
  | "kids-collection"
  | "korean-trending"
  | "decorative-gifts"
  | "combo-budget";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: CategoryId;
  image: string;
  description: string;
  rating: number;
  reviews: number;
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  // ========== HAIR ACCESSORIES (10) ==========
  { id: 1, name: "Pearl Blossom Hair Clip", price: 79, originalPrice: 120, category: "hair-accessories", image: product1, description: "Elegant pearl cluster hair clip with gold-tone finish. Perfect for adding sophistication to any hairstyle.", rating: 4.8, reviews: 124, isBestseller: true },
  { id: 2, name: "Satin Dream Scrunchie", price: 55, category: "hair-accessories", image: product2, description: "Soft satin scrunchie in pastel peach. Gentle on hair, prevents breakage and creasing.", rating: 4.6, reviews: 89 },
  { id: 3, name: "Rainbow Spiral Bands Set", price: 65, originalPrice: 99, category: "hair-accessories", image: product3, description: "Set of 5 colorful spiral rubber bands. No-tangle, no-crease design.", rating: 4.5, reviews: 203, isBestseller: true },
  { id: 4, name: "Golden Butterfly Clip", price: 89, originalPrice: 130, category: "hair-accessories", image: product4, description: "Stunning gold butterfly hair clip with pearl accents. A statement piece.", rating: 4.9, reviews: 67, isNew: true },
  { id: 5, name: "Pink Bow Hair Clip", price: 59, category: "hair-accessories", image: product5, description: "Adorable pink bow clip made with premium ribbon. Perfect for casual outings.", rating: 4.7, reviews: 156 },
  { id: 6, name: "Floral Garden Scrunchie", price: 55, category: "hair-accessories", image: product6, description: "Beautiful floral print scrunchie. Romantic vintage-inspired design.", rating: 4.4, reviews: 92, isNew: true },
  { id: 8, name: "Pastel Claw Clips Set", price: 75, category: "hair-accessories", image: product8, description: "Set of 6 mini claw clips in pastel candy colors. Strong grip for half-up styles.", rating: 4.6, reviews: 178 },
  { id: 18, name: "Velvet Scrunchie Set", price: 69, category: "hair-accessories", image: product18, description: "Rich velvet scrunchies in burgundy and navy. Luxurious feel, gentle on hair.", rating: 4.7, reviews: 143 },
  { id: 19, name: "Knotted Headband Pink", price: 65, category: "hair-accessories", image: product19, description: "Trendy knotted fabric headband in pastel pink. Comfortable all-day wear.", rating: 4.5, reviews: 98, isNew: true },
  { id: 20, name: "Gold Snap Clips Set", price: 59, originalPrice: 89, category: "hair-accessories", image: product20, description: "Minimalist gold snap clips set. Sleek tic-tac design for everyday styling.", rating: 4.6, reviews: 187 },

  // ========== FASHION JEWELRY (10) ==========
  { id: 9, name: "Pearl Stud Earrings", price: 69, category: "fashion-jewelry", image: product9, description: "Elegant gold-tone pearl stud earrings. Korean minimalist style for daily wear.", rating: 4.8, reviews: 210, isBestseller: true },
  { id: 10, name: "Layered Pendant Necklace", price: 89, originalPrice: 130, category: "fashion-jewelry", image: product10, description: "Beautiful layered gold pendant necklace. Minimalist design for any outfit.", rating: 4.7, reviews: 145, isNew: true },
  { id: 21, name: "Crystal Drop Earrings", price: 79, category: "fashion-jewelry", image: product21, description: "Korean minimalist crystal drop hanging earrings. Sparkles beautifully in light.", rating: 4.8, reviews: 132 },
  { id: 22, name: "Gold Charm Bracelet", price: 85, originalPrice: 120, category: "fashion-jewelry", image: product22, description: "Delicate gold charm bracelet with starfish and heart pendants.", rating: 4.6, reviews: 98 },
  { id: 23, name: "Simple Gold Chain", price: 69, category: "fashion-jewelry", image: product23, description: "Simple layered gold chain necklace with teardrop pendant. Daily wear essential.", rating: 4.5, reviews: 176, isBestseller: true },
  { id: 24, name: "Pearl Flower Studs", price: 59, category: "fashion-jewelry", image: product24, description: "Delicate pearl flower stud earrings. Classic design that goes with everything.", rating: 4.7, reviews: 201 },
  { id: 25, name: "Letter Pendant Necklace", price: 75, category: "fashion-jewelry", image: product25, description: "Personalized gold letter pendant necklace. Initial 'A' design, minimalist style.", rating: 4.6, reviews: 89, isNew: true },
  { id: 26, name: "Beaded Bracelet Set", price: 65, category: "fashion-jewelry", image: product26, description: "Colorful beaded bracelet set. Trendy stacked look for casual styling.", rating: 4.4, reviews: 156 },
  { id: 27, name: "Lotus Pendant Necklace", price: 89, originalPrice: 130, category: "fashion-jewelry", image: product27, description: "Beautiful gold lotus flower pendant on delicate chain. Symbol of purity.", rating: 4.9, reviews: 78 },
  { id: 28, name: "Gold Hoop Earrings", price: 69, category: "fashion-jewelry", image: product28, description: "Classic gold hoop earrings. Medium size, versatile for any occasion.", rating: 4.7, reviews: 223, isBestseller: true },
  { id: 29, name: "Layered Fashion Chains", price: 95, originalPrice: 140, category: "fashion-jewelry", image: product29, description: "Multi-strand layered gold fashion chains. Bold statement necklace.", rating: 4.6, reviews: 67, isNew: true },

  // ========== ANTI-TARNISH JEWELRY (10) ==========
  { id: 11, name: "Anti-Tarnish Gold Bracelet", price: 99, originalPrice: 150, category: "anti-tarnish", image: product11, description: "Premium anti-tarnish gold chain bracelet. Water-resistant, long-lasting shine.", rating: 4.9, reviews: 87, isBestseller: true },
  { id: 30, name: "AT Crystal Stud Earrings", price: 89, category: "anti-tarnish", image: product30, description: "Premium anti-tarnish crystal stud earrings. Brilliant sparkle that never fades.", rating: 4.8, reviews: 134 },
  { id: 31, name: "AT Gold Chain Necklace", price: 99, originalPrice: 150, category: "anti-tarnish", image: product31, description: "Anti-tarnish gold chain necklace. Waterproof, perfect for daily wear.", rating: 4.9, reviews: 98, isBestseller: true },
  { id: 32, name: "AT Gold Kada Bangle", price: 95, originalPrice: 140, category: "anti-tarnish", image: product32, description: "Premium anti-tarnish gold kada bangle with ruby accents. Stunning craftsmanship.", rating: 4.8, reviews: 76 },
  { id: 33, name: "AT Jewelry Set (3pc)", price: 99, originalPrice: 180, category: "anti-tarnish", image: product33, description: "Complete anti-tarnish set: necklace, bracelet & earrings in gift box.", rating: 4.9, reviews: 112, isNew: true },
  { id: 34, name: "AT Rose Gold Heart Pendant", price: 85, category: "anti-tarnish", image: product34, description: "Rose gold heart pendant chain. Anti-tarnish finish, perfect gift for loved ones.", rating: 4.7, reviews: 145 },
  { id: 35, name: "AT Stackable Rings Set", price: 89, originalPrice: 130, category: "anti-tarnish", image: product35, description: "Set of 3 anti-tarnish gold stackable rings with crystals. Mix and match style.", rating: 4.8, reviews: 67, isNew: true },
  { id: 36, name: "AT Gold Anklet Chain", price: 79, category: "anti-tarnish", image: product36, description: "Delicate anti-tarnish gold anklet with charm drops. Water-resistant for beach wear.", rating: 4.6, reviews: 89 },
  { id: 37, name: "AT Crystal Drop Earrings", price: 95, originalPrice: 140, category: "anti-tarnish", image: product37, description: "Premium anti-tarnish crystal drop earrings. Elegant design for special occasions.", rating: 4.9, reviews: 56 },
  { id: 38, name: "AT Gold Hoop Earrings", price: 85, category: "anti-tarnish", image: product38, description: "Thick anti-tarnish gold hoop earrings. Premium quality, never loses shine.", rating: 4.8, reviews: 178, isBestseller: true },
  { id: 39, name: "AT Tennis Bracelet", price: 99, originalPrice: 160, category: "anti-tarnish", image: product39, description: "Sparkling anti-tarnish tennis bracelet with crystal stones. Premium quality.", rating: 4.9, reviews: 45 },
  { id: 40, name: "AT Layered Chain Necklace", price: 99, originalPrice: 150, category: "anti-tarnish", image: product40, description: "Multi-layer anti-tarnish gold chain necklace. Bold statement piece.", rating: 4.7, reviews: 34, isNew: true },

  // ========== TRADITIONAL JEWELRY (10) ==========
  { id: 12, name: "Black Beads Mangalsutra", price: 95, originalPrice: 140, category: "traditional-jewelry", image: product12, description: "Traditional black beads mangalsutra with gold pendant. Ethnic beauty.", rating: 4.8, reviews: 112, isBestseller: true },
  { id: 41, name: "Temple Necklace Set", price: 99, originalPrice: 150, category: "traditional-jewelry", image: product41, description: "Grand temple jewelry necklace with red stones and earrings. Festival special.", rating: 4.9, reviews: 87, isBestseller: true },
  { id: 42, name: "Gold Jhumka Earrings", price: 89, category: "traditional-jewelry", image: product42, description: "Traditional gold jhumka earrings with pearl drops. Intricate meenakari work.", rating: 4.8, reviews: 156 },
  { id: 43, name: "Meenakari Bangles Set", price: 95, originalPrice: 140, category: "traditional-jewelry", image: product43, description: "Set of 4 traditional gold bangles with meenakari work. Festive special.", rating: 4.7, reviews: 98 },
  { id: 44, name: "Festival Necklace Set", price: 99, originalPrice: 160, category: "traditional-jewelry", image: product44, description: "Grand festival necklace set with jhumka earrings. Traditional gold design.", rating: 4.9, reviews: 67, isNew: true },
  { id: 46, name: "Bridal Maang Tikka Set", price: 89, originalPrice: 130, category: "traditional-jewelry", image: product46, description: "Traditional maang tikka with choker necklace set. Bridal special design.", rating: 4.8, reviews: 45 },
  { id: 47, name: "Gold Toe Rings Set", price: 65, category: "traditional-jewelry", image: product47, description: "Set of 4 traditional gold toe rings. Adjustable, intricate carved design.", rating: 4.5, reviews: 134 },
  { id: 48, name: "Bridal Hair Chain Pin", price: 95, originalPrice: 140, category: "traditional-jewelry", image: product48, description: "Traditional gold hair pin with chains. Elegant bridal hair accessory.", rating: 4.9, reviews: 56, isNew: true },
  { id: 49, name: "Gold Choker Necklace", price: 99, originalPrice: 150, category: "traditional-jewelry", image: product49, description: "Traditional gold choker necklace with layered design. Wedding special.", rating: 4.8, reviews: 89, isBestseller: true },
  { id: 50, name: "Ethnic Earrings Set", price: 75, category: "traditional-jewelry", image: product42, description: "Traditional ethnic jhumka earrings with colorful stones. Festive wear.", rating: 4.6, reviews: 112 },

  // ========== COSMETICS & BEAUTY (10) ==========
  { id: 13, name: "Lip Liner Pencil Set", price: 79, originalPrice: 120, category: "cosmetics", image: product13, description: "Set of 6 lip liner and eyebrow pencils in trendy shades. Long-lasting formula.", rating: 4.5, reviews: 98, isNew: true },
  { id: 52, name: "Eyebrow Pencil Set", price: 65, category: "cosmetics", image: product52, description: "Professional eyebrow and eyeliner pencil set. Smooth application, all-day wear.", rating: 4.6, reviews: 145 },
  { id: 53, name: "Floral Press-On Nails", price: 89, originalPrice: 130, category: "cosmetics", image: product53, description: "Beautiful floral design press-on nails kit. 24 pieces, easy application.", rating: 4.7, reviews: 87, isBestseller: true },
  { id: 54, name: "Makeup Brush Set", price: 85, category: "cosmetics", image: product54, description: "6-piece makeup brush set with pink handles. Soft bristles for flawless application.", rating: 4.6, reviews: 167 },
  { id: 55, name: "Rose Gold Compact Mirror", price: 69, category: "cosmetics", image: product55, description: "Elegant rose gold compact mirror. Dual-sided with magnification.", rating: 4.8, reviews: 134, isBestseller: true },
  { id: 56, name: "Beauty Blender Set", price: 59, category: "cosmetics", image: product56, description: "Set of 5 beauty blender sponges in pink and purple. Flawless makeup application.", rating: 4.5, reviews: 198 },
  { id: 57, name: "Pastel Lip Gloss Set", price: 75, originalPrice: 110, category: "cosmetics", image: product57, description: "6 pastel lip glosses in trendy shades. Glossy finish, non-sticky formula.", rating: 4.6, reviews: 112, isNew: true },
  { id: 58, name: "Colorful Comb Set", price: 55, category: "cosmetics", image: product58, description: "Set of colorful styling combs and tools. Perfect for all hair types.", rating: 4.4, reviews: 89 },
  { id: 59, name: "Pink Blush Compact", price: 79, category: "cosmetics", image: product59, description: "Soft pink blush compact palette. Buildable color, silky smooth texture.", rating: 4.7, reviews: 156 },
  { id: 60, name: "Rose Gold Eyelash Curler", price: 65, originalPrice: 95, category: "cosmetics", image: product60, description: "Premium rose gold eyelash curler. Perfect curl every time.", rating: 4.5, reviews: 78 },

  // ========== KIDS COLLECTION (10) ==========
  { id: 14, name: "Cartoon Clips Set", price: 59, category: "kids-collection", image: product14, description: "Adorable cartoon character hair clips. Cute fox and bunny designs.", rating: 4.7, reviews: 165, isBestseller: true },
  { id: 61, name: "Bunny Ears Headband Set", price: 69, category: "kids-collection", image: product61, description: "Cute bunny and cat ears headband set. Fun for kids parties and play.", rating: 4.8, reviews: 134, isNew: true },
  { id: 62, name: "Teddy Bear Keychain", price: 55, category: "kids-collection", image: product62, description: "Adorable plush teddy bear keychain with star charm. Cute bag accessory.", rating: 4.6, reviews: 189 },
  { id: 63, name: "Mini Rubber Bands Set", price: 50, category: "kids-collection", image: product63, description: "100+ colorful mini rubber bands in jar. Perfect for kids hairstyling.", rating: 4.5, reviews: 245, isBestseller: true },
  { id: 64, name: "Princess Tiara Crown", price: 89, originalPrice: 130, category: "kids-collection", image: product64, description: "Pink princess tiara crown with crystals. Perfect for birthday parties.", rating: 4.9, reviews: 98, isNew: true },
  { id: 65, name: "Unicorn Plush Keychain", price: 59, category: "kids-collection", image: product65, description: "Kawaii unicorn plush keychain. Colorful rainbow mane, bag charm accessory.", rating: 4.7, reviews: 167 },
  { id: 66, name: "Rainbow Butterfly Clips", price: 65, category: "kids-collection", image: product66, description: "Set of 4 colorful butterfly clips for kids. Vibrant rainbow designs.", rating: 4.6, reviews: 145 },
  { id: 67, name: "Kids Beaded Jewelry Set", price: 69, originalPrice: 99, category: "kids-collection", image: product67, description: "Colorful candy-colored beaded necklace and bracelet set for kids.", rating: 4.5, reviews: 112 },
  { id: 68, name: "Animal Paw Hair Clips", price: 55, category: "kids-collection", image: product68, description: "Cute animal paw shaped hair clips set. Bear and cat designs, colorful.", rating: 4.7, reviews: 178 },
  { id: 100, name: "Kids Fancy Clips Pack", price: 65, originalPrice: 95, category: "kids-collection", image: product66, description: "Assorted fancy clips pack for kids. Mix of butterflies, bows and flowers.", rating: 4.6, reviews: 134 },

  // ========== KOREAN & TRENDING (10) ==========
  { id: 7, name: "Crystal Snowflake Pin", price: 99, originalPrice: 150, category: "korean-trending", image: product7, description: "Rose gold crystal hair pin with snowflake design. Perfect for weddings.", rating: 4.9, reviews: 45, isNew: true },
  { id: 15, name: "Pastel Scrunchie & Clip Set", price: 75, category: "korean-trending", image: product15, description: "Korean aesthetic pastel scrunchies with matching gold clips.", rating: 4.6, reviews: 134, isNew: true },
  { id: 69, name: "Minimal Stacking Rings", price: 79, category: "korean-trending", image: product69, description: "Dainty gold stacking rings set. Korean minimalist style, everyday elegance.", rating: 4.8, reviews: 156, isBestseller: true },
  { id: 70, name: "Butterfly Claw Clip", price: 65, category: "korean-trending", image: product70, description: "Korean style butterfly hair claw clip. Transparent pastel design, aesthetic look.", rating: 4.7, reviews: 198 },
  { id: 71, name: "Pearl Hair Pins Set", price: 69, category: "korean-trending", image: product71, description: "Korean minimalist pearl hair pins. Dainty accessories for elegant hairstyles.", rating: 4.8, reviews: 145 },
  { id: 72, name: "Flower Stud Earrings", price: 55, category: "korean-trending", image: product72, description: "Korean pastel pink flower stud earrings. Cute kawaii style, daily wear.", rating: 4.6, reviews: 189, isBestseller: true },
  { id: 73, name: "Beaded Phone Charm", price: 65, category: "korean-trending", image: product73, description: "Korean aesthetic pastel beaded phone charm strap. Instagram trending accessory.", rating: 4.5, reviews: 234, isNew: true },
  { id: 74, name: "Star & Moon Earrings", price: 69, category: "korean-trending", image: product74, description: "Korean star and moon asymmetric earrings set. Trendy minimalist studs.", rating: 4.7, reviews: 112 },
  { id: 75, name: "Acrylic Claw Clips Set", price: 75, originalPrice: 110, category: "korean-trending", image: product75, description: "Set of 4 colorful acrylic claw clips. Y2K aesthetic, Korean trendy style.", rating: 4.6, reviews: 167, isNew: true },
  { id: 76, name: "Heart Chain Bracelet", price: 69, category: "korean-trending", image: product76, description: "Korean style gold chain bracelet with heart pendant. Minimal and cute.", rating: 4.7, reviews: 145 },

  // ========== DECORATIVE & GIFTS (10) ==========
  { id: 16, name: "Floral Hair Clips Gift Set", price: 89, originalPrice: 130, category: "decorative-gifts", image: product16, description: "Beautiful artificial flower clips set. Perfect for weddings and parties.", rating: 4.8, reviews: 76, isNew: true },
  { id: 77, name: "Jasmine Flower Garland", price: 65, category: "decorative-gifts", image: product77, description: "Artificial jasmine flower garland string. Wedding & pooja decoration.", rating: 4.6, reviews: 134 },
  { id: 78, name: "Accessories Gift Box", price: 99, originalPrice: 150, category: "decorative-gifts", image: product78, description: "Curated accessories gift box with ribbon. Perfect birthday or festival gift.", rating: 4.7, reviews: 89, isBestseller: true },
  { id: 79, name: "Pearl Hair Vine (Bridal)", price: 95, originalPrice: 140, category: "decorative-gifts", image: product79, description: "Decorative pearl hair vine for brides. Crystals and pearls, elegant design.", rating: 4.9, reviews: 56 },
  { id: 80, name: "Crystal Brooch Pin", price: 79, category: "decorative-gifts", image: product80, description: "Fancy crystal and pearl brooch pin. Statement accessory for sarees & suits.", rating: 4.8, reviews: 98 },
  { id: 81, name: "Floral Crown Headband", price: 85, category: "decorative-gifts", image: product81, description: "Colorful floral crown headband. Perfect for parties, photoshoots & festivals.", rating: 4.7, reviews: 123, isNew: true },
  { id: 82, name: "Crystal Hair Comb", price: 89, originalPrice: 130, category: "decorative-gifts", image: product82, description: "Decorative crystal hair comb for weddings. Stunning bridal hair accessory.", rating: 4.9, reviews: 67, isBestseller: true },
  { id: 83, name: "Festival Rakhi Set", price: 75, category: "decorative-gifts", image: product83, description: "Decorative festival rakhi bracelet. Colorful thread with gold accents.", rating: 4.5, reviews: 112 },
  { id: 101, name: "Gift Combo Clips Set", price: 79, originalPrice: 120, category: "decorative-gifts", image: product16, description: "Decorated clips set in gift packaging. Perfect for gifting occasions.", rating: 4.6, reviews: 78 },
  { id: 102, name: "Wedding Hair Pin Set", price: 95, originalPrice: 140, category: "decorative-gifts", image: product79, description: "Set of 3 pearl vine hair pins for weddings. Elegant bridal collection.", rating: 4.8, reviews: 45 },

  // ========== COMBO & BUDGET (10) ==========
  { id: 17, name: "Mixed Accessories Combo", price: 99, originalPrice: 180, category: "combo-budget", image: product17, description: "Value combo pack with scrunchies, clips, and rubber bands. Daily use.", rating: 4.5, reviews: 220, isBestseller: true },
  { id: 84, name: "Colorful Clips Variety Pack", price: 69, originalPrice: 110, category: "combo-budget", image: product84, description: "Assorted colorful bobby pins and snap clips bundle. 20+ pieces.", rating: 4.4, reviews: 198 },
  { id: 85, name: "Scrunchie 10-Pack Combo", price: 89, originalPrice: 150, category: "combo-budget", image: product85, description: "10 assorted color scrunchies combo. Satin, velvet & cotton mix.", rating: 4.6, reviews: 245, isBestseller: true },
  { id: 86, name: "Earrings Variety Pack", price: 99, originalPrice: 160, category: "combo-budget", image: product86, description: "12 pairs of assorted earrings - studs, hoops & danglers combo set.", rating: 4.5, reviews: 167, isNew: true },
  { id: 87, name: "Hair Starter Kit", price: 95, originalPrice: 150, category: "combo-budget", image: product87, description: "Complete hair accessories kit in pouch: clips, scrunchies, bands & headband.", rating: 4.7, reviews: 134, isNew: true },
  { id: 88, name: "Surprise Gift Bag", price: 79, originalPrice: 130, category: "combo-budget", image: product88, description: "Mystery surprise bag with mixed accessories. Great value, fun unboxing!", rating: 4.3, reviews: 212 },
  { id: 89, name: "Mini Claw Clips 20-Pack", price: 65, originalPrice: 99, category: "combo-budget", image: product89, description: "20 mini jaw clips in rainbow colors. Small size, strong grip.", rating: 4.5, reviews: 289, isBestseller: true },
  { id: 90, name: "Budget Jewelry Combo Set", price: 99, originalPrice: 170, category: "combo-budget", image: product90, description: "Necklace + earrings combo set. Affordable fashion jewelry bundle.", rating: 4.6, reviews: 123 },
  { id: 103, name: "Rubber Band Bundle 50pc", price: 55, category: "combo-budget", image: product3, description: "50 colorful rubber bands in mixed sizes. Budget-friendly hair essentials.", rating: 4.4, reviews: 312 },
  { id: 104, name: "Kids Accessories Combo", price: 79, originalPrice: 120, category: "combo-budget", image: product63, description: "Kids hair accessories combo - clips, bands & scrunchies. Fun colors!", rating: 4.5, reviews: 178 },
];

export const categories = [
  { id: "hair-accessories" as CategoryId, name: "🎀 Hair Accessories", slug: "hair-accessories", image: catHairAccessories },
  { id: "fashion-jewelry" as CategoryId, name: "💎 Fashion Jewelry", slug: "fashion-jewelry", image: catFashionJewelry },
  { id: "anti-tarnish" as CategoryId, name: "✨ Anti-Tarnish", slug: "anti-tarnish", image: catAntiTarnish },
  { id: "traditional-jewelry" as CategoryId, name: "👑 Traditional", slug: "traditional-jewelry", image: catTraditional },
  { id: "cosmetics" as CategoryId, name: "💄 Cosmetics", slug: "cosmetics", image: catCosmetics },
  { id: "kids-collection" as CategoryId, name: "🎁 Kids Collection", slug: "kids-collection", image: catKids },
  { id: "korean-trending" as CategoryId, name: "🌸 Korean & Trending", slug: "korean-trending", image: catKoreanTrending },
  { id: "decorative-gifts" as CategoryId, name: "🌼 Decorative & Gifts", slug: "decorative-gifts", image: catDecorativeGifts },
  { id: "combo-budget" as CategoryId, name: "🧺 Combo & Budget", slug: "combo-budget", image: catComboBudget },
];
