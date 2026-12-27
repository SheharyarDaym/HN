export type CategoryName =
  | 'Earrings'
  | 'Rings'
  | 'Necklaces'
  | 'Bangles'
  | 'Bracelets'
  | 'Pendants'
  | 'Chains'
  | 'Diamonds';

export interface ProductGalleryImage {
  label: string;
  caption: string;
  src: string;
}

export interface JewelryItem {
  slug: string;
  id: string;
  sku: string;
  title: string;
  category: CategoryName;
  categorySlug: string;
  karat: string;
  weight: string;
  weightLabel: string;
  stones: string;
  materialSummary: string;
  badge: string;
  description: string;
  artisanNotes: string;
  specs: string[];
  image: string;
  hoverImage: string;
  gallery: ProductGalleryImage[];
}

export interface CategoryMeta {
  num: string;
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
  description: string;
  folderName: string;
  coverImage: string;
  previewCount: number;
  galleryCount: number;
}

export const HNJ_BRAND = {
  name: 'Haroon Nadeem Jewellers',
  wordmark: 'HAROON NADEEM',
  subtitle: 'Gold Chain and Jewellery Designer',
  metaDescription:
    'Haroon Nadeem Jewellers Promises Jewellery Defined by Purity, Craftsmanship and Transparency, with Every Detail Reflecting the Standards We Stand Behind.',
  whereToFindUs: 'Where to Find Us',
  location: 'E-2567-68, Suha Bazar, Rang Mahal, Lahore, Pakistan',
  shortLocation: 'Suha Bazar, Rang Mahal, Lahore',
  phone: '042-1111-0-9999',
  phoneHref: 'tel:+9242111109999',
  whatsapp: '0321-345-8888',
  whatsappDigits: '923213458888',
  email: 'info@haroonnadeemjewellers.com',
  mapEmbedUrl:
    'https://www.google.com/maps?q=E%20Rang%20Mahal%202567%2C%2068%20Suha%20Bazar%2C%20Walled%20City%20of%20Lahore%2C%20Lahore%2C%2054000%2C%20Pakistan&output=embed',
  hours: [
    { day: 'Mon–Thu', time: '10:00am – 10pm' },
    { day: 'Fri', time: '09:30am – 11pm' },
    { day: 'Sat', time: '10:00am – 10pm' },
    { day: 'Sun', time: 'Showroom Closed' },
  ],
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/haroonnadeemjewellers/' },
    { label: 'X (Twitter)', url: 'https://x.com/HNJewellersPK' },
    { label: 'Facebook', url: 'https://www.facebook.com/OfficialHaroonNadeemJewellers/' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@haroonnadeemjewellers' },
    { label: 'Threads', url: 'https://www.threads.com/@haroonnadeemjewellers' },
    { label: 'YouTube', url: 'https://www.youtube.com/@HNJewellersLahore' },
  ],
  aboutBadge: 'Finest Jewelry',
  aboutHeading: 'Where Every Detail Matters, From Creation to the Finest Finish.',
  aboutCopy:
    'Every piece we create reflects our pursuit of beauty — from pure raw gold to the finest finish. That dedication transforms every detail into exquisite jewellery, meticulously crafted to remain timeless.',
  catalogueHeading:
    'Explore the collections that showcase timeless elegance and exceptional craftsmanship.',
  catalogueIntro:
    'A curated glimpse of our distinctive designs, pure gold creations, and signature details. Each collection reflects elegance, craftsmanship, and refined jewellery excellence.',
  promiseHeading:
    'We Promise Jewellery Defined by Purity, Craftsmanship and Transparency.',
  promiseCopy:
    'Our mission is to make every jewellery experience personal, transparent, and worth remembering. We bring together pure gold, skilled craftsmanship, diverse designs, and attentive service to help you choose with confidence and care.',
  metricsHeading: 'Defined By Trust, Not Just Numbers.',
  metricsSubcopy:
    'These figures reflect the scale of our commitment and the consistent standards we uphold in every creation and service.',
  shootsHeading: 'Model Shoot Series',
  shootsIntro:
    'Explore our editorial shoot collections featuring signature jewellery pieces across distinct themes. Each series includes a quick preview and a dedicated gallery view.',
  itemInquiryCopy:
    'For pricing details, more designs, new variety, and a wider collection, visit Haroon Nadeem Jewellers.',
};

// Exact 8 Categories in Image 1 Order with Verbatim Titles & Descriptions from haroonnadeemjewellers.com
export const CATEGORIES: CategoryMeta[] = [
  {
    num: '01',
    name: 'Earrings',
    slug: 'earrings',
    displayTitle: 'Radiant Earrings',
    tagline: 'Frame Your Features in Elegance.',
    description:
      'From classic studs to captivating statement earrings, our pure gold creations are crafted with exceptional detail and timeless appeal. Explore versatile designs that add refined elegance to every occasion, from graceful everyday moments to memorable celebrations.',
    coverImage: '/images/catalogue/crimson-pearl-jhumkas/1-hero.jpg',
  },
  {
    num: '02',
    name: 'Rings',
    slug: 'rings',
    displayTitle: 'Signature Rings',
    tagline: 'A Promise of Perfection.',
    description:
      'Explore our diverse collection of rings, crafted in pure gold and complemented by exquisite gemstones and meticulous detailing. From elegant everyday designs to striking statement pieces, each ring is created to reflect your individuality and celebrate every special moment.',
    coverImage: '/images/catalogue/exquisite-navratan-dome-ring/1-hero.jpg',
  },
  {
    num: '03',
    name: 'Necklaces',
    slug: 'necklaces',
    displayTitle: 'Elegant Necklaces',
    tagline: 'Keep Brilliance Close to Your Heart.',
    description:
      'Discover our exquisite collection of pure gold necklaces, crafted with exceptional attention to detail. From graceful traditional styles to elaborate statement designs, each creation is designed to enhance your elegance and make every occasion memorable.',
    coverImage: '/images/catalogue/crimson-medallion-bridal-set/1-hero.jpg',
  },
  {
    num: '04',
    name: 'Bangles',
    slug: 'bangles',
    displayTitle: 'Artisan Bangles',
    tagline: 'Grace in Every Gesture.',
    description:
      'Discover our collection of meticulously crafted pure gold bangles, created to bring timeless elegance to every occasion. From classic, graceful designs to intricate statement pieces, explore distinctive creations crafted to complement every expression of style.',
    coverImage: '/images/catalogue/golden-heritage-bangles/1-hero.jpg',
  },
  {
    num: '05',
    name: 'Bracelets',
    slug: 'bracelets',
    displayTitle: 'Versatile Bracelets',
    tagline: 'A Graceful Touch of Individuality.',
    description:
      'Designed to complement every look, our bracelet collection offers a variety of styles crafted for effortless pairing and personal expression. From subtle elegance to captivating designs, each piece brings flexibility and charm to your jewellery collection.',
    coverImage: '/images/catalogue/golden-elegance-floral-cuff/1-hero.jpg',
  },
  {
    num: '06',
    name: 'Pendants',
    slug: 'pendants',
    displayTitle: 'Unique Pendants',
    tagline: 'A Statement of Personal Expression.',
    description:
      'From meaningful everyday pieces to distinctive designs that capture attention, our pendants reflect individuality and refined taste. Each creation adds a graceful touch to your style, offering a perfect blend of charm, character, and elegance.',
    coverImage: '/images/catalogue/gilded-blossom-rosette-set/1-hero.jpg',
  },
  {
    num: '07',
    name: 'Chains',
    slug: 'chains',
    displayTitle: 'Stylish Chains',
    tagline: 'A Touch of Timeless Sophistication.',
    description:
      'From classic gold chains to distinctive contemporary styles, our collection reflects refined craftsmanship and versatile appeal. Each piece is designed to add effortless charm to your look, whether worn alone or paired with your favourite jewellery.',
    coverImage: '/images/catalogue/royal-woven-ribbon-chain/1-hero.jpg',
  },
  {
    num: '08',
    name: 'Diamonds',
    slug: 'diamonds',
    displayTitle: 'Diamond Jewellery',
    tagline: 'A Celebration of Exceptional Brilliance.',
    description:
      'From elegant diamond accents to captivating statement pieces, our collection reflects refined artistry and remarkable beauty. Each creation is designed to illuminate special moments with a perfect balance of sophistication, sparkle, and timeless charm.',
    coverImage: '/images/catalogue/timeless-diamond-cascade/1-hero.jpg',
  },
];

