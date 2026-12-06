import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalizedLink from "@/components/LocalizedLink";
import { UpcomingLotPhoto } from "@/components/shop/UpcomingLots";
import { getUpcomingCoffeeLot } from "@/data/upcomingCoffeeLots";
import { formatLotArea, formatLotRegion, upcomingCoffeeCopy } from "@/i18n/upcomingCoffeeLots";
import { getRequestLocale } from "@/i18n/server";

type LotPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: LotPageProps): Promise<Metadata> {
  const lot = getUpcomingCoffeeLot((await params).id);
  if (!lot) return {};

  const locale = await getRequestLocale();
  const copy = upcomingCoffeeCopy[locale];
  return {
    title: "Finca " + lot.farm + " · " + formatLotArea(lot, locale) + " · " + copy.lot + " " + lot.id + " | Kaffe Guatilla",
    description: copy.arrivals,
  };
}

export default async function UpcomingLotPage({ params }: LotPageProps) {
  const lot = getUpcomingCoffeeLot((await params).id);
  if (!lot) notFound();

  const locale = await getRequestLocale();
  const copy = upcomingCoffeeCopy[locale];
  const shipment = [
    [copy.plannedWeight, copy.greenWeight],
    [copy.process, copy.washed],
    [copy.departure, copy.december],
    [copy.arrival, copy.lateDecember],
  ];

  return (
    <main className="bg-brand-linen text-brand-coffee">
      <article className="container-page pb-16 pt-10">
        <LocalizedLink href="/shop#proximos-lotes" className="inline-flex min-h-11 items-center text-sm font-bold underline underline-offset-4">
          <span aria-hidden="true" className="mr-1">←</span> {copy.back}
        </LocalizedLink>
        <header className="mb-6 mt-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-brand-terracotta-dark">
            {copy.lot} {lot.id} · {copy.status}
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-tight sm:text-5xl">
            Finca {lot.farm} · {formatLotArea(lot, locale)}
          </h1>
          {lot.producerName && <p className="mt-2 text-base font-semibold">{lot.producerName}</p>}
          <p className="mt-2 text-base">{formatLotRegion(lot, locale)}</p>
        </header>

        <div className="grid items-start gap-4 md:grid-cols-2">
          <div className="border border-brand-coffee bg-brand-cream">
            <UpcomingLotPhoto lot={lot} locale={locale} detail />
          </div>

          <section aria-labelledby="farm-varieties-title" className="border border-brand-coffee bg-brand-cream p-5 sm:p-6">
            <h2 id="farm-varieties-title" className="font-heading text-2xl font-bold">{copy.varieties}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {lot.varieties.map((variety) => (
                <li key={variety} className="border border-brand-coffee/30 px-3 py-1 text-sm font-semibold">{variety}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed">{copy.varietyNote}</p>
            <h3 id="cultivation-plots-title" className="mt-5 font-heading text-lg font-bold">{copy.plots}</h3>
            <p className="mt-2 text-sm leading-relaxed">{copy.plotNote}</p>
            <table aria-labelledby="cultivation-plots-title" className="mt-3 w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-brand-coffee/40">
                  <th scope="col" className="py-2 pr-2 text-left">{copy.plot}</th>
                  <th scope="col" className="py-2 pr-2 text-left">{copy.variety}</th>
                  <th scope="col" className="py-2 text-right">{copy.elevation}</th>
                </tr>
              </thead>
              <tbody>
                {lot.cultivationPlots.map(([ordinal, variety, elevationMetres]) => (
                  <tr key={ordinal} className="border-b border-brand-coffee/20">
                    <th scope="row" className="py-2 pr-2 text-left font-semibold">{ordinal}</th>
                    <td className="py-2 pr-2">{variety ?? copy.otherVarieties}</td>
                    <td className="py-2 text-right tabular-nums">{elevationMetres}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section aria-labelledby="shipment-title" className="border border-brand-coffee bg-brand-cream p-5 sm:p-6">
            <h2 id="shipment-title" className="font-heading text-2xl font-bold">{copy.tracking}</h2>
            <dl className="mt-4 grid gap-3">
              {shipment.map(([label, value]) => (
                <div key={label} className="border-b border-brand-coffee/20 pb-2">
                  <dt className="text-sm font-semibold">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm leading-relaxed">{copy.weightSource} {copy.pending} {copy.unavailable}</p>
          </section>

          <section aria-labelledby="sources-title" className="border border-brand-coffee bg-brand-cream p-5 sm:p-6">
            <h2 id="sources-title" className="font-heading text-2xl font-bold">{copy.sources}</h2>
            <p className="mt-3 text-sm leading-relaxed">{copy.farmSource}</p>
            <p className="mt-3 text-sm leading-relaxed">{copy.shippingSource}</p>
          </section>
        </div>
      </article>
    </main>
  );
}
