export type CategoryName =
  | 'Bangles'
  | 'Necklaces'
  | 'Rings'
  | 'Earrings'
  | 'Pendants'
  | 'Chains'
  | 'Bracelets'
  | 'Diamonds';

export interface Product {
  id: string;
  sku: string;
  title: string;
  category: CategoryName;
  categorySlug: string;
  weight: string;
  karat: string;
  stones: string;
  description: string;
  designDetails: string;
  materials: string[];
  image: string;
  surfaceStyle: 'dark_slate' | 'warm_travertine';
  featured: boolean;
  isSpotlight?: boolean;
}

export interface CategoryInfo {
  id: number;
  name: CategoryName;
  slug: string;
  displayTitle: string;
  tagline: string;
  description: string;
  coverImage: string;
}

export interface ShootSeries {
  seriesId: string;
  modelName: string;
  subtitle: string;
  description: string;
  folderName: string;
  previewCount: number;
  galleryCount: number;
}

export const BRAND = {
  name: 'Haroon Nadeem Jewellers',
  shortName: 'HAROON NADEEM',
  subtitle: 'Gold Chain & Jewellery Designer',
  tagline: 'Purity, Craftsmanship & Transparency',
  address: 'E-2567-68, Suha Bazar, Rang Mahal, Lahore, Pakistan',
  shortAddress: 'Suha Bazar, Rang Mahal, Lahore',
  phone: '042-1111-0-9999',
  phoneHref: 'tel:+9242111109999',
  whatsapp: '0321-345-8888',
  whatsappDigits: '923213458888',
  email: 'info@haroonnadeemjewellers.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=E%20Rang%20Mahal%202567%2C%2068%20Suha%20Bazar%2C%20Walled%20City%20of%20Lahore%2C%20Lahore%2C%2054000%2C%20Pakistan&output=embed',
  hours: [
    { day: 'Mon – Thu', time: '10:00am – 10:00pm' },
    { day: 'Friday', time: '09:30am – 11:00pm' },
    { day: 'Saturday', time: '10:00am – 10:00pm' },
    { day: 'Sunday', time: 'Showroom Closed' },
  ],
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/haroonnadeemjewellers/' },
    { name: 'Facebook', url: 'https://www.facebook.com/OfficialHaroonNadeemJewellers/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@haroonnadeemjewellers' },
    { name: 'YouTube', url: 'https://www.youtube.com/@HNJewellersLahore' },
    { name: 'Threads', url: 'https://www.threads.com/@haroonnadeemjewellers' },
    { name: 'X', url: 'https://x.com/HNJewellersPK' },
  ],
  announcementItems: [
    '21K PURE GOLD, CRAFTED BY HAND IN LAHORE',
    'ZERO MAKING, POLISH, WASTAGE OR LABOUR CHARGES',
    '84% PURE GOLD BACK GUARANTEE',
    'SUHA BAZAR, RANG MAHAL, LAHORE',
    '37,000+ SIGNATURE PIECES CREATED',
    '15 YEARS OF CRAFTSMANSHIP & TRANSPARENCY',
  ],
};

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 1,
    name: 'Bangles',
    slug: 'bangles',
    displayTitle: 'Artisan Bangles',
    tagline: 'Grace in Every Gesture.',
    description:
      'Discover our collection of meticulously crafted pure gold bangles, created to bring timeless elegance to every occasion. From classic, graceful designs to intricate statement pieces, explore distinctive creations crafted to complement every expression of style.',
    coverImage: '/images/products/bangles_01_6a78298152d3bcab5e9dacc7.png',
  },
  {
    id: 2,
    name: 'Necklaces',
    slug: 'necklaces',
    displayTitle: 'Elegant Necklaces',
    tagline: 'Keep Brilliance Close to Your Heart.',
    description:
      'Discover our exquisite collection of pure gold necklaces, crafted with exceptional attention to detail. From graceful traditional styles to elaborate bridal statement designs, each creation is designed to enhance your elegance and make every occasion memorable.',
    coverImage: '/images/products/necklaces_04_6a7829b452d3bcab5e9daccd.png',
  },
  {
    id: 3,
    name: 'Rings',
    slug: 'rings',
    displayTitle: 'Signature Rings',
    tagline: 'A Promise of Perfection.',
    description:
      'Explore our diverse collection of rings, crafted in pure gold and complemented by exquisite gemstones and meticulous detailing. From elegant everyday designs to striking statement pieces, each ring is created to reflect your individuality and celebrate every special moment.',
    coverImage: '/images/products/rings_07_6a7829da52d3bcab5e9dacd1.png',
  },
  {
    id: 4,
    name: 'Earrings',
    slug: 'earrings',
    displayTitle: 'Radiant Earrings',
    tagline: 'Frame Your Features in Elegance.',
    description:
      'From classic studs to captivating statement jhumkas, our pure gold creations are crafted with exceptional detail and timeless appeal. Explore versatile designs that add refined elegance to every occasion, from graceful everyday moments to memorable celebrations.',
    coverImage: '/images/products/earrings_10_6a7827c952d3bcab5e9dacaf.png',
  },
  {
    id: 5,
    name: 'Pendants',
    slug: 'pendants',
    displayTitle: 'Unique Pendants',
    tagline: 'A Statement of Personal Expression.',
    description:
      'From meaningful everyday pieces to distinctive designs that capture attention, our pendants reflect individuality and refined taste. Each creation adds a graceful touch to your style, offering a perfect blend of charm, character, and elegance.',
    coverImage: '/images/products/pendants_13_6a786017593cdc637bc1551d.png',
  },
  {
    id: 6,
    name: 'Chains',
    slug: 'chains',
    displayTitle: 'Stylish Chains',
    tagline: 'A Touch of Timeless Sophistication.',
    description:
      'From classic gold chains to distinctive contemporary styles, our collection reflects refined craftsmanship and versatile appeal. Each piece is designed to add effortless charm to your look, whether worn alone or paired with your favourite jewellery.',
    coverImage: '/images/products/chains_16_6a786370593cdc637bc1553f.png',
  },
  {
    id: 7,
    name: 'Bracelets',
    slug: 'bracelets',
    displayTitle: 'Versatile Bracelets',
    tagline: 'A Graceful Touch of Individuality.',
    description:
      'Designed to complement every look, our bracelet collection offers a variety of styles crafted for effortless pairing and personal expression. From subtle elegance to captivating designs, each piece brings flexibility and charm to your jewellery collection.',
    coverImage: '/images/products/bracelets_19_6a7828d052d3bcab5e9dacc1.png',
  },
  {
    id: 8,
    name: 'Diamonds',
    slug: 'diamonds',
    displayTitle: 'Diamond Jewellery',
    tagline: 'A Celebration of Exceptional Brilliance.',
    description:
      'From elegant diamond accents to captivating bridal statement suites, our collection reflects refined artistry and remarkable beauty. Each creation is designed to illuminate special moments with a perfect balance of sophistication, sparkle, and timeless charm.',
    coverImage: '/images/products/diamonds_22_6a781e4852d3bcab5e9dac29.png',
  },
];