// 24 Real Existing Haroon Nadeem Items (3 per Each of the 8 Real Categories) × 4-Image Multi-Angle Galleries
export const CATALOGUE_PRODUCTS: JewelryItem[] = [
  {
    "slug": "zari-filigree-gold-jhumkay",
    "id": "6a7827c952d3bcab5e9dacaf",
    "sku": "HNJ-EAR-010",
    "title": "Zari Filigree Gold Jhumkay",
    "category": "Earrings",
    "categorySlug": "earrings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Clear Cubic Zirconia & Rhodium Leaf Accents",
    "materialSummary": "21K Pure Gold \u00b7 Clear Cubic Zirconia & Rhodium Leaf Accents",
    "badge": "ZERO MAKING",
    "description": "Hand-carved in 21K pure gold by master artisans in Rang Mahal, Lahore, these Zari jhumkay balance architectural openwork with luminous motion. The two-tone leaf crest and pierced floral dome catch light from every angle, embodying heirloom grace with modern restraint. Offered under the Aurelle x Haroon Nadeem promise of complete transparency, with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Openwork leaf-and-scroll upper stud with rhodium-tipped leaves and bezel-set clear stones suspended above a classic bell-shaped dome jhumka. The dome is crafted in pierced floral scrollwork punctuated with bezel-set clear stones and bordered along the base by delicate scalloped gold filigree arches.",
    "specs": [
      "21K pure hallmarked gold crafted in Lahore",
      "Pierced floral scrollwork dome with scalloped filigree rim",
      "Clear cubic zirconia stones with two-tone rhodium leaf accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/zari-filigree-gold-jhumkay/1-hero.jpg",
    "hoverImage": "/images/catalogue/zari-filigree-gold-jhumkay/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/zari-filigree-gold-jhumkay/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/zari-filigree-gold-jhumkay/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/zari-filigree-gold-jhumkay/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/zari-filigree-gold-jhumkay/4-model.jpg"
      }
    ]
  },
  {
    "slug": "crimson-pearl-jhumkas",
    "id": "6a7827f152d3bcab5e9dacb2",
    "sku": "HNJ-EAR-011",
    "title": "Crimson Pearl Jhumkas",
    "category": "Earrings",
    "categorySlug": "earrings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Fuchsia Rubies, Seed Pearls & Clear Zirconia",
    "materialSummary": "21K Pure Gold \u00b7 Fuchsia Rubies, Seed Pearls & Clear Zirconia",
    "badge": "ZERO MAKING",
    "description": "Hand-crafted in the historic ateliers of Rang Mahal, Lahore, these regal jhumkas balance architectural gold leafwork with the luminous warmth of seed pearls and crimson rubies. Every curve of the bell dome reflects centuries of heritage artistry distilled into pure 21K gold. Offered through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Triangular sculpted 21K gold studs formed from embossed leaves and filigree scrolls frame a central teardrop fuchsia ruby above a round clear zirconia and flanking ruby cabochons. Each suspended bell-shaped jhumka dome pairs four upper rows of micro seed pearls and a middle band of bezel-set fuchsia rubies with carved gold leaf reliefs and a scalloped beaded rim.",
    "specs": [
      "21K Pure Solid Gold",
      "Hand-carved leaf filigree & scalloped jhumka dome",
      "Fuchsia cabochon rubies, seed pearls & clear zirconia",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/crimson-pearl-jhumkas/1-hero.jpg",
    "hoverImage": "/images/catalogue/crimson-pearl-jhumkas/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/crimson-pearl-jhumkas/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/crimson-pearl-jhumkas/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/crimson-pearl-jhumkas/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/crimson-pearl-jhumkas/4-model.jpg"
      }
    ]
  },
  {
    "slug": "heritage-ruby-jhumka-earrings",
    "id": "6a7824da52d3bcab5e9dac87",
    "sku": "HNJ-EAR-012",
    "title": "Heritage Ruby Jhumka Earrings",
    "category": "Earrings",
    "categorySlug": "earrings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pear-Cut Rubies & Cubic Zirconia",
    "materialSummary": "21K Pure Gold \u00b7 Pear-Cut Rubies & Cubic Zirconia",
    "badge": "ZERO MAKING",
    "description": "Steeped in South Asian royal tradition, these 21K pure gold jhumkas unite sculpted botanical relief with the deep warmth of pear-cut rubies. Hand-assembled in Lahore, their articulated bell domes move gracefully while preserving crisp architectural detail. Presented by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Traditional heritage jhumka earrings featuring a diamond-shaped floral surmount of sculpted gold leaves set around a central bezel-mounted pear-cut ruby and tiny white cubic zirconia accents. Suspended beneath each surmount is an ornate bell-shaped dome decorated with vertical embossed petal ribs, white stone highlights, and a scalloped beaded rim.",
    "specs": [
      "21K solid hallmarked pure gold",
      "Handcrafted leaf surmount & ribbed bell jhumka dome",
      "Bezel-set pear-cut rubies & cubic zirconia accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/heritage-ruby-jhumka-earrings/1-hero.jpg",
    "hoverImage": "/images/catalogue/heritage-ruby-jhumka-earrings/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/heritage-ruby-jhumka-earrings/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/heritage-ruby-jhumka-earrings/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/heritage-ruby-jhumka-earrings/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/heritage-ruby-jhumka-earrings/4-model.jpg"
      }
    ]
  },
  {
    "slug": "exquisite-navratan-dome-ring",
    "id": "6a7829da52d3bcab5e9dacd1",
    "sku": "HNJ-RIN-007",
    "title": "Exquisite Navratan Dome Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Cabochon Emerald, Rubies & Clear Cubic Zirconia",
    "materialSummary": "21K Pure Gold \u00b7 Cabochon Emerald, Rubies & Clear Cubic Zirconia",
    "badge": "ZERO MAKING",
    "description": "An opulent study in form and colour, this sculptural 21K pure gold ring is hand-finished in Rang Mahal, Lahore with layered granulation and royal jewel tones. A luminous central emerald anchors four cardinal rubies amidst fine filigree petals, creating a commanding silhouette for celebratory evenings. True to Aurelle x Haroon Nadeem Jewellers, you pay strictly for the gold and stones with zero making charges.",
    "artisanNotes": "Sculpted domed cocktail ring featuring an intricate latticework shoulder band and a raised floral-medallion crown centered around an oval cabochon emerald. Surrounding the center are clustered gold microbeads, rhodium-accented petal bands set with clear stones, and four cabochon rubies positioned at the cardinal points.",
    "specs": [
      "21K pure hallmarked gold hand-finished in Lahore",
      "Domed filigree crown with microbead granulation and lattice shank",
      "Oval cabochon emerald, four rubies & clear cubic zirconia accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/exquisite-navratan-dome-ring/1-hero.jpg",
    "hoverImage": "/images/catalogue/exquisite-navratan-dome-ring/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/exquisite-navratan-dome-ring/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/exquisite-navratan-dome-ring/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/exquisite-navratan-dome-ring/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/exquisite-navratan-dome-ring/4-model.jpg"
      }
    ]
  },
  {
    "slug": "golden-dream-floral-ring",
    "id": "6a7828a552d3bcab5e9dacbe",
    "sku": "HNJ-RIN-008",
    "title": "Golden Dream Floral Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Oval Ruby & Clear Cubic Zirconia",
    "materialSummary": "21K Pure Gold \u00b7 Oval Ruby & Clear Cubic Zirconia",
    "badge": "ZERO MAKING",
    "description": "Radiating outward like a blooming lotus, the Golden Dream Ring is sculpted in 21K pure gold by heritage artisans in Lahore. A vibrant central ruby sits framed by twin stone halos and dimensional gold florets, offering unmistakable presence on the hand. Offered exclusively by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Oversized circular floral statement ring set on a smooth adjustable gold band, crowned with a vibrant oval ruby at its heart. Two concentric halos of bezel-set clear stones radiate outward into an ornate scalloped border of three-dimensional sculpted gold blossoms and microbead accents.",
    "specs": [
      "21K pure hallmarked gold with adjustable double-tab shank",
      "Three-dimensional floral rosette border with microbead accents",
      "Central oval ruby framed by two concentric clear stone halos",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/golden-dream-floral-ring/1-hero.jpg",
    "hoverImage": "/images/catalogue/golden-dream-floral-ring/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/golden-dream-floral-ring/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/golden-dream-floral-ring/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/golden-dream-floral-ring/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/golden-dream-floral-ring/4-model.jpg"
      }
    ]
  },
  {
    "slug": "emerald-blossom-ring",
    "id": "6a781fba52d3bcab5e9dac46",
    "sku": "HNJ-RIN-009",
    "title": "Emerald Blossom Ring",
    "category": "Rings",
    "categorySlug": "rings",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Emerald Cabochon & White Cubic Zirconia",
    "materialSummary": "21K Pure Gold \u00b7 Emerald Cabochon & White Cubic Zirconia",
    "badge": "ZERO MAKING",
    "description": "Boldly proportioned yet finely granulated, this statement ring from Aurelle x Haroon Nadeem Jewellers turns 21K pure gold into wearable Lahore sculpture. Its luminous emerald heart and twelve bead-textured petals are offered at pure gold value with zero making or wastage charges.",
    "artisanNotes": "An oversized sculptural cocktail ring in yellow gold centered on a pear-shaped green emerald cabochon nestled inside a raised floral cluster paved with tiny white stones. Twelve dimensional granulated gold bead-dome petals, each centered with a flush-set round white accent stone, radiate outward around the central blossom.",
    "specs": [
      "21K Pure Gold high-relief granulated floral architecture",
      "Twelve dimensional bead-cluster petals around a domed center",
      "Pear-cut emerald cabochon & flush-set white cubic zirconia",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/emerald-blossom-ring/1-hero.jpg",
    "hoverImage": "/images/catalogue/emerald-blossom-ring/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/emerald-blossom-ring/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/emerald-blossom-ring/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/emerald-blossom-ring/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/emerald-blossom-ring/4-model.jpg"
      }
    ]
  },
  {
    "slug": "crimson-medallion-bridal-set",
    "id": "6a7829b452d3bcab5e9daccd",
    "sku": "HNJ-NEC-004",
    "title": "Crimson Medallion Bridal Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Faceted Rubies & Pear-Cut Ruby Drops",
    "materialSummary": "21K Pure Gold \u00b7 Faceted Rubies & Pear-Cut Ruby Drops",
    "badge": "BRIDAL & HERITAGE",
    "description": "Forged in luminous 21K pure gold in Rang Mahal, Lahore, this bridal collar drapes across the collarbone like woven tapestry. Twin sunburst medallions anchored by deep crimson rubies lend regal architecture to traditional South Asian granulation work. Acquire this heirloom creation with the Aurelle x Haroon Nadeem guarantee of zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Graduated bridal collar necklace composed of dense floral-rosette granulation and scalloped beadwork descending into a double-tiered circular medallion pendant. Each medallion centers on a round crimson ruby framed by a sunburst halo of gold spheres and finishes in a pear-shaped ruby drop, paired with matching oval-drop earrings.",
    "specs": [
      "21K pure gold bridal collar & matching earring suite",
      "Hand-assembled rosette granulation with double-tiered medallions",
      "Round faceted rubies and pear-cut crimson drops",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/crimson-medallion-bridal-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/crimson-medallion-bridal-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/crimson-medallion-bridal-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/crimson-medallion-bridal-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/crimson-medallion-bridal-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/crimson-medallion-bridal-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "exquisite-pearl-drop-set",
    "id": "6a78282952d3bcab5e9dacb5",
    "sku": "HNJ-NEC-005",
    "title": "Exquisite Pearl Drop Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "White Cabochon Pearls & Faceted Rubies",
    "materialSummary": "21K Pure Gold \u00b7 White Cabochon Pearls & Faceted Rubies",
    "badge": "BRIDAL & HERITAGE",
    "description": "Handcrafted in 21K pure gold in Rang Mahal, Lahore, this regal suite pairs luminous white cabochon centers with faceted ruby drops. Two-tone filigree wings sweep gracefully across the collar, uniting classic Mughal symmetry with crisp modern polish. Offered under the Aurelle x Haroon Nadeem promise of complete integrity\u2014zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Sculpted gold collar necklace layered with scalloped coin borders and two-tone white-rhodium filigree wings sweeping toward a crimson floral centerpiece. An oval sunburst pendant below frames a luminous white cabochon center and terminates in a faceted ruby drop, paired with matching oval drop earrings.",
    "specs": [
      "21K pure hallmarked gold collar & matching drop earrings",
      "Scalloped coin collar with two-tone rhodium filigree wings",
      "Luminous white cabochon centers with faceted ruby drops",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/exquisite-pearl-drop-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/exquisite-pearl-drop-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/exquisite-pearl-drop-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/exquisite-pearl-drop-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/exquisite-pearl-drop-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/exquisite-pearl-drop-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "golden-cascade-bridal-set",
    "id": "6a78279652d3bcab5e9dacac",
    "sku": "HNJ-NEC-006",
    "title": "Golden Cascade Bridal Set",
    "category": "Necklaces",
    "categorySlug": "necklaces",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "BRIDAL & HERITAGE",
    "description": "Woven like liquid light in pure 21K gold, this Lahore bridal suite captures monumental grandeur without a single gemstone. Fine articulated chain fringes lend fluid movement to the bold geometric collar and matching chandelier earrings. Curated by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "This bridal 21K pure gold necklace curves into an intricate collar of vertical filigree arches and floral rosettes, anchored by a central sunburst medallion and a diamond-shaped drop fringed with fine golden chains. Matching chandelier earrings echo the tiered openwork floral silhouette and cascading chain tassels in pure sculpted gold.",
    "specs": [
      "21K Pure Solid Gold",
      "Tiered bridal collar & chandelier earrings with chain fringe",
      "Pure Solid Gold \u2014 No Stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/golden-cascade-bridal-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/golden-cascade-bridal-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/golden-cascade-bridal-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/golden-cascade-bridal-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/golden-cascade-bridal-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/golden-cascade-bridal-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "golden-heritage-bangles",
    "id": "6a78298152d3bcab5e9dacc7",
    "sku": "HNJ-BAN-001",
    "title": "Golden Heritage Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "karat": "21K Pure Gold",
    "weight": "22 Grams",
    "weightLabel": "22 Grams \u00b7 21K Pure Gold",
    "stones": "White Cubic Zirconia & Copper-Toned Accents",
    "materialSummary": "21K Pure Gold \u00b7 White Cubic Zirconia & Copper-Toned Accents",
    "badge": "22 GRAMS",
    "description": "Sculpted from 22 grams of 21K pure gold in Rang Mahal, Lahore, these Golden Heritage Bangles pair timeless spiral-twist geometry with richly detailed ornamentation. Twin stone-set oval domes frame a delicate filigree rosette at the wrist, creating a tactile balance of strength and poise. Presented through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Matched pair of heavy rope-twist gold bangles featuring engraved cylindrical collars that transition into an ornate centerpiece. At the center, a pierced golden rosette sits flanked by twin domed oval beads encrusted with clusters of white stones and warm copper-toned detailing.",
    "specs": [
      "21K pure gold weighing 22 grams per pair",
      "Hand-twisted rope shanks with engraved collars and central rosette",
      "Clustered white cubic zirconia with warm rose-toned accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/golden-heritage-bangles/1-hero.jpg",
    "hoverImage": "/images/catalogue/golden-heritage-bangles/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/golden-heritage-bangles/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/golden-heritage-bangles/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/golden-heritage-bangles/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/golden-heritage-bangles/4-model.jpg"
      }
    ]
  },
  {
    "slug": "sovereign-sphere-gold-bangles",
    "id": "6a78287a52d3bcab5e9dacbb",
    "sku": "HNJ-BAN-002",
    "title": "Sovereign Sphere Gold Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "karat": "21K Pure Gold",
    "weight": "24 Grams",
    "weightLabel": "24 Grams \u00b7 21K Pure Gold",
    "stones": "Pure Gold with Rhodium & Enamel Accents",
    "materialSummary": "21K Pure Gold \u00b7 Pure Gold with Rhodium & Enamel Accents",
    "badge": "24 GRAMS",
    "description": "Wrought from 24 grams of 21K pure gold in Rang Mahal, Lahore, these substantial bangles unite architectural twisted shanks with delicate spherical filigree. Two-tone floral motifs and subtle crimson collar accents lend quiet dimension to the warm gold luster. Backed by the Aurelle x Haroon Nadeem standard of pure value, with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Pair of substantial spiral-twisted gold bangles anchored by decorative flared collars with subtle rose-toned and crimson accents. At the crown of each bangle sits a large pierced spherical filigree bead flanked by twin ribbed gold globes and adorned with a two-tone white-and-gold floral motif.",
    "specs": [
      "21K pure gold weighing 24 grams per pair",
      "Spiral-twisted shanks with pierced central sphere and ribbed globes",
      "Two-tone rhodium floral motif with subtle crimson enamel accents",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/sovereign-sphere-gold-bangles/1-hero.jpg",
    "hoverImage": "/images/catalogue/sovereign-sphere-gold-bangles/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/sovereign-sphere-gold-bangles/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/sovereign-sphere-gold-bangles/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/sovereign-sphere-gold-bangles/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/sovereign-sphere-gold-bangles/4-model.jpg"
      }
    ]
  },
  {
    "slug": "pure-jaali-cuff-bangles",
    "id": "6a78272352d3bcab5e9dac9d",
    "sku": "HNJ-BAN-003",
    "title": "Pure Jaali Cuff Bangles",
    "category": "Bangles",
    "categorySlug": "bangles",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "21K PURE GOLD",
    "description": "Architectural precision defines these airy jaali cuff bangles, hand-pierced in Rang Mahal from pure 21K gold. Alternating ribbed pillars and geometric star-lattice windows balance substantial presence with weightless luminosity. Crafted by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Pair of wide, hinged box-clasp 21K gold cuff bangles combining vertical beaded and ribbed gold bars with diagonal geometric star-lattice jaali openwork panels. Sawtooth-beaded rims frame the crisp architectural bands, allowing light to filter through the intricate floral-star cutouts.",
    "specs": [
      "21K Pure Solid Gold",
      "Hinged box-clasp cuffs with geometric jaali openwork",
      "Pure Solid Gold \u2014 No Stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/pure-jaali-cuff-bangles/1-hero.jpg",
    "hoverImage": "/images/catalogue/pure-jaali-cuff-bangles/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/pure-jaali-cuff-bangles/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/pure-jaali-cuff-bangles/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/pure-jaali-cuff-bangles/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/pure-jaali-cuff-bangles/4-model.jpg"
      }
    ]
  },
  {
    "slug": "golden-elegance-floral-cuff",
    "id": "6a7828d052d3bcab5e9dacc1",
    "sku": "HNJ-BRA-019",
    "title": "Golden Elegance Floral Cuff",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Part of the Golden Elegance Collection, this airy 21K pure gold cuff wraps the wrist in architectural filigree lace. A hand-striated five-petal bloom with warm rose-toned stamens brings botanical softness to crisp Lahore metalwork. Enjoy quiet everyday luxury through Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Openwork filigree cuff bracelet composed of a delicate geometric lattice band bordered by fine gold beading. Its centerpiece is a large sculpted five-petal golden blossom with striated satin-finished petals, a beaded outline, and rose-gold-toned clustered stamens at the core.",
    "specs": [
      "21K pure hallmarked gold crafted in Rang Mahal, Lahore",
      "Airy geometric lattice band framed by fine gold beadwork",
      "Satin-striated five-petal blossom with rose-toned stamen core",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/golden-elegance-floral-cuff/1-hero.jpg",
    "hoverImage": "/images/catalogue/golden-elegance-floral-cuff/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/golden-elegance-floral-cuff/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/golden-elegance-floral-cuff/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/golden-elegance-floral-cuff/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/golden-elegance-floral-cuff/4-model.jpg"
      }
    ]
  },
  {
    "slug": "eternal-mesh-bow-bracelet",
    "id": "6a78284c52d3bcab5e9dacb8",
    "sku": "HNJ-BRA-020",
    "title": "Eternal Mesh Bow Bracelet",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Architectural restraint meets playful goldsmithing in this 21K pure gold cuff from Rang Mahal, Lahore. Hundreds of hand-placed granulation spheres form a supple ribbon bow across an open geometric mesh band, catching subtle glints of light at every turn. Experience pure gold luxury with Aurelle x Haroon Nadeem Jewellers and zero making, polish, wastage, or labour charges.",
    "artisanNotes": "Wide architectural cuff bracelet constructed from an airy, geometric pierced-gold latticework band with polished top and bottom rims. Centered on the wrist is a sculptural ribbon-bow motif crafted from clustered gold granulation spheres cinched tightly by a smooth, mirror-polished gold clasp.",
    "specs": [
      "21K pure hallmarked gold crafted in Lahore",
      "Openwork geometric mesh cuff with mirror-polished rims",
      "Sculptural ribbon bow crafted from clustered gold granulation spheres",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/eternal-mesh-bow-bracelet/1-hero.jpg",
    "hoverImage": "/images/catalogue/eternal-mesh-bow-bracelet/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/eternal-mesh-bow-bracelet/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/eternal-mesh-bow-bracelet/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/eternal-mesh-bow-bracelet/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/eternal-mesh-bow-bracelet/4-model.jpg"
      }
    ]
  },
  {
    "slug": "masterpiece-tritone-bracelet",
    "id": "6a78256552d3bcab5e9dac93",
    "sku": "HNJ-BRA-021",
    "title": "Masterpiece Tri-Tone Bracelet",
    "category": "Bracelets",
    "categorySlug": "bracelets",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Tri-Tone Diamond-Cut Gold Beads",
    "materialSummary": "21K Pure Gold \u00b7 Tri-Tone Diamond-Cut Gold Beads",
    "badge": "ZERO MAKING",
    "description": "Contemporary minimalism meets heritage goldsmithing in this sculpted cuff bracelet, where a mirror-polished 21K gold arc frames a shimmer of tri-tone diamond-cut beads. Designed for effortless daily wear in Lahore, it catches the light without relying on gemstones. Offered by Aurelle x Haroon Nadeem Jewellers with zero making, polish, wastage, or labour charges.",
    "artisanNotes": "A sleek curved 21K yellow gold cuff-style bracelet with a smooth mirror-polished band that tapers to a delicate cable-link extension chain and lobster clasp. Its contoured upper arch is richly encrusted with a cluster of faceted, diamond-cut spheres in tri-tone yellow, rose, and white gold.",
    "specs": [
      "21K Pure Gold with tri-tone gold beadwork",
      "Mirror-polished curved cuff with adjustable chain clasp",
      "Diamond-cut yellow, rose & white gold spheres",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/masterpiece-tritone-bracelet/1-hero.jpg",
    "hoverImage": "/images/catalogue/masterpiece-tritone-bracelet/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/masterpiece-tritone-bracelet/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/masterpiece-tritone-bracelet/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/masterpiece-tritone-bracelet/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/masterpiece-tritone-bracelet/4-model.jpg"
      }
    ]
  },
  {
    "slug": "gulab-meenakari-pendant-set",
    "id": "6a786017593cdc637bc1551d",
    "sku": "HNJ-PEN-013",
    "title": "Gulab Meenakari Pendant Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Crimson Meenakari Enamel & Gold Granulation",
    "materialSummary": "21K Pure Gold \u00b7 Crimson Meenakari Enamel & Gold Granulation",
    "badge": "ZERO MAKING",
    "description": "A celebration of heritage color and precision, this radial medallion suite pairs luminous 21K gold filigree with hand-fired crimson meenakari. Created by master artisans in Lahore, it offers heirloom brilliance for festive evenings with zero making, polish, or labour charges.",
    "artisanNotes": "Circular lotus-medallion pendant on a fine cable chain with matching drop earrings, each inlaid with radial crimson-red meenakari enamel petals and delicate white-and-emerald dot accents. Framed by a continuous halo of spherical gold rava beads and topped with matching red-enameled teardrop bails and stud clasps.",
    "specs": [
      "21K pure gold pendant & earring set",
      "Hand-fired crimson meenakari lotus motif",
      "Granulated gold bead halo & fine chain",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/gulab-meenakari-pendant-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/gulab-meenakari-pendant-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/gulab-meenakari-pendant-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/gulab-meenakari-pendant-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/gulab-meenakari-pendant-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/gulab-meenakari-pendant-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "gilded-blossom-rosette-set",
    "id": "6a786038593cdc637bc15520",
    "sku": "HNJ-PEN-014",
    "title": "Gilded Blossom Rosette Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Radiating like a sculpted golden bloom, this 21K pure gold pendant and stud ensemble balances delicate open geometry with tactile granulation. Every textured disc catches ambient light with an understated shimmer, reflecting centuries of Lahore goldsmithing heritage. Curated with Aurelle x Haroon Nadeem Jewellers' hallmark transparency of zero making charges.",
    "artisanNotes": "A circular rosette pendant suspended from a tapered V-shaped textured bail on a slim wheat chain, accompanied by matching circular stud earrings. Each piece centers on a domed granulated gold disc encircled by an openwork spoke ring and an outer halo of twelve diamond-cut textured golden spheres.",
    "specs": [
      "21K solid hallmarked pure gold",
      "Clustered rosette motif with granulated gold discs",
      "Diamond-cut shimmer finish \u2014 pure gold with no stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/gilded-blossom-rosette-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/gilded-blossom-rosette-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/gilded-blossom-rosette-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/gilded-blossom-rosette-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/gilded-blossom-rosette-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/gilded-blossom-rosette-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "golden-mandala-filigree-set",
    "id": "6a785fc9593cdc637bc15517",
    "sku": "HNJ-PEN-015",
    "title": "Golden Mandala Filigree Set",
    "category": "Pendants",
    "categorySlug": "pendants",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Whisper-light yet richly detailed, this 21K pure gold mandala pendant and stud set captures the poise of classical Lahore filigree. Concentric petals and scalloped lacework create luminous negative space against the skin. Offered by Aurelle x Haroon Nadeem Jewellers with complete value purity and zero making charges.",
    "artisanNotes": "A circular mandala pendant on a fine gold chain paired with matching round stud earrings. The openwork design features a central floral hub surrounded by delicate sunburst spokes and a wide lace-like filigree border edged with scalloped trefoil arches, hanging from an embossed V-shaped bail.",
    "specs": [
      "21K solid hallmarked pure gold",
      "Openwork sunburst mandala & scalloped lace filigree",
      "Hand-finished pure gold \u2014 no stones",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/golden-mandala-filigree-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/golden-mandala-filigree-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/golden-mandala-filigree-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/golden-mandala-filigree-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/golden-mandala-filigree-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/golden-mandala-filigree-set/4-model.jpg"
      }
    ]
  },
  {
    "slug": "timeless-rolo-link-chain",
    "id": "6a786370593cdc637bc1553f",
    "sku": "HNJ-CHA-016",
    "title": "Timeless Rolo Link Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Effortlessly understated, this timeless rolo chain distills everyday luxury into pure, rhythmic gold links. Hand-finished in Lahore from solid 21K gold, it rests lightly on the skin as an enduring signature piece offered with zero making charges.",
    "artisanNotes": "Single-strand classic rolo chain composed of uniform, rounded interlocking circular gold links with smooth, high-polish inner and outer contours. Designed to drape cleanly along the collarbone in a balanced medium-gauge silhouette.",
    "specs": [
      "21K pure solid gold",
      "Uniform rounded rolo link profile",
      "Mirror-polished everyday drape",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/timeless-rolo-link-chain/1-hero.jpg",
    "hoverImage": "/images/catalogue/timeless-rolo-link-chain/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/timeless-rolo-link-chain/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/timeless-rolo-link-chain/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/timeless-rolo-link-chain/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/timeless-rolo-link-chain/4-model.jpg"
      }
    ]
  },
  {
    "slug": "royal-woven-ribbon-chain",
    "id": "6a786341593cdc637bc15539",
    "sku": "HNJ-CHA-017",
    "title": "Royal Woven Ribbon Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Woven like spun silk from pure 21K gold, this royal ribbon chain catches ambient light across hundreds of articulated micro-links. Crafted by Lahore's master chain-makers, its supple drape offers architectural warmth with zero making, polish, or labour charges.",
    "artisanNotes": "Supple flat-woven ribbon chain constructed from intricately braided micro-mesh links bordered by fine, continuous beaded gold edges. Its broad, flexible profile lies flush against the neckline like liquid woven fabric.",
    "specs": [
      "21K pure solid gold",
      "Articulated flat micro-mesh weave",
      "Supple ribbon drape with beaded trim",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/royal-woven-ribbon-chain/1-hero.jpg",
    "hoverImage": "/images/catalogue/royal-woven-ribbon-chain/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/royal-woven-ribbon-chain/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/royal-woven-ribbon-chain/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/royal-woven-ribbon-chain/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/royal-woven-ribbon-chain/4-model.jpg"
      }
    ]
  },
  {
    "slug": "graceful-boxlink-chain",
    "id": "6a78631e593cdc637bc15536",
    "sku": "HNJ-CHA-018",
    "title": "Graceful Box-Link Chain",
    "category": "Chains",
    "categorySlug": "chains",
    "karat": "21K Pure Gold",
    "weight": "",
    "weightLabel": "21K Pure Gold",
    "stones": "Pure Solid Gold \u2014 No Stones",
    "materialSummary": "21K Pure Gold \u00b7 Pure Solid Gold \u2014 No Stones",
    "badge": "ZERO MAKING",
    "description": "Defined by crisp geometric rhythm, this graceful box-link chain brings contemporary structure to traditional 21K pure gold. Hand-finished in Lahore for seamless movement against the collarbone, it delivers enduring architectural clarity with zero making charges.",
    "artisanNotes": "Architectural geometric chain formed of chamfered square box segments alternating with twin vertical spacer bars. Each crisp-edged block features mirror-polished facets and rounded corners for a structured yet fluid neckline silhouette.",
    "specs": [
      "21K pure solid gold",
      "Chamfered box & twin-bar links",
      "High-gloss faceted geometric finish",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/graceful-boxlink-chain/1-hero.jpg",
    "hoverImage": "/images/catalogue/graceful-boxlink-chain/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/graceful-boxlink-chain/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/graceful-boxlink-chain/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/graceful-boxlink-chain/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/graceful-boxlink-chain/4-model.jpg"
      }
    ]
  },
  {
    "slug": "timeless-diamond-cascade",
    "id": "6a781e4852d3bcab5e9dac29",
    "sku": "HNJ-DIA-022",
    "title": "Timeless Diamond Cascade",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "karat": "18K Gold & Natural Diamonds",
    "weight": "",
    "weightLabel": "18K Gold & Natural Diamonds",
    "stones": "Natural Cushion, Marquise & Pear-Cut Diamonds",
    "materialSummary": "18K Gold & Natural Diamonds \u00b7 Natural Cushion, Marquise & Pear-Cut Diamonds",
    "badge": "NATURAL DIAMONDS",
    "description": "An architectural study in brilliance from Aurelle x Haroon Nadeem Jewellers, uniting fluid marquise foliage with cascading diamond light. Hand-set in Lahore with calibrated symmetry, this suite captures timeless evening poise with transparent pricing and zero making charges.",
    "artisanNotes": "A high-jewelry diamond collar necklace and matching chandelier drop earrings crafted in white gold, centering on a cushion-cut diamond inside a pav\u00e9 halo flanked by clusters of marquise-cut diamond leaves. Articulated fringes of open-halo pear drops and cascading marquise links drape along the collar, mirrored in the tiered floral chandelier earrings.",
    "specs": [
      "18K White Gold sculptural collar & chandelier mountings",
      "Articulated marquise foliage & open-halo pear diamond drops",
      "Natural cushion, marquise & pear-cut diamond suite",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/timeless-diamond-cascade/1-hero.jpg",
    "hoverImage": "/images/catalogue/timeless-diamond-cascade/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/timeless-diamond-cascade/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/timeless-diamond-cascade/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/timeless-diamond-cascade/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/timeless-diamond-cascade/4-model.jpg"
      }
    ]
  },
  {
    "slug": "exquisite-diamond-sunburst",
    "id": "6a781d6d52d3bcab5e9dac1c",
    "sku": "HNJ-DIA-023",
    "title": "Exquisite Diamond Sunburst",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "karat": "18K Gold & Natural Diamonds",
    "weight": "",
    "weightLabel": "18K Gold & Natural Diamonds",
    "stones": "Natural Pear & Brilliant-Cut Diamonds",
    "materialSummary": "18K Gold & Natural Diamonds \u00b7 Natural Pear & Brilliant-Cut Diamonds",
    "badge": "NATURAL DIAMONDS",
    "description": "Engineered like a burst of starlight, this Aurelle x Haroon Nadeem Jewellers diamond suite pairs fluid linear articulation with razor-sharp brilliance. Hand-crafted in Lahore to celebrate monumental occasions, its sculptural silhouette upholds transparent craftsmanship with zero making charges.",
    "artisanNotes": "A radiating architectural diamond collar necklace paired with double-halo pear-drop earrings in white gold. The necklace fans outward from a central pear-cut diamond cluster into graduated linear tassels of square, round, and pear-shaped pav\u00e9 links, while the earrings suspend large pear-cut diamonds inside concentric double pav\u00e9 halos beneath floral studs.",
    "specs": [
      "18K White Gold articulated fan-collar & drop mountings",
      "Graduated linear diamond tassels & concentric double-halo drops",
      "Natural pear-cut & brilliant-cut pav\u00e9 diamonds throughout",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/exquisite-diamond-sunburst/1-hero.jpg",
    "hoverImage": "/images/catalogue/exquisite-diamond-sunburst/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/exquisite-diamond-sunburst/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/exquisite-diamond-sunburst/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/exquisite-diamond-sunburst/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/exquisite-diamond-sunburst/4-model.jpg"
      }
    ]
  },
  {
    "slug": "crimson-scrollwork-diamond-set",
    "id": "6a78224652d3bcab5e9dac6d",
    "sku": "HNJ-DIA-024",
    "title": "Crimson Scrollwork Diamond Set",
    "category": "Diamonds",
    "categorySlug": "diamonds",
    "karat": "18K Gold & Natural Diamonds",
    "weight": "",
    "weightLabel": "18K Gold & Natural Diamonds",
    "stones": "Natural Brilliant-Cut Diamonds & Faceted Rubies",
    "materialSummary": "18K Gold & Natural Diamonds \u00b7 Natural Brilliant-Cut Diamonds & Faceted Rubies",
    "badge": "NATURAL DIAMONDS",
    "description": "Architectural brilliance meets regal crimson poise in this Aurelle x Haroon Nadeem Jewellers diamond suite, conceived in the heritage ateliers of Rang Mahal, Lahore. Hand-set in pure 18K gold with natural diamonds and vivid ruby drops, each curve is balanced for effortless luminosity without making, wastage, or labour charges.",
    "artisanNotes": "An articulated white-toned diamond collar necklace sculpted into sweeping openwork scrollwork and heart-shaped filigree arches centered around a faceted oval crimson ruby. Smaller pear-shaped ruby drops suspend delicately along the lower edge, paired with matching chandelier drop earrings echoing the diamond filigree and ruby tear accents.",
    "specs": [
      "18K White Gold & Natural Diamonds",
      "Openwork Scrollwork & Ruby Drops",
      "Faceted Crimson Rubies with Matching Earrings",
      "Zero making, polish, wastage & labour charges"
    ],
    "image": "/images/catalogue/crimson-scrollwork-diamond-set/1-hero.jpg",
    "hoverImage": "/images/catalogue/crimson-scrollwork-diamond-set/2-detail.jpg",
    "gallery": [
      {
        "label": "Studio Hero",
        "caption": "Full studio presentation",
        "src": "/images/catalogue/crimson-scrollwork-diamond-set/1-hero.jpg"
      },
      {
        "label": "Macro Detail",
        "caption": "Zoomed craftsmanship detail",
        "src": "/images/catalogue/crimson-scrollwork-diamond-set/2-detail.jpg"
      },
      {
        "label": "Editorial Wide",
        "caption": "Zoomed-out atelier staging",
        "src": "/images/catalogue/crimson-scrollwork-diamond-set/3-wide.jpg"
      },
      {
        "label": "On Model",
        "caption": "Editorial styling perspective",
        "src": "/images/catalogue/crimson-scrollwork-diamond-set/4-model.jpg"
      }
    ]
  }
];

