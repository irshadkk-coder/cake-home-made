import { Cake, GalleryItem, OrderDraft, WeightOption } from '../types';

export const ATELIER_INFO = {
  brandName: 'Maison Crème',
  tagline: 'Atelier de Pâtisserie',
  phoneDisplay: '+91 77367 04281',
  whatsappNumber: '917736704281',
  hours: 'Tue – Sun, 10:00 AM – 8:00 PM',
  location: '14 Heritage Lane, Boutique District',
  instagram: '@maisoncreme.atelier',
  instagramUrl: 'https://instagram.com',
  mapsUrl: 'https://maps.google.com/?q=14+Heritage+Lane+Boutique+District',
} as const;

export const WEIGHT_OPTIONS: WeightOption[] = [0.5, 1, 1.5, 2];

export const DELIVERY_WINDOWS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (1:00 PM – 4:00 PM)',
  'Evening (4:00 PM – 7:30 PM)',
] as const;

/** Builds a responsive srcSet for local cake WebP assets stored in public/images/cakes/. */
export const cakeSrcSet = (src: string): string | undefined => {
  if (!src.startsWith('/images/cakes/') || !src.endsWith('.webp')) {
    return undefined;
  }
  const small = src.replace(/\.webp$/, '-480.webp');
  return `${small} 480w, ${src} 896w`;
};

const IMG_VANILLA = '/images/cakes/vanilla.webp';
const IMG_BLACK_WHITE_FOREST = '/images/cakes/black-white-forest.webp';
const IMG_CHOCOLATE = '/images/cakes/chocolate.webp';
const IMG_STRAWBERRY = '/images/cakes/strawberry.webp';
const IMG_MANGO = '/images/cakes/mango.webp';
const IMG_PISTA = '/images/cakes/pista.webp';
const IMG_RED_VELVET = '/images/cakes/red-velvet.webp';
const IMG_RED_VELVET_CC = '/images/cakes/red-velvet-cream-cheese.webp';
const IMG_VANCHO = '/images/cakes/vancho.webp';
const IMG_CHOCOLATE_TRUFFLE = '/images/cakes/chocolate-truffle.webp';
const IMG_RICH_CHOC_TRUFFLE = '/images/cakes/rich-chocolate-truffle.webp';
const IMG_BUTTERSCOTCH = '/images/cakes/butterscotch.webp';
const IMG_TRES_LECHES = '/images/cakes/tres-leches.webp';
const IMG_RED_BEE = '/images/cakes/red-bee.webp';
const IMG_TENDER_COCONUT = '/images/cakes/tender-coconut.webp';
const IMG_KULFI = '/images/cakes/kulfi.webp';
const IMG_NUTTY_BUBBLE = '/images/cakes/nutty-bubble.webp';
const IMG_CARAMEL_TRUFFLE = '/images/cakes/caramel-truffle.webp';
const IMG_SPANISH_DELIGHT = '/images/cakes/spanish-delight.webp';
const IMG_FALOODA = '/images/cakes/falooda.webp';
const IMG_KITKAT = '/images/cakes/kitkat.webp';
const IMG_FERRERO_ROCHER = '/images/cakes/ferrero-rocher.webp';

export const EDITORIAL_IMAGES = {
  heroCake: IMG_FERRERO_ROCHER,
  introCraft: IMG_PISTA,
  customCelebration: IMG_SPANISH_DELIGHT,
  aboutAtelier: IMG_NUTTY_BUBBLE,
} as const;

