export type PhoneColor = {
  name: string;
  hex: string;
  imageFilter: string;
};

export type IPhoneGeneration = {
  id: string;
  year: string;
  model: string;
  headline: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageNote: string;
  accent: string;
  colors: PhoneColor[];
  variants: string[];
  storage: string[];
  detailImage?: string;
  detailAlt?: string;
  sourceUrl: string;
};

export type IPhoneModelSpec = {
  slug: string;
  name: string;
  generation: string;
  year: string;
  family: "Normal" | "Plus" | "Pro" | "Pro Max";
  shortDescription: string;
  display: string;
  refreshRate: string;
  chip: string;
  rearCamera: string;
  frontCamera: string;
  materials: string;
  storage: string[];
  colors: PhoneColor[];
  weight: string;
  dimensions: string;
  waterResistance: string;
  sourceUrl: string;
  comparisonNote: string;
};

const colors = {
  black: { name: "Negro", hex: "#27282b", imageFilter: "grayscale(.88) brightness(.58) contrast(1.15)" },
  white: { name: "Blanco", hex: "#e2e1dc", imageFilter: "grayscale(.9) brightness(1.14) contrast(.95)" },
  blue: { name: "Azul", hex: "#728cae", imageFilter: "hue-rotate(165deg) saturate(1.35) brightness(.96)" },
  green: { name: "Verde", hex: "#8b9c8a", imageFilter: "hue-rotate(65deg) saturate(.86) brightness(.98)" },
  yellow: { name: "Amarillo", hex: "#e2d49a", imageFilter: "sepia(.48) saturate(1.2) hue-rotate(355deg) brightness(1.05)" },
  pink: { name: "Rosa", hex: "#e1b9c5", imageFilter: "sepia(.25) saturate(1.1) hue-rotate(305deg) brightness(1.04)" },
  ultramarine: { name: "Ultramarino", hex: "#3458a2", imageFilter: "hue-rotate(175deg) saturate(1.65) brightness(.85)" },
  teal: { name: "Verde azulado", hex: "#5d9e9a", imageFilter: "hue-rotate(105deg) saturate(1.1) brightness(.94)" },
  desert: { name: "Titanio del desierto", hex: "#c8a77d", imageFilter: "sepia(.48) saturate(1.34) hue-rotate(350deg) brightness(1.02)" },
  titaniumBlack: { name: "Titanio negro", hex: "#383838", imageFilter: "grayscale(.8) brightness(.58) contrast(1.12)" },
  titaniumWhite: { name: "Titanio blanco", hex: "#dcdad5", imageFilter: "grayscale(.92) brightness(1.14) contrast(.96)" },
  titaniumBlue: { name: "Titanio azul", hex: "#4b5c79", imageFilter: "hue-rotate(145deg) saturate(1.35) brightness(.94)" },
  titaniumNatural: { name: "Titanio natural", hex: "#b9b7ae", imageFilter: "sepia(.14) saturate(.72) brightness(1.03)" },
  mistBlue: { name: "Azul neblina", hex: "#b7cbdc", imageFilter: "hue-rotate(165deg) saturate(.58) brightness(1.1)" },
  sage: { name: "Salvia", hex: "#a6b2a1", imageFilter: "hue-rotate(65deg) saturate(.7) brightness(1.04)" },
  lavender: { name: "Lavanda", hex: "#c6b8d9", imageFilter: "hue-rotate(230deg) saturate(.55) brightness(1.08)" },
  silver: { name: "Plata", hex: "#d5d7d9", imageFilter: "grayscale(.9) brightness(1.12) contrast(.95)" },
  cosmicOrange: { name: "Naranja cósmico", hex: "#cf7444", imageFilter: "sepia(.78) saturate(1.72) hue-rotate(352deg) brightness(1.02)" },
  deepBlue: { name: "Azul profundo", hex: "#243a5c", imageFilter: "hue-rotate(165deg) saturate(1.48) brightness(.9)" },
  glacier: { name: "Glaciar", hex: "#b9cfe0", imageFilter: "hue-rotate(165deg) saturate(.52) brightness(1.1)" },
  burgundy: { name: "Borgoña", hex: "#783344", imageFilter: "sepia(.18) saturate(1.14) hue-rotate(317deg) brightness(.98)" }
};

