import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { getRequestLocale } from "@/i18n/server";
import coffeeOfColombiaMark from "./cafe-de-colombia-positive.png";

const SEASONAL_COPY = {
  no: {
    imageAlt: "Sesongens kaffe fra Serranía del Perijá",
    eyebrow: "Sesongens kaffepartier · Etter 20. desember",
    headingBefore: "Høsten er tilbake i",
    lead: "De kommende kaffepartiene fra Perijá er vasket. Vi gir beskjed når de blir tilgjengelige.",
    shopCta: "Smak sesongen",
    traceability: "Fra jorda i Agustín Codazzi i Colombia til posen din – sporbar hele veien",
    originCta: "Utforsk opprinnelsen",
    coffeeOfColombia: "Kaffe fra Colombia",
    coffeeOfColombiaAlt: "Offisiell Café de Colombia-logo med ®*",
  },
  en: {
    imageAlt: "This season's coffee from Serranía del Perijá",
    eyebrow: "Seasonal lots · After 20 December",
    headingBefore: "The harvest is back in",
    lead: "The upcoming lots from Perijá are washed-process coffees. We’ll announce when they’re available.",
    shopCta: "Taste the season",
    traceability: "From the land of Agustín Codazzi, Colombia, to your bag — traceable every step of the way",
    originCta: "Explore the origin",
    coffeeOfColombia: "Coffee from Colombia",
    coffeeOfColombiaAlt: "Official Café de Colombia logo with ®*",
    benefits: [
      {
        n: "✓",
        bg: "#C84F2F",
        fg: "#FFFFFF",
        title: "Registered with the Norwegian Food Safety Authority",
        body: "Importer and first recipient of food products in Norway.",
      },
      {
        n: "✓",
        bg: "#E0A51E",
        fg: "#0E2951",
        title: "100% traceability · GS1",
        body: "Documented lot by lot, from the tree to the bag.",
      },
      {
        n: "✓",
        bg: "#0E2951",
        fg: "#FFFFFF",
        title: "Direct trade",
        body: "Direct trade with our family at origin.",
      },
    ],
  },
  es: {
    imageAlt: "El café de temporada de la Serranía del Perijá",
    eyebrow: "Lotes de temporada · Después del 20 de diciembre",
    headingBefore: "La cosecha vuelve al",
    lead: "Los próximos lotes de café del Perijá son de proceso lavado. Informaremos cuándo estarán disponibles.",
    shopCta: "Prueba la temporada",
    traceability: "De las tierras de Agustín Codazzi, en Colombia, a tu bolsa — trazable en cada paso",
    originCta: "Descubre el origen",
    coffeeOfColombia: "Café de Colombia",
    coffeeOfColombiaAlt: "Logo oficial de Café de Colombia, con ®*",
    benefits: [
      {
        n: "✓",
        bg: "#C84F2F",
        fg: "#FFFFFF",
        title: "Registrados ante la Autoridad Noruega de Seguridad Alimentaria",
        body: "Importador y primer receptor de alimentos en Noruega.",
      },
      {
        n: "✓",
        bg: "#E0A51E",
        fg: "#0E2951",
        title: "100 % de trazabilidad · GS1",
        body: "Documentado lote a lote, desde el árbol hasta la bolsa.",
      },
      {
        n: "✓",
        bg: "#0E2951",
        fg: "#FFFFFF",
        title: "Comercio directo",
        body: "Comercio directo con nuestra familia en el origen.",
      },
    ],
  },
} as const;

/* ── Tokens (modern patchwork) ─────────────────────────────────── */
const CREAM = "#F7F8FA";
const WARM = "#EEF2F6";
const INK = "#0E2951";
const BODY = "#29415F";
const TERRA = "#C84F2F";
const MUSTARD = "#E0A51E";
const OLIVE = INK;
const TEAL = INK;
const ON_DARK = "#FFFFFF";

const F_BITTER = "var(--font-bitter), Georgia, serif";
const F_KARLA = "var(--font-karla), system-ui, sans-serif";
const F_MONO = "var(--font-space-mono), ui-monospace, monospace";