export const CAKES: Cake[] = [
  {
    id: 'vanilla',
    name: 'Vanilla',
    pricePerKg: 500,
    img: IMG_VANILLA,
    thumbnails: [IMG_VANILLA, IMG_TRES_LECHES, IMG_TENDER_COCONUT],
    shortDesc: 'Madagascar vanilla bean sponge with whipped chantilly cream.',
    detailDesc:
      'Light sponge made with real Madagascar vanilla beans, layered with lightly sweetened whipped cream and white chocolate.',
    category: 'Classic',
  },
  {
    id: 'black-white-forest',
    name: 'Black / White Forest',
    pricePerKg: 600,
    img: IMG_BLACK_WHITE_FOREST,
    thumbnails: [IMG_BLACK_WHITE_FOREST, IMG_CHOCOLATE, IMG_VANCHO],
    shortDesc: 'Dark or ivory sponge layered with cherry compote and chocolate shavings.',
    detailDesc:
      'Our refined take on the timeless forest cake: tender cocoa or vanilla sponge soaked lightly with tart cherry syrup, folded with house-made Morello cherry compote and hand-curled chocolate.',
    category: 'Classic',
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    pricePerKg: 700,
    img: IMG_CHOCOLATE,
    thumbnails: [IMG_CHOCOLATE, IMG_CHOCOLATE_TRUFFLE, IMG_RICH_CHOC_TRUFFLE],
    shortDesc: 'Classic Belgian chocolate layers finished in satin ganache.',
    detailDesc:
      'Rich Belgian chocolate sponge layered with silky satin dark ganache and delicate tempered chocolate curls for an enduringly comforting finish.',
    category: 'Chocolate',
  },
  {
    id: 'strawberry',
    name: 'Strawberry',
    pricePerKg: 700,
    img: IMG_STRAWBERRY,
    thumbnails: [IMG_STRAWBERRY, IMG_FALOODA, IMG_TRES_LECHES],
    shortDesc: 'Light vanilla sponge with fresh strawberries and blush chantilly.',
    detailDesc:
      'Delicate vanilla bean layers brushed with berry reduction, filled with macerated orchard strawberries and airy blush chantilly frosting.',
    category: 'Fruit & Floral',
  },
  {
    id: 'mango',
    name: 'Mango',
    pricePerKg: 700,
    img: IMG_MANGO,
    thumbnails: [IMG_MANGO, IMG_KULFI, IMG_PISTA],
    shortDesc: 'Alphonso mango mousse folded into tender citrus-kissed sponge.',
    detailDesc:
      'Sun-ripened Alphonso mango purée whipped into a feather-light mousse between citrus-kissed vanilla layers and finished with fresh fruit glaze.',
    category: 'Fruit & Floral',
  },
  {
    id: 'pista',
    name: 'Pista',
    pricePerKg: 800,
    img: IMG_PISTA,
    thumbnails: [IMG_PISTA, IMG_KULFI, IMG_FALOODA],
    shortDesc: 'Roasted pistachio sponge with delicate rosewater buttercream.',
    detailDesc:
      'Finely ground roasted green pistachios baked into a moist emerald sponge, paired with fragrant rosewater Swiss meringue buttercream and crushed kernels.',
    category: 'Fruit & Floral',
  },
  {
    id: 'red-velvet',
    name: 'Red Velvet',
    pricePerKg: 750,
    img: IMG_RED_VELVET,
    thumbnails: [IMG_RED_VELVET, IMG_RED_VELVET_CC, IMG_RED_BEE],
    shortDesc: 'Crimson cocoa sponge paired with silky vanilla-mascarpone frosting.',
    detailDesc:
      'Velvety buttermilk crimson sponge with a subtle hint of Dutch-process cocoa, enveloped in whipped vanilla-mascarpone cream.',
    category: 'Classic',
  },
  {
    id: 'red-velvet-cream-cheese',
    name: 'Red Velvet Cream Cheese',
    pricePerKg: 850,
    img: IMG_RED_VELVET_CC,
    thumbnails: [IMG_RED_VELVET_CC, IMG_RED_VELVET, IMG_RED_BEE],
    shortDesc: 'Signature crimson velvet crowned with tangy whipped cream cheese.',
    detailDesc:
      'Our indulgent signature red velvet layered generously with slow-whipped tangy cream cheese frosting and delicate velvet crumb piping.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'vancho',
    name: 'Vancho',
    pricePerKg: 800,
    img: IMG_VANCHO,
    thumbnails: [IMG_VANCHO, IMG_CHOCOLATE, IMG_BLACK_WHITE_FOREST],
    shortDesc: 'Marbled vanilla and dark chocolate layers with dual ganache.',
    detailDesc:
      'The harmony of Madagascar vanilla and rich dark cocoa sponges layered together with ribbons of white and dark Belgian chocolate ganache.',
    category: 'Chocolate',
  },
  {
    id: 'chocolate-truffle',
    name: 'Chocolate Truffle',
    pricePerKg: 800,
    img: IMG_CHOCOLATE_TRUFFLE,
    thumbnails: [IMG_CHOCOLATE_TRUFFLE, IMG_RICH_CHOC_TRUFFLE, IMG_CHOCOLATE],
    shortDesc: 'Dense chocolate sponge covered in whipped truffle ganache.',
    detailDesc:
      'Moist cocoa sponge filled and glazed with smooth dark chocolate truffle ganache.',
    category: 'Chocolate',
  },
  {
    id: 'rich-chocolate-truffle',
    name: 'Rich Chocolate Truffle',
    pricePerKg: 1000,
    img: IMG_RICH_CHOC_TRUFFLE,
    thumbnails: [IMG_RICH_CHOC_TRUFFLE, IMG_CHOCOLATE_TRUFFLE, IMG_CARAMEL_TRUFFLE],
    shortDesc: '70% Valrhona dark ganache mirror glaze with 24k gold leaf.',
    detailDesc:
      'Our house showstopper built with single-origin 70% dark couverture ganache, glossy mirror glaze, and hand-applied edible gold leaf accents.',
    category: 'Chocolate',
  },
  {
    id: 'butterscotch',
    name: 'Butterscotch',
    pricePerKg: 800,
    img: IMG_BUTTERSCOTCH,
    thumbnails: [IMG_BUTTERSCOTCH, IMG_SPANISH_DELIGHT, IMG_NUTTY_BUBBLE],
    shortDesc: 'Salted amber caramel sponge with crisp hazelnut praline shards.',
    detailDesc:
      'Brown-butter vanilla sponge steeped in slow-cooked amber butterscotch sauce and finished with toasted golden praline crunch.',
    category: 'Classic',
  },
  {
    id: 'tres-leches',
    name: 'Tres Leches',
    pricePerKg: 900,
    img: IMG_TRES_LECHES,
    thumbnails: [IMG_TRES_LECHES, IMG_STRAWBERRY, IMG_TENDER_COCONUT],
    shortDesc: 'Three-milk soaked sponge topped with torched Swiss meringue and berries.',
    detailDesc:
      'Cloud-like genoise lovingly soaked in cardamom-infused three-milk custard, crowned with lightly torched Swiss meringue and fresh seasonal berries.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'red-bee',
    name: 'Red Bee',
    pricePerKg: 900,
    img: IMG_RED_BEE,
    thumbnails: [IMG_RED_BEE, IMG_RED_VELVET_CC, IMG_RED_VELVET],
    shortDesc: 'Wildflower honey-infused crimson sponge with honeycomb shards.',
    detailDesc:
      'Ruby red sponge layered with wildflower honey, whipped mascarpone frosting, and crunchy honeycomb.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'tender-coconut',
    name: 'Tender Coconut',
    pricePerKg: 900,
    img: IMG_TENDER_COCONUT,
    thumbnails: [IMG_TENDER_COCONUT, IMG_TRES_LECHES, IMG_PISTA],
    shortDesc: 'Snowy coconut chantilly layered with fresh tender coconut ribbons.',
    detailDesc:
      'Delicate ivory sponge steeped in fresh coconut water, layered with delicate cream and hand-scooped ribbons of chilled tender coconut.',
    category: 'Fruit & Floral',
  },
  {
    id: 'kulfi',
    name: 'Kulfi',
    pricePerKg: 900,
    img: IMG_KULFI,
    thumbnails: [IMG_KULFI, IMG_PISTA, IMG_FALOODA],
    shortDesc: 'Cardamom, saffron, and pistachio cream sponge with rose petals.',
    detailDesc:
      'Inspired by slow-simmered royal kulfi: green cardamom sponge soaked in saffron rabri reduction, layered with pistachio cream and dried rose petals.',
    category: 'Fruit & Floral',
  },
  {
    id: 'nutty-bubble',
    name: 'Nutty Bubble',
    pricePerKg: 900,
    img: IMG_NUTTY_BUBBLE,
    thumbnails: [IMG_NUTTY_BUBBLE, IMG_SPANISH_DELIGHT, IMG_BUTTERSCOTCH],
    shortDesc: 'Roasted hazelnut, almond, and cashew praline crunch over mocha cream.',
    detailDesc:
      'Decadent roasted nut medley folded into caramelized praline buttercream and delicate chocolate-mocha sponge layers.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'caramel-truffle',
    name: 'Caramel Truffle',
    pricePerKg: 800,
    img: IMG_CARAMEL_TRUFFLE,
    thumbnails: [IMG_CARAMEL_TRUFFLE, IMG_CHOCOLATE_TRUFFLE, IMG_RICH_CHOC_TRUFFLE],
    shortDesc: 'Silky chocolate ganache layered with warm salted caramel.',
    detailDesc:
      'Tender dark chocolate layers interlaced with glossy sea-salted caramel ribbons and satin couverture ganache.',
    category: 'Chocolate',
  },
  {
    id: 'spanish-delight',
    name: 'Spanish Delight',
    pricePerKg: 1000,
    img: IMG_SPANISH_DELIGHT,
    thumbnails: [IMG_SPANISH_DELIGHT, IMG_NUTTY_BUBBLE, IMG_BUTTERSCOTCH],
    shortDesc: 'Caramelized almond praline and espresso-kissed cream sponge.',
    detailDesc:
      'Soft sponge layered with condensed-milk mousse, roasted caramelized almond praline, and a hint of espresso.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'falooda',
    name: 'Falooda',
    pricePerKg: 800,
    img: IMG_FALOODA,
    thumbnails: [IMG_FALOODA, IMG_STRAWBERRY, IMG_PISTA],
    shortDesc: 'Rose-milk sponge with sweet basil seeds, pistachio, and blush cream.',
    detailDesc:
      'A nostalgic celebration dessert translated into airy rose-milk cake with delicate sabja pearls, crushed pistachios, and silky blush chantilly.',
    category: 'Fruit & Floral',
  },
  {
    id: 'kitkat',
    name: 'KitKat',
    pricePerKg: 1200,
    img: IMG_KITKAT,
    thumbnails: [IMG_KITKAT, IMG_CHOCOLATE, IMG_FERRERO_ROCHER],
    shortDesc: 'Artisan chocolate wafer crunch layered with dark chocolate ganache.',
    detailDesc:
      'Playful yet elevated: rich Belgian chocolate sponge filled with crisp wafer praline ganache and framed in chocolate wafer batons.',
    category: 'Luxe & Specialty',
  },
  {
    id: 'ferrero-rocher',
    name: 'Ferrero Rocher',
    pricePerKg: 1200,
    img: IMG_FERRERO_ROCHER,
    thumbnails: [IMG_FERRERO_ROCHER, IMG_RICH_CHOC_TRUFFLE, IMG_NUTTY_BUBBLE],
    shortDesc: 'Piedmont hazelnut gianduja ganache with crisp wafer and gold accents.',
    detailDesc:
      'Layers of cocoa sponge filled with silky roasted Piedmont hazelnut gianduja, crunchy feuilletine wafer shards, and whole gilded truffles.',
    category: 'Luxe & Specialty',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    src: IMG_STRAWBERRY,
    alt: 'Layered strawberry chantilly cake with fresh berries and edible flowers',
    title: 'Strawberry Chantilly',
    caption: 'Fresh seasonal strawberries folded into airy blush chantilly frosting.',
  },
  {
    id: 'g-2',
    src: IMG_MANGO,
    alt: 'Alphonso mango mousse cake topped with hand-carved mango roses',
    title: 'Alphonso Mango Rose',
    caption: 'Sun-ripened Alphonso mango mousse layered over citrus-kissed vanilla sponge.',
  },
  {
    id: 'g-3',
    src: IMG_RICH_CHOC_TRUFFLE,
    alt: 'Rich chocolate truffle mirror glaze cake with dark shards and gold leaf',
    title: 'Rich Chocolate Truffle',
    caption: '70% Valrhona dark ganache mirror glaze finished with hand-applied gold leaf.',
  },
  {
    id: 'g-4',
    src: IMG_SPANISH_DELIGHT,
    alt: 'Spanish Delight praline cake crowned with spun caramel sugar',
    title: 'Spanish Delight',
    caption: 'Espresso-kissed cream sponge layered with caramelized almond praline and spun sugar.',
  },
  {
    id: 'g-5',
    src: IMG_PISTA,
    alt: 'Pistachio and rosewater buttercream cake slice with rosebuds',
    title: 'Pistachio & Rosewater',
    caption: 'Roasted green pistachio sponge paired with fragrant rosewater cream.',
  },
  {
    id: 'g-6',
    src: IMG_RED_VELVET_CC,
    alt: 'Red velvet cream cheese cake garnished with velvet crumbs and berries',
    title: 'Red Velvet Cream Cheese',
    caption: 'Signature crimson velvet finished with tangy whipped cream cheese frosting.',
  },
  {
    id: 'g-7',
    src: IMG_BLACK_WHITE_FOREST,
    alt: 'Black forest cake layered with dark cherries, cream, and chocolate curls',
    title: 'Black / White Forest',
    caption: 'Tender cocoa sponge layered with tart cherry compote and dark chocolate shavings.',
  },
  {
    id: 'g-8',
    src: IMG_FERRERO_ROCHER,
    alt: 'Ferrero Rocher hazelnut chocolate cake with gilded truffles',
    title: 'Ferrero Rocher',
    caption: 'Roasted Piedmont hazelnut gianduja ganache crowned with whole gilded truffles.',
  },
];

