export const collectionNames = [
  "Noir Evening",
  "Autumn Atelier",
  "Coastal Linen",
  "Tailored Day",
  "Studio Knit",
  "Heritage Leather",
  "After Hours",
] as const;

export type CollectionName = (typeof collectionNames)[number];

export type Gender = "women" | "men" | "unisex";

export type Category = "Clothing" | "Footwear" | "Accessories";

export type Subcategory =
  | "Coats"
  | "Dresses"
  | "Knitwear"
  | "Tailoring"
  | "Trousers"
  | "Shirts"
  | "Skirts"
  | "Tops"
  | "Jackets"
  | "Jumpsuits"
  | "Denim"
  | "Heels"
  | "Boots"
  | "Sneakers"
  | "Loafers"
  | "Bags"
  | "Jewellery"
  | "Eyewear"
  | "Scarves"
  | "Watches";

export type Brand =
  | "Aurelia"
  | "Maison Solène"
  | "Vesper & Co."
  | "Northline"
  | "Liora"
  | "Calder"
  | "Sable Studio"
  | "Atelier Kade";

export interface Colour {
  id: string;
  name: string;
  hex: string;
}

export interface Variant {
  sku: string;
  size: string;
  colourId: string;
  stock: number;
}

export interface ProductImage {
  photoId: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  category: Category;
  subcategory: Subcategory;
  gender: Gender;
  description: string;
  tags: string[];
  originalPrice: number;
  discountedPrice: number;
  sizes: string[];
  colours: Colour[];
  variants: Variant[];
  rating: number;
  reviewCount: number;
  material: string;
  collection: CollectionName;
  createdAt: string;
  images: ProductImage[];
}
