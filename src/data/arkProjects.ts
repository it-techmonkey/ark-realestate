import type { ProjectRawItem } from "@/lib/propertyData";

// Areas in the catalog dataset are stored in square metres.
const toSquareMetres = (squareFeet: number) => squareFeet / 10.764;

export const arkProjects = [
  {
    id: 1_000_001,
    slug: "damac-lilac",
    title: "DAMAC Lilac",
    city_id: 1,
    builder: "DAMAC",
    propertyKind: "apartment",
    district: { title: "DAMAC Hills" },
    photos: [
      { src: "/property-highlights/damac-lilac-exterior.webp" },
      { src: "/property-highlights/damac-lilac-interior.webp" },
    ],
    construction_inspection_date: "2030",
    residences: { bedrooms: "Studio to 3 bedrooms", types: "Apartments and townhouses" },
    marketingFlyer: "/property-highlights/damac-lilac.png",
    statistics: {
      total: { price_from: 720_000, price_to: 5_317_000 },
      units: {
        "110": { area_from: toSquareMetres(356), area_to: toSquareMetres(611) },
        "111": { area_from: toSquareMetres(710), area_to: toSquareMetres(1061) },
        "112": { area_from: toSquareMetres(2159), area_to: toSquareMetres(2282) },
        "113": { area_from: toSquareMetres(3177), area_to: toSquareMetres(3177) },
      },
    },
  },
  {
    id: 1_000_002,
    slug: "the-arts-district-by-binghatti",
    title: "The Arts District by Binghatti",
    city_id: 1,
    builder: "Binghatti",
    propertyKind: "apartment",
    district: { title: "Al Rowaiyah First" },
    photos: [
      { src: "/property-highlights/binghatti-the-arts-district-exterior.webp" },
      { src: "/property-highlights/binghatti-the-arts-district-floor-plans.webp" },
    ],
    residences: { bedrooms: "Studio to 2 bedrooms", types: "Apartments" },
    marketingFlyer: "/property-highlights/binghatti-the-arts-district.png",
    statistics: {
      total: { price_from: 525_000 },
      units: { "110": {}, "111": {}, "112": {} },
    },
  },
] satisfies ProjectRawItem[];
