import type { Locale } from "@/i18n/config";
import { originPerijaCopy } from "@/i18n/originPerija";
import geography from "@/data/originPerijaGeometry.json";
import styles from "./OriginPerijaMap.module.css";

function Geography({ paths }: { paths: typeof geography.country }) {
  return paths.map(({ id, fill, path }) => (
    <path key={id} className={styles[fill]} d={path} strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
  ));
}

export default function OriginPerijaMap({ locale }: { locale: Locale }) {
  const copy = originPerijaCopy[locale];

  return (
    <div className="container-page pb-14">
      <section id="kg-perija-locator" className={styles.section} aria-labelledby="kg-perija-title">
        <p className={styles.eyebrow}>{copy.origin}</p>
        <h2 id="kg-perija-title" className={styles.title}>{copy.title}</h2>
        <p className={styles.intro}>{copy.intro}</p>
        <div className={styles.maps}>
          <figure className={styles.figure}>
            <figcaption>Colombia</figcaption>
            <div className={styles.map}>
              <svg viewBox="0 0 352 330" role="img" aria-labelledby="kg-country-svg-title">
                <title id="kg-country-svg-title">{copy.countryAlt}</title>
                <rect className={styles.water} width="352" height="330" />
                <Geography paths={geography.country} />
                <text className={styles.place} x="179.4" y="160.5" textAnchor="middle">Colombia</text>
                <text className={styles.mutedPlace} x="258.4" y="106.4" textAnchor="middle">Venezuela</text>
                <text className={styles.mutedPlace} x="110.4" y="53.5" textAnchor="middle">{copy.caribbean}</text>
                <circle className={styles.cityDot} cx="184.7" cy="71.7" r="4.5" />
                <text className={styles.place} x="175.7" y="81.7" textAnchor="end">Cesar</text>
              </svg>
            </div>
          </figure>
          <figure className={styles.figure}>
            <figcaption>{copy.region}</figcaption>
            <div className={styles.map + " " + styles.region}>
              <svg viewBox="0 0 532 330" role="img" aria-labelledby="kg-region-svg-title">
                <title id="kg-region-svg-title">{copy.regionAlt}</title>
                <rect className={styles.water} width="532" height="330" />
                <Geography paths={geography.region} />
                <text className={styles.mutedPlace} x="154" y="61.9" textAnchor="middle">{copy.caribbean}</text>
                <text className={styles.place} x="132" y="282" textAnchor="middle">Colombia</text>
                <text className={styles.mutedPlace} x="442" y="253" textAnchor="middle">Venezuela</text>
                <circle className={styles.contextDot} cx="260.5" cy="171.6" r="4.3" />
                <text className={styles.mutedPlace} x="251.5" y="166.6" textAnchor="end">Valledupar</text>
                <path className={styles.mountainLeader} d={geography.mountainLeader} aria-hidden />
                <text className={styles.place + " " + styles.mountainLabel} x="248" y="239" textAnchor="end">
                  Serranía del Perijá
                </text>
                <circle className={styles.cityDot} cx="261.6" cy="204.9" r="6.15" />
                <text className={styles.place} x="249.6" y="205" textAnchor="end">Agustín Codazzi</text>
              </svg>
            </div>
          </figure>
        </div>
        <p className={styles.caption}>
          <span className={styles.dot} aria-hidden />
          <span>{copy.marker}</span>
          <span className={styles.credit}>
            {copy.credit}{" "}
            <a href="https://www.geoboundaries.org/api/current/gbOpen/COL/ADM1/">geoBoundaries</a>
            {" ("}<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>{")"}
          </span>
        </p>
      </section>
    </div>
  );
}
