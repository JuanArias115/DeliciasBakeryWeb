import { Product } from '../models/product.model';

const PRODUCT_IMAGES = {
  cheesecakeHeart:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484800/cheesecake-frutos-rojos-corazon-01_oabnar.png',
  cheesecakeMedium:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484798/cheesecake-frutos-rojos-mediano-01_nezkdv.png',
  cheesecakeLarge:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484799/cheesecake-maracuya-grande-01_plmfdr.png',
  cheesecakeNewYork:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484799/cheesecake-frutos-rojos-newYork-01_rbfm0s.png',
  cheesecakeNewYorkSecond: '/assets/products/new-york-cheesecake/new-york-cheesecake-02.jpg',
  tiramisu:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484804/postres-tiramisu-01_vmynj7.png',
  brownieRound:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484800/postres-brownie-01_ht1fm1.png',
  brownieHeart:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484803/postres-brownie-corazon-01_ulwsls.png',
  brownieBites:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484802/postres-brownie-Bites-01_s1v38a.png',
  cupcakes01:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736450/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-01.jpg',
  cupcakesHero:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773596806/postres-cupcakes-01_dytgoo.jpg',
  cupcakes02:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736454/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-02.jpg',
  cupcakes03:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736457/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-03.jpg',
  cupcakes04:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736463/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-04.jpg',
  cupcakes05:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736466/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-05.jpg',
  cupcakes06:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736469/deliciasbakery/web/productos/cupcakes-personalizados/cupcakes-06.jpg',
  cookiesNewYork:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484813/postres-cookies-new-york-01_ketfc6.png',
  galletasPortada:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736482/deliciasbakery/web/productos/galletas/galletas-portada.jpg',
  galletas01:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736486/deliciasbakery/web/productos/galletas/galletas-01.jpg',
  galletas02:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736492/deliciasbakery/web/productos/galletas/galletas-02.jpg',
  galletas03:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736496/deliciasbakery/web/productos/galletas/galletas-03.jpg',
  galletas04:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736505/deliciasbakery/web/productos/galletas/galletas-04.jpg',
  galletas05:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736510/deliciasbakery/web/productos/galletas/galletas-05.jpg',
  galletas06:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736542/deliciasbakery/web/productos/galletas/galletas-06.jpg',
  cookiesClassic:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484801/postres-cookies-01_eonnr6.png',
  chocoFresas:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484801/postres-choco-fresas-rosas-01_txvvwq.png',
  trufas01:
    '/assets/products/trufas/trufas-portada-rosa.png',
  trufas02:
    '/assets/products/trufas/trufas-02.jpg',
  trufas03: '/assets/products/trufas/trufas-01.jpg',
  alfajores:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1773484799/postres-alfajores-01_lwr6zq.png',
  desayunoPortada:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736548/deliciasbakery/web/categorias/desayunos/desayunos-portada.png',
  desayuno01:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736557/deliciasbakery/web/categorias/desayunos/desayunos-01.jpg',
  desayuno02:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1784736567/deliciasbakery/web/categorias/desayunos/desayunos-02.jpg',
  tablaQuesos01:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1785312032/deliciasbakery/web/productos/tabla-de-quesos/tabla-de-quesos-01.jpg',
  tablaQuesos02:
    '/assets/products/tabla-de-quesos/tabla-de-quesos-02.jpg',
  customCake:
    'https://res.cloudinary.com/dscih1izv/image/upload/v1772967829/44030994-FE0B-4175-9526-D73DEF04F4D7_hcmlti.jpg',
  customCake02: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_02_k8hom6.jpg',
  customCake03: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_03_n5xbml.jpg',
  customCake04: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_04_pd4tpx.jpg',
  customCake05: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_05_r3pumj.jpg',
  customCake06: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_06_h5riuq.jpg',
  customCake07: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593758/postres_cakes_07_qg4sqd.jpg',
  customCake09: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593759/postres_cakes_09_bogq2x.jpg',
  customCake10: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593759/postres_cakes_10_v3dsyg.jpg',
  customCake11: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593759/postres_cakes_11_bx2sm4.jpg',
  customCake12: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593760/postres_cakes_12_dgusfh.jpg',
  customCake13: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593760/postres_cakes_13_hbrdb3.jpg',
  customCake14: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593760/postres_cakes_14_ywqxv5.jpg',
  customCake15: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593760/postres_cakes_15_twiryz.jpg',
  customCake15b: 'https://res.cloudinary.com/dscih1izv/image/upload/v1773593761/postres_cakes_15_cptnmt.heic'
} as const;