// Exact Verbatim 5 Outstanding Features from haroonnadeemjewellers.com
export const OUTSTANDING_FEATURES = [
  {
    num: '01',
    title: 'Expert Jewellery Manufacturer',
    content:
      'As a jewellery manufacturer, Haroon Nadeem Jewellers combines skilled craftsmanship, modern techniques, and rigorous quality standards to create pure gold jewellery in diverse designs. From concept to finished piece, every creation is produced with precision, consistency, and attention to detail.',
  },
  {
    num: '02',
    title: 'Trusted Wholesale Dealer',
    content:
      'As an established wholesale jeweller, Haroon Nadeem Jewellers offers an extensive range of pure gold jewellery for jewellers and trade buyers. With competitive wholesale pricing, dependable quality, and a diverse selection, we provide a trusted destination for businesses seeking genuine value and variety.',
  },
  {
    num: '03',
    title: 'Reputable Jewellery Retailer',
    content:
      'As a reputable jewellery retailer, Haroon Nadeem Jewellers offers a diverse selection of pure gold jewellery for customers seeking quality, variety, and value. With attentive service and dependable standards, we make every jewellery purchase a confident and rewarding experience.',
  },
  {
    num: '04',
    title: '84% Pure Gold Back Guarantee',
    content:
      'Haroon Nadeem Jewellers stands behind the purity of its gold with an 84% Pure Gold Back Guarantee, offering customers added confidence in the authenticity and value of their jewellery. It reflects our commitment to transparency, quality, and lasting trust.',
  },
  {
    num: '05',
    title: 'Exceptional Value Offer',
    content:
      'Enjoy exceptional value at Haroon Nadeem Jewellers with no making charges, no polish charges, no wastage charges, and no labour charges. Simply pay the price of the gold, making your purchase more transparent and straightforward.',
  },
];

