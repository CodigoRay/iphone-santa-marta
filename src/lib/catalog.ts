export type Generation = {
  id: string;
  model: string;
  year: string;
  accent: string;
  accentRgb: string;
  finish: string;
  tagline: string;
  note: string;
  image: string;
  imageAlt: string;
  imageCredit: string;
  sketchfabId: string;
  modelCreator: string;
  modelUrl: string;
  modelNotice: string;
  sketchfabProMaxId: string;
  modelMaxCreator: string;
  modelMaxUrl: string;
  modelMaxNotice: string;
};

export const generations: Generation[] = [
  {
    id: "15",
    model: "iPhone 15 Pro",
    year: "2023",
    accent: "#b9b7ae",
    accentRgb: "185,183,174",
    finish: "Titanio natural",
    tagline: "Ligero. Potente. Atemporal.",
    note: "Una generación Pro que sigue destacando por su diseño y rendimiento.",
    image: "https://www.3brothersmobiles.com.au/cdn/shop/files/639204-Product-0-I-638301466205516450_2048x2048.jpg?v=1696905523",
    imageAlt: "iPhone 15 Pro en titanio natural, vista frontal y posterior",
    imageCredit: "Imagen de referencia de distribuidor",
    sketchfabId: "9e045e469d514fea9dda2ccd161f5fa3",
    modelCreator: "Sketcher",
    modelUrl: "https://sketchfab.com/3d-models/iphone-15-pro-9e045e469d514fea9dda2ccd161f5fa3",
    modelNotice: "Modelo 3D no oficial de la generación 15 Pro.",
    sketchfabProMaxId: "5b7b35513a154ac69619dc2b2fe15686",
    modelMaxCreator: "MajdyModels",
    modelMaxUrl: "https://sketchfab.com/3d-models/iphone-15-pro-max-5b7b35513a154ac69619dc2b2fe15686",
    modelMaxNotice: "Modelo 3D no oficial de la generación 15 Pro Max."
  },
  {
    id: "16",
    model: "iPhone 16 Pro",
    year: "2024",
    accent: "#c8a77d",
    accentRgb: "200,167,125",
    finish: "Titanio del desierto",
    tagline: "Control en cada detalle.",
    note: "Una experiencia Pro pensada para crear, capturar y explorar.",
    image: "https://media.hifi.lu/sys-master/products/9433283690526/2160x2160.51006664_01.webp",
    imageAlt: "iPhone 16 Pro en titanio del desierto, vista frontal y posterior",
    imageCredit: "Imagen de referencia de distribuidor",
    sketchfabId: "96be8c7e49fa4f949855db3e7f2e64e0",
    modelCreator: "tranminhluan",
    modelUrl: "https://sketchfab.com/3d-models/iphone-16-pro-96be8c7e49fa4f949855db3e7f2e64e0",
    modelNotice: "Modelo 3D no oficial de la generación 16 Pro.",
    sketchfabProMaxId: "41a071ae12794b668502f58d1e0fd1a3",
    modelMaxCreator: "MajdyModels",
    modelMaxUrl: "https://sketchfab.com/3d-models/iphone-16-pro-max-41a071ae12794b668502f58d1e0fd1a3",
    modelMaxNotice: "Modelo 3D no oficial de la generación 16 Pro Max."
  },
  {
    id: "17",
    model: "iPhone 17 Pro",
    year: "2025",
    accent: "#1e3358",
    accentRgb: "30,51,88",
    finish: "Azul oscuro",
    tagline: "Potencia que se siente.",
    note: "Una nueva expresión de la familia Pro.",
    image: "https://www.pbtech.co.nz/imgprod/M/P/MPHAPP817212.jpg?h=3366490703",
    imageAlt: "iPhone 17 Pro en azul oscuro, vista frontal y posterior",
    imageCredit: "Imagen de referencia de distribuidor",
    sketchfabId: "4541aa8a28324b33a2baaf81d263aaec",
    modelCreator: "Ranguel",
    modelUrl: "https://sketchfab.com/3d-models/iphone-17-pro-4541aa8a28324b33a2baaf81d263aaec",
    modelNotice: "Modelo 3D no oficial de la generación 17 Pro.",
    sketchfabProMaxId: "66809964eff043a39d553c3795995008",
    modelMaxCreator: "Ranguel",
    modelMaxUrl: "https://sketchfab.com/3d-models/phone-17-pro-max-66809964eff043a39d553c3795995008",
    modelMaxNotice: "Modelo 3D conceptual y no oficial de la generación 17 Pro Max."
  },
  {
    id: "18",
    model: "iPhone 18 Pro",
    year: "2026",
    accent: "#783344",
    accentRgb: "120,51,68",
    finish: "Borgoña",
    tagline: "La nueva expresión Pro.",
    note: "Una generación Pro con acabados de referencia en tonos oscuros y metálicos.",
    image: "https://creativehub.teliacompany.com/transform/22bdc863-72ed-46e8-84b6-ef5e16a06e11/iPhone_18_Pro_Burgundy_PDP_Image_Position_1__fi-FI?io=transform%3Afill%2Cwidth%3A900&quality=95",
    imageAlt: "iPhone 18 Pro conceptual en borgoña, vista frontal y posterior",
    imageCredit: "Imagen de referencia conceptual",
    sketchfabId: "277f42d6bdd14cf08b47079311575ecb",
    modelCreator: "Ranguel",
    modelUrl: "https://sketchfab.com/3d-models/iphone-18-277f42d6bdd14cf08b47079311575ecb",
    modelNotice: "Modelo conceptual y no oficial de iPhone 18 Pro.",
    sketchfabProMaxId: "00c7189b1cb84cc79dc4d919400f3f03",
    modelMaxCreator: "Ranguel",
    modelMaxUrl: "https://sketchfab.com/3d-models/iphone-18-pro-max-00c7189b1cb84cc79dc4d919400f3f03",
    modelMaxNotice: "Modelo conceptual y no oficial de iPhone 18 Pro Max."
  }
];

export const conditions = [
  {
    title: "Nuevos",
    description: "Equipos nuevos y sellados.",
    detail: "Equipos sin uso, con empaque y accesorios según la unidad publicada."
  },
  {
    title: "Usados como nuevos",
    description: "Equipos usados en excelente estado.",
    detail: "Unidades usadas y cuidadas. Cada ficha indicará batería, detalles estéticos y accesorios."
  },
  {
    title: "Reacondicionados",
    description: "Equipos revisados, con condición detallada.",
    detail: "Unidades revisadas. La ficha explicará qué se comprobó y qué componentes fueron intervenidos."
  },
  {
    title: "De exhibición",
    description: "Unidades de exposición con información transparente.",
    detail: "Equipos que estuvieron en exhibición. Se publicará su estado físico, batería y contenido incluido."
  }
];

export function getWhatsAppUrl(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const base = number ? "https://wa.me/" + number : "https://wa.me/";
  return base + "?text=" + encodeURIComponent(message);
}
