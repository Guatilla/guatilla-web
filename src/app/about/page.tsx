import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { getRequestLocale } from "@/i18n/server";
import { ABOUT_COPY } from "./copy";

const CREAM = "var(--brand-cream)";
const LINEN = "var(--brand-linen)";
const INK = "var(--brand-navy)";
const AQUA = "var(--brand-aqua)";
const TEAL = "var(--brand-teal)";
const GOLD = "var(--brand-gold)";

const F_BITTER = "var(--font-bitter), Georgia, serif";
const F_KARLA = "var(--font-karla), system-ui, sans-serif";
const F_MONO = "var(--font-space-mono), ui-monospace, monospace";

const CONSTRUCTION_PHOTOS = [
  { src: "/assets/historia/sol-de-perija-estructura.webp", width: 1013, height: 1350 },
  { src: "/assets/historia/sol-de-perija-listones.webp", width: 1014, height: 1350 },
  { src: "/assets/historia/sol-de-perija-terminado.webp", width: 956, height: 960 },
] as const;

const PACKAGING_TEXTURES = [
  {
    reference: { src: "/assets/historia/colcha-retazos-ilustracion-ia.webp", width: 1320, height: 880 },
    bag: { src: "/assets/monserrate-202601-en-grano-250g.webp", width: 578, height: 765 },
  },
  {
    reference: { src: "/assets/historia/sombrero-vueltiao-referencia.webp", width: 421, height: 565 },
    bag: { src: "/assets/monserrate-202601-molido-250g.webp", width: 646, height: 850 },
  },
] as const;

const TEXTURE_SOURCES = [
  "https://artesaniasdecolombia.com.co/PortalAC/Movil/Publicacion.jsf?contenidoId=183",
  "https://www.mincultura.gov.co/direcciones/patrimonio-y-memoria/Documents/16-la-musica-vallenata-tradicional-del-caribe-colombiano-PES.pdf#page=55",
  "https://ich.unesco.org/en/Decisions/18.COM/7.a.3",
] as const;

export async function generateMetadata() {
  const copy = ABOUT_COPY[await getRequestLocale()];
  return { title: copy.metaTitle, description: copy.metaDescription };
}

