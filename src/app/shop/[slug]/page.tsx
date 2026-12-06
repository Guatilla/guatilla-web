import { notFound } from "next/navigation";
import { cache } from "react";
import Link from "@/components/LocalizedLink";
import { getRequestLocale } from "@/i18n/server";
import { localizeCatalogProduct } from "@/i18n/products";
import { getPublishedProductBySlug } from "@/lib/catalog";
import ProductDetailClient from "./ProductDetailClient";

export const dynamic = "force-dynamic";

const unavailableCopy = {
  no: { title: "Produktet er midlertidig utilgjengelig", back: "Gå til butikken" },
  en: { title: "This product is temporarily unavailable", back: "Go to the shop" },
  es: { title: "Este producto no está disponible temporalmente", back: "Ir a la tienda" },
} as const;

// Metadata and the page share the same lookup during a single render request.
const readProduct = cache(async (slug: string) => {
  try {
    return await getPublishedProductBySlug(slug);
  } catch (error) {
    const code = error && typeof error === "object" && "code" in error ? error.code : undefined;
    const poolTimedOut = error instanceof Error && (
      error.message === "timeout exceeded when trying to connect" ||
      error.message === "Connection terminated due to connection timeout"
    );
    if (!poolTimedOut && code !== "P2037" && code !== "P2024" && code !== "53300") throw error;

    console.warn("[catalog] Product detail temporarily unavailable", poolTimedOut ? "PG_POOL_TIMEOUT" : code);
    return undefined;
  }
});

interface ProductPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ variant?: string | string[] }>;
}

export async function generateMetadata({ params }: ProductPageProps) {
  const [{ slug }, locale] = await Promise.all([params, getRequestLocale()]);
  const product = await readProduct(slug);

  if (product === undefined) {
    return {
      title: unavailableCopy[locale].title + " | Kaffe Guatilla",
      robots: { index: false, follow: true },
    };
  }

  if (!product) {
    return {
      title: {
        no: "Produktet ble ikke funnet | Kaffe Guatilla",
        en: "Product not found | Kaffe Guatilla",
        es: "Producto no encontrado | Kaffe Guatilla",
      }[locale],
    };
  }

  const localized = localizeCatalogProduct(product, locale);
  return { title: `${localized.name} | Kaffe Guatilla`, description: localized.description };
}

export default async function ProductPage({ params, searchParams }: ProductPageProps) {
  const [{ slug }, query, locale] = await Promise.all([params, searchParams, getRequestLocale()]);
  const product = await readProduct(slug);
  if (product === undefined) {
    const copy = unavailableCopy[locale];
    return (
      <main className="bg-brand-linen py-14 text-brand-coffee">
        <div className="container-page">
          <h1 className="font-heading text-3xl font-bold">{copy.title}</h1>
          <Link href="/shop" className="mt-5 inline-block font-semibold underline">{copy.back}</Link>
        </div>
      </main>
    );
  }
  if (!product) notFound();
  const requestedVariant = typeof query.variant === "string" ? query.variant : undefined;
  const initialVariantId = product.variants.some((variant) => variant.id === requestedVariant)
    ? requestedVariant
    : undefined;

  return <ProductDetailClient product={localizeCatalogProduct(product, locale)} initialVariantId={initialVariantId} />;
}
