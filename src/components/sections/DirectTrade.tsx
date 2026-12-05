import DirectTradeCarousel from "./DirectTradeCarousel";
import Link from "@/components/LocalizedLink";
import { getRequestLocale } from "@/i18n/server";

const DIRECT_TRADE_COPY = {
  no: {
    eyebrow: "Direkte handel",
    headingBefore: "Vi kjenner alle som dyrker kaffen — det er",
    headingEmphasis: "familien og naboene våre",
    body: "Kaffebransjen har ofte lange verdikjeder der sporbarheten tilbake til menneskene bak kaffen går tapt. Hos Guatilla kjenner vi dem som sår, høster og foredler kaffen — fordi de er familien og naboene våre. Slik bringer vi varmen og engasjementet fra Colombia direkte inn i norsk kaffekultur.",
    cta: "Les vår historie",
  },
  en: {
    eyebrow: "Direct trade",
    headingBefore: "We know everyone who grows the coffee — they are",
    headingEmphasis: "our family and our neighbours",
    body: "The coffee industry often has long value chains where traceability back to the people behind the coffee gets lost. At Guatilla, we know the people who sow, harvest and process it — because they are our family and our neighbours. This is how we bring the warmth and dedication of Colombia directly into Norwegian coffee culture.",
    cta: "Read our story",
  },
  es: {
    eyebrow: "Comercio directo",
    headingBefore: "Conocemos a todos los que cultivan el café: son",
    headingEmphasis: "nuestra familia y nuestros vecinos",
    body: "La industria del café suele tener largas cadenas de valor en las que se pierde la trazabilidad hasta las personas que están detrás del café. En Guatilla conocemos a quienes siembran, cosechan y procesan el café porque son nuestra familia y nuestros vecinos. Así llevamos el calor y el compromiso de Colombia directamente a la cultura cafetera noruega.",
    cta: "Conoce nuestra historia",
  },
} as const;

/* ── Tokens (modern patchwork) ─────────────────────────────────── */
const CREAM = "#F7F8FA";
const WARM = "#EEF2F6";
const INK = "#0E2951";
const TERRA = "#C84F2F";
const ON_DARK = "#FFFFFF";

const F_BITTER = "var(--font-bitter), Georgia, serif";
const F_KARLA = "var(--font-karla), system-ui, sans-serif";
const F_MONO = "var(--font-space-mono), ui-monospace, monospace";

const CSS = `
.dt { background:${CREAM}; }
.dt *:focus-visible { outline:2px solid ${INK}; outline-offset:2px; }
.dt a { transition:background-color .16s ease, color .16s ease; }

.dt-inner { max-width:1300px; margin:0 auto; padding-inline:clamp(16px,3vw,44px); padding-bottom:clamp(36px,4vw,64px); }

.dt-headline { padding:clamp(40px,4.5vw,64px) 0 clamp(28px,3vw,40px); }
.dt-eyebrow { margin:0; font-family:${F_MONO}; font-weight:700; font-size:10.5px; letter-spacing:.16em; text-transform:uppercase; color:${TERRA}; }
.dt-h2 { margin:14px 0 0; font-family:${F_BITTER}; font-weight:800; font-size:clamp(30px,4.2vw,56px); line-height:1.03; letter-spacing:-.035em; color:${INK}; max-width:22ch; text-wrap:balance; }
.dt-patch { display:inline-block; background:${TERRA}; color:${ON_DARK}; font-style:italic; padding:0 12px 5px; }

.dt-row { display:flex; flex-wrap:wrap; gap:2px; background:${INK}; border:2px solid ${INK}; }
.dt-text { order:1; flex:1 1 340px; min-width:0; box-sizing:border-box; background:${WARM}; padding:clamp(28px,3.2vw,44px) clamp(24px,3vw,38px); display:flex; flex-direction:column; justify-content:center; gap:22px; }
.dt-p { margin:0; font-family:${F_KARLA}; font-weight:400; font-size:16.5px; line-height:1.7; color:${INK}; }
.dt-link { align-self:flex-start; background:${INK}; color:${CREAM}; padding:17px 26px; font-family:${F_MONO}; font-weight:700; font-size:11.5px; letter-spacing:.12em; text-transform:uppercase; text-decoration:none; }
.dt-link:hover { color:${ON_DARK}; }
.dt-photo { order:2; flex:1 1 460px; min-width:0; position:relative; min-height:min(400px,42vw); background:${WARM}; }

.dt-picture { position:absolute; inset:0 0 51px; }
.dt-caption-bar { position:absolute; inset:auto 0 0; height:51px; display:grid; align-content:center; justify-items:center; padding:2px 6px; background:var(--brand-coffee); color:var(--brand-cream); }
.dt-caption { margin:0; font-family:var(--font-karla), system-ui, sans-serif; font-size:13px; font-weight:500; line-height:1.3; }
.dt-photo-controls { display:flex; align-items:center; gap:1px; }
.dt-photo-controls button { min-height:30px; cursor:pointer; }
.dt-photo-controls button:focus-visible { outline:2px solid var(--brand-cream); outline-offset:-2px; }
.dt-dot { display:grid; width:28px; place-items:center; }
.dt-dot::before { content:""; width:10px; height:10px; border:1px solid var(--brand-cream); border-radius:50%; }
.dt-dot[aria-current="true"]::before { background:var(--brand-gold); }
.dt-play { border-left:1px solid rgba(247,248,250,.55); padding-inline:7px; font:700 10px/1 var(--font-space-mono), ui-monospace, monospace; letter-spacing:.04em; }
.dt-play:disabled { opacity:.85; cursor:default; }

@media (max-width: 860px) {
  .dt-row { flex-direction:column; }
  .dt-text, .dt-photo { flex:0 0 auto; }
  .dt-text { order:2; }
  .dt-photo { order:1; min-height:260px; }
}

@media (prefers-reduced-motion: reduce) { .dt * { transition:none !important; } }
`;

export default async function DirectTrade() {
  const locale = await getRequestLocale();
  const copy = DIRECT_TRADE_COPY[locale];

  return (
    <section className="dt">
      <style>{CSS}</style>

      <div className="dt-inner">
        {/* 1) HEADLINE BLOCK */}
        <div className="dt-headline">
          <p className="dt-eyebrow">{copy.eyebrow}</p>
          <h2 className="dt-h2">
            {copy.headingBefore}{" "}
            <span className="dt-patch">{copy.headingEmphasis}</span>
          </h2>
        </div>

        {/* 2) SPLIT ROW — text left, photo right */}
        <div className="dt-row">
          <div className="dt-text">
            <p className="dt-p">
              {copy.body}
            </p>
            <Link href="/origen" className="dt-link">
              {copy.cta} →
            </Link>
          </div>

          <DirectTradeCarousel />
        </div>
      </div>
    </section>
  );
}