export const formatINR = (amount: number): string =>
  `₹${Math.round(amount).toLocaleString('en-IN')}`;

export const formatWeight = (w: WeightOption): string => `${w} KG`;

export const buildWhatsAppMessage = (draft: OrderDraft): string => {
  if (draft.kind === 'signature') {
    const total = draft.cake.pricePerKg * draft.weight;
    const lines = [
      'Hello Maison Crème! I would like to place a cake order:',
      '',
      `Cake: ${draft.cake.name}`,
      `Weight: ${draft.weight} KG`,
      `Base Price: ${formatINR(draft.cake.pricePerKg)} / KG`,
      `Total Price: ${formatINR(total)}`,
      '',
      `Name: ${draft.delivery.customerName}`,
      `Phone: ${draft.delivery.phoneNumber}`,
      `Delivery Date: ${draft.delivery.deliveryDate}`,
      `Delivery Window: ${draft.delivery.deliveryWindow}`,
      `Delivery Address: ${draft.delivery.deliveryAddress}`,
    ];
    if (draft.delivery.specialInstructions.trim()) {
      lines.push(`Special Instructions: ${draft.delivery.specialInstructions.trim()}`);
    }
    return lines.join('\n');
  }

  const estPrice = draft.request.pricePerKg * draft.request.weight;
  const lines = [
    'Hello Maison Crème! I would like to request a custom cake:',
    '',
    `Flavour: ${draft.request.flavourName} (${formatINR(draft.request.pricePerKg)} / KG)`,
    `Preferred Weight: ${draft.request.weight} KG`,
    `Estimated Base Total: ${formatINR(estPrice)} (final quote after design review)`,
    `Cake Shape: ${draft.request.shape}`,
    `Required Date: ${draft.request.requiredDate}`,
    `Preferred Delivery Time: ${draft.request.deliveryWindow}`,
    '',
    `Name: ${draft.request.customerName}`,
    `Phone: ${draft.request.phoneNumber}`,
    `Design Description: ${draft.request.designDescription || 'To be discussed'}`,
  ];
  if (draft.request.specialMessage.trim()) {
    lines.push(`Message on Cake: ${draft.request.specialMessage.trim()}`);
  }
  if (draft.request.referenceImageName) {
    lines.push(
      `Reference Image: ${draft.request.referenceImageName} (I will attach this photo in our chat)`
    );
  }
  return lines.join('\n');
};

export const buildWhatsAppUrl = (message: string): string =>
  `https://wa.me/${ATELIER_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
