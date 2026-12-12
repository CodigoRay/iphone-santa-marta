"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight, Check, MessageCircle, ShieldCheck } from "lucide-react";
import type { CSSProperties } from "react";
import type { IPhoneGeneration, IPhoneModelSpec } from "@/lib/catalog";
import { getModelSlug, getWhatsAppUrl } from "@/lib/catalog";

type Props = {
  generation: IPhoneGeneration;
  variant: string;
  model: IPhoneModelSpec;
};

export default function ModelDetail({ generation, variant, model }: Props) {
  const [selectedColor, setSelectedColor] = useState(model.colors[0]);
  const whatsapp = getWhatsAppUrl("Hola, quiero consultar por el " + variant + " en iPhone Santa Marta. ¿Qué unidades tienen disponibles?");
  const variants = generation.variants.filter((item) => item !== variant);
  const imageStyle = {
    "--model-image-filter": selectedColor.imageFilter
  } as CSSProperties & { ["--model-image-filter"]: string };

  const facts = [
    { label: "PANTALLA", value: model.display },
    { label: "FRECUENCIA", value: model.refreshRate },
    { label: "CHIP", value: model.chip },
    { label: "CÁMARAS TRASERAS", value: model.rearCamera },
    { label: "CÁMARA FRONTAL", value: model.frontCamera },
    { label: "MATERIALES", value: model.materials },
    { label: "ALMACENAMIENTO", value: model.storage.join(" · ") },
    { label: "PESO", value: model.weight },
    { label: "DIMENSIONES", value: model.dimensions },
    { label: "RESISTENCIA", value: model.waterResistance }
  ];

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
          <a href="#acabados-modelo">Colores</a>
          <a href="#especificaciones-modelo">Especificaciones</a>
          <a href="#versiones-modelo">Versiones</a>
        </nav>
        <a href={whatsapp} target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={12} /></a>
      </div>

      <section className="model-page-hero" id="descripcion">
        <span className="section-eyebrow">GENERACIÓN {generation.id} · {generation.year} · {model.family.toUpperCase()}</span>
        <h1>{variant}.</h1>
        <p>{model.shortDescription}</p>
        <a href={whatsapp} target="_blank" rel="noreferrer" className="pill-button primary">Consultar este modelo <MessageCircle size={15} /></a>
        <div className="model-page-image" style={imageStyle}>
          <img src={generation.image} alt={generation.imageAlt} />
        </div>
        <div className="model-page-image-caption">
          <span>{generation.imageNote}</span>
          <strong>Color seleccionado: {selectedColor.name}</strong>
        </div>
      </section>

      <section className="model-detail-editorial" id="diseno-modelo">
        <div className="model-detail-editorial-copy">
          <span className="section-eyebrow">01 — DISEÑO</span>
          <h2>Una generación.<br /><em>Sus propios detalles.</em></h2>
          <p>{model.materials}. {model.comparisonNote} Las imágenes de esta página son referencias visuales del modelo; cada unidad real a la venta tendrá su propia galería fotográfica.</p>
          <a href="#acabados-modelo" className="underlined-link">Ver colores <ArrowRight size={15} /></a>
        </div>
        <div className="model-detail-editorial-image" style={imageStyle}>
          <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
        </div>
      </section>

      <section className="model-camera-editorial" id="camara-modelo">
        <div className="model-camera-editorial-image" style={imageStyle}>
          <img src={generation.image} alt={"Vista de referencia del módulo de cámara de " + variant} loading="lazy" />
        </div>
        <div className="model-camera-editorial-copy">
          <span className="section-eyebrow">02 — CÁMARAS</span>
          <h2>Hecho para<br />mirar más de cerca.</h2>
          <p>{model.rearCamera}</p>
          <a href={model.sourceUrl} target="_blank" rel="noreferrer" className="model-page-source">Consultar especificaciones oficiales <ArrowUpRight size={12} /></a>
        </div>
      </section>

      <section className="model-page-content" id="acabados-modelo">
        <span className="section-eyebrow">03 — COLORES DEL {variant.toUpperCase()}</span>
        <h2>Encuentra el tono que te gusta.</h2>
        <p>Selecciona un acabado para actualizar la previsualización del teléfono. El color exacto de una unidad usada o nueva se confirma con sus fotografías reales.</p>

        <div className="model-color-stage" style={imageStyle}>
          <div className="model-color-stage-halo" style={{ backgroundColor: selectedColor.hex }} />
          <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
          <div className="model-color-stage-caption">
            <span>ACABADO SELECCIONADO</span>
            <strong>{selectedColor.name}</strong>
          </div>
        </div>

        <div className="model-detail-colors" role="group" aria-label={"Colores del " + variant}>
          {model.colors.map((item) => (
            <button
              className={selectedColor.name === item.name ? "model-detail-color active" : "model-detail-color"}
              type="button"
              key={item.name}
              onClick={() => setSelectedColor(item)}
              aria-pressed={selectedColor.name === item.name}
              aria-label={"Seleccionar " + item.name}
            >
              <span className="model-detail-color-dot" style={{ backgroundColor: item.hex }} />
              <small>{item.name}</small>
              {selectedColor.name === item.name ? <Check size={13} /> : null}
            </button>
          ))}
        </div>
        <p className="model-color-note">La previsualización utiliza un tratamiento de color sobre la imagen de referencia; no sustituye una fotografía oficial del acabado exacto.</p>
      </section>

      <section className="model-page-specs" id="especificaciones-modelo">
        <div className="model-page-specs-heading">
          <span className="section-eyebrow">04 — DATOS TÉCNICOS</span>
          <h2>Conoce el {variant}.</h2>
          <p>Especificaciones del modelo según la información técnica publicada por Apple.</p>
        </div>
        <div className="model-page-spec-grid">
          {facts.map((fact) => (
            <div className="model-page-spec-item" key={fact.label}>
              <span>{fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
        <a href={model.sourceUrl} target="_blank" rel="noreferrer" className="model-page-source">Fuente oficial de especificaciones <ArrowUpRight size={12} /></a>
      </section>

      <section className="model-page-content model-page-soft" id="versiones-modelo">
        <span className="section-eyebrow">05 — LA FAMILIA {generation.id}</span>
        <h2>Explora otras versiones.</h2>
        <p>Compara las distintas configuraciones de esta generación. Cada versión tiene dimensiones y especificaciones particulares.</p>
        <div className="model-page-variants">
          {variants.map((item) => (
            <Link href={"/iphone/" + getModelSlug(generation.id, item)} key={item}>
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
        <span>Fotografías de referencia por modelo. Cada unidad tendrá imágenes propias.</span>
      </footer>
    </main>
  );
}
