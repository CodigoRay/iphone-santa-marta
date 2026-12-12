export type Generation = {
  id: string;
  model: string;
  year: string;
  accent: string;
  accentRgb: string;
  finish: string;
  tagline: string;
  note: string;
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
    note: "Una generación Pro que sigue destacando por su diseño y rendimiento."
  },
  {
    id: "16",
    model: "iPhone 16 Pro",
    year: "2024",
    accent: "#c8a77d",
    accentRgb: "200,167,125",
    finish: "Titanio desierto",
    tagline: "Control en cada detalle.",
    note: "Una experiencia Pro pensada para crear, capturar y explorar."
  },
  {
    id: "17",
    model: "iPhone 17 Pro",
    year: "2025",
    accent: "#e47b48",
    accentRgb: "228,123,72",
    finish: "Naranja cósmico",
    tagline: "Potencia que se siente.",
    note: "Una nueva expresión de la familia Pro."
  },
  {
    id: "18",
    model: "iPhone 18 Pro",
    year: "Por confirmar",
    accent: "#8d929a",
    accentRgb: "141,146,154",
    finish: "Acabado por confirmar",
    tagline: "La próxima generación.",
    note: "Sección preparada. Confirma lanzamiento, especificaciones y disponibilidad antes de publicar."
  }
];

export const conditions = [
  { title: "Nuevos", description: "Equipos nuevos y sellados." },
  { title: "Usados como nuevos", description: "Equipos usados en excelente estado." },
  { title: "Reacondicionados", description: "Equipos revisados, con condición detallada." },
  { title: "De exhibición", description: "Unidades de exposición con información transparente." }
];

export function getWhatsAppUrl(message: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const base = number ? "https://wa.me/" + number : "https://wa.me/";
  return base + "?text=" + encodeURIComponent(message);
}
