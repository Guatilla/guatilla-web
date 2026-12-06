import Image from "next/image";
import LocalizedLink from "@/components/LocalizedLink";
import { upcomingCoffeeLots, type UpcomingCoffeeLot } from "@/data/upcomingCoffeeLots";
import type { Locale } from "@/i18n/config";
import { formatLotArea, formatLotRegion, upcomingCoffeeCopy } from "@/i18n/upcomingCoffeeLots";

export function UpcomingLotPhoto({ lot, locale, detail = false }: { lot: UpcomingCoffeeLot; locale: Locale; detail?: boolean }) {
  const frame = detail ? "aspect-[4/3]" : "aspect-[2/1]";
  return (
    <div className={"relative grid place-items-center overflow-hidden bg-[#edf0f4] " + frame}>
      {lot.photo ? (
        <Image
          src={lot.photo.src}
          alt={lot.photo.alt[locale]}
          fill
          className={detail ? "object-contain" : "object-cover"}
          sizes={detail ? "(max-width: 760px) 100vw, 48vw" : "(max-width: 480px) 100vw, (max-width: 700px) 50vw, 33vw"}
          style={detail ? undefined : { objectPosition: lot.photo.position }}
        />
      ) : (
        <span className="px-4 text-center text-sm text-brand-coffee/70">{upcomingCoffeeCopy[locale].photoPending}</span>
      )}
    </div>
  );
}

export default function UpcomingLots({ locale }: { locale: Locale }) {
  const copy = upcomingCoffeeCopy[locale];

  return (
    <section id="proximos-lotes" aria-labelledby="upcoming-lots-title" className="scroll-mt-36 bg-brand-linen">
      <div className="container-page pb-16 pt-9">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-brand-terracotta-dark">{copy.eyebrow}</p>
        <h2 id="upcoming-lots-title" className="mt-1 font-heading text-3xl font-bold text-brand-coffee sm:text-4xl">{copy.heading}</h2>
        <p className="mt-2 text-sm text-brand-coffee">{copy.arrivals} {copy.unavailable}</p>
        <div className="mt-5 grid gap-3.5 min-[481px]:grid-cols-2 min-[701px]:grid-cols-3">
          {upcomingCoffeeLots.map((lot) => (
            <article key={lot.id} className="flex min-w-0 flex-col border border-brand-coffee bg-brand-cream text-brand-coffee">
              <UpcomingLotPhoto lot={lot} locale={locale} />
              <div className="flex flex-1 flex-col p-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-brand-terracotta-dark">
                  {copy.lot} {lot.id} · {copy.status}
                </p>
                <h3 className="mt-1 font-heading text-xl font-bold">Finca {lot.farm} · {formatLotArea(lot, locale)}</h3>
                {lot.producerName && <p className="mt-1 text-sm font-semibold">{lot.producerName}</p>}
                <p className="mt-1 text-sm">{formatLotRegion(lot, locale)}</p>
                <p className="mt-1 text-sm">{copy.greenWeight}</p>
                <LocalizedLink
                  href={"/shop/lotes/" + lot.id}
                  aria-label={copy.open + " " + lot.id}
                  className="mt-3 inline-flex min-h-11 items-center border-t border-brand-coffee/20 text-sm font-bold underline underline-offset-4"
                >
                  {copy.open} <span aria-hidden="true" className="ml-1">→</span>
                </LocalizedLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
