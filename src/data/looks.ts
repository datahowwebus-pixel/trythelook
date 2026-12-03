export type LookCategory = 'Streetwear' | 'Sportswear' | 'Gym & Fitness';

export interface LookProduct {
  id: string;
  brand: string;
  categoryTag?: string;
  name: string;
  price: number;
  material: string;
  sizes: string[];
  defaultSize: string;
  imageUrl: string;
}

export interface EditorialLook {
  id: string;
  indexLabel: string;
  title: string;
  category: LookCategory;
  categories: LookCategory[];
  collection: string;
  description: string;
  modelImage: string;
  items: LookProduct[];
}

export const LOOK_CATEGORIES: Array<'All' | LookCategory> = [
  'All',
  'Streetwear',
  'Sportswear',
  'Gym & Fitness',
];

export const EDITORIAL_LOOKS: EditorialLook[] = [
  {
    id: 'look-01',
    indexLabel: '01',
    title: 'Sand Atelier',
    category: 'Streetwear',
    categories: ['Streetwear'],
    collection: 'Streetwear · Workwear',
    description:
      'Relaxed cropped cotton twill blouson layered over heavyweight combed jersey and vintage-wash indigo denim.',
    modelImage: '/src/assets/images/products/look_sand_clean.jpg',
    items: [
      {
        id: 'p-01-blouson',
        brand: 'CARHARTT WIP',
        name: 'Canvas Zip Blouson',
        price: 245.0,
        material: '12oz Organic Cotton Canvas',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_olive_overshirt.jpg',
      },
      {
        id: 'p-01-denim',
        brand: 'OUR LEGACY',
        name: 'Third Cut Indigo Denim',
        price: 290.0,
        material: '14oz Italian Washed Denim',
        sizes: ['28', '30', '32', '34'],
        defaultSize: '30',
        imageUrl: '/src/assets/images/products/prod_light_denim.jpg',
      },
      {
        id: 'p-01-sneaker',
        brand: 'NEW BALANCE',
        categoryTag: 'MADE IN USA',
        name: '990v6 Grey Suede',
        price: 215.0,
        material: 'Pigskin Suede & Breathable Mesh',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_retro_grey_sneaker.jpg',
      },
    ],
  },
  {
    id: 'look-02',
    indexLabel: '02',
    title: 'Ash Archive',
    category: 'Streetwear',
    categories: ['Streetwear'],
    collection: 'Streetwear · Core Fleece',
    description:
      'Drop-shoulder 520gsm French terry pullover paired with distressed ice-wash carpenter denim and suede runners.',
    modelImage: '/src/assets/images/look_ash_hoodie_1796319081431.jpg',
    items: [
      {
        id: 'p-02-hoodie',
        brand: 'FEAR OF GOD ESSENTIALS',
        name: 'Heavy Fleece Hoodie',
        price: 165.0,
        material: '520 GSM Brushed Cotton Fleece',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'L',
        imageUrl: '/src/assets/images/products/prod_black_hoodie.jpg',
      },
      {
        id: 'p-02-denim',
        brand: 'ACNE STUDIOS',
        name: '2021M Loose Ice-Wash',
        price: 340.0,
        material: '13.5oz Non-Stretch Vintage Denim',
        sizes: ['28', '30', '32', '34'],
        defaultSize: '32',
        imageUrl: '/src/assets/images/products/prod_light_denim.jpg',
      },
      {
        id: 'p-02-sneaker',
        brand: 'NEW BALANCE',
        categoryTag: 'ARCHIVAL',
        name: '996 Heritage Suede',
        price: 140.0,
        material: 'Brushed Grey Suede & EVA Sole',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_retro_grey_sneaker.jpg',
      },
    ],
  },
  {
    id: 'look-03',
    indexLabel: '03',
    title: 'Terracotta Knit',
    category: 'Streetwear',
    categories: ['Streetwear'],
    collection: 'Streetwear · Knitwear',
    description:
      'Chunky 5-gauge fisherman rib crewneck in burnt terracotta layered with pleated charcoal wool trousers.',
    modelImage: '/src/assets/images/look_rust_knit_1796319081052.jpg',
    items: [
      {
        id: 'p-03-knit',
        brand: 'AURALEE',
        name: 'Fisherman Rib Crewneck',
        price: 275.0,
        material: '100% Extra-Fine Merino Wool',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_rust_knit.jpg',
      },
      {
        id: 'p-03-trousers',
        brand: 'STUDIO NICHOLSON',
        name: 'Volume Wool Trousers',
        price: 310.0,
        material: 'Virgin Wool Flannel Blend',
        sizes: ['28', '30', '32', '34'],
        defaultSize: '30',
        imageUrl: '/src/assets/images/products/prod_charcoal_trousers.jpg',
      },
      {
        id: 'p-03-sneaker',
        brand: 'COMMON PROJECTS',
        categoryTag: 'ITALIAN LEATHER',
        name: 'Retro Low White & Suede',
        price: 235.0,
        material: 'Nappa Calfskin & Rubber Cupsole',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_white_court_sneaker.jpg',
      },
    ],
  },
  {
    id: 'look-04',
    indexLabel: '04',
    title: 'Aero Track',
    category: 'Sportswear',
    categories: ['Sportswear', 'Gym & Fitness'],
    collection: 'Sportswear · All-Weather Run',
    description:
      'Featherweight water-repellent ripstop track shell engineered over tapered stretch-woven track pants and cushioned road runners.',
    modelImage: '/src/assets/images/products/look_sport_clean.jpg',
    items: [
      {
        id: 'p-04-trackjacket',
        brand: 'ON RUNNING',
        name: 'Weather Track Jacket Slate',
        price: 220.0,
        material: 'Japanese DWR Ripstop Nylon',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_navy_track_jacket.jpg',
      },
      {
        id: 'p-04-trackpant',
        brand: 'NIKE RUNNING',
        name: 'Phenom Woven Track Pant',
        price: 130.0,
        material: '4-Way Stretch Dri-FIT Knit',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_black_gym_joggers.jpg',
      },
      {
        id: 'p-04-runner',
        brand: 'ASICS',
        categoryTag: 'GEL TECH',
        name: 'Gel-Kayano 14 Nimbus',
        price: 165.0,
        material: 'Engineered Mesh & FlyteFoam',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_running_shoe.jpg',
      },
    ],
  },
  {
    id: 'look-05',
    indexLabel: '05',
    title: 'Street Boy',
    category: 'Streetwear',
    categories: ['Streetwear', 'Sportswear'],
    collection: 'Streetwear · Signature Edit',
    description:
      'Oversized 310gsm matte black boxy tee paired with ultra-wide vintage wash denim and retro court silhouettes.',
    modelImage: '/src/assets/images/products/look_black_tee_clean.jpg',
    items: [
      {
        id: 'p-05-hoodie',
        brand: 'NIKE',
        name: 'Hoodie Black',
        price: 186.0,
        material: '460 GSM Heavyweight Fleece',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'L',
        imageUrl: '/src/assets/images/products/prod_black_hoodie.jpg',
      },
      {
        id: 'p-05-jordan',
        brand: 'NIKE',
        categoryTag: 'RETRO COURT',
        name: 'Air Heritage Low Grey',
        price: 198.0,
        material: 'Suede Overlay & Air Cushioning',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_retro_grey_sneaker.jpg',
      },
      {
        id: 'p-05-tee',
        brand: 'DIME',
        name: 'Heavy Boxy T-shirt',
        price: 108.0,
        material: '310 GSM Pre-Shrunk Jersey',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_black_boxy_tee.jpg',
      },
    ],
  },
  {
    id: 'look-06',
    indexLabel: '06',
    title: 'Core Compression',
    category: 'Gym & Fitness',
    categories: ['Gym & Fitness'],
    collection: 'Gym & Fitness · Strength Lab',
    description:
      'Mapped seamless compression training jersey built for high-output sessions, matched with articulated gym joggers and stable trainers.',
    modelImage: '/src/assets/images/products/look_gym_clean.jpg',
    items: [
      {
        id: 'p-06-compression',
        brand: 'GYMSHARK',
        name: 'Apex Seamless Compression Tee',
        price: 54.0,
        material: 'Sweat-Wicking Nylon Elastane Knit',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_charcoal_compression_tee.jpg',
      },
      {
        id: 'p-06-joggers',
        brand: 'ALO YOGA',
        name: 'Conquer Performance Jogger',
        price: 118.0,
        material: 'Lightweight Breathable Interlock',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_black_gym_joggers.jpg',
      },
      {
        id: 'p-06-trainer',
        brand: 'NIKE TRAINING',
        categoryTag: 'CROSS-TRAINER',
        name: 'Metcon 9 Slate Runner',
        price: 150.0,
        material: 'HyperLift Plate & Mesh Upper',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_running_shoe.jpg',
      },
    ],
  },
  {
    id: 'look-07',
    indexLabel: '07',
    title: 'Olive Utility',
    category: 'Streetwear',
    categories: ['Streetwear'],
    collection: 'Streetwear · Field Capsule',
    description:
      'Boxy Japanese twill overshirt with twin bellows pockets balanced against tailored charcoal trousers and retro suede runners.',
    modelImage: '/src/assets/images/look_olive_overshirt_1796319080938.jpg',
    items: [
      {
        id: 'p-07-overshirt',
        brand: 'UNIVERSAL WORKS',
        name: 'Bakers Field Overshirt',
        price: 195.0,
        material: '10oz Military Twill Cotton',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_olive_overshirt.jpg',
      },
      {
        id: 'p-07-pants',
        brand: 'STÜSSY',
        name: 'Pleated Carpenter Trouser',
        price: 175.0,
        material: '14oz Enzyme-Washed Wool Blend',
        sizes: ['28', '30', '32', '34'],
        defaultSize: '32',
        imageUrl: '/src/assets/images/products/prod_charcoal_trousers.jpg',
      },
      {
        id: 'p-07-sneaker',
        brand: 'NEW BALANCE',
        categoryTag: '991V2',
        name: 'Made in UK Nimbus',
        price: 240.0,
        material: 'Nubuck Leather & Mesh',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_retro_grey_sneaker.jpg',
      },
    ],
  },
  {
    id: 'look-08',
    indexLabel: '08',
    title: 'Tempo Half-Zip',
    category: 'Gym & Fitness',
    categories: ['Gym & Fitness', 'Sportswear'],
    collection: 'Gym & Fitness · Endurance',
    description:
      'Moisture-managing quarter-zip layer paired with sweat-wicking track bottoms and responsive marathon cushioning.',
    modelImage: '/src/assets/images/look_fitness_quarterzip_1796319588456.jpg',
    items: [
      {
        id: 'p-08-pullover',
        brand: 'LULULEMON',
        name: 'Pace Breaker Tech Layer',
        price: 128.0,
        material: 'Brushed Sweat-Wicking Rulu Knit',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_navy_track_jacket.jpg',
      },
      {
        id: 'p-08-shortpant',
        brand: 'VUORI',
        name: 'Kore Compression Kit',
        price: 98.0,
        material: 'Recycled Performance Stretch',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_black_gym_joggers.jpg',
      },
      {
        id: 'p-08-shoe',
        brand: 'HOKA',
        categoryTag: 'CARBON ROAD',
        name: 'Clifton 9 White & Stone',
        price: 145.0,
        material: 'Compression-Molded EVA Foam',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_white_court_sneaker.jpg',
      },
    ],
  },
  {
    id: 'look-09',
    indexLabel: '09',
    title: 'Bone Minimal',
    category: 'Streetwear',
    categories: ['Streetwear'],
    collection: 'Streetwear · Studio Essentials',
    description:
      'Heavyweight structured jersey tee worn loose over slate-washed denim and crisp court leather low-tops.',
    modelImage: '/src/assets/images/look_bone_tee_denim_1796319081566.jpg',
    items: [
      {
        id: 'p-09-tee',
        brand: 'COLE BUXTON',
        name: 'Warm-Up Heavy Tee',
        price: 115.0,
        material: '320 GSM Structured Cotton',
        sizes: ['S', 'M', 'L', 'XL'],
        defaultSize: 'M',
        imageUrl: '/src/assets/images/products/prod_black_boxy_tee.jpg',
      },
      {
        id: 'p-09-denim',
        brand: 'LEVI’S VINTAGE',
        name: '501 Relaxed Slate Wash',
        price: 225.0,
        material: '13oz Selvedge Cotton Denim',
        sizes: ['28', '30', '32', '34'],
        defaultSize: '30',
        imageUrl: '/src/assets/images/products/prod_light_denim.jpg',
      },
      {
        id: 'p-09-sneaker',
        brand: 'AXEL ARIGATO',
        categoryTag: 'COURT',
        name: 'Clean 90 White & Grey',
        price: 185.0,
        material: 'Full-Grain Leather & Suede Toe',
        sizes: ['US 8', 'US 9', 'US 10', 'US 11', 'US 12'],
        defaultSize: 'US 10',
        imageUrl: '/src/assets/images/products/prod_white_court_sneaker.jpg',
      },
    ],
  },
];

export const BUNDLE_DISCOUNT_RATE = 0.1;

export function getLookOriginalTotal(look: EditorialLook): number {
  return look.items.reduce((sum, item) => sum + item.price, 0);
}

export function getLookBundleTotal(look: EditorialLook): number {
  return Number((getLookOriginalTotal(look) * (1 - BUNDLE_DISCOUNT_RATE)).toFixed(2));
}
