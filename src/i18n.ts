export type Lang = 'es' | 'en';

/** Business facts shown on the site and in the structured data for Google. */
export const business = {
  name: 'Elpidio Jr. Produce Co.',
  street: '5400 NW 32nd Ct.',
  city: 'Miami',
  region: 'FL',
  postalCode: '33142',
  country: 'US',
  email: 'elpidiojrproduce@aol.com',
  phone: '305-324-5556',
  phoneHref: 'tel:+13053245556',
  mobile: '305-525-1260',
  mobileHref: 'tel:+13055251260',
  whatsappHref: 'https://wa.me/13055251260',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=5400+NW+32nd+Ct,+Miami,+FL+33142',
  url: 'https://elpidiojrproduce.us',
  /** One-line address, as shown on the site. */
  address: '5400 NW 32nd Ct., Miami, FL 33142',
} as const;

/** Fresh produce groups, in the order shown on the site. */
export const produceCategories = ['greens', 'herbs', 'vegetables', 'roots', 'fruits'] as const;
export type ProduceCategory = (typeof produceCategories)[number];

/** Nezka grocery groups, in the order shown on the site. */
export const categories = [
  'snacks',
  'cookies',
  'candy',
  'drinks',
  'dairy',
  'pantry',
  'supplies',
] as const;
export type Category = (typeof categories)[number];

/** Paths of each page in both languages, used by the language switch and hreflang links. */
export const routes = {
  home: { es: '/', en: '/en' },
  products: { es: '/productos', en: '/en/products' },
  nezka: { es: '/nezka', en: '/en/nezka' },
} as const;
export type RouteKey = keyof typeof routes;

