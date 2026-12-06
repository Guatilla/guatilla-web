import type { Locale } from "./config";

export const originPerijaCopy = {
  no: {
    origin: "Kaffens opprinnelse",
    title: "Fra fjellene nord i Colombia",
    intro: "En serranía er det vi i Norge kaller en fjellkjede. Serranía del Perijá følger grensen mot Venezuela. Familien vår og naboene våre dyrker kaffen i Agustín Codazzi i Cesar, nord i Colombia. Vi brenner den i Stavanger.",
    region: "Cesar og Serranía del Perijá",
    marker: "Agustín Codazzi, byen i Cesar",
    credit: "Tilpasset kartgrunnlag (projeksjon og utsnitt): Natural Earth · IGAC via",
    caribbean: "Det karibiske hav",
    countryAlt: "Nord i Colombia er departementet Cesar markert ved grensen til Venezuela.",
    regionAlt: "Kartet viser Agustín Codazzi sør for Valledupar, vest for fjellkjeden Serranía del Perijá og grensen til Venezuela."
  },
  es: {
    origin: "Origen del café",
    title: "De las montañas del norte de Colombia",
    intro: "En Noruega, una serranía se entiende como una fjellkjede, una cadena de montañas. La Serranía del Perijá se extiende a lo largo de la frontera con Venezuela. Nuestra familia y vecinos cultivan el café en Agustín Codazzi, Cesar, al norte de Colombia. Lo tostamos en Stavanger.",
    region: "Cesar y Serranía del Perijá",
    marker: "Agustín Codazzi, cabecera municipal",
    credit: "Cartografía adaptada (proyección y recorte): Natural Earth · IGAC vía",
    caribbean: "Mar Caribe",
    countryAlt: "El mapa de Colombia resalta el departamento del Cesar al norte, junto a Venezuela.",
    regionAlt: "Agustín Codazzi aparece al sur de Valledupar y al oeste de la Serranía del Perijá y de la frontera con Venezuela."
  },
  en: {
    origin: "Coffee origin",
    title: "From the mountains of northern Colombia",
    intro: "In Norway, a mountain range is called a fjellkjede. The Serranía del Perijá follows the Venezuelan border. Our family and neighbours grow the coffee in Agustín Codazzi, Cesar, in northern Colombia. We roast it in Stavanger.",
    region: "Cesar and the Serranía del Perijá",
    marker: "Agustín Codazzi, town in Cesar",
    credit: "Adapted map data (projection and cropping): Natural Earth · IGAC via",
    caribbean: "Caribbean Sea",
    countryAlt: "The map highlights Cesar in northern Colombia, beside Venezuela.",
    regionAlt: "Agustín Codazzi sits south of Valledupar, west of the Serranía del Perijá mountains and the border with Venezuela."
  }
} satisfies Record<Locale, Record<string, string>>;