// Exact Verbatim Guiding Lists (fO & Ax) from haroonnadeemjewellers.com
export const CRAFT_GUIDES_PRIMARY = [
  'Uncompromising Gold Purity',
  'Finest Quality Gemstones',
  'Meticulously Skilled Artisans',
  'Perfectly Balanced Designs',
];

export const CRAFT_GUIDES_SECONDARY = [
  'Impeccably Refined Finishes',
  'Distinctively Modern Aesthetics',
  'Consistently Superior Standards',
  'Extensive Style Choices',
];

export const PROMISE_HIGHLIGHTS = [
  'Sophisticated Modern Designs',
  'Advanced Finishing Techniques',
  'Guaranteed Pure Gold',
];

// Exact Verbatim Key Metrics (PN) from haroonnadeemjewellers.com
export const KEY_METRICS = [
  { value: '37K+', label: 'Signature Pieces Created with Expertise' },
  { value: '100%', label: 'Client Satisfaction Through Dedicated Service' },
  { value: '15', label: 'Years of Exceptional Craftsmanship and Service' },
  { value: '1:1', label: 'Dedicated Guidance for Every Customer' },
];

// Exact Verbatim 4 Model Shoot Series (fS) from haroonnadeemjewellers.com
export const MODEL_SHOOTS: ShootSeries[] = [
  {
    seriesId: 'hiba-bukhari',
    modelName: 'Hiba Bukhari',
    description:
      'A graceful editorial shoot showcasing exquisite jewellery designs through elegant styling and captivating visual storytelling.',
    folderName: 'shoot2',
    coverImage: '/images/shoots/shoot2/1.webp',
    previewCount: 8,
    galleryCount: 12,
  },
  {
    seriesId: 'amna-ilyas',
    modelName: 'Amna Ilyas',
    description:
      'A sophisticated evening-inspired shoot showcasing exquisite jewellery designs with rich styling, elegant details, and captivating editorial compositions.',
    folderName: 'shoot1',
    coverImage: '/images/shoots/shoot1/1.webp',
    previewCount: 8,
    galleryCount: 10,
  },
  {
    seriesId: 'memoona-qudoos',
    modelName: 'Memoona Qudoos',
    description:
      'A heritage-inspired editorial featuring classic jewellery designs blended with contemporary styling for a refined campaign.',
    folderName: 'shoot3',
    coverImage: '/images/shoots/shoot3/1.webp',
    previewCount: 8,
    galleryCount: 10,
  },
  {
    seriesId: 'mansha-pasha',
    modelName: 'Mansha Pasha',
    description:
      'A contemporary celebration of elegance featuring striking jewellery compositions, modern aesthetics, and a distinctive campaign vision.',
    folderName: 'shoot4',
    coverImage: '/images/shoots/shoot4/cover-clean.jpg',
    previewCount: 3,
    galleryCount: 3,
  },
];