const CSS = `
.om { background:${CREAM}; color:${INK}; font-family:${F_KARLA}; }
.om a { color:${INK}; transition:color .16s ease, background-color .16s ease; }
.om *:focus-visible { outline:2px solid ${INK}; outline-offset:2px; }

/* content column — aligned with navbar / footer / sections */
.om-section { padding-top:clamp(44px,5vw,72px); }

.om-q2 { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2px; }
@media (max-width:640px){ .om-q2 { grid-template-columns:1fr; } }

.om-eyebrow { font-family:${F_MONO}; font-weight:700; font-size:10.5px; letter-spacing:.16em; text-transform:uppercase; }

/* ── HERO ─────────────────────────────────────────── */
.om-hero { background:${INK}; border-bottom:2px solid ${AQUA}; overflow:hidden; }
.om-hero-inner { max-width:1440px; margin:0 auto; padding-left:20px; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); align-items:stretch; }
@media (min-width:640px){ .om-hero-inner { padding-left:32px; } }
@media (min-width:1024px){ .om-hero-inner { padding-left:96px; } }
.om-hero-copy { padding:clamp(40px,5vw,84px) clamp(28px,4vw,56px) clamp(40px,5vw,84px) 0; display:flex; flex-direction:column; justify-content:center; gap:22px; }
.om-hero-copy .om-eyebrow { color:${AQUA}; }
.om-hero-h1 { margin:0; font-family:${F_BITTER}; font-weight:800; font-size:clamp(30px,4.6vw,62px); line-height:1; letter-spacing:-.035em; color:${CREAM}; text-wrap:balance; }
.om-hero-h1 em { font-style:italic; }
.om-hero-lead { margin:0; max-width:44ch; font-family:${F_KARLA}; font-size:16.5px; line-height:1.7; color:${CREAM}; }
.om-hero-photo { position:relative; min-height:clamp(320px,42vw,560px); background:${INK}; border-left:2px solid ${AQUA}; }
@media (max-width:820px){
  .om-hero-inner { grid-template-columns:1fr; padding-left:0; }
  .om-hero-copy { padding:clamp(32px,7vw,44px) 20px; }
  .om-hero-photo { border-left:0; border-top:2px solid ${AQUA}; min-height:clamp(280px,92vw,430px); }
}

.om-h2 { margin:18px 0 0; font-family:${F_BITTER}; font-weight:800; font-size:clamp(34px,5.2vw,66px); line-height:.98; letter-spacing:-.04em; color:${INK}; max-width:20ch; text-wrap:balance; }
.om-prose { margin-top:26px; background:${INK}; border:2px solid ${INK}; }
.om-prose-cell { box-sizing:border-box; padding:clamp(24px,2.8vw,36px); }
.om-prose-cell p { margin:14px 0 0; font-family:${F_KARLA}; font-size:16px; line-height:1.7; color:${INK}; }

.om-quote { margin-top:clamp(44px,5vw,72px); background:${INK}; border-top:2px solid ${INK}; border-bottom:2px solid ${INK}; }
.om-quote-inner { padding:clamp(40px,4.8vw,72px) 0; display:flex; gap:clamp(16px,2.4vw,30px); align-items:stretch; }
.om-quote-inner i { flex:none; width:8px; background:${AQUA}; }
.om-story-body { margin:18px 0 0; max-width:60ch; font-size:16.5px; line-height:1.7; }
.om-media-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2px; margin-top:24px; background:${INK}; border:2px solid ${INK}; }
.om-archive-grid { max-width:1060px; }
.om-figure { display:flex; flex-direction:column; margin:0; min-width:0; background:${LINEN}; }
.om-figure img { display:block; width:100%; height:auto; aspect-ratio:4 / 5; object-fit:cover; }
.om-figure figcaption { padding:10px clamp(8px,2vw,16px); font-size:.91rem; line-height:1.35; color:${INK}; }
.om-archive-grid .om-figure:last-child img { object-fit:contain; background:${INK}; }
@media (min-width:641px){ .om-archive-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }
@media (max-width:640px){
  .om-archive-grid .om-figure:last-child { grid-column:1 / -1; }
  .om-archive-grid .om-figure:last-child img { aspect-ratio:1 / 1; }
}
.om-texture { margin-top:clamp(30px,4.4vw,54px); }
.om-texture h3 { margin:0; font-family:${F_BITTER}; font-size:clamp(22px,2.8vw,34px); line-height:1.15; text-wrap:balance; }
.om-texture p { margin:12px 0 0; }
.om-texture-grid { grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); max-width:900px; }
.om-texture-grid .om-figure img { object-fit:contain; aspect-ratio:4 / 3; }
.om-texture-grid .om-figure:last-child img { aspect-ratio:4 / 5; }
.om-texture-sources { margin:16px 0 0; padding:0; display:flex; flex-wrap:wrap; gap:6px 18px; list-style:none; font-size:.875rem; }
.om-texture-sources a { text-decoration:underline; text-underline-offset:.2em; }
@media (max-width:580px){ .om-texture-grid { grid-template-columns:minmax(0,1fr); } }
.om-window h2 { margin:0; font-family:${F_BITTER}; font-size:clamp(27px,4vw,52px); line-height:1.1; color:${CREAM}; text-wrap:balance; }
.om-window p { margin:16px 0 0; max-width:58ch; font:normal 400 clamp(1rem,2vw,1.18rem)/1.65 ${F_KARLA}; color:${CREAM}; }
.om-name { background:${LINEN}; }
.om-name h2 { margin:0; font-size:clamp(28px,3.7vw,48px); }
.om-name p { max-width:62ch; }

.om-resp { display:flex; flex-wrap:wrap; gap:2px; background:${INK}; border:2px solid ${INK}; }
.om-resp-lead { flex:1 1 100%; box-sizing:border-box; background:${TEAL}; padding:clamp(26px,3vw,42px) clamp(22px,3vw,38px); }
.om-resp-lead .om-eyebrow { color:${CREAM}; }
.om-resp-lead p { margin:16px 0 0; max-width:62ch; font-family:${F_BITTER}; font-weight:800; font-style:italic; font-size:clamp(19px,2.2vw,26px); line-height:1.35; letter-spacing:-.015em; color:${CREAM}; text-wrap:pretty; }
.om-resp-grid { flex:1 1 100%; border-top:2px solid ${INK}; }
.om-resp-cell { box-sizing:border-box; padding:26px 24px; }
.om-resp-cell b { display:block; font-family:${F_BITTER}; font-weight:800; font-size:21px; line-height:1.15; color:${INK}; }
.om-resp-cell p { margin:9px 0 0; font-family:${F_KARLA}; font-size:15px; line-height:1.6; color:${INK}; }

/* ── CTA ──────────────────────────────────────────── */
.om-cta { margin-top:clamp(44px,5vw,72px); background:${GOLD}; border-top:2px solid ${INK}; }
.om-cta-inner { padding:clamp(36px,4.2vw,60px) 0; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:22px 40px; }
.om-cta-text { flex:1 1 420px; min-width:0; }
.om-cta-text h2 { margin:0; font-family:${F_BITTER}; font-weight:800; font-size:clamp(26px,3.4vw,44px); line-height:1.05; letter-spacing:-.03em; color:${INK}; text-wrap:balance; }
.om-cta-text p { margin:14px 0 0; max-width:48ch; font-family:${F_KARLA}; font-size:16.5px; line-height:1.65; color:${INK}; }
.om-cta-btns { display:flex; flex-wrap:wrap; gap:2px; background:${INK}; border:2px solid ${INK}; }
.om-cta-btns a { padding:19px 30px; font-family:${F_MONO}; font-weight:700; font-size:11.5px; letter-spacing:.12em; text-transform:uppercase; text-decoration:none; }
.om-cta-btns a.dark { background:${INK}; color:${CREAM}; }
.om-cta-btns a.dark:hover { color:${CREAM}; }
.om-cta-btns a.light { background:${CREAM}; color:${INK}; }
.om-cta-btns a.light:hover { color:${INK}; }
@media (max-width:460px){ .om-cta-btns { align-self:stretch; width:100%; } .om-cta-btns a { flex:1 1 100%; text-align:center; } }

@media (prefers-reduced-motion: reduce){ .om * { transition:none !important; } }
`;