export const PRODUCT_CATEGORY_LABELS = {
  'cheesecakes-tiramisu': 'Cheesecakes y tiramisú',
  brownies: 'Brownies',
  'tortas-mini-cakes': 'Tortas y Mini Cakes',
  'postres-detalles': 'Postres y Detalles',
  'fechas-especiales': 'Fechas especiales',
  desayunos: 'Desayunos',
  'linea-fit': 'Línea Fit',
  catering: 'Catering y mesas de postres'
} as const;

export const PRODUCT_CATEGORIES: { value: Product['category']; label: string }[] = [
  { value: 'cheesecakes-tiramisu', label: PRODUCT_CATEGORY_LABELS['cheesecakes-tiramisu'] },
  { value: 'brownies', label: PRODUCT_CATEGORY_LABELS.brownies },
  { value: 'tortas-mini-cakes', label: PRODUCT_CATEGORY_LABELS['tortas-mini-cakes'] },
  { value: 'postres-detalles', label: PRODUCT_CATEGORY_LABELS['postres-detalles'] },
  { value: 'fechas-especiales', label: PRODUCT_CATEGORY_LABELS['fechas-especiales'] },
  { value: 'desayunos', label: PRODUCT_CATEGORY_LABELS.desayunos },
  { value: 'linea-fit', label: PRODUCT_CATEGORY_LABELS['linea-fit'] },
  { value: 'catering', label: PRODUCT_CATEGORY_LABELS.catering }
];

export const OCCASIONS = [
  { value: 'cumpleanos', label: 'Cumpleaños' },
  { value: 'aniversarios', label: 'Aniversarios' },
  { value: 'amor-amistad', label: 'Amor y amistad' },
  { value: 'infantil', label: 'Infantil' },
  { value: 'empresarial-eventos', label: 'Empresarial y eventos' },
  { value: 'fechas-especiales', label: 'Fechas especiales' }
] as const;

export type ProductOccasion = (typeof OCCASIONS)[number]['value'];

const CHEESECAKE_FLAVORS = [
  { id: 'frutos-rojos', label: 'Frutos Rojos', tier: 'classic' as const },
  { id: 'maracuya', label: 'Maracuyá', tier: 'classic' as const },
  { id: 'fresa', label: 'Fresa', tier: 'classic' as const },
  { id: 'mora', label: 'Mora', tier: 'classic' as const },
  { id: 'limon', label: 'Limón', tier: 'classic' as const },
  { id: 'arequipe', label: 'Arequipe', tier: 'classic' as const },
  { id: 'nutella', label: 'Nutella', tier: 'classic' as const },
  { id: 'lulo', label: 'Lulo', tier: 'classic' as const },
  { id: 'mango', label: 'Mango', tier: 'classic' as const },
  { id: 'durazno', label: 'Durazno', tier: 'classic' as const },
  { id: 'oreo', label: 'Oreo', tier: 'classic' as const },
  { id: 'arandanos', label: 'Arándanos', tier: 'premium' as const, surcharge: 7000 },
  { id: 'milo', label: 'Milo', tier: 'premium' as const, surcharge: 7000 },
  { id: 'chocoramo', label: 'Chocoramo', tier: 'premium' as const, surcharge: 7000 },
  {
    id: 'mix',
    label: 'Mix (Hershey’s, M&M, Oreo o Milo)',
    tier: 'premium' as const,
    surcharge: 7000
  }
];

const NEW_YORK_CHEESECAKE_FLAVORS = [
  { id: 'frutos-rojos', label: 'Frutos rojos', tier: 'classic' as const },
  { id: 'maracuya', label: 'Maracuyá', tier: 'classic' as const },
  { id: 'oreo', label: 'Oreo', tier: 'classic' as const },
  { id: 'arandanos', label: 'Arándanos', tier: 'premium' as const, surcharge: 10000 },
  { id: 'milo', label: 'Milo', tier: 'premium' as const, surcharge: 10000 },
  { id: 'pistacho', label: 'Pistacho', tier: 'premium' as const, surcharge: 10000 }
] as const;

const CUPCAKE_FLAVORS = [
  { id: 'vanilla', label: 'Vanilla' },
  { id: 'red-velvet', label: 'Red Velvet' },
  { id: 'chocolate', label: 'Chocolate' }
] as const;

