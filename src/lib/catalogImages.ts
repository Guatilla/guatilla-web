const LEGACY_VARIANT_IMAGES = [
  "/assets/bag-origen.jpg",
  "/assets/bag-mestizaje.jpg",
  "/assets/bag-encuentro.jpg",
  "/assets/bag-heritage.jpg",
] as const;

export const MONSERRATE_202601_PRODUCT_SLUG = "guatilla-excelso-f6-monserrate";
export const MONSERRATE_202601_LOT_ID = "202601";

const GROUND_GRINDS = ["ground", "ground coffee", "malt", "molido"];
const WHOLE_GRINDS = ["whole bean", "hele bønner", "en grano"];
const MONSERRATE_202601_PACKAGES = [
  { image: "/assets/monserrate-202601-en-grano-250g.webp", grind: "whole" },
  { image: "/assets/monserrate-202601-molido-250g.webp", grind: "ground" },
  { image: "/assets/monserrate-202601-en-grano-500g.webp", grind: "whole" },
  { image: "/assets/monserrate-202601-molido-500g.webp", grind: "ground" },
] as const;

interface VariantImageKey {
  grind: string | null;
  weightGrams: number | null;
}

function isAllowedImage(value: string): boolean {
  return (value.startsWith("/") && !value.startsWith("//")) || value.startsWith("https://");
}

export function readCatalogImages(images: unknown): string[] {
  if (!Array.isArray(images)) return [];

  return images.flatMap((image) => {
    const candidate =
      typeof image === "string"
        ? image
        : image && typeof image === "object" && !Array.isArray(image) && "url" in image
          ? image.url
          : null;

    return typeof candidate === "string" && isAllowedImage(candidate)
      ? [candidate]
      : [];
  });
}

export function getVariantDisplaySlot(variant: VariantImageKey): number {
  const grind = variant.grind?.trim().toLowerCase() ?? "";
  const ground = GROUND_GRINDS.includes(grind);
  const largeBag = (variant.weightGrams ?? 0) >= 500;
  return (largeBag ? 2 : 0) + (ground ? 1 : 0);
}

export function getMonserrate202601Package(productSlug: string | undefined, variant: VariantImageKey) {
  const grind = variant.grind?.trim().toLowerCase() ?? "";
  if (
    productSlug !== MONSERRATE_202601_PRODUCT_SLUG ||
    (variant.weightGrams !== 250 && variant.weightGrams !== 500) ||
    (!WHOLE_GRINDS.includes(grind) && !GROUND_GRINDS.includes(grind))
  ) return undefined;

  return MONSERRATE_202601_PACKAGES[getVariantDisplaySlot(variant)];
}

export function resolveCatalogVariantImage(
  images: unknown,
  variant: VariantImageKey,
  productSlug?: string,
): string {
  const packaging = getMonserrate202601Package(productSlug, variant);
  if (packaging) return packaging.image;

  const configured = readCatalogImages(images);
  const slot = getVariantDisplaySlot(variant);
  return configured[slot] ?? configured[0] ?? LEGACY_VARIANT_IMAGES[slot];
}
