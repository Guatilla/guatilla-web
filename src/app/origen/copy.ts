import type { Locale } from "@/i18n/config";

const sources = [
  "https://www.datos.gov.co/resource/uejq-wxrr.json?c_digo_dane_municipio=20013&c_digo_del_cultivo=2030300&a_o=2025",
  "https://www.ant.gov.co/prensa/noticias/agustin-codazzi-en-cesar-avanza-hacia-la-constitucion-de-territorio-campesino-agroalimentario",
  "https://centrodememoriahistorica.gov.co/tierra-y-carbon-en-la-voragine-del-gran-magdalena/",
  "https://www.comisiondelaverdad.co/sites/default/files/2022-08/04_Casos_Ind%C3%ADgenas-pdf-9.4MB.pdf#page=240",
  "https://agustincesar.micolombiadigital.gov.co/sites/agustincesar/content/files/000025/1203_plan-de-dessarrollo-codazzi-con-futuro.pdf#page=64",
  "https://cesar-guajira-bolivar.federaciondecafeteros.org/comite-de-cafeteros-del-cesar-la-guajira-y-bolivar/",
] as const;

export const originChronicles = [
  {
    title: "Entre la compensación, las montañas y la preocupación",
    href: "https://diegoaosorio.substack.com/p/entre-la-compensacion-las-montanas",
  },
  {
    title: "Serranía del Perijá, una montaña, muchos mapas",
    href: "https://diegoaosorio.substack.com/p/serrania-del-perija-una-montana-muchos",
  },
] as const;

export const cafenlaceSource = "https://valle.federaciondecafeteros.org/cafenlace/";

export type OriginMediaName =
  | "bourbonRosado" | "bourbonRojo"
  | "nurseryBags" | "nurseryShade" | "watering" | "youngCoffeePlant" | "picking" | "sorting" | "weighing"
  | "wholeCherries" | "pulping" | "archiveTank" | "archiveDepulper" | "coveredDrying" | "patioDrying"
  | "screens" | "mill" | "greenCoffee" | "inspection" | "caceSack" | "guatillaSack";

export type OriginStageName =
  | "seed-selection" | "seed" | "nursery" | "harvest" | "sorting" | "drying" | "milling" | "quality";

type OriginCopy = {
  title: string;
  lead: string;
  place: string;
  elevation: string;
  elevationLabel: string;
  landscape: string;
  territory: string;
  cultivation: string;
  history: string;
  culture: string;
  personalNote: string;
  chronicle: string;
  statistics: {
    heading: string;
    production: string;
    productionLabel: string;
    harvestedArea: string;
    harvestedAreaLabel: string;
    note: string;
  };
  sourceLabel: string;
  sourceNames: readonly [string, string, string, string, string, string];
  process: string;
  stages: Record<OriginStageName, readonly [heading: string, description: string]>;
  media: Record<OriginMediaName, string>;
  route: string;
  farming: readonly [heading: string, description: string];
  cace: string;
  export: string;
  small: string;
  sea: readonly [heading: string, description: string];
  roast: string;
};

