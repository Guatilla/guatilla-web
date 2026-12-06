import type { Locale } from "./config";

export const monserrate202601Copy = {
  no: {
    lot: "Parti",
    total: "Oppgitt total mengde for partiet: 6 kg",
    shared: "Mengden gjelder de fire pakningsvariantene samlet. Lagerstatus vises per variant.",
    photoAlt: "Hest i fjellandskapet ved Finca Monserrate.",
  },
  en: {
    lot: "Lot",
    total: "6 kg reported in total for this lot",
    shared: "This total covers all four pack options. Stock is shown per variant.",
    photoAlt: "Horseback scene in the mountains at Finca Monserrate.",
  },
  es: {
    lot: "Lote",
    total: "6 kg en total informados para este lote",
    shared: "El total corresponde a las cuatro presentaciones en conjunto. La disponibilidad se muestra por variante.",
    photoAlt: "Paisaje de montaña a caballo en la finca Monserrate.",
  },
} satisfies Record<Locale, { lot: string; total: string; shared: string; photoAlt: string }>;