const es = {
  skip: 'Saltar al contenido',
  nav: {
    label: 'Principal',
    menu: 'Menú',
    home: 'Inicio',
    about: 'Nosotros',
    products: 'Produce',
    nezka: 'Nezka',
    contact: 'Contacto',
    otherLang: 'English',
    otherLangShort: 'EN',
  },
  home: {
    title: 'Elpidio Jr. Produce Co. | Produce fresco al por mayor en Miami',
    description:
      'Mayorista de produce fresco en Miami, Florida: lechugas, cilantro, hierbas, vegetales, viandas y frutas para bodegas, mercados y restaurantes. Pida su cotización por WhatsApp.',
    eyebrow: 'Produce fresco al por mayor en Miami',
    h1: 'Lechugas, hierbas, viandas y frutas frescas para su negocio',
    lead: 'Abastecemos a bodegas, mercados y restaurantes del sur de la Florida con produce fresco, por caja y a precio de mayorista.',
    whatsapp: 'Escríbanos por WhatsApp',
    catalog: 'Ver el produce',
    facts: [
      { value: 'Fresco', label: 'produce de temporada' },
      { value: 'Por caja', label: 'precio de mayorista' },
      { value: 'Miami', label: 'entrega local' },
    ],
    offerEyebrow: 'Nuestro produce',
    offerTitle: 'Lo fresco que su negocio vende todos los días',
    offerLead: 'Toque una categoría para ver los productos.',
    offer: {
      greens: 'Lechugas, espinaca, repollo y más hojas para ensaladas y sándwiches.',
      herbs: 'Cilantro, culantro, perejil y otras hierbas para sazonar.',
      vegetables: 'Tomate, cebolla, ají, pepino y los básicos de cada cocina.',
      roots: 'Yuca, malanga, boniato, plátano y las viandas de siempre.',
      fruits: 'Limón, aguacate, mango, papaya y frutas tropicales.',
    } satisfies Record<ProduceCategory, string>,
    aboutEyebrow: 'Nosotros',
    aboutTitle: 'Un negocio familiar al servicio de Miami',
    about: [
      'Elpidio Jr. Produce Co. es un distribuidor mayorista de produce ubicado en Miami. Abastecemos a bodegas, mercados, fruterías y restaurantes con lechugas, hierbas, vegetales, viandas y frutas.',
      'Le atendemos en español y en inglés, con precios por caja y un trato directo. También distribuimos nuestra propia marca de víveres, Nezka.',
    ],
    whyTitle: 'Por qué trabajar con nosotros',
    why: [
      'Atención directa en español e inglés',
      'Precios de mayorista por caja',
      'Entrega en Miami y sus alrededores',
      'Cotizaciones rápidas por WhatsApp',
    ],
    featuredEyebrow: 'Produce',
    featuredTitle: 'Lo que más piden nuestros clientes',
    featuredLead: 'La disponibilidad cambia con la temporada. Escríbanos para la lista del día.',
    allProducts: 'Ver todo el produce',
    nezkaEyebrow: 'También distribuimos',
    nezkaTitle: 'Víveres de nuestra marca Nezka',
    nezkaLead: 'Snacks, galletas, bebidas, lácteos y despensa con el sabor latino que sus clientes buscan.',
    nezkaLink: 'Ver productos Nezka',
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Pida su cotización',
    lead: 'Escríbanos o llámenos y le enviamos precios y disponibilidad.',
    whatsapp: 'WhatsApp',
    phone: 'Oficina',
    mobile: 'Celular',
    email: 'Correo',
    address: 'Dirección',
    directions: 'Cómo llegar',
    area: 'Zona de servicio',
    areaText: 'Miami y el sur de la Florida',
  },
  catalog: {
    search: 'Buscar producto',
    filter: 'Categoría',
    all: 'Todos',
    count: (n: number) => (n === 1 ? '1 producto' : `${n} productos`),
    empty: 'No encontramos productos con esa búsqueda.',
    ask: '¿No ve lo que busca? Pregúntenos, conseguimos más productos.',
  },
  produce: {
    title: 'Produce fresco al por mayor en Miami | Elpidio Jr. Produce Co.',
    description:
      'Lechugas, cilantro, culantro, perejil, tomate, cebolla, yuca, malanga, plátano, aguacate y más produce fresco al por mayor en Miami, Florida.',
    eyebrow: 'Produce fresco',
    h1: 'Nuestro produce',
    lead: 'Precios por caja según la temporada y el volumen. Escríbanos para recibir la lista del día.',
    searchPlaceholder: 'Ej. lechuga, cilantro, yuca',
  },
  products: {
    title: 'Productos Nezka al por mayor | Elpidio Jr. Produce Co.',
    description:
      'Víveres Nezka y otras marcas al por mayor en Miami: snacks, galletas, dulces, bebidas, lácteos, despensa y desechables.',
    eyebrow: 'Víveres',
    h1: 'Productos Nezka',
    lead: 'Precios por caja según volumen. Escríbanos para recibir la lista de precios actual.',
    searchPlaceholder: 'Ej. galletas, coco, arroz',
    pack: (p: string) => `Caja: ${p}`,
    ref: 'Ref.',
  },
  produceCategories: {
    greens: 'Hojas verdes',
    herbs: 'Hierbas',
    vegetables: 'Vegetales',
    roots: 'Viandas',
    fruits: 'Frutas',
  } satisfies Record<ProduceCategory, string>,
  categories: {
    snacks: 'Snacks',
    cookies: 'Galletas',
    candy: 'Dulces',
    drinks: 'Bebidas',
    dairy: 'Lácteos y café',
    pantry: 'Despensa',
    supplies: 'Desechables',
  } satisfies Record<Category, string>,
  footer: {
    tagline: 'Produce fresco al por mayor en Miami, Florida.',
    rights: 'Todos los derechos reservados.',
  },
};

