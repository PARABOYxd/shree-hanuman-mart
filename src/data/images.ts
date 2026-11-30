import type { ImageRef } from "@/types/catalog";

/**
 * Image registry. All photographs are from Unsplash under the Unsplash License
 * (free commercial use, attribution appreciated but not required).
 * Source pages are recorded so provenance can be checked at any time.
 *
 * TODO(owner): replace with photographs of Shree Hanuman Mart's own yard,
 * vehicles and team as soon as they are available — real photos of your
 * own operation build more trust than any stock image.
 */
type RegisteredImage = ImageRef & { credit: string; source: string };

export const images = {
  scrapYardGrab: {
    src: "/images/scrap-yard-grab.webp",
    alt: "Material handler with a grab loading baled metal scrap at a scrap yard",
    width: 1600,
    height: 1066,
    credit: "yasin hemmati",
    source: "https://unsplash.com/photos/an-excavator-working-on-a-pile-of-scrap-metal-lp6CBQSr1Ek",
  },
  scrapBaleLift: {
    src: "/images/scrap-bale-lift.webp",
    alt: "Crane grab lifting a compressed bale of metal scrap",
    width: 1600,
    height: 1066,
    credit: "yasin hemmati",
    source: "https://unsplash.com/photos/a-large-metal-object-flying-through-the-air-e1RKLvWJk4I",
  },
  mixedScrapPile: {
    src: "/images/mixed-scrap-pile.webp",
    alt: "Pile of mixed scrap including steel sections, machine parts and an old bathtub",
    width: 1600,
    height: 1066,
    credit: "Mark Owen Wilkinson Hughes",
    source: "https://unsplash.com/photos/a-large-pile-of-scrap-metal-and-an-old-bathtub-5_uEbMeeJrc",
  },
  cardboardScrap: {
    src: "/images/cardboard-scrap.webp",
    alt: "Compressed corrugated cardboard ready for recycling",
    width: 1600,
    height: 1066,
    credit: "Jon Moore",
    source: "https://unsplash.com/photos/cardboard-lot-1PxGp8kkQyk",
  },
  paperBales: {
    src: "/images/paper-bales.webp",
    alt: "Bales of compressed paper and cardboard waste",
    width: 1600,
    height: 1200,
    credit: "Jenya Shportiak",
    source: "https://unsplash.com/photos/bales-of-compressed-cardboard-and-paper-waste-fhHM-VImMec",
  },
  wireScrap: {
    src: "/images/wire-scrap.webp",
    alt: "Tangle of used electrical wire and cable scrap",
    width: 1600,
    height: 1066,
    credit: "Árpád Czapp",
    source: "https://unsplash.com/photos/a-close-up-of-a-bunch-of-wires-4tjs63x28PY",
  },
  copperCoil: {
    src: "/images/copper-coil.webp",
    alt: "Coil of copper tubing",
    width: 1351,
    height: 901,
    credit: "Guille B",
    source: "https://unsplash.com/photos/a-coil-of-copper-wire-on-a-table-TqueZSSAloY",
  },
  metalGears: {
    src: "/images/metal-gears.webp",
    alt: "Assorted metal gears and machine components",
    width: 1600,
    height: 1200,
    credit: "Pavel Neznanov",
    source: "https://unsplash.com/photos/metal-gears-and-mechanical-machine-parts-w95Fb7EEcjE",
  },
  metalParts: {
    src: "/images/metal-parts.webp",
    alt: "Heap of used engine and machine parts made of iron, steel and aluminium",
    width: 1600,
    height: 1200,
    credit: "Jay Alexander",
    source: "https://unsplash.com/photos/a-close-up-of-a-bunch-of-metal-objects-uvATiTYQQ_8",
  },
  factoryInterior: {
    src: "/images/factory-interior.webp",
    alt: "Interior of a heavy industrial plant with steel structures and overhead cranes",
    width: 1594,
    height: 1063,
    credit: "Ant Rozetsky",
    source: "https://unsplash.com/photos/interior-of-large-industrial-factory-SLIFI67jv5k",
  },
  factoryMachinery: {
    src: "/images/factory-machinery.webp",
    alt: "Operator working at industrial machinery on a factory floor",
    width: 1600,
    height: 1066,
    credit: "Sam Moghadam",
    source: "https://unsplash.com/photos/man-operating-industrial-factory-machinery-bN_aaTKfwM0",
  },
  productionFloor: {
    src: "/images/production-floor.webp",
    alt: "Production floor of a textile factory with machinery and overhead ducting",
    width: 1132,
    height: 755,
    credit: "Lalit Kumar",
    source: "https://unsplash.com/photos/industrial-textile-factory-with-machinery-and-pipes-HpPmiduLDC0",
  },
  warehouseAisle: {
    src: "/images/warehouse-aisle.webp",
    alt: "Warehouse aisle with tall racking stocked with cartons",
    width: 1600,
    height: 1066,
    credit: "Lance Chang",
    source: "https://unsplash.com/photos/a-large-warehouse-filled-with-lots-of-shelves-h3pVxOIpnzk",
  },
  godownStock: {
    src: "/images/godown-stock.webp",
    alt: "Storeroom packed floor to ceiling with old cartons and stock",
    width: 1600,
    height: 1200,
    credit: "Declan Sun",
    source: "https://unsplash.com/photos/a-room-filled-with-many-stacked-cardboard-boxes-6N6EXN0x_E4",
  },
  clearedWarehouse: {
    src: "/images/cleared-warehouse.webp",
    alt: "Empty warehouse floor after a complete clearance",
    width: 1600,
    height: 1066,
    credit: "Craftsman Concrete Floors",
    source: "https://unsplash.com/photos/empty-modern-warehouse-interior-with-polished-concrete-floor-3lkaszxWfGc",
  },
  officeWorkstations: {
    src: "/images/office-workstations.webp",
    alt: "Office floor with workstations, desks and chairs",
    width: 1600,
    height: 1066,
    credit: "Declan Sun",
    source: "https://unsplash.com/photos/an-office-with-a-desk-and-chairs-and-a-window-HYYHvBsZOfU",
  },
  emptyCommercialFloor: {
    src: "/images/empty-commercial-floor.webp",
    alt: "Empty commercial floor with bare ceiling and windows after clearance",
    width: 1600,
    height: 1066,
    credit: "Razlan Hanafiah",
    source: "https://unsplash.com/photos/empty-office-room-3nROCRjZiFQ",
  },
  packedRoom: {
    src: "/images/packed-room.webp",
    alt: "Room stacked with cartons and household items waiting to be cleared",
    width: 1590,
    height: 1060,
    credit: "Dina Badamshina",
    source: "https://unsplash.com/photos/a-room-filled-with-lots-of-boxes-and-plants-j7vbBmTHmjY",
  },
  steelPipeStack: {
    src: "/images/steel-pipe-stack.webp",
    alt: "Stack of used steel pipes with surface rust",
    width: 1600,
    height: 1200,
    credit: "engin akyurt",
    source: "https://unsplash.com/photos/a-large-stack-of-pipes-stacked-on-top-of-each-other-F4nEetWGt0A",
  },
  stainlessTubes: {
    src: "/images/stainless-tubes.webp",
    alt: "Bundle of polished stainless steel tubes",
    width: 1600,
    height: 1066,
    credit: "xing bowen",
    source: "https://unsplash.com/photos/stack-of-metal-pipes-on-a-factory-line-im7unQC9fUQ",
  },
  plasticBottles: {
    src: "/images/plastic-bottles.webp",
    alt: "Heap of used PET plastic bottles collected for recycling",
    width: 1600,
    height: 1200,
    credit: "tanvi sharma",
    source: "https://unsplash.com/photos/blue-labeled-plastic-bottles--4bD2p5zbdA",
  },
} satisfies Record<string, RegisteredImage>;

export type ImageKey = keyof typeof images;
