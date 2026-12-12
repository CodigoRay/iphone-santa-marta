"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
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
          <div className="stage-label stage-label-top"><span /> MODELO DE REFERENCIA <b>0{Number(selected) - 14}</b></div>
          <button className="stage-product-photo" type="button" onClick={() => setIsExpanded(true)} aria-label={"Ampliar fotografía del " + displayModel}>
            <span className="product-image-panel">
              <img className="product-photo" src={generation.image} alt={generation.imageAlt} fetchPriority="high" />
              <span className="photo-caption">VISTA FRONTAL + POSTERIOR</span>
            </span>
          </button>
          <button className="stage-rotate-hint" type="button" onClick={() => setIsExpanded(true)}><Sparkles size={14} /> TOCA PARA VER EN DETALLE <span>·</span> AMPLIAR</button>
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
            <p>Explora los modelos Pro y Pro Max. Descubre sus acabados y observa el diseño real de cada generación antes de elegir tu próximo iPhone.</p>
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
            <button className="button button-outline" type="button" onClick={() => setIsExpanded(true)}>VER FOTOGRAFÍA AMPLIADA <ArrowUpRight size={16} /></button>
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
      </footer>

      {isExpanded && (
        <div className="model-modal" role="dialog" aria-modal="true" aria-label={"Fotografía del " + displayModel}>
          <button className="modal-backdrop" aria-label="Cerrar fotografía" onClick={() => setIsExpanded(false)} />
          <div className="modal-panel">
            <div className="modal-topline"><span>IPHONE SANTA MARTA <i>/ {displayModel.toUpperCase()}</i></span><button type="button" onClick={() => setIsExpanded(false)} aria-label="Cerrar"><X size={20} /></button></div>
            <div className="photo-modal-main">
              <div className="modal-photo-stage">
                <img src={generation.image} alt={generation.imageAlt} />
              </div>
              <div className="modal-details">
                <span className="showcase-overline">GENERACIÓN {generation.id} · {family.toUpperCase()}</span>
                <h2>{displayModel}</h2>
                <p>{generation.tagline}</p>
                <div className="modal-fact"><span>ACABADO DE REFERENCIA</span><b>{generation.finish}</b></div>
                <div className="modal-fact"><span>GENERACIÓN</span><b>{generation.year}</b></div>
                <div className="modal-fact"><span>UNIDADES REALES</span><b>Consultar disponibilidad</b></div>
                <a href={contactHref} target="_blank" rel="noreferrer" className="button button-primary">CONSULTAR ESTE MODELO <ArrowUpRight size={16} /></a>
                <small className="modal-disclaimer">Fotografía de referencia del modelo. Las fotos y videos de la unidad específica a la venta se mostrarán en su publicación individual.</small>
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