const en: typeof es = {
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    menu: 'Menu',
    home: 'Home',
    about: 'About',
    products: 'Produce',
    nezka: 'Nezka',
    contact: 'Contact',
    otherLang: 'Español',
    otherLangShort: 'ES',
  },
  home: {
    title: 'Elpidio Jr. Produce Co. | Wholesale Fresh Produce in Miami',
    description:
      'Wholesale fresh produce in Miami, Florida: lettuce, cilantro, herbs, vegetables, roots and fruits for bodegas, markets and restaurants. Ask for a quote on WhatsApp.',
    eyebrow: 'Wholesale fresh produce in Miami',
    h1: 'Fresh lettuce, herbs, roots and fruits for your business',
    lead: 'We supply bodegas, markets and restaurants across South Florida with fresh produce, by the case at wholesale prices.',
    whatsapp: 'Message us on WhatsApp',
    catalog: 'See our produce',
    facts: [
      { value: 'Fresh', label: 'seasonal produce' },
      { value: 'By the case', label: 'wholesale prices' },
      { value: 'Miami', label: 'local delivery' },
    ],
    offerEyebrow: 'Our produce',
    offerTitle: 'The fresh items your business sells every day',
    offerLead: 'Tap a category to see the products.',
    offer: {
      greens: 'Lettuce, spinach, cabbage and more greens for salads and sandwiches.',
      herbs: 'Cilantro, culantro, parsley and other herbs for seasoning.',
      vegetables: 'Tomatoes, onions, peppers, cucumbers and kitchen basics.',
      roots: 'Yuca, malanga, boniato, plantains and other Latin roots.',
      fruits: 'Limes, avocados, mangos, papayas and tropical fruits.',
    },
    aboutEyebrow: 'About us',
    aboutTitle: 'A family business serving Miami',
    about: [
      'Elpidio Jr. Produce Co. is a wholesale produce distributor based in Miami. We supply bodegas, markets, fruit stands and restaurants with lettuce, herbs, vegetables, roots and fruits.',
      'We serve you in English and Spanish, with case pricing and direct service. We also carry our own grocery brand, Nezka.',
    ],
    whyTitle: 'Why work with us',
    why: [
      'Direct service in English and Spanish',
      'Wholesale prices by the case',
      'Delivery in Miami and nearby areas',
      'Fast quotes on WhatsApp',
    ],
    featuredEyebrow: 'Produce',
    featuredTitle: 'What our customers order most',
    featuredLead: 'Availability changes with the season. Message us for the daily list.',
    allProducts: 'See all produce',
    nezkaEyebrow: 'We also carry',
    nezkaTitle: 'Groceries from our Nezka brand',
    nezkaLead: 'Snacks, cookies, drinks, dairy and pantry staples with the Latin flavor your customers look for.',
    nezkaLink: 'See Nezka products',
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Ask for a quote',
    lead: 'Message or call us and we will send you prices and availability.',
    whatsapp: 'WhatsApp',
    phone: 'Office',
    mobile: 'Mobile',
    email: 'Email',
    address: 'Address',
    directions: 'Get directions',
    area: 'Service area',
    areaText: 'Miami and South Florida',
  },
  catalog: {
    search: 'Search products',
    filter: 'Category',
    all: 'All',
    count: (n: number) => (n === 1 ? '1 product' : `${n} products`),
    empty: 'No products match your search.',
    ask: "Don't see what you need? Ask us, we can source more products.",
  },
  produce: {
    title: 'Wholesale Fresh Produce in Miami | Elpidio Jr. Produce Co.',
    description:
      'Lettuce, cilantro, culantro, parsley, tomatoes, onions, yuca, malanga, plantains, avocados and more wholesale fresh produce in Miami, Florida.',
    eyebrow: 'Fresh produce',
    h1: 'Our produce',
    lead: 'Case prices depend on the season and volume. Message us for the daily list.',
    searchPlaceholder: 'E.g. lettuce, cilantro, yuca',
  },
  products: {
    title: 'Wholesale Nezka Products | Elpidio Jr. Produce Co.',
    description:
      'Wholesale Nezka and other grocery brands in Miami: snacks, cookies, candy, drinks, dairy, pantry and disposables.',
    eyebrow: 'Groceries',
    h1: 'Nezka products',
    lead: 'Case prices depend on volume. Message us for the current price list.',
    searchPlaceholder: 'E.g. cookies, coconut, rice',
    pack: (p: string) => `Case: ${p}`,
    ref: 'Ref.',
  },
  produceCategories: {
    greens: 'Leafy greens',
    herbs: 'Herbs',
    vegetables: 'Vegetables',
    roots: 'Roots & plantains',
    fruits: 'Fruits',
  },
  categories: {
    snacks: 'Snacks',
    cookies: 'Cookies & crackers',
    candy: 'Candy & desserts',
    drinks: 'Drinks',
    dairy: 'Dairy & coffee',
    pantry: 'Pantry',
    supplies: 'Disposables',
  },
  footer: {
    tagline: 'Wholesale fresh produce in Miami, Florida.',
    rights: 'All rights reserved.',
  },
};

export const messages = { es, en };
export const t = (lang: Lang) => messages[lang];
