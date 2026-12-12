import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, ChevronRight, MessageCircle, ShieldCheck } from "lucide-react";
import type { IPhoneGeneration } from "@/lib/catalog";
import { getWhatsAppUrl } from "@/lib/catalog";

type Props = {
  generation: IPhoneGeneration;
  variant: string;
};

export default function ModelDetail({ generation, variant }: Props) {
  const whatsapp = getWhatsAppUrl("Hola, quiero consultar por el " + variant + " en iPhone Santa Marta. ¿Qué unidades tienen disponibles?");
  const variants = generation.variants.filter((item) => item !== variant);

  return (
    <main className="model-page">
      <div className="model-page-nav">
        <Link href="/" className="model-back"><ArrowLeft size={14} /> iPhone Santa Marta</Link>
        <strong>{variant}</strong>
        <a href={whatsapp} target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={13} /></a>
      </div>

      <section className="model-page-hero">
        <span className="section-eyebrow">GENERACIÓN {generation.id} · {generation.year}</span>
        <h1>{variant}.</h1>
        <p>{generation.headline} {generation.intro}</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary">Consultar este modelo <MessageCircle size={15} /></a>
        <div className="model-page-image">
          <img src={generation.image} alt={generation.imageAlt} />
        </div>
        <span className="model-page-image-note">{generation.imageNote}</span>
      </section>

      <section className="model-page-content">
        <span className="section-eyebrow">DISEÑO Y ACABADOS</span>
        <h2>Descubre sus detalles.</h2>
        <p>Explora la generación {generation.id}, sus acabados de referencia y las versiones de esta familia. Los colores ilustran la paleta del modelo; cada equipo publicado tendrá sus propias fotografías para confirmar el acabado exacto.</p>
        <div className="model-detail-colors">
          {generation.colors.map((item) => (
            <div className="model-detail-color" key={item.name}>
              <span style={{ backgroundColor: item.hex }} />
              <small>{item.name}</small>
            </div>
          ))}
        </div>
        <div className="model-detail-note">
          <ShieldCheck size={18} />
          <span>La condición, batería, capacidad, accesorios y disponibilidad se detallan individualmente en la publicación de cada unidad.</span>
        </div>
        <a href={generation.sourceUrl} target="_blank" rel="noreferrer" className="model-page-source">Consultar especificaciones oficiales del modelo <ArrowUpRight size={12} /></a>
      </section>

      <section className="model-page-content model-page-soft">
        <span className="section-eyebrow">LA FAMILIA {generation.id}</span>
        <h2>Explora otras versiones.</h2>
        <div className="model-page-variants">
          {variants.map((item) => (
            <Link href={"/iphone/iphone-" + generation.id + "-" + (item.toLowerCase().replace("iphone " + generation.id, "").trim().replace(/\s+/g, "-") || "normal")} key={item}>
              {item} <ChevronRight size={13} />
            </Link>
          ))}
        </div>
        <Link href="/#inventario" className="pill-button primary">Ver unidades disponibles <ArrowUpRight size={15} /></Link>
      </section>

      <footer className="model-page-footer">
        <Link href="/" className="store-brand"><span className="brand-symbol">i.</span><span>IPHONE <strong>SANTA MARTA</strong></span></Link>
        <span>Fotos de referencia por modelo. Las imágenes de cada unidad estarán en su ficha individual.</span>
      </footer>
    </main>
  );
}