export const generations: IPhoneGeneration[] = [
  {
    id: "15", year: "2023", model: "iPhone 15",
    headline: "Un clásico que sigue vigente.",
    intro: "La familia iPhone 15 reúne un modelo compacto, una opción de pantalla grande y dos versiones Pro con materiales y cámaras avanzadas.",
    image: "https://www.3brothersmobiles.com.au/cdn/shop/files/639204-Product-0-I-638301466205516450_2048x2048.jpg?v=1696905523",
    imageAlt: "Imagen de referencia de la familia iPhone 15 Pro.",
    imageNote: "Imagen de referencia de la generación; consulta la ficha exacta de cada variante.",
    accent: "#b9b7ae",
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumBlue, colors.titaniumNatural],
    variants: ["iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max"],
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    sourceUrl: "https://support.apple.com/es-co/111831"
  },
  {
    id: "16", year: "2024", model: "iPhone 16",
    headline: "Diseño para cada estilo.",
    intro: "La familia iPhone 16 combina las versiones estándar y Plus con las versiones Pro en titanio y cámaras Pro.",
    image: "https://media.hifi.lu/sys-master/products/9433283690526/2160x2160.51006664_01.webp",
    imageAlt: "Imagen de referencia de iPhone 16 Pro.",
    imageNote: "Imagen de referencia de la generación; consulta la ficha exacta de cada variante.",
    accent: "#c8a77d",
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumNatural, colors.desert],
    variants: ["iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max"],
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    sourceUrl: "https://support.apple.com/es-co/121029"
  },
  {
    id: "17", year: "2025", model: "iPhone 17",
    headline: "Una nueva forma de ir más allá.",
    intro: "La gama iPhone 17 incluye el modelo estándar de 6,3 pulgadas y las versiones Pro, con una pantalla ProMotion y sistemas de cámara más avanzados.",
    image: "https://www.pbtech.co.nz/imgprod/M/P/MPHAPP817212.jpg?h=3366490703",
    imageAlt: "Imagen de referencia de iPhone 17 Pro.",
    imageNote: "Imagen de referencia de la generación; consulta la ficha exacta de cada variante.",
    accent: "#1e3358",
    colors: [colors.silver, colors.cosmicOrange, colors.deepBlue],
    variants: ["iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"],
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    sourceUrl: "https://support.apple.com/es-co/125090"
  },
  {
    id: "18", year: "2026", model: "iPhone 18",
    headline: "El futuro de la familia Pro.",
    intro: "La generación 18 publicada por Apple en esta línea incluye iPhone 18 Pro y iPhone 18 Pro Max. No se ofrece un iPhone 18 estándar en el catálogo oficial consultado.",
    image: "https://creativehub.teliacompany.com/transform/22bdc863-72ed-46e8-84b6-ef5e16a06e11/iPhone_18_Pro_Burgundy_PDP_Image_Position_1__fi-FI?io=transform%3Afill%2Cwidth%3A900&quality=95",
    imageAlt: "Imagen conceptual de referencia de iPhone 18 Pro en borgoña.",
    imageNote: "Imagen de referencia de iPhone 18 Pro; confirma el aspecto de la unidad mediante sus fotografías reales.",
    accent: "#783344",
    colors: [colors.black, colors.silver, colors.glacier, colors.burgundy],
    variants: ["iPhone 18 Pro", "iPhone 18 Pro Max"],
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    sourceUrl: "https://www.apple.com/co/iphone-18-pro/specs/"
  }
];

