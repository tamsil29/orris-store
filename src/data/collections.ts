import type { CollectionName } from "../types/product.ts";

export interface CollectionRecord {
  slug: string;
  name: CollectionName;
  season: string;
  description: string;
  featured: boolean;
  coverProductId: string;
}

export const collections = [
  {
    slug: "noir-evening",
    name: "Noir Evening",
    season: "Evening",
    description: "Column dresses, satin, and black tailoring for rooms that are mostly low light.",
    featured: true,
    coverProductId: "black-silk-column-dress",
  },
  {
    slug: "autumn-atelier",
    name: "Autumn Atelier",
    season: "Autumn / Winter 2026",
    description: "Wool coats and heavier cloth, cut to be worn from the first cold morning through March.",
    featured: true,
    coverProductId: "ivory-wool-wrap-coat",
  },
  {
    slug: "coastal-linen",
    name: "Coastal Linen",
    season: "Warm weather",
    description: "Linen, poplin, and pale tailoring for open windows and long lunches.",
    featured: true,
    coverProductId: "white-cotton-day-dress",
  },
  {
    slug: "tailored-day",
    name: "Tailored Day",
    season: "Permanent",
    description: "Jackets and trousers with a clean shoulder, a quiet waist, and a leg that moves.",
    featured: false,
    coverProductId: "charcoal-wool-suit-jacket",
  },
  {
    slug: "studio-knit",
    name: "Studio Knit",
    season: "Permanent",
    description: "Cashmere and merino in weights meant to sit against skin, not on a shelf.",
    featured: false,
    coverProductId: "camel-cashmere-crew",
  },
  {
    slug: "heritage-leather",
    name: "Heritage Leather",
    season: "Permanent",
    description: "Jackets, bags, and boots in skins chosen because they improve with years of wear.",
    featured: false,
    coverProductId: "espresso-leather-trench",
  },
  {
    slug: "after-hours",
    name: "After Hours",
    season: "Evening",
    description: "Satin, sequin, and the sharper shirts that come out when the day is finished.",
    featured: false,
    coverProductId: "ivory-satin-gown",
  },
] as const satisfies readonly CollectionRecord[];

export type Collection = (typeof collections)[number];
