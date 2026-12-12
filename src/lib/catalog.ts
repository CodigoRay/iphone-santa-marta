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

export const generations: IPhoneGeneration[] = [
  {
    id: "15",
    year: "2023",
    model: "iPhone 15",
    headline: "Un clásico que sigue vigente.",
    intro: "Una generación para descubrir con calma. Elige tamaño, acabado y condición según la unidad que encuentres.",
    image: "https://www.3brothersmobiles.com.au/cdn/shop/files/639204-Product-0-I-638301466205516450_2048x2048.jpg?v=1696905523",
    imageAlt: "Fotografía de referencia de iPhone 15 Pro en titanio natural, vista frontal y posterior.",
    imageNote: "Imagen de referencia del modelo Pro. La unidad publicada tendrá fotografías propias.",
    accent: "#b9b7ae",
    colors: [
      { name: "Titanio negro", hex: "#383838", imageFilter: "grayscale(.78) brightness(.58) contrast(1.12)" },
      { name: "Titanio blanco", hex: "#dcdad5", imageFilter: "grayscale(.92) brightness(1.14) contrast(.96)" },
      { name: "Titanio azul", hex: "#4b5c79", imageFilter: "hue-rotate(145deg) saturate(1.35) brightness(.94)" },
      { name: "Titanio natural", hex: "#b9b7ae", imageFilter: "sepia(.14) saturate(.72) brightness(1.03)" }
    ],
    variants: ["iPhone 15", "iPhone 15 Plus", "iPhone 15 Pro", "iPhone 15 Pro Max"],
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    sourceUrl: "https://support.apple.com/es-la/111829"
  },
  {
    id: "16",
    year: "2024",
    model: "iPhone 16",
    headline: "Diseño para cada estilo.",
    intro: "Explora la familia iPhone 16 y encuentra el formato que mejor se adapta a lo que buscas.",
    image: "https://media.hifi.lu/sys-master/products/9433283690526/2160x2160.51006664_01.webp",
    imageAlt: "Fotografía de referencia de iPhone 16 Pro en titanio del desierto, vista frontal y posterior.",
    imageNote: "Imagen de referencia del modelo Pro. La unidad publicada tendrá fotografías propias.",
    accent: "#c8a77d",
    colors: [
      { name: "Titanio negro", hex: "#363636", imageFilter: "grayscale(.8) brightness(.58) contrast(1.12)" },
      { name: "Titanio blanco", hex: "#e4e2de", imageFilter: "grayscale(.92) brightness(1.16) contrast(.94)" },
      { name: "Titanio natural", hex: "#bbb5a9", imageFilter: "sepia(.12) saturate(.66) brightness(1.06)" },
      { name: "Titanio del desierto", hex: "#c8a77d", imageFilter: "sepia(.48) saturate(1.34) hue-rotate(350deg) brightness(1.02)" }
    ],
    variants: ["iPhone 16", "iPhone 16 Plus", "iPhone 16 Pro", "iPhone 16 Pro Max"],
    storage: ["128 GB", "256 GB", "512 GB", "1 TB"],
    sourceUrl: "https://support.apple.com/es-co/121031"
  },
  {
    id: "17",
    year: "2025",
    model: "iPhone 17",
    headline: "Una nueva forma de ir más allá.",
    intro: "Descubre los modelos de la familia 17. Consulta las versiones y los acabados disponibles en inventario.",
    image: "https://www.pbtech.co.nz/imgprod/M/P/MPHAPP817212.jpg?h=3366490703",
    imageAlt: "Fotografía de referencia de iPhone 17 Pro, vista frontal y posterior.",
    imageNote: "Imagen de referencia del modelo Pro. La unidad publicada tendrá fotografías propias.",
    accent: "#1e3358",
    colors: [
      { name: "Plata", hex: "#d5d7d9", imageFilter: "grayscale(.9) brightness(1.12) contrast(.95)" },
      { name: "Naranja cósmico", hex: "#cf7444", imageFilter: "sepia(.78) saturate(1.72) hue-rotate(352deg) brightness(1.02)" },
      { name: "Azul profundo", hex: "#243a5c", imageFilter: "hue-rotate(165deg) saturate(1.48) brightness(.9)" }
    ],
    variants: ["iPhone 17", "iPhone 17 Pro", "iPhone 17 Pro Max"],
    storage: ["256 GB", "512 GB", "1 TB"],
    sourceUrl: "https://support.apple.com/es-la/125090"
  },
  {
    id: "18",
    year: "2026",
    model: "iPhone 18",
    headline: "El futuro de la familia Pro.",
    intro: "Conoce la generación Pro más reciente y consulta qué versiones y acabados tenemos disponibles.",
    image: "https://creativehub.teliacompany.com/transform/22bdc863-72ed-46e8-84b6-ef5e16a06e11/iPhone_18_Pro_Burgundy_PDP_Image_Position_1__fi-FI?io=transform%3Afill%2Cwidth%3A900&quality=95",
    imageAlt: "Imagen conceptual de referencia de iPhone 18 Pro en color borgoña.",
    imageNote: "Imagen conceptual de referencia; confirma el acabado de cada unidad antes de comprar.",
    accent: "#783344",
    colors: [
      { name: "Negro", hex: "#202124", imageFilter: "grayscale(.9) brightness(.48) contrast(1.24)" },
      { name: "Plata", hex: "#d9dadd", imageFilter: "grayscale(.9) brightness(1.3) contrast(.92)" },
      { name: "Glaciar", hex: "#b9cfe0", imageFilter: "hue-rotate(165deg) saturate(.52) brightness(1.1)" },
      { name: "Borgoña", hex: "#783344", imageFilter: "sepia(.18) saturate(1.14) hue-rotate(317deg) brightness(.98)" }
    ],
    variants: ["iPhone 18 Pro", "iPhone 18 Pro Max"],
    storage: ["256 GB", "512 GB", "1 TB", "2 TB"],
    sourceUrl: "https://support.apple.com/es-la/148590"
  }
];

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

// El inventario se mantiene vacío hasta cargar unidades reales.
// No se muestran precios ni disponibilidad ficticios.
export const inventory: CatalogUnit[] = [];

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
  const suffix = variant.toLowerCase().replace("iphone " + generationId, "").trim().replace(/\s+/g, "-") || "normal";
  return "iphone-" + generationId + "-" + suffix;
}

export function getModelBySlug(slug: string) {
  for (const generation of generations) {
    for (const variant of generation.variants) {
      if (getModelSlug(generation.id, variant) === slug) {
        return { generation, variant, slug };
      }
    }
  }
  return null;
}
