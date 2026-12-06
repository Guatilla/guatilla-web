import Image from "next/image";
import { getRequestLocale } from "@/i18n/server";
import { cafenlaceSource, getOriginCopy, originChronicles, type OriginMediaName, type OriginStageName } from "./copy";
import styles from "./page.module.css";

const assets = "/assets/origen";

type Photo = { src: string; width: number; height: number; position?: string; aspectRatio?: string; contain?: boolean };
type Clip = { src: string; poster: string };

const media: Record<OriginMediaName, Photo | Clip> = {
  bourbonRosado: { src: assets + "/semillas-bourbon-rosado.webp", width: 960, height: 600 },
  bourbonRojo: { src: assets + "/semillas-bourbon-rojo.webp", width: 960, height: 600 },
  nurseryBags: { src: assets + "/almacigo-bolsas-archivo.webp", width: 508, height: 1100, position: "center 22%", aspectRatio: "4 / 5" },
  nurseryShade: { src: assets + "/almacigo-bajo-malla-archivo.webp", width: 1100, height: 508 },
  watering: { src: assets + "/almacigo-riego-archivo.webp", width: 1100, height: 825, position: "center 40%" },
  youngCoffeePlant: { src: assets + "/cafeto-joven-en-suelo.webp", width: 619, height: 1100, position: "center 29%", aspectRatio: "1 / 1" },
  picking: { src: "/assets/freddy-lote-202602-01.jpg", width: 720, height: 740, contain: true },
  sorting: { src: assets + "/cerezas-seleccion.webp", width: 960, height: 1280, position: "center 54%" },
  weighing: { src: assets + "/sacos-pesaje.webp", width: 500, height: 555, contain: true },
  wholeCherries: { src: assets + "/cerezas-para-despulpar.webp", width: 825, height: 1100, position: "center 48%" },
  pulping: { src: assets + "/salida-despulpadora.webm", poster: assets + "/salida-despulpadora.webp" },
  archiveTank: { src: assets + "/beneficiadero-tanque-canal-2014.webp", width: 1050, height: 788, aspectRatio: "4 / 3" },
  archiveDepulper: { src: assets + "/beneficiadero-despulpadora-2014.webp", width: 1050, height: 795, aspectRatio: "4 / 3" },
  coveredDrying: { src: assets + "/pergamino-marquesina.webp", width: 825, height: 1100, position: "center 41%" },
  patioDrying: { src: assets + "/pergamino-patio.webm", poster: assets + "/pergamino-patio.webp" },
  screens: { src: assets + "/mallas-clasificacion.webp", width: 1060, height: 596 },
  mill: { src: assets + "/trilladora.webm", poster: assets + "/trilladora.webp" },
  greenCoffee: { src: assets + "/muestra-grano-verde.webp", width: 1060, height: 890, position: "center 60%" },
  inspection: { src: assets + "/revision-grano.webm", poster: assets + "/revision-grano.webp" },
  caceSack: { src: assets + "/saco-marcado-cace.webp", width: 716, height: 780, aspectRatio: "1 / 1", contain: true },
  guatillaSack: { src: assets + "/saco-marcado-kaffe-guatilla.webp", width: 711, height: 832, aspectRatio: "1 / 1", contain: true },
};

const stages: ReadonlyArray<{ id: OriginStageName; media: readonly OriginMediaName[] }> = [
  { id: "seed-selection", media: ["bourbonRosado", "bourbonRojo"] },
  { id: "seed", media: ["nurseryBags", "nurseryShade"] },
  { id: "nursery", media: ["watering", "youngCoffeePlant"] },
  { id: "harvest", media: ["picking"] },
  { id: "sorting", media: ["sorting", "weighing"] },
  { id: "drying", media: ["wholeCherries", "pulping", "archiveTank", "archiveDepulper", "coveredDrying", "patioDrying"] },
  { id: "milling", media: ["screens", "mill"] },
  { id: "quality", media: ["greenCoffee", "inspection"] },
];

const markedSacks = ["caceSack", "guatillaSack"] as const;

export async function generateMetadata() {
  const text = getOriginCopy(await getRequestLocale());
  return { title: text.title + " | Kaffe Guatilla", description: text.lead };
}