export const iphoneModels: IPhoneModelSpec[] = [
  {
    slug: "iphone-15", name: "iPhone 15", generation: "15", year: "2023", family: "Normal",
    shortDescription: "Pantalla OLED de 6,1 pulgadas, chip A16 Bionic y cámara principal de 48 MP.",
    display: "Super Retina XDR OLED de 6,1 pulgadas · 2556 × 1179 px · 460 ppi",
    refreshRate: "Hasta 60 Hz",
    chip: "A16 Bionic",
    rearCamera: "Sistema dual: cámara principal de 48 MP y ultra gran angular de 12 MP; teleobjetivo de calidad óptica 2x mediante el sensor principal.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Marco de aluminio · Ceramic Shield frontal · vidrio con infusión de color en la parte posterior",
    storage: ["128 GB", "256 GB", "512 GB"],
    colors: [colors.black, colors.blue, colors.green, colors.yellow, colors.pink],
    weight: "171 g", dimensions: "147,6 × 71,6 × 7,8 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/111831",
    comparisonNote: "La opción estándar de la familia 15: tamaño de 6,1 pulgadas, aluminio y cámara dual."
  },
  {
    slug: "iphone-15-plus", name: "iPhone 15 Plus", generation: "15", year: "2023", family: "Plus",
    shortDescription: "Pantalla OLED de 6,7 pulgadas, A16 Bionic y cámara principal de 48 MP.",
    display: "Super Retina XDR OLED de 6,7 pulgadas · 2796 × 1290 px · 460 ppi",
    refreshRate: "Hasta 60 Hz",
    chip: "A16 Bionic",
    rearCamera: "Sistema dual: cámara principal de 48 MP y ultra gran angular de 12 MP; teleobjetivo de calidad óptica 2x mediante el sensor principal.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Marco de aluminio · Ceramic Shield frontal · vidrio con infusión de color en la parte posterior",
    storage: ["128 GB", "256 GB", "512 GB"],
    colors: [colors.black, colors.blue, colors.green, colors.yellow, colors.pink],
    weight: "201 g", dimensions: "160,9 × 77,8 × 7,8 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/111830",
    comparisonNote: "La versión de pantalla grande de la familia 15 estándar, con el mismo A16 Bionic y sistema de cámara dual."
  },
  {
    slug: "iphone-15-pro", name: "iPhone 15 Pro", generation: "15", year: "2023", family: "Pro",
    shortDescription: "Pantalla OLED ProMotion de 6,1 pulgadas, A17 Pro y sistema de cámaras Pro.",
    display: "Super Retina XDR OLED de 6,1 pulgadas · 2556 × 1179 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A17 Pro",
    rearCamera: "Sistema Pro: principal de 48 MP, ultra gran angular de 12 MP y teleobjetivo de 12 MP con zoom óptico 3x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Estructura de titanio · Ceramic Shield frontal · vidrio mate texturizado posterior",
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumBlue, colors.titaniumNatural],
    weight: "187 g", dimensions: "146,6 × 70,6 × 8,25 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/111829",
    comparisonNote: "El Pro compacto de 2023, con chasis de titanio, A17 Pro y teleobjetivo 3x."
  },
  {
    slug: "iphone-15-pro-max", name: "iPhone 15 Pro Max", generation: "15", year: "2023", family: "Pro Max",
    shortDescription: "Pantalla OLED ProMotion de 6,7 pulgadas, A17 Pro y teleobjetivo tetraprisma 5x.",
    display: "Super Retina XDR OLED de 6,7 pulgadas · 2796 × 1290 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A17 Pro",
    rearCamera: "Sistema Pro: principal de 48 MP, ultra gran angular de 12 MP y teleobjetivo tetraprisma de 12 MP con zoom óptico 5x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Estructura de titanio · Ceramic Shield frontal · vidrio mate texturizado posterior",
    storage: ["256 GB", "512 GB", "1 TB"],
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumBlue, colors.titaniumNatural],
    weight: "221 g", dimensions: "159,9 × 76,7 × 8,25 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/111828",
    comparisonNote: "El Pro Max de 2023 destaca por su pantalla de 6,7 pulgadas y teleobjetivo tetraprisma 5x."
  },
  {
    slug: "iphone-16", name: "iPhone 16", generation: "16", year: "2024", family: "Normal",
    shortDescription: "Pantalla OLED de 6,1 pulgadas, A18 y cámara Fusion principal de 48 MP.",
    display: "Super Retina XDR OLED de 6,1 pulgadas · 2556 × 1179 px · 460 ppi",
    refreshRate: "Hasta 60 Hz",
    chip: "A18",
    rearCamera: "Sistema avanzado dual: Fusion principal de 48 MP y ultra gran angular de 12 MP; teleobjetivo de calidad óptica 2x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Marco de aluminio · Ceramic Shield frontal · vidrio con infusión de color en la parte posterior",
    storage: ["128 GB", "256 GB", "512 GB"],
    colors: [colors.black, colors.white, colors.pink, colors.teal, colors.ultramarine],
    weight: "170 g", dimensions: "147,6 × 71,6 × 7,8 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/121029",
    comparisonNote: "Modelo estándar de 2024 con A18, Control de Cámara y sistema dual Fusion."
  },
  {
    slug: "iphone-16-plus", name: "iPhone 16 Plus", generation: "16", year: "2024", family: "Plus",
    shortDescription: "Pantalla OLED de 6,7 pulgadas, A18 y cámara Fusion principal de 48 MP.",
    display: "Super Retina XDR OLED de 6,7 pulgadas · 2796 × 1290 px · 460 ppi",
    refreshRate: "Hasta 60 Hz",
    chip: "A18",
    rearCamera: "Sistema avanzado dual: Fusion principal de 48 MP y ultra gran angular de 12 MP; teleobjetivo de calidad óptica 2x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Marco de aluminio · Ceramic Shield frontal · vidrio con infusión de color en la parte posterior",
    storage: ["128 GB", "256 GB", "512 GB"],
    colors: [colors.black, colors.white, colors.pink, colors.teal, colors.ultramarine],
    weight: "199 g", dimensions: "160,9 × 77,8 × 7,8 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/121030",
    comparisonNote: "La versión de pantalla grande de la familia 16 estándar, con chip A18 y cámara dual."
  },
  {
    slug: "iphone-16-pro", name: "iPhone 16 Pro", generation: "16", year: "2024", family: "Pro",
    shortDescription: "Pantalla OLED ProMotion de 6,3 pulgadas, A18 Pro y cámara ultra gran angular de 48 MP.",
    display: "Super Retina XDR OLED de 6,3 pulgadas · 2622 × 1206 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A18 Pro",
    rearCamera: "Sistema Pro: Fusion principal de 48 MP, ultra gran angular de 48 MP y teleobjetivo tetraprisma de 12 MP con zoom óptico 5x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Estructura de titanio · Ceramic Shield frontal · vidrio mate texturizado posterior",
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumNatural, colors.desert],
    weight: "199 g", dimensions: "149,6 × 71,5 × 8,25 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/121031",
    comparisonNote: "El 16 Pro introduce pantalla de 6,3 pulgadas y ultra gran angular de 48 MP."
  },
  {
    slug: "iphone-16-pro-max", name: "iPhone 16 Pro Max", generation: "16", year: "2024", family: "Pro Max",
    shortDescription: "Pantalla OLED ProMotion de 6,9 pulgadas, A18 Pro y sistema de cámaras Pro.",
    display: "Super Retina XDR OLED de 6,9 pulgadas · 2868 × 1320 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A18 Pro",
    rearCamera: "Sistema Pro: Fusion principal de 48 MP, ultra gran angular de 48 MP y teleobjetivo tetraprisma de 12 MP con zoom óptico 5x.",
    frontCamera: "TrueDepth de 12 MP",
    materials: "Estructura de titanio · Ceramic Shield frontal · vidrio mate texturizado posterior",
    storage: ["256 GB", "512 GB", "1 TB"],
    colors: [colors.titaniumBlack, colors.titaniumWhite, colors.titaniumNatural, colors.desert],
    weight: "227 g", dimensions: "163 × 77,6 × 8,25 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/121032",
    comparisonNote: "El 16 Pro Max ofrece la pantalla más grande de esa generación, de 6,9 pulgadas."
  },
  {
    slug: "iphone-17", name: "iPhone 17", generation: "17", year: "2025", family: "Normal",
    shortDescription: "Pantalla OLED ProMotion de 6,3 pulgadas, A19 y dos cámaras Fusion de 48 MP.",
    display: "Super Retina XDR OLED de 6,3 pulgadas · 2622 × 1206 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A19",
    rearCamera: "Sistema dual Fusion de 48 MP: cámara principal y ultra gran angular; teleobjetivo de calidad óptica 2x.",
    frontCamera: "Center Stage de 18 MP",
    materials: "Diseño de aluminio · Ceramic Shield 2 frontal · vidrio con infusión de color en la parte posterior",
    storage: ["256 GB", "512 GB"],
    colors: [colors.black, colors.white, colors.mistBlue, colors.sage, colors.lavender],
    weight: "177 g", dimensions: "149,6 × 71,5 × 7,95 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://www.apple.com/co/iphone-17/specs/",
    comparisonNote: "El iPhone 17 estándar añade pantalla ProMotion de 120 Hz y sistema dual Fusion de 48 MP."
  },
  {
    slug: "iphone-17-pro", name: "iPhone 17 Pro", generation: "17", year: "2025", family: "Pro",
    shortDescription: "Pantalla OLED ProMotion de 6,3 pulgadas, A19 Pro y tres cámaras Pro Fusion de 48 MP.",
    display: "Super Retina XDR OLED de 6,3 pulgadas · 2622 × 1206 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A19 Pro",
    rearCamera: "Sistema Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo de 48 MP con 4x; también ofrece 8x de calidad óptica.",
    frontCamera: "Center Stage de 18 MP",
    materials: "Diseño unibody de aluminio · Ceramic Shield 2 frontal · Ceramic Shield posterior",
    storage: ["256 GB", "512 GB", "1 TB"],
    colors: [colors.silver, colors.cosmicOrange, colors.deepBlue],
    weight: "206 g", dimensions: "150 × 71,9 × 8,75 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/125090",
    comparisonNote: "El 17 Pro combina A19 Pro y tres cámaras Fusion de 48 MP con teleobjetivo de 4x."
  },
  {
    slug: "iphone-17-pro-max", name: "iPhone 17 Pro Max", generation: "17", year: "2025", family: "Pro Max",
    shortDescription: "Pantalla OLED ProMotion de 6,9 pulgadas, A19 Pro y tres cámaras Pro Fusion de 48 MP.",
    display: "Super Retina XDR OLED de 6,9 pulgadas · 2868 × 1320 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A19 Pro",
    rearCamera: "Sistema Pro Fusion de 48 MP: principal, ultra gran angular y teleobjetivo de 48 MP con 4x; también ofrece 8x de calidad óptica.",
    frontCamera: "Center Stage de 18 MP",
    materials: "Diseño unibody de aluminio · Ceramic Shield 2 frontal · Ceramic Shield posterior",
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    colors: [colors.silver, colors.cosmicOrange, colors.deepBlue],
    weight: "233 g", dimensions: "163,4 × 78 × 8,75 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://support.apple.com/es-co/125091",
    comparisonNote: "La versión de pantalla grande del 17 Pro, con 6,9 pulgadas y configuración de cámaras Pro."
  },
  {
    slug: "iphone-18-pro", name: "iPhone 18 Pro", generation: "18", year: "2026", family: "Pro",
    shortDescription: "Pantalla OLED ProMotion de 6,3 pulgadas, A20 Pro y sistema Pro Fusion de 48 MP.",
    display: "Super Retina XDR OLED de 6,3 pulgadas · 2622 × 1206 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A20 Pro",
    rearCamera: "Sistema Pro Fusion de 48 MP: cámara principal de apertura variable, ultra gran angular de 48 MP y teleobjetivo de 48 MP con 4x; zoom de calidad óptica 8x.",
    frontCamera: "Center Stage de 18 MP",
    materials: "Diseño unibody de aluminio · Ceramic Shield 2 frontal · Ceramic Shield posterior",
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    colors: [colors.black, colors.silver, colors.glacier, colors.burgundy],
    weight: "211 g", dimensions: "150 × 71,9 × 8,75 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://www.apple.com/co/iphone-18-pro/specs/",
    comparisonNote: "El 18 Pro incorpora A20 Pro, cámara principal de apertura variable y nuevo teleobjetivo Pro Fusion."
  },
  {
    slug: "iphone-18-pro-max", name: "iPhone 18 Pro Max", generation: "18", year: "2026", family: "Pro Max",
    shortDescription: "Pantalla OLED ProMotion de 6,9 pulgadas, A20 Pro y sistema Pro Fusion de 48 MP.",
    display: "Super Retina XDR OLED de 6,9 pulgadas · 2868 × 1320 px · 460 ppi",
    refreshRate: "ProMotion hasta 120 Hz · pantalla siempre activa",
    chip: "A20 Pro",
    rearCamera: "Sistema Pro Fusion de 48 MP: cámara principal de apertura variable, ultra gran angular de 48 MP y teleobjetivo de 48 MP con 4x; zoom de calidad óptica 8x.",
    frontCamera: "Center Stage de 18 MP",
    materials: "Diseño unibody de aluminio · Ceramic Shield 2 frontal · Ceramic Shield posterior",
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    colors: [colors.black, colors.silver, colors.glacier, colors.burgundy],
    weight: "249 g", dimensions: "163,4 × 78 × 8,75 mm",
    waterResistance: "IP68 · hasta 6 m durante 30 min",
    sourceUrl: "https://www.apple.com/co/iphone-18-pro/specs/",
    comparisonNote: "El 18 Pro Max conserva la configuración Pro y aumenta la pantalla a 6,9 pulgadas."
  }
];