export const PRODUCTS: Product[] = [
  {
    "id": "6a78298152d3bcab5e9dacc7",
    "sku": "HNJ-BAN-001",
    "title": "Golden Heritage Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "weight": "22 Grams",
    "karat": "21K Pure Gold",
    "stones": "White Cubic Zirconia & Copper-Toned Accents",
    "description": "Sculpted from 22 grams of 21K pure gold in Rang Mahal, Lahore, these Golden Heritage Bangles pair timeless spiral-twist geometry with richly detailed ornamentation. Twin stone-set oval domes frame a delicate filigree rosette at the wrist, creating a tactile balance of strength and poise. Presented through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Matched pair of heavy rope-twist gold bangles featuring engraved cylindrical collars that transition into an ornate centerpiece. At the center, a pierced golden rosette sits flanked by twin domed oval beads encrusted with clusters of white stones and warm copper-toned detailing.",
    "materials": [
      "21K pure gold weighing 22 grams per pair",
      "Hand-twisted rope shanks with engraved collars and central rosette",
      "Clustered white cubic zirconia with warm rose-toned accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bangles_01_6a78298152d3bcab5e9dacc7.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": true
  },
  {
    "id": "6a78287a52d3bcab5e9dacbb",
    "sku": "HNJ-BAN-002",
    "title": "Sovereign Sphere Gold Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "weight": "24 Grams",
    "karat": "21K Pure Gold",
    "stones": "Pure Gold with Rhodium & Enamel Accents",
    "description": "Wrought from 24 grams of 21K pure gold in Rang Mahal, Lahore, these substantial bangles unite architectural twisted shanks with delicate spherical filigree. Two-tone floral motifs and subtle crimson collar accents lend quiet dimension to the warm gold luster. Backed by the Aurelle x Haroon Nadeem standard of pure value, with zero making, polish, wastage, or labour charges.",
    "designDetails": "Pair of substantial spiral-twisted gold bangles anchored by decorative flared collars with subtle rose-toned and crimson accents. At the crown of each bangle sits a large pierced spherical filigree bead flanked by twin ribbed gold globes and adorned with a two-tone white-and-gold floral motif.",
    "materials": [
      "21K pure gold weighing 24 grams per pair",
      "Spiral-twisted shanks with pierced central sphere and ribbed globes",
      "Two-tone rhodium floral motif with subtle crimson enamel accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bangles_02_6a78287a52d3bcab5e9dacbb.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a78272352d3bcab5e9dac9d",
    "sku": "HNJ-BAN-003",
    "title": "Pure Jaali Cuff Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Architectural precision defines these airy jaali cuff bangles, hand-pierced in Rang Mahal from pure 21K gold. Alternating ribbed pillars and geometric star-lattice windows balance substantial presence with weightless luminosity. Crafted by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Pair of wide, hinged box-clasp 21K gold cuff bangles combining vertical beaded and ribbed gold bars with diagonal geometric star-lattice jaali openwork panels. Sawtooth-beaded rims frame the crisp architectural bands, allowing light to filter through the intricate floral-star cutouts.",
    "materials": [
      "21K Pure Solid Gold",
      "Hinged box-clasp cuffs with geometric jaali openwork",
      "Pure Solid Gold \u2014 No Stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bangles_03_6a78272352d3bcab5e9dac9d.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a7829b452d3bcab5e9daccd",
    "sku": "HNJ-NEC-004",
    "title": "Crimson Medallion Bridal Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Faceted Rubies & Pear-Cut Ruby Drops",
    "description": "Forged in luminous 21K pure gold in Rang Mahal, Lahore, this bridal collar drapes across the collarbone like woven tapestry. Twin sunburst medallions anchored by deep crimson rubies lend regal architecture to traditional South Asian granulation work. Acquire this heirloom creation with the Aurelle x Haroon Nadeem guarantee of zero making, polish, wastage, or labour charges.",
    "designDetails": "Graduated bridal collar necklace composed of dense floral-rosette granulation and scalloped beadwork descending into a double-tiered circular medallion pendant. Each medallion centers on a round crimson ruby framed by a sunburst halo of gold spheres and finishes in a pear-shaped ruby drop, paired with matching oval-drop earrings.",
    "materials": [
      "21K pure gold bridal collar & matching earring suite",
      "Hand-assembled rosette granulation with double-tiered medallions",
      "Round faceted rubies and pear-cut crimson drops",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/necklaces_04_6a7829b452d3bcab5e9daccd.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a78282952d3bcab5e9dacb5",
    "sku": "HNJ-NEC-005",
    "title": "Exquisite Pearl Drop Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "White Cabochon Pearls & Faceted Rubies",
    "description": "Handcrafted in 21K pure gold in Rang Mahal, Lahore, this regal suite pairs luminous white cabochon centers with faceted ruby drops. Two-tone filigree wings sweep gracefully across the collar, uniting classic Mughal symmetry with crisp modern polish. Offered under the Aurelle x Haroon Nadeem promise of complete integrity\u2014zero making, polish, wastage, or labour charges.",
    "designDetails": "Sculpted gold collar necklace layered with scalloped coin borders and two-tone white-rhodium filigree wings sweeping toward a crimson floral centerpiece. An oval sunburst pendant below frames a luminous white cabochon center and terminates in a faceted ruby drop, paired with matching oval drop earrings.",
    "materials": [
      "21K pure hallmarked gold collar & matching drop earrings",
      "Scalloped coin collar with two-tone rhodium filigree wings",
      "Luminous white cabochon centers with faceted ruby drops",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/necklaces_05_6a78282952d3bcab5e9dacb5.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a78279652d3bcab5e9dacac",
    "sku": "HNJ-NEC-006",
    "title": "Golden Cascade Bridal Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Woven like liquid light in pure 21K gold, this Lahore bridal suite captures monumental grandeur without a single gemstone. Fine articulated chain fringes lend fluid movement to the bold geometric collar and matching chandelier earrings. Curated by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "This bridal 21K pure gold necklace curves into an intricate collar of vertical filigree arches and floral rosettes, anchored by a central sunburst medallion and a diamond-shaped drop fringed with fine golden chains. Matching chandelier earrings echo the tiered openwork floral silhouette and cascading chain tassels in pure sculpted gold.",
    "materials": [
      "21K Pure Solid Gold",
      "Tiered bridal collar & chandelier earrings with chain fringe",
      "Pure Solid Gold \u2014 No Stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/necklaces_06_6a78279652d3bcab5e9dacac.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a7829da52d3bcab5e9dacd1",
    "sku": "HNJ-RIN-007",
    "title": "Exquisite Navratan Dome Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Cabochon Emerald, Rubies & Clear Cubic Zirconia",
    "description": "An opulent study in form and colour, this sculptural 21K pure gold ring is hand-finished in Rang Mahal, Lahore with layered granulation and royal jewel tones. A luminous central emerald anchors four cardinal rubies amidst fine filigree petals, creating a commanding silhouette for celebratory evenings. True to Aurelle x Haroon Nadeem Jewellers, you pay strictly for the gold and stones with zero making charges.",
    "designDetails": "Sculpted domed cocktail ring featuring an intricate latticework shoulder band and a raised floral-medallion crown centered around an oval cabochon emerald. Surrounding the center are clustered gold microbeads, rhodium-accented petal bands set with clear stones, and four cabochon rubies positioned at the cardinal points.",
    "materials": [
      "21K pure hallmarked gold hand-finished in Lahore",
      "Domed filigree crown with microbead granulation and lattice shank",
      "Oval cabochon emerald, four rubies & clear cubic zirconia accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/rings_07_6a7829da52d3bcab5e9dacd1.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a7828a552d3bcab5e9dacbe",
    "sku": "HNJ-RIN-008",
    "title": "Golden Dream Floral Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Oval Ruby & Clear Cubic Zirconia",
    "description": "Radiating outward like a blooming lotus, the Golden Dream Ring is sculpted in 21K pure gold by heritage artisans in Lahore. A vibrant central ruby sits framed by twin stone halos and dimensional gold florets, offering unmistakable presence on the hand. Offered exclusively by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Oversized circular floral statement ring set on a smooth adjustable gold band, crowned with a vibrant oval ruby at its heart. Two concentric halos of bezel-set clear stones radiate outward into an ornate scalloped border of three-dimensional sculpted gold blossoms and microbead accents.",
    "materials": [
      "21K pure hallmarked gold with adjustable double-tab shank",
      "Three-dimensional floral rosette border with microbead accents",
      "Central oval ruby framed by two concentric clear stone halos",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/rings_08_6a7828a552d3bcab5e9dacbe.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a781fba52d3bcab5e9dac46",
    "sku": "HNJ-RIN-009",
    "title": "Emerald Blossom Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Emerald Cabochon & White Cubic Zirconia",
    "description": "Boldly proportioned yet finely granulated, this statement ring from Aurelle x Haroon Nadeem Jewellers turns 21K pure gold into wearable Lahore sculpture. Its luminous emerald heart and twelve bead-textured petals are offered at pure gold value with zero making or wastage charges.",
    "designDetails": "An oversized sculptural cocktail ring in yellow gold centered on a pear-shaped green emerald cabochon nestled inside a raised floral cluster paved with tiny white stones. Twelve dimensional granulated gold bead-dome petals, each centered with a flush-set round white accent stone, radiate outward around the central blossom.",
    "materials": [
      "21K Pure Gold high-relief granulated floral architecture",
      "Twelve dimensional bead-cluster petals around a domed center",
      "Pear-cut emerald cabochon & flush-set white cubic zirconia",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/rings_09_6a781fba52d3bcab5e9dac46.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a7827c952d3bcab5e9dacaf",
    "sku": "HNJ-EAR-010",
    "title": "Zari Filigree Gold Jhumkay",
    "category": "Earrings",
    "categorySlug": "earrings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Clear Cubic Zirconia & Rhodium Leaf Accents",
    "description": "Hand-carved in 21K pure gold by master artisans in Rang Mahal, Lahore, these Zari jhumkay balance architectural openwork with luminous motion. The two-tone leaf crest and pierced floral dome catch light from every angle, embodying heirloom grace with modern restraint. Offered under the Aurelle x Haroon Nadeem promise of complete transparency, with zero making, polish, wastage, or labour charges.",
    "designDetails": "Openwork leaf-and-scroll upper stud with rhodium-tipped leaves and bezel-set clear stones suspended above a classic bell-shaped dome jhumka. The dome is crafted in pierced floral scrollwork punctuated with bezel-set clear stones and bordered along the base by delicate scalloped gold filigree arches.",
    "materials": [
      "21K pure hallmarked gold crafted in Lahore",
      "Pierced floral scrollwork dome with scalloped filigree rim",
      "Clear cubic zirconia stones with two-tone rhodium leaf accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/earrings_10_6a7827c952d3bcab5e9dacaf.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a7827f152d3bcab5e9dacb2",
    "sku": "HNJ-EAR-011",
    "title": "Crimson Pearl Jhumkas",
    "category": "Earrings",
    "categorySlug": "earrings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Fuchsia Rubies, Seed Pearls & Clear Zirconia",
    "description": "Hand-crafted in the historic ateliers of Rang Mahal, Lahore, these regal jhumkas balance architectural gold leafwork with the luminous warmth of seed pearls and crimson rubies. Every curve of the bell dome reflects centuries of heritage artistry distilled into pure 21K gold. Offered through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Triangular sculpted 21K gold studs formed from embossed leaves and filigree scrolls frame a central teardrop fuchsia ruby above a round clear zirconia and flanking ruby cabochons. Each suspended bell-shaped jhumka dome pairs four upper rows of micro seed pearls and a middle band of bezel-set fuchsia rubies with carved gold leaf reliefs and a scalloped beaded rim.",
    "materials": [
      "21K Pure Solid Gold",
      "Hand-carved leaf filigree & scalloped jhumka dome",
      "Fuchsia cabochon rubies, seed pearls & clear zirconia",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/earrings_11_6a7827f152d3bcab5e9dacb2.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a7824da52d3bcab5e9dac87",
    "sku": "HNJ-EAR-012",
    "title": "Heritage Ruby Jhumka Earrings",
    "category": "Earrings",
    "categorySlug": "earrings",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pear-Cut Rubies & Cubic Zirconia",
    "description": "Steeped in South Asian royal tradition, these 21K pure gold jhumkas unite sculpted botanical relief with the deep warmth of pear-cut rubies. Hand-assembled in Lahore, their articulated bell domes move gracefully while preserving crisp architectural detail. Presented by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Traditional heritage jhumka earrings featuring a diamond-shaped floral surmount of sculpted gold leaves set around a central bezel-mounted pear-cut ruby and tiny white cubic zirconia accents. Suspended beneath each surmount is an ornate bell-shaped dome decorated with vertical embossed petal ribs, white stone highlights, and a scalloped beaded rim.",
    "materials": [
      "21K solid hallmarked pure gold",
      "Handcrafted leaf surmount & ribbed bell jhumka dome",
      "Bezel-set pear-cut rubies & cubic zirconia accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/earrings_12_6a7824da52d3bcab5e9dac87.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a786017593cdc637bc1551d",
    "sku": "HNJ-PEN-013",
    "title": "Gulab Meenakari Pendant Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Crimson Meenakari Enamel & Gold Granulation",
    "description": "A celebration of heritage color and precision, this radial medallion suite pairs luminous 21K gold filigree with hand-fired crimson meenakari. Created by master artisans in Lahore, it offers heirloom brilliance for festive evenings with zero making, polish, or labour charges.",
    "designDetails": "Circular lotus-medallion pendant on a fine cable chain with matching drop earrings, each inlaid with radial crimson-red meenakari enamel petals and delicate white-and-emerald dot accents. Framed by a continuous halo of spherical gold rava beads and topped with matching red-enameled teardrop bails and stud clasps.",
    "materials": [
      "21K pure gold pendant & earring set",
      "Hand-fired crimson meenakari lotus motif",
      "Granulated gold bead halo & fine chain",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/pendants_13_6a786017593cdc637bc1551d.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a786038593cdc637bc15520",
    "sku": "HNJ-PEN-014",
    "title": "Gilded Blossom Rosette Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Radiating like a sculpted golden bloom, this 21K pure gold pendant and stud ensemble balances delicate open geometry with tactile granulation. Every textured disc catches ambient light with an understated shimmer, reflecting centuries of Lahore goldsmithing heritage. Curated with Aurelle x Haroon Nadeem Jewellers' hallmark transparency of zero making charges.",
    "designDetails": "A circular rosette pendant suspended from a tapered V-shaped textured bail on a slim wheat chain, accompanied by matching circular stud earrings. Each piece centers on a domed granulated gold disc encircled by an openwork spoke ring and an outer halo of twelve diamond-cut textured golden spheres.",
    "materials": [
      "21K solid hallmarked pure gold",
      "Clustered rosette motif with granulated gold discs",
      "Diamond-cut shimmer finish \u2014 pure gold with no stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/pendants_14_6a786038593cdc637bc15520.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a785fc9593cdc637bc15517",
    "sku": "HNJ-PEN-015",
    "title": "Golden Mandala Filigree Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Whisper-light yet richly detailed, this 21K pure gold mandala pendant and stud set captures the poise of classical Lahore filigree. Concentric petals and scalloped lacework create luminous negative space against the skin. Offered by Aurelle x Haroon Nadeem Jewellers with complete value purity and zero making charges.",
    "designDetails": "A circular mandala pendant on a fine gold chain paired with matching round stud earrings. The openwork design features a central floral hub surrounded by delicate sunburst spokes and a wide lace-like filigree border edged with scalloped trefoil arches, hanging from an embossed V-shaped bail.",
    "materials": [
      "21K solid hallmarked pure gold",
      "Openwork sunburst mandala & scalloped lace filigree",
      "Hand-finished pure gold \u2014 no stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/pendants_15_6a785fc9593cdc637bc15517.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a786370593cdc637bc1553f",
    "sku": "HNJ-CHA-016",
    "title": "Timeless Rolo Link Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Effortlessly understated, this timeless rolo chain distills everyday luxury into pure, rhythmic gold links. Hand-finished in Lahore from solid 21K gold, it rests lightly on the skin as an enduring signature piece offered with zero making charges.",
    "designDetails": "Single-strand classic rolo chain composed of uniform, rounded interlocking circular gold links with smooth, high-polish inner and outer contours. Designed to drape cleanly along the collarbone in a balanced medium-gauge silhouette.",
    "materials": [
      "21K pure solid gold",
      "Uniform rounded rolo link profile",
      "Mirror-polished everyday drape",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/chains_16_6a786370593cdc637bc1553f.png",
    "surfaceStyle": "warm_travertine",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a786341593cdc637bc15539",
    "sku": "HNJ-CHA-017",
    "title": "Royal Woven Ribbon Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Woven like spun silk from pure 21K gold, this royal ribbon chain catches ambient light across hundreds of articulated micro-links. Crafted by Lahore's master chain-makers, its supple drape offers architectural warmth with zero making, polish, or labour charges.",
    "designDetails": "Supple flat-woven ribbon chain constructed from intricately braided micro-mesh links bordered by fine, continuous beaded gold edges. Its broad, flexible profile lies flush against the neckline like liquid woven fabric.",
    "materials": [
      "21K pure solid gold",
      "Articulated flat micro-mesh weave",
      "Supple ribbon drape with beaded trim",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/chains_17_6a786341593cdc637bc15539.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a78631e593cdc637bc15536",
    "sku": "HNJ-CHA-018",
    "title": "Graceful Box-Link Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Defined by crisp geometric rhythm, this graceful box-link chain brings contemporary structure to traditional 21K pure gold. Hand-finished in Lahore for seamless movement against the collarbone, it delivers enduring architectural clarity with zero making charges.",
    "designDetails": "Architectural geometric chain formed of chamfered square box segments alternating with twin vertical spacer bars. Each crisp-edged block features mirror-polished facets and rounded corners for a structured yet fluid neckline silhouette.",
    "materials": [
      "21K pure solid gold",
      "Chamfered box & twin-bar links",
      "High-gloss faceted geometric finish",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/chains_18_6a78631e593cdc637bc15536.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a7828d052d3bcab5e9dacc1",
    "sku": "HNJ-BRA-019",
    "title": "Golden Elegance Floral Cuff",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Part of the Golden Elegance Collection, this airy 21K pure gold cuff wraps the wrist in architectural filigree lace. A hand-striated five-petal bloom with warm rose-toned stamens brings botanical softness to crisp Lahore metalwork. Enjoy quiet everyday luxury through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "Openwork filigree cuff bracelet composed of a delicate geometric lattice band bordered by fine gold beading. Its centerpiece is a large sculpted five-petal golden blossom with striated satin-finished petals, a beaded outline, and rose-gold-toned clustered stamens at the core.",
    "materials": [
      "21K pure hallmarked gold crafted in Rang Mahal, Lahore",
      "Airy geometric lattice band framed by fine gold beadwork",
      "Satin-striated five-petal blossom with rose-toned stamen core",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bracelets_19_6a7828d052d3bcab5e9dacc1.png",
    "surfaceStyle": "warm_travertine",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a78284c52d3bcab5e9dacb8",
    "sku": "HNJ-BRA-020",
    "title": "Eternal Mesh Bow Bracelet",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "description": "Architectural restraint meets playful goldsmithing in this 21K pure gold cuff from Rang Mahal, Lahore. Hundreds of hand-placed granulation spheres form a supple ribbon bow across an open geometric mesh band, catching subtle glints of light at every turn. Experience pure gold luxury with Aurelle x Haroon Nadeem Jewellers and zero making, polish, wastage, or labour charges.",
    "designDetails": "Wide architectural cuff bracelet constructed from an airy, geometric pierced-gold latticework band with polished top and bottom rims. Centered on the wrist is a sculptural ribbon-bow motif crafted from clustered gold granulation spheres cinched tightly by a smooth, mirror-polished gold clasp.",
    "materials": [
      "21K pure hallmarked gold crafted in Lahore",
      "Openwork geometric mesh cuff with mirror-polished rims",
      "Sculptural ribbon bow crafted from clustered gold granulation spheres",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bracelets_20_6a78284c52d3bcab5e9dacb8.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a78256552d3bcab5e9dac93",
    "sku": "HNJ-BRA-021",
    "title": "Masterpiece Tri-Tone Bracelet",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "weight": "",
    "karat": "21K Pure Gold",
    "stones": "Tri-Tone Diamond-Cut Gold Beads",
    "description": "Contemporary minimalism meets heritage goldsmithing in this sculpted cuff bracelet, where a mirror-polished 21K gold arc frames a shimmer of tri-tone diamond-cut beads. Designed for effortless daily wear in Lahore, it catches the light without relying on gemstones. Offered by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "designDetails": "A sleek curved 21K yellow gold cuff-style bracelet with a smooth mirror-polished band that tapers to a delicate cable-link extension chain and lobster clasp. Its contoured upper arch is richly encrusted with a cluster of faceted, diamond-cut spheres in tri-tone yellow, rose, and white gold.",
    "materials": [
      "21K Pure Gold with tri-tone gold beadwork",
      "Mirror-polished curved cuff with adjustable chain clasp",
      "Diamond-cut yellow, rose & white gold spheres",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/bracelets_21_6a78256552d3bcab5e9dac93.png",
    "surfaceStyle": "warm_travertine",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a781e4852d3bcab5e9dac29",
    "sku": "HNJ-DIA-022",
    "title": "Timeless Diamond Cascade",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "weight": "",
    "karat": "18K Gold & Natural Diamonds",
    "stones": "Natural Cushion, Marquise & Pear-Cut Diamonds",
    "description": "An architectural study in brilliance from Aurelle x Haroon Nadeem Jewellers, uniting fluid marquise foliage with cascading diamond light. Hand-set in Lahore with calibrated symmetry, this suite captures timeless evening poise with transparent pricing and zero making charges.",
    "designDetails": "A high-jewelry diamond collar necklace and matching chandelier drop earrings crafted in white gold, centering on a cushion-cut diamond inside a pav\u00e9 halo flanked by clusters of marquise-cut diamond leaves. Articulated fringes of open-halo pear drops and cascading marquise links drape along the collar, mirrored in the tiered floral chandelier earrings.",
    "materials": [
      "18K White Gold sculptural collar & chandelier mountings",
      "Articulated marquise foliage & open-halo pear diamond drops",
      "Natural cushion, marquise & pear-cut diamond suite",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/diamonds_22_6a781e4852d3bcab5e9dac29.png",
    "surfaceStyle": "dark_slate",
    "featured": true,
    "isSpotlight": false
  },
  {
    "id": "6a781d6d52d3bcab5e9dac1c",
    "sku": "HNJ-DIA-023",
    "title": "Exquisite Diamond Sunburst",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "weight": "",
    "karat": "18K Gold & Natural Diamonds",
    "stones": "Natural Pear & Brilliant-Cut Diamonds",
    "description": "Engineered like a burst of starlight, this Aurelle x Haroon Nadeem Jewellers diamond suite pairs fluid linear articulation with razor-sharp brilliance. Hand-crafted in Lahore to celebrate monumental occasions, its sculptural silhouette upholds transparent craftsmanship with zero making charges.",
    "designDetails": "A radiating architectural diamond collar necklace paired with double-halo pear-drop earrings in white gold. The necklace fans outward from a central pear-cut diamond cluster into graduated linear tassels of square, round, and pear-shaped pav\u00e9 links, while the earrings suspend large pear-cut diamonds inside concentric double pav\u00e9 halos beneath floral studs.",
    "materials": [
      "18K White Gold articulated fan-collar & drop mountings",
      "Graduated linear diamond tassels & concentric double-halo drops",
      "Natural pear-cut & brilliant-cut pav\u00e9 diamonds throughout",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/diamonds_23_6a781d6d52d3bcab5e9dac1c.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  },
  {
    "id": "6a78224652d3bcab5e9dac6d",
    "sku": "HNJ-DIA-024",
    "title": "Crimson Scrollwork Diamond Set",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "weight": "",
    "karat": "18K Gold & Natural Diamonds",
    "stones": "Natural Brilliant-Cut Diamonds & Faceted Rubies",
    "description": "Architectural brilliance meets regal crimson poise in this Aurelle x Haroon Nadeem Jewellers diamond suite, conceived in the heritage ateliers of Rang Mahal, Lahore. Hand-set in pure 18K gold with natural diamonds and vivid ruby drops, each curve is balanced for effortless luminosity without making, wastage, or labour charges.",
    "designDetails": "An articulated white-toned diamond collar necklace sculpted into sweeping openwork scrollwork and heart-shaped filigree arches centered around a faceted oval crimson ruby. Smaller pear-shaped ruby drops suspend delicately along the lower edge, paired with matching chandelier drop earrings echoing the diamond filigree and ruby tear accents.",
    "materials": [
      "18K White Gold & Natural Diamonds",
      "Openwork Scrollwork & Ruby Drops",
      "Faceted Crimson Rubies with Matching Earrings",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/products/diamonds_24_6a78224652d3bcab5e9dac6d.png",
    "surfaceStyle": "dark_slate",
    "featured": false,
    "isSpotlight": false
  }
];

export const OUTSTANDING_FEATURES = [
  {
    numeral: 'I.',
    title: 'Expert Jewellery Manufacturer',
    content:
      'As a jewellery manufacturer, Haroon Nadeem Jewellers combines skilled craftsmanship, modern techniques, and rigorous quality standards to create pure gold jewellery in diverse designs. From concept to finished piece, every creation is produced with precision, consistency, and attention to detail.',
  },
  {
    numeral: 'II.',
    title: 'Trusted Wholesale Dealer',
    content:
      'As an established wholesale jeweller, Haroon Nadeem Jewellers offers an extensive range of pure gold jewellery for jewellers and trade buyers. With competitive wholesale pricing, dependable quality, and a diverse selection, we provide a trusted destination for businesses seeking genuine value and variety.',
  },
  {
    numeral: 'III.',
    title: 'Reputable Jewellery Retailer',
    content:
      'As a reputable jewellery retailer, Haroon Nadeem Jewellers offers a diverse selection of pure gold jewellery for customers seeking quality, variety, and value. With attentive service and dependable standards, we make every jewellery purchase a confident and rewarding experience.',
  },
  {
    numeral: 'IV.',
    title: '84% Pure Gold Back Guarantee',
    content:
      'Haroon Nadeem Jewellers stands behind the purity of its gold with an 84% Pure Gold Back Guarantee, offering customers added confidence in the authenticity and value of their jewellery. It reflects our commitment to transparency, quality, and lasting trust.',
  },
  {
    numeral: 'V.',
    title: 'Exceptional Value Offer',
    content:
      'Enjoy exceptional value at Haroon Nadeem Jewellers with no making charges, no polish charges, no wastage charges, and no labour charges. Simply pay the price of the gold, making your purchase more transparent and straightforward.',
  },
];

export const PROMISE_METRICS = [
  { value: '37K+', label: 'Signature Pieces Created with Expertise' },
  { value: '84%', label: 'Pure Gold Back Guarantee on Every Piece' },
  { value: '100%', label: 'Client Satisfaction Through Dedicated Service' },
  { value: '15', label: 'Years of Exceptional Craftsmanship & Trust' },
];

export const GUIDING_PILLARS = [
  'Uncompromising Gold Purity',
  'Finest Quality Gemstones',
  'Meticulously Skilled Artisans',
  'Perfectly Balanced Designs',
  'Impeccably Refined Finishes',
  'Distinctively Modern Aesthetics',
  'Consistently Superior Standards',
  'Extensive Style Choices',
];

export const SHOOT_SERIES: ShootSeries[] = [
  {
    seriesId: 'hiba-bukhari',
    modelName: 'Hiba Bukhari',
    subtitle: 'Bridal & Heirloom Gold Campaign',
    description:
      'A graceful editorial shoot showcasing exquisite jewellery designs through elegant styling and captivating visual storytelling.',
    folderName: 'shoot2',
    previewCount: 8,
    galleryCount: 12,
  },
  {
    seriesId: 'amna-ilyas',
    modelName: 'Amna Ilyas',
    subtitle: 'Evening High-Jewellery Editorial',
    description:
      'A sophisticated evening-inspired shoot showcasing exquisite jewellery designs with rich styling, elegant details, and captivating editorial compositions.',
    folderName: 'shoot1',
    previewCount: 8,
    galleryCount: 10,
  },
  {
    seriesId: 'memoona-qudoos',
    modelName: 'Memoona Qudoos',
    subtitle: 'Lahore Heritage Campaign',
    description:
      'A heritage-inspired editorial featuring classic jewellery designs blended with contemporary styling for a refined campaign.',
    folderName: 'shoot3',
    previewCount: 8,
    galleryCount: 10,
  },
];

export const EDITORIAL_COLLECTIONS = [
  {
    slug: 'heirloom-bridals',
    eyebrow: 'COLLECTION I',
    title: 'Heirloom Bridals',
    subtitle: 'Handcrafted 21K gold collars, jhumkas, and kangan crafted for generations.',
    description:
      'Our bridal archive honors Lahore’s enduring goldsmithing lineage — uniting floral filigree, ruby medallions, lustrous seed pearls, and finely balanced weight made to be treasured across lifetimes.',
    coverImage: '/images/editorial/bridal-portrait.png',
    filterCategories: ['Necklaces', 'Earrings', 'Bangles'] as CategoryName[],
  },
  {
    slug: 'everyday-gold',
    eyebrow: 'COLLECTION II',
    title: 'Everyday Gold',
    subtitle: 'Timeless chains, sculpted cuffs, and refined rings with zero making charges.',
    description:
      'Designed for effortless daily wear without compromise. Pure 21K gold rolo and woven ribbon chains, luminous cuffs, and versatile bracelets finished with razor-sharp precision.',
    coverImage: '/images/editorial/everyday-gold.png',
    filterCategories: ['Chains', 'Bracelets', 'Pendants', 'Rings'] as CategoryName[],
  },
  {
    slug: 'diamond-atelier',
    eyebrow: 'COLLECTION III',
    title: 'Diamond Atelier',
    subtitle: 'Natural brilliant, marquise, and pear-cut diamond suites set with architectural poise.',
    description:
      'A celebration of exceptional brilliance. Individually selected natural diamonds and deep faceted rubies articulated into fluid bridal collars and sunburst statements.',
    coverImage: '/images/products/diamonds_22_6a781e4852d3bcab5e9dac29.png',
    filterCategories: ['Diamonds', 'Rings'] as CategoryName[],
  },
];

export const FAQ_GROUPS = [
  {
    category: 'PRICING & PURITY',
    items: [
      {
        q: 'What does your Zero Making Charges offer include?',
        a: 'At Haroon Nadeem Jewellers, you pay strictly for the pure gold weight at the prevailing daily market rate — with zero making charges, zero polish charges, zero wastage charges, and zero labour charges.',
      },
      {
        q: 'How does the 84% Pure Gold Back Guarantee work?',
        a: 'We stand behind the authenticity and purity of every piece we craft with an 84% Pure Gold Back Guarantee, giving you transparent resale and exchange confidence whenever you choose to upgrade or return gold.',
      },
      {
        q: 'What gold purity do you craft in?',
        a: 'Our core gold collections are handcrafted in 21K pure gold, with select heritage designs in 22K and fine diamond suites crafted in 18K gold.',
      },
    ],
  },
  {
    category: 'SHOWROOM & BESPOKE ORDERS',
    items: [
      {
        q: 'How can I inquire about pricing or current gold weight for a piece?',
        a: 'Because gold rates update daily, select any piece to add it to your Inquiry Bag or click "Inquire on WhatsApp" (0321-345-8888) or call our showroom directly at 042-1111-0-9999 for live weight and pricing.',
      },
      {
        q: 'Do you offer custom bridal sizing and bespoke designs?',
        a: 'Yes. As a direct jewellery manufacturer in Suha Bazar, Lahore, our artisans tailor bangle diameters, ring sizes, necklace lengths, and custom gemstone combinations to your exact specifications.',
      },
      {
        q: 'Do you supply wholesale buyers and trade jewellers?',
        a: 'Yes. Haroon Nadeem Jewellers is a trusted wholesale dealer serving trade jewellers across Pakistan with consistent manufacturing quality and extensive variety.',
      },
    ],
  },
  {
    category: 'JEWELLERY CARE',
    items: [
      {
        q: 'How should I store my 21K pure gold and diamond pieces?',
        a: 'Store each piece individually in a soft fabric-lined box away from direct moisture, perfumes, and harsh cosmetics to preserve fine filigree, pearls, and meenakari enamel.',
      },
      {
        q: 'Do you offer cleaning, polishing, and inspection at the showroom?',
        a: 'Yes. Bring your Haroon Nadeem Jewellers pieces to our Suha Bazar showroom anytime for complimentary inspection, ultrasonic cleaning, and clasp checks.',
      },
    ],
  },
];

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id || p.sku.toLowerCase() === id.toLowerCase());
}

export function getProductsByCategory(slug: string): Product[] {
  return PRODUCTS.filter((p) => p.categorySlug === slug.toLowerCase());
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}
