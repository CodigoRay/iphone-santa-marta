"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";
import {
  conditions,
  generations,
  getModelSlug,
  getWhatsAppUrl,
  inventory,
  iphoneModels
} from "@/lib/catalog";

const WHATSAPP_BASE_MESSAGE = "Hola, estoy visitando iPhone Santa Marta y quiero conocer los modelos disponibles.";

function formatPrice(value?: number) {
  if (typeof value !== "number") return "Consultar";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(value);
}

export default function Showroom() {
  const [selectedGeneration, setSelectedGeneration] = useState("18");
  const [selectedVariant, setSelectedVariant] = useState("iPhone 18 Pro");
  const [selectedColor, setSelectedColor] = useState("Borgoña");
  const [selectedCondition, setSelectedCondition] = useState("Todas");
  const [compareA, setCompareA] = useState("iphone-15-pro");
  const [compareB, setCompareB] = useState("iphone-18-pro-max");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const generation = generations.find((item) => item.id === selectedGeneration) ?? generations[3];
  const generationIndex = generations.findIndex((item) => item.id === selectedGeneration);
  const selectedModel = iphoneModels.find((item) => item.name === selectedVariant) ?? iphoneModels.find((item) => item.generation === selectedGeneration);
  const modelColors = selectedModel?.colors ?? generation.colors;
  const color = modelColors.find((item) => item.name === selectedColor) ?? modelColors[0];
  const phoneImageStyle = { "--phone-image-filter": color?.imageFilter ?? "none" } as CSSProperties & { ["--phone-image-filter"]: string };
  const compareLeft = iphoneModels.find((item) => item.slug === compareA) ?? iphoneModels[2];
  const compareRight = iphoneModels.find((item) => item.slug === compareB) ?? iphoneModels[iphoneModels.length - 1];

  const filteredInventory = useMemo(() => inventory.filter((unit) => {
    return selectedCondition === "Todas" || unit.condition === selectedCondition;
  }), [selectedCondition]);

  const whatsappUrl = getWhatsAppUrl(WHATSAPP_BASE_MESSAGE);
  const modelWhatsappUrl = getWhatsAppUrl("Hola, quiero consultar por el " + selectedVariant + " en iPhone Santa Marta.");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.82,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true
            }
          }
        );
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.to(element, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7
          }
        });
      });
    });

    return () => context.revert();
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  function chooseGeneration(id: string) {
    const next = generations.find((item) => item.id === id);
    if (!next) return;
    setSelectedGeneration(id);
    const defaultVariant = next.variants.find((variant) => variant.endsWith(" Pro")) ?? next.variants[0];
    setSelectedVariant(defaultVariant);
    const nextModel = iphoneModels.find((item) => item.name === defaultVariant);
    setSelectedColor(nextModel?.colors[0]?.name ?? next.colors[0]?.name ?? "");
  }

  function chooseVariant(variant: string) {
    setSelectedVariant(variant);
    const nextModel = iphoneModels.find((item) => item.name === variant);
    setSelectedColor(nextModel?.colors[0]?.name ?? "");
  }

  function chooseCondition(title: string) {
    setSelectedCondition(title);
    document.getElementById("inventario")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="apple-store">
      <div className="announcement-bar">
        <span>iPhone Santa Marta</span>
        <span>Una experiencia para descubrir tu próximo iPhone.</span>
        <a href={whatsappUrl} target="_blank" rel="noreferrer">Atención por WhatsApp <ArrowUpRight size={12} /></a>
      </div>

      <header className="store-nav">
        <Link href="#inicio" className="store-brand" aria-label="iPhone Santa Marta, inicio">
          <span className="brand-symbol">i.</span>
          <span>IPHONE <strong>SANTA MARTA</strong></span>
        </Link>

        <nav className={mobileMenuOpen ? "store-links is-open" : "store-links"} aria-label="Navegación principal">
          <a href="#inicio" onClick={() => setMobileMenuOpen(false)}>Inicio</a>
          <a href="#modelos" onClick={() => setMobileMenuOpen(false)}>iPhone</a>
          <a href="#coleccion" onClick={() => setMobileMenuOpen(false)}>Colección</a>
          <a href="#inventario" onClick={() => setMobileMenuOpen(false)}>Disponibles</a>
          <a href="#comparar" onClick={() => setMobileMenuOpen(false)}>Comparar</a>
        </nav>

        <a className="nav-buy" href={whatsappUrl} target="_blank" rel="noreferrer">
          Consultar <ArrowUpRight size={14} />
        </a>
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((value) => !value)} aria-label="Abrir menú" type="button">
          {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <div className="product-subnav">
        <div className="product-subnav-inner">
          <span className="subnav-title">iPhone</span>
          <nav aria-label="Secciones iPhone">
            <a href="#modelos">Modelos</a>
            <a href="#diseno">Diseño</a>
            <a href="#colores">Colores</a>
            <a href="#inventario">Unidades</a>
            <a href="#comparar">Comparar</a>
          </nav>
          <a href={modelWhatsappUrl} className="subnav-cta" target="_blank" rel="noreferrer">Consultar <ArrowUpRight size={13} /></a>
        </div>
      </div>

      <section className="intro-hero" id="inicio">
        <div className="intro-copy">
          <span className="eyebrow">IPHONE SANTA MARTA · COLOMBIA</span>
          <h1>iPhone.<br /><span>Tu próxima historia.</span></h1>
          <p>Descubre generaciones, explora acabados y encuentra el equipo que va contigo.</p>
          <div className="intro-actions">
            <a href="#modelos" className="pill-button primary">Explorar modelos <ArrowRight size={16} /></a>
            <a href="#inventario" className="text-button">Ver unidades disponibles <ArrowDown size={15} /></a>
          </div>
        </div>

        <div className="intro-product-wrap">
          <div className="intro-product-glow" />
          <div className="intro-product-image-shell" style={phoneImageStyle}>
            <img src={generation.image} alt={generation.model + " en acabado " + color.name + ", previsualización visual."} className="intro-product-image" />
          </div>
          <div className="intro-product-caption">
            <span>GENERACIÓN {generation.id} · {generation.year}</span>
            <strong>{selectedVariant}</strong>
          </div>
          <div className="intro-index">{String(generationIndex + 1).padStart(2, "0")} <span>/ 04</span></div>
        </div>

        <a href="#modelos" className="hero-scroll-cue"><span /> Desliza para explorar</a>
      </section>

      <section className="generation-rail-section" id="modelos">
        <div className="generation-rail-heading">
          <div>
            <span className="section-eyebrow">EXPLORA LA FAMILIA</span>
            <h2>Encuentra tu generación.</h2>
          </div>
          <span className="rail-counter">0{generations.findIndex((item) => item.id === selectedGeneration) + 1} <i>/ 04</i></span>
        </div>

        <div className="generation-rail" role="tablist" aria-label="Seleccionar generación de iPhone">
          {generations.map((item) => (
            <button
              key={item.id}
              className={selectedGeneration === item.id ? "generation-tab is-active" : "generation-tab"}
              onClick={() => chooseGeneration(item.id)}
              role="tab"
              aria-selected={selectedGeneration === item.id}
              type="button"
            >
              <span className="generation-tab-image">
                <img src={item.image} alt="" loading="lazy" />
              </span>
              <span className="generation-tab-name">{item.model}</span>
              <span className="generation-tab-year">{item.year}</span>
              <span className="generation-tab-line" />
            </button>
          ))}
        </div>

        <div className="generation-selected-panel" data-reveal>
          <div className="generation-selected-copy">
            <span className="section-eyebrow">LA FAMILIA {generation.id}</span>
            <h3>{generation.headline}</h3>
            <p>{generation.intro}</p>
            <div className="variant-list">
              {generation.variants.map((variant) => (
                <Link
                  key={variant}
                  href={"/iphone/" + getModelSlug(generation.id, variant)}
                  className={selectedVariant === variant ? "variant-pill selected" : "variant-pill"}
                  onClick={() => chooseVariant(variant)}
                >
                  {variant === generation.model ? "Normal" : variant.replace(generation.model + " ", "")}
                  <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
            <Link href={"/iphone/" + getModelSlug(generation.id, selectedVariant)} className="underlined-link">
              Explorar {selectedVariant} <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="generation-selected-visual" style={{ "--generation-accent": color?.hex ?? generation.accent, "--phone-image-filter": color?.imageFilter ?? "none" } as CSSProperties & { ["--generation-accent"]: string; ["--phone-image-filter"]: string }}>
            <div className="selected-visual-glow" />
            <img src={generation.image} alt={generation.model + " en acabado " + color.name + ", imagen de referencia."} loading="lazy" />
            <span className="visual-side-label">{generation.imageNote}</span>
          </div>
        </div>
      </section>

      <section className="story-intro" id="coleccion">
        <div className="story-intro-inner" data-reveal>
          <span className="section-eyebrow">UNA EXPERIENCIA IPHONE</span>
          <h2>La diferencia está<br />en los <em>detalles.</em></h2>
          <p>Una mirada más cercana al diseño, los acabados y los elementos que distinguen cada generación.</p>
        </div>
      </section>

      <section className="design-story" id="diseno">
        <div className="design-story-image" data-parallax style={phoneImageStyle}>
          <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
        </div>
        <div className="design-story-copy" data-reveal>
          <span className="section-eyebrow">01 — DISEÑO</span>
          <h2>Una forma<br />de hacer las cosas.</h2>
          <p>Explora el perfil, los materiales y los detalles visuales de cada generación. Las imágenes son referencias del modelo; las fotografías de cada equipo a la venta estarán en su ficha individual.</p>
          <a href="#colores" className="underlined-link">Descubrir acabados <ArrowRight size={15} /></a>
        </div>
      </section>

      <section className="camera-story">
        <div className="camera-story-copy" data-reveal>
          <span className="section-eyebrow">02 — CÁMARAS</span>
          <h2>Acércate<br />a cada detalle.</h2>
          <p>La cámara es una de las señas visuales de cada generación Pro. Observa el diseño de sus módulos y compáralos entre modelos.</p>
          <span className="camera-story-note">Las características técnicas se muestran en la página de cada modelo con su fuente oficial.</span>
        </div>
        <div className="camera-story-visual" data-reveal>
          <div className="camera-detail-image" style={phoneImageStyle}>
            <img src={generation.image} alt={"Detalle visual de " + generation.model} loading="lazy" />
          </div>
          <div className="camera-detail-caption">
            <span>GENERACIÓN {generation.id}</span>
            <span>DETALLE DE DISEÑO</span>
          </div>
        </div>
      </section>

      <section className="color-story" id="colores">
        <div className="color-story-heading" data-reveal>
          <span className="section-eyebrow">03 — ACABADOS</span>
          <h2>Un color que<br /><em>habla de ti.</em></h2>
          <p>Selecciona un acabado de referencia para explorar la paleta de {generation.model} Pro.</p>
        </div>
        <div className="color-stage" style={{ "--selected-color": color?.hex ?? generation.accent, "--phone-image-filter": color?.imageFilter ?? "none" } as CSSProperties & { ["--selected-color"]: string; ["--phone-image-filter"]: string }} data-reveal>
          <div className="color-stage-halo" />
          <div className="color-stage-product">
            <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
          </div>
          <div className="color-stage-label">
            <span>ACABADO SELECCIONADO</span>
            <strong>{color?.name ?? generation.colors[0]?.name}</strong>
          </div>
        </div>
        <div className="color-picker">
          {modelColors.map((item) => (
            <button
              key={item.name}
              type="button"
              className={selectedColor === item.name ? "color-swatch active" : "color-swatch"}
              onClick={() => setSelectedColor(item.name)}
              aria-label={"Seleccionar color " + item.name}
              aria-pressed={selectedColor === item.name}
            >
              <span style={{ backgroundColor: item.hex }} />
              <small>{item.name}</small>
              {selectedColor === item.name ? <Check size={13} /> : null}
            </button>
          ))}
        </div>
        <p className="color-note">Esta es una previsualización de color aplicada a la imagen de referencia. El tono exacto puede variar; confírmalo en las fotografías reales de cada unidad.</p>
      </section>

      <section className="condition-story" id="condiciones">
        <div className="condition-story-heading" data-reveal>
          <span className="section-eyebrow">ELIGE CÓMO LO QUIERES</span>
          <h2>Tu próximo iPhone,<br /><em>a tu manera.</em></h2>
          <p>La condición de cada equipo se explica con transparencia. Selecciona una categoría para consultar las unidades.</p>
        </div>
        <div className="condition-story-grid">
          {conditions.map((condition, index) => (
            <button className="condition-story-card" key={condition.slug} onClick={() => chooseCondition(condition.title)} type="button">
              <span className="condition-card-index">0{index + 1}</span>
              <span className="condition-card-icon">{index === 0 ? <Sparkles size={23} /> : index === 1 ? <ShieldCheck size={23} /> : index === 2 ? <PackageCheck size={23} /> : <Search size={23} />}</span>
              <strong>{condition.title}</strong>
              <span>{condition.description}</span>
              <i>Explorar categoría <ArrowUpRight size={14} /></i>
            </button>
          ))}
        </div>
      </section>

      <section className="inventory-story" id="inventario">
        <div className="inventory-heading" data-reveal>
          <div>
            <span className="section-eyebrow">CATÁLOGO IPHONE SANTA MARTA</span>
            <h2>Encuentra tu unidad.</h2>
            <p>Fotografías y videos de los equipos reales. Cada unidad tiene su propia ficha.</p>
          </div>
          <span className="inventory-count">{filteredInventory.length.toString().padStart(2, "0")} UNIDADES</span>
        </div>

        <div className="inventory-filters" aria-label="Filtrar inventario por condición">
          {["Todas", ...conditions.map((condition) => condition.title)].map((condition) => (
            <button
              type="button"
              key={condition}
              onClick={() => setSelectedCondition(condition)}
              className={selectedCondition === condition ? "inventory-filter active" : "inventory-filter"}
              aria-pressed={selectedCondition === condition}
            >
              {condition}
            </button>
          ))}
        </div>

        {filteredInventory.length > 0 ? (
          <div className="inventory-grid">
            {filteredInventory.map((unit) => (
              <Link href={"/iphone/unidad/" + unit.slug} className="inventory-product" key={unit.id}>
                <div className="inventory-product-image">
                  {unit.photos[0] ? <img src={unit.photos[0]} alt={unit.model + " " + unit.color} loading="lazy" /> : <span>Fotografías próximas</span>}
                  <span className={"stock-status " + unit.status.toLowerCase().replace(/\s+/g, "-")}>{unit.status}</span>
                </div>
                <div className="inventory-product-meta">
                  <span>{unit.condition} · {unit.storage}</span>
                  <strong>{unit.model}</strong>
                  <div><b>{formatPrice(unit.priceCop)}</b><span>{unit.color}</span></div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="inventory-empty" data-reveal>
            <div className="inventory-empty-icon"><Search size={24} /></div>
            <span className="section-eyebrow">ESTAMOS PREPARANDO EL CATÁLOGO</span>
            <h3>{selectedCondition === "Todas" ? "Muy pronto, equipos reales para explorar." : "Estamos preparando esta selección."}</h3>
            <p>Aún no hay unidades publicadas en esta categoría. Escríbenos y te confirmaremos la disponibilidad real.</p>
            <a href={getWhatsAppUrl("Hola, quiero consultar por iPhones " + (selectedCondition === "Todas" ? "disponibles" : "en condición " + selectedCondition) + ".")} target="_blank" rel="noreferrer" className="pill-button primary">
              Consultar por WhatsApp <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </section>

      <section className="compare-story" id="comparar">
        <div className="compare-heading" data-reveal>
          <span className="section-eyebrow">COMPARA MODELOS EXACTOS</span>
          <h2>Dos modelos.<br /><em>Una decisión clara.</em></h2>
          <p>Elige dos versiones concretas y compara sus especificaciones oficiales: pantalla, chip, cámaras, materiales, capacidad y peso.</p>
        </div>
        <div className="compare-selectors">
          <label>
            <span>PRIMER MODELO</span>
            <select value={compareA} onChange={(event) => setCompareA(event.target.value)}>
              {iphoneModels.map((item) => <option value={item.slug} key={item.slug}>{item.name} · {item.year}</option>)}
            </select>
          </label>
          <span className="compare-vs">VS</span>
          <label>
            <span>SEGUNDO MODELO</span>
            <select value={compareB} onChange={(event) => setCompareB(event.target.value)}>
              {iphoneModels.map((item) => <option value={item.slug} key={item.slug}>{item.name} · {item.year}</option>)}
            </select>
          </label>
        </div>

        <div className="compare-table exact-model-compare">
          {[compareLeft, compareRight].map((model, index) => (
            <article className="compare-column exact-model-card" key={model.slug}>
              <div className="compare-model-kicker">
                <span>{model.year} · {model.family.toUpperCase()}</span>
                <span>MODELO {index === 0 ? "01" : "02"}</span>
              </div>
              <h3>{model.name}</h3>
              <p className="compare-model-description">{model.shortDescription}</p>
              <div className="compare-facts">
                <div className="compare-row"><small>PANTALLA</small><strong>{model.display}</strong></div>
                <div className="compare-row"><small>FRECUENCIA</small><strong>{model.refreshRate}</strong></div>
                <div className="compare-row"><small>PROCESADOR</small><strong>{model.chip}</strong></div>
                <div className="compare-row"><small>CÁMARAS TRASERAS</small><strong>{model.rearCamera}</strong></div>
                <div className="compare-row"><small>CÁMARA FRONTAL</small><strong>{model.frontCamera}</strong></div>
                <div className="compare-row"><small>MATERIALES</small><strong>{model.materials}</strong></div>
                <div className="compare-row"><small>CAPACIDADES</small><strong>{model.storage.join(" · ")}</strong></div>
                <div className="compare-row"><small>COLORES DE FÁBRICA</small><strong>{model.colors.map((item) => item.name).join(" · ")}</strong></div>
                <div className="compare-row"><small>PESO</small><strong>{model.weight}</strong></div>
                <div className="compare-row"><small>DIMENSIONES</small><strong>{model.dimensions}</strong></div>
                <div className="compare-row"><small>RESISTENCIA</small><strong>{model.waterResistance}</strong></div>
              </div>
              <p className="compare-model-note">{model.comparisonNote}</p>
              <a href={model.sourceUrl} target="_blank" rel="noreferrer" className="underlined-link">
                Ver especificaciones oficiales <ArrowUpRight size={14} />
              </a>
              <Link href={"/iphone/" + model.slug} className="compare-detail-link">
                Explorar {model.name} <ArrowUpRight size={14} />
              </Link>
            </article>
          ))}
        </div>
        <p className="compare-note">
          Datos técnicos del fabricante. Las capacidades, colores y características pueden variar según el modelo y la región.
          El precio, batería, condición y disponibilidad de venta se muestran únicamente en la ficha de cada unidad real.
        </p>
      </section>

      <section className="final-cta">
        <div className="final-cta-inner" data-reveal>
          <span className="section-eyebrow">IPHONE SANTA MARTA</span>
          <h2>Tu próximo iPhone<br /><em>empieza aquí.</em></h2>
          <p>Cuéntanos qué modelo buscas. Te ayudaremos a consultar las unidades disponibles.</p>
          <a href={whatsappUrl} target="_blank" rel="noreferrer" className="pill-button dark">Hablar por WhatsApp <ArrowUpRight size={16} /></a>
        </div>
        <div className="final-cta-visual" style={phoneImageStyle}>
          <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
        </div>
      </section>

      <footer className="store-footer">
        <div className="footer-main">
          <div>
            <Link href="#inicio" className="store-brand footer-brand"><span className="brand-symbol">i.</span><span>IPHONE <strong>SANTA MARTA</strong></span></Link>
            <p>Una experiencia para descubrir tu próximo iPhone.</p>
          </div>
          <div className="footer-links">
            <div><strong>Explorar</strong><a href="#modelos">Generaciones</a><a href="#coleccion">Diseño</a><a href="#colores">Colores</a></div>
            <div><strong>Comprar</strong><a href="#inventario">Unidades</a><a href="#condiciones">Condiciones</a><a href="#comparar">Comparar</a></div>
            <div><strong>Contacto</strong><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a><span>Santa Marta, Colombia</span></div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© IPHONE SANTA MARTA · SANTA MARTA, COLOMBIA</span>
          <span>Fotos de referencia por modelo. Cada unidad tendrá imágenes propias.</span>
        </div>
      </footer>
    </main>
  );
}
