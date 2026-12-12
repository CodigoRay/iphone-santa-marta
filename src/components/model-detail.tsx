import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, MessageCircle, ShieldCheck } from "lucide-react";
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

      <div className="model-page-section-nav">
        <nav aria-label={"Secciones de " + variant}>
          <a href="#descripcion">Descripción</a>
          <a href="#diseno-modelo">Diseño</a>
          <a href="#camara-modelo">Cámaras</a>
          <a href="#acabados-modelo">Acabados</a>
          <a href="#versiones-modelo">Versiones</a>
        </nav>
        <a href={whatsapp} target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={12} /></a>
      </div>

      <section className="model-page-hero" id="descripcion">
        <span className="section-eyebrow">GENERACIÓN {generation.id} · {generation.year}</span>
        <h1>{variant}.</h1>
        <p>{generation.headline} {generation.intro}</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary">Consultar este modelo <MessageCircle size={15} /></a>
        <div className="model-page-image">
          <img src={generation.image} alt={generation.imageAlt} />
        </div>
        <span className="model-page-image-note">{generation.imageNote}</span>
      </section>

      <section className="model-detail-editorial" id="diseno-modelo">
        <div className="model-detail-editorial-copy">
          <span className="section-eyebrow">01 — DISEÑO</span>
          <h2>Una generación.<br /><em>Sus propios detalles.</em></h2>
          <p>Explora la silueta, los acabados y la distribución de cámaras de {variant}. Las imágenes de esta página ilustran la familia del producto; cada unidad real a la venta tendrá su propia galería fotográfica.</p>
          <a href="#acabados-modelo" className="underlined-link">Ver acabados <ArrowDownIcon /></a>
        </div>
        <div className="model-detail-editorial-image">
          <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
        </div>
      </section>

      <section className="model-camera-editorial" id="camara-modelo">
        <div className="model-camera-editorial-image">
          <img src={generation.image} alt={"Vista de referencia del módulo de cámara de " + variant} loading="lazy" />
        </div>
        <div className="model-camera-editorial-copy">
          <span className="section-eyebrow">02 — CÁMARAS</span>
          <h2>Hecho para<br />mirar más de cerca.</h2>
          <p>Observa la distribución visual del sistema de cámaras de esta generación. Para consultar características exactas, utiliza la ficha técnica oficial enlazada abajo.</p>
          <a href={generation.sourceUrl} target="_blank" rel="noreferrer" className="model-page-source">Consultar especificaciones oficiales <ArrowUpRight size={12} /></a>
        </div>
      </section>

      <section className="model-page-content" id="acabados-modelo">
        <span className="section-eyebrow">03 — ACABADOS</span>
        <h2>Encuentra el tono que te gusta.</h2>
        <p>Estos son acabados de referencia de la familia. La disponibilidad de colores puede variar por versión y por unidad; confirma el color real en las fotografías del equipo publicado.</p>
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
          <span>La condición, batería, capacidad, accesorios, fotografías y disponibilidad se detallan individualmente en cada unidad.</span>
        </div>
      </section>

      <section className="model-page-content model-page-soft" id="versiones-modelo">
        <span className="section-eyebrow">04 — LA FAMILIA {generation.id}</span>
        <h2>Explora otras versiones.</h2>
        <p>La familia puede incluir distintas dimensiones y configuraciones. Revisa la versión específica antes de consultar una unidad.</p>
        <div className="model-page-variants">
          {variants.map((item) => (
            <Link href={"/iphone/" + item.toLowerCase().replace("iphone " + generation.id, "").trim().replace(/\s+/g, "-").replace(/^$/, "normal").replace(/^/, "iphone-" + generation.id + "-")} key={item}>
              {item} <ChevronRight size={13} />
            </Link>
          ))}
        </div>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary">Consultar {variant} <ArrowUpRight size={15} /></a>
      </section>

      <section className="model-page-buy">
        <span className="section-eyebrow">IPHONE SANTA MARTA</span>
        <h2>¿Buscas este modelo?</h2>
        <p>Pregúntanos por las unidades reales disponibles. Te compartiremos sus fotografías, estado, batería y precio.</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary">Hablar por WhatsApp <MessageCircle size={15} /></a>
      </section>

      <footer className="model-page-footer">
        <Link href="/" className="store-brand"><span className="brand-symbol">i.</span><span>IPHONE <strong>SANTA MARTA</strong></span></Link>
        <span>Fotos de referencia por modelo. Las imágenes de cada unidad estarán en su ficha individual.</span>
      </footer>
    </main>
  );
}

function ArrowDownIcon() {
  return <ArrowRight size={15} />;
}