const BENEFITS: {
  n: string;
  bg: string;
  fg: string;
  title: string;
  body: string;
}[] = [
  {
    n: "✓",
    bg: TERRA,
    fg: ON_DARK,
    title: "Registrert hos Mattilsynet",
    body: "Importør og første mottaker av næringsmidler i Norge.",
  },
  {
    n: "✓",
    bg: MUSTARD,
    fg: INK,
    title: "100 % sporbarhet · GS1",
    body: "Dokumentert parti for parti, fra treet til posen.",
  },
  {
    n: "✓",
    bg: TEAL,
    fg: ON_DARK,
    title: "Direkte handel",
    body: "Direkte handel med familien vår ved opprinnelsen.",
  },
];

const CSS = `
.seasonal { background:${CREAM}; color:${BODY}; font-family:${F_KARLA}; }
.seasonal *:focus-visible { outline:2px solid ${INK}; outline-offset:2px; }
.seasonal .on-olive:focus-visible { outline-color:${ON_DARK}; }
.seasonal a { transition:background-color .16s ease, color .16s ease; }

.seasonal-banner-wrap { max-width:1300px; margin:0 auto; padding-inline:clamp(16px,3vw,44px); }
.seasonal-banner {
  border:2px solid ${INK};
  display:grid;
  grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);
  gap:2px;
  background:${INK};
}
.seasonal-photo { position:relative; min-height:min(440px,40vw); background:${WARM}; }
.seasonal-panel {
  background:${OLIVE};
  color:${ON_DARK};
  padding:clamp(34px,4vw,56px) clamp(28px,4vw,64px);
  display:flex;
  flex-direction:column;
  justify-content:center;
  gap:26px;
}
.seasonal-eyebrow { margin:0; font-family:${F_MONO}; font-weight:700; font-size:10.5px; letter-spacing:.16em; text-transform:uppercase; color:${ON_DARK}; }
.seasonal-h2 { margin:0; font-family:${F_BITTER}; font-weight:800; font-size:clamp(32px,4vw,52px); line-height:1; letter-spacing:-.03em; color:${ON_DARK}; text-wrap:balance; }
.seasonal-h2 em { font-style:italic; }
.seasonal-lead { margin:0; max-width:34ch; font-family:${F_KARLA}; font-size:16px; line-height:1.6; color:${ON_DARK}; }
.seasonal-cta-inline {
  align-self:flex-start;
  background:${CREAM};
  color:${INK};
  padding:18px 28px;
  font-family:${F_MONO}; font-weight:700; font-size:11.5px; letter-spacing:.12em; text-transform:uppercase;
  text-decoration:none;
}
.seasonal-cta-inline:hover { background:${ON_DARK}; }

.seasonal-inner { max-width:1300px; margin:0 auto; padding:0 clamp(16px,3vw,44px) clamp(48px,6vw,72px); }

.seasonal-headline {
  margin:clamp(40px,5vw,64px) auto 0;
  max-width:26ch;
  text-align:center;
  font-family:${F_BITTER}; font-weight:800; font-size:clamp(26px,3.2vw,38px); line-height:1.1; letter-spacing:-.03em;
  color:${INK}; text-wrap:balance;
}

.seasonal-benefits {
  margin-top:clamp(24px,3vw,36px);
  display:grid;
  grid-template-columns:repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap:2px;
}
.benefit {
  background:${CREAM};
  box-shadow:0 0 0 2px ${INK};
  padding:26px 24px;
  display:flex;
  gap:18px;
  align-items:flex-start;
}
.benefit-patch {
  width:52px; height:52px; flex:none;
  display:grid; place-items:center;
  font-family:${F_BITTER}; font-weight:800; font-size:26px; line-height:1;
}
.benefit-title { margin:0; font-family:${F_BITTER}; font-weight:800; font-size:18px; color:${INK}; }
.benefit-body { margin:6px 0 0; font-family:${F_KARLA}; font-size:14.5px; line-height:1.5; color:${BODY}; }
.seasonal-benefits--four { grid-template-columns:repeat(4,minmax(0,1fr)); }
.benefit--coffee-mark { min-width:0; display:block; }
.coffee-mark-heading { display:flex; align-items:center; gap:10px; }
.coffee-mark-heading img { display:block; width:66px; height:auto; flex:none; }
.coffee-mark-heading .benefit-title { overflow-wrap:anywhere; }
.coffee-mark-note { margin:12px 0 0; font:400 11px/1.45 Helvetica,Arial,sans-serif; }
@media (max-width:970px) { .seasonal-benefits--four { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:490px) { .seasonal-benefits--four { grid-template-columns:minmax(0,1fr); } }

.seasonal-cta-wrap { margin-top:clamp(26px,3vw,36px); text-align:center; }
.seasonal-cta {
  display:inline-block;
  background:${INK}; color:${CREAM};
  padding:19px 32px;
  font-family:${F_MONO}; font-weight:700; font-size:11.5px; letter-spacing:.12em; text-transform:uppercase;
  text-decoration:none;
}
.seasonal-cta:hover { color:${ON_DARK}; }

@media (max-width: 860px) {
  .seasonal-banner { grid-template-columns:1fr; }
  .seasonal-photo { min-height:260px; }
}

/* 2-up band: let the lone third benefit fill the row instead of
   leaving an empty cell */
@media (min-width: 556px) and (max-width: 812px) {
  .benefit:nth-child(3):last-child { grid-column:1 / -1; }
}

@media (prefers-reduced-motion: reduce) {
  .seasonal * { transition:none !important; }
}
`;