export default async function AboutPage() {
  const copy = ABOUT_COPY[await getRequestLocale()];

  return (
    <main className="om">
      <style>{CSS}</style>

      <section id="el-sol" className="om-hero" aria-labelledby="story-title">
        <div className="om-hero-inner">
          <div className="om-hero-copy">
            <p className="om-eyebrow">{copy.heroEyebrow}</p>
            <h1 id="story-title" className="om-hero-h1">El Sol de <em>Perijá</em></h1>
            <p className="om-hero-lead">{copy.heroLead}</p>
          </div>
          <div className="om-hero-photo">
            <Image
              src="/assets/historia/sol-de-perija-mirador.webp"
              alt={copy.heroAlt}
              fill
              preload
              sizes="(max-width: 820px) 100vw, 50vw"
              style={{ objectFit: "contain" }}
            />
          </div>
        </div>
      </section>

      <section id="construccion" className="om-section" aria-labelledby="construction-title">
        <div className="container-page">
          <h2 id="construction-title" className="om-h2">{copy.constructionTitle}</h2>
          <p className="om-story-body">{copy.constructionBody}</p>
          <div className="om-media-grid om-archive-grid">
            {CONSTRUCTION_PHOTOS.map((photo, index) => (
              <figure key={photo.src} className="om-figure">
                <Image
                  {...photo}
                  alt=""
                  sizes="(max-width: 640px) 46vw, 430px"
                />
                <figcaption>{copy.constructionCaptions[index]}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="noruega" className="om-quote" aria-labelledby="window-title">
        <div className="container-page">
          <div className="om-quote-inner om-window">
            <i aria-hidden="true" />
            <div>
              <h2 id="window-title">{copy.windowTitle}</h2>
              <p>{copy.windowBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="bolsas" className="om-section" aria-labelledby="packaging-title">
        <div className="container-page">
          <h2 id="packaging-title" className="om-h2">{copy.packagingTitle}</h2>
          <p className="om-story-body">{copy.packagingBody}</p>
          {PACKAGING_TEXTURES.map(({ reference, bag }, index) => {
            const texture = copy.textures[index];
            return (
              <article className="om-texture" key={reference.src}>
                <h3>{texture.title}</h3>
                {texture.story.map((paragraph) => <p className="om-story-body" key={paragraph}>{paragraph}</p>)}
                <div className="om-media-grid om-texture-grid">
                  <figure className="om-figure">
                    <Image {...reference} alt="" sizes="(max-width: 580px) 94vw, 540px" />
                    <figcaption>{texture.referenceCaption}</figcaption>
                  </figure>
                  <figure className="om-figure">
                    <Image {...bag} alt="" sizes="(max-width: 580px) 94vw, 350px" />
                    <figcaption>{texture.bagCaption}</figcaption>
                  </figure>
                </div>
              </article>
            );
          })}
          <ul className="om-texture-sources">
            {TEXTURE_SOURCES.map((href, index) => (
              <li key={href}><a href={href}>{copy.textureSources[index]}</a></li>
            ))}
          </ul>
        </div>
      </section>

      <section id="nombre" className="om-section" aria-labelledby="name-title">
        <div className="container-page">
          <div className="om-prose">
            <div className="om-prose-cell om-name">
              <h2 id="name-title" className="om-h2">{copy.nameTitle}</h2>
              <p>{copy.nameBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="om-section">
        <div className="container-page">
          <div className="om-resp">
            <div className="om-resp-lead">
              <p className="om-eyebrow">{copy.responsibility}</p>
              <p>{copy.responsibilityBody}</p>
            </div>
            <div className="om-resp-grid om-q2">
              <div className="om-resp-cell" style={{ background: CREAM }}>
                <b>{copy.openness}</b>
                <p>{copy.opennessBody}</p>
              </div>
              <div className="om-resp-cell" style={{ background: LINEN }}>
                <b>{copy.relations}</b>
                <p>{copy.relationsBody}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="om-cta">
        <div className="container-page">
          <div className="om-cta-inner">
            <div className="om-cta-text">
              <h2>{copy.ctaTitle}</h2>
              <p>{copy.ctaBody}</p>
            </div>
            <div className="om-cta-btns">
              <Link href="/shop" className="dark">
                {copy.coffeeCta} →
              </Link>
              <Link href="/contact" className="light">
                {copy.contactCta} →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