const copy: Record<Locale, OriginCopy> = {
  es: {
    title: "Origen y proceso",
    lead: "De las fincas de Agustín Codazzi, en la Serranía del Perijá, al tueste en Stavanger. Así cultivamos, preparamos y llevamos nuestro café de Colombia a Noruega.",
    place: "Agustín Codazzi · Cesar, Colombia",
    elevation: "900–2.200 m s. n. m.",
    elevationLabel: "Rango de altitud declarado para las fincas familiares",
    landscape: "Paisaje de la Serranía del Perijá desde la finca Monserrate, en la vereda Guamal.",
    territory: "El café en Agustín Codazzi",
    cultivation: "Agustín Codazzi está en el departamento del Cesar, al norte de Colombia, junto a la Serranía del Perijá, en la frontera con Venezuela. En las fincas revisadas se cultiva café arábica de variedades Castillo, Caturra, Cenicafé 1 y Tabi. Hay parcelas al sol y otras en semisombra junto a árboles, plátano o aguacate.",
    history: "Memoria de la Serranía",
    culture: "En la Serranía del Perijá, la historia rural de Agustín Codazzi se ha tejido entre comunidades campesinas, afrocolombianas e indígenas, entre ellas el pueblo Yukpa, y familias que llegaron de otras regiones. El Comité de Cafeteros sitúa parte del arraigo del café en la Serranía en los años cuarenta, con la llegada de familias campesinas del interior de Colombia. El conflicto armado y el despojo de tierras dejaron huella en el municipio, incluso en la parcelación El Platanal. Las organizaciones campesinas de Codazzi siguen trabajando para que la agricultura tenga futuro en la Serranía y en el valle del río Cesar. En nuestra red, la cosecha y el cuidado de los cafetales siguen reuniendo a familias y vecinos.",
    personalNote: "Viví en la vereda 7 de Agosto, en la Serranía del Perijá. Conozco de primera mano lo que cuesta sacar adelante un cafetal. Yo preparé y regué los almácigos de los que hoy sale el café que exporta mi hermano Stevenson.",
    chronicle: "En su crónica sobre la compensación ambiental, Diego Armando Osorio Ortíz narra cómo varias familias le mostraron los manantiales y caños que habían cuidado durante años. También cuenta el esfuerzo de trabajar una finca y seguir viviendo de ella. En otra crónica, recuerda la ayuda entre vecinos y el cuidado de la montaña que conoció en Siete de Agosto.",
    statistics: {
      heading: "Caficultura del municipio en 2025",
      production: "3,93 millones de kg",
      productionLabel: "Café arábica en pergamino o seco de trilla",
      harvestedArea: "4.135 ha",
      harvestedAreaLabel: "Superficie cosechada",
      note: "Agustín Codazzi registró el mayor volumen municipal del Cesar en esta serie. Cifras redondeadas de la EVA 2025 de la UPRA.",
    },
    sourceLabel: "Fuentes sobre el territorio",
    sourceNames: ["UPRA · EVA 2025", "Agencia Nacional de Tierras", "Centro Nacional de Memoria Histórica", "Comisión de la Verdad", "Plan municipal de Agustín Codazzi", "Comité de Cafeteros del Cesar, La Guajira y Bolívar"],
    process: "De la semilla al grano verde",
    stages: {
      "seed-selection": ["Selección de semillas", "Antes de preparar el almácigo, se eligen las semillas de siembra y se identifica la variedad por el nombre que figura en cada sobre."],
      seed: ["Preparación del almácigo", "Después de germinar, las plántulas pasan a bolsas con sustrato preparadas en el almácigo."],
      nursery: ["Cuidado y trasplante de las plántulas", "Las plántulas crecen en el vivero hasta que están listas para trasplantarse a la finca."],
      harvest: ["Recolección", "La cosecha se hace a mano, seleccionando cerezas maduras entre las ramas del cafeto."],
      sorting: ["Selección y pesaje", "Después de cosechar se revisan las cerezas y se pesan los sacos."],
      drying: ["Beneficio lavado y secado", "Al despulpar se retiran la cáscara exterior y la pulpa de la cereza. Después se elimina el mucílago, la capa pegajosa que queda alrededor del grano, y se lava el café. El grano se seca aún cubierto por el pergamino, que se retira más adelante en la trilla."],
      milling: ["Trilla y clasificación", "La trilladora retira el pergamino seco. Las mallas separan luego los granos verdes por tamaño. Los números 12, 14 y 16 que se ven en la foto corresponden a tamaños de malla."],
      quality: ["Revisión del café verde", "Al preparar los lotes se revisan muestras de grano verde y se separan los granos con defectos visibles."],
    },
    media: {
      bourbonRosado: "Sobre de semillas con el rótulo «Bourbon Rosado».",
      bourbonRojo: "Sobre de semillas con el rótulo «Bourbon Rojo».",
      nurseryBags: "Wilkins Ruiz prepara una bolsa para el almácigo. Archivo familiar, 2021.",
      nurseryShade: "Bolsas para plántulas bajo una malla de sombra. Archivo familiar, 2021.",
      watering: "Wilkins Ruiz riega las plántulas del almácigo. Archivo familiar, 2021.",
      youngCoffeePlant: "Cafeto joven ya sembrado en el suelo.",
      picking: "Recolección de cerezas directamente del cafeto.",
      sorting: "Selección manual de cerezas cosechadas.",
      weighing: "Pesaje de sacos con una balanza.",
      wholeCherries: "Cerezas de café enteras antes del despulpado.",
      pulping: "El café recién despulpado cae al tanque de beneficio.",
      archiveTank: "Tanque y canal del beneficiadero. Archivo de 2014.",
      archiveDepulper: "Despulpadora y café en el tanque. Archivo de 2014.",
      coveredDrying: "Café pergamino extendido para secarse bajo la marquesina.",
      patioDrying: "Café pergamino extendido en el patio de secado.",
      screens: "Salidas de clasificación marcadas con los tamaños de malla.",
      mill: "Video sin audio de la sala y la trilladora.",
      greenCoffee: "Inspección de una muestra de café verde sobre una mesa.",
      inspection: "Video sin audio de manos que examinan y separan granos junto a la trilladora.",
      caceSack: "Saco de café marcado con el nombre de CACE L&G S.A.S.",
      guatillaSack: "Saco de café marcado con la marca Kaffe Guatilla.",
    },
    route: "Cómo llega a Stavanger",
    farming: ["Familia y vecinos", "Pequeños productores cultivan y preparan el café en sus fincas de la Serranía del Perijá."],
    cace: "Consolida los lotes y coordina su salida desde Colombia.",
    export: "Dos vías de exportación",
    small: "Usamos el servicio de exportación de la Federación Nacional de Cafeteros de Colombia para nuestras partidas pequeñas.",
    sea: ["Envío marítimo", "Para los envíos consolidados recurrimos a un operador de transporte marítimo."],
    roast: "Tostamos el café verde en Stavanger, Noruega.",
  },
  no: {
    title: "Fra gård til kopp",
    lead: "Fra gårdene i Agustín Codazzi i fjellområdet Serranía del Perijá til brenneriet i Stavanger. Slik dyrker, foredler og frakter vi kaffen fra Colombia til Norge.",
    place: "Agustín Codazzi · Cesar, Colombia",
    elevation: "900–2 200 moh",
    elevationLabel: "Oppgitt høydeintervall for familiegårdene",
    landscape: "Utsikt over Serranía del Perijá fra gården Monserrate i Guamal.",
    territory: "Kaffedyrking i Agustín Codazzi",
    cultivation: "Agustín Codazzi ligger i departementet Cesar nord i Colombia, ved fjellkjeden Serranía del Perijá på grensen til Venezuela. På gårdene vi har sett nærmere på, dyrkes arabicavariantene Castillo, Caturra, Cenicafé 1 og Tabi. Noen felt ligger i full sol, andre i halvskygge ved trær, kokebananplanter eller avokadotrær.",
    history: "Fjellenes historie",
    culture: "Bygdehistorien i Agustín Codazzi er formet av bondesamfunn, afrocolombianske samfunn, urfolk som yukpaene og familier som har flyttet til Serranía del Perijá fra andre regioner. Ifølge kaffeforbundets regionale komité fikk kaffen fastere fotfeste i fjellene på 1940-tallet, da bondefamilier kom fra det indre av Colombia. Væpnet konflikt og tap av jord har satt spor i kommunen, blant annet i jordbruksområdet El Platanal. Bondeorganisasjoner i Codazzi arbeider for en framtid for landbruket i fjellene og i dalen langs elva Cesar. I nettverket vårt samler innhøstingen og stellet av kaffetrærne fortsatt familier og naboer.",
    personalNote: "Jeg bodde i grenda 7 de Agosto i Serranía del Perijá. Jeg vet av egen erfaring hvor mye arbeid det ligger i å dyrke kaffe. Jeg gjorde klar planteskolen og vannet de små kaffeplantene. Trærne som vokste fram der, gir kaffen som broren min Stevenson eksporterer i dag.",
    chronicle: "I kronikken sin om miljøkompensasjon forteller Diego Armando Osorio Ortíz hvordan flere familier viste ham kildene og bekkene de hadde tatt vare på i årevis. Han beskriver også arbeidet som kreves for å drive en gård og fortsette å leve av den. I en annen kronikk skriver han om hvordan naboene hjalp hverandre og tok vare på fjellene i Siete de Agosto.",
    statistics: {
      heading: "Kaffedyrking i kommunen i 2025",
      production: "3,93 millioner kg",
      productionLabel: "Arabica som pergamentkaffe eller kaffe fra tørrforedling",
      harvestedArea: "4 135 ha",
      harvestedAreaLabel: "Areal som ble høstet",
      note: "Agustín Codazzi hadde den største produksjonen blant kommunene i Cesar i denne serien. Avrundede tall fra UPRA, EVA 2025.",
    },
    sourceLabel: "Kilder om området",
    sourceNames: ["UPRA · EVA 2025", "Colombias nasjonale jordbyrå", "Colombias senter for historisk minne", "Sannhetskommisjonen", "Kommuneplanen for Agustín Codazzi", "Den regionale kaffekomiteen"],
    process: "Fra frø til grønn kaffebønne",
    stages: {
      "seed-selection": ["Valg av såfrø", "Før planteskolen klargjøres, velges frøene som skal sås. Navnet på hver pose viser hvilken sort den er merket med."],
      seed: ["Klargjøring av planteskolen", "Etter spiring flyttes småplantene til poser med vekstmedium som er gjort klare i planteskolen."],
      nursery: ["Stell og utplanting av småplantene", "Småplantene vokser i planteskolen til de er klare til å plantes ut på gården."],
      harvest: ["Innhøsting", "De modne kaffebærene plukkes for hånd fra greinene på kaffetrærne."],
      sorting: ["Sortering og veiing", "Etter innhøstingen sorteres kaffebærene, og sekkene veies."],
      drying: ["Vasket prosess og tørking", "Først fjernes det ytre skallet og fruktkjøttet fra kaffebæret. Deretter fjernes det klebrige slimlaget rundt bønnene, og kaffen vaskes. Bønnene tørkes med pergamentskallet på. Det fjernes senere i tørrmøllen."],
      milling: ["Avskalling og størrelsessortering", "Møllen fjerner det tørre pergamentskallet. Deretter sorteres de grønne bønnene etter størrelse. Tallene 12, 14 og 16 på bildet viser størrelsene på siktene."],
      quality: ["Kontroll av grønne bønner", "Når kaffepartiene klargjøres, kontrolleres prøver av grønne bønner. Bønner med synlige feil sorteres ut."],
    },
    media: {
      bourbonRosado: "Frøpose merket «Bourbon Rosado».",
      bourbonRojo: "Frøpose merket «Bourbon Rojo».",
      nurseryBags: "Wilkins Ruiz gjør klar en plantepose. Familiearkivet, 2021.",
      nurseryShade: "Planteposer under et skyggenett. Familiearkivet, 2021.",
      watering: "Wilkins Ruiz vanner småplantene i planteskolen. Familiearkivet, 2021.",
      youngCoffeePlant: "En ung kaffeplante plantet ut i jorda.",
      picking: "Kaffebær plukkes direkte fra kaffetreet.",
      sorting: "Håndsortering av kaffebær etter innhøsting.",
      weighing: "Sekker som veies på en vekt.",
      wholeCherries: "Hele kaffebær før fruktkjøttet fjernes.",
      pulping: "Kaffebønnene faller ned i foredlingstanken etter at fruktkjøttet er fjernet.",
      archiveTank: "Tank og renne i anlegget for våtforedling. Arkivfoto fra 2014.",
      archiveDepulper: "Kaffe i tanken ved maskinen som fjerner fruktkjøttet. Arkivfoto fra 2014.",
      coveredDrying: "Pergamentkaffe ligger til tørk under tak.",
      patioDrying: "Pergamentkaffe ligger spredt utover den åpne tørkeplassen.",
      screens: "Sorteringsutløp merket med siktstørrelser.",
      mill: "Video uten lyd fra rommet med kaffemøllen.",
      greenCoffee: "En prøve av grønne kaffebønner undersøkes på et bord.",
      inspection: "Video uten lyd av hender som undersøker og sorterer bønner ved kaffemøllen.",
      caceSack: "Kaffesekk merket med navnet CACE L&G S.A.S.",
      guatillaSack: "Kaffesekk merket Kaffe Guatilla.",
    },
    route: "Slik kommer kaffen til Stavanger",
    farming: ["Familie og naboer", "Småprodusenter dyrker og foredler kaffen på sine gårder i fjellområdet Serranía del Perijá."],
    cace: "Samler kaffepartiene og koordinerer forsendelsen fra Colombia.",
    export: "To måter å eksportere kaffen på",
    small: "For små partier bruker vi eksporttjenesten til det colombianske kaffeforbundet Federación Nacional de Cafeteros.",
    sea: ["Sjøfrakt", "Når flere partier sendes samlet, bruker vi en sjøtransportør."],
    roast: "Vi brenner de grønne kaffebønnene i Stavanger i Norge.",
  },
  en: {
    title: "From farm to cup",
    lead: "From farms in Agustín Codazzi in the Serranía del Perijá mountains to the roastery in Stavanger. This is how we grow, process and bring our coffee from Colombia to Norway.",
    place: "Agustín Codazzi · Cesar, Colombia",
    elevation: "900–2,200 m a.s.l.",
    elevationLabel: "Reported elevation range of the family farms",
    landscape: "View of the Serranía del Perijá from Monserrate farm in Guamal.",
    territory: "Coffee growing in Agustín Codazzi",
    cultivation: "Agustín Codazzi is in the department of Cesar in northern Colombia, beside the Serranía del Perijá mountain range on the Venezuelan border. The Arabica varieties documented on the farms include Castillo, Caturra, Cenicafé 1 and Tabi. Some plots grow in full sun, others in partial shade near trees, plantains or avocados.",
    history: "The history of the mountains",
    culture: "Rural Agustín Codazzi has been shaped by farming communities, Afro-Colombian and Indigenous communities including the Yukpa people, and families who moved to the Serranía del Perijá from elsewhere. The regional Coffee Growers Committee traces part of the spread of coffee growing in these mountains to the 1940s, when farming families arrived from Colombia’s interior. Armed conflict and land dispossession left their mark on the municipality, including the farming settlement of El Platanal. Farming organisations in Codazzi are working to secure a future for agriculture in the mountains and the Cesar River valley. In our network, harvesting and tending the coffee trees still bring families and neighbours together.",
    personalNote: "I lived in 7 de Agosto, a rural community in the Serranía del Perijá. I know firsthand how much work goes into growing coffee. I set up the nursery and watered the seedlings. The trees that grew from those seedlings produce the coffee my brother Stevenson exports today.",
    chronicle: "In his chronicle on environmental compensation, Diego Armando Osorio Ortíz describes how families showed him the springs and streams they had cared for over the years. He also describes the work it takes to run a farm and continue to make a living from it. In another chronicle, he recalls how neighbours helped one another and cared for the mountains in Siete de Agosto.",
    statistics: {
      heading: "Coffee growing in the municipality in 2025",
      production: "3.93 million kg",
      productionLabel: "Arabica coffee in parchment or dry-milled form",
      harvestedArea: "4,135 ha",
      harvestedAreaLabel: "Harvested area",
      note: "Agustín Codazzi recorded the highest municipal volume in Cesar in this series. Figures rounded from UPRA’s 2025 Municipal Agricultural Assessments.",
    },
    sourceLabel: "Sources on the region",
    sourceNames: ["UPRA · EVA 2025", "Colombian National Land Agency", "National Centre for Historical Memory", "Truth Commission", "Agustín Codazzi municipal plan", "Regional Coffee Growers Committee"],
    process: "From seed to green coffee",
    stages: {
      "seed-selection": ["Seed selection", "Before preparing the nursery, the seeds for sowing are selected and the variety is identified by the name printed on each packet."],
      seed: ["Preparing the nursery", "After germination, the seedlings are transferred to bags filled with growing medium prepared in the nursery."],
      nursery: ["Tending and transplanting seedlings", "The seedlings grow in the nursery until they are ready to be transplanted to the farm."],
      harvest: ["Harvesting", "Ripe coffee cherries are picked by hand from the branches."],
      sorting: ["Sorting and weighing", "After harvest, the cherries are sorted and the sacks are weighed."],
      drying: ["Washed processing and drying", "Depulping removes the skin and flesh of the coffee cherry. The sticky layer around the bean, called mucilage, is then removed and the coffee is washed. The beans dry with their parchment still on. That layer is removed later during dry milling."],
      milling: ["Dry milling and grading", "The mill removes the dry parchment. Screens then sort green coffee by size. The numbers 12, 14 and 16 visible in the photo refer to screen sizes."],
      quality: ["Checking the green coffee", "Samples of green coffee are checked as lots are prepared. Beans with visible defects are separated."],
    },
    media: {
      bourbonRosado: "Seed packet labelled “Bourbon Rosado”.",
      bourbonRojo: "Seed packet labelled “Bourbon Rojo”.",
      nurseryBags: "Wilkins Ruiz prepares a nursery bag. Family archive, 2021.",
      nurseryShade: "Seedling bags under shade netting. Family archive, 2021.",
      watering: "Wilkins Ruiz waters the seedlings in the nursery. Family archive, 2021.",
      youngCoffeePlant: "A young coffee plant growing in the ground.",
      picking: "Coffee cherries being picked from the tree.",
      sorting: "Hand sorting harvested coffee cherries.",
      weighing: "Sacks being weighed on a scale.",
      wholeCherries: "Whole coffee cherries before depulping.",
      pulping: "Freshly depulped coffee falls into the processing tank.",
      archiveTank: "Tank and channel at the wet mill. Archive photo, 2014.",
      archiveDepulper: "Depulper and coffee in the tank. Archive photo, 2014.",
      coveredDrying: "Parchment coffee spread out to dry under cover.",
      patioDrying: "Parchment coffee spread out on the open drying patio.",
      screens: "Grading chutes labelled with their screen sizes.",
      mill: "Silent video of the room and the coffee mill.",
      greenCoffee: "A sample of green coffee being inspected on a table.",
      inspection: "Silent video of hands checking and sorting beans beside the coffee mill.",
      caceSack: "Coffee sack marked with the name CACE L&G S.A.S.",
      guatillaSack: "Coffee sack marked with the Kaffe Guatilla brand.",
    },
    route: "How the coffee reaches Stavanger",
    farming: ["Family and neighbours", "Small-scale producers grow and process coffee on their farms in the Serranía del Perijá."],
    cace: "Brings the lots together and coordinates their shipment from Colombia.",
    export: "Two export routes",
    small: "For our small consignments, we use the export service of Colombia’s National Federation of Coffee Growers.",
    sea: ["Ocean shipping", "For consolidated consignments, we use an ocean freight operator."],
    roast: "We roast the green coffee in Stavanger, Norway.",
  },
};

export function getOriginCopy(locale: Locale) {
  const text = copy[locale];
  return {
    ...text,
    sources: sources.map((href, index) => ({ href, label: text.sourceNames[index] })),
  };
}
