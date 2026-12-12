"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  Move3D,
  RotateCw,
  Sparkles,
  X
} from "lucide-react";
import { conditions, generations, getWhatsAppUrl } from "@/lib/catalog";

type Family = "Pro" | "Pro Max";

function SketchfabViewer({ modelId, title, className, loading = "lazy" }: {
  modelId: string;
  title: string;
  className: string;
  loading?: "eager" | "lazy";
}) {
  const src = "https://sketchfab.com/models/" + modelId + "/embed?autostart=1&autospin=0.18&transparent=1&preload=1&ui_infos=0&ui_controls=0&ui_stop=0&ui_hint=0&ui_watermark=0&ui_watermark_link=0&ui_help=0&ui_settings=0&ui_inspector=0&ui_vr=0&ui_fullscreen=0&ui_annotations=0&ui_theme=dark&ui_color=2997ff";

  return (
    <iframe
      className={className}
      src={src}
      title={title + " · modelo 3D interactivo"}
      loading={loading}
      allow="autoplay; fullscreen; xr-spatial-tracking"
      allowFullScreen
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

export default function Showroom() {
  const [selected, setSelected] = useState("17");
  const [family, setFamily] = useState<Family>("Pro");
  const [isExpanded, setIsExpanded] = useState(false);
  const [selectedCondition, setSelectedCondition] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const generation = generations.find((item) => item.id === selected) ?? generations[2];
  const displayModel = generation.model.replace("Pro", family === "Pro Max" ? "Pro Max" : "Pro");
  const activeCondition = conditions.find((item) => item.title === selectedCondition);
  const activeModelId = family === "Pro Max" ? generation.sketchfabProMaxId : generation.sketchfabId;
  const activeModelCreator = family === "Pro Max" ? generation.modelMaxCreator : generation.modelCreator;
  const activeModelUrl = family === "Pro Max" ? generation.modelMaxUrl : generation.modelUrl;
  const activeModelNotice = family === "Pro Max" ? generation.modelMaxNotice : generation.modelNotice;
  const contactHref = getWhatsAppUrl("Hola, estoy explorando iPhone Santa Marta y quiero conocer las unidades disponibles de " + displayModel + ".");
  const conditionHref = getWhatsAppUrl("Hola, quiero consultar iPhones en condición: " + (selectedCondition ?? "") + ". ¿Qué unidades tienen disponibles?");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.12, smoothWheel: true, syncTouch: false });
    lenis.on("scroll", () => ScrollTrigger.update());

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const context = gsap.context(() => {
      gsap.fromTo(".hero-copy > *", { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: "power3.out", delay: 0.15
      });
      gsap.fromTo(".stage-frame", { y: 36, opacity: 0, scale: 0.97 }, {
        y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out", delay: 0.28
      });
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(element, { y: 32, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.85, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 84%", once: true }
        });
      });
    }, heroRef);

    return () => {
      context.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!isExpanded && !selectedCondition) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsExpanded(false);
        setSelectedCondition(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isExpanded, selectedCondition]);

  return (
    <main ref={heroRef} className="site-shell">
      <div className="ambient-grain" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#inicio" aria-label="iPhone Santa Marta, inicio">
          <span className="brand-mark">i</span>
          <span className="brand-word">IPHONE <i>SANTA MARTA</i></span>
        </a>
        <nav className={mobileMenu ? "main-nav is-open" : "main-nav"} aria-label="Navegación principal">
          <a className="active" href="#inicio" onClick={() => setMobileMenu(false)}>SHOWROOM</a>
          <a href="#coleccion" onClick={() => setMobileMenu(false)}>COLECCIÓN</a>
          <a href="#disponibles" onClick={() => setMobileMenu(false)}>DISPONIBLES</a>
          <a href="#contacto" onClick={() => setMobileMenu(false)}>CONTACTO</a>
        </nav>
        <a className="top-contact" href={contactHref} target="_blank" rel="noreferrer">
          <MessageCircle size={16} /> <span>WhatsApp</span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMobileMenu((value) => !value)} aria-label="Abrir menú">
          {mobileMenu ? <X size={21} /> : <Menu size={21} />}
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> SHOWROOM INTERACTIVO <span className="eyebrow-city">· COLOMBIA</span></div>
          <h1>No lo mires.<br /><span>Explóralo.</span></h1>
          <p className="hero-description">Descubre cada generación Pro en una experiencia hecha para tocar.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#coleccion">EXPLORAR MODELOS <ArrowRight size={17} /></a>
            <span className="hero-micro">DISEÑO · TECNOLOGÍA · EXPERIENCIA</span>
          </div>
          <div className="scroll-cue"><span className="scroll-mouse"><i /></span><span>Desliza para descubrir</span><ArrowDown size={15} /></div>
        </div>

        <div className="stage-frame">
          <div className="stage-spotlight" />
          <div className="stage-ring stage-ring-one" />
          <div className="stage-ring stage-ring-two" />
          <div className="stage-platform"><span /></div>
          <div className="stage-label stage-label-top"><span /> IPHONE EN 3D · VISTA 360° <b>0{Number(selected) - 14}</b></div>
          <div className="stage-model-viewer">
            {!isExpanded && <SketchfabViewer modelId={activeModelId} title={displayModel} className="sketchfab-viewer" loading="eager" />}
            <div className="viewer-instruction"><RotateCw size={14} /> ARRASTRA EL IPHONE PARA GIRARLO</div>
            <button className="viewer-expand-button" type="button" onClick={() => setIsExpanded(true)}>
              <Move3D size={14} /> AMPLIAR EXPERIENCIA 3D <ArrowUpRight size={13} />
            </button>
          </div>
          <div className="stage-side-mark"><span className="side-mark-active" /><i /><i /><i /></div>
        </div>

        <div className="hero-bottom">
          <div className="hero-model-title">
            <span>GENERACIÓN SELECCIONADA</span>
            <strong>{displayModel}</strong>
            <small>{generation.finish} · {generation.year}</small>
          </div>
          <div className="family-switch" role="group" aria-label="Seleccionar versión">
            <button className={family === "Pro" ? "selected" : ""} onClick={() => setFamily("Pro")} type="button">PRO</button>
            <button className={family === "Pro Max" ? "selected" : ""} onClick={() => setFamily("Pro Max")} type="button">PRO MAX</button>
          </div>
          <div className="generation-selector" aria-label="Elegir generación">
            {generations.map((item) => (
              <button
                className={selected === item.id ? "generation-card selected" : "generation-card"}
                key={item.id}
                type="button"
                onClick={() => setSelected(item.id)}
                aria-pressed={selected === item.id}
              >
                <span className="generation-mini-photo"><img src={item.image} alt="" loading="lazy" /></span>
                <span className="generation-card-copy"><small>iPhone</small><strong>{item.id} Pro</strong></span>
                <span className="generation-arrow"><ArrowUpRight size={15} /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="manifesto-section" id="coleccion">
        <div className="section-kicker reveal"><span>01</span> / LA COLECCIÓN</div>
        <div className="manifesto-grid">
          <div className="reveal">
            <h2>Una generación.<br /><em>Mil formas</em> de sentirla.</h2>
          </div>
          <div className="manifesto-side reveal">
            <p>Explora los modelos Pro y Pro Max. Gíralos, acércate y descubre cada detalle antes de elegir tu próximo iPhone.</p>
            <a className="text-link" href="#disponibles">DESCUBRIR UNIDADES <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="generation-showcase reveal">
          <div className="showcase-visual">
            <div className="showcase-orbit" />
            <div className="showcase-glow" />
            <button className="showcase-photo-button" type="button" onClick={() => setIsExpanded(true)} aria-label={"Ampliar " + displayModel}>
              <img src={generation.image} alt={generation.imageAlt} loading="lazy" />
            </button>
            <span className="showcase-coordinate">IPHONE SANTA MARTA · COLOMBIA</span>
            <span className="showcase-number">0{Number(selected) - 14}</span>
          </div>
          <div className="showcase-copy">
            <span className="showcase-overline">LA EXPERIENCIA PRO · {generation.year}</span>
            <h3>{displayModel}</h3>
            <p>{generation.tagline}</p>
            <p className="showcase-note">{generation.note}</p>
            <div className="showcase-details">
              <div><small>ACABADO</small><b>{generation.finish}</b></div>
              <div><small>FORMATO</small><b>{family}</b></div>
            </div>
            <button className="button button-outline" type="button" onClick={() => setIsExpanded(true)}>EXPLORAR EN 3D <Move3D size={16} /></button>
          </div>
        </div>
      </section>

      <section className="condition-section" id="disponibles">
        <div className="section-kicker reveal"><span>02</span> / ENCUENTRA TU UNIDAD</div>
        <div className="condition-heading reveal">
          <h2>Tu próximo iPhone,<br /><em>a tu manera.</em></h2>
          <p>Una buena elección empieza con información clara. Selecciona cómo prefieres recibir tu próximo equipo.</p>
        </div>
        <div className="condition-grid">
          {conditions.map((condition, index) => (
            <button
              className="condition-card reveal"
              key={condition.title}
              type="button"
              onClick={() => setSelectedCondition(condition.title)}
              aria-label={"Explorar iPhones " + condition.title}
            >
              <span className="condition-index">0{index + 1}</span>
              <span className="condition-symbol"><span>{index === 0 ? "N" : index === 1 ? "↗" : index === 2 ? "↻" : "◈"}</span></span>
              <strong>{condition.title}</strong>
              <span className="condition-description">{condition.description}</span>
              <span className="condition-status"><i /> EXPLORAR OPCIÓN <ArrowUpRight size={12} /></span>
            </button>
          ))}
        </div>
        <div className="inventory-note reveal">
          <div className="inventory-note-icon"><Sparkles size={19} /></div>
          <div><b>Estamos preparando la selección.</b><p>Pronto encontrarás aquí fotografías, videos y detalles de cada unidad real.</p></div>
          <a href={contactHref} target="_blank" rel="noreferrer" className="text-link">CONSULTAR <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="contact-light" />
        <div className="section-kicker reveal"><span>03</span> / IPHONE SANTA MARTA</div>
        <div className="contact-content reveal">
          <span className="contact-overline">TU PRÓXIMO CAPÍTULO COMIENZA AQUÍ</span>
          <h2>Hay un iPhone<br /><em>esperándote.</em></h2>
          <p>Cuéntanos qué modelo buscas. Te ayudaremos a encontrar la unidad ideal.</p>
          <a href={contactHref} target="_blank" rel="noreferrer" className="button button-primary"><MessageCircle size={17} /> HABLAR POR WHATSAPP <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark">i</span><span className="brand-word">IPHONE <i>SANTA MARTA</i></span></a>
        <span>TECNOLOGÍA PARA DESCUBRIR.</span>
        <span>IPHONE SANTA MARTA · SANTA MARTA, COLOMBIA</span>
        <details className="model-credits">
          <summary>CRÉDITOS 3D</summary>
          <div className="model-credits-panel">
            <p>Modelos 3D de terceros publicados en Sketchfab bajo Creative Commons Attribution. Los modelos son recreaciones independientes, no archivos oficiales de Apple.</p>
            {generations.map((item) => (
              <div className="model-credit-row" key={item.id}>
                <span>{item.model}</span>
                <a href={item.modelUrl} target="_blank" rel="noreferrer">{item.modelCreator} · Pro</a>
                <a href={item.modelMaxUrl} target="_blank" rel="noreferrer">{item.modelMaxCreator} · Pro Max</a>
              </div>
            ))}
            <a className="model-license-link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">Consultar licencia Creative Commons Attribution 4.0</a>
          </div>
        </details>
      </footer>

      {isExpanded && (
        <div className="model-modal" role="dialog" aria-modal="true" aria-label={"Explorar " + displayModel + " en 3D"}>
          <button className="modal-backdrop" aria-label="Cerrar vista 3D" onClick={() => setIsExpanded(false)} />
          <div className="modal-panel">
            <div className="modal-topline"><span>IPHONE SANTA MARTA <i>/ EXPLORACIÓN 3D · 360°</i></span><button type="button" onClick={() => setIsExpanded(false)} aria-label="Cerrar"><X size={20} /></button></div>
            <div className="photo-modal-main">
              <div className="modal-photo-stage">
                <SketchfabViewer modelId={generation.sketchfabId} title={displayModel} className="sketchfab-viewer sketchfab-viewer-large" loading="eager" />
                <span className="modal-drag-hint"><RotateCw size={14} /> ARRASTRA PARA GIRAR · ACERCA PARA VER DETALLES</span>
              </div>
              <div className="modal-details">
                <span className="showcase-overline">GENERACIÓN {generation.id} · {family.toUpperCase()}</span>
                <h2>{displayModel}</h2>
                <p>{generation.tagline}</p>
                <div className="modal-fact"><span>ACABADO DE REFERENCIA</span><b>{generation.finish}</b></div>
                <div className="modal-fact"><span>GENERACIÓN</span><b>{generation.year}</b></div>
                <div className="modal-fact"><span>MODELO 3D</span><b>{activeModelCreator} · CC Attribution</b></div>
                <a href={generation.modelUrl} target="_blank" rel="noreferrer" className="model-source-link">VER AUTOR Y LICENCIA EN SKETCHFAB <ArrowUpRight size={13} /></a>
                <a href={contactHref} target="_blank" rel="noreferrer" className="button button-primary">CONSULTAR ESTE MODELO <ArrowUpRight size={16} /></a>
                <small className="modal-disclaimer">{activeModelNotice} Es una visualización ilustrativa, no una fotografía de una unidad a la venta. La geometría corresponde a la versión seleccionada; los colores y especificaciones de la unidad real se confirmarán en su ficha.</small>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeCondition && (
        <div className="model-modal condition-modal" role="dialog" aria-modal="true" aria-label={"Categoría " + activeCondition.title}>
          <button className="modal-backdrop" aria-label="Cerrar categoría" onClick={() => setSelectedCondition(null)} />
          <div className="condition-modal-panel">
            <div className="modal-topline"><span>IPHONE SANTA MARTA <i>/ CONDICIÓN DEL EQUIPO</i></span><button type="button" onClick={() => setSelectedCondition(null)} aria-label="Cerrar"><X size={20} /></button></div>
            <div className="condition-modal-content">
              <span className="showcase-overline">ELIGE CON TRANQUILIDAD</span>
              <h2>{activeCondition.title}</h2>
              <p>{activeCondition.detail}</p>
              <div className="condition-modal-info">
                <Sparkles size={19} />
                <div><b>Consulta las unidades disponibles</b><span>El catálogo de esta categoría se está preparando. Escríbenos y te confirmaremos los equipos reales, su estado y sus fotografías.</span></div>
              </div>
              <a href={conditionHref} target="_blank" rel="noreferrer" className="button button-primary"><MessageCircle size={17} /> PREGUNTAR POR {activeCondition.title.toUpperCase()} <ArrowUpRight size={16} /></a>
              <button className="condition-modal-back" type="button" onClick={() => setSelectedCondition(null)}>VOLVER A LAS CATEGORÍAS</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