export default async function SeasonalClosing() {
  const locale = await getRequestLocale();
  const copy = SEASONAL_COPY[locale];
  const benefits = locale === "no" ? BENEFITS : SEASONAL_COPY[locale].benefits;

  return (
    <section className="seasonal">
      <style>{CSS}</style>

      {/* ── SEASONAL SPLIT (photo left · olive panel right) ── */}
      <div className="seasonal-banner-wrap">
      <div className="seasonal-banner">
        <div className="seasonal-photo">
          <Image
            src="/assets/cafe-pergamino.jpg"
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 860px) 100vw, 55vw"
            style={{ objectFit: "cover", objectPosition: "center 40%" }}
          />
        </div>

        <div className="seasonal-panel">
          <p className="seasonal-eyebrow">{copy.eyebrow}</p>
          <h2 className="seasonal-h2">
            {copy.headingBefore} <em>Perijá</em>
          </h2>
          <p className="seasonal-lead">
            {copy.lead}
          </p>
          <Link href="/shop" className="seasonal-cta-inline on-olive">
            {copy.shopCta} →
          </Link>
        </div>
      </div>
      </div>

      {/* ── HEADLINE + BENEFITS + CTA ────────────────────── */}
      <div className="seasonal-inner">
        <h2 className="seasonal-headline">
          {copy.traceability}
        </h2>

        <div className="seasonal-benefits seasonal-benefits--four">
          {benefits.map((b) => (
            <div key={b.title} className="benefit">
              <span
                className="benefit-patch"
                style={{ background: b.bg, color: b.fg }}
                aria-hidden
              >
                {b.n}
              </span>
              <div>
                <h3 className="benefit-title">{b.title}</h3>
                <p className="benefit-body">{b.body}</p>
              </div>
            </div>
          ))}
          <article className="benefit benefit--coffee-mark">
            <div className="coffee-mark-heading">
              <Image src={coffeeOfColombiaMark} alt={copy.coffeeOfColombiaAlt} unoptimized />
              <h3 className="benefit-title">{copy.coffeeOfColombia}</h3>
            </div>
            <p className="coffee-mark-note" lang="en">*Trademark registered by the Colombian Coffee Growers Federation - FoNC</p>
          </article>
        </div>

        <div className="seasonal-cta-wrap">
          <Link href="/origen" className="seasonal-cta">
            {copy.originCta} →
          </Link>
        </div>
      </div>
    </section>
  );
}
