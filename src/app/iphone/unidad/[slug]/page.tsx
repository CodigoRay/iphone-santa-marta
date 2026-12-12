import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl, inventory } from "@/lib/catalog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const unit = inventory.find((item) => item.slug === slug);
  if (!unit) return { title: "Unidad no encontrada | iPhone Santa Marta" };

  return {
    title: unit.model + " " + unit.storage + " | iPhone Santa Marta",
    description: "Consulta fotos, condición y disponibilidad de esta unidad en iPhone Santa Marta."
  };
}

function money(value?: number) {
  if (typeof value !== "number") return "Consultar precio";
  return new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(value);
}

export default async function UnitPage({ params }: PageProps) {
  const { slug } = await params;
  const unit = inventory.find((item) => item.slug === slug);
  if (!unit) notFound();

  const whatsapp = getWhatsAppUrl(
    "Hola, quiero consultar por el " + unit.model + " " + unit.storage + " (" + unit.id + "). ¿Sigue disponible?"
  );

  return (
    <main className="unit-page">
      <div className="model-page-nav">
        <Link href="/#inventario"><ArrowLeft size={14} /> Volver al catálogo</Link>
        <strong>{unit.model}</strong>
        <a href={whatsapp} target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={13} /></a>
      </div>
      <section className="unit-detail-layout">
        <div className="unit-media-column">
          <div className="unit-main-photo">
            {unit.photos[0] ? <img src={unit.photos[0]} alt={unit.model + " " + unit.color} /> : <span>Fotografía no disponible</span>}
          </div>
          {unit.photos.length > 1 ? (
            <div className="unit-photo-grid">
              {unit.photos.slice(1).map((photo, index) => <img src={photo} alt={unit.model + " detalle " + (index + 2)} key={photo} />)}
            </div>
          ) : null}
          {unit.videos.length > 0 ? (
            <div className="unit-video-list">
              {unit.videos.map((video) => <video src={video} controls playsInline preload="metadata" key={video} />)}
            </div>
          ) : null}
        </div>

        <div className="unit-purchase-column">
          <span className="section-eyebrow">IPHONE SANTA MARTA · UNIDAD {unit.id}</span>
          <span className={"unit-status " + unit.status.toLowerCase().replace(/\s+/g, "-")}>{unit.status}</span>
          <h1>{unit.model}</h1>
          <p className="unit-price">{money(unit.priceCop)}</p>
          <div className="unit-spec-list">
            <div><span>CAPACIDAD</span><strong>{unit.storage}</strong></div>
            <div><span>COLOR</span><strong>{unit.color}</strong></div>
            <div><span>CONDICIÓN</span><strong>{unit.condition}</strong></div>
            <div><span>BATERÍA</span><strong>{typeof unit.battery === "number" ? unit.battery + "%" : "Consultar"}</strong></div>
          </div>
          <div className="unit-spec-list">
            <div><span>ACCESORIOS</span><strong>{unit.accessories?.join(", ") || "Consultar"}</strong></div>
            <div><span>OBSERVACIONES</span><strong>{unit.notes || "Consultar detalles del equipo"}</strong></div>
          </div>
          {unit.status === "Disponible" ? (
            <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary unit-whatsapp"><MessageCircle size={16} /> Consultar esta unidad <ArrowUpRight size={15} /></a>
          ) : (
            <div className="unit-unavailable">Esta unidad está {unit.status.toLowerCase()}. Consulta otros equipos disponibles.</div>
          )}
          <p className="unit-trust-note">Las fotografías y los datos de esta ficha corresponden a la unidad publicada. Confirma disponibilidad antes de desplazarte o realizar un pago.</p>
        </div>
      </section>
      <footer className="model-page-footer"><Link href="/" className="store-brand"><span className="brand-symbol">i.</span><span>IPHONE <strong>SANTA MARTA</strong></span></Link><span>Santa Marta, Colombia.</span></footer>
    </main>
  );
}
