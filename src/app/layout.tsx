import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iPhone Santa Marta — Descubre tu próximo iPhone",
  description: "Explora generaciones iPhone, conoce sus acabados y consulta equipos nuevos y usados en Santa Marta, Colombia.",
  applicationName: "iPhone Santa Marta",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "iPhone Santa Marta — Descubre tu próximo iPhone",
    description: "Una experiencia para explorar modelos y consultar unidades reales en Santa Marta.",
    type: "website",
    locale: "es_CO"
  },
  twitter: {
    card: "summary_large_image",
    title: "iPhone Santa Marta",
    description: "Descubre tu próximo iPhone."
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f5f7"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
