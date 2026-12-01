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
  fax: '305-324-5771',
  contactName: 'Elpidio Rodríguez',
  whatsappHref: 'https://wa.me/13055251260',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=5400+NW+32nd+Ct,+Miami,+FL+33142',
  url: 'https://elpidiojrproduce.us',
  /** One-line address, as shown on the site. */
  address: '5400 NW 32nd Court, Miami, FL 33142',
  /** Year the business started, from Rafa. */
  founded: 2003,
  mapsEmbed: 'https://www.google.com/maps?q=5400+NW+32nd+Ct,+Miami,+FL+33142&z=15&output=embed',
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
    title: 'Elpidio Jr. Produce Co. | Frutas, vegetales y víveres al por mayor en Miami',
    description:
      'Mayorista de produce en Miami desde 2003, con entrega en todo Miami-Dade: lechugas, cilantro, hierbas, vegetales, viandas y frutas para bodegas, mercados y restaurantes. Llame al 305-324-5556.',
    h1: ['Frutas, vegetales', 'y víveres', 'al por mayor'],
    lead: 'Produce fresco para bodegas, mercados y restaurantes, por caja.',
    motto: ['¡Calidad y confianza desde 2003!', '¡Entregamos en todo Miami-Dade!'],
    whatsapp: 'WhatsApp',
    call: 'Llamar',
    catalog: 'Ver el produce',
    stripCell: 'Cel.',
    stripPhone: 'Tel.',
    boardTitle: 'Lo fresco de cada día',
    boardLead: 'Pregunte por la disponibilidad de hoy: cambia con la temporada.',
    boardMore: (label: string) => `Ver ${label.toLowerCase()}`,
    boardAll: 'Ver todo el produce',
    aboutTitle: 'Un negocio familiar de Miami',
    about: [
      'Elpidio Jr. Produce Co. es un distribuidor mayorista de produce en Miami desde 2003. Abastecemos a bodegas, mercados, fruterías y restaurantes con lechugas, hierbas, vegetales, viandas y frutas.',
      'Le atendemos en español y en inglés, con precios por caja y trato directo.',
    ],
    why: [
      'Atención en español e inglés',
      'Precios de mayorista por caja',
      'Entregamos en todo Miami-Dade',
      'Cotizaciones por teléfono y WhatsApp',
    ],
    nezkaTitle: 'También: víveres de nuestra marca Nezka',
    nezkaLead: 'Snacks, galletas, bebidas, lácteos y despensa con el sabor latino que sus clientes buscan.',
    nezkaLink: 'Ver productos Nezka',
  },
  contact: {
    title: 'Pida su cotización',
    lead: 'Llámenos o escríbanos y le enviamos precios y disponibilidad.',
    askFor: (name: string) => `Pregunte por ${name}.`,
    whatsapp: 'WhatsApp',
    phone: 'Teléfono',
    mobile: 'Celular',
    fax: 'Fax',
    email: 'Correo',
    address: 'Dirección',
    directions: 'Cómo llegar',
    mapTitle: 'Mapa: 5400 NW 32nd Court, Miami',
    area: 'Entregamos en todo Miami-Dade',
    cardTagline: 'Wholesale Fruits, Vegetables & Groceries',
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
    h1: 'Nuestro produce',
    lead: 'Precios por caja según la temporada y el volumen. Escríbanos para recibir la lista del día.',
    searchPlaceholder: 'Ej. lechuga, cilantro, yuca',
  },
  products: {
    title: 'Productos Nezka al por mayor | Elpidio Jr. Produce Co.',
    description:
      'Víveres Nezka y otras marcas al por mayor en Miami: snacks, galletas, dulces, bebidas, lácteos, despensa y desechables.',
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
    tagline: 'Calidad y confianza desde 2003. Entregamos en todo Miami-Dade.',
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
    title: 'Elpidio Jr. Produce Co. | Wholesale Fruits, Vegetables & Groceries in Miami',
    description:
      'Wholesale produce in Miami since 2003, delivering to all of Miami-Dade: lettuce, cilantro, herbs, vegetables, roots and fruits for bodegas, markets and restaurants. Call 305-324-5556.',
    h1: ['Wholesale fruits,', 'vegetables', '& groceries'],
    lead: 'Fresh produce for bodegas, markets and restaurants, by the case.',
    motto: ['Trust & Quality Since 2003!', 'Delivering to all of Miami-Dade!'],
    whatsapp: 'WhatsApp',
    call: 'Call',
    catalog: 'See our produce',
    stripCell: 'Cell',
    stripPhone: 'Ph.',
    boardTitle: 'Fresh every day',
    boardLead: 'Ask about today’s availability: it changes with the season.',
    boardMore: (label: string) => `See ${label.toLowerCase()}`,
    boardAll: 'See all produce',
    aboutTitle: 'A Miami family business',
    about: [
      'Elpidio Jr. Produce Co. is a wholesale produce distributor in Miami since 2003. We supply bodegas, markets, fruit stands and restaurants with lettuce, herbs, vegetables, roots and fruits.',
      'We serve you in English and Spanish, with case pricing and direct service.',
    ],
    why: [
      'Service in English and Spanish',
      'Wholesale prices by the case',
      'Delivering to all of Miami-Dade',
      'Quotes by phone and WhatsApp',
    ],
    nezkaTitle: 'Also: groceries from our Nezka brand',
    nezkaLead: 'Snacks, cookies, drinks, dairy and pantry staples with the Latin flavor your customers look for.',
    nezkaLink: 'See Nezka products',
  },
  contact: {
    title: 'Ask for a quote',
    lead: 'Call or message us and we will send you prices and availability.',
    askFor: (name: string) => `Ask for ${name}.`,
    whatsapp: 'WhatsApp',
    phone: 'Phone',
    mobile: 'Cell',
    fax: 'Fax',
    email: 'Email',
    address: 'Address',
    directions: 'Get directions',
    mapTitle: 'Map: 5400 NW 32nd Court, Miami',
    area: 'Delivering to all of Miami-Dade',
    cardTagline: 'Wholesale Fruits, Vegetables & Groceries',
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
    h1: 'Our produce',
    lead: 'Case prices depend on the season and volume. Message us for the daily list.',
    searchPlaceholder: 'E.g. lettuce, cilantro, yuca',
  },
  products: {
    title: 'Wholesale Nezka Products | Elpidio Jr. Produce Co.',
    description:
      'Wholesale Nezka and other grocery brands in Miami: snacks, cookies, candy, drinks, dairy, pantry and disposables.',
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
    tagline: 'Trust & quality since 2003. Delivering to all of Miami-Dade.',
    rights: 'All rights reserved.',
  },
};

export const messages = { es, en };
export const t = (lang: Lang) => messages[lang];