function ProcessFigure({ name, caption }: { name: OriginMediaName; caption: string }) {
  const item = media[name];
  return (
    <figure className={styles.figure}>
      {"poster" in item ? (
        <video
          aria-label={caption}
          controls
          muted
          playsInline
          preload="none"
          poster={item.poster}
          width={405}
          height={720}
        >
          <source src={item.src} type="video/webm" />
          {caption}
        </video>
      ) : (
        <Image
          src={item.src}
          width={item.width}
          height={item.height}
          sizes="(max-width: 650px) 94vw, (max-width: 900px) 45vw, 440px"
          alt={caption}
          style={{ objectPosition: item.position, aspectRatio: item.aspectRatio }}
          className={item.contain ? styles.contained : undefined}
        />
      )}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default async function OrigenPage() {
  const text = getOriginCopy(await getRequestLocale());
  return (
    <main className={styles.origin}>
      <section className={styles.hero} aria-labelledby="origin-title">
        <div className={styles.wrap + " " + styles.heroGrid}>
          <header>
            <p className={styles.place}>{text.place}</p>
            <h1 id="origin-title">{text.title}</h1>
            <p className={styles.lead}>{text.lead}</p>
            <p className={styles.elevation}>
              <strong>{text.elevation}</strong>
              <span>{text.elevationLabel}</span>
            </p>
          </header>
          <figure className={styles.landscape}>
            <Image
              src="/assets/lote-202604-monserrate-cabalgata.webp"
              alt={text.landscape}
              width={540}
              height={360}
              sizes="(max-width: 760px) 95vw, (max-width: 1180px) 56vw, 650px"
              preload
            />
            <figcaption>{text.landscape}</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.wrap + " " + styles.territory} aria-labelledby="territory-title">
        <div>
          <h2 id="territory-title">{text.territory}</h2>
          <p>{text.cultivation}</p>
          <div className={styles.history}>
            <h3>{text.history}</h3>
            <p>{text.culture}</p>
            <figure className={styles.personalNote}>
              <blockquote><p>{text.personalNote}</p></blockquote>
              <figcaption>Wilkins Ruiz · Guatilla AS</figcaption>
            </figure>
            <p className={styles.chronicle}>{text.chronicle}</p>
            <ul className={styles.chronicleLinks}>
              {originChronicles.map(({ href, title }) => (
                <li key={href}><a href={href} hrefLang="es" lang="es">{title}</a></li>
              ))}
            </ul>
          </div>
          <details className={styles.sources}>
            <summary>{text.sourceLabel}</summary>
            <ul>{text.sources.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
          </details>
        </div>
        <div className={styles.stats}>
          <h3>{text.statistics.heading}</h3>
          <dl>
            <div><dt>{text.statistics.productionLabel}</dt><dd>{text.statistics.production}</dd></div>
            <div><dt>{text.statistics.harvestedAreaLabel}</dt><dd>{text.statistics.harvestedArea}</dd></div>
          </dl>
          <p>{text.statistics.note}</p>
        </div>
      </section>

      <section className={styles.process} aria-labelledby="process-title">
        <div className={styles.wrap}>
          <h2 id="process-title">{text.process}</h2>
          <ol className={styles.stages} role="list">
            {stages.map(({ id, media: names }, index) => (
              <li key={id} id={"origen-" + id} className={styles.stage}>
                <div>
                  <span className={styles.step} aria-hidden="true">{index + 1}</span>
                  <h3>{text.stages[id][0]}</h3>
                  <p>{text.stages[id][1]}</p>
                </div>
                <div className={styles.stageMedia}>
                  {names.map((name) => <ProcessFigure key={name} name={name} caption={text.media[name]} />)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.route} aria-labelledby="route-title">
        <div className={styles.wrap}>
          <h2 id="route-title">{text.route}</h2>
          <ol className={styles.routeFlow} role="list">
            <li>
              <h3>{text.farming[0]}</h3>
              <p>{text.farming[1]}</p>
            </li>
            <li>
              <h3>CACE L&amp;G S.A.S.</h3>
              <p>{text.cace}</p>
            </li>
            <li>
              <h3>{text.export}</h3>
              <ul className={styles.exportOptions} role="list">
                <li>
                  <h4><a href={cafenlaceSource}>Cafenlace</a></h4>
                  <p>{text.small}</p>
                </li>
                <li>
                  <h4>{text.sea[0]}</h4>
                  <p>{text.sea[1]}</p>
                </li>
              </ul>
            </li>
            <li>
              <h3>Guatilla AS</h3>
              <p>{text.roast}</p>
            </li>
          </ol>
          <div id="origen-sacos" className={styles.stageMedia + " " + styles.routeMedia}>
            {markedSacks.map((name) => <ProcessFigure key={name} name={name} caption={text.media[name]} />)}
          </div>
        </div>
      </section>
    </main>
  );
}
