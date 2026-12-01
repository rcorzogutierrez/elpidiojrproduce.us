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
} as const;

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
} as const;
export type RouteKey = keyof typeof routes;

const es = {
  skip: 'Saltar al contenido',
  nav: {
    label: 'Principal',
    menu: 'Menú',
    home: 'Inicio',
    about: 'Nosotros',
    products: 'Productos',
    contact: 'Contacto',
    otherLang: 'English',
    otherLangShort: 'EN',
  },
  home: {
    title: 'Elpidio Jr. Produce Co. | Mayorista de frutas, vegetales y víveres en Miami',
    description:
      'Distribuidor mayorista en Miami, Florida: frutas y vegetales frescos, víveres y productos Nezka para bodegas, mercados y restaurantes. Llame o escriba por WhatsApp.',
    eyebrow: 'Mayorista en Miami, Florida',
    h1: 'Frutas, vegetales y víveres frescos para su negocio',
    lead: 'Distribuimos produce fresco y productos Nezka a bodegas, mercados y restaurantes del sur de la Florida.',
    whatsapp: 'Escríbanos por WhatsApp',
    catalog: 'Ver catálogo',
    facts: [
      { value: '100+', label: 'productos en catálogo' },
      { value: 'Nezka', label: 'nuestra marca' },
      { value: 'Miami', label: 'entrega local' },
    ],
    offerEyebrow: 'Lo que ofrecemos',
    offerTitle: 'Todo lo que su negocio necesita, de un solo proveedor',
    offer: [
      {
        title: 'Frutas y vegetales frescos',
        text: 'Produce de temporada, listo para llegar fresco a su tienda.',
      },
      {
        title: 'Productos Nezka',
        text: 'Snacks, galletas, bebidas, lácteos y despensa con el sabor latino que sus clientes buscan.',
      },
      {
        title: 'Víveres y despensa',
        text: 'Arroz, pastas, aceites, condimentos, conservas y más, por caja y a precio de mayorista.',
      },
      {
        title: 'Desechables',
        text: 'Bolsas, bandejas, platos, papel film y artículos de limpieza para el día a día.',
      },
    ],
    aboutEyebrow: 'Nosotros',
    aboutTitle: 'Un negocio familiar al servicio de Miami',
    about: [
      'Elpidio Jr. Produce Co. es un distribuidor mayorista ubicado en Miami. Abastecemos a bodegas, mercados, fruterías y restaurantes con frutas, vegetales y víveres.',
      'Trabajamos con nuestra propia marca, Nezka, y con marcas reconocidas de Latinoamérica. Le atendemos en español y en inglés, con precios por caja y un trato directo.',
    ],
    whyTitle: 'Por qué trabajar con nosotros',
    why: [
      'Atención directa en español e inglés',
      'Precios de mayorista por caja',
      'Entrega en Miami y sus alrededores',
      'Cotizaciones rápidas por WhatsApp',
    ],
    featuredEyebrow: 'Catálogo',
    featuredTitle: 'Algunos de nuestros productos',
    featuredLead: 'Más de 100 productos en snacks, galletas, bebidas, lácteos, despensa y desechables.',
    allProducts: 'Ver todos los productos',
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
  products: {
    title: 'Catálogo de productos | Elpidio Jr. Produce Co.',
    description:
      'Catálogo mayorista de Elpidio Jr. Produce Co. en Miami: snacks, galletas, dulces, bebidas, lácteos, despensa y desechables Nezka y otras marcas.',
    eyebrow: 'Catálogo',
    h1: 'Nuestros productos',
    lead: 'Precios por caja según volumen. Escríbanos para recibir la lista de precios actual.',
    search: 'Buscar producto',
    searchPlaceholder: 'Ej. galletas, coco, arroz',
    filter: 'Categoría',
    all: 'Todos',
    count: (n: number) => (n === 1 ? '1 producto' : `${n} productos`),
    empty: 'No encontramos productos con esa búsqueda.',
    pack: (p: string) => `Caja: ${p}`,
    ref: 'Ref.',
    ask: '¿No ve lo que busca? Pregúntenos, conseguimos más productos.',
  },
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
    tagline: 'Mayorista de frutas, vegetales y víveres en Miami, Florida.',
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
    products: 'Products',
    contact: 'Contact',
    otherLang: 'Español',
    otherLangShort: 'ES',
  },
  home: {
    title: 'Elpidio Jr. Produce Co. | Wholesale Produce & Groceries in Miami',
    description:
      'Wholesale distributor in Miami, Florida: fresh fruits and vegetables, groceries and Nezka products for bodegas, markets and restaurants. Call or message us on WhatsApp.',
    eyebrow: 'Wholesale in Miami, Florida',
    h1: 'Fresh fruits, vegetables and groceries for your business',
    lead: 'We supply fresh produce and Nezka products to bodegas, markets and restaurants across South Florida.',
    whatsapp: 'Message us on WhatsApp',
    catalog: 'See the catalog',
    facts: [
      { value: '100+', label: 'products in catalog' },
      { value: 'Nezka', label: 'our own brand' },
      { value: 'Miami', label: 'local delivery' },
    ],
    offerEyebrow: 'What we offer',
    offerTitle: 'Everything your business needs, from one supplier',
    offer: [
      {
        title: 'Fresh fruits and vegetables',
        text: 'Seasonal produce, ready to reach your store fresh.',
      },
      {
        title: 'Nezka products',
        text: 'Snacks, cookies, drinks, dairy and pantry staples with the Latin flavor your customers look for.',
      },
      {
        title: 'Groceries and pantry',
        text: 'Rice, pasta, oils, seasonings, canned goods and more, by the case at wholesale prices.',
      },
      {
        title: 'Disposables',
        text: 'Bags, trays, plates, stretch film and cleaning supplies for every day.',
      },
    ],
    aboutEyebrow: 'About us',
    aboutTitle: 'A family business serving Miami',
    about: [
      'Elpidio Jr. Produce Co. is a wholesale distributor based in Miami. We supply bodegas, markets, fruit stands and restaurants with fruits, vegetables and groceries.',
      'We carry our own brand, Nezka, along with well-known Latin American brands. We serve you in English and Spanish, with case pricing and direct service.',
    ],
    whyTitle: 'Why work with us',
    why: [
      'Direct service in English and Spanish',
      'Wholesale prices by the case',
      'Delivery in Miami and nearby areas',
      'Fast quotes on WhatsApp',
    ],
    featuredEyebrow: 'Catalog',
    featuredTitle: 'Some of our products',
    featuredLead: 'Over 100 products in snacks, cookies, drinks, dairy, pantry and disposables.',
    allProducts: 'See all products',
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
  products: {
    title: 'Product Catalog | Elpidio Jr. Produce Co.',
    description:
      'Wholesale catalog of Elpidio Jr. Produce Co. in Miami: Nezka and other brands of snacks, cookies, candy, drinks, dairy, pantry and disposables.',
    eyebrow: 'Catalog',
    h1: 'Our products',
    lead: 'Case prices depend on volume. Message us for the current price list.',
    search: 'Search products',
    searchPlaceholder: 'E.g. cookies, coconut, rice',
    filter: 'Category',
    all: 'All',
    count: (n: number) => (n === 1 ? '1 product' : `${n} products`),
    empty: 'No products match your search.',
    pack: (p: string) => `Case: ${p}`,
    ref: 'Ref.',
    ask: "Don't see what you need? Ask us, we can source more products.",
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
    tagline: 'Wholesale fruits, vegetables and groceries in Miami, Florida.',
    rights: 'All rights reserved.',
  },
};

export const messages = { es, en };
export const t = (lang: Lang) => messages[lang];
