import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iPhone Santa Marta | No lo mires. Explóralo.",
  description: "Descubre generaciones Pro en una experiencia tecnológica inmersiva en Santa Marta, Colombia.",
  applicationName: "iPhone Santa Marta",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "iPhone Santa Marta — No lo mires. Explóralo.",
    description: "Una experiencia para descubrir iPhone nuevos y usados.",
    type: "website",
    locale: "es_CO"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08090b"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