export const inventory: CatalogUnit[] = [];

export type CatalogUnit = {
  id: string;
  slug: string;
  model: string;
  generation: string;
  variant: string;
  storage: string;
  color: string;
  condition: "Nuevos" | "Usados como nuevos" | "Reacondicionados" | "De exhibición";
  battery?: number;
  priceCop?: number;
  status: "Disponible" | "Reservado" | "Vendido";
  photos: string[];
  videos: string[];
  notes?: string;
  accessories?: string[];
};

export const conditions = [
  {
    title: "Nuevos",
    slug: "nuevo",
    description: "Equipos nuevos y sellados.",
    detail: "Consulta unidades sin uso. Cada publicación especificará qué incluye la caja y las condiciones de entrega."
  },
  {
    title: "Usados como nuevos",
    slug: "usado-como-nuevo",
    description: "Equipos usados en excelente estado.",
    detail: "Consulta fotografías reales, batería, detalles estéticos y accesorios de cada unidad."
  },
  {
    title: "Reacondicionados",
    slug: "reacondicionado",
    description: "Equipos revisados, con condición detallada.",
    detail: "Cada ficha debe indicar las revisiones realizadas y cualquier componente intervenido."
  },
  {
    title: "De exhibición",
    slug: "exhibicion",
    description: "Unidades de exposición con información transparente.",
    detail: "Consulta el estado físico, batería, accesorios y observaciones de cada equipo."
  }
] as const;

export function getWhatsAppUrl(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const base = number ? "https://wa.me/" + number : "https://wa.me/";
  return base + "?text=" + encodeURIComponent(message);
}

export function getGeneration(id: string) {
  return generations.find((generation) => generation.id === id);
}

export function getModelSlug(generationId: string, variant: string) {
  const model = iphoneModels.find((item) => item.name.toLowerCase() === variant.toLowerCase());
  if (model) return model.slug;
  const suffix = variant.toLowerCase().replace("iphone " + generationId, "").trim().replace(/\s+/g, "-") || "normal";
  return "iphone-" + generationId + "-" + suffix;
}

export function getPhoneModelBySlug(slug: string) {
  return iphoneModels.find((model) => model.slug === slug) ?? null;
}

export function getModelBySlug(slug: string) {
  const model = getPhoneModelBySlug(slug);
  if (!model) return null;
  const generation = getGeneration(model.generation);
  if (!generation) return null;
  return { generation, variant: model.name, slug: model.slug, model };
}
