import type { Locale } from "@/i18n/config";

type CultivationPlot = [ordinal: string, variety: string | null, elevationMetres: number];

export type UpcomingCoffeeLot = {
  id: string;
  farm: string;
  area: string;
  areaType: "district" | "vereda";
  municipality?: string;
  producerName?: string;
  varieties: readonly string[];
  cultivationPlots: readonly CultivationPlot[];
  photo?: {
    src: string;
    position: string;
    alt: Record<Locale, string>;
  };
};

const monserrateCultivationPlots: readonly CultivationPlot[] = [
  ["001", "Castillo", 1280],
  ["002", "Castillo", 1335],
  ["003", "Caturra", 1172],
  ["004", "Castillo", 1194],
  ["006", "Castillo", 1208],
  ["007", "Castillo", 1170],
  ["009", "Castillo", 1194],
  ["010", "Castillo", 1376],
  ["011", "Castillo", 1274],
  ["012", "Castillo", 1332],
  ["013", "Castillo", 1332],
  ["014", "Castillo", 1178],
];

export const upcomingCoffeeLots: readonly UpcomingCoffeeLot[] = [
  {
    id: "202602",
    farm: "España",
    area: "El Milagro",
    areaType: "district",
    varieties: ["Castillo"],
    cultivationPlots: [
      ["001", null, 1799],
      ["003", "Castillo", 1896],
    ],
    photo: {
      src: "/assets/freddy-lote-202602-01.jpg",
      position: "center 20%",
      alt: {
        no: "Freddy Rodríguez plukker kaffebær.",
        en: "Freddy Rodríguez picking coffee cherries.",
        es: "Freddy Rodríguez recolectando cerezas de café.",
      },
    },
  },
  {
    id: "202603",
    farm: "Monserrate",
    area: "Guamal",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Castillo", "Caturra"],
    cultivationPlots: monserrateCultivationPlots,
    photo: {
      src: "/assets/lote-202603-monserrate.webp",
      position: "center 18%",
      alt: {
        no: "Alberto blant kaffeplantene.",
        en: "Alberto among the coffee plants.",
        es: "Alberto entre los cafetos.",
      },
    },
  },
  {
    id: "202604",
    farm: "Monserrate",
    area: "Guamal",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    producerName: "Jennifer Pérez",
    varieties: ["Castillo", "Caturra"],
    cultivationPlots: monserrateCultivationPlots,
    photo: {
      src: "/assets/lote-202604-monserrate-cabalgata.webp",
      position: "center 52%",
      alt: {
        no: "Fjellandskap på gården.",
        en: "Mountain landscape on the farm.",
        es: "Paisaje de montaña en la finca.",
      },
    },
  },
  {
    id: "202605",
    farm: "El Oasis",
    area: "San Jacinto",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Cenicafé 1", "Castillo"],
    cultivationPlots: [
      ["001", "Cenicafé 1", 1655],
      ["002", "Cenicafé 1", 1645],
      ["003", "Castillo", 1622],
      ["004", "Cenicafé 1", 1649],
      ["005", "Castillo", 1609],
    ],
  },
  {
    id: "202606",
    farm: "La Esperanza",
    area: "Guamal",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    producerName: "Stevenson Ruiz",
    varieties: ["Castillo"],
    cultivationPlots: [
      ["001", "Castillo", 1055],
      ["002", "Castillo", 1166],
      ["003", "Castillo", 1017],
      ["004", "Castillo", 1044],
      ["005", "Castillo", 1023],
      ["006", "Castillo", 1053],
    ],
    photo: {
      src: "/assets/lote-202606-la-esperanza-cosecha.webp",
      position: "center top",
      alt: {
        no: "Kaffehøsting blant kaffebuskene.",
        en: "Coffee harvesting among coffee plants.",
        es: "Recolección de café entre cafetos.",
      },
    },
  },
  {
    id: "202607",
    farm: "El Tesoro",
    area: "Siete de Agosto",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Castillo", "Tabi"],
    cultivationPlots: [
      ["001", "Castillo", 1897],
      ["002", "Tabi", 1954],
      ["003", "Castillo", 1882],
      ["004", "Castillo", 1825],
      ["005", "Castillo", 1850],
    ],
  },
];

export function getUpcomingCoffeeLot(id: string) {
  return upcomingCoffeeLots.find((lot) => lot.id === id);
}
