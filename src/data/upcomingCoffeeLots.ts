import type { Locale } from "@/i18n/config";

export type UpcomingCoffeeLot = {
  id: string;
  farm: string;
  area: string;
  areaType: "district" | "vereda";
  municipality?: string;
  varieties: readonly string[];
  photo?: {
    src: string;
    position: string;
    alt: Record<Locale, string>;
  };
};

export const upcomingCoffeeLots: readonly UpcomingCoffeeLot[] = [
  {
    id: "202602",
    farm: "España",
    area: "El Milagro",
    areaType: "district",
    varieties: ["Castillo"],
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
    varieties: ["Castillo", "Caturra"],
    photo: {
      src: "/assets/lote-202604-monserrate.webp",
      position: "center 54%",
      alt: {
        no: "Kaffeplanter i planteskolen på Monserrate.",
        en: "Coffee plants in the nursery at Monserrate.",
        es: "Cafetos en el vivero de Monserrate."
      }
    },
  },
  {
    id: "202605",
    farm: "El Oasis",
    area: "San Jacinto",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Cenicafé 1", "Castillo"],
  },
  {
    id: "202606",
    farm: "La Esperanza",
    area: "Guamal",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Castillo"],
    photo: {
      src: "/assets/lote-202606-la-esperanza.webp",
      position: "center",
      alt: {
        no: "Kaffefrøplanter på La Esperanza.",
        en: "Coffee seedlings at La Esperanza.",
        es: "Semillero de café de La Esperanza."
      }
    },
  },
  {
    id: "202607",
    farm: "El Tesoro",
    area: "Siete de Agosto",
    areaType: "vereda",
    municipality: "Agustín Codazzi",
    varieties: ["Castillo", "Tabi"],
  },
];

export function getUpcomingCoffeeLot(id: string) {
  return upcomingCoffeeLots.find((lot) => lot.id === id);
}