const BREAKFAST_EGG_OPTIONS = [
  { id: 'pericos', label: 'Pericos' },
  { id: 'rancheros', label: 'Rancheros' },
  { id: 'jamon', label: 'Jamón' },
  { id: 'queso', label: 'Queso' },
  { id: 'maiz', label: 'Maíz' }
] as const;

const BREAKFAST_BASE_OPTIONS = [
  { id: 'pancakes-corazon', label: 'Pancakes en forma de corazón' },
  { id: 'pancakes-redondos', label: 'Pancakes redondos' },
  { id: 'waffles', label: 'Waffles' }
] as const;

const BREAKFAST_TOPPING_OPTIONS = [
  { id: 'nutella', label: 'Nutella' },
  { id: 'mermelada', label: 'Mermelada' },
  { id: 'miel', label: 'Miel' }
] as const;

const BREAKFAST_FIT_EXTRAS = [
  { id: 'fit-base', label: 'Pancakes o waffles fit', surcharge: 4000 },
  { id: 'proteina', label: 'Scoop de proteína', surcharge: 5000 }
] as const;

const BREAKFAST_ADDITIONS = [
  { id: 'tinto', label: 'Tinto', surcharge: 3000 },
  { id: 'cafe-con-leche', label: 'Café con leche', surcharge: 5000 },
  { id: 'milo', label: 'Milo', surcharge: 5000 },
  { id: 'chocolate', label: 'Chocolate', surcharge: 5000 },
  { id: 'wrap', label: 'Wrap de jamón, queso, tomate y lechuga', surcharge: 12000 },
  { id: 'cereal-yogurt', label: 'Cereal con yogurt', surcharge: 12000 },
  { id: 'sandwich', label: 'Sándwich de jamón y queso', surcharge: 12000 }
] as const;

const BROWNIE_TOPPINGS = [
  { id: 'azucar', label: 'Azúcar pulverizada (clásico)' },
  { id: 'arequipe-oreo', label: 'Arequipe y Oreo' },
  { id: 'chocolate-blanco', label: 'Chocolate blanco + chispas de corazón' },
  { id: 'chocolate-oscuro', label: 'Chocolate oscuro + chispas de corazón' },
  { id: 'chocolate-rojo', label: 'Chocolate rojo + chispas de corazón' }
] as const;

const BROWNIE_HEART_TOPPINGS = [
  { id: 'azucar', label: 'Azúcar pulverizada (clásico)' },
  { id: 'chocolate-rojo', label: 'Chocolate rojo + chispas de corazón' }
] as const;

const COOKIE_MIX_FLAVORS = [
  { id: 'chocochips', label: 'Chocochips' },
  { id: 'nutella', label: 'Nutella' },
  { id: 'oreo', label: 'Oreo' },
  { id: 'galleta-milo', label: 'Galleta Milo' },
  { id: 'hersheys-blanca', label: 'Hershey’s Blanca' },
  { id: 'pistacho', label: 'Pistacho' },
  { id: 'birthday-cake', label: 'Birthday Cake' },
  { id: 'red-velvet', label: 'Red Velvet' },
  { id: 'nueces-almendras', label: 'Nueces y Almendras' }
] as const;

const CROOKIE_FLAVORS = [
  { id: 'clasico', label: 'Clásico' },
  { id: 'peanut-butter', label: 'Peanut butter' }
] as const;

const TRUFFLE_COATINGS = [
  { id: 'blanco', label: 'Chocolate blanco' },
  { id: 'oscuro', label: 'Chocolate oscuro' },
  { id: 'mixto', label: 'Mixto (chocolate blanco y oscuro)' }
] as const;

const TRUFFLE_TOPPINGS = [
  { id: 'corazon', label: 'Chispas de corazón' },
  { id: 'glitter-dorado', label: 'Glitter comestible dorado' },
  { id: 'glitter-plateado', label: 'Glitter comestible plateado' },
  { id: 'colores', label: 'Chispas de colores' }
] as const;

