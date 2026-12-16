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
  /** Products published from the app that the site has no group for yet. */
  'other',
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
    title: 'Mayoristas de frutas, vegetales y víveres en Miami | Elpidio Jr. Produce Co.',
    description:
      'Mayoristas de frutas, vegetales y víveres en Miami desde 2003, con entrega en todo Miami-Dade: lechugas, cilantro, hierbas, vegetales, viandas y frutas para bodegas, mercados y restaurantes. Llame al 305-324-5556.',
    h1: ['Mayoristas de frutas,', 'vegetales y víveres', 'en Miami'],
    motto: ['Calidad y confianza desde 2003.', 'Entregamos en todo Miami-Dade.'],
    whatsapp: 'WhatsApp',
    call: 'Llamar',
    boardTitle: 'Lo fresco de cada día',
    boardMore: (label: string) => `Ver ${label.toLowerCase()}`,
    boardAll: 'Ver todo el produce',
    aboutTitle: 'Un negocio familiar de Miami',
    about: [
      'Desde 2003 abastecemos a bodegas, mercados y restaurantes de Miami-Dade con produce fresco.',
    ],
    why: [
      'Atención en español e inglés',
      'Precios de mayorista',
      'Entregamos en todo Miami-Dade',
      'Cotizaciones por WhatsApp',
    ],
    nezkaTitle: 'También víveres Nezka',
    nezkaLink: 'Ver productos Nezka',
  },
  contact: {
    title: 'Pida su cotización',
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
    form: {
      title: 'Escríbanos',
      lead: 'Déjenos sus datos y le llamamos.',
      name: 'Nombre',
      company: 'Negocio',
      phone: 'Teléfono',
      email: 'Correo',
      interest: '¿Qué le interesa?',
      interests: ['Produce fresco', 'Víveres Nezka', 'Produce y víveres'],
      message: '¿Qué necesita?',
      messageHint: 'Productos, cantidades, días de entrega…',
      required: 'obligatorio',
      contactHint: 'Déjenos un teléfono o un correo.',
      send: 'Enviar',
      sending: 'Enviando…',
      sent: '¡Gracias! Recibimos su mensaje y le llamamos pronto.',
      another: 'Enviar otro mensaje',
      errors: {
        name: 'Escriba su nombre.',
        email: 'Revise el correo.',
        phone: 'Revise el teléfono.',
        contact: 'Déjenos un teléfono o un correo.',
        busy: 'Hay muchos mensajes en este momento. Inténtelo en un minuto.',
        generic: 'No se pudo enviar. Llámenos o escríbanos por WhatsApp.',
      },
    },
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
    lead: 'Pregunte por la lista del día.',
    searchPlaceholder: 'Ej. lechuga, cilantro, yuca',
  },
  products: {
    title: 'Productos Nezka al por mayor | Elpidio Jr. Produce Co.',
    description:
      'Víveres Nezka y otras marcas al por mayor en Miami: snacks, galletas, dulces, bebidas, lácteos, despensa y desechables.',
    h1: 'Productos Nezka',
    lead: 'Pregunte por la lista de precios.',
    searchPlaceholder: 'Ej. galletas, coco, arroz',
    pack: (p: string) => `Caja: ${p}`,
    ref: 'Ref.',
    /** Lead when the app publishes prices. */
    leadPrices: 'Precios al por mayor, por caja.',
    /** Subtle note under the lead with the date of the last publication from the app. */
    updated: (date: string, prices: boolean) =>
      prices ? `Precios actualizados el ${date}. Sujetos a cambio.` : `Lista actualizada el ${date}.`,
    perBox: 'caja',
    price: (p: string) => `${p} la caja · FOB`,
    /** Under the list when prices show: Nezka prices are FOB, delivery is charged apart. */
    fob: 'Precios FOB Miami, FL. Delivery no incluido.',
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
    other: 'Otros',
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
    title: 'Wholesale Fruits, Vegetables & Groceries in Miami | Elpidio Jr. Produce Co.',
    description:
      'Wholesale fruits, vegetables and groceries in Miami since 2003, delivering to all of Miami-Dade: lettuce, cilantro, herbs, vegetables, roots and fruits for bodegas, markets and restaurants. Call 305-324-5556.',
    h1: ['Wholesale fruits,', 'vegetables & groceries', 'in Miami'],
    motto: ['Trust & quality since 2003.', 'Delivering to all of Miami-Dade.'],
    whatsapp: 'WhatsApp',
    call: 'Call',
    boardTitle: 'Fresh every day',
    boardMore: (label: string) => `See ${label.toLowerCase()}`,
    boardAll: 'See all produce',
    aboutTitle: 'A Miami family business',
    about: [
      'Since 2003 we have supplied bodegas, markets and restaurants across Miami-Dade with fresh produce.',
    ],
    why: [
      'Service in English and Spanish',
      'Wholesale prices',
      'Delivering to all of Miami-Dade',
      'Quotes on WhatsApp',
    ],
    nezkaTitle: 'Nezka groceries too',
    nezkaLink: 'See Nezka products',
  },
  contact: {
    title: 'Ask for a quote',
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
    form: {
      title: 'Send us a message',
      lead: 'Leave your details and we will call you.',
      name: 'Name',
      company: 'Business',
      phone: 'Phone',
      email: 'Email',
      interest: 'What are you interested in?',
      interests: ['Fresh produce', 'Nezka groceries', 'Produce and groceries'],
      message: 'What do you need?',
      messageHint: 'Products, quantities, delivery days…',
      required: 'required',
      contactHint: 'Leave a phone number or an email.',
      send: 'Send',
      sending: 'Sending…',
      sent: 'Thank you! We got your message and will call you soon.',
      another: 'Send another message',
      errors: {
        name: 'Please write your name.',
        email: 'Please check the email.',
        phone: 'Please check the phone number.',
        contact: 'Leave a phone number or an email.',
        busy: 'We are getting many messages right now. Please try again in a minute.',
        generic: 'We could not send it. Please call us or message us on WhatsApp.',
      },
    },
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
    lead: 'Ask for the daily list.',
    searchPlaceholder: 'E.g. lettuce, cilantro, yuca',
  },
  products: {
    title: 'Wholesale Nezka Products | Elpidio Jr. Produce Co.',
    description:
      'Wholesale Nezka and other grocery brands in Miami: snacks, cookies, candy, drinks, dairy, pantry and disposables.',
    h1: 'Nezka products',
    lead: 'Ask for the price list.',
    searchPlaceholder: 'E.g. cookies, coconut, rice',
    pack: (p: string) => `Case: ${p}`,
    ref: 'Ref.',
    leadPrices: 'Wholesale prices, per case.',
    updated: (date: string, prices: boolean) =>
      prices ? `Prices updated ${date}. Subject to change.` : `List updated ${date}.`,
    perBox: 'case',
    price: (p: string) => `${p} per case · FOB`,
    fob: 'Prices FOB Miami, FL. Delivery not included.',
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
    other: 'Other',
  },
  footer: {
    tagline: 'Trust & quality since 2003. Delivering to all of Miami-Dade.',
    rights: 'All rights reserved.',
  },
};

export const messages = { es, en };
export const t = (lang: Lang) => messages[lang];