export const PRODUCT_FAQS = [
  {
    q: 'What does your Exceptional Value Offer include?',
    a: 'Enjoy exceptional value at Haroon Nadeem Jewellers with no making charges, no polish charges, no wastage charges, and no labour charges. Simply pay the price of the gold, making your purchase more transparent and straightforward.',
  },
  {
    q: 'How does the 84% Pure Gold Back Guarantee work?',
    a: 'Haroon Nadeem Jewellers stands behind the purity of its gold with an 84% Pure Gold Back Guarantee, offering customers added confidence in the authenticity and value of their jewellery.',
  },
  {
    q: 'How can I check live pricing, weight, and more designs?',
    a: 'For pricing details, more designs, new variety, and a wider collection, visit our showroom at E-2567-68, Suha Bazar, Rang Mahal, Lahore, call 042-1111-0-9999, or message us on WhatsApp at 0321-345-8888.',
  },
  {
    q: 'Do you cater to both retail customers and wholesale trade buyers?',
    a: 'Yes. As an expert jewellery manufacturer, trusted wholesale dealer, and reputable jewellery retailer, we serve both individual families and trade jewellers with dependable standards and extensive variety.',
  },
  {
    q: 'Can rings, bangles, or bridal sets be customized to my exact fit?',
    a: 'Yes. Because every creation is produced in our own workshop from concept to finished piece, our artisans offer 1:1 dedicated guidance and tailored sizing.',
  },
];

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${HNJ_BRAND.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function getProductBySlug(slug: string): JewelryItem | undefined {
  return CATALOGUE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug.toLowerCase());
}