export const PRODUCTS: Product[] = [
  {
    name: 'Pumpkin Spice Cake',
    slug: 'pumpkin-spice-cake',
    category: 'tortas-mini-cakes',
    occasion: ['cumpleanos', 'fechas-especiales'],
    description:
      'El sabor del otoño hecho torta. Nuestro Pumpkin Spice Cake combina el delicioso sabor de la temporada con puré de calabaza y especias.',
    details: ['Pedidos bajo encargo con anticipación. Entregas a partir del segundo día.'],
    priceLabelMode: 'fixed',
    priceFrom: 59000,
    sizes: [{ id: '6-8-porciones', label: '6–8 porciones', serves: '6–8 porciones', price: 59000 }],
    defaultSizeId: '6-8-porciones',
    images: ['/assets/products/pumpkin-spice-cake/pumpkin-spice-cake.jpg'],
    detailImageFrame: 'portrait',
    detailImageFit: 'contain',
    cardImagePosition: 'center 75%',
    tags: ['Calabaza y especias']
  },
  {
    name: 'Tortas personalizadas y mini cakes',
    slug: 'tortas-personalizadas-mini-cakes',
    category: 'tortas-mini-cakes',
    occasion: ['cumpleanos', 'aniversarios', 'infantil', 'fechas-especiales'],
    description: 'Creamos tortas diseñadas especialmente para cada ocasión, según tu idea o referencia.',
    details: [
      'Mini cakes desde $36.000.',
      'Tamaños disponibles: mini cake (2-4 porciones), 6-8, 10-12, 12-15, 20-25, 30 porciones y más.',
      'Sabores: vainilla, chocolate y red velvet.',
      'Rellenos: Nutella, arequipe, frutos rojos y maracuyá.',
      'El valor final depende del tamaño, diseño y nivel de decoración.'
    ],
    autoRotateImages: true,
    detailImageFrame: 'portrait',
    priceLabelMode: 'from',
    priceFrom: 36000,
    images: [
      PRODUCT_IMAGES.customCake14,
      PRODUCT_IMAGES.customCake02,
      PRODUCT_IMAGES.customCake03,
      PRODUCT_IMAGES.customCake04,
      PRODUCT_IMAGES.customCake07,
      PRODUCT_IMAGES.customCake05,
      PRODUCT_IMAGES.customCake06,
      PRODUCT_IMAGES.customCake09,
      PRODUCT_IMAGES.customCake11,
      PRODUCT_IMAGES.customCake10,
      PRODUCT_IMAGES.customCake15,
      PRODUCT_IMAGES.customCake13,
      PRODUCT_IMAGES.customCake12,
      PRODUCT_IMAGES.customCake15b
    ],
    tags: ['Personalizadas', 'Sobre pedido'],
    featured: true
  },
  {
    name: 'Cheesecake tradicional',
    slug: 'cheesecake-tradicional',
    category: 'cheesecakes-tiramisu',
    occasion: ['cumpleanos', 'aniversarios', 'amor-amistad', 'fechas-especiales'],
    description: 'Ideal para celebrar, compartir o sorprender con un detalle especial.',
    details: [
      'Elige el sabor en el desplegable antes de pedir.',
      'Sabores premium con recargo de $7.000.'
    ],
    flavorOptions: CHEESECAKE_FLAVORS,
    defaultFlavorId: 'frutos-rojos',
    priceFrom: 30000,
    sizes: [
      {
        id: 'corazon',
        label: 'Corazón',
        price: 30000,
        serves: '3 porciones aprox.',
        image: PRODUCT_IMAGES.cheesecakeHeart
      },
      {
        id: 'mediano',
        label: 'Mediano',
        price: 36000,
        serves: '16 cm / 8-10 porciones',
        image: PRODUCT_IMAGES.cheesecakeMedium
      },
      {
        id: 'grande',
        label: 'Grande',
        price: 45000,
        serves: '22 cm / 12-14 porciones',
        image: PRODUCT_IMAGES.cheesecakeLarge
      }
    ],
    defaultSizeId: 'mediano',
    images: [PRODUCT_IMAGES.cheesecakeMedium, PRODUCT_IMAGES.cheesecakeHeart, PRODUCT_IMAGES.cheesecakeLarge],
    tags: ['Clásico', 'Personalizable'],
    featured: true
  },
  {
    name: 'New York Cheesecake',
    slug: 'new-york-cheesecake',
    category: 'cheesecakes-tiramisu',
    occasion: ['cumpleanos', 'aniversarios', 'fechas-especiales'],
    description: 'Cheesecake más alto y cremoso, con textura densa y horneado clásico.',
    details: [
      'Elige el sabor en el desplegable antes de pedir.',
      'Sabores premium con recargo de $10.000.'
    ],
    flavorOptions: [...NEW_YORK_CHEESECAKE_FLAVORS],
    defaultFlavorId: 'frutos-rojos',
    autoRotateImages: true,
    detailImageFrame: 'portrait',
    detailImageFit: 'contain',
    priceFrom: 46000,
    sizes: [
      { id: '16cm', label: '16 cm', price: 46000, serves: '8 porciones' },
      { id: '22cm', label: '22 cm', price: 68000, serves: '15 porciones' }
    ],
    defaultSizeId: '16cm',
    images: [PRODUCT_IMAGES.cheesecakeNewYork, PRODUCT_IMAGES.cheesecakeNewYorkSecond],
    tags: ['Horneado clásico', 'Cremoso']
  },
  {
    name: 'Tiramisú',
    slug: 'tiramisu',
    category: 'cheesecakes-tiramisu',
    occasion: ['cumpleanos', 'aniversarios', 'empresarial-eventos'],
    description: 'Postre cremoso y equilibrado para compartir en reuniones o celebraciones.',
    priceFrom: 40000,
    sizes: [
      { id: 'mediano', label: 'Mediano', price: 40000, serves: '16 cm / 8-10 porciones' },
      { id: 'grande', label: 'Grande', price: 50000, serves: '22 cm / 12-14 porciones' }
    ],
    defaultSizeId: 'mediano',
    images: [PRODUCT_IMAGES.tiramisu],
    tags: ['Suave', 'Para compartir'],
    featured: true
  },
  {
    name: 'Brownie redondo',
    slug: 'brownie-redondo',
    category: 'brownies',
    occasion: ['cumpleanos', 'amor-amistad', 'fechas-especiales'],
    description: 'Brownie melcochudo y suave, ideal para compartir o celebrar.',
    details: [
      'Elige el topping en el desplegable antes de pedir.',
      'Adición personalizada +$5.000: letras en chocolate y mensaje corto de hasta 15 letras.'
    ],
    toppingOptions: [...BROWNIE_TOPPINGS],
    defaultToppingId: 'azucar',
    priceFrom: 36000,
    sizes: [{ id: 'estandar', label: 'Tamaño estándar', price: 36000 }],
    defaultSizeId: 'estandar',
    images: [PRODUCT_IMAGES.brownieRound],
    tags: ['Melcochudo', 'Personalizable']
  },
  {
    name: 'Brownie corazón',
    slug: 'brownie-corazon',
    category: 'brownies',
    occasion: ['amor-amistad', 'aniversarios', 'fechas-especiales'],
    description: 'Brownie en forma de corazón, perfecto para sorprender con un detalle especial.',
    details: [
      'Elige el topping en el desplegable antes de pedir.',
      'Adición personalizada +$5.000: letras en chocolate y mensaje corto de hasta 15 letras.'
    ],
    toppingOptions: [...BROWNIE_HEART_TOPPINGS],
    defaultToppingId: 'azucar',
    priceFrom: 36000,
    sizes: [{ id: 'corazon', label: 'Corazón', price: 36000 }],
    defaultSizeId: 'corazon',
    images: [PRODUCT_IMAGES.brownieHeart],
    tags: ['Romántico', 'Especial']
  },
  {
    name: 'Brownie bites',
    slug: 'brownie-bites',
    category: 'brownies',
    occasion: ['cumpleanos', 'empresarial-eventos', 'fechas-especiales'],
    description: 'Brownie en cubos, perfecto para compartir en reuniones o celebraciones.',
    details: [
      '36 unidades aprox.',
      'Elige el topping en el desplegable antes de pedir.',
      'Adición personalizada +$5.000: letras en chocolate y mensaje corto de hasta 15 letras.'
    ],
    toppingOptions: [...BROWNIE_TOPPINGS],
    defaultToppingId: 'azucar',
    priceFrom: 46000,
    sizes: [{ id: 'x36', label: 'Caja x36', price: 46000, serves: '36 unidades aprox.' }],
    defaultSizeId: 'x36',
    images: [PRODUCT_IMAGES.brownieBites],
    tags: ['Para compartir', 'Eventos'],
    featured: true
  },
  {
    name: 'Cupcakes personalizados',
    slug: 'cupcakes-personalizados',
    category: 'postres-detalles',
    occasion: ['cumpleanos', 'amor-amistad', 'infantil', 'fechas-especiales'],
    description: 'Bizcochos esponjosos con crema chantilly del color que desees.',
    details: [
      'Selecciona el sabor base antes de pedir.',
      'También puedes indicar color de crema, estilo o mensaje corto en el campo de detalle.',
      'Si quieres otro sabor especial, consúltalo por WhatsApp.'
    ],
    flavorOptions: [...CUPCAKE_FLAVORS],
    defaultFlavorId: 'vanilla',
    autoRotateImages: true,
    priceFrom: 26000,
    sizes: [
      { id: 'x6', label: 'Caja x6', price: 26000 },
      { id: 'x12', label: 'Caja x12', price: 50000 }
    ],
    defaultSizeId: 'x6',
    images: [
      PRODUCT_IMAGES.cupcakesHero,
      PRODUCT_IMAGES.cupcakes01,
      PRODUCT_IMAGES.cupcakes02,
      PRODUCT_IMAGES.cupcakes03,
      PRODUCT_IMAGES.cupcakes04,
      PRODUCT_IMAGES.cupcakes05,
      PRODUCT_IMAGES.cupcakes06
    ],
    tags: ['Personalizables', 'Detalle'],
    featured: true
  },
  {
    name: 'Desayuno sorpresa',
    slug: 'desayuno-sorpresa',
    category: 'desayunos',
    occasion: ['amor-amistad', 'aniversarios', 'cumpleanos', 'fechas-especiales'],
    description: 'Un desayuno especial en caja decorada, ideal para regalar y sorprender a domicilio.',
    details: [
      'Incluye caja decorada con bombas.',
      'Incluye fruta de temporada.',
      'Incluye jugo de naranja.'
    ],
    autoRotateImages: true,
    priceFrom: 52000,
    customOptionGroups: [
      {
        id: 'huevos',
        label: 'Huevos al gusto',
        selection: 'single',
        required: true,
        helperText: 'Elige cómo prefieres los huevos de tu desayuno.',
        options: [...BREAKFAST_EGG_OPTIONS]
      },
      {
        id: 'base-dulce',
        label: 'Pancakes o waffles',
        selection: 'single',
        required: true,
        helperText: 'Escoge la base dulce principal del desayuno.',
        options: [...BREAKFAST_BASE_OPTIONS]
      },
      {
        id: 'topping-dulce',
        label: 'Topping',
        selection: 'single',
        required: true,
        helperText: 'Selecciona el topping para los pancakes o waffles.',
        options: [...BREAKFAST_TOPPING_OPTIONS]
      },
      {
        id: 'extras-fit',
        label: 'Opcionales fit',
        selection: 'multiple',
        helperText: 'Si quieres, puedes sumar una versión fit o proteína.',
        options: [...BREAKFAST_FIT_EXTRAS]
      },
      {
        id: 'adiciones',
        label: 'Adiciones',
        selection: 'multiple',
        helperText: 'Suma bebidas o complementos adicionales a tu caja.',
        options: [...BREAKFAST_ADDITIONS]
      }
    ],
    images: [PRODUCT_IMAGES.desayunoPortada, PRODUCT_IMAGES.desayuno01, PRODUCT_IMAGES.desayuno02],
    tags: ['Sorpresa', 'A domicilio']
  },
  {
    name: 'Cookies estilo New York',
    slug: 'cookies-estilo-new-york',
    category: 'postres-detalles',
    occasion: ['cumpleanos', 'amor-amistad', 'empresarial-eventos'],
    description: 'Cookies gruesas, suaves por dentro y ligeramente crujientes por fuera.',
    details: [
      'Elige el tamaño de tu caja y combina los sabores como prefieras.',
      'Tip: caliéntala 10 a 15 segundos antes de comer para que el centro quede más suave.'
    ],
    autoRotateImages: true,
    detailImageFrame: 'portrait',
    detailImageFit: 'contain',
    priceFrom: 36000,
    sizes: [
      { id: 'x4', label: 'Caja x4', price: 36000, mixCount: 4 },
      { id: 'x6', label: 'Caja x6', price: 52000, mixCount: 6 }
    ],
    defaultSizeId: 'x4',
    mixOptions: [...COOKIE_MIX_FLAVORS],
    mixTotal: 4,
    mixLabel: 'Sabores de tu caja',
    images: [
      PRODUCT_IMAGES.cookiesNewYork,
      PRODUCT_IMAGES.galletasPortada,
      PRODUCT_IMAGES.galletas01,
      PRODUCT_IMAGES.galletas02,
      PRODUCT_IMAGES.galletas03,
      PRODUCT_IMAGES.galletas04,
      PRODUCT_IMAGES.galletas05,
      PRODUCT_IMAGES.galletas06
    ],
    tags: ['Recién horneadas', 'Viral']
  },
  {
    name: 'Crookie',
    slug: 'crookie',
    category: 'postres-detalles',
    occasion: ['cumpleanos', 'amor-amistad', 'fechas-especiales'],
    description: 'La mezcla viral entre croissant y cookie, hojaldrado por fuera y suave por dentro.',
    details: ['Selecciona el sabor y el tamaño antes de pedir.'],
    flavorOptions: [...CROOKIE_FLAVORS],
    defaultFlavorId: 'clasico',
    priceFrom: 36000,
    sizes: [
      { id: 'x4', label: 'Caja x4', price: 32000 },
      { id: 'x6', label: 'Caja x6', price: 44000 }
    ],
    defaultSizeId: 'x4',
    images: [PRODUCT_IMAGES.cookiesClassic],
    tags: ['Viral', 'Croissant + cookie']
  },
  {
    name: 'Alfajores',
    slug: 'alfajores',
    category: 'postres-detalles',
    occasion: ['amor-amistad', 'aniversarios', 'fechas-especiales'],
    description: 'Galletas suaves rellenas de dulce de leche, ideales para regalo o detalle.',
    priceFrom: 26000,
    sizes: [{ id: 'x12', label: 'Caja x12', price: 26000 }],
    defaultSizeId: 'x12',
    images: [PRODUCT_IMAGES.alfajores],
    tags: ['Detalle', 'Dulce de leche']
  },
  {
    name: 'Trufas navideñas',
    slug: 'trufas',
    category: 'postres-detalles',
    occasion: ['amor-amistad', 'aniversarios', 'cumpleanos', 'fechas-especiales'],
    description:
      'Bolitas cremosas de Oreo cubiertas con chocolate, perfectas para sorprender, regalar o acompañar cualquier celebración.',
    details: ['Caja x12 trufas de Oreo.', 'Topping: chispas de Navidad.'],
    christmas: true,
    autoRotateImages: true,
    detailImageFrame: 'portrait',
    detailImageFit: 'contain',
    priceFrom: 26000,
    sizes: [{ id: 'x12', label: 'Caja x12', price: 26000, serves: '12 unidades' }],
    defaultSizeId: 'x12',
    coatingOptions: [...TRUFFLE_COATINGS],
    defaultCoatingId: 'blanco',
    toppingOptions: [{ id: 'navidad', label: 'Chispas de Navidad' }],
    defaultToppingId: 'navidad',
    images: ['/assets/navidad/trufas-oreo-3.jpg', '/assets/navidad/trufas-oreo-1.jpg', '/assets/navidad/trufas-oreo-2.jpg'],
    tags: ['Oreo', 'Detalle']
  },
  {
    name: 'Tabla de quesos',
    slug: 'tabla-de-quesos',
    category: 'fechas-especiales',
    occasion: ['aniversarios', 'amor-amistad', 'empresarial-eventos', 'fechas-especiales'],
    description:
      'Una opción perfecta para compartir en celebraciones, reuniones o como regalo especial, con quesos, charcutería y acompañamientos seleccionados.',
    details: [
      'Incluye variedad de quesos.',
      'Incluye salami y embutidos.',
      'Incluye aceitunas.',
      'Incluye frutas como uvas y uchuvas.',
      'Incluye tomates cherry.'
    ],
    priceFrom: 89000,
    christmas: true,
    images: ['/assets/navidad/tabla-de-quesos.jpg'],
    tags: ['Para compartir', 'Regalo especial']
  },
  {
    name: 'Chocofresas y rosas',
    slug: 'chocofresas-y-rosas',
    category: 'fechas-especiales',
    occasion: ['amor-amistad', 'aniversarios', 'cumpleanos', 'fechas-especiales'],
    description: 'Bouquet en forma de corazón con fresas cubiertas de chocolate y rosas naturales.',
    details: ['Incluye 12 rosas y 12 chocofresas.'],
    priceFrom: 110000,
    sizes: [{ id: 'bouquet', label: 'Bouquet corazón', price: 110000, note: 'Incluye 12 rosas y 12 chocofresas' }],
    defaultSizeId: 'bouquet',
    images: [PRODUCT_IMAGES.chocoFresas],
    tags: ['Regalo especial', 'Romántico'],
    featured: true
  }
];

const christmasImage = (name: string): string => `/assets/navidad/${name}.jpg`;
const holiday = ['fechas-especiales'];
PRODUCTS.push(
  { name: 'Brownie navideño', slug: 'brownie-navideno', category: 'brownies', occasion: holiday, christmas: true, description: 'Aprox. 36 mini bites de brownie con letras de Feliz Navidad.', details: ['Aproximadamente 36 mini bites.', 'Letras de Feliz Navidad.'], priceFrom: 51000, priceLabelMode: 'fixed', images: [christmasImage('brownie-navideno')], tags: ['Navidad'] },
  { name: 'Chocobombas', slug: 'chocobombas', category: 'postres-detalles', occasion: holiday, christmas: true, description: 'Caja x 4 unidades. Sabor a elegir: Milo, chocolate o café.', details: ['Caja de 4 unidades.'], priceFrom: 26000, priceLabelMode: 'fixed', flavorOptions: [{ id: 'milo', label: 'Milo' }, { id: 'chocolate', label: 'Chocolate' }, { id: 'cafe', label: 'Café' }], images: [christmasImage('chocobombas-1'), christmasImage('chocobombas-2')], autoRotateImages: true, tags: ['Navidad'] },
  { name: 'Kit de galletas', slug: 'kit-de-galletas', category: 'postres-detalles', occasion: holiday, christmas: true, description: '6 galletas grandes o 10 pequeñas para decorar, con glaseados y chispas.', details: ['Incluye glaseados y chispas.'], priceFrom: 30000, priceLabelMode: 'fixed', sizes: [{ id: 'grandes', label: '6 galletas grandes', price: 30000 }, { id: 'pequenas', label: '10 galletas pequeñas', price: 30000 }], images: [christmasImage('kit-de-galletas')], tags: ['Navidad'] },
  { name: 'Casita de jengibre', slug: 'casita-de-jengibre', category: 'postres-detalles', occasion: holiday, christmas: true, description: 'Kit para armar una casita y un muñeco de galleta.', details: ['Incluye base, glaseados, chispas, masmelos, dulces e instrucciones.'], priceFrom: 50000, priceLabelMode: 'fixed', images: [christmasImage('casita-jengibre-2'), christmasImage('casita-jengibre-1')], autoRotateImages: true, tags: ['Navidad'] },
  { name: 'Mini ancheta', slug: 'mini-ancheta', category: 'fechas-especiales', occasion: holiday, christmas: true, description: 'Galletas polvorones, galletas decoradas, bastones de azúcar, vino pequeño y alfajores.', details: ['Incluye polvorones, galletas decoradas, bastones de azúcar, vino pequeño y alfajores.'], priceFrom: 69000, priceLabelMode: 'fixed', images: [christmasImage('mini-ancheta')], tags: ['Navidad'] },
  { name: 'Ancheta azul', slug: 'ancheta-azul', category: 'fechas-especiales', occasion: holiday, christmas: true, quoteOnly: true, description: 'Mini torta decorada, botella de vino y polvorones o galletas.', details: ['El vino elegido determina el valor.', 'Decoración de la mini torta en azul o rojo y verde.'], customOptionGroups: [{ id: 'decoracion', label: 'Decoración de la mini torta', selection: 'single', required: true, options: [{ id: 'azul', label: 'Azul' }, { id: 'roja-verde', label: 'Roja y verde' }] }], images: [christmasImage('ancheta-azul-1'), christmasImage('ancheta-azul-2')], autoRotateImages: true, tags: ['Navidad'] },
  { name: 'Ancheta con vino', slug: 'ancheta-con-vino', category: 'fechas-especiales', occasion: holiday, christmas: true, description: 'Vino, torta, chocobomba, mini galletas x 12 y alfajores, en caja de madera.', details: ['Incluye vino, torta, chocobomba, mini galletas x12 y alfajores en caja de madera.'], priceFrom: 160000, priceLabelMode: 'fixed', customOptionGroups: [{ id: 'sabor-torta', label: 'Sabor de la torta', selection: 'single', required: true, options: [{ id: 'zanahoria', label: 'Zanahoria' }, { id: 'amapola', label: 'Amapola' }, { id: 'mantecada', label: 'Mantecada' }] }], images: [christmasImage('ancheta-con-vino-1'), christmasImage('ancheta-con-vino-2')], autoRotateImages: true, tags: ['Navidad'] }
);

const christmasOrder = ['brownie-navideno', 'trufas', 'chocobombas', 'kit-de-galletas', 'casita-de-jengibre', 'tabla-de-quesos', 'mini-ancheta', 'ancheta-azul', 'ancheta-con-vino'];
export const CHRISTMAS_PRODUCTS = christmasOrder.map((slug) => PRODUCTS.find((product) => product.slug === slug)!);
